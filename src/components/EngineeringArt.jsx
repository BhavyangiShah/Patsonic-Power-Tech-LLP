import { useId, useState } from 'react'
import logo from '../assets/patsonic-logo.png'

export function Icon({ name = 'arrow', className = '', ...props }) {
  const paths = {
    arrow: 'M5 12h14M13 6l6 6-6 6', diagonal: 'M6 18 18 6M6 6h12v12', chevron: 'm6 9 6 6 6-6',
    bolt: 'm13 2-9 12h7l-1 8 10-13h-7l1-7Z', panel: 'M5 3h14v18H5zM8 7h3v3H8zM14 7h2M14 10h2M8 14h8M8 17h8',
    circuit: 'M8 8h8v8H8zM10 3v5M14 3v5M10 16v5M14 16v5M3 10h5M3 14h5M16 10h5M16 14h5',
    layers: 'm12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
    factory: 'M3 21V9l6 3V7l6 4V3h5l1 18H3ZM7 16h1M12 16h1M17 16h1', flask: 'M9 3h6M10 3v6l-6 10a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M7 15h10',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', check: 'm5 12 4 4L19 6',
    close: 'm6 6 12 12M6 18 18 6', menu: 'M4 7h16M4 12h16M4 17h16', pause: 'M9 5v14M15 5v14',
    play: 'm8 5 11 7-11 7V5Z', download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  }
  return <svg className={`icon ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name] || paths.arrow} /></svg>
}

// Crop transparent margins without stretching the supplied artwork.
export function ArtworkBrand({ symbol = false, ...props }) {
  return <svg viewBox={symbol ? '265 332 459 568' : '265 332 2066 573'} overflow="hidden" aria-hidden="true" {...props}>
    <image href={logo} width="2622" height="1206" />
  </svg>
}

export function PanelArt({ compact = false }) {
  const id = useId().replaceAll(':', '')
  const [sequence, setSequence] = useState(0)
  function repeatSequence(event) {
    // One assembly cycle followed by two more seven-second current cycles.
    if (event.animationName === 'current-pass' && event.target.classList.contains('panel-current-in') && event.elapsedTime >= 21) setSequence((count) => count + 1)
  }
  return <svg key={sequence} onAnimationIteration={repeatSequence} className={`panel-art ${compact ? 'compact' : ''}`} viewBox="0 0 640 590" role="img" aria-label="Electrical current arrives, a Patsonic switchboard assembles, then power flows out">
    <defs>
      <linearGradient id={`${id}-front`} x1="0" x2="1" y2="1"><stop className="panel-light" /><stop offset="1" className="panel-mid" /></linearGradient>
      <linearGradient id={`${id}-side`} x1="0" x2="1"><stop className="panel-dark" /><stop offset="1" className="panel-mid" /></linearGradient>
      <radialGradient id={`${id}-halo`}><stop className="halo-center" /><stop offset="1" className="halo-edge" /></radialGradient>
    </defs>
    <ellipse cx="320" cy="480" rx="265" ry="78" fill={`url(#${id}-halo)`} />
    <g className="floor-lines" fill="none" stroke="currentColor"><path d="m22 460 291 104 302-104M50 438l263 94 271-94M85 418l228 81 235-81M313 499v65M177 453v63M449 451v65" /><ellipse cx="315" cy="475" rx="257" ry="82" strokeDasharray="4 8" /></g>
    <g className="panel-current-tracks" fill="none"><path d="M18 505h45l35-43h28l33-32" /><path d="M443 514h44l36-54h50l45-40" /></g>
    <g className="panel-current-pulses" fill="none"><path className="panel-current-in" pathLength="1" d="M18 505h45l35-43h28l33-32" /><path className="panel-current-out" pathLength="1" d="M443 514h44l36-54h50l45-40" /></g>
    <g className="cabinet">
      <g className="panel-part" style={{ '--part-delay': '0s' }}>
        <path d="m159 125 82-45 281 72-79 51Z" fill={`url(#${id}-front)`} className="panel-edge" />
        <path d="m443 203 79-51v309l-79 53Z" fill={`url(#${id}-side)`} className="panel-edge" />
        <path d="m159 125 284 78v311l-284-84Z" fill={`url(#${id}-front)`} className="panel-edge" />
        <path d="m174 145 252 69v275l-252-74Z" className="panel-inset" />
        <path d="m159 430 284 84 79-53v15l-79 53-284-84Z" className="panel-base" />
        <path d="m466 226 31-20v189l-31 21ZM471 233l21-13m-21 25 21-13m-21 25 21-13m-21 25 21-13m-21 25 21-13" className="panel-side-vents" />
      </g>
      {[0, 1, 2].map((n) => <g key={n} transform={`translate(${n * 83} ${n * 23})`}>
        <g className="panel-part" style={{ '--part-delay': `${0.4 + n * 0.35}s` }}>
          <path d="m180 152 77 21v263l-77-22Z" className="panel-door" /><path d="m187 161 63 17v18l-63-18Z" className="panel-vent" />
          <path d="m193 165 51 14m-51-10 51 14m-51-10 51 14" className="panel-vent-line" /><path d="m215 324 5 1v25l-5-1Z" className="panel-handle" />
          <path d="m191 374 54 15m-54-9 54 15m-54-9 54 15m-54-9 54 15" className="panel-vent-line" /><circle cx="185" cy="160" r="1.5" className="panel-screw" /><circle cx="250" cy="430" r="1.5" className="panel-screw" />
        </g>
        <g className="panel-part" style={{ '--part-delay': `${1.2 + n * 0.35}s` }}>
          <path d="m191 205 54 15v43l-54-15Z" className="panel-display-frame" /><path d="m197 212 42 12v26l-42-12Z" className="panel-display" />
          <path d="m201 228 6-5 6 6 7-3 9 8 7-1" className="panel-wave" /><path d="m193 277 9 3v8l-9-3Zm17 5 9 3v8l-9-3Zm17 5 9 3v8l-9-3Z" className="panel-indicators" />
        </g>
      </g>)}
      <g className="panel-part" style={{ '--part-delay': '2.1s' }}><g className="panel-roof-brand" transform="matrix(1 .275 -1.15 .63 271 96)"><rect className="brand-plate" width="200" height="55" rx="2" /><ArtworkBrand x="10" y="3" width="180" height="49" /></g></g>
    </g>
    {!compact && <g className="art-callouts"><path d="M253 132V72h-98M452 342h92v-49M199 397H83v-47" /><circle cx="253" cy="132" r="4" /><circle cx="452" cy="342" r="4" /><circle cx="199" cy="397" r="4" /></g>}
  </svg>
}

export function ControlArt() {
  return <div className="control-art" role="img" aria-label="Concept illustration of an industrial automation interface">
    <div className="control-screen">
      <div className="screen-top"><span /><i /><i /><i /><ArtworkBrand className="screen-brand" /></div>
      <div className="screen-layout">
        <div className="screen-sidebar">{[0, 1, 2, 3].map((index) => <i key={index}><span style={{ '--slot': index }} /></i>)}</div>
        <div className="screen-main">
          <div className="screen-blocks"><span /><span /><span /></div>
          <svg className="screen-chart" viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true"><path className="chart-grid" d="M0 25h300M0 65h300M0 105h300M50 0v130M150 0v130M250 0v130" /><path className="chart-line" pathLength="1" d="M0 95h24l12-25 16 34 22-67 18 42h30l20-29 17 42 24-67 21 43h30l17-28 15 34h34" /></svg>
          <div className="screen-lower">{[0, 1, 2, 3, 4].map((index) => <span key={index} style={{ '--slot': index }} />)}</div>
        </div>
      </div>
    </div>
    <div className="control-neck" /><div className="control-foot" />
  </div>
}

export function NetworkArt() {
  const id = useId().replaceAll(':', '')
  return <div className="network-scene"><svg className="network-art" viewBox="55 45 450 390" role="img" aria-label="Patsonic turnkey engineering concept: designing, planning, building and integration, with a charging energy symbol">
    <defs><clipPath id={`${id}-energy`}><path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" /></clipPath></defs>
    <g className="network-rings" fill="none"><circle cx="280" cy="240" r="180" /><circle cx="280" cy="240" r="145" strokeDasharray="3 12" /></g>
    <g className="network-paths" fill="none"><path d="M280 240V90H115v100M280 240h165v100H280v-35M280 240H115v100h100M280 240V90h165v100" /></g>
    {[[75, 150], [405, 150], [75, 300], [405, 300]].map(([x, y], index) => <g key={x + y} transform={`translate(${x} ${y})`}>
      <rect className="network-node" width="80" height="80" rx="8" style={{ '--phase': index }} />
      {index === 3 ? <svg x="20" y="20" width="40" height="40" viewBox="0 0 24 24"><path className="energy-outline" d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" /><g clipPath={`url(#${id}-energy)`}><rect className="energy-charge" width="24" height="24" /></g></svg> : <svg x="20" y="20" width="40" height="40" viewBox="0 0 24 24"><Icon name={['layers', 'grid', 'factory'][index]} /></svg>}
    </g>)}
    <rect className="network-hub" x="225" y="185" width="110" height="110" rx="18" /><ArtworkBrand symbol x="247" y="198" width="66" height="84" />
    <g className="network-dots"><circle cx="280" cy="90" r="5" /><circle cx="115" cy="240" r="5" /><circle cx="445" cy="240" r="5" /><circle cx="280" cy="340" r="5" /></g>
  </svg></div>
}

export function ComponentsArt() {
  return <div className="components-scene"><svg className="components-art" viewBox="50 70 495 380" role="img" aria-label="Industrial drive, coiled wiring and proximity sensor arriving in a component stack">
    <ellipse className="component-shadow" cx="280" cy="396" rx="220" ry="36" /><path className="component-platform" d="m70 360 238-52 190 57-238 65Z" />
    <g className="component-piece" style={{ '--slot': 0 }}><g transform="translate(116 102)"><path className="component-side" d="m120 0 25 16v217l-25-16Z" /><rect className="component-body" width="120" height="217" rx="8" /><rect className="component-display" x="14" y="20" width="92" height="49" rx="4" /><path className="component-signal" d="M24 49h17l8-13 9 19 10-12h25" />
      {[0, 1, 2, 3, 4, 5].map((index) => <path className="component-detail" key={index} d={`M18 ${100 + index * 13}h84`} />)}<circle className="component-light" cx="25" cy="82" r="4" /><ArtworkBrand symbol x="80" y="175" width="24" height="30" /><path className="component-terminals" d="M23 212v22m19-22v22m19-22v22m19-22v22m19-22v22" />
    </g></g>
    <g className="component-piece" style={{ '--slot': 1 }}><g className="component-wire" fill="none">{[0, 1, 2, 3].map((index) => <ellipse key={index} cx="338" cy={333 - index * 12} rx="84" ry="36" />)}<path d="M257 299c-31-68 29-95 61-61M418 333c33 8 49-9 42-38" /></g><path className="component-terminals" d="m314 234 12 13m130 50-7-19" /></g>
    <g className="component-piece" style={{ '--slot': 2 }}><g transform="translate(323 166) rotate(-17)"><path className="sensor-cable" d="M103 24c84-5 92 84 52 120" /><rect className="component-body" y="0" width="102" height="48" rx="10" /><ellipse className="component-side" cx="8" cy="24" rx="13" ry="24" /><ellipse className="sensor-face" cx="6" cy="24" rx="8" ry="17" /><path className="component-detail" d="M25 5v38m10-38v38m10-38v38m10-38v38" /><circle className="component-light" cx="81" cy="13" r="5" /></g></g>
  </svg></div>
}

export function SolutionArtwork({ index }) {
  if (index === 0) return <PanelArt compact />
  if (index === 1) return <ControlArt />
  if (index === 2) return <NetworkArt />
  return <ComponentsArt />
}
