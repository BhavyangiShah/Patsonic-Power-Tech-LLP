import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { createServer } from 'vite'

test('production pages expose indexable HTML, canonical URLs and valid schema', async () => {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
  try {
    const { canonicalUrl, getSeo, seoPaths, homeFaqs, socialImage } = await vite.ssrLoadModule('/src/content/seo.js')
    const { productDetails } = await vite.ssrLoadModule('/src/content/siteData.js')
    const { productGuidance } = await vite.ssrLoadModule('/src/content/productGuidance.js')
    const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    assert.deepEqual(Object.keys(productGuidance).sort(), productDetails.map((product) => product.slug).sort())
    await access('dist/images/patsonic-power-tech-logo.png')
    await access('dist/images/legacy/industrial-automation-control-room-reference.jpg')
    const sitemap = await readFile('dist/sitemap.xml', 'utf8')
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
    assert.deepEqual(urls, seoPaths.map(canonicalUrl))
    const titles = new Set()
    const descriptions = new Set()
    for (const route of seoPaths) {
      const html = await readFile(path.join('dist', route.slice(1), 'index.html'), 'utf8')
      const title = html.match(/<title>(.*?)<\/title>/)?.[1]
      const description = html.match(/<meta name="description" content="([^"]*)" \/>/)?.[1]
      assert.ok(title && description, `Missing metadata for ${route}`)
      titles.add(title)
      descriptions.add(description)
      assert.ok(html.includes(`<link rel="canonical" href="${canonicalUrl(route)}" />`), route)
      const seo = getSeo(route)
      for (const [key, value] of Object.entries(seo.social)) {
        const attribute = key.startsWith('og:') ? 'property' : 'name'
        assert.ok(html.includes(`<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`), `${route}: ${key}`)
      }
      assert.match(html, /<meta name="robots" content="index, follow" \/>/)
      assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, route)
      assert.ok(html.includes('<main '), `Missing pre-rendered content for ${route}`)
      assert.ok(!html.includes('Hover, focus, or tap a solution to explore its concept.'), route)
      const json = html.match(/<script type="application\/ld\+json" data-seo-schema>(.*?)<\/script>/)?.[1]
      const graph = JSON.parse(json)['@graph']
      assert.equal(graph.find((item) => item['@type'] === 'LocalBusiness')?.logo, socialImage, route)
      if (route !== '/') assert.ok(graph.some((item) => item['@type'] === 'BreadcrumbList'), route)
      if (route.split('/').length === 4 && route.startsWith('/products/')) {
        assert.ok(graph.some((item) => item['@type'] === 'Product'), route)
        const product = productDetails.find((item) => route === `/products/${item.family}/${item.slug}`)
        const guidance = productGuidance[product.slug]
        const faqSchema = graph.find((item) => item['@type'] === 'FAQPage')
        assert.deepEqual(faqSchema.mainEntity.map((item) => [item.name, item.acceptedAnswer.text]), guidance.faqs.map((item) => [item.question, item.answer]), route)
        for (const faq of guidance.faqs) assert.ok(html.includes(escapeHtml(faq.question)) && html.includes(escapeHtml(faq.answer)), route)
        for (const link of guidance.related) assert.ok(html.includes(`href="${escapeHtml(link.to)}"`), `${route}: ${link.to}`)
        assert.ok(html.includes(`<h1 tabindex="-1">${escapeHtml(product.name)}</h1>`), route)
      }
      if (route === '/services/consultancy' || route === '/services/industrial') {
        assert.ok(graph.some((item) => item['@type'] === 'Service'), route)
      }
      for (const img of html.matchAll(/<img\s[^>]*>/g)) assert.match(img[0], /\salt="[^"]*"/, route)
      if (route === '/') {
        assert.ok(graph.some((item) => item['@type'] === 'FAQPage'))
        for (const faq of homeFaqs) assert.ok(html.includes(faq.question) && html.includes(faq.answer))
      }
    }
    assert.equal(titles.size, seoPaths.length)
    assert.equal(descriptions.size, seoPaths.length)
    const notFound = await readFile('dist/404.html', 'utf8')
    assert.match(notFound, /content="noindex, follow"/)
    assert.doesNotMatch(notFound, /<meta (?:property="og:|name="twitter:)/)
    assert.equal(getSeo('/missing').social, undefined)
  } finally {
    await vite.close()
  }
})

test('robots policy permits search while opting out named training crawlers', async () => {
  const robots = await readFile('dist/robots.txt', 'utf8')
  assert.match(robots, /User-agent: \*\s+Allow: \//)
  for (const bot of ['GPTBot', 'Google-Extended', 'CCBot', 'ClaudeBot']) {
    assert.match(robots, new RegExp(`User-agent: ${bot}\\s+Disallow: /`))
  }
  for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot', 'Claude-User', 'Googlebot', 'bingbot']) {
    assert.doesNotMatch(robots, new RegExp(`User-agent: ${bot}\\s+Disallow: /`, 'i'))
  }
  assert.match(robots, /Sitemap: https:\/\/www\.patsonicpowertech\.com\/sitemap\.xml/)
})

test('service overview links to detailed industrial deliverables', async () => {
  const overview = await readFile('dist/services/index.html', 'utf8')
  const industrial = await readFile('dist/services/industrial/index.html', 'utf8')
  assert.ok(overview.replaceAll('<!-- -->', '').includes('Explore electrical system design support'))
  assert.ok(overview.includes('href="/services/industrial"'))
  assert.ok(!overview.includes('Single-line diagrams &amp; load calculations'))
  assert.ok(industrial.includes('Single-line diagrams &amp; load calculations'))
})
