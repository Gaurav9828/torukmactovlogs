/**
 * TORUK MACTO · Expedition applications sheet
 * ---------------------------------------------------------------
 * Paste this whole file into Extensions > Apps Script of your Google Sheet.
 * Full steps: google-sheet/SETUP.md
 *
 * What it does
 *  - Website form submits  → a new row in the "Applications" tab (Status = Pending).
 *  - Riders say whether they paid (advance / full / yet to pay) + optional UPI reference.
 *    Check it against your UPI app, then change Status to "Confirmed".
 *  - Website asks for slots → gets ONLY the counts (total / confirmed / available),
 *    never anyone's name or phone number.
 *  - Total number of slots lives in the "Settings" tab, cell B1.
 */

const APPLICATIONS = 'Applications'
const SETTINGS = 'Settings'
const STATUSES = ['Pending', 'Confirmed', 'Waitlist', 'Rejected']
const HEADERS = [
  'Submitted at', 'Application ID', 'Status', 'Full name', 'Age', 'Phone', 'Instagram',
  'Joining point', 'Motorcycle', 'Engine cc', 'Ownership', 'Experience', 'Readiness pledges', 'Notes',
  'Payment (rider says)', 'UPI reference', 'Heard from', 'Referrer ID (5% after ride)',
]
const COL = { status: 3, id: 2 }

/** Run this ONCE from the Apps Script editor (select "setup" and press Run). */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()

  let apps = ss.getSheetByName(APPLICATIONS)
  if (!apps) apps = ss.insertSheet(APPLICATIONS, 0)
  apps.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#FF5A1F').setFontColor('#ffffff')
  apps.setFrozenRows(1)
  const statusRule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build()
  apps.getRange(2, COL.status, apps.getMaxRows() - 1, 1).setDataValidation(statusRule)
  apps.autoResizeColumns(1, HEADERS.length)

  let settings = ss.getSheetByName(SETTINGS)
  if (!settings) settings = ss.insertSheet(SETTINGS)
  if (!settings.getRange('A1').getValue()) {
    settings.getRange('A1:B3').setValues([
      ['Total slots', 15],
      ['Confirmed (auto)', `=COUNTIF(${APPLICATIONS}!C:C,"Confirmed")`],
      ['Available (auto)', '=MAX(0,B1-B2)'],
    ])
    settings.getRange('A1:A3').setFontWeight('bold')
  }
  const sheet1 = ss.getSheetByName('Sheet1')
  if (sheet1 && sheet1.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(sheet1)
}

/** Website reads slot counts:  GET <web app URL>?action=slots */
function doGet(e) {
  return json(slotCounts())
}

/** Website submits an application:  POST <web app URL>  (JSON body) */
function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}')

    // Server-side checks (the website checks too, but never trust the browser).
    const required = ['applicationId', 'name', 'age', 'phone', 'hub', 'bike', 'cc', 'ownership', 'experience']
    for (const k of required) if (!String(d[k] || '').trim()) return json({ ok: false, error: 'missing_' + k })
    if (Number(d.cc) < 125) return json({ ok: false, error: 'cc_below_125' })
    if (!(d.docs && d.gear && d.budget)) return json({ ok: false, error: 'pledges' })

    const apps = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(APPLICATIONS)
    ensureHeaders(apps)
    const last = apps.getLastRow()
    if (last > 1) {
      const ids = apps.getRange(2, COL.id, last - 1, 1).getValues().flat()
      if (ids.indexOf(d.applicationId) !== -1) return json({ ok: true, duplicate: true, ...slotCounts() })
    }

    const slots = slotCounts()
    const status = slots.available > 0 ? 'Pending' : 'Waitlist'
    apps.appendRow([
      new Date(),
      safe(d.applicationId),
      status,
      safe(d.name),
      safe(d.age),
      safe(d.phone),
      safe(d.instagram),
      safe(d.hub),
      safe(d.bike),
      safe(d.cc),
      safe(d.ownership),
      safe(d.experience),
      'RC/DL/ID ✓  Gear ✓  Budget ✓',
      '',
      safe(d.payment || 'Not given'),
      safe(d.utr),
      safe(d.refSource),
      safe(d.refId),
    ])
    return json({ ok: true, status, ...slots })
  } catch (err) {
    return json({ ok: false, error: 'server_error' })
  } finally {
    lock.releaseLock()
  }
}

/** Adds any missing header cells (e.g. the payment columns) without touching data rows. */
function ensureHeaders(sheet) {
  const current = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]
  if (current.some((v, i) => v !== HEADERS[i])) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#FF5A1F').setFontColor('#ffffff')
  }
}

function slotCounts() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  const total = Number(ss.getSheetByName(SETTINGS).getRange('B1').getValue()) || 0
  const apps = ss.getSheetByName(APPLICATIONS)
  const last = apps.getLastRow()
  const statuses = last > 1 ? apps.getRange(2, COL.status, last - 1, 1).getValues().flat() : []
  const confirmed = statuses.filter((s) => s === 'Confirmed').length
  const pending = statuses.filter((s) => s === 'Pending').length
  return { total, confirmed, pending, available: Math.max(0, total - confirmed) }
}

/** Stops text like "=..." or "+91..." being treated as a formula. */
function safe(v) {
  const s = String(v == null ? '' : v).slice(0, 200)
  return /^[=+\-@]/.test(s) ? "'" + s : s
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
