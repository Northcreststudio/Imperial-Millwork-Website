// Content for the service pages. Keep it short: people scan, they don't read.
// Rules (Tommy's handoff):
//  - Never invent: no made-up reviews, licences, awards, towns, materials or credentials.
//  - Unknowns go in a visible placeholder: C('...') renders <span class="confirm">Confirm: ...</span>
//  - Service area wording is "the Okanagan" only until Cathy approves town names.
//  - FAQ answers containing a Confirm placeholder are left out of structured data automatically.
const C = (t) => `<span class="confirm">Confirm: ${t}</span>`;

const SHARED = {
  free: { q: 'Are quotes free?', a: 'Yes. Quotes and design meetings are free.' },
  warranty: { q: 'Is the work guaranteed?', a: 'Yes. Every project has a one-year warranty.' },
  newOrReno: { q: 'New builds or renovations?', a: 'Both. We can take a job from demo to completion, or do the millwork on a new build.' },
  trades: { q: 'Can you work with my builder or designer?', a: 'Yes. We can build to their drawings or help with the design.' },
  area: { q: 'Do you work in my area?', a: 'We work across the Okanagan. Not sure? Call <a href="tel:+14038605069">403-860-5069</a>.' },
  time: { q: 'How long does it take?', a: `Depends on the size of the job. You get a timeline with your quote. ${C('typical lead time')}` },
};
const cost = (what, extra) => ({ q: `What affects the price of ${what}?`, a: `Size, material, finish and detail${extra ? ', ' + extra : ''}. The design meeting gets you an exact number.` });

module.exports = {
  kitchens: {
    metaTitle: 'Custom Kitchen Cabinets, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom kitchen cabinets built for your layout, from shaker doors to fluted white-oak panels. Family-owned, 30+ years. Free quotes across the Okanagan.',
    h1: 'Custom kitchens <em>&amp; cabinetry</em>',
    answer: 'We design, build and install custom kitchen cabinets across the Okanagan, from shaker doors to fluted white-oak fridge panels. Free quotes and design meetings.',
    builds: ['Full kitchens and islands', 'Tall pantry cabinets', 'Fridge and appliance panels', 'Range walls', 'Shaker, flat-panel and fluted doors', 'Painted or natural wood'],
    decide: [
      { h: 'Door style', p: 'Shaker, flat or fluted. It sets the look of the whole room.' },
      { h: 'Wood or paint', p: `Wood shows the grain, paint gives solid colour, or mix both. ${C('species and finishes offered')}` },
      { h: 'Storage', p: 'Pull-outs, drawer stacks and pantry fittings are easiest to plan up front.' },
      { h: 'Other trades', p: `Counters, appliances and plumbing are usually separate. ${C('what Imperial supplies or coordinates')}` },
    ],
    faqs: [cost('custom kitchen cabinets', 'plus doors, drawers and fittings'), SHARED.free, SHARED.time, SHARED.newOrReno, SHARED.trades, SHARED.warranty],
    related: ['vanities', 'wine', 'closets'],
  },

  vanities: {
    metaTitle: 'Custom Bathroom Vanities, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom bathroom vanities and linen towers made to fit your room. Family-owned Okanagan millwork, 30+ years. Free quotes.',
    h1: 'Custom <em>bathroom vanities</em>',
    answer: 'We build custom bathroom vanities and linen towers that fit the room exactly, like a white-oak double vanity with matching towers. Free quotes across the Okanagan.',
    builds: ['Single and double vanities', 'Linen towers', 'Ensuite and powder room storage', `Wall-hung or floor-standing ${C('both offered?')}`],
    decide: [
      { h: 'Layout', p: 'One sink or two, drawers or doors, and counter space each side.' },
      { h: 'Material', p: `Bathrooms are humid, so material and finish matter. ${C('recommended woods and finishes')}` },
      { h: 'Tops and sinks', p: `Often picked with your designer. ${C('does Imperial supply tops and sinks?')}` },
    ],
    faqs: [cost('a custom vanity', 'plus linen towers'), SHARED.free, SHARED.time, SHARED.newOrReno, SHARED.warranty],
    related: ['kitchens', 'closets', 'walls'],
  },

  wine: {
    metaTitle: 'Custom Wine Rooms, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom wine rooms, wine walls and bars, from glass-front cellars to walnut cubbies. Family-owned Okanagan millwork, 30+ years. Free quotes.',
    h1: 'Custom <em>wine rooms</em>',
    answer: 'We build wine rooms, wine walls and bars in Okanagan homes, from glass-front rooms to walnut cubbies and open bottle racks. Free quotes and design meetings.',
    builds: ['Glass-front wine rooms', 'Wine walls with walnut cubbies', 'Bar counters', 'Open bottle racks', 'Plank feature walls'],
    decide: [
      { h: 'Display or storage', p: 'Show bottles off, store as many as possible, or both.' },
      { h: 'Cooling', p: `Climate control is usually a specialist trade. ${C('who handles cooling, glass and doors')}` },
      { h: 'Lighting', p: 'Lit racks and cubbies are planned into the build.' },
    ],
    faqs: [cost('a wine room', 'plus bottle count. Glass, doors and cooling are separate'), { q: 'Do you install cooling and glass doors?', a: C('does Imperial do this, or other trades?') }, SHARED.free, SHARED.trades, SHARED.warranty],
    related: ['kitchens', 'entertainment', 'walls'],
  },

  ceilings: {
    metaTitle: 'Plank Ceilings & Beams, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Wood plank ceilings, curved and vaulted ceilings, beams and timber trusses. Family-owned Okanagan finishing carpentry, 30+ years. Free quotes.',
    h1: 'Plank ceilings <em>&amp; beams</em>',
    answer: 'We install wood plank ceilings, beams and timber trusses in Okanagan homes, including curved, vaulted and whitewashed ceilings. Free quotes.',
    builds: ['Curved and vaulted plank ceilings', 'Whitewashed or natural white oak', 'Stained beams', 'Timber trusses with steel brackets', `Decorative or structural beams ${C('which ones?')}`],
    decide: [
      { h: 'Plank look', p: 'Whitewash keeps a room bright. Natural or stained wood warms it up.' },
      { h: 'Beams', p: 'Decorative beams add the look. Structural beams carry load and need an engineer.' },
      { h: 'Lights', p: 'Pot lights and fixtures are laid out with the planks so they land cleanly.' },
    ],
    faqs: [cost('a plank ceiling or beams', 'plus ceiling height and shape'), { q: 'Can you add a wood ceiling to an existing home?', a: 'Yes. We do ceilings on renovations and new builds.' }, SHARED.free, SHARED.trades, SHARED.warranty],
    related: ['walls', 'entertainment', 'furniture'],
  },

  walls: {
    metaTitle: 'Feature Walls & Panelling, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Panelled walls, stairwell panelling and feature walls with clean lines and tight joints. Family-owned Okanagan finishing carpentry. Free quotes.',
    h1: 'Feature walls <em>&amp; panelling</em>',
    answer: 'We build panelled walls, stairwell panelling and feature walls with clean lines and tight joints. Free quotes across the Okanagan.',
    builds: ['Stairwell panelling', 'Panelled feature walls', 'Slat and plank walls', 'Walls around fireplaces and TVs', `Other styles ${C('wainscoting, board and batten?')}`],
    decide: [
      { h: 'Style', p: 'Grid panels, tall panels, slats or planks.' },
      { h: 'Paint or wood', p: 'Paint blends into the room. Wood makes it the feature.' },
      { h: 'Lights and outlets', p: 'Laid out with the panels so they sit centred.' },
    ],
    faqs: [cost('panelling or a feature wall', 'plus openings and stairs'), SHARED.free, SHARED.newOrReno, SHARED.trades, SHARED.warranty],
    related: ['ceilings', 'entertainment', 'offices'],
  },

  entertainment: {
    metaTitle: 'Media Walls & TV Cabinets, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Media walls, lit shelving, fireplace surrounds and cabinets with hidden pop-up TVs. Family-owned Okanagan custom millwork. Free quotes.',
    h1: 'Media walls <em>&amp; TV cabinets</em>',
    answer: 'We build media walls, fireplace surrounds, lit shelving and cabinets that hide a pop-up TV. Free quotes and design meetings across the Okanagan.',
    builds: ['Pop-up TV cabinets', 'Slat media walls', 'Fireplace surrounds', 'Lit floating shelves', 'Storage for equipment'],
    decide: [
      { h: 'Hide the TV?', p: `A TV lift hides the screen when it's off. ${C('who supplies TV lifts')}` },
      { h: 'Fireplace', p: 'Surrounds are built around the fireplace\'s required clearances.' },
      { h: 'Cables', p: 'Plan wiring and shelf lighting before the build.' },
    ],
    faqs: [{ q: 'Can you build a cabinet that hides the TV?', a: 'Yes. Mike built the fluted pop-up TV cabinet in the photo on this page.' }, cost('a media wall', 'plus lighting and any TV lift'), SHARED.free, SHARED.trades, SHARED.warranty],
    related: ['walls', 'wine', 'furniture'],
  },

  furniture: {
    metaTitle: 'Built-In & Bunk Beds, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Custom bunk beds, under-stair beds, window benches and one-of-a-kind furniture. Family-owned Okanagan millwork, 30+ years. Free quotes.',
    h1: 'Built-in beds <em>&amp; furniture</em>',
    answer: 'We build bunk beds, built-in beds under stairs, window benches and one-off furniture made for the space. Free quotes across the Okanagan.',
    builds: ['Bunk beds and bunk rooms', 'Beds under the stairs', 'Window benches', 'Built-in wardrobes', 'One-of-a-kind pieces'],
    decide: [
      { h: 'Mattress size', p: 'Twin, double or queen. Decide early.' },
      { h: 'Ladders and rails', p: 'Part of the design from the start for upper bunks.' },
      { h: 'Storage', p: 'Drawers under beds, wardrobes beside them.' },
    ],
    faqs: [cost('built-in beds or furniture', 'plus storage'), SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area],
    related: ['closets', 'offices', 'ceilings'],
  },

  closets: {
    metaTitle: 'Custom Closets & Mudrooms, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Walk-in closets, wardrobes, mudroom lockers and wall-to-wall storage. Family-owned Okanagan millwork, 30+ years. Free quotes.',
    h1: 'Closets <em>&amp; mudrooms</em>',
    answer: 'We build walk-in closets, wardrobes, mudroom lockers and wall-to-wall storage, fitted floor to ceiling. Free quotes across the Okanagan.',
    builds: ['Mudroom lockers and benches', 'Walk-in closets', 'Wardrobe walls', 'Hallway storage walls'],
    decide: [
      { h: 'Hanging vs. folded', p: 'Count long-hang, shelves and drawers before we meet.' },
      { h: 'Open or doors', p: 'Open lockers are quick. Doors hide clutter.' },
      { h: 'Finish', p: 'Painted, wood, or both, like black-and-oak lockers.' },
    ],
    faqs: [cost('a closet or mudroom', 'plus drawers and hardware'), SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area],
    related: ['furniture', 'kitchens', 'offices'],
  },

  offices: {
    metaTitle: 'Built-In Home Offices, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Home offices with built-in desks, upper cabinets, shelving and panelled walls. Family-owned Okanagan millwork. Free quotes.',
    h1: 'Home <em>offices</em>',
    answer: 'We build home offices with built-in desks, upper cabinets, shelving and panelled walls, for one person or three. Free quotes across the Okanagan.',
    builds: ['Multi-desk office walls', 'Desks under sloped ceilings', 'Upper cabinets and shelving', 'Panelled offices'],
    decide: [
      { h: 'Who works there', p: 'One person or three changes desk length and storage.' },
      { h: 'Cables', p: 'Plan power, printer and router spots so the desk stays clear.' },
      { h: 'Open or closed', p: 'Doors hide paperwork. Shelves show off books.' },
    ],
    faqs: [cost('a built-in office', 'plus panelling'), SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area],
    related: ['walls', 'closets', 'furniture'],
  },

  sports: {
    metaTitle: 'Sports & Games Rooms, Okanagan | Imperial Custom Millwork',
    metaDesc: 'Sports rooms and games rooms with custom storage, display and seating. Family-owned Okanagan custom millwork. Free quotes.',
    h1: 'Sports <em>&amp; games rooms</em>',
    answer: 'We build sports and games rooms with custom storage, display and seating. Free quotes and design meetings across the Okanagan.',
    builds: ['Equipment storage', 'Memorabilia display', 'Built-in seating'],
    decide: [
      { h: 'What it holds', p: 'List gear, trophies and screens before we meet.' },
      { h: 'Durability', p: 'Finishes and hardware chosen to take the knocks.' },
    ],
    faqs: [SHARED.free, SHARED.newOrReno, SHARED.warranty, SHARED.area],
    related: ['entertainment', 'furniture', 'closets'],
    note: 'Preview note: no photos yet. Cathy, send sports room photos and we\'ll add them.',
  },
};
