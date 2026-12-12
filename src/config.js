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

/* ---------- Google Form (optional: saves every application to your Google Form) ----------
   1. Make a Google Form with short-answer questions matching the keys below.
      Turn OFF "Require sign-in" and "Collect email addresses".
   2. In the form: ⋮ menu > "Get pre-filled link", type anything in every field, click "Get link".
   3. The copied link contains  entry.123456789=...  for each question: paste those below.
   4. formId is the long id in  docs.google.com/forms/d/e/<formId>/viewform
   While formId is empty, applications are not sent to Google (the pass + WhatsApp/DM still work). */
export const GOOGLE_FORM = {
  formId: '',
  fields: {
    applicationId: 'entry.0000000001',
    name: 'entry.0000000002',
    age: 'entry.0000000003',
    phone: 'entry.0000000004',
    instagram: 'entry.0000000005',
    hub: 'entry.0000000006',
    bike: 'entry.0000000007',
    cc: 'entry.0000000008',
    ownership: 'entry.0000000009',
    experience: 'entry.0000000010',
  },
}

/* ---------- Photos ----------
   Swap any `src` below for your own image (see the top of this file).        */
export const IMAGES = {
  hero: u('photo-1544735716-392fe2489ffa', 2200),
  hostPortrait: u('photo-1526772662000-3f88f10405ff', 900), // SWAP: your photo with the GS
  playlistBanner: u('photo-1464822759023-fed622ff2c3b', 1800),
}

/* Milestone cards (Host & Milestones tab). SWAP each `src` for your own photo. */
export const MILESTONE_IMAGES = {
  gs: u('photo-1622185135505-2d795003994a', 1000), // SWAP: your BMW R 1250 GS Adventure
  passes: u('photo-1508739773434-c26b3d09e071', 1000), // SWAP: Ladakh / Spiti / Munsiyari
  recon: u('photo-1571401835393-8c5f35328320', 1000), // SWAP: Jiri / Solukhumbu recon ride
  community: u('photo-1558980664-769d59546b3d', 1000), // SWAP: you on camera / channel still
}

/* Gallery (Gallery tab).
   category: 'bridges' | 'trails' | 'everest' | 'camp'
   shape:    'wide' (landscape) or 'tall' (9:16 vertical, like a Reel)
   SWAP each `src` for your own photo; add or remove items freely.          */
export const GALLERY = [
  { src: u('photo-1544735716-392fe2489ffa'), category: 'trails', shape: 'wide', title: 'Ridge-line village approach', tag: 'SOLU · 2,400 M' },
  { src: u('photo-1526772662000-3f88f10405ff', 900), category: 'bridges', shape: 'tall', title: 'Scouting the bridge line on foot', tag: 'PLACEHOLDER · SWAP' },
  { src: u('photo-1486911278844-a81c5267e227'), category: 'everest', shape: 'wide', title: 'First light on the giants', tag: 'EVEREST MASSIF' },
  { src: u('photo-1478131143081-80f7f84ca84d', 900), category: 'camp', shape: 'tall', title: 'Campfire night, Phaplu', tag: 'CAMP · 2,413 M' },
  { src: u('photo-1558981806-ec527fa84c39'), category: 'trails', shape: 'wide', title: 'Highway miles to the border', tag: 'NH-27 · UP' },
  { src: u('photo-1533130061792-64b345e4a833', 900), category: 'everest', shape: 'tall', title: 'Golden hour summit pyramid', tag: 'SAGARMATHA' },
  { src: u('photo-1506905925346-21bda4d32df4'), category: 'everest', shape: 'wide', title: 'Above the cloud sea', tag: 'PHERA VIEWPOINT' },
  { src: u('photo-1504280390367-361c6d9f38f4', 900), category: 'camp', shape: 'tall', title: 'Tent-door Himalaya', tag: 'BASE CAMP' },
  { src: u('photo-1464822759023-fed622ff2c3b'), category: 'bridges', shape: 'wide', title: 'Valley crossing, pine country', tag: 'JIRI → SOLU' },
  { src: u('photo-1449426468159-d96dbf08f19f'), category: 'trails', shape: 'wide', title: 'Machine check before the climb', tag: 'SINDHULI GADHI' },
  { src: u('photo-1571401835393-8c5f35328320', 900), category: 'camp', shape: 'tall', title: 'Prayer flags over camp', tag: 'SOLUKHUMBU' },
  { src: u('photo-1519681393784-d120267933ba'), category: 'everest', shape: 'wide', title: 'Night sky over the range', tag: 'ASTRO · 2,700 M' },
]
