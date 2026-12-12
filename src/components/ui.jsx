import { useMemo, useState } from 'react'
import { ImageOff } from 'lucide-react'

/* Procedural topographic contour lines, used as a subtle background texture. */
export function Topo({ className = '', seed = 1, rings = 9, color = 'rgba(148,163,184,0.09)' }) {
  const paths = useMemo(() => {
    const out = []
    const centers = [
      [260 + seed * 40, 220],
      [780 - seed * 30, 420],
    ]
    centers.forEach(([cx, cy], ci) => {
      for (let r = 1; r <= rings; r++) {
        const base = r * 34
        let d = ''
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * Math.PI * 2
          const wob =
            1 +
            0.16 * Math.sin(3 * t + seed + ci) +
            0.09 * Math.sin(5 * t + r * 0.6 + ci * 2) +
            0.05 * Math.cos(7 * t + seed * 1.7)
          const x = cx + Math.cos(t) * base * 1.35 * wob
          const y = cy + Math.sin(t) * base * wob
          d += `${a ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
        }
        out.push(d + 'Z')
      }
    })
    return out
  }, [seed, rings])
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={color} strokeWidth={i % 4 === 0 ? 1.4 : 0.8} />
      ))}
    </svg>
  )
}

/* Image with an optional backup photo. `src` is a URL, or { src, fallback } from
   config.js. If every photo fails, it shows a branded tile (or calls onMissing). */
export function SmartImg({ src, alt, className = '', label, onMissing }) {
  const list = (src && typeof src === 'object' ? [src.src, src.fallback] : [src]).filter(Boolean)
  const [idx, setIdx] = useState(0)
  const failed = idx >= list.length
  const fail = () => {
    if (idx + 1 >= list.length) onMissing?.()
    setIdx((i) => i + 1)
  }
  if (failed) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-coal via-ink to-[#1b1f2b] ${className}`}>
        <Topo seed={3} rings={6} />
        <div className="relative flex flex-col items-center gap-2 text-steel/70">
          <ImageOff size={22} />
          <span className="tag">{label || 'Add photo'}</span>
        </div>
      </div>
    )
  }
  return <img src={list[idx]} alt={alt} loading="lazy" decoding="async" onError={fail} className={className} />
}

export function SectionHeading({ kicker, title, children, align = 'left' }) {
  return (
    <div className={`mb-10 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {kicker && (
        <div className={`mb-3 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-ember" />
          <span className="tag text-ember">{kicker}</span>
        </div>
      )}
      <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-snow sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-steel sm:text-lg">{children}</p>}
    </div>
  )
}

export function DifficultyBars({ level, max = 5 }) {
  return (
    <div className="flex items-end gap-1" aria-label={`Difficulty ${level} of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`w-2 rounded-sm ${i < level ? (level >= 5 ? 'bg-ember' : level >= 3 ? 'bg-amber-400' : 'bg-glacier') : 'bg-white/10'}`}
          style={{ height: 6 + i * 3 }}
        />
      ))}
    </div>
  )
}

/* Brand marks (Lucide no longer ships brand logos). */
export function YouTubeIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  )
}

export function InstagramIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function WhatsAppIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}
