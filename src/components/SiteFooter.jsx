import { Link, useLocation } from 'react-router-dom'
import { contact } from '../content/siteData'
import { ArtworkBrand, Icon } from './EngineeringArt'
import MakeInIndiaBadge from './MakeInIndiaBadge'

const year = new Date().getFullYear()

export default function SiteFooter({ onEnquire }) {
  const { pathname, search } = useLocation()
  return <footer className="connection-footer" data-motion-region>
    <div className="footer-circuit" aria-hidden="true" />
    <div className="container">
      <div className="footer-invitation">
        <div>
          <span className="eyebrow"><span /> THE NEXT CONNECTION STARTS HERE</span>
          <h2>Power your<br /><em>next move.</em></h2>
        </div>
        <div className="footer-invitation-badge">
          <MakeInIndiaBadge />
        </div>
        <div className="footer-invitation-copy">
          <p>From a first question to a connected system. Bring us the application. Let's engineer the way forward.</p>
          <Link className="footer-contact-link" to="/contact#details">Let's connect <span><Icon name="diagonal" /></span></Link>
        </div>
      </div>
      <div className="footer-directory">
        <div className="footer-identity">
          <Link className="brand" to="/" aria-label="Patsonic Power Tech LLP home"><ArtworkBrand className="brand-logo" /></Link>
          <p>Power. Precision. Possibility.</p>
          <span className="footer-location"><span className="status-dot" /> VADODARA, GUJARAT / INDIA</span>
          <button className="footer-brief" onClick={onEnquire}>Prepare a project brief <Icon name="diagonal" /></button>
        </div>
        <div className="footer-contact-column">
          <span className="footer-meta">VISIT THE TEAM</span>
          <address>{contact.address.map((line) => <span key={line}>{line}</span>)}</address>
          <a href={contact.map} target="_blank" rel="noopener noreferrer">Get directions <Icon name="diagonal" /></a>
        </div>
        <div className="footer-contact-column">
          <span className="footer-meta">START A CONVERSATION</span>
          <a className="footer-email" href={`mailto:${contact.infoEmail}`}>{contact.infoEmail}</a>
          {contact.enquiry.map((number) => <a key={number} href={`tel:${number.replaceAll(' ', '')}`}>{number}</a>)}
        </div>
      </div>
      <div className="footer-signoff">
        <span suppressHydrationWarning>&copy; {year} Patsonic Power Tech LLP.</span>
        <span className="developer-credit">Designed and developed by <a href="https://maunank.com" target="_blank" rel="noopener noreferrer">MONTS <Icon name="diagonal" /></a></span>
        <Link className="footer-top" to={`${pathname}${search}#main`}>Back to top <Icon name="diagonal" /></Link>
      </div>
    </div>
  </footer>
}
