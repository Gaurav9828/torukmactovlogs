import { useEffect, useState } from 'react'
import { Check, Copy, Mountain, X } from 'lucide-react'
import { SOCIAL } from '../config'
import { FEE, HUBS, ITINERARY, RIDE, rupee } from '../data'
import { Mail } from 'lucide-react'
import { InstagramIcon, Topo } from './ui'
import { QrPicker } from './Payment'

function buildMessage(d) {
  return [
    '🏔️ TORUK MACTO · SOLUKHUMBU EXPEDITION',
    'Rider application',
    '',
    `Application ID: ${d.applicationId}`,
    `Name: ${d.name} (${d.age})`,
    `Phone: ${d.phone}`,
    d.instagram ? `Instagram: ${d.instagram}` : null,
    `Joining point: ${d.hub}`,
    d.refSource ? `Heard from: ${d.refSource} · ${d.refId}` : null,
    `Ride: Delhi flag-off ${RIDE.startLabel} (Gorakhpur joins ${RIDE.joinShort}), Taksindu ${RIDE.endShort}`,
    `Bike: ${d.bike} · ${d.cc}cc`,
    `Ownership: ${d.ownership}`,
    `Experience: ${d.experience}`,
    `Payment: ${d.payment}${d.utr ? ` (UPI ref ${d.utr})` : ''}`,
    '',
    '✅ RC, DL & Nepal border ID ready',
    '✅ Full riding gear + puncture/toolkit',
    `✅ Budget ₹15,000–₹30,000 & joining fee ${rupee(FEE.total)}${FEE.original ? ' (launch offer)' : ''} understood`,
    '',
    d.payment === 'Yet to pay'
      ? `I'll pay the ${rupee(FEE.advance)} advance by UPI shortly to lock my slot.`
      : 'Sending my payment screenshot next. Please verify and confirm my slot.',
  ]
    .filter((l) => l !== null)
    .join('\n')
}

export default function PassModal({ data, onClose }) {
  const [copied, setCopied] = useState(false)
  const hub = HUBS.find((h) => h.value === data.hub)
  const plan = hub?.option ? ITINERARY[hub.option] : null
  const message = buildMessage(data)
  const mailUrl = `mailto:${SOCIAL.email}?subject=${encodeURIComponent(`Solukhumbu expedition application · ${data.applicationId}`)}&body=${encodeURIComponent(message)}`

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = message
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  /* Instagram DMs cannot be pre-filled, so copy the details first. */
  const openInstagram = () => {
    copy()
    window.open(SOCIAL.instagramDm, '_blank', 'noopener')
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto bg-ink/90 p-0 backdrop-blur-md sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="pass-title">
      <div className="fade-up relative my-0 w-full max-w-lg sm:my-8">
        <button onClick={onClose} className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-ink/60 text-snow backdrop-blur transition hover:bg-ink" aria-label="Close">
          <X size={18} />
        </button>

        {/* The pass */}
        <div className="relative overflow-hidden rounded-t-3xl border border-white/10 bg-gradient-to-br from-[#1a1410] via-coal to-ink sm:rounded-3xl">
          <Topo seed={7} rings={8} color="rgba(255,90,31,0.12)" />
          <div className="relative p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Mountain size={18} className="text-ember" />
              <span className="tag text-ember">Expedition pass · Solukhumbu</span>
            </div>
            <h3 id="pass-title" className="mt-4 font-display text-3xl font-bold uppercase leading-none text-snow sm:text-4xl">Application received</h3>
            <p className="mt-2 text-sm text-steel">
              {data.status === 'Waitlist' ? `All slots are confirmed right now, ${data.name.split(' ')[0]}, so you're on the waitlist.` : `Welcome to the shortlist, ${data.name.split(' ')[0]}.`} One step left: send this to {SOCIAL.handle} on Instagram or by email.
            </p>
            {data.saveFailed && (
              <p className="mt-3 rounded-lg border border-ember/40 bg-ember/10 px-3 py-2 text-xs text-ember">We couldn't save your application online. Please send it by Instagram DM or email below so it isn't lost.</p>
            )}

            <div className="mt-6 rounded-2xl border border-ember/40 bg-ember/[0.08] p-4">
              <div className="tag text-[0.6rem] text-steel">Rider application ID</div>
              <div className="mt-1 flex items-center justify-between gap-3">
                <span className="whitespace-nowrap font-mono text-xl font-semibold tracking-wider text-ember sm:text-3xl">{data.applicationId}</span>
                <span className="tag shrink-0 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-[0.55rem] text-amber-300">{data.status === 'Waitlist' ? 'Waitlist' : 'Pending review'}</span>
              </div>
            </div>
          </div>

          {/* Perforation */}
          <div className="relative flex items-center">
            <span className="absolute -left-3 h-6 w-6 rounded-full bg-ink" />
            <span className="mx-5 h-px flex-1 border-t-2 border-dashed border-white/15" />
            <span className="absolute -right-3 h-6 w-6 rounded-full bg-ink" />
          </div>

          <dl className="relative grid grid-cols-2 gap-x-4 gap-y-4 p-6 text-sm sm:p-8">
            <div className="col-span-2">
              <dt className="tag text-[0.58rem] text-steel">Starting hub</dt>
              <dd className="mt-1 font-display text-lg uppercase tracking-wide text-snow">{data.hub}</dd>
              {plan && <dd className="font-mono text-xs text-glacier">Starts {plan.starts} · {plan.days.length} days · Taksindu {RIDE.endShort}</dd>}
            </div>
            <div>
              <dt className="tag text-[0.58rem] text-steel">Machine</dt>
              <dd className="mt-1 text-snow">{data.bike}</dd>
              <dd className="font-mono text-xs text-glacier">{data.cc}cc</dd>
            </div>
            <div>
              <dt className="tag text-[0.58rem] text-steel">Experience</dt>
              <dd className="mt-1 text-snow">{data.experience}</dd>
            </div>
            {data.refSource && (
              <div className="col-span-2">
                <dt className="tag text-[0.58rem] text-steel">Referred via {data.refSource}</dt>
                <dd className="mt-1 break-all text-snow">{data.refId}</dd>
              </div>
            )}
            <div>
              <dt className="tag text-[0.58rem] text-steel">Payment</dt>
              <dd className={`mt-1 font-display text-base uppercase tracking-wide ${data.payment === 'Yet to pay' ? 'text-amber-300' : 'text-emerald-400'}`}>{data.payment}</dd>
              {data.utr && <dd className="font-mono text-[0.65rem] text-steel">Ref {data.utr}</dd>}
            </div>
            <div>
              <dt className="tag text-[0.58rem] text-steel">{data.payment === 'Paid full' ? 'Due on ride day' : data.payment === 'Paid advance' ? 'Balance on ride day' : 'Advance to lock slot'}</dt>
              <dd className={`mt-1 font-mono text-lg font-semibold ${data.payment === 'Yet to pay' ? 'text-ember' : 'text-snow'}`}>
                {data.payment === 'Paid full' ? '₹0' : data.payment === 'Paid advance' ? rupee(FEE.onStart) : rupee(FEE.advance)}
              </dd>
            </div>
          </dl>
        </div>

        {data.payment === 'Yet to pay' && (
          <div className="border-x border-white/10 bg-coal p-5 sm:mt-3 sm:rounded-3xl sm:border sm:p-6">
            <div className="tag mb-3 text-ember">Pay now to lock your slot</div>
            <QrPicker />
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2.5 border-x border-b border-white/10 bg-coal p-5 sm:mt-3 sm:rounded-3xl sm:border sm:p-6">

          <button onClick={openInstagram} className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] py-3.5 font-display uppercase tracking-wider text-white transition hover:brightness-110">
            <InstagramIcon size={19} /> DM {SOCIAL.handle} on Instagram
          </button>
          <a href={mailUrl} className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.06] py-3.5 font-display uppercase tracking-wider text-snow transition hover:border-white/30 hover:bg-white/10">
            <Mail size={19} /> Email {SOCIAL.email}
          </a>
          <button onClick={copy} className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm text-steel transition hover:border-white/25 hover:text-snow">
            {copied ? <><Check size={16} className="text-emerald-400" /> Details copied. Paste them in the DM.</> : <><Copy size={16} /> Copy application details</>}
          </button>
          <p className="pt-1 text-center text-xs text-steel">Instagram does not allow pre-filled DMs, so the details are copied for you to paste.</p>
        </div>
      </div>
    </div>
  )
}
