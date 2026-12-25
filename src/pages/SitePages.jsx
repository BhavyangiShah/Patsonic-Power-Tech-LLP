import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { Icon, SolutionArtwork } from '../components/EngineeringArt'
import PageArt from '../components/PageArt'
import EnergyLink from '../components/EnergyLink'
import { InternalNavigation } from '../components/SiteNavigation'
import { contact, galleryImages, imagePath, industryApplications, productDetails, productFamilies, serviceAreas } from '../content/siteData'
import { catalogCategories, companyStory, partnerBrands } from '../content/catalogData'
import { buildBasicsTemplate, getContactBasics } from '../content/contactBasics'
import { productGuidance } from '../content/productGuidance'
import { BrochurePage, CatalogProductPage, ManufacturingPage, PartnerPage, ProductCategoryPage, ProjectDetailPage, ProjectsShowcasePage, TurnkeySolutionPage } from './CatalogPages'
import { downloadTextFile } from '../utils/download'
import { createEmailLink, openEmailDraft } from '../utils/email'
import './SitePages.css'

export function SiteImage({ image, alt, className = '', caption, contain = false, as: Element = 'figure' }) {
  const [failed, setFailed] = useState(false)
  return <Element className={`site-image ${contain ? 'image-contain' : ''} ${className}`}>
    {image && !failed ? <img src={imagePath(image)} alt={alt} loading="lazy" decoding="async" width="1000" height="750" onError={() => { console.error(`Unable to load site image: ${image}`); setFailed(true) }} /> : <div className="image-placeholder"><Icon name="layers" /><strong>{failed ? 'Image unavailable' : 'Your photograph here'}</strong><span>{alt}</span></div>}
    {caption && <figcaption>{caption}</figcaption>}
  </Element>
}

function PageHeader({ label, title, intro, art = 'blueprint', family, onEnquire, hideInternalNav = false }) {
  const location = useLocation()
  return <><section className="interior-hero" data-motion-region>
    <div className="container">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span>{family && <><Link to={family.path}>{family.name}</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{label}</span></nav>
      <div className="interior-hero-grid">
        <div className="interior-copy" data-reveal><span className="eyebrow"><span />{label.toUpperCase()}</span><h1 tabIndex={-1}>{title}</h1><p>{intro}</p><div className="interior-actions"><Link className="button button-primary" to={`${location.pathname}#details`}>Explore the details <Icon name="diagonal" /></Link>{onEnquire && <button className="text-button" onClick={onEnquire}>Discuss your application <Icon /></button>}</div></div>
        <div className="interior-art">{typeof art === 'number' ? <SolutionArtwork index={art} /> : <PageArt variant={art} />}</div>
      </div>
      <div className="interior-footnote"><span>POWER. PRECISION. POSSIBILITY.</span><span>Powering Progress. Connecting Possibilities.</span></div>
    </div>
  </section>{!hideInternalNav && <InternalNavigation />}</>
}

function SectionTitle({ label, children, text }) {
  return <div className="section-heading" data-reveal><div><span className="eyebrow eyebrow-highlight"><span />{label}</span><h2>{children}</h2></div>{text && <p>{text}</p>}</div>
}

function BulletList({ items }) {
  return <ul className="engineering-list">{items.map((item) => <li key={item}><Icon name="check" /><span>{item}</span></li>)}</ul>
}

const LEADERS = [
  { name: 'Manish Patwa', image: 'manish-patwa.jpg', initials: 'MP', role: 'Co-Founder & Leadership', bio: 'Co-founder driving industrial operations, manufacturing discipline, and customer-focused electrical solutions since 2016.' },
  { name: 'Manan Patwa', image: 'manan-patwa.jpg', initials: 'MP', role: 'Co-Founder & Leadership', bio: 'Experience across electrical-system design, project execution, and industrial control panel engineering.' },
  { name: 'Nirman Patwa', image: 'nirman-patwa.jpg', initials: 'NP', role: 'Co-Founder & Leadership', bio: 'Experience in switchboard manufacturing, project coordination, and plant-maintenance systems.' },
]

function LeadershipCards() {
  return (
    <div className="leadership-grid leadership-grid-3">
      {LEADERS.map((leader, idx) => (
        <article className="leader-card-compact leader-card-anim" key={leader.name} style={{ '--stagger': idx }} data-reveal>
          {leader.image ? (
            <SiteImage image={leader.image} alt={`${leader.name}, Patsonic Power Tech LLP leadership`} className="leader-portrait" />
          ) : (
            <div className="leader-portrait leader-portrait-placeholder" role="img" aria-label={`${leader.name} portrait placeholder`}>
              <span>{leader.initials}</span>
            </div>
          )}
          <div className="leader-copy">
            <span className="eyebrow">{leader.role.toUpperCase()}</span>
            <h3>{leader.name}</h3>
            <p>{leader.bio}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

function AboutPage({ onEnquire }) {
  return <>
    <PageHeader label="About the company" title={<>Engineering starts<br />with <em>understanding.</em></>} intro="Every industry deserves a smarter, safer, more reliable and innovative power solution — delivered through one trusted partner." art="people" onEnquire={onEnquire} hideInternalNav />
    <section className="section" id="company"><div className="container story-grid" id="details">
      <figure className="site-image about-electrical-figure" data-reveal>
        <img src={`${import.meta.env.BASE_URL}images/about-electrical-engineering.jpg`} alt="Electrical engineer wiring and testing an industrial control panel at Patsonic Power Tech LLP" loading="lazy" decoding="async" />
        <figcaption>Electrical control panel wiring &amp; inspection — Patsonic Power Tech LLP</figcaption>
      </figure>
      <div className="editorial-copy" data-reveal>
        <h2>One partner for complete<br /><em>electrical solutions.</em></h2>
        <p>At Patsonic Power Tech LLP, we provide electrical engineering and supply solutions for industrial and infrastructure projects. From electrical control panels to project-level supply, we aim to make project execution simpler, more coordinated, and dependable for our customers.</p>
        <p>Our manufacturing journey began in 2016, when Mr. Manan Patwa, Mr. Nirman Patwa, and Mr. Manish Patwa established our unit at Makarpura GIDC, Vadodara, Gujarat as Parasmani Switch Tech. In 2026, we took the next step forward by rebranding as Patsonic Power Tech LLP, reflecting our broader capabilities and continued ambitions.</p>
        <p>Our technical team understands each application and coordinates connected requirements across power, control &amp; automation panels, energy management systems, cables, capacitors, transformers, DG sets, and stabilizers. Drawing on 10+ years of industrial experience and exports to 10+ countries, our facility operates under strict IS/IEC-61439-1 standards with ISO 9001:2015, CPRI, ERDA, and ZED certifications.</p>
        <div className="interior-actions"><Link className="inline-link" to="/about/manufacturing">Manufacturing &amp; Quality <Icon name="diagonal" /></Link><Link className="inline-link" to="/about/brochure">Download Brochure <Icon name="download" /></Link></div>
      </div>
    </div></section>
    <section className="section page-surface" id="vision-mission"><div className="container"><SectionTitle label="VISION, MISSION & MILESTONES" text="Our purpose, our commitment, and the journey behind Patsonic Power Tech LLP.">Driven by purpose.<br /><em>Proven by delivery.</em></SectionTitle><div className="value-grid">{[
      ['Vision', companyStory.vision],
      ['Mission', companyStory.mission],
      ['Core Values', companyStory.values[0]],
      ['Trust & Reputation', companyStory.values[1]],
    ].map(([title, text], index) => <article className="value-card" key={title} data-reveal><span className="large-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="process-grid" style={{ marginTop: 44 }}>{companyStory.milestones.map((m, idx) => <div className="process-step" key={m.title} data-reveal><span className="process-dot">0{idx + 1}<Icon name="diagonal" /></span><span className="eyebrow" style={{ marginTop: 14 }}>{m.label.toUpperCase()}</span><h3>{m.title}</h3><p>{m.text}</p></div>)}</div></div></section>
    <section className="section" id="leadership"><div className="container"><SectionTitle label="LEADERSHIP" text="Founding partners leading electrical design, manufacturing, and project execution since 2016.">People behind<br /><em>the connections.</em></SectionTitle><LeadershipCards /></div></section>
  </>
}

function LeadershipPage({ onEnquire }) {
  return <>
    <PageHeader label="Our leadership" family={{ name: 'About', path: '/about' }} title={<>People behind<br />the <em>connections.</em></>} intro="Practical experience in electrical design, project execution and plant maintenance informs the engineering approach." art="people" onEnquire={onEnquire} hideInternalNav />
    <section className="section" id="details"><div className="container"><SectionTitle label="TECHNICAL LEADERSHIP" text="Founding partners guiding Patsonic Power Tech LLP since 2016.">Experience, applied.<br /><em>Systems, considered.</em></SectionTitle><LeadershipCards /></div></section>
  </>
}

function ProductsPage({ onEnquire }) {
  return <>
    <PageHeader label="Our solutions" title={<>The right parts.<br />The <em>whole picture.</em></>} intro="Explore PCC, MCC, APFC, Automation, RTCC, Control Panels, Bus Duct Trunking, and EMS Systems." art="industry" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container solution-directory">{catalogCategories.map((item, index) => <article className="directory-row" key={item.slug} data-reveal><span className="large-index">0{index + 1}</span><div><span className="eyebrow">{item.eyebrow}</span><h2><Link to={`/catalog/${item.slug}`}>{item.name}</Link></h2><p>{item.intro}</p><Link className="inline-link" to={`/catalog/${item.slug}`}>Explore {item.name} <Icon name="diagonal" /></Link></div><figure className="site-image image-contain"><img src={`${import.meta.env.BASE_URL}images/products/${item.image}`} alt={`${item.name} — Patsonic Power Tech LLP`} loading="lazy" /></figure></article>)}</div></section>
  </>
}

function FamilyPage({ onEnquire }) {
  const { family } = useParams()
  const item = productFamilies.find((product) => product.slug === family)
  if (!item) return <NotFoundPage />
  const details = productDetails.filter((detail) => detail.family === family)
  return <>
    <PageHeader label={item.name} family={{ name: 'Solutions', path: '/products' }} title={item.title} intro={item.intro} art={item.art} onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container product-introduction"><div className="editorial-copy" data-reveal><span className="eyebrow">{item.category}</span><h2>The application<br /><em>sets the direction.</em></h2><p>{item.body}</p><BulletList items={item.features} /></div><div><SiteImage key={item.image} image={item.image} alt={item.imageAlt || `${item.name} — Patsonic Power Tech LLP`} contain /><p className="technical-note">{item.note}</p></div></div></section>
    {family === 'industrial-components' && (
      <section className="section page-surface" id="partners">
        <div className="container">
          <SectionTitle label="AUTHORIZED CHANNEL PARTNERS" text="Genuine manufacturer-backed cables, power quality equipment, and IEC 60309 connectivity supplied in Vadodara.">
            Backed by trusted<br /><em>partner brands.</em>
          </SectionTitle>
          <div className="partner-brand-grid">
            {partnerBrands.map((brand) => (
              <Link className="partner-brand-tile" key={brand.slug} to={`/partners/${brand.slug}`} data-reveal>
                <div className="partner-brand-logo">
                  <img src={brand.logo} alt={`${brand.name} official logo`} loading="lazy" />
                </div>
                <p>{brand.intro}</p>
                <span className="inline-link">Explore {brand.name} range <Icon name="diagonal" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    )}
    {details.length > 0 && <section className="section page-surface"><div className="container"><SectionTitle label="EXPLORE THE RANGE" text="Open a product for its operating purpose, engineering considerations and imagery.">More detail.<br /><em>A clearer decision.</em></SectionTitle><div className="detail-card-grid">{details.map((detail) => <Link className="detail-card" key={detail.slug} to={`/products/${family}/${detail.slug}`} data-reveal><SiteImage image={detail.image} alt={detail.imageAlt || `${detail.name} — Patsonic Power Tech LLP`} contain /><div><span className="eyebrow">{detail.label}</span><h3>{detail.name}</h3><p>{detail.intro}</p><span className="inline-link">View product <Icon name="diagonal" /></span></div></Link>)}</div></div></section>}
    {item.applications && <section className="section page-surface"><div className="container"><SectionTitle label="PROJECT APPLICATIONS">From plant utilities<br /><em>to process systems.</em></SectionTitle><div className="application-tags">{item.applications.map((application) => <span key={application}><Icon name="check" />{application}</span>)}</div></div></section>}
    <section className="section"><div className="container"><SectionTitle label="FROM REQUIREMENT TO REALITY">An engineered path.<br /><em>Not a shortcut.</em></SectionTitle><div className="process-grid">{item.steps.map((step, index) => <div className="process-step" key={step} data-reveal><span className="process-dot">0{index + 1}<Icon name="diagonal" /></span><h3>{step}</h3></div>)}</div></div></section>
  </>
}

function ProductDetailPage({ onEnquire }) {
  const { family, detail } = useParams()
  const item = productDetails.find((product) => product.slug === detail && product.family === family)
  const parent = productFamilies.find((product) => product.slug === family)
  if (!item || !parent) return <NotFoundPage />
  const guidance = productGuidance[item.slug]
  return <>
    <PageHeader label={item.name} family={{ name: parent.name, path: `/products/${family}` }} title={item.name} intro={item.intro} art={parent.art} onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container product-detail-layout"><aside className="range-sidebar"><span className="eyebrow">IN THIS RANGE</span>{productDetails.filter((product) => product.family === family).map((product) => <Link key={product.slug} to={`/products/${family}/${product.slug}`} aria-current={product.slug === detail ? 'page' : undefined}>{product.name}<Icon name="diagonal" /></Link>)}<Link to={`/products/${family}`}>Back to {parent.name}<Icon name="arrow" /></Link></aside><div><SiteImage key={item.image} image={item.image} alt={item.imageAlt || `${item.name} — Patsonic Power Tech LLP`} contain /><div className="editorial-copy detail-description" data-reveal><h2>{item.name}.<br /><em>In context.</em></h2>{item.paragraphs.map((text) => <p key={text}>{text}</p>)}<BulletList items={item.features} /><Link className="button button-primary" to={`/contact?interest=${encodeURIComponent(item.name)}`}>Discuss this product <Icon name="diagonal" /></Link></div></div></div></section>
    {guidance && <section className="section page-surface"><div className="container"><SectionTitle label="PRODUCT QUESTIONS">Plan your enquiry.<br /><em>Know what to share.</em></SectionTitle><div className="faq-list">{guidance.faqs.map(({ question, answer }) => <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div><nav className="related-resources" aria-label="Related solutions"><h3>Related solutions</h3>{guidance.related.map((link) => <Link className="inline-link" key={link.to} to={link.to}>{link.label} <Icon name="diagonal" /></Link>)}</nav></div></section>}
  </>
}

function ServicesPage({ consultancy = false, industrial = false, onEnquire }) {
  const title = consultancy ? <>Design the right<br /><em>starting point.</em></> : industrial ? <>Keep the system<br /><em>moving forward.</em></> : <>Expertise, where<br />it <em>makes a difference.</em></>
  const label = consultancy ? 'Engineering & consultancy' : industrial ? 'Industrial services' : 'Our services'
  const intro = consultancy ? 'Electrical consultancy for industrial, commercial and residential applications, coordinated with customers, architects and electrical contractors.' : industrial ? 'From engineering and software to commissioning, training, energy review and maintenance: support the complete operating life of your electrical and automation systems.' : 'Explore electrical consultancy and industrial support, from system design to commissioning and maintenance.'
  return <>
    <PageHeader label={label} family={consultancy || industrial ? { name: 'Services', path: '/services' } : undefined} title={title} intro={intro} art={consultancy ? 'blueprint' : 'service'} onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container">
      {consultancy ? <div className="story-grid"><div className="technical-canvas" data-motion-region><PageArt variant="blueprint" /><span>DESIGN / COORDINATE / DOCUMENT</span></div><div className="editorial-copy" data-reveal><span className="eyebrow">BEFORE THE FIRST CONNECTION</span><h2>Every project<br /><em>has its own brief.</em></h2><p>Electrical consultancy starts with the strategic objective and turns it into a coordinated design. The role connects the client’s operational knowledge with the technical work carried out by the electrical contractor.</p><p>Based in Vadodara, our in-house manufacturing and consultancy team brings design, practical implementation, and energy-efficient thinking together.</p><BulletList items={['Requirements and design coordination', 'Electrical plans and engineering schemes', 'Collaboration with architects and contractors', 'Project-specific documentation and technical support']} /></div></div> : <><SectionTitle label="OUR SERVICES" text="Seven core electrical panel services covering design, maintenance, breakdown support, refurbishment, retrofitting, expansion, and commissioning.">From system design<br /><em>to site commissioning.</em></SectionTitle><div className="service-scope-grid">{serviceAreas.map((service, index) => <article className="scope-card" key={service.title} data-reveal><div className="scope-title"><span>0{index + 1}</span><Icon name={service.icon} /></div><h3>{service.title}</h3><p>{service.text}</p>{industrial ? <BulletList items={service.deliverables} /> : <Link className="inline-link" to="/services/industrial">Explore {service.title.toLowerCase()} support <Icon name="diagonal" /></Link>}</article>)}</div></>}
    </div></section>
    {industrial && <section className="section page-surface"><div className="container story-grid"><SiteImage image="site-support.png" alt="Site support and commissioning — Patsonic Power Tech LLP" /><div className="editorial-copy" data-reveal><span className="eyebrow">DELIVERY & DOCUMENTATION</span><h2>Consider the handover.<br /><em>From the beginning.</em></h2><p>The service scope can connect engineering, FAT, pre-commissioning, commissioning, SAT, training and handover. Drawings and schedules are coordinated with the installation and the needs of the operating team.</p><p>Maintenance and annual-service arrangements are agreed against the equipment, site requirements and the support scope.</p><Link className="inline-link" to="/services/consultancy">Explore engineering consultancy <Icon name="diagonal" /></Link></div></div></section>}
    {!industrial && <section className="section page-surface"><div className="container service-route-links"><Link to={consultancy ? '/services/industrial' : '/services/consultancy'}><span className="eyebrow">CONTINUE EXPLORING</span><h2>{consultancy ? 'Industrial services' : 'Engineering & consultancy'}</h2><Icon name="diagonal" /></Link>{!consultancy && <Link to="/services/industrial"><span className="eyebrow">KEEP OPERATIONS CONNECTED</span><h2>Industrial services</h2><Icon name="diagonal" /></Link>}</div></section>}
  </>
}

function IndustriesPage({ onEnquire }) {
  return <>
    <PageHeader label="Industries we serve" title={<>Different processes.<br /><em>Connected thinking.</em></>} intro="Explore the industry sectors we serve, from power distribution and process automation to material handling." art="industry" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container"><div className="industry-project-grid">{industryApplications.map((item) => <article className="industry-project" key={item.slug}><SiteImage image={item.image} alt={`${item.name} — Patsonic Power Tech LLP`} /><div><Icon name={item.icon} /><h2>{item.name}</h2><BulletList items={item.applications} /><Link className="inline-link" to={item.slug === 'power' ? '/products/lv-switchboards' : item.slug === 'handling' ? '/products/turnkey-solutions' : '/products/automation-drives'}>{item.slug === 'power' ? 'Explore LV switchboards' : item.slug === 'handling' ? 'Explore turnkey solutions' : 'Explore automation and drives'} <Icon name="diagonal" /></Link><Link className="inline-link" to={`/contact?interest=${encodeURIComponent(item.name)}`}>Discuss an application <Icon name="diagonal" /></Link></div></article>)}</div></div></section>
  </>
}

function GalleryPage({ onEnquire }) {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const images = galleryImages.filter((image) => category === 'All' || image.category === category)
  const [selected, setSelected] = useState(null)
  const dialogRef = useRef(null)
  const photo = selected === null ? null : images[selected]
  useEffect(() => {
    const dialog = dialogRef.current
    if (photo && !dialog.open) dialog.showModal()
    if (!photo && dialog.open) dialog.close()
    if (!photo) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [photo])
  const change = (step) => setSelected((index) => (index + step + images.length) % images.length)
  return <>
    <PageHeader label="Product gallery" title={<>The details.<br /><em>Up close.</em></>} intro="Switchboards, automation panels and system integration work from Patsonic Power Tech LLP." art="blueprint" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container"><div className="gallery-filters" role="group" aria-label="Filter product photographs">{['All', 'Switchboards', 'Automation', 'Integration'].map((value) => <button key={value} aria-pressed={category === value} onClick={() => { setSelected(null); setParams(value === 'All' ? {} : { category: value }) }}>{value}</button>)}</div><p className="result-count" role="status">{images.length} {images.length === 1 ? 'image' : 'images'}. Select a photograph to enlarge it.</p><div className="photo-gallery">{images.map((image, index) => <button className="photo-card" key={image.image} onClick={() => setSelected(index)} aria-label={`Enlarge ${image.title}`}>    <SiteImage as="span" image={image.image} alt={`${image.title} — Patsonic Power Tech LLP`} contain /><span><span>{image.category}<strong>{image.title}</strong></span><Icon name="diagonal" /></span></button>)}</div>{!images.length && <div className="empty-results"><h2>No images match this filter.</h2><button className="button button-primary" onClick={() => setParams({})}>Show all photographs</button></div>}</div></section>
    <dialog className="gallery-dialog" ref={dialogRef} aria-labelledby="gallery-dialog-title" onClose={() => setSelected(null)} onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.currentTarget.close() } if (event.key === 'ArrowLeft') { event.preventDefault(); change(-1) } if (event.key === 'ArrowRight') { event.preventDefault(); change(1) } }} onClick={(event) => { if (event.target !== event.currentTarget) return; const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close() }}>
      <button className="dialog-close icon-button" aria-label="Close photograph" onClick={() => dialogRef.current.close()}><Icon name="close" /></button>
      {photo && <><SiteImage key={photo.image} image={photo.image} alt={`${photo.title} — Patsonic Power Tech LLP`} contain /><div className="lightbox-caption"><button className="icon-button" aria-label="Previous photograph" onClick={() => change(-1)}><Icon className="reverse-arrow" /></button><div><h2 id="gallery-dialog-title">{photo.title}</h2><p>{selected + 1} / {images.length}</p></div><button className="icon-button" aria-label="Next photograph" onClick={() => change(1)}><Icon /></button></div></>}
    </dialog>
  </>
}

function EmailDraftForm({ career = false }) {
  const [params] = useSearchParams()
  const initialInterest = params.get('interest') || ''
  const [trackedInterest, setTrackedInterest] = useState(initialInterest)
  const [interest, setInterest] = useState(initialInterest)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const formRef = useRef(null)
  if (trackedInterest !== initialInterest) {
    setTrackedInterest(initialInterest)
    setInterest(initialInterest)
  }
  const basics = career ? null : getContactBasics(interest)

  function insertBasics() {
    if (!basics) return
    const template = buildBasicsTemplate(basics)
    setMessage((current) => (current.trim() ? `${current.trim()}\n\n${template}` : template))
    setStatus('')
  }

  function buildPayload(formEl) {
    const fields = new FormData(formEl)
    const subject = `${career ? 'Career expression of interest' : 'Project enquiry'} - ${fields.get('interest')}`
    const body = `PATSONIC POWER TECH LLP\n${subject}\n\nName: ${fields.get('name')}\nEmail: ${fields.get('email')}\nPhone: ${fields.get('phone')}\n${career ? 'Current / last employer' : 'Company'}: ${fields.get('company')}\n\n${fields.get('message')}\n${career ? '\nResume: please attach your document manually in your email app.\n' : ''}\nPrepared on the website. Not automatically submitted.`
    return { subject, body, mailto: createEmailLink(contact.email, subject, body) }
  }

  function sendEmail(event) {
    event.preventDefault()
    const { mailto } = buildPayload(event.currentTarget)
    openEmailDraft(mailto)
    setStatus('Opening your email app. Review and send the message there.')
  }

  function downloadDraft() {
    const formEl = formRef.current
    if (!formEl) return
    const { body } = buildPayload(formEl)
    downloadTextFile(career ? 'patsonic-application.txt' : 'patsonic-enquiry.txt', body)
    setStatus('Draft downloaded.')
  }
  return <div className="email-form-panel"><span className="eyebrow">{career ? 'YOUR NEXT CHAPTER' : 'TELL US WHAT YOU HAVE IN MIND'}</span><h2>{career ? <>Bring your<br /><em>perspective.</em></> : <>Start the<br /><em>conversation.</em></>}</h2><form ref={formRef} onSubmit={sendEmail} onChange={() => setStatus('')}>
    <div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={200} /></label></div>
    <div className="form-row"><label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label><label>{career ? 'Current / last employer' : 'Company'}<input name="company" autoComplete="organization" maxLength={150} /></label></div>
    <label>{career ? 'Position or area of interest' : 'Product, service or application'}<input name="interest" required maxLength={120} value={interest} onChange={(event) => setInterest(event.target.value)} placeholder={career ? 'Your engineering discipline or preferred role' : 'For example, MCC panel or PLC modernization'} /></label>
    {basics && (
      <div className="contact-basics-box" aria-live="polite">
        <div className="contact-basics-head">
          <strong>{basics.label}</strong>
          <button type="button" className="contact-basics-btn" onClick={insertBasics}>Insert checklist <Icon name="diagonal" /></button>
        </div>
        <ul>
          {basics.items.map((item) => (
            <li key={item}><Icon name="check" /><span>{item}</span></li>
          ))}
        </ul>
      </div>
    )}
    <label>{career ? 'Experience and what we should know about you' : 'Tell us about the requirement'}<textarea name="message" rows={5} required maxLength={2000} value={message} onChange={(event) => setMessage(event.target.value)} /></label>
    <p className="form-disclosure">Your entries stay in this browser until you send them via your email app or download a copy.{career && ' Attach your resume manually in your email app.'}</p>
    <div className="email-form-actions">
      <button className="button button-primary" type="submit">Send email <Icon name="diagonal" /></button>
      <button className="button button-outline" type="button" onClick={downloadDraft}>Download draft <Icon name="download" /></button>
    </div>
    {status && <p className="draft-status" role="status">{status}</p>}
  </form></div>
}

function CareersPage() {
  return <>
    <PageHeader label="Careers" title={<>Build what’s next.<br /><em>Grow with purpose.</em></>} intro="Interested in electrical engineering, automation, project delivery or technical sales? Introduce yourself and tell us where you would like to contribute." art="careers" />
    <section className="section" id="details"><div className="container contact-page-grid"><div className="editorial-copy" data-reveal><span className="eyebrow">EXPRESSION OF INTEREST</span><h2>Good questions.<br /><em>Fresh perspectives.</em></h2><p>Connect your interests with work across electrical systems, control panels, automation and project support. Share your preferred role, current or previous employer and relevant experience.</p><BulletList items={['Electrical design and engineering', 'Automation and control systems', 'Site support and commissioning', 'Technical sales and coordination']} /></div><EmailDraftForm career /></div></section>
  </>
}

function ContactPage() {
  return <>
    <PageHeader label="Contact" title={<>A better connection<br />starts <em>right here.</em></>} intro="Share a project brief, ask about a product or discuss support for an existing installation. Reach the team in Vadodara." art="contact" />
    <section className="section" id="details"><div className="container contact-page-grid"><div className="contact-information">
      <div className="contact-detail"><span className="eyebrow">VISIT / VADODARA</span><h2>Find the<br /><em>right connection.</em></h2><address>{contact.address.map((line) => <span key={line}>{line}</span>)}</address>      <EnergyLink href={contact.map} label="Open location in maps" icon="diagonal" target="_blank" rel="noopener noreferrer">Makarpura, Vadodara</EnergyLink></div>
      <div className="contact-detail"><h3>Sales &amp; project enquiries</h3>{contact.enquiry.map((phone) => <EnergyLink key={phone} href={`tel:${phone.replaceAll(' ', '')}`} label="Call the sales team">{phone}</EnergyLink>)}<EnergyLink href={`mailto:${contact.email}`} label="Email sales & enquiries" icon="circuit">{contact.email}</EnergyLink></div>
      <div className="contact-detail"><h3>Purchase enquiries</h3><EnergyLink href={`mailto:${contact.purchaseEmail}`} label="Email purchasing" icon="circuit">{contact.purchaseEmail}</EnergyLink></div>
      <div className="location-card" data-motion-region><PageArt variant="contact" /><div><strong>Makarpura G.I.D.C.</strong><span>Vadodara, Gujarat / India</span></div></div>
    </div><EmailDraftForm /></div></section>
  </>
}

export function NotFoundPage() {
  return <section className="section not-found"><div className="container"><span className="eyebrow">404 / CONNECTION NOT FOUND</span><h1 tabIndex={-1}>Let’s find<br />the <em>right path.</em></h1><p>This page does not exist. Use the navigation or return to our solutions.</p><Link className="button button-primary" to="/products">Explore solutions <Icon name="diagonal" /></Link><Link className="inline-link" to="/">Back to home <Icon /></Link></div></section>
}

export default function SiteRoutes({ home, onEnquire }) {
  return <Routes>
    <Route path="/" element={home} />
    <Route path="/about" element={<AboutPage onEnquire={onEnquire} />} />
    <Route path="/about/leadership" element={<LeadershipPage onEnquire={onEnquire} />} />
    <Route path="/about/manufacturing" element={<ManufacturingPage onEnquire={onEnquire} />} />
    <Route path="/about/brochure" element={<BrochurePage onEnquire={onEnquire} />} />
    <Route path="/products" element={<ProductsPage onEnquire={onEnquire} />} />
    <Route path="/catalog/:category" element={<ProductCategoryPage fallback={<NotFoundPage />} />} />
    <Route path="/catalog/:category/:item" element={<CatalogProductPage fallback={<NotFoundPage />} />} />
    <Route path="/products/:family" element={<FamilyPage onEnquire={onEnquire} />} />
    <Route path="/products/:family/:detail" element={<ProductDetailPage onEnquire={onEnquire} />} />
    <Route path="/partners/:brand" element={<PartnerPage onEnquire={onEnquire} fallback={<NotFoundPage />} />} />
    <Route path="/turnkey-solution" element={<TurnkeySolutionPage onEnquire={onEnquire} />} />
    <Route path="/services" element={<ServicesPage onEnquire={onEnquire} />} />
    <Route path="/services/consultancy" element={<ServicesPage consultancy onEnquire={onEnquire} />} />
    <Route path="/services/industrial" element={<ServicesPage industrial onEnquire={onEnquire} />} />
    <Route path="/projects" element={<ProjectsShowcasePage />} />
    <Route path="/projects/:slug" element={<ProjectDetailPage fallback={<NotFoundPage />} />} />
    <Route path="/industries" element={<IndustriesPage onEnquire={onEnquire} />} />
    <Route path="/gallery" element={<GalleryPage onEnquire={onEnquire} />} />
    <Route path="/careers" element={<CareersPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
}
