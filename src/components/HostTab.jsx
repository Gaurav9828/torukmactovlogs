import { ArrowUpRight, BadgeCheck, Mail, MapPinned, Mountain, Users } from 'lucide-react'
import { IMAGES, MILESTONE_IMAGES, SOCIAL } from '../config'
import { InstagramIcon, SectionHeading, SmartImg, Topo, YouTubeIcon } from './ui'

const STATS = [
  { v: '10+', k: 'Years riding' },
  { v: '7–8', k: 'Years in the Himalaya' },
  { v: '3', k: 'Years on the GS' },
  { v: SOCIAL.youtubeSubscribers, k: 'YouTube subscribers' },
]

/* SWAP: images for these cards live in src/config.js → MILESTONE_IMAGES */
const MILESTONES = [
  { img: MILESTONE_IMAGES.gs, icon: BadgeCheck, stat: '3 YRS', title: 'BMW R 1250 GS Adventure Kalamata', text: 'Three years of high-altitude flagship touring on the big GS.' },
  { img: MILESTONE_IMAGES.passes, icon: Mountain, stat: '7–8 YRS', title: 'Ladakh, Spiti & Munsiyari', text: 'Seven to eight years of extreme Himalayan pass conquest.' },
  { img: MILESTONE_IMAGES.recon, icon: MapPinned, stat: 'RECON ✓', title: 'Previous Jiri & Solukhumbu Recon', text: 'Successfully mapped the unmapped Everest trail you will ride.' },
  { img: MILESTONE_IMAGES.community, icon: Users, stat: SOCIAL.youtubeSubscribers, title: `${SOCIAL.youtubeSubscribers} YouTube Community`, text: 'Built in two years of raw, unfiltered moto-storytelling.' },
]

export default function HostTab() {
  return (
    <div>
      <SectionHeading kicker="Your Host" title={<>Ride with <span className="text-ember">Toruk Macto</span></>} />

      <div className="glass relative grid overflow-hidden rounded-3xl lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[320px] lg:min-h-full">
          {/* SWAP: host photo lives in src/config.js → IMAGES.hostPortrait */}
          <SmartImg src={IMAGES.hostPortrait} alt="Toruk Macto in the Himalaya" className="absolute inset-0 h-full w-full object-cover" label="Host photo" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-coal" />
          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-glacier" />
            <span className="tag text-[0.6rem] text-snow">BMW R 1250 GSA · Kalamata</span>
          </div>
        </div>

        <div className="relative p-7 sm:p-10">
          <Topo seed={5} rings={6} />
          <div className="relative">
            <div className="flex items-center gap-2">
              <h3 className="font-display text-4xl font-bold uppercase tracking-wide text-snow">Toruk Macto</h3>
              <BadgeCheck className="text-glacier" size={24} />
            </div>
            <div className="tag mt-1 text-steel">{SOCIAL.handle} · Expedition Lead</div>

            <p className="mt-6 leading-relaxed text-steel">
              Over a decade on two wheels and 7–8 years spent mastering extreme Himalayan terrain. For the past three years Toruk Macto has piloted a{' '}
              <span className="text-snow">BMW R 1250 GS Adventure Kalamata</span> across the toughest passes in the range, and built{' '}
              <span className="text-snow">Toruk Macto Vlogs</span> into an {SOCIAL.youtubeSubscribers} organic YouTube community in just two years.
            </p>
            <p className="mt-3 leading-relaxed text-steel">This route was not found online. It was scouted, ridden and filmed first, and now it is open to a handful of riders.</p>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STATS.map(({ v, k }) => (
                <div key={k} className="rounded-xl border border-white/[0.08] bg-ink/50 p-3">
                  <div className="font-mono text-xl font-semibold text-glacier">{v}</div>
                  <div className="mt-1 text-[0.72rem] leading-tight text-steel">{k}</div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={SOCIAL.playlistUrl} target="_blank" rel="noreferrer" className="group flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#FF0033]/10 p-3.5 transition hover:border-[#FF0033]/60">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#FF0033] text-white"><YouTubeIcon size={20} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm uppercase tracking-wide text-snow">Solukhumbu Ride Playlist</span>
                  <span className="tag text-[0.6rem] text-steel">{SOCIAL.youtubeSubscribers} subscribers</span>
                </span>
                <ArrowUpRight size={18} className="text-steel transition group-hover:text-snow" />
              </a>
              <a href={SOCIAL.instagramUrl} target="_blank" rel="noreferrer" className="group flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-gradient-to-r from-[#f58529]/10 via-[#dd2a7b]/10 to-[#8134af]/10 p-3.5 transition hover:border-[#dd2a7b]/60">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white"><InstagramIcon size={20} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm uppercase tracking-wide text-snow">{SOCIAL.handle}</span>
                  <span className="tag text-[0.6rem] text-steel">{SOCIAL.instagramFollowers ? `${SOCIAL.instagramFollowers} followers` : 'Follow on Instagram'}</span>
                </span>
                <ArrowUpRight size={18} className="text-steel transition group-hover:text-snow" />
              </a>
            </div>
            <a href={`mailto:${SOCIAL.email}`} className="mt-3 inline-flex items-center gap-2 text-sm text-steel transition hover:text-glacier">
              <Mail size={16} /> {SOCIAL.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <SectionHeading kicker="Milestones" title="Proof, not promises" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map(({ img, icon: Icon, stat, title, text }) => (
            <article key={title} className="glass glow-hover group relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/5] overflow-hidden">
                <SmartImg src={img} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" label="Milestone photo" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span className="absolute left-4 top-4 rounded-md bg-ink/70 px-2 py-1 font-mono text-xs font-semibold text-glacier backdrop-blur">{stat}</span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <Icon size={20} className="text-ember" />
                  <h3 className="mt-3 font-display text-xl font-semibold uppercase leading-tight tracking-wide text-snow">{title}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-steel">{text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
