import { useState } from 'react'
import { Icon } from './EngineeringArt'

export default function EnergyLink({ href, label, icon = 'bolt', children, ...props }) {
  const [pulse, setPulse] = useState(0)
  return <a {...props} className="energy-action" href={href} onClick={() => setPulse((count) => count + 1)}>
    <span className="energy-action-symbol"><Icon name={icon} /></span>
    <span className="energy-action-copy"><span>{label}</span><strong>{children}</strong></span>
    <Icon name="diagonal" className="energy-action-arrow" />
    <span className="energy-action-trace" aria-hidden="true" />
    {pulse > 0 && <span className="energy-click-pulse" key={pulse} aria-hidden="true" />}
  </a>
}
