import { useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { Icon, SolutionArtwork } from '../components/EngineeringArt'
import PageArt from '../components/PageArt'
import IndustrySelect from '../components/IndustrySelect'
import EnergyLink from '../components/EnergyLink'
import { InternalNavigation } from '../components/SiteNavigation'
import { contact, galleryImages, imagePath, industryApplications, productDetails, productFamilies, serviceAreas } from '../content/siteData'
import { productGuidance } from '../content/productGuidance'
import { downloadTextFile } from '../utils/download'
import { createEmailLink } from '../utils/email'
import './SitePages.css'

export function SiteImage({ image, alt, className = '', caption, contain = false, as: Element = 'figure' }) {
  const [failed, setFailed] = useState(false)
  return <Element className={`site-image ${contain ? 'image-contain' : ''} ${className}`}>
    {image && !failed ? <img src={imagePath(image)} alt={alt} loading="lazy" decoding="async" width="1000" height="750" onError={() => { console.error(`Unable to load site image: ${image}`); setFailed(true) }} /> : <div className="image-placeholder"><Icon name="layers" /><strong>{failed ? 'Image unavailable' : 'Your photograph here'}</strong><span>{alt}</span></div>}
    {caption && <figcaption>{caption}</figcaption>}
  </Element>
}

function PageHeader({ label, title, intro, art = 'blueprint', family, onEnquire }) {
  const location = useLocation()
  return <><section className="interior-hero" data-motion-region>
    <div className="container">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span>{family && <><Link to={family.path}>{family.name}</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{label}</span></nav>
      <div className="interior-hero-grid">
        <div className="interior-copy" data-reveal><span className="eyebrow"><span />{label.toUpperCase()}</span><h1 tabIndex={-1}>{title}</h1><p>{intro}</p><div className="interior-actions"><Link className="button button-primary" to={`${location.pathname}#details`}>Explore the details <Icon name="diagonal" /></Link>{onEnquire && <button className="text-button" onClick={onEnquire}>Discuss your application <Icon /></button>}</div></div>
        <div className="interior-art">{typeof art === 'number' ? <SolutionArtwork index={art} /> : <PageArt variant={art} />}</div>
      </div>
      <div className="interior-footnote"><span>POWER. PRECISION. POSSIBILITY.</span><span>Original engineering concept / not a product specification</span></div>
    </div>
  </section><InternalNavigation /></>
}

function SectionTitle({ label, children, text }) {
  return <div className="section-heading" data-reveal><div><span className="eyebrow"><span />{label}</span><h2>{children}</h2></div>{text && <p>{text}</p>}</div>
}

function PageCTA({ title = 'Let’s connect the next step.', text = 'Share your application, existing system or next project with the team.', onEnquire }) {
  return <section className="page-cta"><div className="container" data-reveal><div><span className="eyebrow">YOUR NEXT CONNECTION</span><h2>{title}</h2><p>{text}</p></div><div className="page-cta-actions"><Link className="button button-primary" to="/contact">Contact the team <Icon name="diagonal" /></Link><button className="text-button" onClick={onEnquire}>Prepare a project brief <Icon name="diagonal" /></button></div></div></section>
}

function BulletList({ items }) {
  return <ul className="engineering-list">{items.map((item) => <li key={item}><Icon name="check" /><span>{item}</span></li>)}</ul>
}

function AboutPage({ onEnquire }) {
  return <>
    <PageHeader label="About the company" title={<>Engineering starts<br />with <em>understanding.</em></>} intro="Electrical panels, automation and integrated engineering shaped around the application—not the other way round." art="people" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container story-grid">
      <SiteImage image="workshop.jpg" alt="Workshop reference from the previous company website" caption="Workshop reference / replace with current Patsonic photography" />
      <div className="editorial-copy" data-reveal><span className="eyebrow">DESIGNED AROUND YOUR WORLD</span><h2>One system.<br /><em>Many disciplines.</em></h2><p>Our work brings electrical control panels, industrial automation, installation and maintenance into one connected conversation. The process starts with your requirements and continues through design, manufacture and project support.</p><p>The engineering approach covers industrial, commercial and residential electrical requirements, working with customers, architects, consultants and contractors to coordinate practical solutions.</p><Link className="inline-link" to="/about/leadership">Meet the leadership <Icon name="diagonal" /></Link></div>
    </div></section>
    <section className="section page-surface"><div className="container"><SectionTitle label="THE WAY WE WORK" text="The priorities carried forward from the original company portfolio.">A considered approach.<br /><em>At every connection.</em></SectionTitle><div className="value-grid">{[
      ['Client-led thinking', 'Understand the application, the constraints and the outcome before defining the solution.'],
      ['Cost-conscious engineering', 'Consider the agreed budget alongside performance, maintainability and the operating requirement.'],
      ['Technical coordination', 'Bring design knowledge and practical implementation into the same project conversation.'],
      ['Delivery with clarity', 'Agree the scope and programme, coordinate interfaces and keep the handover in view.'],
    ].map(([title, text], index) => <article className="value-card" key={title} data-reveal><span className="large-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="section"><div className="container"><SectionTitle label="WHERE WE CONNECT">Across applications.<br /><em>Across industries.</em></SectionTitle><div className="sector-cloud">{industryApplications.map((item) => <Link key={item.slug} to={`/projects?industry=${item.slug}`}><Icon name={item.icon} />{item.name}<Icon name="diagonal" /></Link>)}</div></div></section>
    <PageCTA onEnquire={onEnquire} />
  </>
}

function LeadershipPage({ onEnquire }) {
  return <>
    <PageHeader label="Our leadership" family={{ name: 'About', path: '/about' }} title={<>People behind<br />the <em>connections.</em></>} intro="Practical experience in electrical design, project execution and plant maintenance informs the engineering approach." art="people" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container"><SectionTitle label="TECHNICAL LEADERSHIP" text="Leadership names and photographs carried over from the previous website for client confirmation.">Experience, applied.<br /><em>Systems, considered.</em></SectionTitle><div className="leadership-grid">{[
      ['Manan Patwa', 'manan-patwa.jpg'], ['Nirman Patwa', 'nirman-patwa.jpg'],
    ].map(([name, image]) => <article className="leader-card" key={name} data-reveal><SiteImage image={image} alt={`${name}, portrait from the previous company website`} /><div><span className="eyebrow">LEADERSHIP</span><h2>{name}</h2><p>The earlier company profile describes experience across electrical-system design, project execution and plant-maintenance activities, with a focus on developing and maintaining effective working systems.</p></div></article>)}</div></div></section>
    <PageCTA title="Good projects start with a conversation." onEnquire={onEnquire} />
  </>
}

function ProductsPage({ onEnquire }) {
  return <>
    <PageHeader label="Our solutions" title={<>The right parts.<br />The <em>whole picture.</em></>} intro="Explore power distribution, automation, complete project delivery and industrial component requirements." art="industry" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container solution-directory">{productFamilies.map((item, index) => <article className="directory-row" key={item.slug} data-reveal><span className="large-index">0{index + 1}</span><div><span className="eyebrow">{item.category}</span><h2><Link to={`/products/${item.slug}`}>{item.name}</Link></h2><p>{item.intro}</p><Link className="inline-link" to={`/products/${item.slug}`}>Explore {item.name.toLowerCase()} <Icon name="diagonal" /></Link></div><SiteImage image={item.image} alt={item.imageAlt || `${item.name}, previous portfolio reference`} contain /></article>)}</div></section>
    <PageCTA onEnquire={onEnquire} />
  </>
}

function FamilyPage({ onEnquire }) {
  const { family } = useParams()
  const item = productFamilies.find((product) => product.slug === family)
  if (!item) return <NotFoundPage />
  const details = productDetails.filter((detail) => detail.family === family)
  return <>
    <PageHeader label={item.name} family={{ name: 'Solutions', path: '/products' }} title={item.title} intro={item.intro} art={item.art} onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container product-introduction"><div className="editorial-copy" data-reveal><span className="eyebrow">{item.category}</span><h2>The application<br /><em>sets the direction.</em></h2><p>{item.body}</p><BulletList items={item.features} /></div><div><SiteImage key={item.image} image={item.image} alt={item.imageAlt || `${item.name} reference from the previous portfolio`} caption="Previous portfolio reference / replaceable image" contain /><p className="technical-note">{item.note}</p></div></div></section>
    {details.length > 0 && <section className="section page-surface"><div className="container"><SectionTitle label="EXPLORE THE RANGE" text="Open a product for its operating purpose, engineering considerations and reference imagery.">More detail.<br /><em>A clearer decision.</em></SectionTitle><div className="detail-card-grid">{details.map((detail) => <Link className="detail-card" key={detail.slug} to={`/products/${family}/${detail.slug}`} data-reveal><SiteImage image={detail.image} alt={detail.imageAlt || `${detail.name}, previous portfolio reference`} contain /><div><span className="eyebrow">{detail.label}</span><h3>{detail.name}</h3><p>{detail.intro}</p><span className="inline-link">View product <Icon name="diagonal" /></span></div></Link>)}</div></div></section>}
    {item.applications && <section className="section page-surface"><div className="container"><SectionTitle label="PROJECT APPLICATIONS">From plant utilities<br /><em>to process systems.</em></SectionTitle><div className="application-tags">{item.applications.map((application) => <span key={application}><Icon name="check" />{application}</span>)}</div></div></section>}
    <section className="section"><div className="container"><SectionTitle label="FROM REQUIREMENT TO REALITY">An engineered path.<br /><em>Not a shortcut.</em></SectionTitle><div className="process-grid">{item.steps.map((step, index) => <div className="process-step" key={step} data-reveal><span className="process-dot">0{index + 1}<Icon name="diagonal" /></span><h3>{step}</h3></div>)}</div></div></section>
    <PageCTA onEnquire={onEnquire} />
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
    <section className="section" id="details"><div className="container product-detail-layout"><aside className="range-sidebar"><span className="eyebrow">IN THIS RANGE</span>{productDetails.filter((product) => product.family === family).map((product) => <Link key={product.slug} to={`/products/${family}/${product.slug}`} aria-current={product.slug === detail ? 'page' : undefined}>{product.name}<Icon name="diagonal" /></Link>)}<Link to={`/products/${family}`}>Back to {parent.name}<Icon name="arrow" /></Link></aside><div><SiteImage key={item.image} image={item.image} alt={item.imageAlt || `${item.name}, previous product reference`} caption="Previous portfolio image / final configuration is project-specific" contain /><div className="editorial-copy detail-description" data-reveal><h2>{item.name}.<br /><em>In context.</em></h2>{item.paragraphs.map((text) => <p key={text}>{text}</p>)}<BulletList items={item.features} /><p className="technical-note">Reference information adapted from the previous company portfolio. Final ratings, materials, drawings, compliance and scope are confirmed in the approved project specification.</p><Link className="button button-primary" to={`/contact?interest=${encodeURIComponent(item.name)}`}>Discuss this product <Icon name="diagonal" /></Link></div></div></div></section>
    {guidance && <section className="section page-surface"><div className="container"><SectionTitle label="PRODUCT QUESTIONS">Plan your enquiry.<br /><em>Know what to share.</em></SectionTitle><div className="faq-list">{guidance.faqs.map(({ question, answer }) => <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div><nav className="related-resources" aria-label="Related solutions"><h3>Related solutions</h3>{guidance.related.map((link) => <Link className="inline-link" key={link.to} to={link.to}>{link.label} <Icon name="diagonal" /></Link>)}</nav></div></section>}
    <PageCTA onEnquire={onEnquire} />
  </>
}

function ServicesPage({ consultancy = false, industrial = false, onEnquire }) {
  const title = consultancy ? <>Design the right<br /><em>starting point.</em></> : industrial ? <>Keep the system<br /><em>moving forward.</em></> : <>Expertise, where<br />it <em>makes a difference.</em></>
  const label = consultancy ? 'Engineering & consultancy' : industrial ? 'Industrial services' : 'Our services'
  const intro = consultancy ? 'Electrical consultancy for industrial, commercial and residential applications, coordinated with customers, architects and electrical contractors.' : industrial ? 'From engineering and software to commissioning, training, energy review and maintenance: support the complete operating life of your electrical and automation systems.' : 'Explore electrical consultancy and industrial support, from system design to commissioning and maintenance.'
  return <>
    <PageHeader label={label} family={consultancy || industrial ? { name: 'Services', path: '/services' } : undefined} title={title} intro={intro} art={consultancy ? 'blueprint' : 'service'} onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container">
      {consultancy ? <div className="story-grid"><div className="technical-canvas" data-motion-region><PageArt variant="blueprint" /><span>DESIGN / COORDINATE / DOCUMENT</span></div><div className="editorial-copy" data-reveal><span className="eyebrow">BEFORE THE FIRST CONNECTION</span><h2>Every project<br /><em>has its own brief.</em></h2><p>Electrical consultancy starts with the strategic objective and turns it into a coordinated design. The role connects the client’s operational knowledge with the technical work carried out by the electrical contractor.</p><p>The earlier portfolio describes an in-house manufacturing and consultancy approach based in Vadodara, bringing design, practical implementation and energy-efficient thinking together.</p><BulletList items={['Requirements and design coordination', 'Electrical plans and engineering schemes', 'Collaboration with architects and contractors', 'Project-specific documentation and technical support']} /></div></div> : <><SectionTitle label="THE SERVICE SCOPE" text="Define the support you need for a new installation, an upgrade or the system already in operation.">From the drawing board<br /><em>to the plant floor.</em></SectionTitle><div className="service-scope-grid">{serviceAreas.map((service, index) => <article className="scope-card" key={service.title} data-reveal><div className="scope-title"><span>0{index + 1}</span><Icon name={service.icon} /></div><h3>{service.title}</h3><p>{service.text}</p>{industrial ? <BulletList items={service.deliverables} /> : <Link className="inline-link" to="/services/industrial">Explore {service.title.toLowerCase()} support <Icon name="diagonal" /></Link>}</article>)}</div></>}
    </div></section>
    {industrial && <section className="section page-surface"><div className="container story-grid"><SiteImage image="site-support.png" alt="Site support reference from the previous company portfolio" caption="Reference image / replace with approved site photography" /><div className="editorial-copy" data-reveal><span className="eyebrow">DELIVERY & DOCUMENTATION</span><h2>Consider the handover.<br /><em>From the beginning.</em></h2><p>The service scope can connect engineering, FAT, pre-commissioning, commissioning, SAT, training and handover. Drawings and schedules are coordinated with the installation and the needs of the operating team.</p><p>Maintenance and annual-service arrangements are agreed against the equipment, site requirements and the support scope.</p><Link className="inline-link" to="/services/consultancy">Explore engineering consultancy <Icon name="diagonal" /></Link></div></div></section>}
    {!industrial && <section className="section page-surface"><div className="container service-route-links"><Link to={consultancy ? '/services/industrial' : '/services/consultancy'}><span className="eyebrow">CONTINUE EXPLORING</span><h2>{consultancy ? 'Industrial services' : 'Engineering & consultancy'}</h2><Icon name="diagonal" /></Link>{!consultancy && <Link to="/services/industrial"><span className="eyebrow">KEEP OPERATIONS CONNECTED</span><h2>Industrial services</h2><Icon name="diagonal" /></Link>}</div></section>}
    <PageCTA onEnquire={onEnquire} />
  </>
}

function ProjectsPage({ onEnquire }) {
  const [params, setParams] = useSearchParams()
  const sector = params.get('industry') || 'all'
  const query = params.get('q') || ''
  const filtered = industryApplications.filter((item) => (sector === 'all' || sector === item.slug) && `${item.name} ${item.applications.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
  const update = (key, value) => { const next = new URLSearchParams(params); if (value) next.set(key, value); else next.delete(key); setParams(next, { replace: true }) }
  return <>
    <PageHeader label="Projects & industries" title={<>Different processes.<br /><em>Connected thinking.</em></>} intro="Explore the industry applications described in the previous portfolio, from power distribution and process automation to material handling." art="industry" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container"><div className="filter-toolbar"><label>Find an application<input type="search" value={query} onChange={(event) => update('q', event.target.value)} placeholder="Try compressors, packaging, boiler..." /></label>    <IndustrySelect value={sector} onChange={(value) => update('industry', value)} options={[{ value: 'all', label: 'All industries' }, ...industryApplications.map((item) => ({ value: item.slug, label: item.name }))]} /></div><p className="result-count" role="status">{filtered.length} industry {filtered.length === 1 ? 'area' : 'areas'} shown. Reference imagery illustrates the sector; it is not a verified project case study.</p><div className="industry-project-grid">{filtered.map((item) => <article className="industry-project" key={item.slug}><SiteImage image={item.image} alt={`${item.name} industry illustration from the previous portfolio`} caption="Industry reference image" /><div><Icon name={item.icon} /><h2>{item.name}</h2><BulletList items={item.applications} /><Link className="inline-link" to={item.slug === 'power' ? '/products/lv-switchboards' : item.slug === 'handling' ? '/products/turnkey-solutions' : '/products/automation-drives'}>{item.slug === 'power' ? 'Explore LV switchboards' : item.slug === 'handling' ? 'Explore turnkey solutions' : 'Explore automation and drives'} <Icon name="diagonal" /></Link><Link className="inline-link" to={`/contact?interest=${encodeURIComponent(item.name)}`}>Discuss an application <Icon name="diagonal" /></Link></div></article>)}</div>{!filtered.length && <div className="empty-results"><h2>No matching applications.</h2><p>Try another phrase or reset the filters.</p><button className="button button-primary" onClick={() => setParams({})}>Reset filters</button></div>}</div></section>
    <PageCTA onEnquire={onEnquire} />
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
    <PageHeader label="Product gallery" title={<>The details.<br /><em>Up close.</em></>} intro="Switchboards, automation panels and integration references from the previous portfolio. These photographs are ready to be replaced with current Patsonic work." art="blueprint" onEnquire={onEnquire} />
    <section className="section" id="details"><div className="container"><div className="gallery-filters" role="group" aria-label="Filter product photographs">{['All', 'Switchboards', 'Automation', 'Integration'].map((value) => <button key={value} aria-pressed={category === value} onClick={() => { setSelected(null); setParams(value === 'All' ? {} : { category: value }) }}>{value}</button>)}</div><p className="result-count" role="status">{images.length} reference {images.length === 1 ? 'image' : 'images'}. Select a photograph to enlarge it.</p><div className="photo-gallery">{images.map((image, index) => <button className="photo-card" key={image.image} onClick={() => setSelected(index)} aria-label={`Enlarge ${image.title}`}>    <SiteImage as="span" image={image.image} alt={`${image.title}, previous portfolio reference`} contain /><span><span>{image.category}<strong>{image.title}</strong></span><Icon name="diagonal" /></span></button>)}</div>{!images.length && <div className="empty-results"><h2>No images match this filter.</h2><button className="button button-primary" onClick={() => setParams({})}>Show all photographs</button></div>}</div></section>
    <dialog className="gallery-dialog" ref={dialogRef} aria-labelledby="gallery-dialog-title" onClose={() => setSelected(null)} onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.currentTarget.close() } if (event.key === 'ArrowLeft') { event.preventDefault(); change(-1) } if (event.key === 'ArrowRight') { event.preventDefault(); change(1) } }} onClick={(event) => { if (event.target !== event.currentTarget) return; const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close() }}>
      <button className="dialog-close icon-button" aria-label="Close photograph" onClick={() => dialogRef.current.close()}><Icon name="close" /></button>
      {photo && <><SiteImage key={photo.image} image={photo.image} alt={`${photo.title}, previous portfolio reference`} contain /><div className="lightbox-caption"><button className="icon-button" aria-label="Previous photograph" onClick={() => change(-1)}><Icon className="reverse-arrow" /></button><div><h2 id="gallery-dialog-title">{photo.title}</h2><p>{selected + 1} / {images.length} · Previous portfolio reference</p></div><button className="icon-button" aria-label="Next photograph" onClick={() => change(1)}><Icon /></button></div></>}
    </dialog>
    <PageCTA onEnquire={onEnquire} />
  </>
}

function EmailDraftForm({ career = false }) {
  const [params] = useSearchParams()
  const [draft, setDraft] = useState(null)
  const [downloaded, setDownloaded] = useState(false)
  function prepare(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const subject = `${career ? 'Career expression of interest' : 'Project enquiry'} - ${fields.get('interest')}`
    const body = `PATSONIC POWER TECH LLP\n${subject}\n\nName: ${fields.get('name')}\nEmail: ${fields.get('email')}\nPhone: ${fields.get('phone')}\n${career ? 'Current / last employer' : 'Company'}: ${fields.get('company')}\n\n${fields.get('message')}\n${career ? '\nResume: please attach your document manually in your email app.\n' : ''}\nPrepared on the website. Not automatically submitted.`
    setDraft({ body, mailto: createEmailLink(contact.email, subject, body) })
    setDownloaded(false)
  }
  return <div className="email-form-panel"><span className="eyebrow">{career ? 'YOUR NEXT CHAPTER' : 'TELL US WHAT YOU HAVE IN MIND'}</span><h2>{career ? <>Bring your<br /><em>perspective.</em></> : <>Start the<br /><em>conversation.</em></>}</h2><form onSubmit={prepare} onChange={() => { setDraft(null); setDownloaded(false) }}>
    <div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={200} /></label></div>
    <div className="form-row"><label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label><label>{career ? 'Current / last employer' : 'Company'}<input name="company" autoComplete="organization" maxLength={150} /></label></div>
    <label>{career ? 'Position or area of interest' : 'Product, service or application'}<input name="interest" required maxLength={120} defaultValue={params.get('interest') || ''} placeholder={career ? 'Your engineering discipline or preferred role' : 'For example, MCC panel or PLC modernization'} /></label>
    <label>{career ? 'Experience and what we should know about you' : 'Tell us about the requirement'}<textarea name="message" rows={5} required maxLength={2000} /></label>
    <p className="form-disclosure">This static website prepares a draft only. Your entries stay in this tab until you choose to open your email app or download them. Nothing is sent to or stored by the website.{career && ' Attach your resume manually when sending the email; this page does not upload documents.'}</p>
    <button className="button button-primary" type="submit">{career ? 'Prepare application draft' : 'Prepare enquiry draft'}<Icon name="diagonal" /></button>
    {draft && <div className="draft-actions"><p role="status">{downloaded ? 'Download requested. Nothing has been sent.' : 'Your draft is ready. Open your email app, review it and send it yourself, or download a copy.'}</p><a className="button button-outline" href={draft.mailto}>Open email app <Icon name="diagonal" /></a><button type="button" className="text-button" onClick={() => { downloadTextFile(career ? 'patsonic-application.txt' : 'patsonic-enquiry.txt', draft.body); setDownloaded(true) }}>Download draft <Icon name="download" /></button><span>Destination: {contact.email}</span></div>}
  </form></div>
}

function CareersPage() {
  return <>
    <PageHeader label="Careers" title={<>Build what’s next.<br /><em>Grow with purpose.</em></>} intro="Interested in electrical engineering, automation, project delivery or technical sales? Introduce yourself and tell us where you would like to contribute." art="careers" />
    <section className="section" id="details"><div className="container contact-page-grid"><div className="editorial-copy" data-reveal><span className="eyebrow">EXPRESSION OF INTEREST</span><h2>Good questions.<br /><em>Fresh perspectives.</em></h2><p>Connect your interests with work across electrical systems, control panels, automation and project support. Share your preferred role, current or previous employer and relevant experience.</p><BulletList items={['Electrical design and engineering', 'Automation and control systems', 'Site support and commissioning', 'Technical sales and coordination']} /><p className="technical-note">These are areas of interest, not advertised vacancies. The team will confirm whether a suitable opportunity is available. The old website did not publish verified current openings.</p><SiteImage alt="A current team or workshop photograph can be placed here" caption="Image space / add an approved Patsonic team photograph" /></div><EmailDraftForm career /></div></section>
  </>
}

function ContactPage() {
  return <>
    <PageHeader label="Contact" title={<>A better connection<br />starts <em>right here.</em></>} intro="Share a project brief, ask about a product or discuss support for an existing installation. Reach the team in Vadodara." art="contact" />
    <section className="section" id="details"><div className="container contact-page-grid"><div className="contact-information">
      <div className="contact-detail"><span className="eyebrow">VISIT / VADODARA</span><h2>Find the<br /><em>right connection.</em></h2><address>{contact.address.map((line) => <span key={line}>{line}</span>)}</address>      <EnergyLink href={contact.map} label="Open location in maps" icon="diagonal" target="_blank" rel="noopener noreferrer">Makarpura, Vadodara</EnergyLink></div>
      <div className="contact-detail"><h3>Project & product enquiries</h3>      {contact.enquiry.map((phone) => <EnergyLink key={phone} href={`tel:${phone.replaceAll(' ', '')}`} label="Call the project team">{phone}</EnergyLink>)}<EnergyLink href={`mailto:${contact.email}`} label="Email your enquiry" icon="circuit">{contact.email}</EnergyLink></div>
      <div className="contact-detail"><h3>Purchase enquiries</h3>      <EnergyLink href={`tel:${contact.purchase.replaceAll(' ', '')}`} label="Call the purchase team">{contact.purchase}</EnergyLink><EnergyLink href={`mailto:${contact.purchaseEmail}`} label="Email purchasing" icon="circuit">{contact.purchaseEmail}</EnergyLink></div>
      <p className="technical-note">Business address, telephone numbers and email addresses have been carried over from the previous website. Confirm them for Patsonic before public launch.</p>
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
    <Route path="/products" element={<ProductsPage onEnquire={onEnquire} />} />
    <Route path="/products/:family" element={<FamilyPage onEnquire={onEnquire} />} />
    <Route path="/products/:family/:detail" element={<ProductDetailPage onEnquire={onEnquire} />} />
    <Route path="/services" element={<ServicesPage onEnquire={onEnquire} />} />
    <Route path="/services/consultancy" element={<ServicesPage consultancy onEnquire={onEnquire} />} />
    <Route path="/services/industrial" element={<ServicesPage industrial onEnquire={onEnquire} />} />
    <Route path="/projects" element={<ProjectsPage onEnquire={onEnquire} />} />
    <Route path="/gallery" element={<GalleryPage onEnquire={onEnquire} />} />
    <Route path="/careers" element={<CareersPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
}
