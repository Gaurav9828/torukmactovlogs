import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AlertTriangle, ArrowRight, CalendarDays, Check, Gift, Loader2, Lock, Users } from 'lucide-react'
import { submitApplication } from '../sheet'
import { EXPERIENCE, FEE, HUBS, OWNERSHIP, PAYMENT_STATUS, REFERRAL, RIDE, registrationOpen, rupee } from '../data'
import { QrCard } from './Payment'
import PassModal from './PassModal'
import { Topo } from './ui'

const EMPTY = {
  name: '', age: '', phone: '', instagram: '', hub: '', bike: '', cc: '', ownership: '', experience: '', payment: '', utr: '', refSource: '', refId: '',
  docs: false, gear: false, budget: false,
}

const CONFIRMS = [
  { key: 'docs', text: 'I have a valid RC & Driving Licence (plus Nepal border ID)' },
  { key: 'gear', text: 'I own full riding gear (Helmet, Jacket + Winter Liner, Knee & Elbow Guards) & Puncture/Toolkit' },
  { key: 'budget', text: `I understand the personal trip budget is ₹15,000–₹30,000 and the joining fee is ${rupee(FEE.total)}${FEE.original ? ' (launch offer)' : ''}, with a 50% advance` },
]

const FIELD_NAMES = {
  name: 'full name', age: 'age', phone: 'phone number', instagram: 'Instagram handle', hub: 'joining point',
  bike: 'bike model', cc: 'engine cc', ownership: 'bike ownership', experience: 'riding experience',
  payment: 'payment status', utr: 'UPI reference',
  refSource: 'where you heard about the ride', refId: 'referrer ID',
}

const refOf = (v) => REFERRAL.sources.find((s) => s.value === v)
const REF_REWARD = Math.round((FEE.total * REFERRAL.percent) / 100)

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
  if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid phone number'
  if (f.instagram && !/^@?[A-Za-z0-9._]{1,30}$/.test(f.instagram.trim())) e.instagram = 'Letters, numbers, . and _ only'
  if (!f.hub) e.hub = 'Choose a joining point'
  if (!f.refSource) e.refSource = 'Required'
  else {
    const id = f.refId.trim().replace(/^@/, '')
    if (id.length < 2) e.refId = 'Required'
    else if (refOf(f.refSource)?.at && !/^[A-Za-z0-9._-]{2,50}$/.test(id)) e.refId = 'Letters, numbers, . _ and - only'
    else if (id.length > 120) e.refId = 'Too long'
  }
  if (f.bike.trim().length < 2) e.bike = 'Enter your bike model'
  const cc = Number(f.cc)
  if (!f.cc) e.cc = 'Required'
  else if (cc < 125) e.cc = 'Below 125cc'
  if (!f.ownership) e.ownership = 'Required'
  if (!f.experience) e.experience = 'Required'
  if (!f.payment) e.payment = 'Required'
  if (f.utr && !/^[A-Za-z0-9]{6,30}$/.test(f.utr.trim())) e.utr = 'Letters and numbers only'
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
    <div className={`grid gap-2 ${cols === 4 ? 'grid-cols-2 sm:grid-cols-4' : cols === 3 ? 'grid-cols-1 sm:grid-cols-3' : cols === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'}`}>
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

export function SlotMeter({ slots }) {
  if (!slots || !slots.total) return null
  const full = slots.available <= 0
  const pct = Math.min(100, Math.round((slots.confirmed / slots.total) * 100))
  return (
    <div className={`mt-8 rounded-2xl border p-5 ${full ? 'border-ember/50 bg-ember/10' : 'glass'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users size={18} className={full ? 'text-ember' : 'text-glacier'} />
          <span className="tag text-steel">Live rider slots</span>
        </div>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-ink/50 p-3"><div className="font-mono text-2xl font-semibold text-snow">{slots.total}</div><div className="tag text-[0.55rem] text-steel">Total</div></div>
        <div className="rounded-xl bg-ink/50 p-3"><div className="font-mono text-2xl font-semibold text-emerald-400">{slots.confirmed}</div><div className="tag text-[0.55rem] text-steel">Confirmed</div></div>
        <div className="rounded-xl bg-ink/50 p-3"><div className={`font-mono text-2xl font-semibold ${full ? 'text-ember' : 'text-glacier'}`}>{slots.available}</div><div className="tag text-[0.55rem] text-steel">Available</div></div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
        <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-ember transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-3 text-sm text-steel">
        {full ? <><span className="font-semibold text-ember">All slots are confirmed.</span> Apply now to join the waitlist.</> : slots.available <= 3 ? <><span className="font-semibold text-ember">Only {slots.available} left.</span> Slots are confirmed in order of advance payment.</> : 'Slots are confirmed in order of advance payment.'}
      </p>
    </div>
  )
}

export default function Registration({ slots, onSlots }) {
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
    if (!registrationOpen()) return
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
      utr: f.payment === 'Yet to pay' ? '' : f.utr.trim(),
      refId: refOf(f.refSource)?.at ? '@' + f.refId.trim().replace(/^@/, '') : f.refId.trim(),
      submittedAt: new Date().toISOString(),
    }
    const result = await submitApplication(data)
    if (result.total !== undefined) onSlots?.({ total: result.total, confirmed: result.confirmed, pending: result.pending, available: result.available })
    setSending(false)
    setPass({ ...data, status: result.status || (slots && slots.available <= 0 ? 'Waitlist' : 'Pending'), saved: result.ok && !result.skipped, saveFailed: !result.ok })
  }

  const reset = () => {
    setPass(null)
    setF(EMPTY)
    setTouched({})
    setTried(false)
  }

  const progress = [
    !errors.name && !errors.age && !errors.phone && !errors.instagram && !errors.refSource && !errors.refId,
    !errors.hub && !errors.bike && !errors.cc && !errors.ownership && !errors.experience,
    !errors.payment && !errors.utr,
    confirmsOk,
  ]

  return (
    <section id="register" className="relative overflow-hidden border-t border-white/[0.06] bg-coal py-20 sm:py-28">
      <Topo seed={6} />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-3 flex items-center gap-3"><span className="h-px w-8 bg-ember" /><span className="tag text-ember">Rider Application</span></div>
          <h2 className="font-display text-5xl font-bold uppercase leading-[0.92] text-snow sm:text-6xl">
            Claim your <span className="text-ember">slot</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-steel">
            Two minutes. Four sections. Pay by UPI, get your Expedition Pass instantly, then send it to{' '}
            <span className="text-snow">@torukmactovlogs</span> on Instagram or by email. Your seat is locked once the {rupee(FEE.advance)} advance is verified.
          </p>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-amber-400/50 bg-amber-400/10 p-4">
              <div className="tag flex items-center gap-1.5 text-[0.6rem] text-amber-300"><CalendarDays size={13} /> Last date to register</div>
              <div className="mt-1 font-display text-xl font-semibold uppercase text-snow">{RIDE.regCloseLabel}</div>
            </div>
            <div className="rounded-xl border border-ember/50 bg-ember/10 p-4">
              <div className="tag flex items-center gap-1.5 text-[0.6rem] text-ember"><CalendarDays size={13} /> Ride starts</div>
              <div className="mt-1 font-display text-xl font-semibold uppercase text-snow">{RIDE.startLabel}</div>
            </div>
          </div>

          <ol className="mt-8 space-y-3">
            {['Rider details', 'Machine & experience', 'Payment', 'Readiness pledge'].map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className={`grid h-8 w-8 place-items-center rounded-full border font-mono text-xs transition ${progress[i] ? 'border-emerald-400 bg-emerald-400 text-ink' : 'border-white/15 text-steel'}`}>
                  {progress[i] ? <Check size={15} strokeWidth={3} /> : `0${i + 1}`}
                </span>
                <span className={`font-display uppercase tracking-wide ${progress[i] ? 'text-snow' : 'text-steel'}`}>{s}</span>
              </li>
            ))}
          </ol>

          <SlotMeter slots={slots} />

          <div className="glass mt-8 flex items-center gap-3 rounded-xl p-4">
            <Lock size={18} className="shrink-0 text-glacier" />
            <p className="text-sm text-steel">Payments go straight to Toruk Macto's UPI. Slots are confirmed once the payment is verified. Your details go only to the expedition team.</p>
          </div>
        </div>

        {!registrationOpen() ? (
          <div className="glass flex flex-col items-start gap-4 self-start rounded-3xl p-6 sm:p-8">
            <div className="tag flex items-center gap-2 text-amber-300"><CalendarDays size={15} /> Registration closed</div>
            <h3 className="font-display text-3xl font-semibold uppercase text-snow">Applications closed on {RIDE.regCloseLabel}</h3>
            <p className="text-steel">The ride flags off on {RIDE.startLabel}. Follow <span className="text-snow">@torukmactovlogs</span> on Instagram to hear about the next expedition.</p>
          </div>
        ) : (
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
                <Label n="2A" error={errors.phone} show={show('phone')}>Phone number</Label>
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
              <Label n="3A" error={errors.hub} show={show('hub')}>City / joining point</Label>
              <Choice options={HUBS} value={f.hub} onChange={(v) => { set('hub')(v); blur('hub')() }} cols={2} />
            </div>
            <div className="mt-4" data-invalid={show('refSource') && !!errors.refSource}>
              <Label n="3B" error={errors.refSource} show={show('refSource')}>Where did you hear about this ride?</Label>
              <Choice options={REFERRAL.sources} value={f.refSource} onChange={(v) => { setF((s) => ({ ...s, refSource: v, refId: '' })); blur('refSource')() }} cols={4} />
            </div>
            {f.refSource && (
              <div className="fade-up mt-4" data-invalid={show('refId') && !!errors.refId}>
                <Label n="3C" error={errors.refId} show={show('refId')}>{refOf(f.refSource).idLabel}</Label>
                <div className="relative">
                  {refOf(f.refSource).at && <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-steel">@</span>}
                  <input className={`field ${refOf(f.refSource).at ? 'pl-8' : ''}`} value={refOf(f.refSource).at ? f.refId.replace(/^@/, '') : f.refId} onChange={set('refId')} onBlur={blur('refId')} placeholder={refOf(f.refSource).placeholder} autoCapitalize="none" autoCorrect="off" />
                </div>
                <p className="mt-2 flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.06] p-3 text-xs leading-relaxed text-emerald-300">
                  <Gift size={15} className="mt-px shrink-0" />
                  <span><strong className="font-semibold">Referral reward:</strong> the {f.refSource === 'Others' ? 'person' : 'ID'} you enter gets {REFERRAL.percent}% of the joining fee ({rupee(REF_REWARD)}) back after the ride is completed.</span>
                </p>
              </div>
            )}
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

          {/* 03 Payment */}
          <fieldset>
            <legend className="mb-2 flex items-center gap-3"><span className="font-mono text-xs text-glacier">03</span><span className="font-display text-xl uppercase tracking-wide text-snow">Payment</span></legend>
            <p className="mb-4 text-sm text-steel">
              Pay the {rupee(FEE.advance)} advance to lock your slot, or the full {rupee(FEE.total)} launch-offer fee in one go. Pick an option to see its UPI QR. You can also apply first and pay after.
            </p>
            <div data-invalid={show('payment') && !!errors.payment}>
              <Label n="7" error={errors.payment} show={show('payment')}>Payment status</Label>
              <Choice options={PAYMENT_STATUS} value={f.payment} onChange={(v) => { set('payment')(v); blur('payment')() }} cols={3} />
            </div>
            {f.payment === 'Paid advance' && <div className="mt-5"><QrCard key="advance" kind="advance" note="Haven't paid yet? Scan to pay now." /></div>}
            {f.payment === 'Paid full' && <div className="mt-5"><QrCard key="full" kind="full" note="Haven't paid yet? Scan to pay now." /></div>}
            {f.payment === 'Yet to pay' && (
              <p className="fade-up mt-4 rounded-xl border border-white/10 bg-ink/50 p-3.5 text-sm text-steel">
                No problem. Your Expedition Pass will show the QR to pay the advance or the full fee whenever you're ready.
              </p>
            )}
            {f.payment && f.payment !== 'Yet to pay' && (
              <div className="fade-up mt-4" data-invalid={show('utr') && !!errors.utr}>
                <Label n="7B" error={errors.utr} show={show('utr')}>UPI reference / UTR no. <span className="text-xs font-normal text-steel">(optional, speeds up confirmation)</span></Label>
                <input className="field font-mono" value={f.utr} onChange={set('utr')} onBlur={blur('utr')} placeholder="12-digit number from your UPI app" inputMode="text" autoCapitalize="characters" />
              </div>
            )}
          </fieldset>

          <div className="my-8 h-px bg-white/[0.06]" />

          {/* 04 Readiness */}
          <fieldset data-invalid={tried && !confirmsOk}>
            <legend className="mb-5 flex items-center gap-3"><span className="font-mono text-xs text-glacier">04</span><span className="font-display text-xl uppercase tracking-wide text-snow">Readiness pledge</span></legend>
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
          <p className="mt-3 text-center text-xs text-amber-200">Registration closes {RIDE.regCloseLabel}. The ride starts {RIDE.startLabel}.</p>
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
        )}
      </div>

      {pass && createPortal(<PassModal data={pass} onClose={reset} />, document.body)}
    </section>
  )
}
