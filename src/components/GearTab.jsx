import { useEffect, useState } from 'react'
import { ArrowRight, Bike, Check, FileText, HardHat, RotateCcw, ShieldCheck, Wrench } from 'lucide-react'
import { GEAR } from '../data'
import { SectionHeading } from './ui'

const ICONS = { bike: Bike, docs: FileText, safety: HardHat, kit: Wrench }
const KEY = 'tm-gear-checklist'
const TOTAL = GEAR.reduce((n, g) => n + g.items.length, 0)

export default function GearTab({ onClaim }) {
  const [checked, setChecked] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
  })
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(checked)) } catch { /* private mode */ } }, [checked])

  const done = Object.values(checked).filter(Boolean).length
  const pct = Math.round((done / TOTAL) * 100)
  const ready = done === TOTAL
  const toggle = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }))

  return (
    <div>
      <SectionHeading kicker="Mandatory Checklist" title={<>Gear & <span className="text-ember">rules</span></>}>
        The mountains do not care about excuses. Tick off every item to self-verify before you apply. Your progress is saved on this device.
      </SectionHeading>

      <div className="glass sticky top-[7.5rem] z-20 mb-6 rounded-2xl p-4 sm:p-5 lg:top-24">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className={ready ? 'text-emerald-400' : 'text-glacier'} size={22} />
            <div>
              <div className="font-display text-lg uppercase tracking-wide text-snow">{ready ? 'Expedition ready' : 'Readiness check'}</div>
              <div className="tag text-[0.6rem] text-steel">{done} / {TOTAL} items verified</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`font-mono text-2xl font-semibold ${ready ? 'text-emerald-400' : 'text-glacier'}`}>{pct}%</span>
            {done > 0 && (
              <button onClick={() => setChecked({})} className="rounded-lg p-2 text-steel transition hover:bg-white/5 hover:text-snow" aria-label="Reset checklist">
                <RotateCcw size={16} />
              </button>
            )}
          </div>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div className={`h-full rounded-full transition-all duration-500 ${ready ? 'bg-emerald-400' : 'bg-gradient-to-r from-glacier to-ember'}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {GEAR.map((group) => {
          const Icon = ICONS[group.icon]
          const groupDone = group.items.every((_, i) => checked[`${group.id}-${i}`])
          return (
            <section key={group.id} className={`glass rounded-2xl p-6 transition ${groupDone ? 'border-emerald-400/30' : ''}`}>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${groupDone ? 'bg-emerald-400/15 text-emerald-400' : 'bg-ember/10 text-ember'}`}>
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-snow">{group.title}</h3>
                </div>
                {groupDone && <span className="tag text-[0.6rem] text-emerald-400">Cleared</span>}
              </div>
              <ul className="space-y-2">
                {group.items.map((item, i) => {
                  const id = `${group.id}-${i}`
                  const on = !!checked[id]
                  return (
                    <li key={id}>
                      <button
                        onClick={() => toggle(id)}
                        role="checkbox"
                        aria-checked={on}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${on ? 'border-emerald-400/30 bg-emerald-400/[0.06]' : 'border-white/[0.06] bg-ink/40 hover:border-white/20'}`}
                      >
                        <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${on ? 'border-emerald-400 bg-emerald-400 text-ink' : 'border-white/25'}`}>
                          {on && <Check size={14} strokeWidth={3} />}
                        </span>
                        <span className={`text-[0.95rem] leading-snug ${on ? 'text-snow' : 'text-steel'}`}>{item}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>

      <div className={`mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center ${ready ? 'border-emerald-400/40 bg-emerald-400/[0.07]' : 'border-white/[0.08] bg-white/[0.02]'}`}>
        <p className="text-steel">
          {ready ? <><span className="font-semibold text-snow">You are cleared for the Himalaya.</span> Lock your slot before they are gone.</> : 'Not everything is ticked yet. You can still apply, but every item is mandatory on ride day.'}
        </p>
        <button onClick={onClaim} className="btn-ember flex shrink-0 items-center gap-2 rounded-xl px-6 py-3">
          Go to application <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
