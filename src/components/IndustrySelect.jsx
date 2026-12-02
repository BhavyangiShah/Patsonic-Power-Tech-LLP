import { useEffect, useId, useRef, useState } from 'react'
import { Icon } from './EngineeringArt'

export default function IndustrySelect({ value, options, onChange }) {
  const id = useId().replaceAll(':', '')
  const selectedIndex = options.findIndex((option) => option.value === value)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [placement, setPlacement] = useState({ above: false, space: 340 })
  const rootRef = useRef(null), triggerRef = useRef(null), optionRefs = useRef([])
  const typingRef = useRef({ text: '', time: 0 })
  useEffect(() => {
    if (!open) return
    const outside = (event) => { if (!rootRef.current.contains(event.target)) setOpen(false) }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  useEffect(() => {
    if (open) optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [open, activeIndex])
  function show(index = Math.max(0, selectedIndex)) {
    const rect = triggerRef.current.getBoundingClientRect()
    const headerHeight = document.querySelector('.site-header').offsetHeight
    const below = window.innerHeight - rect.bottom - 16
    const above = rect.top - headerHeight - 16
    const useAbove = below < 300 && above > below
    setPlacement({ above: useAbove, space: Math.max(100, useAbove ? above : below) })
    setActiveIndex(index)
    setOpen(true)
    typingRef.current = { text: '', time: 0 }
  }
  function choose(index) {
    onChange(options[index].value)
    setOpen(false)
    triggerRef.current.focus({ preventScroll: true })
  }
  function keyboard(event) {
    const { key } = event
    if (key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); setOpen(false); return }
    if (key === 'Tab') {
      if (open) onChange(options[activeIndex].value)
      setOpen(false)
      return
    }
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault()
      if (!open) show()
      else setActiveIndex((index) => (index + (key === 'ArrowDown' ? 1 : -1) + options.length) % options.length)
    } else if (key === 'Home' || key === 'End') {
      event.preventDefault()
      if (!open) show(key === 'Home' ? 0 : options.length - 1)
      else setActiveIndex(key === 'Home' ? 0 : options.length - 1)
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      if (open) choose(activeIndex)
      else show()
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault()
      const now = performance.now()
      const text = now - typingRef.current.time < 700 ? typingRef.current.text + key.toLowerCase() : key.toLowerCase()
      typingRef.current = { text, time: now }
      const search = [...text].every((letter) => letter === text[0]) ? text[0] : text
      const start = open ? activeIndex : Math.max(0, selectedIndex)
      const match = options.findIndex((_, offset) => options[(start + offset + 1) % options.length].label.toLowerCase().startsWith(search))
      if (match >= 0) {
        const index = (start + match + 1) % options.length
        if (open) setActiveIndex(index)
        else { show(index); typingRef.current = { text, time: now } }
      }
    }
  }
  return <div className="industry-select" ref={rootRef} onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    <label id={`${id}-label`} htmlFor={`${id}-trigger`}>Industry</label>
    <div className="industry-select-control">
    <button className="industry-select-trigger" id={`${id}-trigger`} ref={triggerRef} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-options`} aria-labelledby={`${id}-label ${id}-value`} aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined} onKeyDown={keyboard} onClick={() => open ? setOpen(false) : show()}>
      <Icon name="factory" /><span id={`${id}-value`}>{options[selectedIndex]?.label || 'Choose a valid industry'}</span><Icon name="chevron" />
    </button>
    {open && <div className={`industry-options ${placement.above ? 'opens-above' : ''}`} role="listbox" id={`${id}-options`} aria-labelledby={`${id}-label`} style={{ '--option-space': `${placement.space}px` }}>
      {options.map((option, index) => <button type="button" role="option" aria-selected={value === option.value} tabIndex={-1} id={`${id}-option-${index}`} ref={(element) => { optionRefs.current[index] = element }} className={index === activeIndex ? 'is-highlighted' : ''} key={option.value} onPointerMove={() => setActiveIndex(index)} onMouseDown={(event) => event.preventDefault()} onClick={() => choose(index)}><span>{option.label}</span>{value === option.value && <Icon name="check" />}</button>)}
    </div>}
    </div>
  </div>
}
