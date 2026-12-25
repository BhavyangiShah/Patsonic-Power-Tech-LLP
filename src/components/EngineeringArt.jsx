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
  const id = useId().replaceAll(':', '')
  return <div className="components-scene"><svg className="components-art" viewBox="28 42 544 404" role="img" aria-label="Industrial components: industrial cable, industrial capacitor, industrial plug socket, and industrial reactor">
    <defs>
      <linearGradient id={`${id}-can`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#c7daf0" />
        <stop offset="32%" stopColor="#ffffff" />
        <stop offset="68%" stopColor="#e6f0fa" />
        <stop offset="100%" stopColor="#9ab7d9" />
      </linearGradient>
      <linearGradient id={`${id}-coil`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#b85a24" />
        <stop offset="36%" stopColor="#f2a25b" />
        <stop offset="72%" stopColor="#d97532" />
        <stop offset="100%" stopColor="#8f3f14" />
      </linearGradient>
      <linearGradient id={`${id}-core`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#dbe8f7" />
        <stop offset="100%" stopColor="#9fb6d1" />
      </linearGradient>
      <linearGradient id={`${id}-plug`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#2673d9" />
        <stop offset="100%" stopColor="#074bb5" />
      </linearGradient>
      <linearGradient id={`${id}-sheath`} x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#35516f" />
        <stop offset="100%" stopColor="#1f344d" />
      </linearGradient>
    </defs>

    {/* Isometric base plate & soft light-theme halo */}
    <ellipse className="component-shadow" cx="300" cy="390" rx="242" ry="40" />
    <path className="component-platform" d="m46 346 254-60 254 60-254 68Z" />
    <path className="component-grid-lines" d="M108 332 300 384M172 316 364 368M236 302 428 354M176 382 392 324M240 398 456 340M112 366 328 308" />

    {/* Grounded contact shadows */}
    <ellipse className="component-unit-shadow" cx="152" cy="336" rx="76" ry="15" />
    <ellipse className="component-unit-shadow" cx="294" cy="322" rx="46" ry="11" />
    <ellipse className="component-unit-shadow" cx="446" cy="332" rx="72" ry="14" />
    <ellipse className="component-unit-shadow" cx="288" cy="380" rx="108" ry="16" />

    {/* 4. Industrial Reactor (3-Phase Detuned Harmonic Block Reactor) */}
    <g className="component-piece" style={{ '--slot': 0 }}>
      <g transform="translate(68 118)">
        {/* Mounting feet */}
        <path className="reactor-steel" d="M8 184h144l8 16H0Z" />
        <circle className="reactor-bolt" cx="16" cy="192" r="3" />
        <circle className="reactor-bolt" cx="144" cy="192" r="3" />
        {/* Top & bottom laminated iron yokes */}
        <rect x="10" y="34" width="140" height="22" rx="3" fill={`url(#${id}-core)`} className="reactor-edge" />
        <rect x="10" y="164" width="140" height="22" rx="3" fill={`url(#${id}-core)`} className="reactor-edge" />
        <path className="reactor-laminations" d="M16 40h128M16 46h128M16 51h128M16 170h128M16 176h128M16 181h128" />
        {/* 3 copper-wound vertical coils with air gaps */}
        {[14, 60, 106].map((x, idx) => (
          <g key={x}>
            {/* Inner steel core limb peeking above/below coil */}
            <rect x={x + 8} y="56" width="24" height="108" fill="#8ea7c4" />
            {/* Wound coil block */}
            <rect x={x} y="62" width="40" height="96" rx="5" fill={`url(#${id}-coil)`} stroke="#8f3f14" strokeWidth="1.4" />
            {/* Winding wire lines */}
            <path className="reactor-windings" d={`M${x + 2} 72h36M${x + 2} 84h36M${x + 2} 96h36M${x + 2} 108h36M${x + 2} 120h36M${x + 2} 132h36M${x + 2} 144h36`} />
            {/* Subtle harmonic pulse strip */}
            <rect className="reactor-flux" x={x + 6} y="68" width="28" height="84" rx="3" style={{ '--coil': idx }} />
            {/* Top copper busbar terminal */}
            <rect className="reactor-terminal" x={x + 13} y="8" width="14" height="26" rx="2" />
            <circle className="reactor-bolt" cx={x + 20} cy="16" r="2.8" />
          </g>
        ))}
        {/* Yoke clamp brackets */}
        <rect className="reactor-clamp" x="6" y="31" width="10" height="28" rx="2" />
        <rect className="reactor-clamp" x="144" y="31" width="10" height="28" rx="2" />
      </g>
    </g>

    {/* 2. Industrial Capacitor (3-Phase Cylindrical Heavy-Duty Power Capacitor) */}
    <g className="component-piece" style={{ '--slot': 1 }}>
      <g transform="translate(254 96)">
        {/* Terminal bushings on top */}
        <rect className="cap-bushing" x="18" y="4" width="11" height="22" rx="3" />
        <rect className="cap-bushing" x="34" y="0" width="11" height="26" rx="3" />
        <rect className="cap-bushing" x="50" y="4" width="11" height="22" rx="3" />
        <circle className="reactor-bolt" cx="23.5" cy="8" r="2.6" />
        <circle className="reactor-bolt" cx="39.5" cy="4" r="2.6" />
        <circle className="reactor-bolt" cx="55.5" cy="8" r="2.6" />
        {/* Bottom mounting stud */}
        <rect className="reactor-steel" x="34" y="206" width="12" height="18" rx="2" />
        <rect className="reactor-clamp" x="28" y="203" width="24" height="5" rx="2" />
        {/* Cylindrical body */}
        <rect x="0" y="28" width="80" height="176" rx="12" fill={`url(#${id}-can)`} className="cap-outline" />
        <ellipse cx="40" cy="28" rx="40" ry="12" fill="#f6faff" className="cap-outline" />
        <ellipse cx="40" cy="194" rx="40" ry="10" fill="none" stroke="#9ab7d9" strokeWidth="1.2" opacity=".55" />
        {/* Blue label header & animated kVAR charge indicator */}
        <rect x="2" y="64" width="76" height="22" fill="#074bb5" opacity=".92" />
        <text className="cap-label-text" x="40" y="79">kVAR</text>
        <rect className="cap-meter-bg" x="20" y="100" width="40" height="44" rx="4" />
        <rect className="cap-meter-fill" x="25" y="105" width="30" height="34" rx="2.5" />
        <path className="cap-scale" d="M25 114h30M25 123h30M25 132h30" />
        {/* Patsonic emblem */}
        <ArtworkBrand symbol x="28" y="156" width="24" height="30" />
      </g>
    </g>

    {/* 3. Industrial Plug Socket (IEC 60309 / CEE Blue Industrial Socket + Angled Plug) */}
    <g className="component-piece" style={{ '--slot': 2 }}>
      <g transform="translate(364 148)">
        {/* Wall / panel mounting flange socket base */}
        <rect className="socket-plate" x="0" y="34" width="78" height="84" rx="10" />
        <circle className="reactor-bolt" cx="11" cy="45" r="2.6" />
        <circle className="reactor-bolt" cx="67" cy="45" r="2.6" />
        <circle className="reactor-bolt" cx="11" cy="107" r="2.6" />
        <circle className="reactor-bolt" cx="67" cy="107" r="2.6" />
        {/* Socket body cylinder */}
        <circle className="socket-ring" cx="39" cy="76" r="28" />
        <circle className="socket-inner" cx="39" cy="76" r="21" />
        {/* 5-pin IEC 60309 receptacles (3P + N + PE) */}
        <circle className="socket-hole" cx="39" cy="63" r="3.2" />
        <circle className="socket-hole" cx="27" cy="73" r="3.2" />
        <circle className="socket-hole" cx="51" cy="73" r="3.2" />
        <circle className="socket-hole" cx="31" cy="87" r="3.2" />
        <circle className="socket-hole" cx="47" cy="87" r="3.8" />
        {/* Raised royal-blue hinged protective flap */}
        <path className="socket-flap" d="M13 54c4-22 48-22 52 0l-4 10H17Z" />
        <rect className="socket-hinge" x="28" y="29" width="22" height="8" rx="3" />

        {/* Live mating pulse arcs */}
        <path className="plug-arc" d="M78 66c6 4 6 16 0 20" />
        <path className="plug-arc plug-arc-2" d="M84 61c9 7 9 23 0 30" />

        {/* Matching Industrial Plug entering from right */}
        <g transform="translate(96 42)">
          {/* Curved flex cable tail */}
          <path className="plug-flex" d="M64 34c26 0 30 34 18 70" />
          {/* Metal contact pins */}
          <path className="plug-pins-metal" d="M0 24h-12M0 34h-14M0 44h-12" />
          {/* White collar & ribbed blue body */}
          <rect x="0" y="10" width="22" height="48" rx="6" fill="#ffffff" stroke="#074bb5" strokeWidth="2" />
          <rect x="20" y="14" width="44" height="40" rx="8" fill={`url(#${id}-plug)`} />
          <path className="plug-ribs" d="M31 19v30M40 19v30M49 19v30" />
          {/* Cable gland nut */}
          <rect x="62" y="21" width="12" height="26" rx="4" fill="#d9e7f7" stroke="#074bb5" strokeWidth="1.6" />
          <circle className="component-light plug-led" cx="11" cy="22" r="3" />
        </g>
      </g>
    </g>

    {/* 1. Industrial Cable (Coiled Multicore Armored Cable + Stripped Copper Cores) */}
    <g className="component-piece" style={{ '--slot': 3 }}>
      <g transform="translate(166 286)">
        {/* Neatly coiled armored outer cable loops */}
        <g fill="none">
          {[0, 1, 2].map((ring) => (
            <ellipse
              key={ring}
              cx="148"
              cy={96 - ring * 10}
              rx="102"
              ry="29"
              stroke={ring === 2 ? '#04b7a5' : `url(#${id}-sheath)`}
              strokeWidth="10"
            />
          ))}
          {/* Subtle live energy sheen along top loop */}
          <ellipse className="cable-energy-flow" cx="148" cy="76" rx="102" ry="29" />
        </g>

        {/* Stripped cutaway lead pointing left-front showing 4 color-coded copper cores */}
        <g transform="translate(6 56)">
          {/* Outer dark sheath */}
          <path d="M52 24C22 24 0 18 -14 8" fill="none" stroke={`url(#${id}-sheath)`} strokeWidth="20" strokeLinecap="round" />
          {/* Metallic armor braid section */}
          <path d="M3 16 -12 8" fill="none" stroke="#9ab7d9" strokeWidth="16" strokeLinecap="round" strokeDasharray="3 4" />
          {/* Inner 4 colored insulated cores fanning out */}
          <path d="M-12 8c-14-10-26-12-36-8" fill="none" stroke="#074bb5" strokeWidth="6" strokeLinecap="round" />
          <path d="M-12 8c-16-2-28 0-39 7" fill="none" stroke="#04b7a5" strokeWidth="6" strokeLinecap="round" />
          <path d="M-12 8c-14 6-24 14-32 22" fill="none" stroke="#f08a24" strokeWidth="6" strokeLinecap="round" />
          <path d="M-12 8c-4 11-10 21-14 29" fill="none" stroke="#d93b3b" strokeWidth="6" strokeLinecap="round" />
          {/* Bright bare copper conductor tips */}
          <circle className="copper-tip" cx="-49" cy="0" r="3.4" />
          <circle className="copper-tip" cx="-52" cy="15" r="3.4" />
          <circle className="copper-tip" cx="-45" cy="31" r="3.4" />
          <circle className="copper-tip" cx="-27" cy="38" r="3.4" />
        </g>

        {/* Right tail end cap */}
        <path d="M248 88c16 0 28-8 32-22" fill="none" stroke={`url(#${id}-sheath)`} strokeWidth="10" strokeLinecap="round" />
        <circle className="copper-tip" cx="280" cy="65" r="4.5" />
      </g>
    </g>
  </svg></div>
}

export function SolutionArtwork({ index }) {
  if (index === 0) return <PanelArt compact />
  if (index === 1) return <ControlArt />
  if (index === 2) return <NetworkArt />
  return <ComponentsArt />
}
