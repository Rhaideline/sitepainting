import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * NEWBURYPORT, MA.
 *
 * Facts come from the Wikipedia article on Newburyport (incorporation 1764 and
 * 1851, ridge and street layout, Joppa Flats, Plum Island, parks, I-95, Route 1,
 * MBTA terminus, landmarks), NeighborhoodScout housing-age shares (about 46.5%
 * of homes built before 1939, 25.5% from 1970 to 1999, 19.5% from 1940 to 1969,
 * about 10% since 2000) and published Plum Island flood and erosion reporting.
 * The only PermitFact is the EPA Renovation, Repair and Painting page, which
 * was opened and read. Local historic-district paint rules were not found, so
 * the pages tell owners to ask the city before choosing exterior colors.
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. Environmental Protection Agency, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Rule',
  rules: [
    'The RRP Rule requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with employees trained in lead-safe work practices.',
    'That requirement covers all firms, including sole proprietorships, and it also applies to landlords and property managers who do or hire this work in rental housing.',
    'The rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of the home or renovate and sell for profit.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so confirm the state’s current requirements as well.',
  ],
};

export const newburyportProfile: CityProfile = {
  slug: 'newburyport',
  county: 'Essex County',
  zips: ['01950'],
  areas: ['Downtown and the Waterfront', 'High Street ridge', 'Joppa and Joppa Flats', 'South End', 'Plum Island', 'Low Street'],
  housing:
    'Newburyport became a separate town in 1764 on 647 acres and a city in 1851. About 46.5% of its homes were built before 1939, roughly 19.5% between 1940 and 1969, about 25.5% between 1970 and 1999 and around 10% since 2000, with a citywide median year built in the early 1950s depending on the source. The result is a tight core of Federal, Georgian and Greek Revival houses along High Street and the cross streets, Victorian and mill-era two-families, then postwar capes and later subdivisions toward the edges.',
  ground:
    'The city sits on a ridge on the south bank of the Merrimack River, with the river and Merrimac Street below and the Newbury marshes beyond. High Street runs along the top of the ridge, Low Street along the marsh edge, and the bank steps down to the marshes at Joppa Flats. The portion of Plum Island in the city is a barrier beach with low bayside houses facing storm surge, erosion and flooding. About 21% of the city’s area is water, so wind-driven spray, river humidity and winter freeze-thaw all reach exterior paint.',
  landmarks: [
    'Newburyport Custom House Museum (1835)',
    'Cushing House Museum and Garden (c. 1808)',
    'Old South Church',
    'Waterfront Park and Market Square',
    'Plum Island Lighthouse (1838)',
    'Maudslay State Park',
    'Atkinson Common',
    'Joppa Park',
  ],
  roads: ['Interstate 95', 'U.S. Route 1 (Newburyport Turnpike)', 'High Street', 'Merrimac Street', 'State Street', 'Plum Island Turnpike'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'newburyport/interior-painting',
  title: 'Interior Painting in Newburyport, MA for Older Homes',
  description:
    'Interior painting for Newburyport, MA houses: Federal plaster, wide-board trim, Victorian two-families and lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting in Newburyport, Massachusetts',
  lede:
    'Plaster walls, deep window casings and layers of old paint: how interior work is planned in a city where nearly half the houses predate 1939.',
  intro: [
    'Newburyport was laid out in 1764 on a small piece of land by the Merrimack, and it shows indoors. About 46.5% of the city’s homes were built before 1939, which means that for many owners an interior paint job is really a job on plaster, old woodwork and several generations of coatings. High Street captains’ houses, Victorian two-families off State Street, mill-era housing and postwar capes in the South End all ask for different prep.',
    'This page is written for someone about to compare estimates. It covers what is usually hiding under the paint in Newburyport rooms, how lead-safe rules apply to houses built before 1978, how to handle trim that has been painted thirty times, and what to ask before you sign. Mass Painters Pro takes requests through the free estimate form on this site, and the information below applies whichever painter you hire.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Lath and Settling in a Ridge-Top Colonial',
      paragraphs: [
        'Many houses along High Street and the cross streets still have plaster over wood lath. After two centuries of seasonal movement, the walls carry hairline cracks off door corners, shallow waves, patched holes from old wiring and ceilings that sag slightly between joists. The sound approach is to remove anything that sounds hollow, re-secure loose plaster, bridge cracks with mesh or flexible compound, skim where needed, and prime every repair before the first finish coat.',
        'Skipping that sequence produces the familiar result: patches that flash dull against the surrounding wall when afternoon light crosses the room. Ask any painter how repairs will be primed, because that single step separates walls that look even from walls that look fixed.',
        'Postwar houses in the South End and the later subdivisions are mostly drywall, but they have their own habits: nail pops, tape seams that telegraph through flat paint, and kitchen walls coated in decades of grease. Those need cleaning and sealing instead of plaster work.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Houses Built Before 1978 and the EPA Lead Rule',
      intro:
        'With so much of Newburyport built long before 1978, lead-safe practices are part of ordinary interior work here, not an exotic add-on. This is the federal rule, as published by EPA.',
      permit: LEAD_RRP,
    },
    {
      kind: 'cards',
      heading: 'Five Newburyport Rooms That Take Longer Than They Look',
      intro: 'These come up repeatedly in houses of the type found in this city.',
      items: [
        {
          title: 'The parlor with a nine-foot plaster ceiling',
          text: 'Tall ceilings mean scaffolding or staging, and old plaster ceilings often need re-securing before they take paint. Ask whether access equipment is part of the quote.',
        },
        {
          title: 'The deep window casing',
          text: 'Thick masonry-style walls and six-over-six sash create layered casings with sills, stops and stool all in one opening. Each needs sanding between coats to avoid ridges.',
        },
        {
          title: 'The attic bedroom under the eaves',
          text: 'Slopes, knee walls and angled returns multiply edge work. The painted area is small, but cutting in takes much more time than the floor area suggests.',
        },
        {
          title: 'The river-side bathroom',
          text: 'Humid air from the Merrimack and a weak fan produce peeling ceilings and returning mildew. Cleaning the surface and fixing ventilation matter as much as the paint selected.',
        },
        {
          title: 'The cellar stair and utility wall',
          text: 'Walls near granite or brick foundations can wick moisture. Painting over damp surfaces fails, so the source has to be found before any primer goes on.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Careful Walk-Through of Your House Should Go',
      intro: 'A real estimate for an older Newburyport home usually follows a sequence like this.',
      steps: [
        { title: 'Test before you sand', desc: 'If the house predates 1978, the first question is whether lead-containing paint is present and which practices apply to the surfaces being touched.' },
        { title: 'Walk every room, not just the one you called about', desc: 'The painter should look at ceilings, closets, stair walls and trim, because those reveal how much repair the whole project involves.' },
        { title: 'Agree on the repair list', desc: 'Cracks, loose plaster, stained ceilings and failed caulk lines should be written into the proposal instead of left as surprises.' },
        { title: 'Choose sheen by room, not by habit', desc: 'Flat for ceilings, a washable eggshell or satin for family areas and a harder semi-gloss on trim is a common starting point, adjusted for how each room is used.' },
        { title: 'Plan the furniture and the dust', desc: 'Occupied homes need masking, drop cloths and a daily cleanup routine, discussed ahead of time instead of improvised.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign: Questions to Put to Any Interior Painter',
      intro: 'Plain questions that separate a thorough bid from a vague one.',
      items: [
        'Is the house built before 1978, and how will lead-safe work practices be applied?',
        'How will plaster cracks and failed patches be repaired and primed?',
        'What is included for ceilings, closets and the inside of doors?',
        'How many coats are planned on walls, and how many on trim?',
        'Who moves furniture, and how are floors and stair treads protected?',
        'How will rooms be sealed off from dust while you are living in the house?',
        'What happens if hidden damage turns up behind wallpaper or a stained ceiling?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Color in Rooms That Get Strong Waterfront Light',
      paragraphs: [
        'Newburyport rooms facing the river or the marsh receive bright, shifting light that can turn a gray green or a warm white pink by midafternoon. Test large samples on two walls, look at them in morning and evening light, and leave them up for a couple of days before deciding.',
        'For houses with period character, many owners keep trim in a soft white or a muted historic tone and put more personality in the walls. Ceiling color matters too; very white ceilings in rooms with old plaster show every ripple, so a slightly softer tone often hides imperfections better.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a Newburyport house built in the 1800s automatically have lead paint?',
      a: 'It is likely that some layer of lead-containing paint exists in a house of that age, particularly on trim, doors and windows. Testing shows where it is, and the lead-safe practices described by EPA apply to paid work in pre-1978 homes.',
    },
    {
      q: 'Can plaster cracks in my High Street-area house just be filled and painted?',
      a: 'Small hairline cracks can be bridged with flexible material and primed, but cracks that keep returning or plaster that sounds hollow usually need securing or skim work first. Filling alone tends to fail within a season or two.',
    },
    {
      q: 'Why does the paint on my bathroom ceiling near the river keep peeling?',
      a: 'Persistent humidity is the usual cause, often combined with a weak exhaust fan or a ceiling that was painted without cleaning mildew first. The fix is ventilation plus proper cleaning and a moisture-tolerant primer, not another coat of the same product.',
    },
    {
      q: 'How should I prepare a room in an older Newburyport house before painters arrive?',
      a: 'Clear small items and wall hangings, tell the painter about any past water stains or repairs, and agree on who will move heavy furniture. Pets and children should be kept out of the work area, especially when sanding is involved in a pre-1978 house.',
    },
    {
      q: 'Is it worth repainting trim that already has many layers of paint?',
      a: 'Often yes, but the buildup matters. Where detail has softened under layers of paint, scraping and sanding back to a stable edge before priming gives a crisper result than painting over the top.',
    },
    {
      q: 'What sheen should I pick for walls in a rental two-family near downtown?',
      a: 'A washable eggshell or satin tends to handle scuffs and cleaning better than flat, while ceilings can stay flat. Tenants, hallways and kitchens are the places where durability pays for itself.',
    },
  ],
  links: [
    { label: 'Exterior painting for Newburyport clapboards and trim', href: '/newburyport/exterior-painting', note: 'Salt air, river humidity and siding care for the outside of the same houses.' },
    { label: 'Cabinet refinishing in Newburyport kitchens', href: '/newburyport/cabinet-refinishing', note: 'Worth reading if the kitchen is part of the plan.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on why pre-1978 houses need special handling.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'newburyport/exterior-painting',
  title: 'Exterior Painting in Newburyport, MA: Salt & River Air',
  description:
    'Exterior painting in Newburyport, MA: clapboard and trim on Merrimack-side houses, salt and humidity wear, and season windows. Free online estimate.',
  h1: 'Exterior Painting in Newburyport, Massachusetts',
  lede:
    'Clapboard, trim and porches that face river wind, marsh humidity and New England winters, and how to keep paint on them.',
  intro: [
    'Newburyport sits on a ridge above the Merrimack River, with marsh to the south and the Atlantic a short distance east. About a fifth of the city’s area is water, and the weather that comes with it does real damage to paint: wind-driven spray, long damp stretches, and cold snaps that freeze whatever moisture got in. An exterior job here is judged by how well it handles those conditions, not by how it looks in the first month.',
    'This page looks at the outside of Newburyport houses from the ground up: what the exposure does to wood, how siding and trim differ, when the weather actually allows good work, and what to ask a painter. Requests to Mass Painters Pro come in through the free estimate form on this site.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Year of Weather on the Merrimack, Season by Season',
      intro: 'Paint cures on its own schedule, and Newburyport’s climate sets the calendar.',
      items: [
        { title: 'May and June: the drying-out period', text: 'Surfaces finally dry out after the wet months, so scraping, repairs and priming can start. River fog and marsh dampness still linger on some mornings, which affects when work can begin.' },
        { title: 'Midsummer: the dependable stretch', text: 'The most dependable stretch for full coats. Wood is dry, days are long and overnight temperatures stay in a range that most exterior paints need.' },
        { title: 'August heat on south-facing walls', text: 'Heat and direct sun can make south-facing clapboards too hot to paint without schedule changes. Humid mornings can also delay the start of a day’s work.' },
        { title: 'September and October trim window', text: 'Often a good window for trim and second coats, with cooler nights. Watch for dew in the evening, since coatings that get wet before they set can fail early.' },
        { title: 'Deep winter: inspect, do not paint', text: 'Usually not suitable for exterior coatings. It is, however, the right time to inspect for lifted clapboards, loose flashing and failing caulk before the next season.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Spray, Fog and Freeze-Thaw Do to Paint Here',
      paragraphs: [
        'Salt does not need to be visible to matter. Houses near Plum Island, Joppa Flats and the waterfront pick up a thin film of airborne salt that holds moisture against the surface and accelerates peeling at edges, nail heads and bottoms of boards. Washing the house before painting is more than cosmetic; paint applied over salt and mildew bonds poorly.',
        'Freeze-thaw does the rest. Water that enters through a gap in caulk or a cracked board end freezes, expands and lifts the paint film from beneath. The pattern is easy to recognize: bubbles and flaking along window corners, under sills and along the lower courses of siding. Fixing those entry points matters more than the choice of topcoat.',
        'Houses on the High Street ridge and those on the riverbank take wind from different directions, so one elevation of a house often fails years before the others. A good inspection records which sides are worst and why.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Newburyport Siding Types and What Each Needs',
      intro: 'The same paint does not behave the same way over different surfaces.',
      columns: ['Siding or surface', 'Common in', 'Main exterior concern', 'Typical prep'],
      rows: [
        ['Wood clapboard', 'Federal, Georgian and Victorian houses', 'Moisture entering at butt joints and lower edges', 'Scrape, sand, repair, spot-prime, caulk, two finish coats'],
        ['Wood shingles', 'Capes and shore cottages', 'Cupping, salt and mildew on texture', 'Wash, dry, prime or stain depending on condition'],
        ['Cement-fiber board', 'Newer infill and additions', 'Edges and cut ends that were never sealed', 'Clean, prime exposed edges, topcoat'],
        ['Vinyl or aluminum', 'Mid-century houses', 'Fading and chalking, limited paint options', 'Wash, test adhesion, use suitable coating if painting at all'],
        ['Trim, cornices and porch rails', 'Everywhere', 'Horizontal surfaces that hold water', 'Fill, prime, back-prime replacement boards, caulk'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Clapboard Elevation',
      intro: 'The order matters more than the speed.',
      steps: [
        { title: 'Wash and let it dry', desc: 'Remove salt film, mildew and chalk, then allow the wood to dry fully. Painting damp clapboards traps moisture behind the film.' },
        { title: 'Scrape and sand to sound edges', desc: 'Remove loose paint back to a firm edge and feather it. On houses built before 1978, lead-safe practices apply to this stage.' },
        { title: 'Repair what is rotted', desc: 'Replace or fill damaged boards, sills and corner pieces. Painting over soft wood only buys a short stretch of appearance.' },
        { title: 'Prime bare wood and repairs', desc: 'Spot priming protects the bare areas that will otherwise absorb moisture first.' },
        { title: 'Caulk the right joints', desc: 'Seal trim-to-siding and window-casing joints, but leave the bottom edges of clapboards open so the wall can dry.' },
        { title: 'Apply finish coats in good weather', desc: 'Two coats on prepared surfaces, timed to temperature and dew point, hold up better than one thick coat.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Warning Signs on a Newburyport House Exterior',
      items: [
        { title: 'Flaking along the lowest boards', text: 'Splashback and ground moisture shorten paint life on the lowest boards, so recurring failure there points to drainage or landscaping contact.' },
        { title: 'Dark streaks under eaves and on north walls', text: 'Mildew thrives where sun is limited and air is damp. It needs to be killed and washed, not painted over.' },
        { title: 'Hairline splits at board ends', text: 'These let water in. Left open through winter they become full rot by the next season.' },
        { title: 'Rust stains from nail heads', text: 'Uncoated nails near the coast corrode and bleed through paint. They should be set and spot-primed with a rust-blocking product.' },
        { title: 'Chalky powder when you rub the wall', text: 'The coating has broken down from sun and weather. Washing and proper priming are required before any new paint.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for the Painter Before the Scaffold Goes Up',
      items: [
        'How will lead-safe practices be applied if the house was built before 1978?',
        'Is the wood being washed, and how long is it allowed to dry before priming?',
        'Which boards or trim pieces need repair, and is that priced separately?',
        'What is the plan for caulking, and will clapboard bottoms stay open?',
        'Which elevations get worked first, and how does the schedule handle weather and dew?',
        'If the house is in a historic area, have colors and materials been checked with the city?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Newburyport clapboard house need repainting?',
      a: 'There is no fixed number. Conditions decide it: sun, wind, nearby water, quality of the last prep and the paint used. Exposed elevations facing the river often need attention sooner than sheltered sides, so inspect each wall separately.',
    },
    {
      q: 'Does salt air from Plum Island reach homes in the middle of the city?',
      a: 'Salt travels inland on wind, and the effect is stronger near the water. Houses along the river, Joppa Flats and the island see the most, but a film of salt can reach inland streets in storms.',
    },
    {
      q: 'Should I check with the city before changing my exterior colors in the historic downtown?',
      a: 'Yes, it is a sensible precaution. Newburyport has a Historical Commission and a protected historic core, and rules differ by property, so ask the city whether your address has review requirements before you commit to colors or materials.',
    },
    {
      q: 'What month is best to paint my Newburyport house exterior?',
      a: 'Late spring through early fall generally offers the dry, moderate conditions exterior coatings need. The exact window depends on temperature, humidity and dew, and a good painter adjusts the schedule rather than forcing work in marginal weather.',
    },
    {
      q: 'Why did my paint peel on the north side of my house within two years?',
      a: 'North walls stay damp longer, grow mildew and dry slowly. Peeling there usually means moisture was already in the wood or the surface was not cleaned and primed properly before the last paint job.',
    },
    {
      q: 'Can I paint over old shingles on a Plum Island cottage?',
      a: 'Often yes, after washing and drying them thoroughly and treating any cupped or damaged shingles. Salt and constant wind make surface prep especially important on island houses.',
    },
  ],
  links: [
    { label: 'Interior painting for Newburyport homes', href: '/newburyport/interior-painting', note: 'Plaster, trim and lead-safe prep inside the same houses.' },
    { label: 'Choosing exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'General guidance on coatings for freeze-thaw and humidity.' },
    { label: 'Newburyport painting overview', href: '/newburyport', note: 'All four services in one place.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your house and elevations in the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'newburyport/cabinet-refinishing',
  title: 'Cabinet Refinishing in Newburyport, MA Kitchens',
  description:
    'Cabinet refinishing for Newburyport, MA kitchens: older built-ins, small layouts, finish choices and refinish-or-replace advice. Free estimate online.',
  h1: 'Cabinet Refinishing in Newburyport, Massachusetts',
  lede:
    'Refinishing kitchen and bath cabinets in a city of small, old kitchens where replacing everything is rarely simple.',
  intro: [
    'Newburyport kitchens are rarely the open, rectangular rooms in a catalog. In a house from the 1800s, the kitchen is often a former back room or rear ell with a chimney wall, an uneven floor and a window where the sink wants to be. In a mid-century cape it may be an eight-by-ten galley with its original wood boxes. About 46.5% of the city’s homes were built before 1939 and roughly 19.5% between 1940 and 1969, so many cabinets here are either very old or very much the product of one remodel decades ago.',
    'That is why refinishing is worth considering. The boxes are often sturdy, the layout works for the room, and the problem is the finish: yellowed varnish, worn edges near the stove, chipped paint on door frames. This page explains how refinishing differs from a repaint, what finishes suit these kitchens and how to decide between refinishing and replacement. You can request a free estimate through the form on this site.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for a Tired Newburyport Kitchen',
      intro: 'The right choice depends on the boxes, the layout and what bothers you about the kitchen.',
      columns: ['Option', 'Best when', 'Limits', 'Disruption'],
      rows: [
        ['Refinish existing cabinets', 'Boxes are solid and the layout works', 'Cannot change door style or add storage', 'Moderate; doors leave the house, boxes are finished in place'],
        ['Reface with new doors and drawer fronts', 'Boxes are good but the door style is wrong', 'Costs more than refinishing and still keeps the old layout', 'Moderate to high'],
        ['Replace the cabinets', 'Boxes are damaged, water-warped or the layout fails', 'Often requires countertop and plumbing changes in small old rooms', 'High; weeks without a kitchen'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Cabinets in an Old Newburyport Kitchen',
      paragraphs: [
        'Start with the boxes. Press along the bottom of the sink base, check the inside of the cabinet beside the dishwasher and look at the toe-kick under the refrigerator. Swollen particleboard and soft plywood mean water has been there, and refinishing will not fix that. Solid wood face frames and plywood boxes in decent condition are good candidates.',
        'Next look at the doors. Painted cabinets from the mid-century era often carry many coats, with the corners of panels rounded off by buildup. Stained and varnished doors from the 1970s through the 1990s usually have worn finish at the pulls and above the stove, where cooking grease has softened the coating.',
        'Finally check the hardware and the room itself. Hinges from several decades ago are often the real source of sagging doors, and the layout may have a corner or awkward filler panel that a different arrangement of pulls and doors can make less obvious.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Proper Cabinet Refinish Involves, Step by Step',
      steps: [
        { title: 'Label and remove', desc: 'Doors, drawer fronts and hardware come off and are numbered so they return to the same opening and hinge position.' },
        { title: 'Degrease heavily', desc: 'Kitchen cabinets carry invisible cooking film. Without strong cleaning, new coatings do not bond and later peel at edges.' },
        { title: 'Repair and fill', desc: 'Dents, chipped corners and old hinge holes are filled and sanded flush. Open grain on oak can be filled for a smoother look if desired.' },
        { title: 'Scuff and prime', desc: 'A bonding primer suited to the existing finish gives the topcoat something to hold. This step determines durability more than the topcoat does.' },
        { title: 'Apply finish coats in a dust-controlled space', desc: 'Thin, even coats on doors laid flat, with drying time between each, produce a smooth surface.' },
        { title: 'Cure before reassembly', desc: 'Coatings can feel dry long before they are hard. Allowing the finish to cure before hanging doors and reinstalling hardware prevents prints and chipping.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices That Suit Newburyport Kitchens',
      items: [
        { title: 'Satin painted finish in a soft white', text: 'Keeps small, dim rooms bright and works with period woodwork elsewhere in the house. Also forgiving of daily handling.' },
        { title: 'Deep green or navy on lower cabinets', text: 'Uses color to anchor a kitchen without changing the layout, popular in older homes with white uppers.' },
        { title: 'Restored natural wood tone', text: 'Where solid wood is in good shape, a cleaned and re-coated stain can look more at home than paint in a period house.' },
        { title: 'Two-tone with a painted island', text: 'Where a kitchen was opened up in a later remodel, a different color on the island separates the work area from the rest of the room.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ask This Before a Single Door Comes Off Its Hinges',
      items: [
        'Will doors be refinished in a shop or on site, and how long will they be out of the house?',
        'How are surfaces degreased and what bonding primer is used?',
        'Are boxes, face frames and the inside of cabinets included?',
        'What is the plan for open-grain wood such as oak, if present?',
        'Who handles hinges, pulls and soft-close hardware replacement?',
        'How long should the finish cure before heavy use?',
        'Is the house built before 1978, and how will lead-safe practices apply to any old coatings?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Through It in a Kitchen Without Much Room',
      paragraphs: [
        'In a small Newburyport kitchen, the disruption is mostly about where things go. Dishes, pantry items and small appliances need a home for several days, and the sink and stove should stay usable as far as possible. Ask the painter to sequence the work so that the kitchen is never entirely without cabinets over a weekend you are hosting.',
        'Plan for cooking elsewhere for a few days around the finish stages. Fumes and dust are managed with ventilation and masking, but a freshly coated door still needs time before it is handled.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the cabinets in a pre-1900 Newburyport house be refinished?',
      a: 'Often yes, provided the boxes are sound. Solid wood and plywood can be cleaned, repaired and recoated. If original painted cabinets carry old coatings, lead-safe practices are required for paid work in a pre-1978 house.',
    },
    {
      q: 'Is refinishing cabinets cheaper than replacing them in a small kitchen?',
      a: 'Typically refinishing costs less than replacement because the boxes, countertops and plumbing stay in place. Costs depend on the condition of the boxes and the number of doors, so compare written estimates rather than relying on a rule of thumb.',
    },
    {
      q: 'Will refinished doors stay smooth near my stove?',
      a: 'They can, if grease is fully removed and a proper bonding primer and durable topcoat are used. Areas beside the range and under the vent hood are the first to show wear, so ask how those are being handled.',
    },
    {
      q: 'What should I do about water-damaged sink base cabinets?',
      a: 'Fix the leak first. Swollen or soft sink bases usually need to be replaced or repaired before any finish is applied, because paint will not hold on damaged material.',
    },
    {
      q: 'Can oak cabinets from the 1980s look current after refinishing?',
      a: 'Yes, though the pronounced grain shows through paint unless it is filled. Decide whether you want that texture, and discuss grain filling with the painter before approving a color.',
    },
    {
      q: 'How long should I wait before loading dishes back in my refinished cabinets?',
      a: 'Coatings feel dry well before they reach full hardness. Ask the painter for the specific cure time of the finish used, and be gentle with doors and shelves until then.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the refinish-or-replace decision.' },
    { label: 'Interior painting in Newburyport', href: '/newburyport/interior-painting', note: 'Walls and trim to go with new cabinet color.' },
    { label: 'Paint finishes and textures explained', href: '/blog/paint-finishes-textures-guide', note: 'Sheen options and how they wear.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send kitchen photos and door counts through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'newburyport/commercial-painting',
  title: 'Commercial Painting in Newburyport, MA Storefronts',
  description:
    'Commercial painting in Newburyport, MA: downtown storefronts, restaurants, offices and marine buildings, scheduled around open hours. Free estimate.',
  h1: 'Commercial Painting in Newburyport, Massachusetts',
  lede:
    'Storefronts, restaurants, offices and light-industrial space, painted around the hours when Newburyport is actually busy.',
  intro: [
    'Newburyport’s commercial life is concentrated and visible. Downtown around State Street, Inn Street and Market Square, shops, restaurants and offices occupy brick and wood buildings from the seaport era. Waterfront Park draws visitors, boatyards and marine businesses work along the Merrimack, and an industrial park near the Newbury marshes provides a wide range of jobs. The city is also a rail terminus on the MBTA Newburyport/Rockport line and sits on Interstate 95 and Route 1, so foot and vehicle traffic is steady.',
    'For a business owner, painting here is mostly a scheduling and finish problem. A tenant cannot close during a summer weekend, a restaurant has health-code surfaces to protect and a street-facing facade has to look right from the sidewalk. This page covers how commercial painting is typically planned in these conditions. Requests start with the free estimate form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around Open Doors on State Street and Market Square',
      paragraphs: [
        'Downtown Newburyport depends on visitors in the warm months, and weekends in summer and during events are when most shops earn their year. Work on an occupied storefront is usually done early in the morning, after closing or on the quietest weekdays, with fast-curing products where the project allows and a plan for odors.',
        'The plan should be written down: what area is closed when, how entries are kept clear, how wet-paint signs are used and who is the contact on site. Without that, a three-day job can turn into a two-week interruption.',
        'For tenants, the lease matters too. Many leases require landlord approval of colors and finishes, and some require restoration at the end of the term. Check before choosing a bold color.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Across Newburyport',
      items: [
        { title: 'Brick and wood storefronts from the seaport era', text: 'Old masonry and wooden trim need careful prep and, on street fronts, a color scheme that fits the block.' },
        { title: 'Dining rooms and their kitchens', text: 'Kitchens and dining rooms need washable, durable finishes, and cleaning and odor control must be planned around service hours.' },
        { title: 'Offices in former houses', text: 'Many offices occupy former homes with plaster walls, original trim and pre-1978 coatings, so lead-safe rules can apply.' },
        { title: 'Marine and boatyard buildings', text: 'Metal siding, wood sheds and shop interiors face salt, moisture and wear, and need products suited to those conditions.' },
        { title: 'Industrial park and flex space', text: 'Large open walls, ceilings and floor markings, usually painted on a schedule that avoids production time.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching the Coating to the Commercial Space',
      columns: ['Space', 'Priority', 'Typical approach'],
      rows: [
        ['Retail sales floor', 'Fast turnaround, clean lines', 'Night or early-morning work, durable low-odor finishes'],
        ['Restaurant dining room', 'Washability, color consistency', 'Scrubbable satin on walls, semi-gloss on trim'],
        ['Commercial kitchen', 'Cleanable, moisture-resistant surfaces', 'Specialized coatings applied to properly prepared surfaces'],
        ['Office suite', 'Minimal disruption to staff', 'Section-by-section phasing, weekend work as needed'],
        ['Exterior storefront', 'Weather resistance and curb appeal', 'Wash, repair, prime, and two coats timed to the season'],
        ['Warehouse or shop', 'Durability and safety', 'Floor coatings, wall protection and clear zone marking'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Commercial Job Without Losing a Business Week',
      steps: [
        { title: 'Walk the site with the person who runs it', desc: 'The owner or manager knows the busiest hours, delivery times and sensitive areas better than any plan.' },
        { title: 'Map zones and a calendar', desc: 'Divide the space into areas that can be closed in turn and assign each to a time window.' },
        { title: 'Choose products for the use', desc: 'Low-odor coatings, washable finishes and slip-conscious floor products depend on what happens in each room.' },
        { title: 'Protect inventory and equipment', desc: 'Cover shelving, registers and displays, and agree who moves what before the first day.' },
        { title: 'Walk the finished work together', desc: 'A punch-list walk at the end catches missed spots before the crew leaves.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Verify Before Hiring a Commercial Painter in Newburyport',
      items: [
        'Does the written plan show work hours, closed areas and a contact person?',
        'Has the landlord or lease been checked for color, finish and restoration rules?',
        'Is the building older than 1978, and how will lead-safe practices apply?',
        'Are paint products suited to food service, moisture or heavy traffic where needed?',
        'Who protects inventory, signage and equipment?',
        'How are waste, dust and odors handled in a shared building?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Around the Newburyport Calendar',
      items: [
        { title: 'Before the visitors arrive', text: 'Good for exterior prep and repairs before tourist traffic builds, and for refreshing interiors before opening for the season.' },
        { title: 'Peak tourist weeks', text: 'Busy for downtown retail and restaurants; interior work is mostly done overnight, and exteriors early in the day.' },
        { title: 'After Labor Day', text: 'A strong window for exterior coatings in cooler, drier weather and for touch-ups before the holidays.' },
        { title: 'The quiet months', text: 'Quieter for many businesses, which makes it a practical time for interior renovations that need longer closures.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a downtown Newburyport shop be painted without closing?',
      a: 'Often yes, with work done early in the morning, late at night or section by section. It depends on the size of the space, the type of coating and how much disruption the business can accept.',
    },
    {
      q: 'Do I need landlord approval to repaint my rented storefront?',
      a: 'Many leases require it, especially for exterior colors and signage. Check your lease and ask the landlord in writing before choosing colors.',
    },
    {
      q: 'What paint is appropriate for a restaurant dining room?',
      a: 'A scrubbable finish such as satin or semi-gloss is common because walls need to be cleaned often. The right product also depends on moisture, cooking residue and the existing surface.',
    },
    {
      q: 'Does lead-safe work apply to an office in a converted older house?',
      a: 'It can. EPA’s rule covers work that disturbs paint in housing and child-occupied facilities built before 1978, and it is worth confirming how it applies to your building and use.',
    },
    {
      q: 'How do I protect inventory during a painting project?',
      a: 'Agree in advance on who moves and covers stock, shelving and equipment, and keep sensitive items out of the work zone. A walk-through before work starts is the best time to settle this.',
    },
    {
      q: 'Is it better to paint a boatyard or marine building in a particular season?',
      a: 'Most exterior coatings need dry, moderate weather, so late spring through early fall is usually the working window. Salt and moisture mean surface prep is as important as the coating itself.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling advice for owners.' },
    { label: 'Exterior painting in Newburyport', href: '/newburyport/exterior-painting', note: 'How salt air and river humidity affect building exteriors.' },
    { label: 'Commercial painting in Salem', href: '/salem/commercial-painting', note: 'Another North Shore seaport downtown with similar concerns.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us your hours and the spaces involved.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const newburyportHub: LocalPage = {
  key: 'newburyport',
  title: 'Painting Contractor in Newburyport, MA | Mass Painters Pro',
  description:
    'Painting in Newburyport, MA: interior, exterior, cabinet refinishing and commercial work for a historic Merrimack River seaport. Request a free estimate.',
  h1: 'Painting in Newburyport, Massachusetts',
  lede:
    'A seaport city with Federal houses, river weather and a busy downtown, and what that means for the paint on your property.',
  intro: [
    'Newburyport started as a part of Newbury in 1764, covering only 647 acres, and became a city in 1851. Its High Street ridge, Merrimac Street waterfront, South End, Joppa and Plum Island each have a different character, and so does the painting that each needs. Roughly 46.5% of homes were built before 1939, which is why plaster, wooden clapboards and old coats of paint come up so often.',
    'Mass Painters Pro serves Massachusetts and takes requests through a free estimate form. The pages below split the work into the four services we offer, each with local detail on what a Newburyport owner should know before hiring anyone.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Work, Newburyport Style',
      items: [
        { title: 'Plaster and trim indoors', text: 'Plaster, deep casings and lead-safe prep in houses built before 1978. See the interior painting page for what to ask.' },
        { title: 'Outside on the river and marsh', text: 'Clapboards, shingles and trim that deal with salt, fog and freeze-thaw. See the exterior painting page for seasons and siding.' },
        { title: 'Kitchens that stay where they are', text: 'Refinishing solid cabinets in small old rooms. See the cabinet refinishing page for refinish-versus-replace guidance.' },
        { title: 'Downtown and waterfront businesses', text: 'Storefronts, restaurants and marine buildings, painted around opening hours. See the commercial painting page.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Ridge, a River and a Marsh: How Newburyport Is Laid Out',
      paragraphs: [
        'The city was laid out on the elevated south bank of the Merrimack, between the river and the Newbury marshes. Merrimac Street runs along the waterfront, High Street sits along the top of the ridge, and cross streets such as State, Green and Market connect them. Low Street follows the marsh edge, and the bank drops to Joppa Flats beyond downtown.',
        'This geography shapes exposure. Houses on the ridge take wind, houses near the river take damp, and houses toward the marsh see long wet stretches. A painter who has seen all three zones can tell you why one elevation fails years before another.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Where in Newburyport You Live Changes the Painting Plan',
      columns: ['Area', 'Typical buildings', 'Main painting concern'],
      rows: [
        ['High Street ridge', 'Federal and Georgian houses', 'Plaster interiors, trim detail, historic-color questions'],
        ['Downtown and Waterfront', 'Brick and wood storefronts, mixed-use buildings', 'Scheduling around business, street-facing finishes'],
        ['Joppa and Joppa Flats', 'Smaller houses by the river and marsh', 'Humidity, salt and mildew'],
        ['South End', 'Capes, two-families and postwar houses', 'Drywall repairs, siding upkeep'],
        ['Plum Island', 'Seasonal and year-round shore houses', 'Wind, spray and storm exposure'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Message to Finished Walls: What to Expect',
      intro: 'The sequence is the same whether the project is one bedroom or a whole house.',
      steps: [
        { title: 'Send the details', desc: 'Describe the property, the rooms or elevations involved and anything you already know about damage, using the online form.' },
        { title: 'Get a look at the property', desc: 'Older Newburyport buildings hide problems under paint, so a visit tells more than photos can.' },
        { title: 'Review a written scope', desc: 'Repairs, priming, coats, schedule and cleanup should all be on paper before you agree to anything.' },
        { title: 'Schedule around weather and life', desc: 'Exterior work follows the dry months; interior and cabinet work can be fitted around your household or business hours.' },
        { title: 'Walk the finished job', desc: 'A final inspection with the painter catches touch-ups while everyone is still on site.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Pre-1978 Houses Change the Conversation Here',
      paragraphs: [
        'Newburyport’s housing is old enough that lead paint is a normal topic, not a rare one. Federal rules require paid contractors who disturb paint in homes and child-occupied buildings built before 1978 to be certified and trained in lead-safe practices, and EPA’s program page at epa.gov explains who the rule covers. The interior and exterior pages for the city go further into what that means for each type of job.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Things to Settle Before Any Painter Starts',
      items: [
        'Confirm the age of the house and the lead-safe approach.',
        'If you are in a historic area, ask the city about exterior review before choosing colors.',
        'Get written scope: what is repaired, primed and coated.',
        'Agree on schedule, weather plan and daily cleanup.',
        'Ask for a written estimate through the free estimate form and compare like for like.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Neighbors Up and Down the Merrimack',
      paragraphs: [
        'If you own property in several towns along the river, or are comparing conditions, the pages for Salem and Haverhill cover a different mix of coastal and mill-town housing. Newburyport’s combination of preserved seaport architecture and open water is unusual even on the North Shore.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kind of painting is most common in Newburyport?',
      a: 'With so many older houses, interior plaster and trim work and exterior clapboard repainting are the most common. Downtown businesses add a steady need for commercial painting around opening hours.',
    },
    {
      q: 'How do I get a painting estimate for my Newburyport property?',
      a: 'Use the free estimate form on this site to describe the property and the work. Written estimates are easier to compare than verbal ones.',
    },
    {
      q: 'Does Newburyport weather make painting harder than in inland towns?',
      a: 'Salt, river humidity and wind add stress, which makes surface preparation and good weather windows more important. The same techniques apply as inland, but with less margin for shortcuts.',
    },
    {
      q: 'Is my house old enough to need lead-safe painting practices?',
      a: 'Any house built before 1978 may contain lead paint, and EPA’s rule requires certified, trained contractors for paid work that disturbs painted surfaces in those homes.',
    },
    {
      q: 'Can I paint both the inside and outside of my house in one season?',
      a: 'Yes, and many owners do. Exterior work needs the dry months, while interior work can fill gaps in the schedule.',
    },
  ],
  links: [
    { label: 'Interior painting in Newburyport', href: '/newburyport/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Newburyport', href: '/newburyport/exterior-painting', note: 'Salt, river humidity and siding.' },
    { label: 'Cabinet refinishing in Newburyport', href: '/newburyport/cabinet-refinishing', note: 'Refinishing kitchen cabinets.' },
    { label: 'Commercial painting in Newburyport', href: '/newburyport/commercial-painting', note: 'Downtown and waterfront businesses.' },
    { label: 'Painting in Salem', href: '/salem', note: 'A nearby coastal city with historic housing.' },
  ],
};

export const newburyportPages: LocalPage[] = [interior, exterior, cabinets, commercial];
