import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Icon, SolutionArtwork } from '../components/EngineeringArt'
import PageArt from '../components/PageArt'
import {
  catalogCategories,
  certifications,
  manufacturingSteps,
  partnerBrands,
  productImg,
  projectShowcases,
  turnkeyItems,
} from '../content/catalogData'
import './CatalogPages.css'

function CatalogHero({ breadcrumb, eyebrow, logo, logoAlt, title, intro, art = 'blueprint', primaryAction }) {
  return (
    <>
      <section className="interior-hero" data-motion-region>
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumb.map(([label, to], idx) => (
              <span className="crumb-step" key={label}>
                <span aria-hidden="true">/</span>
                {idx === breadcrumb.length - 1 ? (
                  <span aria-current="page">{label}</span>
                ) : (
                  <Link to={to}>{label}</Link>
                )}
              </span>
            ))}
          </nav>
          <div className="interior-hero-grid">
            <div className="interior-copy" data-reveal>
              <span className="eyebrow"><span />{eyebrow || breadcrumb[breadcrumb.length - 1][0].toUpperCase()}</span>
              {logo && (
                <div className="partner-hero-logo">
                  <img src={logo} alt={logoAlt || ''} />
                </div>
              )}
              <h1 tabIndex={-1}>{title}</h1>
              <p>{intro}</p>
              <div className="interior-actions">
                {primaryAction ? (
                  <a className="button button-primary" href={primaryAction.href} target="_blank" rel="noopener noreferrer" download={primaryAction.download}>
                    {primaryAction.label} <Icon name={primaryAction.icon || 'download'} />
                  </a>
                ) : (
                  <a className="button button-primary" href="#details">Explore details <Icon name="diagonal" /></a>
                )}
              </div>
            </div>
            <div className="interior-art">
              {typeof art === 'number' ? <SolutionArtwork index={art} /> : <PageArt variant={art} />}
            </div>
          </div>
          <div className="interior-footnote">
            <span>PATSONIC POWER TECH LLP</span>
            <span>Powering Progress. Connecting Possibilities.</span>
          </div>
        </div>
      </section>
    </>
  )
}

export function ManufacturingPage({ onEnquire }) {
  return (
    <>
      <CatalogHero
        breadcrumb={[['About us', '/about'], ['Manufacturing & Quality', '/about/manufacturing']]}
        title={<>Built with discipline.<br /><em>Tested for trust.</em></>}
        intro="A robust manufacturing ecosystem combining engineering expertise, structured assembly practices, and multi-stage quality validation."
        art="service"
        onEnquire={onEnquire}
      />

      <section className="section" id="excellence">
        <div className="container" id="details">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow eyebrow-highlight"><span /> MANUFACTURING EXCELLENCE</span>
              <h2>From component to <em>complete solution.</em></h2>
            </div>
            <p>Every switchboard and automation cabinet progresses through seven documented engineering, assembly, and verification checkpoints.</p>
          </div>
          <div className="mfg-step-grid">
            {manufacturingSteps.map((step, idx) => (
              <article className="mfg-card anim-card" key={step.title} style={{ '--stagger': idx % 3 }} data-reveal>
                <span className="mfg-num">0{idx + 1}</span>
                <h3>{step.title}</h3>
                <ul>
                  {step.items.map((pt) => (
                    <li key={pt}><Icon name="check" /><span>{pt}</span></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-surface-blue" id="quality">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow eyebrow-highlight"><span /> QUALITY &amp; CERTIFICATION</span>
              <h2>Discipline and quality <em>guide everything.</em></h2>
            </div>
            <p>We don’t just build products, we build trust; we don’t just complete projects, we create reputation.</p>
          </div>
          <div className="cert-grid">
            {certifications.map((cert, idx) => (
              <article className="cert-card anim-card" key={cert.code} style={{ '--stagger': idx % 5 }} data-reveal>
                <span className="cert-code">{cert.code}</span>
                <h3>{cert.title}</h3>
                <p>{cert.text}</p>
              </article>
            ))}
          </div>
          <p className="technical-note">
            Testing is carried out as per approved drawings, applicable IS / IEC standards, and project-specific specifications. Confirm exact certification requirements for your project during enquiry.
          </p>
        </div>
      </section>
    </>
  )
}

const BROCHURE_URL = 'https://patsonicpowertech.com/Patsonic_Brochure.pdf'

export function BrochurePage() {
  return (
    <CatalogHero
      breadcrumb={[['About us', '/about'], ['Brochure', '/about/brochure']]}
      title={<>The Patsonic<br /><em>company brochure.</em></>}
      intro="Explore our complete capabilities across electrical control panels, automation, busduct trunking, power quality, supply chain, and turnkey projects."
      art="blueprint"
      interest="Company brochure enquiry"
      primaryAction={{ label: 'Download', href: BROCHURE_URL, icon: 'download', download: true }}
    />
  )
}

export function ProductCategoryPage({ fallback }) {
  const { category } = useParams()
  const data = catalogCategories.find((c) => c.slug === category)
  if (!data) return fallback
  return (
    <>
      <CatalogHero
        breadcrumb={[['Products', '/products'], [data.name, `/catalog/${data.slug}`]]}
        eyebrow={data.eyebrow}
        title={data.heroTitle}
        intro={data.intro}
        art={data.art}
        interest={data.name}
      />

      <section className="section" id="details">
        <div className="container cat-layout">
          <aside className="cat-sidebar">
            <span className="eyebrow">{data.eyebrow}</span>
            <nav aria-label={`${data.name} products`}>
              {data.items.map((item, idx) => (
                <Link key={item.slug} to={`/catalog/${data.slug}/${item.slug}`}>
                  <span className="cat-idx">0{idx + 1}</span>
                  <span>{item.name}</span>
                  <Icon name="diagonal" />
                </Link>
              ))}
            </nav>
            <div className="cat-other">
              <span className="eyebrow">ALL CATEGORIES</span>
              {catalogCategories.map((c) => (
                <Link
                  key={c.slug}
                  className={c.slug === data.slug ? 'is-live-cat' : undefined}
                  to={`/catalog/${c.slug}`}
                  aria-current={c.slug === data.slug ? 'page' : undefined}
                >
                  {c.slug === data.slug && <span className="live-dot" aria-hidden="true" />}
                  {c.name}
                </Link>
              ))}
            </div>
          </aside>

          <div className="cat-items">
            {data.items.map((item, idx) => (
              <article className="catalog-item-card anim-card" id={item.slug} key={item.slug} style={{ '--stagger': Math.min(idx, 2) }} data-reveal>
                <Link className="catalog-item-media" to={`/catalog/${data.slug}/${item.slug}`} aria-label={`View ${item.name} details`}>
                  <img src={productImg(item.image)} alt={`${item.name} — Patsonic Power Tech LLP`} loading="lazy" />
                </Link>
                <div className="catalog-item-body">
                  <span className="eyebrow">0{idx + 1} / {data.name.toUpperCase()}</span>
                  <h2><Link to={`/catalog/${data.slug}/${item.slug}`}>{item.name}</Link></h2>
                  <p>{item.description}</p>

                  <div className="catalog-cols">
                    <div>
                      <h3>Applications</h3>
                      <ul>
                        {item.applications.slice(0, 4).map((app) => (
                          <li key={app}><Icon name="check" /><span>{app}</span></li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3>Key Features</h3>
                      <ul>
                        {item.features.slice(0, 4).map((feat) => (
                          <li key={feat}><Icon name="bolt" /><span>{feat}</span></li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="catalog-item-actions">
                    <Link className="button button-primary" to={`/catalog/${data.slug}/${item.slug}`}>
                      View {item.name} <Icon name="diagonal" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function CatalogProductPage({ fallback }) {
  const { category, item: itemSlug } = useParams()
  const data = catalogCategories.find((c) => c.slug === category)
  const itemIdx = data ? data.items.findIndex((i) => i.slug === itemSlug) : -1
  if (!data || itemIdx === -1) return fallback

  const item = data.items[itemIdx]
  const prevItem = itemIdx > 0 ? data.items[itemIdx - 1] : null
  const nextItem = itemIdx < data.items.length - 1 ? data.items[itemIdx + 1] : null
  const siblings = data.items.filter((i) => i.slug !== item.slug)
  const relatedCards = siblings.length > 0
    ? siblings.slice(0, 3).map((s) => ({ ...s, categoryName: data.name, to: `/catalog/${data.slug}/${s.slug}` }))
    : catalogCategories
      .filter((c) => c.slug !== data.slug)
      .slice(0, 3)
      .map((c) => ({ slug: c.slug, name: c.name, image: c.image, description: c.intro, categoryName: c.eyebrow, to: `/catalog/${c.slug}/${c.items[0].slug}` }))

  return (
    <>
      <CatalogHero
        breadcrumb={[
          ['Products', '/products'],
          [data.name, `/catalog/${data.slug}`],
          [item.name, `/catalog/${data.slug}/${item.slug}`],
        ]}
        eyebrow={`${data.eyebrow} · 0${itemIdx + 1}`}
        title={item.name}
        intro={item.description}
        art={data.art}
        interest={item.name}
      />

      <section className="section" id="details">
        <div className="container cat-layout">
          <aside className="cat-sidebar">
            <span className="eyebrow">IN {data.name.toUpperCase()}</span>
            <nav aria-label={`${data.name} products`}>
              {data.items.map((entry, idx) => {
                const isActive = entry.slug === item.slug
                return (
                  <Link
                    key={entry.slug}
                    className={isActive ? 'is-active-live' : undefined}
                    to={`/catalog/${data.slug}/${entry.slug}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="cat-idx">0{idx + 1}</span>
                    <span>{entry.name}</span>
                    {isActive ? <span className="live-dot" aria-hidden="true" /> : <Icon name="diagonal" />}
                  </Link>
                )
              })}
            </nav>
            <Link className="cat-back-link" to={`/catalog/${data.slug}`}>
              <Icon className="reverse-arrow" name="arrow" />
              <span>All {data.name}</span>
            </Link>
            <div className="cat-other">
              <span className="eyebrow">ALL CATEGORIES</span>
              {catalogCategories.map((c) => (
                <Link
                  key={c.slug}
                  className={c.slug === data.slug ? 'is-live-cat' : undefined}
                  to={`/catalog/${c.slug}`}
                >
                  {c.slug === data.slug && <span className="live-dot" aria-hidden="true" />}
                  {c.name}
                </Link>
              ))}
            </div>
          </aside>

          <div className="single-product-stage">
            <div className="single-product-media anim-card" data-reveal>
              <span className="single-product-badge">
                <span className="live-dot" aria-hidden="true" />
                {data.name}
              </span>
              <img src={productImg(item.image)} alt={`${item.name} — Patsonic Power Tech LLP`} />
              <div className="single-product-caption">
                <span>Patsonic Power Tech LLP · Engineered to project specification</span>
              </div>
            </div>

            <div className="single-product-overview anim-card" data-reveal>
              <span className="eyebrow eyebrow-highlight"><span /> PRODUCT OVERVIEW</span>
              <h2>{item.name}.<br /><em>Built for industrial duty.</em></h2>
              <p>{item.description}</p>
            </div>

            <div className="single-product-panels">
              <article className="single-spec-card anim-card" style={{ '--stagger': 0 }} data-reveal>
                <div className="single-spec-head">
                  <span className="single-spec-icon is-green" aria-hidden="true"><Icon name="check" /></span>
                  <div>
                    <span className="eyebrow">WHERE IT FITS</span>
                    <h3>Applications</h3>
                  </div>
                </div>
                <ul>
                  {item.applications.map((app) => (
                    <li key={app}><Icon name="check" /><span>{app}</span></li>
                  ))}
                </ul>
              </article>

              <article className="single-spec-card anim-card" style={{ '--stagger': 1 }} data-reveal>
                <div className="single-spec-head">
                  <span className="single-spec-icon is-blue" aria-hidden="true"><Icon name="bolt" /></span>
                  <div>
                    <span className="eyebrow">ENGINEERING HIGHLIGHTS</span>
                    <h3>Key Features</h3>
                  </div>
                </div>
                <ul>
                  {item.features.map((feat) => (
                    <li key={feat}><Icon name="bolt" /><span>{feat}</span></li>
                  ))}
                </ul>
              </article>
            </div>

            {(prevItem || nextItem) && (
              <nav className="product-pager" aria-label="Adjacent products">
                {prevItem ? (
                  <Link className="pager-card is-prev" to={`/catalog/${data.slug}/${prevItem.slug}`}>
                    <span className="pager-label"><Icon className="reverse-arrow" name="arrow" /> Previous product</span>
                    <strong>{prevItem.name}</strong>
                  </Link>
                ) : <span />}
                {nextItem && (
                  <Link className="pager-card is-next" to={`/catalog/${data.slug}/${nextItem.slug}`}>
                    <span className="pager-label">Next product <Icon name="arrow" /></span>
                    <strong>{nextItem.name}</strong>
                  </Link>
                )}
              </nav>
            )}
          </div>
        </div>
      </section>

      <section className="section page-surface-blue">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow eyebrow-highlight"><span /> {siblings.length > 0 ? `MORE IN ${data.name.toUpperCase()}` : 'EXPLORE OTHER CATEGORIES'}</span>
              <h2>{siblings.length > 0 ? <>Compare sibling <em>solutions.</em></> : <>Explore the full <em>portfolio.</em></>}</h2>
            </div>
            <Link className="button button-outline" to="/products">All products <Icon name="diagonal" /></Link>
          </div>
          <div className="related-product-grid">
            {relatedCards.map((card, idx) => (
              <Link className="related-product-card anim-card" key={card.to} to={card.to} style={{ '--stagger': idx }} data-reveal>
                <div className="related-product-thumb">
                  <img src={productImg(card.image)} alt={`${card.name} — Patsonic Power Tech LLP`} loading="lazy" />
                </div>
                <div className="related-product-body">
                  <span className="eyebrow">{card.categoryName}</span>
                  <h3>{card.name}</h3>
                  <p>{card.description}</p>
                  <span className="related-product-link">View details <Icon name="diagonal" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function PartnerPage({ onEnquire, fallback }) {
  const { brand } = useParams()
  const data = partnerBrands.find((b) => b.slug === brand)
  if (!data) return fallback
  return (
    <>
      <CatalogHero
        breadcrumb={[['Partner', '/partners/adcab'], [data.name, `/partners/${data.slug}`]]}
        eyebrow={data.tagline}
        logo={data.logo}
        logoAlt={`${data.name} official logo`}
        title={<>{data.name}<br /><em>Product Range.</em></>}
        intro={data.intro}
        art={3}
        onEnquire={onEnquire}
      />

      <section className="section" id="details">
        <div className="container">
          {data.stats?.length > 0 && (
            <div className="partner-stats">
              {data.stats.map((stat, idx) => (
                <div className="partner-stat-card anim-card" key={stat.label} style={{ '--stagger': idx }} data-reveal>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="partner-highlights">
            {data.highlights.map((h, idx) => (
              <div className="partner-chip anim-chip" key={h} style={{ '--stagger': idx }} data-reveal><Icon name="check" /><span>{h}</span></div>
            ))}
          </div>

          {data.bannerImage && (
            <div className="partner-banner-media anim-card" data-reveal>
              <img src={data.bannerImage} alt={data.bannerAlt || `${data.name} product lineup`} loading="lazy" decoding="async" />
            </div>
          )}

          <div className="partner-zigzag-list">
            {data.items.map((item, idx) => {
              const allPhotos = item.image ? [item.image, ...(item.gallery || [])] : []
              const isCable = data.slug === 'adcab'
              const isReverse = idx % 2 === 1

              return (
                <article
                  className={`partner-zig-card anim-card${isReverse ? ' is-reverse' : ''}${isCable ? ' is-cable' : ''}`}
                  id={item.slug}
                  key={item.slug}
                  style={{ '--stagger': Math.min(idx, 2) }}
                  data-reveal
                >
                  {allPhotos.length > 0 && (
                    <div className={`partner-zig-media${isCable ? ' is-cable-media' : ''}`}>
                      {isCable ? (
                        <div className="partner-zig-cables">
                          {allPhotos.map((src, pi) => (
                            <div className="partner-cable-slot" key={src}>
                              <img src={src} alt={`${data.name} ${item.name} ${pi === 0 ? 'main view' : `variant ${pi + 1}`}`} loading="lazy" decoding="async" />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <img src={item.image} alt={`${data.name} ${item.name}`} loading="lazy" decoding="async" />
                      )}
                    </div>
                  )}
                  <div className="partner-zig-body">
                    <div className="partner-zig-head">
                      <span className="mfg-num">0{idx + 1}</span>
                      <h2>{item.name}</h2>
                    </div>
                    <p>{item.text}</p>
                    {item.variants?.length > 0 && (
                      <ul className="partner-variants" aria-label={`${item.name} variants`}>
                        {item.variants.map((variant) => (
                          <li key={variant}>{variant}</li>
                        ))}
                      </ul>
                    )}
                    {item.specs?.length > 0 && (
                      <dl className="partner-specs" aria-label={`${item.name} specifications`}>
                        {item.specs.map(([label, value]) => (
                          <div className="partner-spec-row" key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <Link className="inline-link" to={`/contact?interest=${encodeURIComponent(`${data.name} - ${item.name}`)}`}>
                      Request quotation <Icon name="diagonal" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {data.systemSteps?.length > 0 && (
        <section className="section page-surface-blue" id="system-flow">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow eyebrow-highlight"><span /> SYSTEM ARCHITECTURE</span>
                <h2>How they work <em>together.</em></h2>
              </div>
              <p>From live measurement to fast switching, harmonic protection, and reactive power compensation — each Neptune component plays a defined role in an APFC system.</p>
            </div>
            <div className="partner-system-grid">
              {data.systemSteps.map(([title, text], idx) => (
                <article className="partner-system-card anim-card" key={title} style={{ '--stagger': idx }} data-reveal>
                  <div className="partner-system-head">
                    <span className="partner-step-num">0{idx + 1}</span>
                    {idx < data.systemSteps.length - 1 && <span className="partner-step-arrow" aria-hidden="true"><Icon name="arrow" /></span>}
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.advantages?.length > 0 && (
        <section className="section page-surface-blue" id="advantages">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow eyebrow-highlight"><span /> WHY {data.name.toUpperCase()}</span>
                <h2>Built for safety, purity <em>&amp; long life.</em></h2>
              </div>
              <p>Every cable range is engineered around high-purity copper conductors, tested safety characteristics, and dependable service life.</p>
            </div>
            <div className="partner-adv-grid">
              {data.advantages.map(([title, text], idx) => (
                <article className="partner-adv-card anim-card" key={title} style={{ '--stagger': idx % 3 }} data-reveal>
                  <span className="partner-adv-icon" aria-hidden="true"><Icon name="check" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.qualitySteps?.length > 0 && (
        <section className="section page-surface-soft" id="quality-process">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow eyebrow-highlight"><span /> QUALITY ASSURANCE</span>
                <h2>Eight-stage testing <em>&amp; validation.</em></h2>
              </div>
              <p>Structured inspection from raw copper verification through NABL lab approval and final pre-dispatch QC.</p>
            </div>
            <div className="partner-quality-grid">
              {data.qualitySteps.map(([title, text], idx) => (
                <article className="partner-quality-card anim-card" key={title} style={{ '--stagger': idx % 4 }} data-reveal>
                  <span className="cert-code">0{idx + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section partner-footer-section">
        <div className="container">
          <div className="partner-footer-bar" data-reveal>
            <div className="partner-switch">
              {partnerBrands.map((b) => (
                <Link
                  key={b.slug}
                  className={`partner-switch-card${b.slug === data.slug ? ' is-current' : ''}`}
                  to={`/partners/${b.slug}`}
                  aria-current={b.slug === data.slug ? 'page' : undefined}
                >
                  <img src={b.logo} alt={`${b.name} logo`} />
                  <span>{b.name} Range <Icon name="diagonal" /></span>
                </Link>
              ))}
            </div>
            <div className="partner-meta-links">
              {data.website && (
                <a className="button button-outline" href={data.website} target="_blank" rel="noopener noreferrer">
                  Visit {data.name} website <Icon name="diagonal" />
                </a>
              )}
            </div>
          </div>
          {data.note && <p className="technical-note">{data.note}</p>}
        </div>
      </section>
    </>
  )
}

function TurnkeyDiagram({ icon }) {
  return (
    <div className="tk-art" aria-hidden="true">
      <div className="tk-art-ring" />
      <Icon name={icon} />
    </div>
  )
}

export function TurnkeySolutionPage() {
  const railRef = useRef(null)
  const fillRef = useRef(null)

  useEffect(() => {
    const rail = railRef.current
    const fill = fillRef.current
    if (!rail || !fill) return undefined
    const nodes = [...rail.querySelectorAll('.tk-item')]
    const update = () => {
      const rect = rail.getBoundingClientRect()
      const triggerY = window.innerHeight * 0.58
      const h = Math.max(0, Math.min(rect.height, triggerY - rect.top))
      fill.style.height = `${h}px`
      nodes.forEach((n) => {
        n.classList.toggle('is-lit', n.getBoundingClientRect().top < triggerY - 20)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <section className="interior-hero" data-motion-region>
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Turnkey Solution</span>
          </nav>
          <div className="interior-hero-grid">
            <div className="interior-copy" data-reveal>
              <span className="eyebrow eyebrow-highlight"><span /> TURNKEY SOLUTION</span>
              <h1 tabIndex={-1}>Electrical &amp; automation,<br /><em>from one team.</em></h1>
              <p>We design, build, install, and support the complete electrical system for your plant. Follow the single-line power flow from incoming supply through commissioning.</p>
              <div className="tk-chips">
                {turnkeyItems.map((item, idx) => (
                  <a key={item.slug} href={`#${item.slug}`} style={{ '--chip-idx': idx }}>{item.title}</a>
                ))}
              </div>
            </div>
            <div className="interior-art">
              <SolutionArtwork index={2} />
            </div>
          </div>
        </div>
      </section>

      <section className="section tk-rail-section" id="details">
        <div className="container tk-rail-wrap" ref={railRef}>
          <div className="tk-rail" aria-hidden="true"><i ref={fillRef} /></div>
          {turnkeyItems.map((item, idx) => (
            <article className={`tk-item ${idx % 2 === 1 ? 'is-alt' : ''}`} id={item.slug} key={item.slug}>
              <span className="tk-node" aria-hidden="true" />
              <div className="tk-copy">
                <span className="eyebrow">{String(idx + 1).padStart(2, '0')} / TURNKEY SCOPE</span>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <ul>
                  {item.bullets.map((b) => (
                    <li key={b}><Icon name="check" /><span>{b}</span></li>
                  ))}
                </ul>
              </div>
              <TurnkeyDiagram icon={item.icon} />
            </article>
          ))}
        </div>
      </section>

      <section className="section page-surface-blue">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow eyebrow-highlight"><span /> PROJECT LIFECYCLE</span>
              <h2>One partner across <em>the whole project.</em></h2>
            </div>
          </div>
          <div className="process-grid">
            {[
              ['Design & Engineering', 'Load studies, single-line diagrams, and layouts built around your process.'],
              ['Manufacturing & Supply', 'Panels and partner equipment built, inspected, and tested before dispatch.'],
              ['Installation & Commissioning', 'Trained site teams install, test, energise, and hand over a working system.'],
              ['After-Sales Support', 'Preventive maintenance, spares, and lifecycle support for your facility.'],
            ].map(([title, text], idx) => (
              <div className="process-step anim-card" key={title} style={{ '--stagger': idx }} data-reveal>
                <span className="process-dot">0{idx + 1}<Icon name="diagonal" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ProjectsShowcasePage() {
  return (
    <>
      <CatalogHero
        breadcrumb={[['Projects', '/projects']]}
        eyebrow="PROJECT SHOWCASE"
        title={<>Engineered projects.<br /><em>Proven delivery.</em></>}
        intro="Explore our flagship completed projects — from international power distribution export to turnkey chiller plant automation."
        art={2}
        interest="Project enquiry"
      />

      <section className="section" id="details">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow eyebrow-highlight"><span /> FEATURED CASE STUDIES</span>
              <h2>Real installations. <em>Complete execution.</em></h2>
            </div>
            <Link className="button button-outline" to="/industries">
              Industries We serve <Icon name="diagonal" />
            </Link>
          </div>

          <div className="proj-showcase-grid">
            {projectShowcases.map((proj, idx) => (
              <article className="proj-showcase-card anim-card" key={proj.slug} style={{ '--stagger': idx }} data-reveal>
                <Link className="proj-card-media" to={`/projects/${proj.slug}`} aria-label={`View ${proj.title}`}>
                  <img src={proj.image} alt={proj.imageAlt} loading="lazy" decoding="async" />
                </Link>
                <div className="proj-card-body">
                  <span className="eyebrow eyebrow-highlight"><span /> {proj.badge}</span>
                  <h2><Link to={`/projects/${proj.slug}`}>{proj.title}</Link></h2>
                  <p className="proj-subtitle">{proj.subtitle}</p>
                  <p>{proj.summary}</p>
                  <div className="proj-meta-pills">
                    {proj.overview.slice(0, 2).map((item) => (
                      <span key={item.label}><strong>{item.label}:</strong> {item.value}</span>
                    ))}
                  </div>
                  <div className="catalog-item-actions">
                    <Link className="button button-primary" to={`/projects/${proj.slug}`}>
                      View project details <Icon name="diagonal" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ProjectDetailPage({ fallback }) {
  const { slug } = useParams()
  const project = projectShowcases.find((p) => p.slug === slug)
  if (!project) return fallback
  const other = projectShowcases.find((p) => p.slug !== slug)

  return (
    <>
      <CatalogHero
        breadcrumb={[['Projects', '/projects'], [project.shortTitle, `/projects/${project.slug}`]]}
        eyebrow={project.badge}
        title={project.title}
        intro={project.subtitle}
        art={project.slug.includes('chiller') ? 1 : 0}
        interest={project.shortTitle}
      />

      <section className="section" id="details">
        <div className="container proj-detail-wrap">
          <div className="proj-detail-media anim-card" data-reveal>
            <img src={project.image} alt={project.imageAlt} />
            {project.note && (
              <div className="single-product-caption">
                <span>{project.note}</span>
              </div>
            )}
          </div>

          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow eyebrow-highlight"><span /> PROJECT OVERVIEW</span>
              <h2>Built around <em>real plant needs.</em></h2>
            </div>
            <p>{project.summary}</p>
          </div>

          <div className="proj-overview-grid">
            {project.overview.map((item, idx) => (
              <article className="proj-overview-card anim-card" key={item.label} style={{ '--stagger': idx }} data-reveal>
                <span className="single-spec-icon is-blue" aria-hidden="true"><Icon name={item.icon} /></span>
                <span className="eyebrow">{item.label.toUpperCase()}</span>
                <h3>{item.value}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-surface-blue">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow eyebrow-highlight"><span /> PROJECT HIGHLIGHTS</span>
              <h2>Key engineering <em>deliverables.</em></h2>
            </div>
          </div>
          <div className="partner-adv-grid">
            {project.highlights.map(([title, text], idx) => (
              <article className="partner-adv-card anim-card" key={title} style={{ '--stagger': idx % 3 }} data-reveal>
                <span className="partner-adv-icon" aria-hidden="true"><Icon name="check" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {project.scopeSteps.length > 0 && (
        <section className="section page-surface-soft">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow eyebrow-highlight"><span /> OUR SCOPE OF WORK</span>
                <h2>From design to <em>commissioning.</em></h2>
              </div>
            </div>
            <div className="proj-scope-grid">
              {project.scopeSteps.map((step, idx) => (
                <article className="partner-system-card anim-card" key={step} style={{ '--stagger': idx % 3 }} data-reveal>
                  <div className="partner-system-head">
                    <span className="partner-step-num">0{idx + 1}</span>
                    {idx < project.scopeSteps.length - 1 && <span className="partner-step-arrow" aria-hidden="true"><Icon name="arrow" /></span>}
                  </div>
                  <h3>{step}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container proj-bottom-bar">
          <Link className="button button-outline" to="/projects">
            <Icon className="reverse-arrow" name="arrow" /> Back to all projects
          </Link>
          {other && (
            <div className="partner-meta-links">
              <Link className="button button-outline" to={`/projects/${other.slug}`}>
                Next project: {other.shortTitle} <Icon name="diagonal" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
