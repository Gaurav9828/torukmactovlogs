import { useMemo, useState } from 'react'
import { AlertTriangle, ArrowRight, Fuel, Home, Landmark, Mountain, MoveUpRight, Soup, Wallet } from 'lucide-react'
import { BUDGET, FEE, ITINERARY, WAYPOINTS, rupee } from '../data'
import { DifficultyBars, SectionHeading } from './ui'

const byId = Object.fromEntries(WAYPOINTS.map((w) => [w.id, w]))
const fmt = (n) => n.toLocaleString('en-IN')

/* A gentle curve between two map points. */
function seg(a, b, bend = 0.18) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  return `M${a.x} ${a.y} Q${mx - dy * bend} ${my + dx * bend} ${b.x} ${b.y}`
}

const RIDGE =
  'M430 330 L470 300 L500 315 L545 262 L575 280 L620 214 L655 240 L700 188 L735 210 L770 150 L800 170 L838 112 L866 132 L900 84 L930 104 L955 56 L978 86 L1000 74 L1000 330 L430 330Z'
const RIDGE_BACK =
  'M380 300 L430 270 L470 286 L520 230 L560 250 L610 180 L650 205 L700 150 L740 172 L790 110 L830 128 L880 64 L915 82 L950 40 L1000 52 L1000 300 L380 300Z'

function RouteMap({ option, selected, onSelect, activeSeg }) {
  const segments = WAYPOINTS.slice(0, -1).map((w, i) => ({ a: w, b: WAYPOINTS[i + 1], i }))

  return (
    <svg viewBox="0 0 1000 560" className="h-auto w-full select-none" role="img" aria-label="Stylised route map from New Delhi to Solukhumbu">
      <defs>
        <linearGradient id="ridgeFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#38BDF8" stopOpacity="0.2" />
          <stop offset="0.75" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ridgeFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="ridgeMask"><rect x="380" y="0" width="620" height="400" fill="url(#ridgeFade)" /></mask>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0H0V50" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="1000" height="560" fill="url(#grid)" />

      {/* Himalayan ridgeline */}
      <g mask="url(#ridgeMask)">
        <path d={RIDGE_BACK} fill="url(#ridgeFill)" opacity="0.5" />
        <path d={RIDGE} fill="url(#ridgeFill)" />
        <path d={RIDGE.split(' L1000 330')[0]} fill="none" stroke="rgba(56,189,248,0.45)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d={RIDGE_BACK.split(' L1000 300')[0]} fill="none" stroke="rgba(56,189,248,0.2)" strokeWidth="1" strokeLinejoin="round" />
      </g>

      {/* Everest marker */}
      <g transform="translate(972 50)">
        <path d="M0 -14 L11 6 L-11 6Z" fill="#F8FAFC" />
        <text x="-16" y="-14" textAnchor="end" className="fill-snow font-mono" fontSize="15" fontWeight="600">EVEREST</text>
        <text x="-16" y="3" textAnchor="end" className="fill-glacier font-mono" fontSize="13">29,032 FT</text>
      </g>

      {/* Rivers */}
      <path d="M560 560 C600 470 640 420 690 360 S760 300 800 250" fill="none" stroke="rgba(56,189,248,0.18)" strokeWidth="2" />
      <path d="M120 560 C220 500 300 470 420 470 S640 500 760 560" fill="none" stroke="rgba(56,189,248,0.12)" strokeWidth="2" />

      {/* India–Nepal border */}
      <path d="M240 330 C360 350 460 372 575 392 S800 410 1000 372" fill="none" stroke="rgba(248,250,252,0.28)" strokeWidth="1.5" strokeDasharray="6 7" />
      <text x="300" y="320" className="fill-steel font-mono" fontSize="13" letterSpacing="3">NEPAL ▲</text>
      <text x="300" y="370" className="fill-steel font-mono" fontSize="13" letterSpacing="3">INDIA ▼</text>

      {/* Route segments */}
      {segments.map(({ a, b, i }) => {
        const off = option === 'B' && !a.optionB
        const unmapped = b.unmapped
        const active = activeSeg === i
        const d = seg(a, b)
        return (
          <g key={i} opacity={off ? 0.18 : 1}>
            {active && <path d={d} fill="none" stroke="#FF5A1F" strokeWidth="14" strokeOpacity="0.25" strokeLinecap="round" filter="url(#glow)" />}
            {unmapped ? (
              <>
                <path d={d} fill="none" stroke="#FF5A1F" strokeOpacity="0.25" strokeWidth="9" strokeLinecap="round" filter="url(#glow)" />
                <path d={d} fill="none" stroke="#FF5A1F" strokeWidth="4" strokeLinecap="round" strokeDasharray="4 16" className="route-march" />
              </>
            ) : (
              <path d={d} fill="none" stroke={active ? '#FF5A1F' : '#F8FAFC'} strokeOpacity={active ? 1 : 0.7} strokeWidth={active ? 4.5 : 3} strokeLinecap="round" className="route-draw" />
            )}
          </g>
        )
      })}

      <text x="836" y="246" className="fill-ember font-mono" fontSize="12" fontWeight="600" letterSpacing="1.5">UNMAPPED</text>

      {/* Waypoints */}
      {WAYPOINTS.map((w) => {
        const off = option === 'B' && !w.optionB
        const sel = selected === w.id
        const right = w.x < 860
        return (
          <g
            key={w.id}
            transform={`translate(${w.x} ${w.y})`}
            opacity={off ? 0.3 : 1}
            className="cursor-pointer"
            onClick={() => onSelect(w.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(w.id)}
            aria-label={`${w.name}, ${w.sub}`}
          >
            <circle r="30" fill="transparent" />
            {w.destination && <path d="M0 -14 V-40 L18 -33 L0 -26" fill="#FF5A1F" stroke="#FF5A1F" strokeWidth="2" strokeLinejoin="round" />}
            {sel && <circle r="10" fill="none" stroke={w.unmapped ? '#FF5A1F' : '#38BDF8'} strokeWidth="2" className="pulse-ring" />}
            <circle r={sel ? 15 : 12} fill={sel ? (w.unmapped ? '#FF5A1F' : '#38BDF8') : '#0A0C10'} stroke={w.unmapped ? '#FF5A1F' : '#38BDF8'} strokeWidth="2.5" className="transition-all" />
            <text y="5" textAnchor="middle" fontSize="13" fontWeight="700" className={`font-mono ${sel ? 'fill-ink' : 'fill-snow'}`}>{w.n}</text>
            <g className="hidden sm:block">
              <text x={right ? 24 : -24} y={-6} textAnchor={right ? 'start' : 'end'} fontSize="17" fontWeight="600" className={`font-display uppercase ${sel ? 'fill-snow' : 'fill-snow/80'}`} letterSpacing="0.5">
                {w.name.split(' → ').pop().split(' · ')[0]}
              </text>
              <text x={right ? 24 : -24} y={12} textAnchor={right ? 'start' : 'end'} fontSize="12" className={`font-mono ${w.unmapped ? 'fill-ember' : 'fill-glacier'}`}>
                {fmt(w.elevFt)} FT
              </text>
            </g>
          </g>
        )
      })}
    </svg>
  )
}

function ElevationProfile({ option, selected, onSelect }) {
  const pts = WAYPOINTS.filter((w) => option === 'A' || w.optionB)
  const max = 11000
  const W = 600
  const H = 120
  const step = W / (pts.length - 1)
  const coords = pts.map((w, i) => [i * step, H - (w.elevFt / max) * (H - 16) - 6])
  const line = coords.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')
  return (
    <svg viewBox={`-12 -8 ${W + 24} ${H + 30}`} className="h-28 w-full" aria-label="Elevation profile">
      <defs>
        <linearGradient id="elevFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#38BDF8" stopOpacity="0.35" />
          <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${W} ${H} L0 ${H}Z`} fill="url(#elevFill)" />
      <path d={line} fill="none" stroke="#38BDF8" strokeWidth="2" />
      {coords.map(([x, y], i) => (
        <g key={pts[i].id} onClick={() => onSelect(pts[i].id)} className="cursor-pointer">
          <circle cx={x} cy={y} r="14" fill="transparent" />
          <circle cx={x} cy={y} r={selected === pts[i].id ? 6 : 4} fill={selected === pts[i].id ? '#FF5A1F' : '#0A0C10'} stroke={pts[i].unmapped ? '#FF5A1F' : '#38BDF8'} strokeWidth="2" />
          <text x={x} y={H + 18} textAnchor="middle" fontSize="11" className="fill-steel font-mono">{pts[i].n}</text>
        </g>
      ))}
    </svg>
  )
}

export default function RouteTab({ onClaim }) {
  const [option, setOption] = useState('A')
  const [day, setDay] = useState(null)
  const [selected, setSelected] = useState('taksindu')

  const plan = ITINERARY[option]
  const wp = byId[selected]
  const activeSeg = useMemo(() => {
    if (!day) return -1
    const d = plan.days.find((x) => x.day === day)
    if (!d || d.from === d.to) return -1
    return WAYPOINTS.findIndex((w) => w.id === d.from)
  }, [day, plan])

  const daysAt = plan.days.filter((d) => d.to === selected || (d.from === selected && d.day === 1)).map((d) => d.day)

  const pickOption = (o) => {
    setOption(o)
    setDay(null)
    if (o === 'B' && selected === 'delhi') setSelected('gorakhpur')
  }
  const pickDay = (d) => {
    setDay(d.day)
    setSelected(d.to)
  }
  const pickNode = (id) => {
    setSelected(id)
    setDay(null)
  }

  return (
    <div>
      <SectionHeading kicker="Interactive Route Explorer" title={<>Plains to the <span className="text-ember">roof of the world</span></>}>
        Pick your starting hub, step through the days, or tap any waypoint on the map for elevation, terrain and difficulty.
      </SectionHeading>

      <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-1.5 sm:inline-grid sm:w-auto">
        {Object.entries(ITINERARY).map(([key, o]) => (
          <button
            key={key}
            onClick={() => pickOption(key)}
            className={`rounded-xl px-4 py-3 text-left transition sm:px-6 ${option === key ? 'bg-ember text-white shadow-lg shadow-ember/30' : 'text-steel hover:bg-white/[0.04] hover:text-snow'}`}
          >
            <div className={`tag text-[0.6rem] ${option === key ? 'text-white/80' : 'text-glacier'}`}>{o.label}</div>
            <div className="font-display text-base uppercase tracking-wide sm:text-lg">{o.title}</div>
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass relative overflow-hidden rounded-2xl p-2 sm:p-4">
          <div className="absolute left-4 top-4 z-10 flex items-center gap-4 sm:left-6 sm:top-6">
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-5 bg-snow/70" /><span className="tag text-[0.55rem] text-steel">Road</span></span>
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-5 border-t-2 border-dashed border-ember" /><span className="tag text-[0.55rem] text-steel">Unmapped trail</span></span>
          </div>
          <RouteMap option={option} selected={selected} onSelect={pickNode} activeSeg={activeSeg} />
          <div className="border-t border-white/[0.06] px-2 pt-3">
            <div className="tag mb-1 text-[0.58rem] text-steel">Elevation profile (ft)</div>
            <ElevationProfile option={option} selected={selected} onSelect={pickNode} />
          </div>
        </div>

        <div key={selected} className="glass fade-up flex flex-col rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className={`tag rounded-md px-2 py-1 text-[0.6rem] ${wp.unmapped ? 'bg-ember/15 text-ember' : 'bg-glacier/10 text-glacier'}`}>
              Waypoint {String(wp.n).padStart(2, '0')}{daysAt.length ? ` · Day ${daysAt.join(' & ')}` : ''}
            </span>
            <span className="font-mono text-[0.68rem] text-steel">{wp.coords}</span>
          </div>
          {wp.unmapped && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-ember/40 bg-ember/10 px-3 py-2 text-sm text-ember">
              <AlertTriangle size={16} /> {wp.destination ? 'Expedition finish line. Off-road climb.' : 'Off-map section. Not on Google Maps.'}
            </div>
          )}
          <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-none tracking-wide text-snow">{wp.name}</h3>
          <div className="mt-1 text-sm text-steel">{wp.sub}</div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/[0.07] bg-ink/50 p-3">
              <Mountain size={15} className="text-glacier" />
              <div className="mt-2 font-mono text-lg font-semibold text-snow">{fmt(wp.elevFt)}<span className="text-xs text-steel"> ft</span></div>
              <div className="tag text-[0.55rem] text-steel">Altitude · approx.</div>
            </div>
            <div className="col-span-2 rounded-xl border border-white/[0.07] bg-ink/50 p-3">
              <div className="flex items-center justify-between">
                <MoveUpRight size={15} className="text-glacier" />
                <DifficultyBars level={wp.difficulty} />
              </div>
              <div className="mt-2 font-display text-base uppercase leading-tight tracking-wide text-snow">{wp.terrain}</div>
              <div className="tag text-[0.55rem] text-steel">Terrain · {wp.difficulty}/5</div>
            </div>
          </div>
          <p className="mt-5 leading-relaxed text-steel">{wp.text}</p>
        </div>
      </div>

      {/* Day-by-day */}
      <div className="mt-6">
        <div className="tag mb-3 text-steel">{plan.short} · Day-by-day</div>
        <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:px-0" style={{ gridTemplateColumns: `repeat(${plan.days.length}, minmax(0, 1fr))` }}>
          {plan.days.map((d) => {
            const on = day === d.day
            const isTrail = byId[d.to].unmapped
            return (
              <button
                key={d.day}
                onClick={() => pickDay(d)}
                className={`min-w-[190px] snap-start rounded-xl border p-4 text-left transition sm:min-w-0 ${on ? 'border-ember bg-ember/10' : 'border-white/[0.08] bg-white/[0.02] hover:border-white/25'}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-semibold ${on ? 'text-ember' : 'text-glacier'}`}>DAY {String(d.day).padStart(2, '0')} · {d.weekday} {d.dateLabel}</span>
                  <span className={`font-mono text-[0.65rem] ${isTrail ? 'text-ember' : 'text-steel'}`}>{d.km}</span>
                </div>
                <div className="mt-2 font-display text-[0.95rem] uppercase leading-snug tracking-wide text-snow">{d.title}</div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Budget */}
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl border border-ember/35 bg-gradient-to-br from-ember/15 via-ember/[0.04] to-transparent p-7">
          <div className="flex items-center gap-2"><Landmark size={18} className="text-ember" /><span className="tag text-ember">Joining fee</span></div>
          {FEE.original && <div className="tag mt-3 inline-block rounded-md bg-glacier/15 px-2 py-1 text-[0.6rem] text-glacier">{FEE.offer}</div>}
          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-6xl font-bold text-snow">{rupee(FEE.total)}</span>
            {FEE.original && <span className="font-mono text-xl text-steel line-through decoration-ember">{rupee(FEE.original)}</span>}
            {FEE.original && <span className="rounded-md bg-ember px-2 py-1 font-mono text-xs font-semibold text-white">SAVE {rupee(FEE.original - FEE.total)}</span>}
          </div>
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-ink/50 p-3.5">
              <div><div className="font-display uppercase tracking-wide text-snow">Advance to lock your slot</div><div className="text-xs text-steel">Secures your rider slot</div></div>
              <div className="font-mono text-lg font-semibold text-ember">₹{fmt(FEE.advance)}</div>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-ink/50 p-3.5">
              <div><div className="font-display uppercase tracking-wide text-snow">Balance on ride start day</div><div className="text-xs text-steel">Paid at flag-off</div></div>
              <div className="font-mono text-lg font-semibold text-snow">₹{fmt(FEE.onStart)}</div>
            </div>
          </div>
          <button onClick={onClaim} className="btn-ember mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5">Claim your slot <ArrowRight size={18} /></button>
        </div>

        <div className="glass rounded-2xl p-7">
          <div className="flex items-center gap-2"><Wallet size={18} className="text-glacier" /><span className="tag text-glacier">Estimated personal trip budget</span></div>
          <div className="mt-3 font-display text-5xl font-bold text-snow sm:text-6xl">{BUDGET}</div>
          <p className="mt-3 text-sm text-steel">Your own on-road spend, paid directly as you ride. Full transparency, zero hidden markups.</p>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {[
              { icon: Fuel, k: 'Fuel', v: 'India + Nepal legs' },
              { icon: Home, k: 'Homestays', v: 'Local mountain stays' },
              { icon: Soup, k: 'Local food', v: 'Dal bhat fuelled' },
              { icon: Landmark, k: 'Bhansar permits', v: 'Border vehicle entry' },
            ].map(({ icon: Icon, k, v }) => (
              <li key={k} className="rounded-xl border border-white/[0.07] bg-ink/50 p-3.5">
                <Icon size={17} className="text-glacier" />
                <div className="mt-2 font-display uppercase tracking-wide text-snow">{k}</div>
                <div className="text-xs text-steel">{v}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
