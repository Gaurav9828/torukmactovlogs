import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AlertTriangle, ArrowRight, Check, Loader2, Lock } from 'lucide-react'
import { GOOGLE_FORM } from '../config'
import { EXPERIENCE, HUBS, OWNERSHIP } from '../data'
import PassModal from './PassModal'
import { Topo } from './ui'

const EMPTY = {
  name: '', age: '', phone: '', instagram: '', hub: '', bike: '', cc: '', ownership: '', experience: '',
  docs: false, gear: false, budget: false,
}

const CONFIRMS = [
  { key: 'docs', text: 'I have a valid RC & Driving Licence (plus Nepal border ID)' },
  { key: 'gear', text: 'I own full riding gear (Helmet, Jacket + Winter Liner, Knee & Elbow Guards) & Puncture/Toolkit' },
  { key: 'budget', text: 'I understand the personal trip budget is ₹15,000–₹30,000 and the joining fee is ₹4,999 (50% advance)' },
]

const FIELD_NAMES = {
  name: 'full name', age: 'age', phone: 'WhatsApp number', instagram: 'Instagram handle', hub: 'joining point',
  bike: 'bike model', cc: 'engine cc', ownership: 'bike ownership', experience: 'riding experience',
}

function makeId() {
  const a = new Uint32Array(1)
  crypto.getRandomValues(a)
  return `TMX-SOLU-${a[0].toString(36).toUpperCase().slice(0, 5).padStart(5, '0')}`
}

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Enter your full name'
  const age = Number(f.age)
  if (!f.age) e.age = 'Required'
  else if (age < 18 || age > 75) e.age = 'Riders must be 18+'
  const digits = f.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid WhatsApp number'
  if (f.instagram && !/^@?[A-Za-z0-9._]{1,30}$/.test(f.instagram.trim())) e.instagram = 'Letters, numbers, . and _ only'
  if (!f.hub) e.hub = 'Choose a joining point'
  if (f.bike.trim().length < 2) e.bike = 'Enter your bike model'
  const cc = Number(f.cc)
  if (!f.cc) e.cc = 'Required'
  else if (cc < 125) e.cc = 'Below 125cc'
  if (!f.ownership) e.ownership = 'Required'
  if (!f.experience) e.experience = 'Required'
  return e
}

function Label({ n, children, error, show }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <label className="flex items-center gap-2 text-sm font-medium text-snow">
        {n && <span className="font-mono text-[0.65rem] text-ember">{n}</span>}
        {children}
      </label>
      {show && error && <span className="text-xs text-ember">{error}</span>}
    </div>
  )
}

function Choice({ options, value, onChange, cols = 2 }) {
  return (
    <div className={`grid gap-2 ${cols === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'}`}>
      {options.map((o) => {
        const v = typeof o === 'string' ? o : o.value
        const label = typeof o === 'string' ? o : o.label
        const on = value === v
        return (
          <button
            type="button"
            key={v}
            onClick={() => onChange(v)}
            aria-pressed={on}
            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-sm transition ${on ? 'border-ember bg-ember/10 text-snow' : 'border-white/10 bg-ink/50 text-steel hover:border-white/25'}`}
          >
            <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${on ? 'border-ember bg-ember' : 'border-white/30'}`}>
              {on && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
            </span>
            {label}
          </button>
        )
      })}
    </div>
  )
}

async function sendToGoogleForm(data) {
  if (!GOOGLE_FORM.formId) return
  const body = new URLSearchParams()
  Object.entries(GOOGLE_FORM.fields).forEach(([key, entry]) => body.append(entry, data[key] ?? ''))
  try {
    await fetch(`https://docs.google.com/forms/d/e/${GOOGLE_FORM.formId}/formResponse`, { method: 'POST', mode: 'no-cors', body })
  } catch {
    /* The pass and WhatsApp/DM follow-up still work if this fails. */
  }
}

export default function Registration() {
  const [f, setF] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [tried, setTried] = useState(false)
  const [sending, setSending] = useState(false)
  const [pass, setPass] = useState(null)

  const errors = useMemo(() => validate(f), [f])
  const confirmsOk = f.docs && f.gear && f.budget
  const canSubmit = Object.keys(errors).length === 0 && confirmsOk
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e?.target ? e.target.value : e }))
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))
  const show = (k) => tried || touched[k]
  const ccLow = f.cc !== '' && Number(f.cc) > 0 && Number(f.cc) < 125

  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (!canSubmit) {
      document.querySelector('[data-invalid="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSending(true)
    const data = {
      ...f,
      applicationId: makeId(),
      instagram: f.instagram ? '@' + f.instagram.trim().replace(/^@/, '') : '',
      submittedAt: new Date().toISOString(),
    }
    await sendToGoogleForm(data)
    setSending(false)
    setPass(data)
  }

  const reset = () => {
    setPass(null)
    setF(EMPTY)
    setTouched({})
    setTried(false)
  }

  const progress = [
    !errors.name && !errors.age && !errors.phone && !errors.instagram,
    !errors.hub && !errors.bike && !errors.cc && !errors.ownership && !errors.experience,
    confirmsOk,
  ]

  return (
    <section id="register" className="relative scroll-mt-28 overflow-hidden border-t border-white/[0.06] bg-coal py-20 sm:py-28">
      <Topo seed={6} />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-3 flex items-center gap-3"><span className="h-px w-8 bg-ember" /><span className="tag text-ember">Rider Application</span></div>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.92] text-snow sm:text-6xl">
            Claim your <span className="text-ember">slot</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-steel">
            Two minutes. Three sections. Get your Expedition Pass instantly, then send it to {` `}
            <span className="text-snow">@torukmactovlogs</span> on WhatsApp or Instagram to lock your seat with the ₹2,500 advance.
          </p>

          <ol className="mt-8 space-y-3">
            {['Rider details', 'Machine & experience', 'Readiness pledge'].map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className={`grid h-8 w-8 place-items-center rounded-full border font-mono text-xs transition ${progress[i] ? 'border-emerald-400 bg-emerald-400 text-ink' : 'border-white/15 text-steel'}`}>
                  {progress[i] ? <Check size={15} strokeWidth={3} /> : `0${i + 1}`}
                </span>
                <span className={`font-display uppercase tracking-wide ${progress[i] ? 'text-snow' : 'text-steel'}`}>{s}</span>
              </li>
            ))}
          </ol>

          <div className="glass mt-8 flex items-center gap-3 rounded-xl p-4">
            <Lock size={18} className="shrink-0 text-glacier" />
            <p className="text-sm text-steel">No payment on this page. Your details go only to the expedition team.</p>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="glass rounded-3xl p-5 sm:p-8">
          {/* 01 Rider */}
          <fieldset>
            <legend className="mb-5 flex items-center gap-3"><span className="font-mono text-xs text-glacier">01</span><span className="font-display text-xl uppercase tracking-wide text-snow">Rider details</span></legend>
            <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
              <div data-invalid={show('name') && !!errors.name}>
                <Label n="1A" error={errors.name} show={show('name')}>Full name</Label>
                <input className="field" value={f.name} onChange={set('name')} onBlur={blur('name')} placeholder="As on your Driving Licence" autoComplete="name" />
              </div>
              <div data-invalid={show('age') && !!errors.age}>
                <Label n="1B" error={errors.age} show={show('age')}>Age</Label>
                <input className="field" type="number" inputMode="numeric" min="18" max="75" value={f.age} onChange={set('age')} onBlur={blur('age')} placeholder="24" />
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div data-invalid={show('phone') && !!errors.phone}>
                <Label n="2A" error={errors.phone} show={show('phone')}>Phone / WhatsApp</Label>
                <input className="field" type="tel" inputMode="tel" value={f.phone} onChange={set('phone')} onBlur={blur('phone')} placeholder="+91 98XXX XXXXX" autoComplete="tel" />
              </div>
              <div data-invalid={show('instagram') && !!errors.instagram}>
                <Label n="2B" error={errors.instagram} show={show('instagram')}>Instagram handle <span className="text-xs font-normal text-steel">(optional)</span></Label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-steel">@</span>
                  <input className="field pl-8" value={f.instagram.replace(/^@/, '')} onChange={set('instagram')} onBlur={blur('instagram')} placeholder="username" autoCapitalize="none" autoCorrect="off" />
                </div>
              </div>
            </div>
            <div className="mt-4" data-invalid={show('hub') && !!errors.hub}>
              <Label n="3" error={errors.hub} show={show('hub')}>City / joining point</Label>
              <Choice options={HUBS} value={f.hub} onChange={(v) => { set('hub')(v); blur('hub')() }} cols={2} />
            </div>
          </fieldset>

          <div className="my-8 h-px bg-white/[0.06]" />

          {/* 02 Machine */}
          <fieldset>
            <legend className="mb-5 flex items-center gap-3"><span className="font-mono text-xs text-glacier">02</span><span className="font-display text-xl uppercase tracking-wide text-snow">Machine & experience</span></legend>
            <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
              <div data-invalid={show('bike') && !!errors.bike}>
                <Label n="4A" error={errors.bike} show={show('bike')}>Motorcycle model</Label>
                <input className="field" value={f.bike} onChange={set('bike')} onBlur={blur('bike')} placeholder="e.g. Himalayan 450, Xpulse 200" />
              </div>
              <div data-invalid={show('cc') && !!errors.cc}>
                <Label n="4B" error={ccLow ? null : errors.cc} show={show('cc')}>Engine cc</Label>
                <input className={`field font-mono ${ccLow ? 'border-ember' : ''}`} type="number" inputMode="numeric" min="50" value={f.cc} onChange={set('cc')} onBlur={blur('cc')} placeholder="200" />
              </div>
            </div>
            {ccLow && (
              <div role="alert" className="fade-up mt-3 flex items-start gap-2.5 rounded-xl border border-ember/50 bg-ember/10 p-3.5 text-sm text-ember">
                <AlertTriangle size={18} className="mt-0.5 shrink-0" />
                <span><strong className="font-semibold">{f.cc}cc is below the 125cc minimum.</strong> The unmapped climbs need at least a well-serviced 125cc machine, so this bike is not eligible.</span>
              </div>
            )}
            <div className="mt-4" data-invalid={show('ownership') && !!errors.ownership}>
              <Label n="5" error={errors.ownership} show={show('ownership')}>Bike ownership</Label>
              <Choice options={OWNERSHIP} value={f.ownership} onChange={(v) => { set('ownership')(v); blur('ownership')() }} />
            </div>
            <div className="mt-4" data-invalid={show('experience') && !!errors.experience}>
              <Label n="6" error={errors.experience} show={show('experience')}>Riding experience</Label>
              <Choice options={EXPERIENCE} value={f.experience} onChange={(v) => { set('experience')(v); blur('experience')() }} />
            </div>
          </fieldset>

          <div className="my-8 h-px bg-white/[0.06]" />

          {/* 03 Readiness */}
          <fieldset data-invalid={tried && !confirmsOk}>
            <legend className="mb-5 flex items-center gap-3"><span className="font-mono text-xs text-glacier">03</span><span className="font-display text-xl uppercase tracking-wide text-snow">Readiness pledge</span></legend>
            <div className="space-y-2.5">
              {CONFIRMS.map(({ key, text }) => {
                const on = f[key]
                return (
                  <button
                    type="button"
                    key={key}
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => setF((s) => ({ ...s, [key]: !s[key] }))}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${on ? 'border-emerald-400/40 bg-emerald-400/[0.07]' : tried ? 'border-ember/40 bg-ember/[0.04]' : 'border-white/10 bg-ink/50 hover:border-white/25'}`}
                  >
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${on ? 'border-emerald-400 bg-emerald-400 text-ink' : 'border-white/30'}`}>
                      {on && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className={`text-sm leading-relaxed ${on ? 'text-snow' : 'text-steel'}`}>{text}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <button type="submit" disabled={!canSubmit || sending} className="btn-ember mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-4 text-lg">
            {sending ? <><Loader2 size={20} className="animate-spin" /> Generating pass…</> : <>Submit application & get my pass <ArrowRight size={20} /></>}
          </button>
          {!canSubmit && (
            <p className="mt-3 text-center text-xs text-steel">
              {ccLow
                ? 'A 125cc+ motorcycle is required to apply.'
                : Object.keys(errors).length
                  ? `Still needed: ${Object.keys(errors).map((k) => FIELD_NAMES[k]).join(', ')}`
                  : 'Tick all three readiness pledges to unlock submit.'}
            </p>
          )}
        </form>
      </div>

      {pass && createPortal(<PassModal data={pass} onClose={reset} />, document.body)}
    </section>
  )
}
