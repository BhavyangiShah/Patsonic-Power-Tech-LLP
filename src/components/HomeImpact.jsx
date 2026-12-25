import { useEffect, useRef, useState } from 'react'
import { Icon } from './EngineeringArt'
import './HomeImpact.css'

const STATS = [
  { value: 2000, suffix: '+', label: 'Projects', icon: 'check' },
  { value: 50, suffix: '+', label: 'Customers', icon: 'factory' },
  { value: 10, suffix: '+', label: 'Countries', icon: 'grid' },
  { value: 20, suffix: '+', label: 'Team Members', icon: 'layers' },
]

// 8 connected industrial switchboard bays drawn in subtle 3/4 perspective
const BAYS = [
  { x: 138, y0: 56, w: 122, y1: 68, b0: 274, b1: 266, type: 'incomer' },
  { x: 260, y0: 68, w: 120, y1: 80, b0: 266, b1: 258, type: 'feeder' },
  { x: 380, y0: 80, w: 118, y1: 91, b0: 258, b1: 251, type: 'breaker' },
  { x: 498, y0: 91, w: 126, y1: 102, b0: 251, b1: 244, type: 'mcc' },
  { x: 624, y0: 102, w: 130, y1: 112, b0: 244, b1: 237, type: 'plc' },
  { x: 754, y0: 112, w: 128, y1: 121, b0: 237, b1: 231, type: 'breaker' },
  { x: 882, y0: 121, w: 130, y1: 130, b0: 231, b1: 225, type: 'apfc' },
  { x: 1012, y0: 130, w: 138, y1: 139, b0: 225, b1: 219, type: 'outgoing' },
]

function lerp(a, b, t) {
  return a + (b - a) * t
}

function SwitchboardLineupArt() {
  return (
    <svg
      className="impact-svg-lineup"
      viewBox="0 0 1280 310"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {/* Perspective floor grid lines */}
      <g className="sb-grid">
        <path pathLength="1" d="M0 296 L1280 232 M0 270 L1280 218 M0 246 L1280 206 M40 310 L138 274 M220 310 L320 262 M420 310 L515 250 M640 310 L710 240 M840 310 L895 230 M1030 310 L1065 222 M1210 310 L1235 216" />
        {/* Faint ceiling guide lines on right */}
        <path pathLength="1" d="M900 116 L1280 62 M950 126 L1280 82 M1030 132 L1280 100" />
      </g>

      {/* Left cabinet side wall + louvers */}
      <g className="sb-frame sb-side-wall">
        <polygon points="62,76 138,56 138,274 62,256" />
        <polygon points="62,256 138,274 138,284 62,265" className="sb-base" />
        {[0, 1, 2, 3, 4].map((n) => (
          <path key={`lv-t-${n}`} d={`M76 ${108 + n * 7} L100 ${102 + n * 7} M108 ${100 + n * 7} L126 ${96 + n * 7}`} className="sb-thin" />
        ))}
        {[0, 1, 2, 3, 4].map((n) => (
          <path key={`lv-m-${n}`} d={`M76 ${164 + n * 7} L100 ${161 + n * 7} M108 ${160 + n * 7} L126 ${157 + n * 7}`} className="sb-thin" />
        ))}
        {[0, 1, 2, 3].map((n) => (
          <path key={`lv-b-${n}`} d={`M76 ${220 + n * 6} L100 ${221 + n * 6} M108 ${222 + n * 6} L126 ${223 + n * 6}`} className="sb-thin" />
        ))}
      </g>

      {/* Top roof depth strip & lifting eyebolts */}
      <g className="sb-frame sb-roof-group">
        <polygon points="62,76 138,56 1150,139 1096,149" className="sb-roof" />
        {[156, 380, 624, 882, 1110].map((ex, i) => {
          const ey = 56 + ((ex - 138) / (1150 - 138)) * (139 - 56)
          return (
            <path
              key={i}
              d={`M${ex - 9} ${ey} Q${ex} ${ey - 18} ${ex + 9} ${ey}`}
              className="sb-draw sb-bolt-hook"
              style={{ '--hook-delay': `${1.15 + i * 0.14}s` }}
            />
          )
        })}
      </g>

      {/* 8 Modular Switchboard Bays */}
      {BAYS.map((bay, idx) => {
        const x0 = bay.x
        const x1 = bay.x + bay.w
        const topMid = (bay.y0 + bay.y1) / 2
        const h0 = bay.b0 - bay.y0
        const h1 = bay.b1 - bay.y1
        const r1y0 = bay.y0 + h0 * 0.24
        const r1y1 = bay.y1 + h1 * 0.24
        const r2y0 = bay.y0 + h0 * 0.72
        const r2y1 = bay.y1 + h1 * 0.72
        const mx = lerp(x0, x1, 0.5)
        const my = lerp(r1y0, r1y1, 0.5)
        const bh = lerp(h0, h1, 0.5)
        const baseY0 = bay.b0 + 9
        const baseY1 = bay.b1 + 8

        return (
          <g key={bay.x} className="sb-bay" style={{ '--bay-idx': idx }}>
            {/* Main cabinet outline & plinth */}
            <polygon points={`${x0},${bay.y0} ${x1},${bay.y1} ${x1},${bay.b1} ${x0},${bay.b0}`} className="sb-panel" />
            <polygon points={`${x0},${bay.b0} ${x1},${bay.b1} ${x1},${baseY1} ${x0},${baseY0}`} className="sb-base" />
            {/* Horizontal compartment dividers */}
            <line x1={x0} y1={r1y0} x2={x1} y2={r1y1} className="sb-thin" />
            <line x1={x0} y1={r2y0} x2={x1} y2={r2y1} className="sb-thin" />

            {/* Top indicator lamps */}
            {[0.24, 0.36, 0.48, 0.64, 0.76].map((t, li) => (
              <circle
                key={li}
                cx={lerp(x0, x1, t)}
                cy={lerp(bay.y0, bay.y1, t) + bh * 0.11}
                r={li % 2 === 0 ? 3.2 : 2.5}
                className={`sb-led ${li === 0 || li === 3 ? 'sb-led-live' : ''}`}
                style={{ '--led-delay': `${(idx * 0.35 + li * 0.4).toFixed(2)}s` }}
              />
            ))}

            {/* Corner mounting bolts */}
            <circle cx={x0 + 6} cy={bay.y0 + 7} r="1.4" className="sb-bolt" />
            <circle cx={x1 - 6} cy={bay.y1 + 7} r="1.4" className="sb-bolt" />
            <circle cx={x0 + 6} cy={bay.b0 - 7} r="1.4" className="sb-bolt" />
            <circle cx={x1 - 6} cy={bay.b1 - 7} r="1.4" className="sb-bolt" />

            {/* Bay-specific engineering schematic detail */}
            {(bay.type === 'incomer' || bay.type === 'breaker' || bay.type === 'outgoing') && (
              <g className="sb-detail">
                <rect x={mx - bay.w * 0.22} y={my + bh * 0.1} width={bay.w * 0.44} height={bh * 0.28} rx="2" className="sb-meter" />
                <rect x={mx - bay.w * 0.14} y={my + bh * 0.14} width={bay.w * 0.28} height={bh * 0.16} rx="1" className="sb-screen" />
                <path
                  d={`M${mx - bay.w * 0.12} ${my + bh * 0.22} L${mx - bay.w * 0.04} ${my + bh * 0.19} L${mx + bay.w * 0.02} ${my + bh * 0.25} L${mx + bay.w * 0.11} ${my + bh * 0.18}`}
                  className="sb-wave"
                />
                {/* Safety triangle */}
                <polygon
                  points={`${x0 + 12},${my + bh * 0.42} ${x0 + 19},${my + bh * 0.3} ${x0 + 26},${my + bh * 0.42}`}
                  className="sb-thin"
                />
              </g>
            )}

            {bay.type === 'feeder' && (
              <g className="sb-detail">
                <path
                  d={`M${mx - 22} ${bay.y0 + 18} L${mx} ${my + 12} L${mx + 22} ${bay.y1 + 22} M${mx} ${my + 12} L${mx} ${bay.b0 - 24}`}
                  className="sb-bus"
                />
                <rect x={mx - 12} y={my + 26} width="24" height="22" rx="2" className="sb-screen" />
                <circle cx={mx} cy={my + 58} r="5" className="sb-thin" />
              </g>
            )}

            {bay.type === 'mcc' && (
              <g className="sb-detail">
                {[0, 1, 2, 3].map((row) => {
                  const ry = lerp(bay.y0, bay.y1, 0.5) + h0 * (0.28 + row * 0.11)
                  return (
                    <g key={row}>
                      <line x1={x0 + 8} y1={ry} x2={x1 - 8} y2={ry + 3} className="sb-thin" />
                      <rect x={x0 + 16} y={ry + 4} width="18" height="10" rx="1" className="sb-screen" />
                      <circle cx={x1 - 24} cy={ry + 9} r="2.8" className="sb-led sb-led-live" style={{ '--led-delay': `${row * 0.5}s` }} />
                    </g>
                  )
                })}
              </g>
            )}

            {bay.type === 'plc' && (
              <g className="sb-detail">
                {[0, 1, 2].map((row) =>
                  [0, 1, 2, 3, 4].map((col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={x0 + 18 + col * 14}
                      y={topMid + bh * 0.28 + row * 12}
                      width="9"
                      height="7"
                      rx="1"
                      className="sb-thin"
                    />
                  )),
                )}
                <rect x={mx - 20} y={my + bh * 0.28} width="40" height="28" rx="2" className="sb-screen" />
              </g>
            )}

            {bay.type === 'apfc' && (
              <g className="sb-detail">
                {[0, 1, 2, 3].map((n) => (
                  <rect
                    key={n}
                    x={x0 + 16 + n * 24}
                    y={my + bh * 0.14}
                    width="14"
                    height={bh * 0.26}
                    rx="1"
                    className="sb-screen"
                  />
                ))}
              </g>
            )}

            {/* Lower check emblem */}
            <rect x={mx - 10} y={lerp(r2y0, r2y1, 0.5) + bh * 0.08} width="20" height="14" rx="1" className="sb-thin" />
            <path d={`M${mx - 5} ${lerp(r2y0, r2y1, 0.5) + bh * 0.15} l3 3 7 -7`} className="sb-check" />
          </g>
        )
      })}

      {/* Animated electrical busbar current path flowing across the entire lineup */}
      <path
        className="sb-bus-track"
        pathLength="1"
        d="M150 236 L380 222 L624 206 L882 192 L1132 180"
      />
      <path
        className="sb-bus-pulse"
        pathLength="1"
        d="M150 236 L380 222 L624 206 L882 192 L1132 180"
      />
    </svg>
  )
}

function AnimatedCounter({ target, suffix, active, paused }) {
  const [count, setCount] = useState(target)
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduceMotion || paused || !active) return undefined
    let raf
    const duration = 1600
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setCount(Math.round(target * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, paused, reduceMotion, target])

  const shown = reduceMotion || paused || !active ? target : count

  return (
    <span className="impact-number">
      {shown.toLocaleString('en-IN')}
      <span className="impact-suffix">{suffix}</span>
    </span>
  )
}

export default function HomeImpact({ paused }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      className={`section impact-section ${visible || paused ? 'is-built' : ''}`}
      id="impact"
      aria-labelledby="impact-title"
      ref={ref}
      data-motion-region
    >
      <div className="container impact-inner">
        <div className="impact-header" data-reveal>
          <div>
            <span className="eyebrow eyebrow-highlight"><span /> PATSONIC IMPACT</span>
            <h2 id="impact-title">
              How Patsonic makes <em>an impact.</em>
            </h2>
          </div>
          <p>
            Over a decade of disciplined switchboard manufacturing, industrial automation, and coordinated turnkey execution from Vadodara to the world.
          </p>
        </div>

        <div className="impact-diagram-stage" aria-hidden="true" data-reveal>
          <div className="impact-diagram-bar">
            <span>SCHEMATIC / 8-BAY LT SWITCHBOARD LINEUP</span>
            <span><i className="impact-live-dot" /> ENERGIZED · IS / IEC 61439-1</span>
          </div>
          <div className="impact-blueprint">
            <SwitchboardLineupArt />
          </div>
        </div>

        <div className="impact-strip" data-reveal>
          {STATS.map((stat, idx) => (
            <div
              className="impact-card"
              key={stat.label}
              style={{ '--stat-delay': `${idx * 0.12}s` }}
            >
              <span className="impact-icon" aria-hidden="true">
                <Icon name={stat.icon} />
              </span>
              <div className="impact-copy">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  active={visible}
                  paused={paused}
                />
                <span className="impact-label">{stat.label}</span>
              </div>
              <span className="impact-bar" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
