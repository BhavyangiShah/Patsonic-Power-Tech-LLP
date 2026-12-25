import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

const output = path.resolve('dist')
const template = await readFile(path.join(output, 'index.html'), 'utf8')
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const { canonicalUrl, getSeo, seoPaths, siteUrl } = await vite.ssrLoadModule('/src/content/seo.js')
  const { routeTitles } = await vite.ssrLoadModule('/src/content/siteData.js')
  const knownRoutes = Object.keys(routeTitles)
  if (knownRoutes.length !== seoPaths.length || knownRoutes.some((route) => !seoPaths.includes(route))) {
    throw new Error('SEO pages and site routes do not match. Update src/content/seo.js.')
  }
  const builtAssets = await readdir(path.join(output, 'assets'))
  const assetReplacements = builtAssets
    .map((file) => {
      const match = file.match(/^(.+)-[A-Za-z0-9_-]{8}\.(png|jpe?g|webp|svg)$/)
      if (!match) return null
      return [`/src/assets/${match[1]}.${match[2]}`, `/assets/${file}`]
    })
    .filter(Boolean)
  if (!builtAssets.some((file) => /^patsonic-logo-.*\.png$/.test(file))) {
    throw new Error('Production artwork logo asset was not found.')
  }
  const rewriteAssets = (html) => assetReplacements.reduce((acc, [from, to]) => acc.replaceAll(from, to), html)
  for (const route of [...seoPaths, '/404']) {
    const urlPath = route === '/' ? '/' : `${route}/`
    const seo = getSeo(route)
    const canonical = seo.canonical ? `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />` : ''
    const schema = seo.schema ? `<script type="application/ld+json" data-seo-schema>${JSON.stringify(seo.schema).replaceAll('<', '\\u003c')}</script>` : ''
    const social = Object.entries(seo.social || {}).map(([key, value]) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escapeHtml(value)}" />`).join('\n    ')
    const rendered = render(urlPath)
    const html = template
      .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
      .replace(/<meta name="description"[^>]*\/>/, `<meta name="description" content="${escapeHtml(seo.description)}" />`)
      .replace(/<meta name="robots"[^>]*\/>/, `<meta name="robots" content="${escapeHtml(seo.robots)}" />`)
      .replace('</head>', `    ${canonical}\n    ${social}\n    ${schema}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${rewriteAssets(rendered)}</div>`)
    const destination = route === '/404' ? path.join(output, '404.html') : path.join(output, route.slice(1), 'index.html')
    await mkdir(path.dirname(destination), { recursive: true })
    await writeFile(destination, html)
  }
  const locations = seoPaths.map((route) => `  <url><loc>${canonicalUrl(route)}</loc></url>`).join('\n')
  await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`)
  await writeFile(path.join(output, 'llms.txt'), `# Patsonic Power Tech LLP\n\n> Electrical panels, industrial automation and connected engineering in Vadodara, Gujarat.\n\n## Pages\n\n- [Company](${canonicalUrl('/about')}): Company background and engineering approach.\n- [Solutions](${canonicalUrl('/products')}): LV switchboards, automation, turnkey solutions and industrial components.\n- [Services](${canonicalUrl('/services')}): Engineering, commissioning and industrial support.\n- [Applications](${canonicalUrl('/projects')}): Industry applications, not verified project case studies.\n- [Contact](${canonicalUrl('/contact')}): Contact information and enquiry options.\n\nContent and photographs include references from the previous company portfolio; confirm current details with the team. ${siteUrl}/\n`)
  console.log(`Pre-rendered ${seoPaths.length} pages, 404, sitemap and llms.txt.`)
} finally {
  await vite.close()
}
