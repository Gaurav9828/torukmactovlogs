import { ArrowRight, Clapperboard, Flame, Gauge, MapPinOff, Mountain, Plane, Radio, Waves } from 'lucide-react'
import { SOCIAL } from '../config'
import { SectionHeading, Topo } from './ui'
import RideCalendar from './RideCalendar'

const CHALLENGES = [
  {
    icon: MapPinOff, code: '01 / NAV', title: 'Unmapped Shortcut',
    text: 'Beyond Jiri into Solukhumbu via raw, non-Google-Maps off-road trails normally walked only by trekkers.',
  },
  {
    icon: Waves, code: '02 / TERRAIN', title: 'Suspension Bridges & Raw Terrain',
    text: 'Narrow wire bridges, river crossings, steep rocky climbs, and untouched Nepali villages.',
  },
  {
    icon: Mountain, code: '03 / SUMMIT VIEW', title: 'Everest From Your Saddle',
    text: 'Ride through Salleri and Phaplu up to Taksindu (around 10,000 ft) for direct panoramic views of Mount Everest and its neighbouring peaks.',
  },
  {
    icon: Gauge, code: '04 / 125CC+', title: '125cc+ Open Challenge',
    text: 'Proof that skill and grit matter more than engine size. Open to any well-serviced 125cc+ bike.',
  },
]

const PERKS = [
  { icon: Plane, title: 'Pro Drone Footage', text: 'Personal aerial tracking shots of you riding ridges and suspension bridges.' },
  { icon: Clapperboard, title: 'Copyright-Free Creator Pack', text: "Raw shareable clips from Toruk Macto's cameras so you can grow your own YouTube and Instagram channels." },
  { icon: Radio, title: `Feature on ${SOCIAL.handle}`, text: `Get featured in the official expedition series, in front of an ${SOCIAL.youtubeSubscribers} YouTube community.` },
  { icon: Flame, title: 'Campfire Contests & Grand Prize', text: 'Off-road skill challenges, fire-making, fishing, and acoustic singing nights. Win an Action Camera or Riding Gear.', hot: true },
]

export default function ExpeditionTab({ onClaim }) {
  return (
    <div>
      <SectionHeading kicker="The Challenge" title={<>Not a tour. <span className="text-ember">An expedition.</span></>}>
        Four reasons this ride is unlike anything on your Instagram feed. The route is raw, the terrain is real, and the reward is the highest mountain on Earth.
      </SectionHeading>

      <div className="grid gap-4 sm:grid-cols-2">
        {CHALLENGES.map(({ icon: Icon, code, title, text }, i) => (
          <article key={title} className="glass glow-hover group relative overflow-hidden rounded-2xl p-6 sm:p-7">
            <Topo seed={i + 1} rings={5} className="opacity-60" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-ember/30 bg-ember/10 text-ember transition group-hover:bg-ember group-hover:text-white">
                  <Icon size={22} />
                </span>
                <span className="tag text-glacier/80">{code}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide text-snow">{title}</h3>
              <p className="mt-2 leading-relaxed text-steel">{text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading kicker="Perks & Rewards" title="What every joining rider gets" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map(({ icon: Icon, title, text, hot }) => (
            <article
              key={title}
              className={`glow-hover relative flex flex-col rounded-2xl p-6 ${hot ? 'border border-ember/40 bg-gradient-to-b from-ember/15 to-ember/[0.02]' : 'glass'}`}
            >
              {hot && <span className="tag absolute -top-2.5 right-4 rounded-full bg-ember px-2.5 py-1 text-[0.58rem] text-white">Grand Prize</span>}
              <Icon size={26} className={hot ? 'text-ember' : 'text-glacier'} />
              <h3 className="mt-5 font-display text-xl font-semibold uppercase leading-tight tracking-wide text-snow">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{text}</p>
            </article>
          ))}
        </div>
      </div>

      <RideCalendar />

      <div className="glass relative mt-16 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl p-7 sm:flex-row sm:items-center sm:p-9">
        <Topo seed={4} rings={6} />
        <div className="relative">
          <div className="tag text-ember">Slots are capped</div>
          <p className="mt-2 font-display text-2xl font-semibold uppercase text-snow sm:text-3xl">Small group. Big mountains. Zero passengers.</p>
        </div>
        <button onClick={onClaim} className="btn-ember relative flex shrink-0 items-center gap-2 rounded-xl px-6 py-3.5">
          Apply now <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
