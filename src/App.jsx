import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Mail } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import ExpeditionTab from './components/ExpeditionTab'
import RouteTab from './components/RouteTab'
import HostTab from './components/HostTab'
import GalleryTab from './components/GalleryTab'
import GearTab from './components/GearTab'
import Registration from './components/Registration'
import { InstagramIcon, Topo, YouTubeIcon } from './components/ui'
import { SOCIAL } from './config'
import { FEE, HOME_HASH, TABS, rupee } from './data'
import { useSlots } from './sheet'

const PANELS = { expedition: ExpeditionTab, route: RouteTab, host: HostTab, gallery: GalleryTab, gear: GearTab }
const fromHash = () => {
  const h = window.location.hash.slice(1)
  return PANELS[h] ? h : null
}
/* The address bar always shows the main link; older #route / #gallery / #register links still work. */
const showHome = () => {
  if (window.location.hash !== `#${HOME_HASH}`) history.replaceState(null, '', `#${HOME_HASH}`)
}

export default function App() {
  const [tab, setTab] = useState(() => fromHash() || 'expedition')
  const [showBar, setShowBar] = useState(false)
  const [slots, setSlots] = useSlots()
  const tabsRef = useRef(null)

  const scrollToTabs = () => {
    const el = tabsRef.current
    if (!el) return
    const offset = window.innerWidth >= 1024 ? 80 : 112
    const y = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const select = useCallback((id) => {
    setTab(id)
    showHome()
    requestAnimationFrame(scrollToTabs)
  }, [])

  const claim = useCallback(() => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    showHome()
  }, [])

  // Deep links: #route, #gallery … open that tab; #register jumps to the form.
  useEffect(() => {
    const initial = window.location.hash.slice(1)
    if (PANELS[initial]) setTimeout(scrollToTabs, 50)
    if (initial === 'register') setTimeout(claim, 50)
    showHome()
    const onHash = () => {
      const h = fromHash()
      if (h) { setTab(h); scrollToTabs() }
      else if (window.location.hash === '#register') claim()
      else if (window.location.hash === `#${HOME_HASH}`) window.scrollTo({ top: 0, behavior: 'smooth' })
      showHome()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [claim])

  // Mobile bottom CTA: visible after the hero, hidden over the form.
  useEffect(() => {
    const reg = document.getElementById('register')
    let regVisible = false
    const io = new IntersectionObserver(([e]) => { regVisible = e.isIntersecting; update() }, { threshold: 0.05 })
    const update = () => setShowBar(window.scrollY > window.innerHeight * 0.7 && !regVisible)
    if (reg) io.observe(reg)
    window.addEventListener('scroll', update, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', update) }
  }, [])

  const Panel = PANELS[tab]
  const idx = TABS.findIndex((t) => t.id === tab)
  const next = TABS[(idx + 1) % TABS.length]

  return (
    <div className="min-h-screen overflow-x-clip bg-ink">
      <Header active={tab} onSelect={select} onClaim={claim} />
      <Hero onClaim={claim} onRoute={() => select('route')} slots={slots} />

      <main ref={tabsRef} className="relative">
        <Topo seed={1} className="opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div key={tab} role="tabpanel" aria-label={TABS[idx].label} className="fade-up">
            <Panel onClaim={claim} />
          </div>

          <div className="mt-16 flex justify-end border-t border-white/[0.06] pt-8">
            <button onClick={() => select(next.id)} className="group flex items-center gap-3 text-right">
              <span>
                <span className="tag block text-[0.6rem] text-steel">Next</span>
                <span className="font-display text-2xl uppercase tracking-wide text-snow transition group-hover:text-ember">{next.label}</span>
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition group-hover:border-ember group-hover:bg-ember">
                <ArrowRight size={18} />
              </span>
            </button>
          </div>
        </div>
      </main>

      <Registration slots={slots} onSlots={setSlots} />

      <footer className="border-t border-white/[0.06] bg-ink pb-28 pt-12 sm:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <div className="text-center sm:text-left">
            <div className="font-display text-lg font-bold tracking-[0.12em] text-snow">TORUK MACTO</div>
            <div className="tag mt-1 text-[0.6rem] text-steel">Unmapped Solukhumbu Expedition · Ride your own ride</div>
          </div>
          <div className="flex items-center gap-3">
            <a href={SOCIAL.playlistUrl} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-steel transition hover:border-[#FF0033] hover:text-[#FF0033]" aria-label="YouTube playlist"><YouTubeIcon size={20} /></a>
            <a href={SOCIAL.instagramUrl} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-steel transition hover:border-[#dd2a7b] hover:text-[#dd2a7b]" aria-label="Instagram"><InstagramIcon size={20} /></a>
            <a href={`mailto:${SOCIAL.email}`} className="flex h-11 items-center gap-2 rounded-xl border border-white/10 px-3 text-sm text-steel transition hover:border-glacier hover:text-glacier" aria-label={`Email ${SOCIAL.email}`}><Mail size={18} /><span className="hidden sm:inline">{SOCIAL.email}</span></a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-7xl px-4 text-center text-xs leading-relaxed text-steel/70 sm:px-6 sm:text-left">
          Adventure motorcycling in remote mountain terrain carries real risk. Ride within your limits. Every rider is responsible for their own machine, documents and safety gear.
        </p>
      </footer>

      {/* Mobile sticky CTA for riders arriving from Reels */}
      <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-ink/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 sm:hidden ${showBar ? 'translate-y-0' : 'translate-y-full'}`}>
        <button onClick={claim} className="btn-ember flex w-full items-center justify-center gap-2 rounded-xl py-3.5">
          Claim your slot — {rupee(FEE.total)} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
