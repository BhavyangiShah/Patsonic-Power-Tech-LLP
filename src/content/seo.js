import { contact, productDetails, productFamilies } from './siteData'
import { catalogCategories, partnerBrands, projectShowcases } from './catalogData'
import { productGuidance } from './productGuidance'

export const siteUrl = 'https://www.patsonicpowertech.com'
const brand = 'Patsonic Power Tech LLP'
export const socialImage = `${siteUrl}/images/patsonic-power-tech-logo.png`

const pages = {
  '/': ['Electrical Panels & Industrial Automation in Vadodara', 'Explore electrical control panels, industrial automation and integrated engineering solutions from Patsonic Power Tech LLP in Vadodara, Gujarat.'],
  '/about': ['Electrical Engineering Company in Vadodara', 'Learn about Patsonic Power Tech LLP and its application-led approach to electrical panels, industrial automation and project support.'],
  '/about/leadership': ['Our Leadership', 'Meet the leadership associated with the company’s electrical engineering, project execution and plant maintenance background.'],
  '/about/manufacturing': ['Manufacturing Excellence & Quality Certification', 'Explore Patsonic Power Tech LLP’s 7-stage manufacturing, inspection, FAT validation, and IS / IEC quality practices.'],
  '/about/brochure': ['Company Brochure', 'View and download the official Patsonic Power Tech LLP company brochure covering products, manufacturing, global reach, and clients.'],
  '/turnkey-solution': ['End-to-End Turnkey Project Solutions', 'End-to-end HT/LT panels, transformers, DG sets, busducts, cable trays, automation, EMS, installation, and commissioning from one team.'],
  '/products': ['Electrical Panels & Automation Solutions', 'Explore LV switchboards, industrial automation, turnkey engineering and component requirements for electrical and control systems.'],
  '/services': ['Electrical & Industrial Automation Services', 'Explore engineering, software, commissioning, training, energy review and maintenance support for electrical and automation systems.'],
  '/services/consultancy': ['Electrical Engineering & Consultancy', 'Explore electrical engineering and consultancy for industrial, commercial and residential applications, from requirements to coordinated design.'],
  '/services/industrial': ['Industrial Automation Services & Support', 'Explore industrial automation engineering, software development, commissioning, training and maintenance support.'],
  '/projects': ['Featured Project Case Studies', 'Explore real export and turnkey automation projects executed by Patsonic Power Tech LLP, including IGG Uganda and Naveen Fluorine Surat.'],
  '/industries': ['Industries We Serve & Applications', 'Explore reference applications for power distribution, automation and control across manufacturing, process and material-handling industries.'],
  '/gallery': ['Electrical Panel & Automation Gallery', 'Explore photographs of switchboards, automation panels and engineering work by Patsonic Power Tech LLP.'],
  '/careers': ['Engineering Careers & Expressions of Interest', 'Share an expression of interest in electrical engineering, automation, site support or technical coordination with Patsonic Power Tech LLP.'],
  '/contact': ['Contact Patsonic Power Tech LLP in Vadodara', 'Contact Patsonic Power Tech LLP in Makarpura GIDC, Vadodara for electrical panel, industrial automation and project enquiries.'],
}

const familyTitles = {
  'lv-switchboards': 'LV Switchboards & Electrical Control Panels',
  'automation-drives': 'Industrial Automation & Drives',
  'turnkey-solutions': 'Turnkey Electrical & Automation Solutions',
  'industrial-components': 'Authorized Partner Components — ADCAB & Neptune',
}
for (const item of productFamilies) {
  pages[`/products/${item.slug}`] = [familyTitles[item.slug], item.intro]
}
const detailMetadata = {
  'pcc-panel': ['PCC Panels | Power Control Centres', 'Explore PCC panels for incoming power distribution, feeder protection and electrical control. Share your load and fault-level requirements.'],
  'mcc-panel': ['MCC Panels | Motor Control Centres', 'Explore MCC panels for motor starters, protection and control. Discuss motor ratings, starting methods and control interfaces.'],
  'apfc-panel': ['APFC Panels | Power Factor Correction', 'Explore automatic power factor correction panels, capacitor stages and harmonic considerations for changing electrical loads.'],
  'amf-panel': ['AMF Panels | Automatic Mains Failure', 'Explore AMF panels for mains monitoring, standby generator sequencing and supply transfer. Discuss your interlocking requirements.'],
  'bus-ducts': ['Bus Ducts | Electrical Power Distribution', 'Explore bus ducts for electrical distribution, including conductor, installation, current and fault-duty considerations.'],
  'dcs-systems': ['DCS Systems | Distributed Process Control', 'Explore distributed control systems for process control, field I/O and operator information, with architecture based on plant requirements.'],
  'plc-systems': ['PLC Automation | Machine & Process Control', 'Explore PLC automation for machine and process sequences, control cabinets, operator interfaces, testing and commissioning.'],
  'hmi-scada': ['HMI & SCADA | Industrial Visualization', 'Explore HMI and SCADA for operator visualization and monitoring, with interfaces shaped around the process and its control systems.'],
  'vfd-drives': ['VFD Drives | Variable Frequency Drives', 'Explore variable frequency drives for motor speed and torque control. Consider the load, motor, speed range and operating duty.'],
}
for (const item of productDetails) {
  pages[`/products/${item.family}/${item.slug}`] = detailMetadata[item.slug]
}
for (const cat of catalogCategories) {
  pages[`/catalog/${cat.slug}`] = [`${cat.name} Range`, cat.intro]
  for (const item of cat.items) {
    const itemTitle = item.name === cat.name ? `${item.name} Overview & Features` : `${item.name} — ${cat.name}`
    pages[`/catalog/${cat.slug}/${item.slug}`] = [itemTitle, item.description]
  }
}
for (const brand of partnerBrands) {
  pages[`/partners/${brand.slug}`] = [`${brand.name} Authorized Partner Products`, brand.intro]
}
for (const proj of projectShowcases) {
  pages[`/projects/${proj.slug}`] = [`${proj.shortTitle}`, proj.summary]
}

export const seoPaths = Object.keys(pages)
export const normalizePath = (path) => path === '/' ? '/' : path.replace(/\/+$/, '') || '/'
export const canonicalUrl = (path) => `${siteUrl}${normalizePath(path) === '/' ? '/' : `${normalizePath(path)}/`}`

export const homeFaqs = [
  { question: 'What electrical and automation solutions can I discuss?', answer: 'The portfolio covers LV switchboards, automation and drives, turnkey electrical and instrumentation solutions, and industrial component requirements.' },
  { question: 'Which switchboard applications are covered?', answer: 'The switchboard range includes power control centres, motor control centres, power-factor correction panels, automatic mains failure panels and bus ducts. Final ratings and scope are confirmed for each project.' },
  { question: 'Where is the team located?', answer: 'The listed contact address is in Makarpura G.I.D.C. Estate, Vadodara, Gujarat. Contact the team to discuss your application.' },
]

export function getSeo(pathname) {
  const path = normalizePath(pathname)
  const entry = pages[path]
  if (!entry) return { title: `Page not found | ${brand}`, description: 'This page does not exist. Explore Patsonic Power Tech LLP solutions and services.', robots: 'noindex, follow' }
  const [name, description] = entry
  const url = canonicalUrl(path)
  const organization = {
    '@type': 'LocalBusiness', '@id': `${siteUrl}/#organization`, name: brand,
    url: `${siteUrl}/`, logo: socialImage, email: contact.email,
    ...(contact.enquiry[0] ? { telephone: contact.enquiry[0].replaceAll(' ', '') } : {}),
    address: { '@type': 'PostalAddress', streetAddress: `${contact.address[0]}, ${contact.address[1]}`, addressLocality: 'Vadodara', addressRegion: 'Gujarat', postalCode: '390010', addressCountry: 'IN' },
    hasMap: contact.map,
  }
  const graph = [organization]
  if (path !== '/') {
    const segments = path.slice(1).split('/')
    const breadcrumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('/') }]
    const parent = segments.length > 1 ? `/${segments.slice(0, -1).join('/')}` : ''
    const family = productFamilies.find((item) => parent === `/products/${item.slug}`)
    const catParent = catalogCategories.find((c) => parent === `/catalog/${c.slug}`)
    const catItem = catParent?.items.find((i) => path === `/catalog/${catParent.slug}/${i.slug}`)
    if (parent && pages[parent]) {
      breadcrumbs.push({
        '@type': 'ListItem',
        position: 2,
        name: family?.name || catParent?.name || (parent === '/products' ? 'Solutions' : parent === '/about' ? 'About' : 'Services'),
        item: canonicalUrl(parent),
      })
    }
    const currentProduct = productDetails.find((item) => path === `/products/${item.family}/${item.slug}`) || productFamilies.find((item) => path === `/products/${item.slug}`) || catItem
    const currentProject = projectShowcases.find((p) => path === `/projects/${p.slug}`)
    const labels = {
      '/about': 'About the company', '/about/leadership': 'Our leadership',
      '/about/manufacturing': 'Manufacturing & Quality', '/about/brochure': 'Brochure',
      '/products': 'Our solutions', '/turnkey-solution': 'Turnkey Solution',
      '/services': 'Our services', '/services/consultancy': 'Engineering & consultancy',
      '/services/industrial': 'Industrial services', '/projects': 'Projects',
      '/industries': 'Industries We serve',
      '/gallery': 'Product gallery', '/careers': 'Careers', '/contact': 'Contact',
      ...Object.fromEntries(catalogCategories.map((c) => [`/catalog/${c.slug}`, c.name])),
      ...Object.fromEntries(partnerBrands.map((b) => [`/partners/${b.slug}`, b.name])),
      ...Object.fromEntries(projectShowcases.map((p) => [`/projects/${p.slug}`, p.shortTitle])),
    }
    breadcrumbs.push({ '@type': 'ListItem', position: breadcrumbs.length + 1, name: currentProduct?.name || currentProject?.shortTitle || labels[path], item: url })
    graph.push({ '@type': 'BreadcrumbList', itemListElement: breadcrumbs })
  }
  const product = productDetails.find((item) => path === `/products/${item.family}/${item.slug}`)
  if (product) graph.push({ '@type': 'Product', name: product.name, description: product.intro, url })
  const catalogSingle = catalogCategories.flatMap((c) => c.items.map((i) => ({ ...i, categorySlug: c.slug }))).find((i) => path === `/catalog/${i.categorySlug}/${i.slug}`)
  if (catalogSingle) graph.push({ '@type': 'Product', name: catalogSingle.name, description: catalogSingle.description, url })
  if (path === '/services/consultancy' || path === '/services/industrial') {
    const consultancy = path === '/services/consultancy'
    graph.push({
      '@type': 'Service', name: consultancy ? 'Engineering & consultancy' : 'Industrial services',
      description: consultancy ? 'Electrical consultancy for industrial, commercial and residential applications, coordinated with customers, architects and electrical contractors.' : 'From engineering and software to commissioning, training, energy review and maintenance: support the complete operating life of your electrical and automation systems.',
      url, provider: { '@id': `${siteUrl}/#organization` },
    })
  }
  const faqs = path === '/' ? homeFaqs : product && productGuidance[product.slug]?.faqs
  if (faqs) graph.push({ '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) })
  const title = `${name} | ${brand}`
  return {
    title, description, canonical: url,
    social: {
      'og:title': title, 'og:description': description, 'og:type': 'website', 'og:url': url,
      'og:site_name': brand, 'og:image': socialImage, 'og:image:alt': `${brand} logo`,
      'og:image:width': '1200', 'og:image:height': '552',
      'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': description,
      'twitter:image': socialImage, 'twitter:image:alt': `${brand} logo`,
    },
    robots: 'index, follow', schema: { '@context': 'https://schema.org', '@graph': graph },
  }
}
