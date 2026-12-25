import lionClosed from '../assets/make-in-india-lion-closed.png'
import lionMid from '../assets/make-in-india-lion-mid.png'
import lionOpen from '../assets/make-in-india-lion.png'
import './MakeInIndiaBadge.css'

const CHAKRA_SPOKES = Array.from({ length: 24 }, (_, i) => i * 15)
const WORDS = [
  { text: 'MAKE', tone: 'mii-saffron', offset: 0 },
  { text: 'IN', tone: 'mii-navy', offset: 4 },
  { text: 'INDIA', tone: 'mii-green', offset: 6 },
]

export default function MakeInIndiaBadge() {
  return (
    <div
      className="mii-badge"
      role="img"
      aria-label="Make in India — Animated roaring lion in Indian tricolor flag colors with spinning Ashoka Chakra"
    >
      <div className="mii-stage">
        {/* Soft ground shadow pulsing under the lion's stride */}
        <span className="mii-ground" aria-hidden="true" />

        {/* Animated roaring lion actor (surge, head lift & peak bass tremor) */}
        <div className="mii-lion-actor">
          {/* 3 pixel-locked traditional 2D frames: closed → half-open snarl → full roar */}
          <img
            src={lionClosed}
            alt=""
            className="mii-lion-img mii-frame mii-frame-closed"
            width="720"
            height="383"
            decoding="async"
          />
          <img
            src={lionMid}
            alt=""
            className="mii-lion-img mii-frame mii-frame-mid"
            width="720"
            height="383"
            decoding="async"
          />
          <img
            src={lionOpen}
            alt=""
            className="mii-lion-img mii-frame mii-frame-open"
            width="720"
            height="383"
            decoding="async"
          />

          {/* Metallic sheen masked strictly to the lion silhouette */}
          <span
            className="mii-sheen-layer"
            aria-hidden="true"
            style={{
              WebkitMaskImage: `url(${lionOpen})`,
              maskImage: `url(${lionOpen})`,
            }}
          />

          {/* Authentic rotating 24-spoke Ashoka Chakra centered in the white torso cutout */}
          <span className="mii-chakra-slot" aria-hidden="true">
            <svg className="mii-chakra" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44.5" fill="none" stroke="#0d47b8" strokeWidth="7" />
              <circle cx="50" cy="50" r="39" fill="none" stroke="#0d47b8" strokeWidth="1.8" opacity="0.7" />
              <circle cx="50" cy="50" r="8.5" fill="#0d47b8" />
              {CHAKRA_SPOKES.map((deg) => (
                <g key={deg} transform={`rotate(${deg} 50 50)`}>
                  <path d="M50 42 L47.7 26 L50 8.5 L52.3 26 Z" fill="#0d47b8" />
                  <circle cx="50" cy="39.5" r="1.9" fill="#0d47b8" transform="rotate(7.5 50 50)" />
                </g>
              ))}
            </svg>
          </span>
        </div>

        {/* Directional acoustic roar shockwave cone blasting from the open fangs */}
        <svg
          className="mii-roar-waves"
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <path className="mii-arc mii-arc-glow" d="M8,36 Q32,60 8,84" />
          <path className="mii-arc mii-arc-1" d="M10,30 Q38,60 10,90" />
          <path className="mii-arc mii-arc-2" d="M26,20 Q64,60 26,100" />
          <path className="mii-arc mii-arc-3" d="M44,10 Q90,60 44,110" />
        </svg>
      </div>

      {/* Roar-synced staggered letter pop-out MAKE IN INDIA wordmark */}
      <div className="mii-wordmark" aria-hidden="true">
        {WORDS.map(({ text, tone, offset }) => (
          <span className={`mii-word ${tone}`} key={text}>
            {text.split('').map((char, idx) => (
              <span
                className="mii-letter"
                key={`${text}-${idx}`}
                style={{ '--i': offset + idx }}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </div>
      <span className="mii-tri-rule" aria-hidden="true" />
    </div>
  )
}
