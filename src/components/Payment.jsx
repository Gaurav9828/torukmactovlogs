import { useState } from 'react'
import { Download, Smartphone } from 'lucide-react'
import { PAYMENT } from '../config'
import { rupee } from '../data'

/* One UPI QR. On phones "Pay in UPI app" opens GPay / PhonePe / Paytm with the amount filled in. */
export function QrCard({ kind, note }) {
  const p = PAYMENT[kind]
  const isFull = kind === 'full'
  return (
    <div className="fade-up mx-auto flex w-full max-w-xs flex-col items-center rounded-2xl border border-ember/40 bg-ember/[0.06] p-5 text-center">
      <div className={`tag text-[0.6rem] ${isFull ? 'text-emerald-400' : 'text-glacier'}`}>{isFull ? 'Full fee' : '50% advance'}</div>
      <div className="mt-1 font-display text-3xl font-semibold text-snow">{rupee(p.amount)}</div>
      <div className="mt-4 w-48 overflow-hidden rounded-xl bg-white p-2">
        <img src={p.qr} alt={`UPI QR code to pay ${rupee(p.amount)}`} className="block aspect-square w-full" />
      </div>
      <p className="mt-3 text-xs text-steel">{note || 'Scan with any UPI app'}</p>
      <div className="mt-4 grid w-full grid-cols-2 gap-2 sm:grid-cols-1">
        <a href={p.upi} className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2 py-2.5 text-xs font-semibold text-snow transition hover:bg-white/20 sm:hidden">
          <Smartphone size={14} /> Pay in UPI app
        </a>
        <a href={p.qr} download={`toruk-macto-${kind}-${p.amount}.png`} className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-2 py-2.5 text-xs text-steel transition hover:border-white/25 hover:text-snow">
          <Download size={14} /> Save QR
        </a>
      </div>
    </div>
  )
}

/* Rider picks Advance or Full, and only that QR is shown. */
export function QrPicker({ initial = 'advance' }) {
  const [kind, setKind] = useState(initial)
  return (
    <div>
      <div className="mx-auto mb-4 grid max-w-xs grid-cols-2 gap-1 rounded-xl border border-white/10 bg-ink/50 p-1">
        {['advance', 'full'].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={`rounded-lg px-3 py-2 text-sm transition ${kind === k ? 'bg-ember font-semibold text-white' : 'text-steel hover:text-snow'}`}
          >
            {k === 'full' ? 'Full' : 'Advance'} · {rupee(PAYMENT[k].amount)}
          </button>
        ))}
      </div>
      <QrCard key={kind} kind={kind} />
    </div>
  )
}
