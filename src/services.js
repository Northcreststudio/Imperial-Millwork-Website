// Content for the service pages. Rules (from Tommy's handoff):
//  - Never invent: no made-up reviews, licences, awards, towns, materials or credentials.
//  - Anything unknown goes in a visible placeholder: <span class="confirm">Confirm: ...</span>
//  - Service area wording is "the Okanagan" only (no town names) until Cathy says otherwise.
//  - Questions whose answers contain a "Confirm:" placeholder are left out of the FAQ structured data automatically.
const C = (t) => `<span class="confirm">Confirm: ${t}</span>`;

// Answers every service page can reuse (all confirmed facts).
const SHARED = {
  free: { q: 'Are quotes free?', a: 'Yes. Quotes and design meetings are free, so you can talk through your ideas, look at options and get a price before you commit to anything.' },
  warranty: { q: 'Is the work guaranteed?', a: 'Yes. Every Imperial Custom Millwork project comes with a one-year warranty.' },
  newOrReno: { q: 'Do you work on new builds or renovations?', a: 'Both. We can take a project from demo to completion in an existing home, or come in for the millwork and finishing on a new build.' },
  trades: { q: 'Can you work with my builder or designer?', a: 'Yes. We work closely with homeowners, builders and designers, and can build to a designer\'s drawings or help develop the design with you.' },
  area: { q: 'Do you work in my area?', a: 'We work across the Okanagan. If you\'re not sure your home is in our area, call <a href="tel:+14038605069">403-860-5069</a> and ask.' },
  time: (what) => ({ q: `How long does a custom ${what} take?`, a: `It depends on the size of the job and our schedule at the time. We'll give you a timeline with your quote. ${C('typical lead time from design meeting to install')}` }),
};

module.exports = {
  kitchens: {
    title: 'Custom Kitchens & Cabinetry in the Okanagan',
    metaTitle: 'Custom Kitchen Cabinets, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom kitchen cabinets and cabinetry built for your layout, from shaker doors to fluted white-oak panels. Family-owned, 30+ years. Free quotes across the Okanagan.',
    h1: 'Custom kitchens <em>&amp; cabinetry</em>',
    answer: 'Imperial Custom Millwork designs, builds and installs custom kitchen cabinetry across the Okanagan, from classic shaker doors to fluted white-oak panels on integrated appliances. We\'re a family-owned finishing carpentry and millwork company with over 30 years of experience, and quotes and design meetings are free.',
    intro: [
      'A custom kitchen is built around your room instead of a catalogue of box sizes. Cabinets can run to the ceiling, wrap around a window or bulkhead, hide the fridge behind matching panels, and give every drawer a job.',
      'We take kitchens from the first design meeting through to final install, on new builds and renovations, and we work alongside your builder or designer if you have one.',
    ],
    builds: [
      'Full custom kitchens, perimeter cabinets and islands',
      'Tall pantry cabinets and pantry walls',
      'Panels on integrated fridges and appliances, including fluted white oak',
      'Range walls and the cabinetry around the range',
      'Shaker and flat-panel doors, painted or in natural wood',
    ],
    decide: [
      { h: 'Door style', p: 'Shaker, flat-panel (slab) and fluted fronts are all in our recent work. The door style sets the tone of the whole room, so it\'s usually the first decision.' },
      { h: 'Wood or painted finish', p: `Natural wood such as white oak or walnut shows its grain; a painted finish gives a clean, solid colour. Many kitchens mix the two, like a painted perimeter with a wood island. ${C('which species and finishes Imperial offers, and whether finishing is done in-house')}` },
      { h: 'Storage that fits how you cook', p: 'Pull-outs, drawer stacks, pantry fittings and appliance garages are easier to plan up front than to add later. Bring a list of what lives in your kitchen to the design meeting.' },
      { h: 'Who supplies what', p: `Countertops, appliances, plumbing and electrical are usually separate trades. ${C('what Imperial supplies or coordinates (counters, hardware, appliance install)')}` },
    ],
    faqs: [
      { q: 'What affects the cost of custom kitchen cabinets?', a: 'Mainly the size of the kitchen, the wood or material, the finish and the amount of detail: the number of doors and drawers, fluting, mouldings, interior fittings and hardware. A design meeting gives you an exact number.' },
      SHARED.free, SHARED.time('kitchen'), SHARED.newOrReno, SHARED.trades, SHARED.warranty,
    ],
    related: ['vanities', 'wine', 'closets'],
  },

  vanities: {
    title: 'Custom Bathroom Vanities in the Okanagan',
    metaTitle: 'Custom Bathroom Vanities, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom bathroom vanities and linen towers made to fit your room, with the storage and finish you want. Family-owned millwork, 30+ years. Free quotes in the Okanagan.',
    h1: 'Custom <em>bathroom vanities</em>',
    answer: 'Imperial Custom Millwork builds custom bathroom vanities and linen towers across the Okanagan, made to fit the room exactly, with the storage and finish you want. Recent work includes a white-oak double vanity with matching linen towers. We\'re family-owned, with 30+ years in custom millwork, and quotes are free.',
    intro: [
      'A custom vanity uses every inch of the wall, works around plumbing, and gives you drawers and towers sized for what you actually keep in the bathroom.',
      'We build single and double vanities and the linen storage around them, for primary bathrooms, ensuites, powder rooms and renovations.',
    ],
    builds: [
      'Single and double vanities',
      'Linen towers and tall storage beside or above the vanity',
      `Floating (wall-hung) or floor-standing vanities ${C('whether Imperial builds both')}`,
      'Matching storage for ensuites and powder rooms',
    ],
    decide: [
      { h: 'Size and layout', p: 'One sink or two, drawers or doors, and how much counter you want on each side. We measure the room and work around the existing or planned plumbing.' },
      { h: 'Material and finish', p: `Bathrooms are humid, so the material and finish matter. ${C('which woods and finishes Imperial recommends for bathrooms')}` },
      { h: 'Tops and sinks', p: `Vanity tops, sinks and taps are often chosen with the designer or another supplier. ${C('whether Imperial supplies or installs tops and sinks')}` },
    ],
    faqs: [
      { q: 'What affects the cost of a custom vanity?', a: 'Mainly the width, the number of drawers and doors, the wood or material, the finish and any extras such as linen towers or detailed fronts. A design meeting gives you an exact number.' },
      SHARED.free, SHARED.time('vanity'), SHARED.newOrReno, SHARED.warranty,
    ],
    related: ['kitchens', 'closets', 'walls'],
  },

  wine: {
    title: 'Custom Wine Rooms & Wine Walls in the Okanagan',
    metaTitle: 'Custom Wine Rooms, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom wine rooms, wine walls and bars, from glass-front cellars to walnut cubbies and open racks. Family-owned Okanagan millwork, 30+ years. Free quotes.',
    h1: 'Custom <em>wine rooms</em>',
    answer: 'Imperial Custom Millwork builds custom wine rooms, wine walls and bars in Okanagan homes, from glass-front wine rooms behind steel-framed doors to walnut cubbies and open bottle racks. We\'re a family-owned finishing carpentry and millwork company with 30+ years of experience, and the design meeting and quote are free.',
    intro: [
      'In wine country, a wine room is often the room guests remember. It can be a full glass-front room, a feature wall in the dining area, or a bar with storage built in.',
      'We build the woodwork: the racking, cubbies, counters, panelling and feature walls that make the room.',
    ],
    builds: [
      'Glass-front wine rooms with plank feature walls',
      'Wine walls with walnut cubbies and a bar counter',
      'Wine rooms behind steel-framed glass doors',
      'Open bottle racks, display shelving and bars',
    ],
    decide: [
      { h: 'Display or storage', p: 'Some rooms are about showing bottles off; others are about holding as many as possible. Most mix cubbies, open racks and a few display spots for favourite labels.' },
      { h: 'Cooling and humidity', p: `A climate-controlled wine room usually needs cooling, insulation and a vapour barrier, normally handled by a specialist. ${C('what Imperial builds vs. what other trades handle (cooling, glass, doors)')}` },
      { h: 'Lighting', p: 'Lit shelving and cubbies are planned into the millwork, so it\'s worth deciding on lighting before the build.' },
    ],
    faqs: [
      { q: 'What affects the cost of a wine room?', a: 'Mainly the size of the room, the number of bottles, the wood or material, the finish and the detail in the racking and panelling. Glass, doors and cooling are separate costs. A design meeting gives you an exact number.' },
      { q: 'Do you install the cooling system and glass doors?', a: C('whether Imperial does this, coordinates it, or leaves it to other trades') },
      SHARED.free, SHARED.trades, SHARED.warranty,
    ],
    related: ['kitchens', 'entertainment', 'walls'],
  },

  ceilings: {
    title: 'Plank Ceilings, Beams & Timber Trusses in the Okanagan',
    metaTitle: 'Plank Ceilings & Beams, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Wood plank ceilings, curved and vaulted ceilings, beams and timber trusses with steel brackets. Family-owned Okanagan finishing carpentry, 30+ years. Free quotes.',
    h1: 'Plank ceilings <em>&amp; beams</em>',
    answer: 'Imperial Custom Millwork installs wood plank ceilings, beams and timber trusses in Okanagan homes, including curved and vaulted plank ceilings, whitewashed and white-oak planks, stained beams and timber trusses with black steel brackets. We\'re a family-owned finishing carpentry company with 30+ years of experience. Quotes are free.',
    intro: [
      'A wood ceiling warms up a big room and draws the eye up, which is why it shows up in so many lake-view great rooms and vaulted bedrooms.',
      'Our ceiling work ranges from flat white-oak plank ceilings to curved ceilings over great rooms, and from single accent beams to full timber trusses.',
    ],
    builds: [
      'Curved and vaulted plank ceilings',
      'Whitewashed and natural white-oak plank ceilings',
      'Stained beams on vaulted ceilings',
      'Timber trusses with black steel brackets',
      'Plank ceilings combined with a contrasting dark beam',
    ],
    decide: [
      { h: 'Plank look', p: 'Whitewashed planks keep a room bright; natural or stained wood makes it warmer. Plank width and direction also change how big the room feels.' },
      { h: 'Decorative or structural beams', p: `Decorative beams add the look without carrying load. Structural beams and trusses carry load and need an engineer\'s sign-off. ${C('whether Imperial builds structural beams, decorative beams, or both')}` },
      { h: 'Lights and fans', p: 'Pot lights, chandeliers and fans need to be planned with the plank layout so fixtures land cleanly between boards.' },
    ],
    faqs: [
      { q: 'What affects the cost of a plank ceiling or beams?', a: 'Mainly the ceiling area and height, whether it\'s flat, vaulted or curved, the wood and finish, how many lights or fixtures we work around, and the size and number of beams. A site visit gives you an exact number.' },
      { q: 'Can you add a wood ceiling to an existing home?', a: 'Yes. We do ceiling work on renovations as well as new builds.' },
      SHARED.free, SHARED.trades, SHARED.warranty,
    ],
    related: ['walls', 'entertainment', 'furniture'],
  },

  walls: {
    title: 'Feature Walls & Wall Panelling in the Okanagan',
    metaTitle: 'Feature Walls & Panelling, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Panelled walls, stairwell panelling and feature walls with clean lines and tight joints. Family-owned Okanagan finishing carpentry, 30+ years. Free quotes.',
    h1: 'Feature walls <em>&amp; panelling</em>',
    answer: 'Imperial Custom Millwork builds panelled walls, stairwell panelling and feature walls in Okanagan homes, with clean lines and tight joints. Recent work includes full stairwell panelling and a panelled wall with brass sconces. We\'re a family-owned finishing carpentry and millwork company with 30+ years of experience, and quotes are free.',
    intro: [
      'Panelling turns a plain wall into a finished one. It adds depth, hides imperfect drywall and gives a stairwell or hallway a custom, built-in look.',
      'The difference between good and great panelling is in the joints, the layout and how it meets doors, stairs and ceilings. That\'s finishing carpentry.',
    ],
    builds: [
      'Panelled stairwell walls',
      'Panelled feature walls with lighting',
      'Slat and plank feature walls',
      'Feature walls around fireplaces and TVs (see entertainment areas)',
    ],
    decide: [
      { h: 'Panel style', p: `Grid panels, tall panels, slats or planks each give a different look, from traditional to modern. ${C('panel styles Imperial offers, e.g. wainscoting, board and batten')}` },
      { h: 'Paint or wood', p: 'Painted panelling reads as part of the architecture; natural wood makes it a feature.' },
      { h: 'Lights and outlets', p: 'Sconces, switches and outlets should be laid out with the panels so they sit centred and clean.' },
    ],
    faqs: [
      { q: 'What affects the cost of a feature wall or panelling?', a: 'Mainly the wall area, the panel style, the wood or material, the finish and how many openings, stairs or fixtures it has to work around. A design meeting gives you an exact number.' },
      SHARED.free, SHARED.newOrReno, SHARED.trades, SHARED.warranty,
    ],
    related: ['ceilings', 'entertainment', 'offices'],
  },

  entertainment: {
    title: 'Media Walls & Entertainment Built-Ins in the Okanagan',
    metaTitle: 'Media Walls & TV Cabinets, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Media walls, lit shelving, fireplace surrounds and cabinets with hidden pop-up TVs. Family-owned Okanagan custom millwork, 30+ years. Free quotes.',
    h1: 'Media walls <em>&amp; entertainment areas</em>',
    answer: 'Imperial Custom Millwork builds media walls, shelving, fireplace surrounds and cabinets with hidden pop-up TVs for Okanagan homes. Recent work includes a fluted cabinet that hides a TV in front of a lake view, and a slat feature wall with a fireplace surround and lit shelving. We\'re family-owned with 30+ years of experience, and quotes are free.',
    intro: [
      'An entertainment wall has to do a lot: hold the TV and equipment, hide the cables, frame a fireplace and still look like part of the room.',
      'A pop-up TV cabinet goes further and hides the TV completely, so a room with a view stays about the view.',
    ],
    builds: [
      'Cabinets with hidden pop-up TVs',
      'Media walls with slat feature panels',
      'Fireplace surrounds',
      'Lit floating shelves and shelving on steel posts over cabinets',
    ],
    decide: [
      { h: 'TV: on show or hidden', p: `A TV lift hides the screen inside a cabinet when it\'s off. ${C('who supplies and installs TV lifts, and any brands Imperial works with')}` },
      { h: 'Fireplace clearances', p: 'Fireplaces have required clearances to combustible materials, so the surround is designed around the fireplace\'s specifications.' },
      { h: 'Cables, speakers and lighting', p: 'Planning wiring, ventilation for equipment, and shelf lighting before the build keeps everything hidden and accessible.' },
    ],
    faqs: [
      { q: 'Can you build a cabinet that hides the TV?', a: 'Yes. Mike built the fluted cabinet with a hidden pop-up TV shown on this page, in a bedroom sitting area overlooking the lake.' },
      { q: 'What affects the cost of a media wall?', a: 'Mainly the size of the wall, the wood or material, the finish, the amount of shelving and detail, lighting, and extras such as a TV lift. A design meeting gives you an exact number.' },
      SHARED.free, SHARED.trades, SHARED.warranty,
    ],
    related: ['walls', 'wine', 'furniture'],
  },

  furniture: {
    title: 'Built-In Beds, Bunk Beds & Custom Furniture in the Okanagan',
    metaTitle: 'Built-In & Bunk Beds, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom bunk beds, under-stair built-in beds, window benches and one-of-a-kind furniture built for the space. Family-owned Okanagan millwork, 30+ years. Free quotes.',
    h1: 'Built-in beds <em>&amp; custom furniture</em>',
    answer: 'Imperial Custom Millwork builds custom bunk beds, built-in beds under stairs, window benches and one-of-a-kind furniture for Okanagan homes and cabins. Recent work includes bunks with a white-oak ladder, a bunk room with a wall of wardrobes, and a window bench with a fluted oak base. We\'re family-owned, with 30+ years of experience. Quotes are free.',
    intro: [
      'Built-in beds and furniture make the most of awkward spaces: under the stairs, under a sloped ceiling, or a bunk room that has to sleep a crowd at the lake.',
      'Because they\'re built in place, they fit the room exactly and can include drawers, wardrobes, lights and ladders.',
    ],
    builds: [
      'Bunk beds and bunk rooms with built-in wardrobes',
      'Built-in beds and tall cabinets under the stairs',
      'Window benches with storage',
      'One-of-a-kind furniture made for a specific space',
    ],
    decide: [
      { h: 'Mattress sizes', p: 'Built-in beds are designed around standard mattress sizes, so decide on twin, double or queen early.' },
      { h: 'Ladders and safety', p: 'Upper bunks need a safe ladder and guard rails, so they\'re part of the design from the start.' },
      { h: 'Storage', p: 'Drawers under beds, wardrobes beside them and benches with lift-up lids keep a shared room tidy.' },
    ],
    faqs: [
      { q: 'What affects the cost of built-in beds or furniture?', a: 'Mainly the size and number of beds or pieces, the wood or material, the finish, and the amount of storage and detail. A design meeting gives you an exact number.' },
      SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area,
    ],
    related: ['closets', 'offices', 'ceilings'],
  },

  closets: {
    title: 'Custom Closets, Mudrooms & Storage in the Okanagan',
    metaTitle: 'Custom Closets & Mudrooms, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Walk-in closets, wardrobes, mudroom lockers and wall-to-wall storage, custom built to fit. Family-owned Okanagan millwork, 30+ years. Free quotes.',
    h1: 'Custom closets <em>&amp; storage</em>',
    answer: 'Imperial Custom Millwork builds custom walk-in closets, wardrobes, mudroom lockers and wall-to-wall storage for Okanagan homes. Recent work includes black-and-oak mudroom lockers, a walk-in closet with a dresser and hanging space, and a hallway wall of shaker cabinets. We\'re family-owned with 30+ years of experience, and quotes are free.',
    intro: [
      'Custom storage is built to the wall, floor to ceiling, so there are no gaps, filler strips or wasted corners.',
      'For Okanagan families, the mudroom works hard: skis, lake gear, boots and backpacks all need a place. Lockers and benches keep it under control.',
    ],
    builds: [
      'Mudroom lockers and benches',
      'Walk-in closets with dressers and hanging space',
      'Flat-panel wardrobe walls',
      'Hallway walls of shaker cabinets',
    ],
    decide: [
      { h: 'Hanging vs. folded', p: 'Count long-hang, double-hang, shelves and drawers before the design meeting. It\'s the easiest way to size a closet.' },
      { h: 'Open or closed', p: 'Open lockers are quick to use; doors hide clutter. Many mudrooms mix both.' },
      { h: 'Finish', p: 'Painted, natural wood, or both, as in black-and-oak lockers.' },
    ],
    faqs: [
      { q: 'What affects the cost of a custom closet or mudroom?', a: 'Mainly the size of the space, the wood or material, the finish, the number of drawers and doors, and the fittings and hardware. A design meeting gives you an exact number.' },
      SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area,
    ],
    related: ['furniture', 'kitchens', 'offices'],
  },

  offices: {
    title: 'Custom Home Offices & Built-In Desks in the Okanagan',
    metaTitle: 'Built-In Home Offices, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Home offices with built-in desks, upper cabinets, shelving and panelled walls. Family-owned Okanagan custom millwork, 30+ years. Free quotes.',
    h1: 'Custom <em>home offices</em>',
    answer: 'Imperial Custom Millwork builds home offices with built-in desks, upper cabinets, shelving and panelled walls across the Okanagan. Recent work includes a three-desk office wall, a built-in desk under a sloped ceiling and a panelled office with an oak cabinet. We\'re family-owned with 30+ years of experience, and quotes are free.',
    intro: [
      'A built-in office fits the room, hides the cables and printer, and gives everything a place, which matters when you work from home every day.',
      'We build single desks, shared desks for two or three people, and full office walls with storage above.',
    ],
    builds: [
      'Office walls with multiple desks and upper cabinets',
      'Built-in desks and drawers under sloped ceilings',
      'Panelled offices with built-in cabinets',
      'Shelving and bookcases',
    ],
    decide: [
      { h: 'Who works there', p: 'One person or three changes the desk length, legroom and storage.' },
      { h: 'Screens and cables', p: 'Plan grommets, power and a spot for the printer and router so the desk stays clear.' },
      { h: 'Closed vs. open storage', p: 'Doors hide paperwork; open shelves show off books and display pieces.' },
    ],
    faqs: [
      { q: 'What affects the cost of a built-in desk or office?', a: 'Mainly the length of the desk and cabinets, the wood or material, the finish, the amount of storage and any panelling. A design meeting gives you an exact number.' },
      SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area,
    ],
    related: ['walls', 'closets', 'furniture'],
  },

  sports: {
    title: 'Sports Rooms & Games Rooms in the Okanagan',
    metaTitle: 'Sports & Games Rooms, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Sports rooms and games rooms with custom storage, display and seating. Family-owned Okanagan custom millwork, 30+ years. Free quotes and design meetings.',
    h1: 'Sports <em>&amp; games rooms</em>',
    answer: 'Imperial Custom Millwork builds sports rooms and games rooms with custom storage, display and seating for Okanagan homes. We\'re a family-owned finishing carpentry and millwork company with over 30 years of experience. Quotes and design meetings are free, so call to talk through your space.',
    intro: [
      'A sports or games room needs storage that can take a beating, display for jerseys and memorabilia, and seating that fits the room.',
      `${C('examples of sports rooms Imperial has built, and photos')}`,
    ],
    builds: [
      'Custom storage for equipment',
      'Display for memorabilia',
      'Built-in seating',
    ],
    decide: [
      { h: 'What it needs to hold', p: 'List the gear, the trophies and the screens before the design meeting so the storage and display are sized right.' },
      { h: 'Durability', p: 'Finishes and hardware in a games room take more knocks than a living room, so they\'re chosen with that in mind.' },
    ],
    faqs: [
      SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area,
    ],
    related: ['entertainment', 'furniture', 'closets'],
    note: 'Preview note: this page has no photos yet. Cathy, send sports room photos and we\'ll add them.',
  },
};
