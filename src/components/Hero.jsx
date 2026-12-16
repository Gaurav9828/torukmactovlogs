import { ArrowRight, Bike, CalendarDays, Play, Ticket, Trophy } from 'lucide-react'
import { IMAGES, SOCIAL } from '../config'
import { SmartImg, Topo } from './ui'
import { FEE, RIDE, registrationOpen, rupee } from '../data'

const TELEMETRY = [
  { icon: CalendarDays, k: 'Ride starts', v: '15 Jan 2027', sub: `New Delhi · Gorakhpur joins ${RIDE.joinShort} · Register by ${RIDE.regCloseShort}` },
  { icon: Bike, k: 'Bike Eligibility', v: '125cc+', sub: 'Serviced motorcycles only' },
  { icon: Ticket, k: 'Joining Fee', v: rupee(FEE.total), strike: FEE.original && rupee(FEE.original), sub: FEE.original ? 'Launch offer · first group ride' : '50% advance locks your slot' },
  { icon: Trophy, k: 'Grand Prize', v: 'Action Cam', sub: 'or riding gear · contest' },
]

export default function Hero({ onClaim, onRoute, slots }) {
  const live = slots && slots.total > 0
  const full = live && slots.available <= 0
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-36 lg:pt-32">
      <div className="absolute inset-0 -z-10">
        <SmartImg src={IMAGES.hero} alt="Himalayan village ridge below snow peaks in the Everest region" className="h-full w-full scale-105 object-cover" label="Hero image" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,12,16,0.85)_100%)]" />
        <Topo seed={2} color="rgba(248,250,252,0.06)" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 sm:px-6">
        <div className="fade-up inline-flex w-fit items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3 py-1.5 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
          </span>
          <span className="tag text-[0.62rem] text-ember sm:text-[0.68rem]">
            0.0001% Exclusive Expedition •{' '}
            {live ? (full ? 'All slots confirmed · Waitlist open' : slots.available <= 5 ? `Only ${slots.available} of ${slots.total} rider slots left` : `${slots.available} of ${slots.total} rider slots open`) : 'Limited Rider Slots'}
          </span>
        </div>

        <h1 className="fade-up mt-6 max-w-5xl font-display text-[2.6rem] font-bold uppercase leading-[0.92] tracking-tight text-snow [animation-delay:80ms] sm:text-6xl lg:text-[5.4rem]">
          Ride to the edge of Everest:{' '}
          <span className="bg-gradient-to-r from-ember via-[#ff8a4c] to-glacier bg-clip-text text-transparent">the unmapped Solukhumbu expedition</span>
        </h1>

        <p className="fade-up mt-6 max-w-2xl text-base leading-relaxed text-steel [animation-delay:160ms] sm:text-lg">
          Leave Google Maps behind. Cross hanging suspension bridges, conquer remote Nepali trekking trails, and witness Mount Everest from your saddle.
        </p>

        <div className="fade-up mt-7 grid w-fit gap-2 [animation-delay:180ms] sm:grid-cols-2">
          <div className="rounded-xl border border-amber-400/50 bg-amber-400/10 px-4 py-3 backdrop-blur">
            <div className="tag text-[0.6rem] text-amber-300">{registrationOpen() ? 'Last date to register' : 'Registration closed'}</div>
            <div className="mt-0.5 font-display text-xl font-semibold uppercase text-snow sm:text-2xl">{RIDE.regCloseLabel}</div>
          </div>
          <div className="rounded-xl border border-ember/50 bg-ember/10 px-4 py-3 backdrop-blur">
            <div className="tag text-[0.6rem] text-ember">Ride starts</div>
            <div className="mt-0.5 font-display text-xl font-semibold uppercase text-snow sm:text-2xl">{RIDE.startLabel}</div>
          </div>
        </div>

        {FEE.original && (
          <div className="fade-up mt-4 inline-flex w-fit flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-glacier/30 bg-glacier/10 px-4 py-2.5 [animation-delay:200ms]">
            <span className="tag text-[0.62rem] text-glacier">{FEE.offer}</span>
            <span className="font-mono text-sm text-steel line-through decoration-ember/80">{rupee(FEE.original)}</span>
            <span className="font-display text-lg font-semibold text-snow">{rupee(FEE.total)}</span>
            <span className="rounded-md bg-ember px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold text-white">SAVE {rupee(FEE.original - FEE.total)}</span>
          </div>
        )}

        <div className="fade-up mt-6 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
          <button onClick={onClaim} className="btn-ember flex items-center justify-center gap-2 rounded-xl px-7 py-4 text-base">
            Claim your slot — {rupee(FEE.total)} <ArrowRight size={18} />
          </button>
          <button onClick={onRoute} className="glass flex items-center justify-center gap-2 rounded-xl px-6 py-4 font-display text-base uppercase tracking-[0.06em] text-snow transition hover:border-glacier/50">
            Explore the route
          </button>
          <a href={SOCIAL.playlistUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-xl px-4 py-4 font-display text-sm uppercase tracking-[0.08em] text-steel transition hover:text-snow">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20"><Play size={13} fill="currentColor" /></span>
            Watch the recon ride
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6">
        <div className="glass grid grid-cols-2 overflow-hidden rounded-2xl lg:grid-cols-4">
          {TELEMETRY.map(({ icon: Icon, k, v, strike, sub }, i) => (
            <div key={k} className={`flex gap-3 p-4 sm:p-5 ${i % 2 ? 'border-l border-white/[0.06]' : ''} ${i > 1 ? 'border-t border-white/[0.06] lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
              <Icon size={18} className="mt-0.5 hidden shrink-0 text-glacier sm:block" />
              <div className="min-w-0">
                <div className="tag text-[0.6rem] text-glacier">{k}:</div>
                <div className="mt-1 flex items-baseline gap-2 font-display text-xl font-semibold uppercase text-snow sm:text-2xl">
                  {v}
                  {strike && <span className="font-mono text-xs font-normal text-steel line-through decoration-ember/80 sm:text-sm">{strike}</span>}
                </div>
                <div className="mt-0.5 text-xs leading-snug text-steel">{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
