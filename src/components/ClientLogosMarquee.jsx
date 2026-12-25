import { Link } from 'react-router-dom'
import { partnerBrands } from '../content/catalogData'
import './ClientLogosMarquee.css'

const CLIENTS = [
  { name: 'Adani Power', file: 'adani-power.png' },
  { name: 'Larsen & Toubro', file: 'larsen-toubro.png' },
  { name: 'Banco', file: 'banco.png' },
  { name: 'Raychem RPG', file: 'raychem-rpg.png' },
  { name: 'Navin Fluorine International', file: 'navin-fluorine.png' },
  { name: 'NBC – CK Birla Group', file: 'nbc-ck-birla.png' },
  { name: 'Şişecam', file: 'sisecam.png' },
  { name: 'Jubilant Agri & Consumer Products', file: 'jubilant.png' },
  { name: 'Russell Finex', file: 'russell-finex.png' },
  { name: 'Galaxy Sivtek', file: 'galaxy-sivtek.png' },
  { name: 'Jecon Engineers', file: 'jecon-engineers.png' },
  { name: 'Kaizen Switchgear Products', file: 'kaizen-switchgear.png' },
  { name: 'Sabar Industries', file: 'sabar-industries.png' },
  { name: 'Harkesh Rubber', file: 'harkesh-rubber.png' },
  { name: 'Pendy Rubber Component', file: 'pendy-rubber.png' },
  { name: 'ECON', file: 'econ.png' },
  { name: 'SMS Construction', file: 'sms-construction.png' },
]

export function AuthorizedPartners() {
  return (
    <section
      className="section authorized-partners-section"
      id="partners"
      aria-labelledby="partners-title"
    >
      <div className="container authorized-partners-wrap" data-reveal>
        <div className="authorized-partners-label">
          <span className="eyebrow eyebrow-highlight"><span /> AUTHORIZED CHANNEL PARTNERS</span>
          <h2 id="partners-title">
            Authorized Channel <em>Partners.</em>
          </h2>
          <p>Genuine manufacturer-backed cables, power quality equipment &amp; industrial connectivity supplied in Vadodara.</p>
        </div>
        <div className="authorized-partners-logos">
          {partnerBrands.map((brand) => (
            <Link
              className="partner-logo-card"
              key={brand.slug}
              to={`/partners/${brand.slug}`}
              aria-label={`Explore ${brand.name} product range`}
            >
              <img src={brand.logo} alt={`${brand.name} official logo`} loading="lazy" decoding="async" />
              <span className="partner-logo-cta">Explore {brand.name} range →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ClientLogosMarquee() {
  const rowA = CLIENTS.slice(0, 9)
  const rowB = CLIENTS.slice(9)

  return (
    <section
      className="section clients-section"
      id="clients"
      aria-labelledby="clients-title"
      data-motion-region
    >
      <div className="container clients-heading" data-reveal>
        <div>
          <span className="eyebrow eyebrow-highlight"><span /> TRUSTED BY INDUSTRY</span>
          <h2 id="clients-title">
            Our Valuable <em>Clients.</em>
          </h2>
        </div>
        <p>
          Trusted by leading power, chemical, engineering, and manufacturing organizations across India and worldwide.
        </p>
      </div>

      <div className="clients-marquee-wrap" aria-label="Valuable client logos">
        <div className="clients-track clients-track-forward">
          {[0, 1].map((copy) => (
            <div className="clients-group" key={`a-${copy}`} aria-hidden={copy === 1}>
              {rowA.map((client) => (
                <div className="client-logo-card" key={`${client.file}-${copy}`}>
                  <img
                    src={`/images/clients/${client.file}`}
                    alt={copy === 0 ? `${client.name} logo` : ''}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="clients-track clients-track-reverse">
          {[0, 1].map((copy) => (
            <div className="clients-group" key={`b-${copy}`} aria-hidden={copy === 1}>
              {rowB.map((client) => (
                <div className="client-logo-card" key={`${client.file}-${copy}`}>
                  <img
                    src={`/images/clients/${client.file}`}
                    alt={copy === 0 ? `${client.name} logo` : ''}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
