import { useState } from 'react'
import InteractiveDotMap from './InteractiveDotMap'
import './GlobalPresence.css'

const HUB = { x: 68.0, y: 53.0 }

const COUNTRIES = [
  { id: 'india', name: 'India', note: 'Manufacturing Hub · Vadodara', x: 68.0, y: 53.0, hub: true },
  { id: 'bangladesh', name: 'Bangladesh', note: 'Export Market', x: 72.0, y: 51.5 },
  { id: 'nepal', name: 'Nepal', note: 'Export Market', x: 70.0, y: 47.0 },
  { id: 'algeria', name: 'Algeria', note: 'Export Market', x: 47.5, y: 46.5 },
  { id: 'uganda', name: 'Uganda', note: 'Export Market', x: 55.6, y: 61.5 },
  { id: 'kenya', name: 'Kenya', note: 'Export Market', x: 57.6, y: 62.5 },
  { id: 'austria', name: 'Austria', note: 'Export Market', x: 51.0, y: 34.5 },
  { id: 'dubai', name: 'Dubai', note: 'United Arab Emirates', x: 61.0, y: 49.5 },
  { id: 'south-africa', name: 'South Africa', note: 'Export Market', x: 53.5, y: 76.5 },
  { id: 'sri-lanka', name: 'Sri Lanka', note: 'Export Market', x: 69.2, y: 60.0 },
]

function CountryFlag({ id }) {
  switch (id) {
    case 'india':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="5.33" fill="#ff9933" />
          <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="2.1" fill="none" stroke="#0d47b8" strokeWidth="0.7" />
          <circle cx="12" cy="8" r="0.5" fill="#0d47b8" />
        </svg>
      )
    case 'bangladesh':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#006a4e" />
          <circle cx="10.5" cy="8" r="4.5" fill="#f42a41" />
        </svg>
      )
    case 'nepal':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#eef4fb" />
          <path d="M7,1.5 L17,7.2 L11.6,7.2 L17.6,14.5 L7,14.5 Z" fill="#dc143c" stroke="#003893" strokeWidth="1" />
          <circle cx="10.2" cy="11.4" r="1.4" fill="#fff" />
        </svg>
      )
    case 'algeria':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="12" height="16" fill="#006233" />
          <rect x="12" width="12" height="16" fill="#ffffff" />
          <circle cx="12" cy="8" r="3.8" fill="#d21034" />
          <circle cx="13.2" cy="8" r="3" fill="#ffffff" />
          <circle cx="13.4" cy="8" r="1.1" fill="#d21034" />
        </svg>
      )
    case 'uganda':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="2.67" fill="#111111" />
          <rect y="2.67" width="24" height="2.67" fill="#fcdc04" />
          <rect y="5.34" width="24" height="2.67" fill="#d90000" />
          <rect y="8.01" width="24" height="2.67" fill="#111111" />
          <rect y="10.68" width="24" height="2.67" fill="#fcdc04" />
          <rect y="13.35" width="24" height="2.65" fill="#d90000" />
          <circle cx="12" cy="8" r="2.6" fill="#ffffff" />
          <circle cx="12" cy="8" r="1.1" fill="#111111" />
        </svg>
      )
    case 'kenya':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="5" fill="#111111" />
          <rect y="5" width="24" height="6" fill="#ffffff" />
          <rect y="5.7" width="24" height="4.6" fill="#bb0000" />
          <rect y="11" width="24" height="5" fill="#006600" />
          <ellipse cx="12" cy="8" rx="1.9" ry="3.6" fill="#bb0000" stroke="#ffffff" strokeWidth="0.7" />
        </svg>
      )
    case 'austria':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="5.33" fill="#ed2939" />
          <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
          <rect y="10.67" width="24" height="5.33" fill="#ed2939" />
        </svg>
      )
    case 'dubai':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="5.33" fill="#00732f" />
          <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
          <rect y="10.67" width="24" height="5.33" fill="#111111" />
          <rect width="6.2" height="16" fill="#ff0000" />
        </svg>
      )
    case 'south-africa':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="8" fill="#e03c31" />
          <rect y="8" width="24" height="8" fill="#001489" />
          <path d="M0,0 L10,8 L0,16" fill="#ffb81c" />
          <path d="M0,2.2 L10.5,8 L24,8 L24,9.8 L10.5,9.8 L0,13.8" fill="#007749" />
          <path d="M0,3.2 L7.2,8 L0,12.8 Z" fill="#111111" />
        </svg>
      )
    case 'sri-lanka':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#ffbe29" />
          <rect x="1.5" y="1.5" width="3.5" height="13" fill="#00534e" />
          <rect x="5" y="1.5" width="3.5" height="13" fill="#eb7400" />
          <rect x="9.8" y="1.5" width="12.7" height="13" fill="#8d153a" />
          <circle cx="16.2" cy="8" r="2.6" fill="#ffbe29" />
        </svg>
      )
    default:
      return null
  }
}

function arcPath(from, to) {
  const mx = (from.x + to.x) / 2
  const dist = Math.hypot(to.x - from.x, to.y - from.y)
  const lift = Math.min(18, Math.max(5, dist * 0.48))
  const my = Math.min(from.y, to.y) - lift
  return `M${from.x},${from.y} Q${mx.toFixed(2)},${my.toFixed(2)} ${to.x},${to.y}`
}

export default function GlobalPresence() {
  const [activeId, setActiveId] = useState('india')
  const activeCountry = COUNTRIES.find((c) => c.id === activeId) || COUNTRIES[0]

  return (
    <section
      className="section global-section"
      id="global-presence"
      aria-labelledby="global-title"
      data-motion-region
    >
      <div className="container">
        <div className="global-heading" data-reveal>
          <div>
            <span className="eyebrow eyebrow-highlight"><span /> GLOBAL PRESENCE</span>
            <h2 id="global-title">
              Powering industries <em>across the world.</em>
            </h2>
          </div>
          <p>
            From our manufacturing base in Vadodara, Gujarat to 10+ countries spanning Asia, Africa, Europe, and the Middle East.
          </p>
        </div>

        <div className="global-layout" data-reveal>
          <div className="global-map-panel">
            <div className="global-map-wrap">
              <InteractiveDotMap
                className="global-map-canvas"
                focusPoint={{ x: activeCountry.x / 100, y: activeCountry.y / 100 }}
              />

              {/* Animated connection arcs radiating from Vadodara, India */}
              <svg className="global-arcs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {COUNTRIES.filter((c) => !c.hub).map((c) => {
                  const isActive = activeId === c.id || activeId === 'india'
                  return (
                    <path
                      key={c.id}
                      d={arcPath(HUB, c)}
                      className={`global-arc ${isActive ? 'is-active' : ''}`}
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}
              </svg>

              {/* Pulsing destination pins */}
              {COUNTRIES.map((c) => {
                const isActive = activeId === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`global-pin ${c.hub ? 'is-hub' : ''} ${isActive ? 'is-active' : ''}`}
                    style={{ left: `${c.x}%`, top: `${c.y}%` }}
                    onMouseEnter={() => setActiveId(c.id)}
                    onFocus={() => setActiveId(c.id)}
                    onClick={() => setActiveId(c.id)}
                    aria-label={`${c.name}${c.hub ? ' (Headquarters)' : ''}`}
                  >
                    <span className="pin-pulse" aria-hidden="true" />
                    <span className="pin-core" aria-hidden="true" />
                    {isActive && (
                      <span className="pin-tooltip">
                        <span className="pin-flag"><CountryFlag id={c.id} /></span>
                        <strong>{c.name}</strong>
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="global-map-status">
              <span className="pin-flag"><CountryFlag id={activeCountry.id} /></span>
              <strong>{activeCountry.name}</strong>
              <span>{activeCountry.note}</span>
            </div>
          </div>

          <div className="global-countries">
            <div className="global-countries-head">
              <strong>Countries We Serve</strong>
              <span>10 Nations</span>
            </div>
            <div className="country-list" role="list">
              {COUNTRIES.map((c, idx) => {
                const isActive = activeId === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="listitem"
                    className={`country-pill ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveId(c.id)}
                    onFocus={() => setActiveId(c.id)}
                    onClick={() => setActiveId(c.id)}
                  >
                    <span className="country-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="country-flag"><CountryFlag id={c.id} /></span>
                    <span className="country-name">{c.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
