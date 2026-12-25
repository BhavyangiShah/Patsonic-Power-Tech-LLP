import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { isNavigationActive, navigation } from '../content/navigation'
import { ArtworkBrand, Icon } from './EngineeringArt'

const mobileQuery = '(max-width: 1180px)'
function subscribeMobile(callback) {
  const media = matchMedia(mobileQuery)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}
const isMobile = () => matchMedia(mobileQuery).matches
const serverMobile = () => false

export default function SiteNavigation({ onEnquire }) {
  const { pathname, hash } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState(null)
  const [motionReady, setMotionReady] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  const mobile = useSyncExternalStore(subscribeMobile, isMobile, serverMobile)
  const [routeKey, setRouteKey] = useState(`${pathname}${hash}`)
  const headerRef = useRef(null), toggleRef = useRef(null), groupRefs = useRef({})
  if (routeKey !== `${pathname}${hash}`) {
    setRouteKey(`${pathname}${hash}`)
    setMenuOpen(false)
    setOpenGroup(null)
  }
  const close = () => { setMenuOpen(false); setOpenGroup(null) }
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const footer = document.querySelector('.connection-footer')
    if (!footer) return
    let footerInView = false
    const sync = () => setFooterVisible(footerInView && window.scrollY > 240)
    const observer = new IntersectionObserver(([entry]) => {
      footerInView = entry.isIntersecting
      sync()
    })
    observer.observe(footer)
    window.addEventListener('scroll', sync, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', sync)
    }
  }, [pathname])
  useEffect(() => {
    const outside = (event) => {
      if (!headerRef.current.contains(event.target)) { setMenuOpen(false); setOpenGroup(null) }
    }
    const escape = (event) => {
      if (event.key !== 'Escape') return
      if (openGroup) { setOpenGroup(null); groupRefs.current[openGroup].focus() }
      else if (menuOpen) { setMenuOpen(false); toggleRef.current.focus() }
    }
    const media = matchMedia(mobileQuery)
    const resize = () => { setMotionReady(false); setMenuOpen(false); setOpenGroup(null) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    media.addEventListener('change', resize)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); media.removeEventListener('change', resize) }
  }, [menuOpen, openGroup])

  const getDropdownClass = (id) => {
    if (id === 'products') return 'portfolio-dropdown'
    if (id === 'partner') return 'partner-dropdown'
    if (id === 'turnkey') return 'turnkey-dropdown'
    if (id === 'about') return 'about-dropdown'
    return 'compact-dropdown'
  }

  const getGridClass = (id) => {
    if (id === 'products') return 'portfolio-columns'
    if (id === 'partner') return 'partner-columns'
    if (id === 'turnkey') return 'turnkey-columns'
    return 'submenu-links'
  }

  const isExactLinkActive = (targetPath, allowPrefix = false) => {
    const normCurrent = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const [base, targetHash] = targetPath.split('#')
    const normBase = base === '/' ? '/' : base.replace(/\/+$/, '')
    if (targetHash) return normCurrent === normBase && hash === `#${targetHash}`
    if (allowPrefix) return normCurrent === normBase || normCurrent.startsWith(`${normBase}/`)
    return normCurrent === normBase && !hash
  }

  return <header className="site-header" data-footer-visible={footerVisible} data-menu-open={menuOpen || openGroup !== null} ref={headerRef} onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close() }}>
    <div className="container header-inner">
      <Link className="brand" to="/" aria-label="Patsonic Power Tech LLP home" onClick={close}><ArtworkBrand className="brand-logo" /></Link>
      <button ref={toggleRef} className="menu-toggle icon-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => { setMotionReady(true); setMenuOpen(!menuOpen); setOpenGroup(null) }}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      <nav id="primary-nav" className={`main-nav ${menuOpen ? 'is-open' : ''}`} data-menu-motion={motionReady ? 'ready' : undefined} aria-label="Main navigation" aria-hidden={mobile && !menuOpen ? true : undefined} inert={mobile && !menuOpen}>
        {navigation.map((item) => item.children ? <div className={`nav-group ${isNavigationActive(item, pathname) ? 'active' : ''}`} key={item.id}>
          <button ref={(element) => { groupRefs.current[item.id] = element }} className="nav-link" aria-expanded={openGroup === item.id} aria-controls={`${item.id}-menu`} onClick={() => setOpenGroup(openGroup === item.id ? null : item.id)}>{item.navLabel || item.label}<Icon name="chevron" /></button>
          <div id={`${item.id}-menu`} className={`product-menu site-dropdown ${getDropdownClass(item.id)} ${openGroup === item.id ? 'is-open' : ''}`} aria-hidden={openGroup !== item.id} inert={openGroup !== item.id}>
            <div className="dropdown-content">
              {item.id === 'products' && <Link className="menu-overview" to={item.path} onClick={close}><span><span className="eyebrow">THE COMPLETE PORTFOLIO</span><strong>All products &amp; solutions</strong></span><Icon name="diagonal" /></Link>}
              {item.id === 'turnkey' && <Link className="menu-overview" to={item.path} onClick={close}><span><span className="eyebrow">END-TO-END DELIVERY</span><strong>Complete Turnkey Solutions</strong></span><Icon name="diagonal" /></Link>}
              <div className={getGridClass(item.id)}>{item.children.map((child, index) => {
                const parentActive = isExactLinkActive(child.path, item.id === 'products')
                const exactParent = isExactLinkActive(child.path, false)
                return <div className={`submenu-column${parentActive ? ' is-current-group' : ''}`} key={child.path} style={{ '--menu-order': index }}>
                  <Link className={`${item.id === 'products' || item.id === 'partner' ? 'family-menu-link' : ''}${parentActive ? ' is-live-active' : ''}`} to={child.path} aria-current={exactParent ? 'page' : undefined} onClick={close}>{child.logo ? <img className="menu-partner-logo" src={child.logo} alt={`${child.label} logo`} /> : <>{child.icon && <Icon name={child.icon} />}<span>{child.label}</span></>}<Icon name="diagonal" /></Link>
                  {child.children?.length > 0 && <ul className="product-detail-menu">{child.children.map((detail) => {
                    const detailActive = isExactLinkActive(detail.path, false)
                    return <li key={detail.path}><Link className={detailActive ? 'is-live-active' : undefined} to={detail.path} aria-current={detailActive ? 'page' : undefined} onClick={close}>{detailActive && <span className="live-dot" aria-hidden="true" />}{detail.label}</Link></li>
                  })}</ul>}
                  {item.id === 'products' && !child.children?.length && <Link className="family-overview-link" to={child.path} onClick={close}>Explore this system <Icon /></Link>}
                </div>
              })}</div>
            </div>
          </div>
        </div> : <NavLink key={item.path} to={item.path} end onClick={close}>{item.navLabel || item.label}</NavLink>)}
        <button className="button button-header" onClick={() => { close(); onEnquire() }}>Let's talk <Icon name="diagonal" /></button>
      </nav>
    </div>
  </header>
}

export function InternalNavigation() {
  const { pathname } = useLocation()
  const norm = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const catMatch = norm.startsWith('/catalog/') ? norm.split('/') : null
  const activeCatSlug = catMatch?.[2]
  const activeCategory = activeCatSlug
    ? navigation.find((item) => item.id === 'products')?.children?.find((c) => c.path === `/catalog/${activeCatSlug}`)
    : null

  if (activeCategory && activeCategory.children?.length > 0) {
    return <nav className="internal-navigation" aria-label={`${activeCategory.label} navigation`}>
      <div className="container">
        <span className="internal-nav-label">EXPLORE {activeCategory.label.toUpperCase()}</span>
        <ul>
          <li><NavLink end to={activeCategory.path}>{activeCategory.label} overview</NavLink></li>
          {activeCategory.children.map((item) => (
            <li key={item.path}>
              <NavLink end to={item.path}>
                {norm === item.path && <span className="live-dot" aria-hidden="true" />}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link className="internal-nav-back" to="/products">All solutions <Icon name="arrow" /></Link>
      </div>
    </nav>
  }

  const group = navigation.find((item) => item.children && isNavigationActive(item, pathname) && item.id !== 'services' && item.id !== 'turnkey')
  if (!group) return null
  const links = group.id === 'products'
    ? [{ label: 'All products', path: '/products' }, ...group.children.map(({ label, path }) => ({ label, path }))]
    : group.children.map(({ label, path }) => ({ label, path }))
  return <nav className="internal-navigation" aria-label={`${group.label} navigation`}>
    <div className="container"><span className="internal-nav-label">EXPLORE {group.label.toUpperCase()}</span><ul>{links.map((item) => <li key={item.path}><NavLink end to={item.path.split('#')[0]}>{item.label}</NavLink></li>)}</ul></div>
  </nav>
}
