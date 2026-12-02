import { ArtworkBrand } from './EngineeringArt'

const descriptions = {
  blueprint: 'An electrical cabinet blueprint drawing itself with dimension lines',
  service: 'A testing instrument with an animated dial and diagnostic signal',
  industry: 'A connected industrial production line with moving energy',
  people: 'An engineering team connected around the Patsonic monogram',
  careers: 'An ascending engineering pathway with connected milestones',
  contact: 'A message travelling through a connected signal network',
}

export default function PageArt({ variant = 'blueprint' }) {
  if (!descriptions[variant]) throw new Error(`Unknown engineering visual: ${variant}`)
  return <svg className={`page-canvas canvas-${variant}`} viewBox="0 0 600 440" role="img" aria-label={descriptions[variant]}>
    <g className="canvas-grid"><path d="M40 100h520M40 180h520M40 260h520M40 340h520M100 40v360M200 40v360M300 40v360M400 40v360M500 40v360" /></g>
    <circle className="canvas-halo" cx="300" cy="220" r="174" />
    {variant === 'blueprint' && <>
      <g className="blueprint-lines"><path pathLength="1" d="M160 80h280v280H160ZM180 100h110v240H180ZM310 100h110v240H310ZM204 128h62v50h-62ZM334 128h62v50h-62ZM260 225v45M328 225v45M200 300h70m-70 10h70m65-10h65m-65 10h65M130 80v280m-10-280h20m-20 280h20M160 390h280m-280-10v20m280-20v20" /><path pathLength="1" d="m215 155 12-10 14 15 16-9m87 4 12-10 14 15 16-9" /></g>
      <path className="canvas-scan" d="M145 105h310" />
      <g className="canvas-points"><circle cx="130" cy="220" r="5" /><circle cx="300" cy="390" r="5" /><circle cx="440" cy="80" r="5" /></g>
    </>}
    {variant === 'service' && <>
      <rect className="canvas-body" x="125" y="115" width="350" height="220" rx="18" />
      <circle className="canvas-dial" cx="230" cy="215" r="68" /><path className="dial-ticks" d="M180 215h12m38-50v12m50 38h-12m-38 50v-12" />
      <g className="canvas-needle"><path d="m230 215 36-36" /><circle cx="230" cy="215" r="6" /></g>
      <path className="canvas-signal" d="M330 205h15l14-30 20 60 17-44 15 14h35" />
      {[0, 1, 2, 3].map((n) => <rect className="canvas-meter" key={n} x={330 + n * 28} y={270 - n * 12} width="16" height={20 + n * 12} style={{ '--slot': n }} />)}
      <path className="canvas-cable" d="M180 335v32c0 35 70 35 70 0v-12m150-20v35h100" />
    </>}
    {variant === 'industry' && <>
      <path className="canvas-body" d="M95 300V160l90 45v-65l90 45V95h70v205ZM345 300V200h155v100Z" />
      <path className="blueprint-lines" pathLength="1" d="M120 240h35v35h-35Zm65 0h35v35h-35Zm65 0h35v35h-35ZM372 230h28m20 0h28m20 0h15" />
      <rect className="canvas-conveyor" x="75" y="325" width="450" height="38" rx="19" />
      {[0, 1, 2, 3, 4, 5].map((n) => <circle className="canvas-roller" key={n} cx={110 + n * 75} cy="344" r="10" />)}
      <path className="canvas-flow" d="M65 389h470" pathLength="1" />
      <path className="canvas-signal" d="M295 72V50h95v110h140" />
    </>}
    {variant === 'people' && <>
      <g className="canvas-connections">{[[140, 110], [460, 110], [100, 290], [500, 290], [300, 65], [300, 375]].map(([x, y]) => <path key={`${x}-${y}`} d={`M300 220 ${x} ${y}`} />)}</g>
      {[[140, 110], [460, 110], [100, 290], [500, 290], [300, 65], [300, 375]].map(([x, y], n) => <g className="canvas-person" key={`${x}-${y}`} style={{ '--slot': n }}><circle cx={x} cy={y} r="32" /><circle cx={x} cy={y - 7} r="8" /><path d={`M${x - 14} ${y + 16}q0-20 14-20t14 20`} /></g>)}
      <rect className="canvas-brand-plate" x="250" y="170" width="100" height="100" rx="20" /><ArtworkBrand symbol x="271" y="181" width="58" height="78" />
    </>}
    {variant === 'careers' && <>
      <path className="canvas-body" d="M100 350v-65h95v-65h95v-65h95V90h115v260Z" />
      <path className="canvas-pathway" d="M100 258h80v-65h95v-65h95V63h130" pathLength="1" />
      {[[147, 285], [242, 220], [337, 155], [442, 90]].map(([x, y], n) => <g className="canvas-milestone" key={x} style={{ '--slot': n }}><circle cx={x} cy={y} r="14" /><path d={`m${x - 5} ${y} 4 4 7-8`} /></g>)}
      <path className="blueprint-lines" pathLength="1" d="M85 375h430M125 395h350" />
    </>}
    {variant === 'contact' && <>
      <g className="canvas-ripples"><circle cx="300" cy="220" r="130" /><circle cx="300" cy="220" r="180" /></g>
      <rect className="canvas-body" x="185" y="145" width="230" height="150" rx="14" />
      <path className="blueprint-lines" pathLength="1" d="m190 151 110 86 110-86m-220 138 77-72m143 72-77-72" />
      <path className="canvas-flow" d="M30 220h125M445 220h125" pathLength="1" />
      <g className="canvas-points"><circle cx="125" cy="220" r="6" /><circle cx="475" cy="220" r="6" /></g>
    </>}
    <rect className="canvas-brand-plate" x="425" y="394" width="145" height="42" rx="4" /><ArtworkBrand x="430" y="398" width="135" height="34" />
  </svg>
}
