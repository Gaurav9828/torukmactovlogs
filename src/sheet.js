import { useCallback, useEffect, useState } from 'react'
import { SHEET_API_URL } from './config'

/* Talks to the Google Apps Script web app (google-sheet/Code.gs).
   Requests use a plain-text body so the browser sends them without a CORS preflight. */

export async function fetchSlots() {
  if (!SHEET_API_URL) return null
  const res = await fetch(`${SHEET_API_URL}?action=slots`, { method: 'GET' })
  if (!res.ok) throw new Error('slots ' + res.status)
  const d = await res.json()
  return typeof d.total === 'number' ? d : null
}

export async function submitApplication(data) {
  if (!SHEET_API_URL) return { ok: true, skipped: true }
  try {
    const res = await fetch(SHEET_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
    })
    return await res.json()
  } catch {
    return { ok: false, error: 'network' }
  }
}

/** Live slot counts: { total, confirmed, available } or null if not connected. */
export function useSlots() {
  const [slots, setSlots] = useState(null)
  const refresh = useCallback(() => {
    fetchSlots().then(setSlots).catch(() => {})
  }, [])
  useEffect(() => { refresh() }, [refresh])
  return [slots, setSlots, refresh]
}
