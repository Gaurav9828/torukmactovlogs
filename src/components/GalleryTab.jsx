import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, ListVideo, X } from 'lucide-react'
import { GALLERY, IMAGES, SOCIAL } from '../config'
import { SectionHeading, SmartImg, YouTubeIcon } from './ui'

/* Photos come from src/config.js → GALLERY. SWAP them there. */
const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'bridges', label: 'Suspension Bridges' },
  { id: 'trails', label: 'Solukhumbu Trails' },
  { id: 'everest', label: 'Everest Views' },
  { id: 'camp', label: 'Camp & Drone' },
]

function Lightbox({ items, index, onClose, onStep }) {
  const item = items[index]
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onStep(-1)
      if (e.key === 'ArrowRight') onStep(1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onStep])

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-md sm:p-10" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-snow transition hover:bg-white/20" aria-label="Close">
        <X size={20} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onStep(-1) }} className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-snow transition hover:bg-white/20 sm:left-6" aria-label="Previous">
        <ChevronLeft size={24} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onStep(1) }} className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-snow transition hover:bg-white/20 sm:right-6" aria-label="Next">
        <ChevronRight size={24} />
      </button>
      <figure key={item.src} className="fade-up flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <SmartImg src={item.src} alt={item.title} className={`max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl ${item.shape === 'tall' ? 'aspect-[9/16]' : ''}`} />
        <figcaption className="mt-4 text-center">
          <div className="font-display text-xl uppercase tracking-wide text-snow">{item.title}</div>
          <div className="tag mt-1 text-glacier">{item.tag} · {index + 1} / {items.length}</div>
        </figcaption>
      </figure>
    </div>
  )
}

export default function GalleryTab() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const [missing, setMissing] = useState(() => new Set())
  const photos = useMemo(() => GALLERY.filter((g) => !missing.has(g.src)), [missing])
  const items = useMemo(() => (filter === 'all' ? photos : photos.filter((g) => g.category === filter)), [filter, photos])
  const markMissing = useCallback((src) => setMissing((m) => new Set(m).add(src)), [])
  const step = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length])
  const close = useCallback(() => setOpen(null), [])

  return (
    <div>
      <SectionHeading kicker="Previous Ride Proof" title={<>From the <span className="text-ember">recon run</span></>}>
        Frames from the trail you will ride. Tap any shot to view it full screen.
      </SectionHeading>

      {/* Playlist showcase */}
      <a href={SOCIAL.playlistUrl} target="_blank" rel="noreferrer" className="group relative mb-10 block overflow-hidden rounded-3xl border border-white/[0.08]">
        <SmartImg src={IMAGES.playlistBanner} alt="Solukhumbu ride playlist" className="h-64 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-80" label="Playlist banner" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
        <div className="absolute inset-0 flex flex-col justify-center p-7 sm:p-12">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-[#FF0033] text-white"><YouTubeIcon size={17} /></span>
            <span className="tag text-snow">Official playlist · {SOCIAL.handle}</span>
          </div>
          <h3 className="mt-4 max-w-lg font-display text-3xl font-bold uppercase leading-none text-snow sm:text-5xl">Watch the previous Solukhumbu ride</h3>
          <p className="mt-3 max-w-md text-steel">Actual footage from Toruk Macto's previous run on this exact route: the bridges, the trails, the views.</p>
          <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-[#FF0033] px-5 py-3 font-display text-sm uppercase tracking-wider text-white shadow-lg shadow-[#FF0033]/30 transition group-hover:shadow-[#FF0033]/60">
            <ListVideo size={18} /> Open playlist <ArrowUpRight size={16} />
          </span>
        </div>
      </a>

      {/* Filters */}
      <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {FILTERS.map((f) => {
          const count = f.id === 'all' ? photos.length : photos.filter((g) => g.category === f.id).length
          return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-display text-sm uppercase tracking-wider transition ${
                filter === f.id ? 'border-ember bg-ember text-white' : 'border-white/10 text-steel hover:border-white/30 hover:text-snow'
              }`}
            >
              {f.label}
              <span className={`font-mono text-[0.65rem] ${filter === f.id ? 'text-white/80' : 'text-steel/70'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      {/* Masonry */}
      <div key={filter} className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {items.map((g, i) => (
          <button
            key={g.src + i}
            onClick={() => setOpen(i)}
            className="fade-up group relative mb-3 block w-full overflow-hidden rounded-2xl border border-white/[0.08] text-left sm:mb-4"
            style={{ animationDelay: `${i * 40}ms`, breakInside: 'avoid' }}
          >
            <SmartImg src={g.src} alt={g.title} onMissing={g.optional ? () => markMissing(g.src) : undefined} className={`w-full object-cover transition duration-700 group-hover:scale-110 ${g.shape === 'tall' ? 'aspect-[9/16]' : 'aspect-[4/3]'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
            <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-ink/60 text-snow opacity-0 backdrop-blur transition group-hover:opacity-100"><Expand size={14} /></span>
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
              <div className="tag text-[0.55rem] text-glacier">{g.tag}</div>
              <div className="mt-1 font-display text-sm uppercase leading-tight tracking-wide text-snow sm:text-base">{g.title}</div>
            </div>
          </button>
        ))}
      </div>

      {open !== null && createPortal(<Lightbox items={items} index={open} onClose={close} onStep={step} />, document.body)}
    </div>
  )
}
