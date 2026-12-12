/* ==========================================================================
   TORUK MACTO · SITE SETTINGS
   Everything you are likely to change lives in this one file.
   ==========================================================================

   HOW TO USE YOUR OWN PHOTOS
   --------------------------
   Option 1 (best): put image files in the "public/images" folder, e.g.
     public/images/gs-adventure.jpg   →   use  "images/gs-adventure.jpg"

   Option 2: Google Drive
     1. Right-click the photo in Drive > Share > "Anyone with the link".
     2. Copy the link. It looks like
        https://drive.google.com/file/d/1AbCdEfGhIjK/view?usp=sharing
     3. Take the id between /d/ and /view  (here: 1AbCdEfGhIjK)
     4. Use  drive("1AbCdEfGhIjK")  below instead of a plain URL.

   Instagram image links stop working after a few days (Instagram rotates
   them), so download the photo and use option 1 or 2 instead.
   ========================================================================== */

/** Turns a Google Drive file id into a direct image link. */
export const drive = (id, width = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${width}`

/** Unsplash placeholder helper (only used for the sample photos). */
const u = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

/** Use `photo`, and if that file is missing, show `fallback` instead. */
const withFallback = (photo, fallback) => ({ src: photo, fallback })

/* ---------- BMW R 1250 GS Adventure · Kalamata photos ----------
   Every photo of the bike on the site uses these 4 files. Put your own photos in
   public/images/ with exactly these names (JPG, ~1600px wide, under 1-2 MB):
     gsa-kalamata-1.jpg  → Host card portrait (you with the bike)
     gsa-kalamata-2.jpg  → "BMW R 1250 GS Adventure" milestone card
     gsa-kalamata-3.jpg  → Gallery: on the trail
     gsa-kalamata-4.jpg  → Gallery + "YouTube community" milestone card
   Until a file exists, the host/milestone cards show a mountain photo instead and
   the gallery simply leaves that slot out, so no other bike is ever shown.      */
const GSA = {
  1: 'images/gsa-kalamata-1.jpg',
  2: 'images/gsa-kalamata-2.jpg',
  3: 'images/gsa-kalamata-3.jpg',
  4: 'images/gsa-kalamata-4.jpg',
}

/* ---------- Contact & social ---------- */
export const SOCIAL = {
  handle: '@torukmactovlogs',
  instagramUrl: 'https://instagram.com/torukmactovlogs',
  instagramDm: 'https://ig.me/m/torukmactovlogs',
  instagramFollowers: '', // e.g. '25K+'. Leave empty to show "Follow" instead.
  youtubeSubscribers: '11.5K+',
  playlistId: 'PLZUljPWoIHV_i8v8xSZ3adibPMCJZE8zV',
  playlistUrl: 'https://www.youtube.com/playlist?list=PLZUljPWoIHV_i8v8xSZ3adibPMCJZE8zV',

  // WhatsApp number with country code, digits only, e.g. '919876543210'.
  // Left empty, the WhatsApp button lets the rider choose the chat to send to.
  whatsappNumber: '',
}

/* ---------- Google Sheet (applications + live slot counts) ----------
   Follow google-sheet/SETUP.md, then paste your Apps Script "Web app URL" here
   (it ends in /exec). While this is empty, applications still produce the
   Expedition Pass and WhatsApp/Instagram follow-up, and no slot counter is shown. */
export const SHEET_API_URL = 'https://script.google.com/macros/s/AKfycby0ER9X7jBMTuc_j6Zr75RDIEoP2B9FH3IPnnrDCYxbxYI_ro_vJfi5sZjHng62sJnV6A/exec'

/* ---------- UPI payment QR codes ----------
   QR images live in public/payments/. Each `upi` link is the same payment the QR
   holds; on phones it opens GPay / PhonePe / Paytm directly (you can't scan a QR
   that is on your own screen). If the fee changes, replace both QRs AND links. */
export const PAYMENT = {
  advance: {
    label: 'Advance',
    amount: 1750,
    qr: 'payments/qr-advance-1750.png',
    upi: 'upi://pay?pa=7398660306@ybl&pn=Gaurav%20Srivastava&am=1750.00&cu=INR&tn=Ride%20Advance',
  },
  full: {
    label: 'Full fee',
    amount: 3499,
    qr: 'payments/qr-full-3499.png',
    upi: 'upi://pay?pa=7398660306@ybl&pn=Gaurav%20Srivastava&am=3499.00&cu=INR&tn=Ride%20Advance',
  },
}

/* ---------- Photos ----------
   Swap any `src` below for your own image (see the top of this file).        */
export const IMAGES = {
  hero: u('photo-1544735716-392fe2489ffa', 2200),
  hostPortrait: withFallback(GSA[1], u('photo-1526772662000-3f88f10405ff', 900)),
  playlistBanner: u('photo-1464822759023-fed622ff2c3b', 1800),
}

/* Milestone cards (Host & Milestones tab). SWAP each `src` for your own photo. */
export const MILESTONE_IMAGES = {
  gs: withFallback(GSA[2], u('photo-1464822759023-fed622ff2c3b', 1000)), // BMW R 1250 GS Adventure Kalamata
  passes: u('photo-1508739773434-c26b3d09e071', 1000), // SWAP: Ladakh / Spiti / Munsiyari
  recon: u('photo-1571401835393-8c5f35328320', 1000), // SWAP: Jiri / Solukhumbu recon ride
  community: withFallback(GSA[4], u('photo-1486911278844-a81c5267e227', 1000)), // Kalamata GSA / channel still
}

/* Gallery (Gallery tab).
   category: 'bridges' | 'trails' | 'everest' | 'camp'
   shape:    'wide' (landscape) or 'tall' (9:16 vertical, like a Reel)
   SWAP each `src` for your own photo; add or remove items freely.
   optional: true → the item is hidden if its photo file is missing.          */
export const GALLERY = [
  { src: u('photo-1544735716-392fe2489ffa'), category: 'trails', shape: 'wide', title: 'Ridge-line village approach', tag: 'SOLU · 7,900 FT' },
  { src: u('photo-1526772662000-3f88f10405ff', 900), category: 'bridges', shape: 'tall', title: 'Scouting the bridge line on foot', tag: 'PLACEHOLDER · SWAP' },
  { src: u('photo-1486911278844-a81c5267e227'), category: 'everest', shape: 'wide', title: 'First light on the giants', tag: 'EVEREST MASSIF' },
  { src: u('photo-1478131143081-80f7f84ca84d', 900), category: 'camp', shape: 'tall', title: 'Campfire night, Phaplu', tag: 'CAMP · 7,900 FT' },
  { src: GSA[4], category: 'trails', shape: 'wide', title: 'The Kalamata GSA on the highway run', tag: 'NH-27 · UP', optional: true },
  { src: u('photo-1533130061792-64b345e4a833', 900), category: 'everest', shape: 'tall', title: 'Golden hour summit pyramid', tag: 'SAGARMATHA' },
  { src: u('photo-1506905925346-21bda4d32df4'), category: 'everest', shape: 'wide', title: 'Above the cloud sea', tag: 'TAKSINDU VIEWPOINT' },
  { src: u('photo-1504280390367-361c6d9f38f4', 900), category: 'camp', shape: 'tall', title: 'Tent-door Himalaya', tag: 'BASE CAMP' },
  { src: u('photo-1464822759023-fed622ff2c3b'), category: 'bridges', shape: 'wide', title: 'Valley crossing, pine country', tag: 'JIRI → SOLU' },
  { src: GSA[3], category: 'trails', shape: 'wide', title: 'R 1250 GSA Kalamata on the trail', tag: 'SINDHULI GADHI', optional: true },
  { src: u('photo-1571401835393-8c5f35328320', 900), category: 'camp', shape: 'tall', title: 'Prayer flags over camp', tag: 'SOLUKHUMBU' },
  { src: u('photo-1519681393784-d120267933ba'), category: 'everest', shape: 'wide', title: 'Night sky over the range', tag: 'ASTRO · 10,000 FT' },
]
