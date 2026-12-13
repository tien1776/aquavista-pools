// Stock imagery: Pexels IDs or full URLs (CC images used where a pool/build photo is unambiguous).
export const px = (id, w = 1200) =>
  typeof id === "string"
    ? id
    : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const navLinks = [
  { label: "Pools", href: "#collections" },
  { label: "Outdoor Living", href: "#outdoor" },
  { label: "Finishes", href: "#finishes" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#projects" },
  { label: "Investment", href: "#investment" },
];

export const stats = [
  { value: "500+", label: "Pools built" },
  { value: "15 yrs", label: "On the coast" },
  { value: "10 yr", label: "Warranty" },
];

export const standards = [
  ["Gunite shell", "Engineered rebar schedule and 4,000 psi shotcrete — not a liner dropped in sand."],
  ["Coastal ground", "Dewatering, drainage, and hydrostatic relief for high water tables."],
  ["Permits & inspections", "Plans, structural engineering, and every city inspection handled in-house."],
  ["10-year warranty", "Shell, plumbing, and equipment, in writing, transferable to the next owner."],
];

// Photo strip under "What we build" — proof that we actually build, not just render.
export const buildStages = [
  ["Site prep", 12724413, "Excavators shaping a sloped coastal lot before the shell is set"],
  ["Shell", 36847988, "Concrete pumped into an engineered, steel-reinforced shell"],
  ["Finish", 11806486, "Deck pavers levelled and set by hand, one module at a time"],
];

export const collections = [
  {
    no: "01",
    name: "Infinity Edge",
    tag: "The vanishing horizon",
    copy: "Water meets sky. A hidden catch basin carries the edge, so the pool reads as if it never ends.",
    size: "40–60 ft",
    timeline: "10–14 months",
    img: 8134750,
    alt: "New pool and stone deck built against a modern house",
    gallery: [
      { img: 10991430, alt: "Infinity-edge pool meeting the horizon" },
      { img: 9400976, alt: "Aerial view of a large swimming pool surrounded by palms" },
      { img: 27398806, alt: "Stone coping and steps meeting turquoise pool water" },
    ],
  },
  {
    no: "02",
    name: "Lagoon Retreat",
    tag: "Freeform, built to the grade",
    copy: "Freeform curves, natural stone, and a shallow shelf for lounging in six inches of water — shaped to the lot, not a template.",
    size: "600–900 sq ft",
    timeline: "12–16 months",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Backyardpool.jpg/1280px-Backyardpool.jpg",
    alt: "Backyard swimming pool with stone coping beside a house",
    gallery: [
      { img: 30195980, alt: "Lagoon-style pool framed by palms" },
      { img: 5306735, alt: "Backyard pool with lawn and mature planting" },
      { img: 11619807, alt: "Deep blue underwater surface of a swimming pool" },
    ],
  },
  {
    no: "03",
    name: "Geometric Modern",
    tag: "Drawn with a straight edge",
    copy: "Precise angles, dark plaster, and a mirror finish that doubles the architecture around it.",
    size: "30–50 ft",
    timeline: "9–12 months",
    img: 28736656,
    alt: "Modern geometric pool reflecting a white villa",
    gallery: [
      { img: 19821197, alt: "Clear blue swimming pool water in a finished residential build" },
      { img: 12631676, alt: "Aerial view of a finished backyard pool with loungers and lawn" },
      { img: 27398806, alt: "Stone coping and steps meeting turquoise pool water" },
    ],
  },
  {
    no: "04",
    name: "Rock & Waterfall",
    tag: "Stone set by hand",
    copy: "Boulders, a rock shelf, and a waterfall — set by hand, plumbed, and sealed as part of the shell, not added after.",
    size: "Custom",
    timeline: "12–18 months",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Waterfall_with_big_swimming_pool_%284073526316%29.jpg/1280px-Waterfall_with_big_swimming_pool_%284073526316%29.jpg",
    alt: "Swimming pool with a rock waterfall feature and clear water",
    gallery: [
      { img: 13051115, alt: "River stones beside clear turquoise pool water" },
      { img: 10855255, alt: "Poolside outdoor kitchen built in stone and steel" },
      { img: 11619807, alt: "Deep blue underwater surface of a swimming pool" },
    ],
  },
];

export const outdoorFeatures = [
  ["Outdoor kitchens", "Alfresco cooking in stone and steel, plumbed and shaded."],
  ["Swim-up bars", "Sunken seating, submerged stools, ice wells, and a serving ledge."],
  ["Fire bowls & fireplaces", "Warm light that extends the evening long after sunset."],
  ["Pergolas & shade", "Engineered shade that disappears into the architecture."],
  ["Landscape lighting", "Low-glare paths, uplighting, and a soft glow at the water line."],
];

export const finishes = [
  {
    id: "waterline",
    name: "Waterline Tile",
    blurb:
      "Glass mosaic in sea-glass, slate, or hand-glazed tones. The band you see at the water line sets the temperature of the whole pool.",
    swatches: ["#7fb8c4", "#2f6c70", "#c8a97a"],
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/2017-08-01_Swimming_pool_mosaic_tiles%2C_Albufeira.JPG/1280px-2017-08-01_Swimming_pool_mosaic_tiles%2C_Albufeira.JPG",
    alt: "Blue mosaic waterline tiles at the edge of a swimming pool",
    note: "Glass mosaic · porcelain · hand-glazed ceramic",
  },
  {
    id: "coping",
    name: "Coping & Edges",
    blurb:
      "Hand-cut travertine or limestone with an eased edge — cool underfoot, warm in tone, and detailed so the water reads as a single plane.",
    swatches: ["#d8cbb5", "#b9a88e", "#8f8272"],
    img: 27398806,
    alt: "Stone coping and steps meeting turquoise pool water",
    note: "Turkish travertine · French limestone · cast concrete",
  },
  {
    id: "decking",
    name: "Decking",
    blurb:
      "Ipe, teak, or large-format porcelain pavers laid to the same module as the house. Barefoot in July, dry underfoot in January.",
    swatches: ["#8a6a4a", "#5d4632", "#cfc6b4"],
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Shasta_California_Quartz_Pool_Plaster_by_Ultimate_Pool_Remodeling_Inc._04.jpg/1280px-Shasta_California_Quartz_Pool_Plaster_by_Ultimate_Pool_Remodeling_Inc._04.jpg",
    alt: "Newly finished pool deck and coping beside blue pool water",
    note: "Travertine · porcelain paver · brushed concrete",
  },
  {
    id: "plaster",
    name: "Plaster & Water",
    blurb:
      "French gray, midnight blue, or polished white. The interior finish decides whether the water looks tropical, glacial, or glassy.",
    swatches: ["#dbe7e6", "#6f9ea6", "#1f3d4a"],
    img: 11619807,
    alt: "Deep blue underwater surface of a swimming pool",
    note: "Pebble sheen · quartz · hand-troweled plaster",
  },
  {
    id: "stone",
    name: "Stone & Grotto",
    blurb:
      "Utah river rock, basalt, and limestone boulders set by hand. Built for shade, waterfalls, and the sound of water moving.",
    swatches: ["#9a938a", "#6b645c", "#3e3a36"],
    img: 13051115,
    alt: "River stones beside clear turquoise pool water",
    note: "Utah river rock · basalt · limestone",
  },
];

export const processSteps = [
  {
    no: "01",
    title: "Private consultation",
    duration: "90 minutes",
    copy: "We meet at your home or our studio, walk the site, and listen. How you swim, entertain, and use the yard decides everything that follows.",
    receive: "Site assessment, feasibility notes, and an honest budget range.",
  },
  {
    no: "02",
    title: "Concept design",
    duration: "2–3 weeks",
    copy: "Layout, elevation, and materials direction — drawn around your property line, your house, and your daily routine, not a catalogue.",
    receive: "Concept plan, mood boards, and a fixed design fee.",
  },
  {
    no: "03",
    title: "3D design",
    duration: "2–4 weeks",
    copy: "A photoreal render of your own backyard: finishes, planting, lighting, and water colour. We revise until it feels like yours.",
    receive: "Day and dusk renders, materials samples, one revision round.",
  },
  {
    no: "04",
    title: "Construction",
    duration: "9–16 months",
    copy: "Excavation, steel, plumbing, gunite, tile, and deck — one dedicated project manager, one crew, and a photo update every Friday. No subcontractor roulette, no surprise change orders.",
    receive: "Permits, engineering, inspections, and weekly progress reports.",
  },
  {
    no: "05",
    title: "Handover",
    duration: "1 week",
    copy: "We start the water, walk you through the equipment, and stay on call for the first season. Then we hand over the keys to your backyard.",
    receive: "Startup, water-care training, and a first-season service visit.",
  },
];

export const projects = [
  {
    title: "Harbour Island Estate",
    location: "Huntington Harbour, CA",
    scope: "Infinity edge · swim-up bar · outdoor kitchen",
    timeline: "16 months",
    img: 5306735,
    alt: "Backyard pool with lawn and mature planting",
  },
  {
    title: "Villa Serena",
    location: "Corona del Mar, CA",
    scope: "Lagoon retreat · grotto · fire bowls",
    timeline: "12 months",
    img: 38293684,
    alt: "Mediterranean villa with a curved pool and umbrellas",
  },
  {
    title: "Dusk House",
    location: "Laguna Beach, CA",
    scope: "Geometric modern · lighting · pergola",
    timeline: "9 months",
    img: 12631676,
    alt: "Aerial view of a finished backyard pool with loungers and lawn",
  },
];

export const packages = [
  {
    name: "Signature",
    price: "$120k+",
    meta: "Lagoon retreat · 500–700 sq ft",
    includes: ["Freeform pool and shelf", "Stone coping and tile", "LED water lighting", "Basic landscape repair"],
    featured: false,
  },
  {
    name: "Infinity Edge",
    price: "$185k+",
    meta: "Vanishing edge · 700–1,000 sq ft",
    includes: ["Infinity edge and basin", "Full outdoor kitchen", "Fire feature and lighting", "3D design and renders"],
    featured: true,
  },
  {
    name: "Estate",
    price: "$300k+",
    meta: "Multiple features · 1,200+ sq ft",
    includes: ["Pool, spa, and grotto", "Pavilion and shade structure", "Full landscape architecture", "Dedicated project manager"],
    featured: false,
  },
];

export const costDrivers = [
  "Site access and soil conditions",
  "Pool size, depth, and edge type",
  "Finish level: tile, coping, plaster",
  "Water features, fire, and shade",
  "Engineering, permits, and drainage",
  "Timeline and phasing",
];

export const testimonials = [
  {
    quote:
      "We stopped booking resort vacations. The pool is the vacation now — and it looks like it was always part of the house.",
    name: "Claire & Mark H.",
    place: "Crystal Cove",
  },
  {
    quote:
      "The 3D render was the moment we said yes. By the time they broke ground, there were no surprises left to have.",
    name: "Daniel R.",
    place: "Laguna Beach",
  },
  {
    quote:
      "One crew, one manager, a photo every Friday. They rebuilt our entire backyard and we never once had to chase anyone.",
    name: "Priya & Tom S.",
    place: "Huntington Harbour",
  },
];

export const regions = [
  "Newport Beach",
  "Corona del Mar",
  "Laguna Beach",
  "Huntington Harbour",
  "Crystal Cove",
  "Irvine",
  "Palm Desert",
  "Lake Tahoe",
];

export const projectTypes = [
  "New infinity-edge pool",
  "Lagoon-style pool",
  "Natural stone grotto",
  "Pool renovation",
  "Outdoor living only",
  "Not sure yet",
];
