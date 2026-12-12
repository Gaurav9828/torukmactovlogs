/* Expedition content: route, gear list and copy.
   Elevations and coordinates are approximate; edit freely. */

export const FEE = { total: 4999, advance: 2500, onStart: 2499 }
export const BUDGET = '₹15,000 – ₹30,000'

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
    x: 90, y: 400, elev: 216, coords: '28.61°N 77.21°E', difficulty: 1, terrain: 'Highway cruise',
    text: 'Day 1 flag-off at dawn. Long, fast expressway and NH miles east across the Gangetic plains. Hydrate, stretch, and keep the convoy tight.',
    optionA: true, optionB: false,
  },
  {
    id: 'gorakhpur', n: 2, name: 'Gorakhpur · Kushinagar · Basti', sub: 'Rider meetup hub',
    x: 390, y: 418, elev: 84, coords: '26.76°N 83.37°E', difficulty: 1, terrain: 'Plains tarmac',
    text: 'The UP/Bihar meetup point where the 5-day crew links up with the Delhi convoy. Final bike checks, fuel up, and a briefing before the border run.',
    optionA: true, optionB: true,
  },
  {
    id: 'raxaul', n: 3, name: 'Gopalganj & Motihari → Raxaul', sub: 'India–Nepal border',
    x: 575, y: 392, elev: 70, coords: '26.98°N 84.85°E', difficulty: 2, terrain: 'Border town traffic',
    text: 'Through Gopalganj and Motihari to the Raxaul–Birgunj crossing. Customs and Bhansar (vehicle entry permit) paperwork for every bike. Originals only.',
    optionA: true, optionB: true,
  },
  {
    id: 'sindhuli', n: 4, name: 'Khurkot → Sindhuli Gadhi', sub: 'Ridge climb',
    x: 700, y: 318, elev: 1300, coords: '27.28°N 85.97°E', difficulty: 3, terrain: 'Twisty mountain tarmac',
    text: 'The plains end and the hairpins begin. A flowing BP Highway climb over the Sindhuli Gadhi ridge with drops on one side and the Sunkoshi below.',
    optionA: true, optionB: true,
  },
  {
    id: 'jiri', n: 5, name: 'Jiri', sub: 'Gateway to Everest',
    x: 805, y: 240, elev: 1905, coords: '27.63°N 86.23°E', difficulty: 3, terrain: 'Last conventional roadhead',
    text: 'The historic starting point of the classic Everest trek and the last place Google Maps still makes sense. Refuel, regroup, rest.',
    optionA: true, optionB: true,
  },
  {
    id: 'solu', n: 6, name: 'Salleri · Phaplu · Phera', sub: 'Unmapped shortcut · Solukhumbu',
    x: 915, y: 150, elev: 2400, coords: '27.50°N 86.58°E', difficulty: 5, terrain: 'Extreme off-road trekking trail',
    text: 'The shortcut that is not on any map: trekker trails, narrow wire suspension bridges, river crossings and loose rocky climbs. The payoff: Everest and its sibling peaks, straight from the saddle.',
    optionA: true, optionB: true, unmapped: true,
  },
]

export const ITINERARY = {
  A: {
    label: 'Option A', title: '6-Day Delhi Start', short: 'Ex-Delhi · 6 Days',
    days: [
      { day: 1, from: 'delhi', to: 'gorakhpur', title: 'Flag-off & the long haul east', km: '~780 km' },
      { day: 2, from: 'gorakhpur', to: 'raxaul', title: 'Meetup hub → Raxaul border', km: '~250 km' },
      { day: 3, from: 'raxaul', to: 'sindhuli', title: 'Bhansar entry → Sindhuli ridge', km: '~190 km' },
      { day: 4, from: 'sindhuli', to: 'jiri', title: 'Khurkot hills → Jiri roadhead', km: '~150 km' },
      { day: 5, from: 'jiri', to: 'solu', title: 'The unmapped shortcut', km: 'Trail day' },
      { day: 6, from: 'solu', to: 'solu', title: 'Everest viewpoints & campfire finale', km: 'Loop' },
    ],
  },
  B: {
    label: 'Option B', title: '5-Day Gorakhpur Start', short: 'Ex-Gorakhpur · 5 Days',
    days: [
      { day: 1, from: 'gorakhpur', to: 'raxaul', title: 'Meetup hub → Raxaul border', km: '~250 km' },
      { day: 2, from: 'raxaul', to: 'sindhuli', title: 'Bhansar entry → Sindhuli ridge', km: '~190 km' },
      { day: 3, from: 'sindhuli', to: 'jiri', title: 'Khurkot hills → Jiri roadhead', km: '~150 km' },
      { day: 4, from: 'jiri', to: 'solu', title: 'The unmapped shortcut', km: 'Trail day' },
      { day: 5, from: 'solu', to: 'solu', title: 'Everest viewpoints & campfire finale', km: 'Loop' },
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
  { value: 'New Delhi - 6 Days', label: 'New Delhi · 6 Days (Option A)', option: 'A' },
  { value: 'Gorakhpur / UP / Bihar - 5 Days', label: 'Gorakhpur / UP / Bihar · 5 Days (Option B)', option: 'B' },
  { value: 'Other', label: 'Other (tell us in the DM)', option: null },
]

export const EXPERIENCE = ['Beginner', '1-3 Years', '3-5 Years', '5+ Years / Mountain Experience']
export const OWNERSHIP = ['Registered in my name', "Registered in family member's name"]
