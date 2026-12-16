import { CalendarDays, Flag, MapPin } from 'lucide-react'
import { ITINERARY, RIDE } from '../data'

const name = { delhi: 'New Delhi', gorakhpur: 'Gorakhpur', raxaul: 'Raxaul', sindhuli: 'Sindhuli', jiri: 'Jiri', salleri: 'Salleri', taksindu: 'Taksindu' }

/* Date-wise plan: both groups ride the same calendar from 16 Jan 2027. */
export default function RideCalendar() {
  const a = ITINERARY.A.days
  const b = Object.fromEntries(ITINERARY.B.days.map((d) => [d.date, d]))
  return (
    <div className="glass relative mt-16 overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="tag flex items-center gap-2 text-ember"><CalendarDays size={15} /> Ride calendar</div>
          <h3 className="mt-2 font-display text-3xl font-semibold uppercase tracking-wide text-snow sm:text-4xl">
            Flag-off <span className="text-ember">{RIDE.startLabel}</span>
          </h3>
          <p className="mt-2 max-w-xl text-sm text-steel">
            Delhi riders start on {RIDE.startShort}. Gorakhpur / UP / Bihar riders join the group at Gorakhpur on {RIDE.joinShort}. From there everyone rides together and reaches Taksindu on {RIDE.endShort}.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-sm text-amber-200">
            <CalendarDays size={14} /> Registration closes <strong className="font-semibold text-snow">{RIDE.regCloseLabel}</strong>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl border border-ember/40 bg-ember/10 px-3 py-2"><div className="tag text-[0.58rem] text-ember">New Delhi start</div><div className="font-display text-lg uppercase text-snow">{RIDE.startShort}</div></div>
          <div className="rounded-xl border border-glacier/40 bg-glacier/10 px-3 py-2"><div className="tag text-[0.58rem] text-glacier">Gorakhpur start</div><div className="font-display text-lg uppercase text-snow">{RIDE.joinShort}</div></div>
        </div>
      </div>

      <ol className="mt-6 divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.08]">
        {a.map((d) => {
          const bd = b[d.date]
          const start = d.day === 1 || bd?.day === 1
          return (
            <li key={d.date} className={`grid grid-cols-[5.5rem_1fr] gap-3 px-4 py-3 sm:grid-cols-[8rem_1fr_auto] sm:items-center ${start ? 'bg-ember/[0.06]' : ''}`}>
              <div>
                <div className="font-display text-lg uppercase leading-none text-snow">{d.dateLabel}</div>
                <div className="mt-1 font-mono text-[0.65rem] uppercase text-steel">{d.weekday}</div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm text-snow">
                  {d.to === 'taksindu' ? <Flag size={14} className="text-ember" /> : <MapPin size={14} className="text-glacier" />}
                  {name[d.from]} → {name[d.to]}
                </div>
                <div className="mt-0.5 text-xs text-steel">{d.title}</div>
              </div>
              <div className="col-span-2 flex flex-wrap gap-1.5 sm:col-span-1 sm:justify-end">
                <span className="tag rounded-md bg-white/[0.06] px-2 py-1 text-[0.58rem] text-steel">Delhi · Day {d.day}</span>
                {bd
                  ? <span className={`tag rounded-md px-2 py-1 text-[0.58rem] ${bd.day === 1 ? 'bg-glacier/20 text-glacier' : 'bg-white/[0.06] text-steel'}`}>{bd.day === 1 ? 'Gorakhpur riders join · ' : 'Gorakhpur · '}Day {bd.day}</span>
                  : <span className="tag rounded-md px-2 py-1 text-[0.58rem] text-steel/50">Gorakhpur · not started</span>}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
