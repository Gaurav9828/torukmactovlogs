/* Expedition content: route, gear list and copy.
   Altitudes are in feet (elevFt) and, like the coordinates, approximate; edit freely. */

/* Joining fee. Launch offer for the first group ride: ₹4,999 → ₹3,499.
   To end the offer later, set total back to 4999 and original to null.  */
export const FEE = {
  total: 3499,
  original: 4999,
  advance: 1750, // 50% to lock the slot
  onStart: 1749, // balance on ride start day
  offer: 'Launch offer · First group ride',
}
export const rupee = (n) => '₹' + Number(n).toLocaleString('en-IN')
export const BUDGET = '₹15,000 – ₹30,000'

/* The site's main address: https://gaurav9828.github.io/torukmactovlogs/#the-journey-towards-mt-everest */
export const HOME_HASH = 'the-journey-towards-mt-everest'

export const TABS = [
  { id: 'expedition', label: 'The Expedition' },
  { id: 'route', label: 'Route & Map' },
  { id: 'host', label: 'Host & Milestones' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'gear', label: 'Gear & Rules' },
]

/* x / y place each node on the stylized map (viewBox 1000 × 560). */
export const WAYPOINTS = [
  {
    id: 'delhi', n: 1, name: 'New Delhi', sub: 'Flag-off',
    x: 90, y: 400, elevFt: 710, coords: '28.61°N 77.21°E', difficulty: 1, terrain: 'Highway cruise',
    text: 'Day 1 flag-off at dawn. Long, fast expressway and NH miles east across the Gangetic plains. Hydrate, stretch, and keep the convoy tight.',
    optionA: true, optionB: false,
  },
  {
    id: 'gorakhpur', n: 2, name: 'Gorakhpur · Kushinagar · Basti', sub: 'Rider meetup hub',
    x: 390, y: 418, elevFt: 280, coords: '26.76°N 83.37°E', difficulty: 1, terrain: 'Plains tarmac',
    text: 'The UP/Bihar meetup point where the 5-day crew links up with the Delhi convoy. Final bike checks, fuel up, and a briefing before the border run.',
    optionA: true, optionB: true,
  },
  {
    id: 'raxaul', n: 3, name: 'Gopalganj & Motihari → Raxaul', sub: 'India–Nepal border',
    x: 575, y: 392, elevFt: 230, coords: '26.98°N 84.85°E', difficulty: 2, terrain: 'Border town traffic',
    text: 'Through Gopalganj and Motihari to the Raxaul–Birgunj crossing. Customs and Bhansar (vehicle entry permit) paperwork for every bike. Originals only.',
    optionA: true, optionB: true,
  },
  {
    id: 'sindhuli', n: 4, name: 'Khurkot → Sindhuli Gadhi', sub: 'Ridge climb',
    x: 690, y: 322, elevFt: 4270, coords: '27.28°N 85.97°E', difficulty: 3, terrain: 'Twisty mountain tarmac',
    text: 'The plains end and the hairpins begin. A flowing BP Highway climb over the Sindhuli Gadhi ridge with drops on one side and the Sunkoshi below.',
    optionA: true, optionB: true,
  },
  {
    id: 'jiri', n: 5, name: 'Jiri', sub: 'Gateway to Everest',
    x: 780, y: 255, elevFt: 6250, coords: '27.63°N 86.23°E', difficulty: 3, terrain: 'Last conventional roadhead',
    text: 'The historic starting point of the classic Everest trek and the last place Google Maps still makes sense. Refuel, regroup, rest.',
    optionA: true, optionB: true,
  },
  {
    id: 'salleri', n: 6, name: 'Salleri · Phaplu', sub: 'Unmapped shortcut · Solukhumbu',
    x: 865, y: 188, elevFt: 7840, coords: '27.50°N 86.58°E', difficulty: 5, terrain: 'Extreme off-road trekking trail',
    text: 'The shortcut that is not on any map: trekker trails, narrow wire suspension bridges, river crossings and loose rocky climbs, ending in Salleri, the district headquarters of Solukhumbu.',
    optionA: true, optionB: true, unmapped: true,
  },
  {
    id: 'taksindu', n: 7, name: 'Taksindu', sub: 'Expedition destination · Everest viewpoint',
    x: 935, y: 122, elevFt: 10270, coords: '27.59°N 86.67°E', difficulty: 5, terrain: 'Steep off-road mountain climb',
    text: 'The summit push beyond Salleri: a steep, rocky climb to Taksindu at roughly 10,000 ft. The finish line, with Mount Everest and its sibling peaks laid out in front of your saddle.',
    optionA: true, optionB: true, unmapped: true, destination: true,
  },
]

// Ride dates. Delhi riders start 15 Jan 2027; Gorakhpur riders join 16 Jan and ride with the group.
// Registration closes at the end of 10 Jan 2027 (IST); after that the form stops taking applications.
export const RIDE = {
  start: '2027-01-15',
  startLabel: 'Fri, 15 Jan 2027',
  startShort: '15 Jan',
  joinShort: '16 Jan',
  endShort: '20 Jan',
  regClose: '2027-01-10T23:59:59+05:30',
  regCloseLabel: 'Sun, 10 Jan 2027',
  regCloseShort: '10 Jan 2027',
}
export const registrationOpen = () => Date.now() <= new Date(RIDE.regClose).getTime()

export const ITINERARY = {
  A: {
    label: 'Option A', title: '6-Day Delhi Start', short: 'Ex-Delhi · 6 Days · 15–20 Jan', starts: '15 Jan 2027',
    days: [
      { day: 1, date: '2027-01-15', dateLabel: '15 Jan', weekday: 'Fri', from: 'delhi', to: 'gorakhpur', title: 'Flag-off & the long haul east', km: '~780 km' },
      { day: 2, date: '2027-01-16', dateLabel: '16 Jan', weekday: 'Sat', from: 'gorakhpur', to: 'raxaul', title: 'Meetup hub → Raxaul border', km: '~250 km' },
      { day: 3, date: '2027-01-17', dateLabel: '17 Jan', weekday: 'Sun', from: 'raxaul', to: 'sindhuli', title: 'Bhansar entry → Sindhuli ridge', km: '~190 km' },
      { day: 4, date: '2027-01-18', dateLabel: '18 Jan', weekday: 'Mon', from: 'sindhuli', to: 'jiri', title: 'Khurkot hills → Jiri roadhead', km: '~150 km' },
      { day: 5, date: '2027-01-19', dateLabel: '19 Jan', weekday: 'Tue', from: 'jiri', to: 'salleri', title: 'The unmapped shortcut to Salleri', km: 'Trail day' },
      { day: 6, date: '2027-01-20', dateLabel: '20 Jan', weekday: 'Wed', from: 'salleri', to: 'taksindu', title: 'Summit push to Taksindu & campfire finale', km: 'Climb day' },
    ],
  },
  B: {
    label: 'Option B', title: '5-Day Gorakhpur Start', short: 'Ex-Gorakhpur · 5 Days · 16–20 Jan', starts: '16 Jan 2027',
    days: [
      { day: 1, date: '2027-01-16', dateLabel: '16 Jan', weekday: 'Sat', from: 'gorakhpur', to: 'raxaul', title: 'Meetup hub → Raxaul border', km: '~250 km' },
      { day: 2, date: '2027-01-17', dateLabel: '17 Jan', weekday: 'Sun', from: 'raxaul', to: 'sindhuli', title: 'Bhansar entry → Sindhuli ridge', km: '~190 km' },
      { day: 3, date: '2027-01-18', dateLabel: '18 Jan', weekday: 'Mon', from: 'sindhuli', to: 'jiri', title: 'Khurkot hills → Jiri roadhead', km: '~150 km' },
      { day: 4, date: '2027-01-19', dateLabel: '19 Jan', weekday: 'Tue', from: 'jiri', to: 'salleri', title: 'The unmapped shortcut to Salleri', km: 'Trail day' },
      { day: 5, date: '2027-01-20', dateLabel: '20 Jan', weekday: 'Wed', from: 'salleri', to: 'taksindu', title: 'Summit push to Taksindu & campfire finale', km: 'Climb day' },
    ],
  },
}

export const GEAR = [
  {
    id: 'bike', title: 'Bike', icon: 'bike',
    items: ['Minimum 125cc engine', 'Freshly serviced before departure', 'Brakes, tyres and chain in reliable condition'],
  },
  {
    id: 'docs', title: 'Documents', icon: 'docs',
    items: ["Original RC (in your or an immediate family member's name)", 'Valid Driving Licence', 'Valid Passport or Voter ID for Nepal border entry'],
  },
  {
    id: 'safety', title: 'Mandatory Safety Gear', icon: 'safety',
    items: ['Full-face helmet', 'Riding jacket with winter liners', 'Knee guards', 'Elbow guards'],
  },
  {
    id: 'kit', title: 'Self-Sufficiency Kit', icon: 'kit',
    items: ['Personal toolkit', 'Tubeless / tube puncture repair kit (zero-dependency policy)'],
  },
]

export const HUBS = [
  { value: 'New Delhi - 6 Days', label: 'New Delhi · starts 15 Jan · 6 days', option: 'A' },
  { value: 'Gorakhpur / UP / Bihar - 5 Days', label: 'Gorakhpur / UP / Bihar · starts 16 Jan · 5 days', option: 'B' },
  { value: 'Other', label: 'Other (tell us in the DM)', option: null },
]

// Where the rider heard about the ride. The referrer gets 5% of the fee back after the ride.
export const REFERRAL = {
  percent: 5,
  sources: [
    { value: 'Instagram', label: 'Instagram', idLabel: 'Instagram ID that referred you', placeholder: 'username', at: true },
    { value: 'Facebook', label: 'Facebook', idLabel: 'Facebook profile name or link', placeholder: 'Profile name or facebook.com/…', at: false },
    { value: 'YouTube', label: 'YouTube', idLabel: 'YouTube channel ID / handle', placeholder: 'channelhandle', at: true },
    { value: 'Others', label: 'Others', idLabel: 'Who referred you? Name & contact', placeholder: 'e.g. friend’s name and phone, WhatsApp group, poster', at: false },
  ],
}

export const PAYMENT_STATUS = [
  { value: 'Paid advance', label: 'Paid advance · ₹1,750' },
  { value: 'Paid full', label: 'Paid full · ₹3,499' },
  { value: 'Yet to pay', label: 'Yet to pay' },
]

export const EXPERIENCE = ['Beginner', '1-3 Years', '3-5 Years', '5+ Years / Mountain Experience']
export const OWNERSHIP = ['Registered in my name', "Registered in family member's name"]
