// Shared sample trip data
const TRIPS = [
  {
    id: 'chattanooga-2026',
    title: 'Chattanooga',
    state: 'Tennessee',
    dates: 'May 4 — May 9, 2026',
    days: 5,
    miles: 412,
    // approx lat/lng → mapped to a normalized 0..1 within our custom map viewport
    pin: { x: 0.52, y: 0.58 },
    color: '#c96442',
    blurb: 'Long weekend in the Scenic City. River walks, Lookout Mountain, and the best biscuits we\'ve had all year.',
    people: ['Kathleen Chaudhary'],
    costs: {
      total: 1284,
      currency: 'USD',
      breakdown: [
        { key: 'stay',    label: 'Stay',       amount: 612, sub: '5 nights · The Edwin', icon: 'bed' },
        { key: 'food',    label: 'Food',       amount: 284, sub: '11 meals · 4 coffee stops', icon: 'fork' },
        { key: 'gas',     label: 'Gas',        amount: 96,  sub: '412 mi · 2 fill-ups', icon: 'gas' },
        { key: 'photos',  label: 'Photos',     amount: 78,  sub: '2 rolls · Portra 400', icon: 'camera' },
        { key: 'tickets', label: 'Activities', amount: 168, sub: 'Aquarium · Incline · Ruby Falls', icon: 'ticket' },
        { key: 'misc',    label: 'Misc',       amount: 46,  sub: 'Tolls, parking, postcard', icon: 'tag' },
      ],
    },
    photos: [
      { id: 1, hue: 28,  caption: 'Walnut Street Bridge, golden hour' },
      { id: 2, hue: 18,  caption: 'Coffee at The Camp House' },
      { id: 3, hue: 200, caption: 'Tennessee River from Lookout Mtn' },
      { id: 4, hue: 90,  caption: 'Rock City overlook' },
      { id: 5, hue: 38,  caption: 'Biscuits at Bluegrass Grill' },
      { id: 6, hue: 170, caption: 'Aquarium jellies' },
      { id: 7, hue: 12,  caption: 'Sunset, Edwin rooftop' },
      { id: 8, hue: 50,  caption: 'Incline Railway' },
      { id: 9, hue: 220, caption: 'Misty morning, Signal Mtn' },
    ],
    stops: [
      { name: 'The Edwin Hotel',    type: 'Stay',     day: 'Mon — Sat' },
      { name: 'Walnut Street Bridge', type: 'Walk',   day: 'Tue eve' },
      { name: 'Lookout Mountain',   type: 'Hike',     day: 'Wed' },
      { name: 'Tennessee Aquarium', type: 'Visit',    day: 'Thu' },
      { name: 'Ruby Falls',         type: 'Visit',    day: 'Fri' },
      { name: 'Bluegrass Grill',    type: 'Eat',      day: 'Sat AM' },
    ],
    fuel: [
      { id: 'f1', kind: 'supercharger', name: 'Knoxville, TN — Supercharger', when: 'Mon · 11:42a', kWh: 38, amount: 12.16, stalls: 12 },
      { id: 'f2', kind: 'supercharger', name: 'Chattanooga Hamilton Place', when: 'Mon · 2:18p',  kWh: 22, amount: 7.04,  stalls: 8 },
      { id: 'f3', kind: 'supercharger', name: 'Chattanooga Hamilton Place', when: 'Sat · 9:05a',  kWh: 54, amount: 17.28, stalls: 8 },
      { id: 'f4', kind: 'gas',          name: 'Buc-ee\'s · Athens, TN',     when: 'Sat · 1:30p',  gal: 11.4, amount: 38.50, ppg: 3.38 },
    ],
  },
  // A couple of background pins so the map doesn't feel empty.
  {
    id: 'asheville-2025',
    title: 'Asheville',
    state: 'North Carolina',
    dates: 'Oct 12 — Oct 16, 2025',
    days: 4, miles: 286,
    pin: { x: 0.62, y: 0.55 },
    color: '#7a8c5c',
    blurb: 'Blue Ridge Parkway in peak color. A lot of cider.',
    people: ['Kathleen Chaudhary'],
    costs: {
      total: 980, currency: 'USD',
      breakdown: [
        { key:'stay', label:'Stay', amount:480, sub:'4 nights · cabin', icon:'bed' },
        { key:'food', label:'Food', amount:240, sub:'9 meals', icon:'fork' },
        { key:'gas',  label:'Gas',  amount:72,  sub:'286 mi', icon:'gas' },
        { key:'photos', label:'Photos', amount:38, sub:'1 roll', icon:'camera' },
        { key:'tickets', label:'Activities', amount:110, sub:'Biltmore', icon:'ticket' },
        { key:'misc', label:'Misc', amount:40, sub:'Cider, tolls', icon:'tag' },
      ],
    },
    photos: Array.from({length: 6}, (_, i) => ({ id: i+1, hue: 20 + i*22, caption: 'Asheville '+(i+1) })),
    stops: [
      { name: 'Cabin on Town Mtn', type:'Stay', day:'Sun — Thu' },
      { name: 'Blue Ridge Parkway', type:'Drive', day:'Mon' },
      { name: 'Biltmore Estate',   type:'Visit', day:'Tue' },
      { name: 'Wedge Brewing',     type:'Eat',   day:'Wed' },
    ],
    fuel: [
      { id:'f1', kind:'supercharger', name:'Asheville Tunnel Rd', when:'Sun · 4:10p', kWh: 42, amount: 13.44, stalls: 16 },
      { id:'f2', kind:'supercharger', name:'Asheville Tunnel Rd', when:'Thu · 8:30a', kWh: 50, amount: 16.00, stalls: 16 },
    ],
  },
  {
    id: 'savannah-2025',
    title: 'Savannah',
    state: 'Georgia',
    dates: 'Mar 3 — Mar 7, 2025',
    days: 4, miles: 524,
    pin: { x: 0.69, y: 0.74 },
    color: '#b08a4a',
    blurb: 'Spanish moss and squares. Slow mornings on Jones Street.',
    people: ['Kathleen Chaudhary', 'Maya R.', 'Devin P.'],
    costs: {
      total: 1420, currency:'USD',
      breakdown: [
        { key:'stay', label:'Stay', amount:680, sub:'4 nights · Perry Lane', icon:'bed' },
        { key:'food', label:'Food', amount:360, sub:'12 meals', icon:'fork' },
        { key:'gas',  label:'Gas',  amount:118, sub:'524 mi', icon:'gas' },
        { key:'photos', label:'Photos', amount:62, sub:'2 rolls', icon:'camera' },
        { key:'tickets', label:'Activities', amount:140, sub:'Bonaventure tour', icon:'ticket' },
        { key:'misc', label:'Misc', amount:60, sub:'Tolls, tips', icon:'tag' },
      ],
    },
    photos: Array.from({length: 6}, (_, i) => ({ id: i+1, hue: 30 + i*15, caption: 'Savannah '+(i+1) })),
    stops: [
      { name: 'Perry Lane Hotel', type:'Stay', day:'Mon — Fri' },
      { name: 'Forsyth Park', type:'Walk', day:'Tue' },
      { name: 'Bonaventure Cemetery', type:'Visit', day:'Wed' },
    ],
    fuel: [
      { id:'f1', kind:'gas', name:'Shell · Macon, GA', when:'Mon · 10:15a', gal: 12.1, amount: 41.14, ppg: 3.40 },
      { id:'f2', kind:'gas', name:'Circle K · Savannah', when:'Wed · 7:40p', gal: 9.8, amount: 33.32, ppg: 3.40 },
    ],
  },
];

// Nearby supercharger directory (for the picker in Add Charging Stop)
window.SUPERCHARGERS = [
  { id:'sc-knox',     name:'Knoxville, TN',          stalls:12, kw:250, addr:'7625 Kingston Pike',    miles:0.4 },
  { id:'sc-hamilton', name:'Chattanooga Hamilton',   stalls:8,  kw:250, addr:'2100 Hamilton Place',   miles:1.2 },
  { id:'sc-clev',     name:'Cleveland, TN',          stalls:8,  kw:150, addr:'4495 Frontage Rd NW',   miles:18.7 },
  { id:'sc-dalton',   name:'Dalton, GA',             stalls:12, kw:250, addr:'2160 E Walnut Ave',     miles:32.4 },
  { id:'sc-athens',   name:'Athens, TN',             stalls:8,  kw:250, addr:'2620 Decatur Pike',     miles:38.0 },
];

window.TRIPS = TRIPS;
