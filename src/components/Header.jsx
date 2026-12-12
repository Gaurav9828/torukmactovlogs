import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { FEE, HOME_HASH, TABS, rupee } from '../data'

function Logo() {
  return (
    <a href={`#${HOME_HASH}`} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="group flex shrink-0 items-center gap-3" aria-label="Toruk Macto home">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-ember/40 bg-gradient-to-br from-ember/25 to-transparent">
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-ember" aria-hidden="true">
          <path d="M3 25 12 9l5 8 3-5 9 13Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="m12 9 2.5 4" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-lg font-bold tracking-[0.12em] text-snow">TORUK MACTO</span>
        <span className="tag mt-1 block text-[0.6rem] text-steel">@torukmactovlogs</span>
      </span>
    </a>
  )
}

function TabPills({ active, onSelect, compact }) {
  const wrap = useRef(null)
  const [pill, setPill] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const el = wrap.current?.querySelector(`[data-id="${active}"]`)
    if (!el) return
    setPill({ left: el.offsetLeft, width: el.offsetWidth })
    if (compact) el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [active, compact])

  return (
    <div
      ref={wrap}
      role="tablist"
      aria-label="Expedition sections"
      className={`no-scrollbar relative flex items-center overflow-x-auto ${compact ? 'gap-1 px-4 py-2' : 'gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1'}`}
    >
      <span
        className="absolute top-1 bottom-1 rounded-full bg-ember/15 ring-1 ring-ember/50 transition-all duration-300 ease-out"
        style={{ left: pill.left, width: pill.width, top: compact ? 8 : 4, bottom: compact ? 8 : 4 }}
        aria-hidden="true"
      />
      {TABS.map((t) => (
        <button
          key={t.id}
          data-id={t.id}
          role="tab"
          aria-selected={active === t.id}
          onClick={() => onSelect(t.id)}
          className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 font-display text-[0.8rem] font-medium uppercase tracking-[0.1em] transition-colors xl:px-4 ${
            active === t.id ? 'text-ember' : 'text-steel hover:text-snow'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export default function Header({ active, onSelect, onClaim }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl' : 'bg-gradient-to-b from-ink/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20">
        <Logo />
        <nav className="hidden lg:block">
          <TabPills active={active} onSelect={onSelect} />
        </nav>
        <button onClick={onClaim} className="btn-ember flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-[0.8rem] sm:px-5 sm:text-sm">
          <span className="hidden sm:inline">Claim your slot — {rupee(FEE.total)}</span>
          <span className="sm:hidden">Claim slot · {rupee(FEE.total)}</span>
          <ArrowRight size={16} className="hidden sm:block" />
        </button>
      </div>
      <nav className="border-t border-white/[0.05] bg-ink/70 backdrop-blur-xl lg:hidden">
        <TabPills active={active} onSelect={onSelect} compact />
      </nav>
    </header>
  )
}
