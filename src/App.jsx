import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ControlArt, Icon, PanelArt, SolutionArtwork } from './components/EngineeringArt'
import SiteNavigation from './components/SiteNavigation'
import SiteFooter from './components/SiteFooter'
import { contact, productFamilies } from './content/siteData'
import { getSeo, homeFaqs } from './content/seo'
import SiteRoutes from './pages/SitePages'
import { createEmailLink, openEmailDraft } from './utils/email'
import './App.css'
import './components/SiteNavigation.css'
import './components/SiteFooter.css'
import './SurfaceEffects.css'

const tags = ['PCC / MCC / APFC / AMF', 'PLC / HMI / SCADA / VFD', 'DESIGN / BUILD / INTEGRATE', 'DRIVES / WIRES / SENSORS']
const products = productFamilies.map((product, index) => ({ ...product, tags: tags[index], description: product.intro }))
const services = [
  { title: 'Engineering & consultancy', text: 'Electrical-system design and consultancy for industrial, commercial and residential applications. Coordinate the requirements, drawings and implementation with the project team.', path: '/services/consultancy' },
  { title: 'System integration', text: 'Connect power distribution, automation and instrumentation through a coordinated turnkey scope, from the project brief to commissioning and handover.', path: '/products/turnkey-solutions' },
  { title: 'Industrial services', text: 'Engineering, software development, installation support, commissioning, training, energy review and maintenance for electrical and automation systems.', path: '/services/industrial' },
]
const industries = [['Power & energy', 'bolt', 'power'], ['Automotive', 'factory', 'automotive'], ['Food & beverages', 'layers', 'food'], ['Chemical & pharma', 'flask', 'chemical'], ['Textile', 'grid', 'textile'], ['Material handling', 'circuit', 'handling']]

function Hero({ onEnquire, paused }) {
  const [selected, setSelected] = useState(0)
  const [rotationKey, setRotationKey] = useState(0)
  const visualRef = useRef(null)
  const captions = ['Precision at every level.', 'Control with intelligence.', 'From idea to integration.', 'Every component connected.']
  useEffect(() => {
    const visual = visualRef.current
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = !('IntersectionObserver' in window)
    let interval
    const configure = () => {
      clearInterval(interval)
      if (!paused && !preference.matches && !document.hidden && visible && !visual.contains(document.activeElement)) {
        interval = setInterval(() => setSelected((index) => (index + 1) % products.length), 8000)
      }
    }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= 0.15; configure() }, { threshold: 0.15 }) : null
    observer?.observe(visual)
    preference.addEventListener('change', configure)
    document.addEventListener('visibilitychange', configure)
    visual.addEventListener('focusin', configure)
    visual.addEventListener('focusout', configure)
    configure()
    return () => {
      clearInterval(interval)
      observer?.disconnect()
      preference.removeEventListener('change', configure)
      document.removeEventListener('visibilitychange', configure)
      visual.removeEventListener('focusin', configure)
      visual.removeEventListener('focusout', configure)
    }
  }, [paused, rotationKey])
  return <section className="hero-section" id="home" aria-labelledby="hero-title" data-motion-region>
    <div className="hero-grid" aria-hidden="true" /><div className="hero-orb" aria-hidden="true" /><span className="hero-watermark" aria-hidden="true">P</span>
    <div className="container hero-topline"><span className="hero-eyebrow"><span className="status-dot" /> PATSONIC / POWERING PRECISION</span><span className="hero-top-note">POWER SYSTEMS. HUMAN AMBITION.</span></div>
    <div className="container hero-layout">
      <div className="hero-copy"><h1 id="hero-title" tabIndex={-1}>Big ideas.<br /><em>Serious</em><br />power<span className="hero-period">.</span></h1><p>For the systems that move your world.<br />Power, automation, and the intelligence<br className="desktop-break" /> to bring it all together.</p><div className="hero-actions"><Link className="button button-primary" to="/#products">Discover the possibilities <span className="button-arrow"><Icon name="diagonal" /></span></Link><button className="text-button" onClick={onEnquire}>Let's build something <Icon name="diagonal" /></button></div></div>
      <div className="hero-visual" ref={visualRef} data-motion-region>
        <div className="scene-orbit orbit-outer" aria-hidden="true" /><div className="scene-orbit orbit-inner" aria-hidden="true" /><div className="scene-axis" aria-hidden="true"><span /><span /></div>
        <div className="scene-tag"><span className="tag-cross">+</span><span>{products[selected].category}<br /><strong>{captions[selected]}</strong></span></div>
        <div className="hero-art-stage">{products.map((product, index) => <div className={`solution-visual ${selected === index ? 'is-selected' : ''}`} key={product.id} aria-hidden={selected !== index}><SolutionArtwork index={index} /></div>)}</div>
        <div className="scene-caption"><span className="status-dot" /><span>DESIGNED TO CONNECT.<br />ENGINEERED TO INSPIRE.</span><Icon name={products[selected].icon} /></div>
        <div className="hero-scene-controls" role="group" aria-label="Select hero concept; automatic changes every 8 seconds, controlled by Pause decorative animations">{products.map((product, index) => <button key={product.id} aria-label={`Show ${product.name} in hero`} aria-pressed={selected === index} onClick={() => { setSelected(index); setRotationKey((key) => key + 1) }}>0{index + 1}</button>)}</div>
      </div>
    </div>
    <div className="container hero-bottom"><Link to="/#products" className="scroll-cue"><span>&darr;</span> A LITTLE FURTHER. A LOT MORE POSSIBLE.</Link><p>BUILT AROUND YOUR APPLICATION.<br /><strong>CONNECTED BY ENGINEERING.</strong></p><span className="hero-index">POWER <span>+ CONTROL</span></span></div>
  </section>
}

function CapabilityRibbon() {
  const words = ['Power distribution', 'Industrial intelligence', 'Connected engineering', 'What comes next']
  return <div className="capability-ribbon" data-motion-region><div className="ribbon-track">{[0, 1].map((copy) => <div className="ribbon-group" key={copy} aria-hidden={copy === 1}>{words.map((word) => <span key={word}>{word}<Icon name="bolt" /></span>)}</div>)}</div></div>
}

function Solutions({ onProduct }) {
  const [selected, setSelected] = useState(0)
  const previewId = useId().replaceAll(':', '')
  return <section className="section products-section" id="products" aria-labelledby="products-title"><div className="container">
    <div className="section-heading" data-reveal><div><span className="eyebrow"><span /> 01 / OUR SOLUTIONS</span><h2 id="products-title">One vision.<br /><em>Every connection.</em></h2></div><div className="heading-aside"><Icon name="diagonal" /><p>Power that performs. Control that connects. Explore the possibilities for your next application.</p></div></div>
    <div className="solutions-stage">
      <div className="product-preview" id={previewId} data-motion-region><div className="preview-topline"><span>PATSONIC'S SOLUTION LAB</span><span>0{selected + 1} / 04</span></div><div className="preview-artwork">{products.map((product, index) => <div className={`solution-visual ${selected === index ? 'is-selected' : ''}`} key={product.id} aria-hidden={selected !== index}><SolutionArtwork index={index} /></div>)}</div><div className="preview-caption"><span>{products[selected].category}</span><Icon name={products[selected].icon} /></div><p className="preview-note">Interactive concept / not a product specification</p><div className="preview-switches" role="group" aria-label="Select solution concept">{products.map((product, index) => <button key={product.id} aria-label={`Show ${product.name} concept`} aria-pressed={selected === index} onClick={() => setSelected(index)}>0{index + 1}<Icon name={product.icon} /></button>)}</div></div>
      <div className="product-grid">{products.map((product, index) => <article className={`product-card ${selected === index ? 'is-selected' : ''}`} id={product.id} key={product.id} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setSelected(index) }} onFocusCapture={() => setSelected(index)} data-reveal><button className="product-select" aria-label={`Preview ${product.name}`} aria-pressed={selected === index} aria-controls={previewId} onClick={() => setSelected(index)}><span className="card-top"><span className="card-number">0{index + 1}</span><Icon name={product.icon} /></span><span className="card-category">{product.category}</span><span className="product-name">{product.name}</span></button><p className="product-tags">{product.tags}</p><button className="card-action" onClick={() => onProduct(product)} aria-label={`Explore ${product.name}`}>Explore solution <Icon name="diagonal" /></button></article>)}</div>
    </div>
    <Link className="inline-link" to="/products">See the complete solution range <Icon name="diagonal" /></Link>
  </div></section>
}

function About() {
  return <section className="section about-section" id="about" aria-labelledby="about-title"><div className="container">
    <div className="about-heading" data-reveal><span className="eyebrow"><span /> 02 / THE PATSONIC MINDSET</span><span className="section-side-note">A BETTER WAY TO CONNECT.</span></div>
    <div className="about-layout"><div className="about-art" data-reveal data-motion-region><div className="about-art-grid" aria-hidden="true" /><div className="energy-symbol" aria-hidden="true"><span /><span /><span /><Icon name="bolt" /></div><span className="art-corner">THE POWER OF A GOOD IDEA.</span></div><div className="about-copy" data-reveal><h2 id="about-title">Good engineering<br />isn't just what<br />you make.<br /><em>It's what you<br />make possible.</em></h2><div className="about-description"><span className="mini-line" /><p>Electrical control panels. Industrial automation. Installation and maintenance. We start with the application and connect the disciplines that turn a requirement into an engineered system.</p></div><Link className="inline-link" to="/about">Get to know Patsonic <Icon name="diagonal" /></Link></div></div>
    <div className="principle-grid">{[['Application first.', 'Understand the real challenge before designing the connection.'], ['Think connected.', 'Consider power, control, and integration as parts of the same story.'], ['Details matter.', 'Give the small decisions the attention that big ambitions deserve.']].map(([title, text], index) => <div className="principle" key={title} data-reveal><span className="principle-index">/ 0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
  </div></section>
}

function Gallery() {
  return <section className="section gallery-section" id="gallery" aria-labelledby="gallery-title"><div className="container">
    <div className="section-heading" data-reveal><div><span className="eyebrow"><span /> 04 / IN PERSPECTIVE</span><h2 id="gallery-title">The details.<br /><em>The bigger picture.</em></h2></div><p>Engineering concepts here.<br />Product photographs and reference images in the complete gallery.</p></div>
    <div className="gallery-grid"><div className="gallery-tile gallery-main" data-reveal data-motion-region><span className="gallery-label">01 / POWER DISTRIBUTION</span><div className="gallery-art"><PanelArt compact /></div><div className="gallery-caption"><div><span>CONCEPT STUDY</span><h3>Power, in its element.</h3></div><Icon name="diagonal" /></div></div><div className="gallery-tile gallery-control" data-reveal data-motion-region><span className="gallery-label">02 / AUTOMATION & CONTROL</span><div className="gallery-art"><ControlArt /></div><div className="gallery-caption"><div><span>CONCEPT STUDY</span><h3>Intelligence, by design.</h3></div><Icon name="diagonal" /></div></div></div>
    <Link className="inline-link gallery-more" to="/gallery">Explore the product photographs <Icon name="diagonal" /></Link>
  </div></section>
}

function ServiceAccordion() {
  const [openIndex, setOpenIndex] = useState(null)
  const id = useId().replaceAll(':', '')
  return <div className="service-list" data-reveal>{services.map((service, index) => {
    const open = openIndex === index
    const triggerId = `${id}-service-${index}`
    const panelId = `${triggerId}-panel`
    return <div className={`service-item ${open ? 'is-open' : ''}`} key={service.title}><h3><button className="service-toggle" id={triggerId} aria-expanded={open} aria-controls={panelId} onClick={() => setOpenIndex(open ? null : index)}><span className="service-number">0{index + 1}</span><span>{service.title}</span><span className="expand-symbol" aria-hidden="true">+</span></button></h3><div className="service-panel" id={panelId} role="region" aria-labelledby={triggerId} aria-hidden={!open} inert={!open}><div className="service-panel-inner"><p>{service.text}<Link className="inline-link" to={service.path}>Explore this service <Icon name="diagonal" /></Link></p></div></div></div>
  })}</div>
}

function HomePage({ onEnquire, onProduct, paused }) {
  return <>
    <Hero onEnquire={onEnquire} paused={paused} /><CapabilityRibbon /><Solutions onProduct={onProduct} /><About />
    <section className="section services-section" id="services" aria-labelledby="services-title"><div className="container services-layout"><div className="services-intro" data-reveal><span className="eyebrow"><span /> 03 / HOW WE CAN HELP</span><h2 id="services-title">Your ambition.<br /><em>Our next<br />challenge.</em></h2><p>Complex questions deserve considered answers. Let's find the way forward for your application.</p><button className="button button-outline" onClick={onEnquire}>Start a conversation <Icon name="diagonal" /></button><span className="service-backdrop" aria-hidden="true">03</span></div><ServiceAccordion /></div></section>
    <section className="section industries-section" id="industries" aria-labelledby="industries-title"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow"><span /> MADE FOR YOUR WORLD</span><h2 id="industries-title">Many industries.<br /><em>Shared possibilities.</em></h2></div><p>Different processes. Different priorities. Explore the role power and automation could play in your world.</p></div><div className="industry-grid">{industries.map(([name, icon, slug], index) => <Link key={name} className="industry-card" data-reveal to={`/projects?industry=${slug}`}><span className="industry-index">0{index + 1}</span><Icon name={icon} /><span>{name}</span><Icon name="diagonal" /></Link>)}</div></div></section>
    <section className="section process-section" id="process" aria-labelledby="process-title"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow"><span /> THE WAY FORWARD</span><h2 id="process-title">An idea is just<br /><em>the beginning.</em></h2></div><p>A considered approach, with your application at the centre of every step.</p></div><div className="process-grid">{[['Understand', 'Your application. Your challenges. Your goals.'], ['Engineer', 'Consider the system, the details, and the possibilities.'], ['Connect', 'Bring the right power and control elements together.'], ['Move forward', 'Define the next steps with clarity and purpose.']].map(([title, text], index) => <div className="process-step" key={title} data-reveal><span className="process-dot">0{index + 1}<Icon name="diagonal" /></span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <Gallery />
    <section className="section page-surface"><div className="container"><div className="section-heading"><div><span className="eyebrow"><span /> COMMON QUESTIONS</span><h2>Clear answers.<br /><em>Better connections.</em></h2></div></div><div className="faq-list">{homeFaqs.map(({ question, answer }) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="container contact-layout" data-reveal><div><span className="eyebrow">05 / YOUR NEXT CONNECTION</span><h2 id="contact-title">You bring<br />the <em>what if.</em><br />Let's build next.</h2><p>Big question or first idea. The next connection starts here.</p><Link className="inline-link" to="/contact">Find the team in Vadodara <Icon name="diagonal" /></Link></div><button className="contact-circle" onClick={onEnquire}><Icon name="diagonal" /><span>LET'S MAKE<br />IT POSSIBLE</span></button></div></section>
  </>
}

function usePageMotion(paused, pathname) {
  const cursorRef = useRef(null)
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const elements = [...document.querySelectorAll('[data-reveal]')]
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.remove('reveal-pending'); observer.unobserve(entry.target) } }) }, { threshold: 0.1 })
    const configure = () => {
      observer.disconnect()
      elements.forEach((element) => { element.classList.toggle('reveal-pending', !preference.matches && !paused); if (!preference.matches && !paused) observer.observe(element) })
    }
    configure()
    preference.addEventListener('change', configure)
    return () => { observer.disconnect(); preference.removeEventListener('change', configure); elements.forEach((element) => element.classList.remove('reveal-pending')) }
  }, [paused, pathname])
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const regions = [...document.querySelectorAll('[data-motion-region]')]
    const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting)) }, { rootMargin: '80px' })
    regions.forEach((region) => observer.observe(region))
    return () => { observer.disconnect(); regions.forEach((region) => region.classList.remove('is-offscreen')) }
  }, [pathname])
  useEffect(() => {
    const cursor = cursorRef.current
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frameId = null, lastTime = 0, x = 0, y = 0, targetX = 0, targetY = 0
    const hide = () => { cursor.dataset.visible = 'false'; if (frameId !== null) cancelAnimationFrame(frameId); frameId = null }
    const follow = (time) => {
      const elapsed = Math.min(time - lastTime, 64)
      lastTime = time
      const blend = 1 - Math.exp(-elapsed / 140)
      x += (targetX - x) * blend; y += (targetY - y) * blend
      const settled = Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1
      if (settled) { x = targetX; y = targetY }
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`
      frameId = settled ? null : requestAnimationFrame(follow)
    }
    const move = (event) => {
      if (!media.matches || paused || event.pointerType !== 'mouse') return hide()
      targetX = event.clientX; targetY = event.clientY
      if (cursor.dataset.visible !== 'true') { x = targetX; y = targetY; cursor.style.transform = `translate3d(${x}px, ${y}px, 0)` }
      else if (frameId === null) { lastTime = performance.now(); frameId = requestAnimationFrame(follow) }
      cursor.dataset.visible = 'true'
      cursor.dataset.active = Boolean(event.target.closest('a, button, summary, input, textarea, select'))
    }
    const leave = (event) => { if (!event.relatedTarget) hide() }
    document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerout', leave); window.addEventListener('blur', hide); media.addEventListener('change', hide)
    return () => { hide(); document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', leave); window.removeEventListener('blur', hide); media.removeEventListener('change', hide) }
  }, [paused])
  return cursorRef
}

function ProjectDialog({ active, onClose, onEnquire }) {
  const dialogRef = useRef(null)
  const [emailDraft, setEmailDraft] = useState(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (active && !dialog.open) dialog.showModal()
    if (active?.type === 'enquiry') dialog.querySelector('input[name="name"]').focus()
    if (!active && dialog.open) dialog.close()
  }, [active])
  useEffect(() => {
    if (!active) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [active])
  function sendBrief(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const body = `PATSONIC POWER TECH LLP - PROJECT BRIEF\n\nName: ${fields.get('name')}\nCompany: ${fields.get('company')}\nEmail: ${fields.get('email')}\n\nProject requirements:\n${fields.get('requirements')}`
    const mailto = createEmailLink(contact.email, 'Project enquiry - Patsonic Power Tech LLP', body)
    setEmailDraft({ body, mailto })
    openEmailDraft(mailto)
  }
  return <dialog ref={dialogRef} className="project-dialog" aria-labelledby="dialog-title" onClose={() => { setEmailDraft(null); onClose() }} onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); dialogRef.current.close() } }} onClick={(event) => { if (event.target !== event.currentTarget) return; const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close() }}>
    <button className="dialog-close icon-button" aria-label="Close dialog" onClick={() => dialogRef.current.close()}><Icon name="close" /></button>
    {active?.type === 'product' ? <div className="product-detail"><span className="eyebrow">{active.product.category}</span><h2 id="dialog-title">{active.product.name}</h2><p>{active.product.description}</p><div className="detail-tags">{active.product.tags}</div><Link className="inline-link" to={`/products/${active.product.slug}`} onClick={onClose}>View the complete range <Icon name="diagonal" /></Link><p className="draft-note">Final specifications and supply scope are confirmed for your application.</p><button className="button button-primary" onClick={onEnquire}>Prepare a project brief <Icon /></button></div> : <div><span className="eyebrow">LET'S BUILD SOMETHING BETTER</span><h2 id="dialog-title">Your next project<br />starts here.</h2><p>Prepare a brief to share with the team at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p><form onSubmit={sendBrief} onChange={() => setEmailDraft(null)}><div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label><label>Company<input name="company" autoComplete="organization" maxLength={150} /></label></div><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={200} /></label><label>Tell us about your project<textarea name="requirements" required rows={4} maxLength={5000} placeholder="Application, product requirements, scope, and timeline..." /></label><p className="draft-note">Opens your email app with this brief filled in. Review and send the message there. This website does not send or store your entries.</p><button type="submit" className="button button-primary">Send email <Icon name="diagonal" /></button>{emailDraft && <div className="draft-actions"><p role="status">Your email app was requested. Review the message and send it there; nothing has been sent by this website.</p><p className="draft-note">If nothing opens or a long message is incomplete, copy the full text below into an email to {contact.email}.</p><label>Email message<textarea readOnly value={emailDraft.body} rows={6} /></label><a className="text-button" href={emailDraft.mailto}>Open email app again <Icon name="diagonal" /></a></div>}</form></div>}
  </dialog>
}

function App() {
  const location = useLocation()
  const { pathname } = location
  const [paused, setPaused] = useState(false)
  const [activeDialog, setActiveDialog] = useState(null)
  const [routePath, setRoutePath] = useState(pathname)
  if (routePath !== pathname) {
    setRoutePath(pathname)
    setActiveDialog(null)
  }
  const cursorRef = usePageMotion(paused, pathname)
  const openEnquiry = () => setActiveDialog({ type: 'enquiry' })

  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    document.querySelector('meta[name="description"]').content = seo.description
    document.querySelector('meta[name="robots"]').content = seo.robots
    const existing = document.querySelector('link[rel="canonical"]')
    if (seo.canonical) {
      const canonical = existing || document.head.appendChild(document.createElement('link'))
      canonical.rel = 'canonical'
      canonical.href = seo.canonical
    } else existing?.remove()
    document.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]').forEach((tag) => tag.remove())
    for (const [key, value] of Object.entries(seo.social || {})) {
      const element = document.createElement('meta')
      element.setAttribute(key.startsWith('og:') ? 'property' : 'name', key)
      element.content = value
      document.head.appendChild(element)
    }
    const schema = document.querySelector('script[data-seo-schema]')
    if (seo.schema) {
      const element = schema || document.head.appendChild(document.createElement('script'))
      element.type = 'application/ld+json'
      element.dataset.seoSchema = ''
      element.textContent = JSON.stringify(seo.schema).replaceAll('<', '\\u003c')
    } else schema?.remove()
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.querySelector('#main h1')?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])
  useEffect(() => {
    if (!location.hash) return
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1))
      if (target) { target.scrollIntoView({ behavior: 'instant', block: 'start' }); target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }) }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, location.hash, location.key])
  return <div className="site" data-motion={paused ? 'paused' : 'running'}>
    <Link className="skip-link" to={`${pathname}${location.search}#main`}>Skip to content</Link><div className="cursor-follower" ref={cursorRef} aria-hidden="true"><span /></div>
    <SiteNavigation onEnquire={openEnquiry} />
    <main id="main" tabIndex={-1} key={pathname}><SiteRoutes onEnquire={openEnquiry} home={<HomePage onEnquire={openEnquiry} onProduct={(product) => setActiveDialog({ type: 'product', product })} paused={paused || activeDialog !== null} />} /></main>
    <SiteFooter onEnquire={openEnquiry} />
    <button className="motion-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? 'Resume decorative animations' : 'Pause decorative animations'}><Icon name={paused ? 'play' : 'pause'} /><span>{paused ? 'Resume motion' : 'Pause motion'}</span></button>
    <ProjectDialog active={activeDialog} onClose={() => setActiveDialog(null)} onEnquire={openEnquiry} />
  </div>
}

export default App
