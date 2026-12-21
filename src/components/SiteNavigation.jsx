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
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState(null)
  const [motionReady, setMotionReady] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)
  const mobile = useSyncExternalStore(subscribeMobile, isMobile, serverMobile)
  const [route, setRoute] = useState(pathname)
  const headerRef = useRef(null), toggleRef = useRef(null), groupRefs = useRef({})
  if (route !== pathname) {
    setRoute(pathname)
    setMenuOpen(false)
    setOpenGroup(null)
  }
  const close = () => { setMenuOpen(false); setOpenGroup(null) }
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting))
    observer.observe(document.querySelector('.connection-footer'))
    return () => observer.disconnect()
  }, [])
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
  return <header className="site-header" data-footer-visible={footerVisible} data-menu-open={menuOpen || openGroup !== null} ref={headerRef} onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close() }}>
    <div className="container header-inner">
      <Link className="brand" to="/" aria-label="Patsonic Power Tech LLP home" onClick={close}><ArtworkBrand className="brand-logo" /></Link>
      <button ref={toggleRef} className="menu-toggle icon-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => { setMotionReady(true); setMenuOpen(!menuOpen); setOpenGroup(null) }}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      <nav id="primary-nav" className={`main-nav ${menuOpen ? 'is-open' : ''}`} data-menu-motion={motionReady ? 'ready' : undefined} aria-label="Main navigation" aria-hidden={mobile && !menuOpen ? true : undefined} inert={mobile && !menuOpen}>
        {navigation.map((item) => item.children ? <div className={`nav-group ${isNavigationActive(item, pathname) ? 'active' : ''}`} key={item.id}>
          <button ref={(element) => { groupRefs.current[item.id] = element }} className="nav-link" aria-expanded={openGroup === item.id} aria-controls={`${item.id}-menu`} onClick={() => setOpenGroup(openGroup === item.id ? null : item.id)}          >{item.navLabel || item.label}<Icon name="chevron" /></button>
          <div id={`${item.id}-menu`} className={`product-menu site-dropdown ${item.id === 'products' ? 'portfolio-dropdown' : 'compact-dropdown'} ${openGroup === item.id ? 'is-open' : ''}`} aria-hidden={openGroup !== item.id} inert={openGroup !== item.id}>
            <div className="dropdown-content">
              {item.id === 'products' && <Link className="menu-overview" to={item.path} onClick={close}><span><span className="eyebrow">THE COMPLETE PORTFOLIO</span><strong>All products & solutions</strong></span><Icon name="diagonal" /></Link>}
              <div className={item.id === 'products' ? 'portfolio-columns' : 'submenu-links'}>{item.children.map((child, index) => <div className="submenu-column" key={child.path} style={{ '--menu-order': index }}>
                <NavLink className={item.id === 'products' ? 'family-menu-link' : undefined} end to={child.path} onClick={close}>{child.icon && <Icon name={child.icon} />}<span>{child.label}</span><Icon name="diagonal" /></NavLink>
                {child.children?.length > 0 && <ul className="product-detail-menu">{child.children.map((detail) => <li key={detail.path}><NavLink end to={detail.path} onClick={close}>{detail.label}</NavLink></li>)}</ul>}
                {item.id === 'products' && !child.children?.length && <Link className="family-overview-link" to={child.path} onClick={close}>Explore this solution <Icon /></Link>}
              </div>)}</div>
            </div>
          </div>
        </div> : <NavLink key={item.path} to={item.path} end         onClick={close}>{item.navLabel || item.label}</NavLink>)}
        <button className="button button-header" onClick={() => { close(); onEnquire() }}>Let's talk <Icon name="diagonal" /></button>
      </nav>
    </div>
  </header>
}

export function InternalNavigation() {
  const { pathname } = useLocation()
  const group = navigation.find((item) => item.children && isNavigationActive(item, pathname))
  if (!group) return null
  const family = group.id === 'products' ? group.children.find((item) => isNavigationActive(item, pathname)) : null
  const links = family ? [{ label: `${family.label} overview`, path: family.path }, ...family.children] : [
    ...(group.id === 'products' ? [{ label: 'All products & solutions', path: group.path }] : []), ...group.children,
  ]
  return <nav className="internal-navigation" aria-label={family ? `${family.label} navigation` : `${group.label} navigation`}>
    <div className="container"><span className="internal-nav-label">{family ? 'IN THIS SOLUTION' : `EXPLORE ${group.label.toUpperCase()}`}</span><ul>{links.map((item) => <li key={item.path}><NavLink end to={item.path}>{item.label}</NavLink></li>)}</ul>{family && <Link className="internal-nav-back" to="/products">All solutions <Icon /></Link>}</div>
  </nav>
}
