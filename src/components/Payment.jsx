import { Download, QrCode, Smartphone } from 'lucide-react'
import { PAYMENT } from '../config'
import { rupee } from '../data'

/* One UPI QR card. On phones the "Pay in UPI app" button opens GPay / PhonePe / Paytm. */
export function QrCard({ kind, highlight, compact }) {
  const p = PAYMENT[kind]
  const isFull = kind === 'full'
  return (
    <div className={`flex flex-col rounded-2xl border p-4 transition ${highlight ? 'border-ember bg-ember/[0.08]' : 'border-white/10 bg-ink/50'}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className={`tag text-[0.6rem] ${isFull ? 'text-emerald-400' : 'text-glacier'}`}>{isFull ? 'Pay full fee' : 'Pay 50% advance'}</div>
          <div className="mt-1 font-display text-2xl font-semibold text-snow">{rupee(p.amount)}</div>
        </div>
        <QrCode size={18} className="mt-1 text-steel" />
      </div>
      <div className={`mx-auto mt-3 overflow-hidden rounded-xl bg-white p-2 ${compact ? 'w-36' : 'w-44 sm:w-full sm:max-w-[200px]'}`}>
        <img src={p.qr} alt={`UPI QR code to pay ${rupee(p.amount)}`} className="block aspect-square w-full" />
      </div>
      <p className="mt-3 text-center text-xs text-steel">Scan with any UPI app</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-1">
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

export function PaymentQrs({ selected, compact }) {
  return (
    <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
      <QrCard kind="advance" highlight={selected === 'Paid advance'} compact={compact} />
      <QrCard kind="full" highlight={selected === 'Paid full'} compact={compact} />
    </div>
  )
}
