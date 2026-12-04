import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * MEDFORD, MA.
 *
 * Sources actually opened or returned in search results:
 *  - EPA Renovation, Repair and Painting program pages (epa.gov), opened.
 *  - Massachusetts Historical Commission Medford survey report (sec.state.ma.us):
 *    suburban growth along trolley routes, three-decker and two-family housing
 *    notable along Boston Avenue and Fellsway.
 *  - National Park Service NRHP listings: Hillside Avenue Historic District
 *    (Colonial Revival, Tudor Revival, Queen Anne, 1875-1899) and Old Ship
 *    Street Historic District (Federal and Greek Revival, shipbuilding area).
 *  - City of Medford welcome guide (search result): city on the Mystic River,
 *    ten neighborhoods including five squares.
 * mass.gov and medfordma.org pages returned 403 to the fetch tool, so no local
 * historic-district rule is stated as fact here.
 */

const RRP_INTERIOR: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program',
  rules: [
    'EPA says any renovation, repair or painting project in a pre-1978 home that has lead-based paint can easily create dangerous lead dust.',
    'Anyone paid to do work that disturbs paint in housing or child-occupied facilities built before 1978 must be certified in lead-safe work practices, and that includes sole proprietors.',
    'The federal agency notes that Massachusetts runs its own EPA-authorized program, so the state’s version of the rules is the one to ask a contractor about.',
    'EPA recommends that homeowners hire a lead-safe contractor who is certified and trained in lead-safe work practices.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA, lead-safe work for painters',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-rrp-program-consumers',
  sourceLabel: 'epa.gov, RRP for consumers',
  rules: [
    'On the consumer page EPA advises owners of older homes to hire a contractor trained in lead-safe work practices before paint is scraped or sanded.',
    'Rental housing is covered: a landlord or property manager of a pre-1978 rental must follow the rule when work disturbs paint, which matters on Medford’s many two- and three-family houses.',
    'The same page says the rule generally does not apply to a homeowner working on their own pre-1978 house, though EPA still points do-it-yourselfers to lead-safe practices.',
    'Exterior scraping is where old paint is most easily spread into soil and walkways, so the question to ask any bidder is how the ground gets protected and cleaned.',
  ],
};

export const medfordProfile: CityProfile = {
  slug: 'medford',
  county: 'Middlesex County',
  zips: ['02155'],
  areas: [
    'Medford Square',
    'Magoun Square',
    'West Medford',
    'South Medford',
    'Medford Hillside (Tufts area)',
    'Lawrence Estates',
    'Symmes Corner',
  ],
  housing:
    'Medford grew as a streetcar suburb of Boston, and the state historical survey notes that three-decker and two-family houses are especially common along Boston Avenue and the Fellsway. Alongside them sit older pockets: the Old Ship Street district near the Mystic River has Federal and Greek Revival houses from the shipbuilding era, and the Hillside Avenue Historic District holds Colonial Revival, Tudor Revival and Queen Anne houses from 1875 to 1899. The result is a city where one block can mix a 19th-century clapboard house, an early 1900s two-family and a mid-century cape.',
  ground:
    'Medford lies along the Mystic River in the Boston basin, with low, river-adjacent ground in the south and rising hillside streets toward Tufts and the north. Low areas near the river stay damp longer after storms, and hillside lots shed water quickly toward the street. Both conditions show up on painted wood: moisture at the base of siding in low spots, and sun-baked, wind-dried south faces on the slopes.',
  landmarks: [
    'Mystic River and the Mystic River Reservation',
    'Tufts University (Medford Hillside)',
    'Hillside Avenue Historic District',
    'Old Ship Street Historic District',
    'Medford Square',
    'Magoun Square',
  ],
  roads: ['Interstate 93', 'Route 16', 'Route 38 (Main Street)', 'Route 60', 'Boston Avenue', 'The Fellsway'],
  permits: [RRP_INTERIOR, RRP_EXTERIOR],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'medford/interior-painting',
  title: 'Interior Painting in Medford, MA: Older Homes Done Right',
  description:
    'Interior painting for Medford homes: plaster walls in two- and three-family houses, trim in older colonials, and lead-safe prep for pre-1978 paint.',
  h1: 'Interior Painting for Medford Homes and Apartments',
  lede:
    'Plaster walls, layered trim and tight stairwells: how interior painting actually works in a city of two-families, triple-deckers and century-old houses.',
  intro: [
    'Walk a few Medford streets and the housing changes every block. Streetcar-era growth left a large supply of two-family and three-decker houses, especially along Boston Avenue and the Fellsway, while older streets near the Mystic River hold Federal and Greek Revival houses from the shipbuilding years. Inside, that means plaster rather than drywall in many rooms, trim that has collected a century of paint, and layouts where a painter works around a family that is still living there.',
    'Good interior work in a house like that is mostly preparation. The color goes on in a day; the cracks, flaking ceilings and glossy old enamel decide whether it still looks right in three years. This page walks through what a Medford homeowner or landlord should expect from the work and what to ask before agreeing to it.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Lath and the Walls Behind Medford’s Paint',
      paragraphs: [
        'Many of Medford’s older houses were built when walls meant plaster over wood lath. Plaster is hard and stable when sound, but it develops hairline cracks as a house moves, and it can loosen from the lath near stairs, bay windows and ceilings under bathrooms. Painting over a loose patch hides it for a month. A careful painter taps the walls, finds the hollow spots, and decides whether each one needs re-securing, skim coating or a patch.',
        'Newer additions and 1950s renovations often brought drywall into the same house, so a single room can have two wall surfaces with different textures. Primer matters here: bare joint compound, old chalky distemper and glossy oil enamel all take paint differently, and a single coat of finish color over all three leaves blotches that show in raking light from a window.',
        'Ceilings deserve their own attention in upstairs units. Water stains from an old roof or a pipe leak need to be sealed with a stain-blocking primer once the leak itself is fixed, otherwise the brown ring returns through two coats of white.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Paint: What EPA Says About Lead-Safe Interior Work',
      intro:
        'A large share of Medford housing predates 1978, so assume the paint under your paint may contain lead. This is the federal rule that governs paid painters in those homes.',
      permit: RRP_INTERIOR,
    },
    {
      kind: 'cards',
      heading: 'Rooms in a Medford Two-Family That Need Extra Thought',
      intro: 'The same ten-gallon job can go well or badly depending on the room.',
      items: [
        {
          title: 'Shared stairwell and entry hall',
          text: 'In a two- or three-family the hall is a common space with heavy wear, scuffed corners and often a different owner for each landing. Agree on one durable washable finish and who pays for it before anything is opened.',
        },
        {
          title: 'Kitchens with decades of grease film',
          text: 'Old kitchens carry a layer of cooking film on walls and ceilings. If it is not degreased first, new paint peels off in sheets within a season.',
        },
        {
          title: 'Bathrooms with weak ventilation',
          text: 'Older baths often have a small fan or none. A mildew-resistant primer and a moisture-rated finish help, but the fan is the real fix.',
        },
        {
          title: 'Bedrooms under a sloped roofline',
          text: 'Cape and bungalow attic rooms have angled ceilings and knee walls that take more cutting-in than a flat box room, and the work is slower than the square footage suggests.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Sequence for Repainting an Occupied Medford Unit',
      steps: [
        {
          title: 'Walk the rooms and mark the problems',
          desc: 'Cracks, stains, loose plaster, peeling trim and failed caulk get marked on a walk-through so nothing is discovered halfway into the job.',
        },
        {
          title: 'Protect floors, radiators and built-ins',
          desc: 'Old hardwood, cast iron radiators and built-in cabinets are masked or covered before sanding begins, because dust travels through plaster-era houses easily.',
        },
        {
          title: 'Repair, patch and spot-prime',
          desc: 'Patches are sanded flush and spot-primed so they do not flash through the finish coat as dull rectangles.',
        },
        {
          title: 'Trim before walls, or the reverse, by plan',
          desc: 'On woodwork with heavy old enamel the sanding and priming happen first, so overspray and dust never land on freshly painted walls.',
        },
        {
          title: 'Two finish coats and a closing walk-through',
          desc: 'Walls and ceilings get their finish coats, the masking comes off while the paint is still slightly soft, and you inspect each room in daylight.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Medford Interiors',
      intro: 'A finish should fit the room’s use, not just the color chip.',
      columns: ['Area', 'Finish that usually fits', 'Why'],
      rows: [
        ['Living room and bedroom walls', 'Matte or eggshell', 'Hides plaster waves and patched cracks better than anything glossier.'],
        ['Kitchen and bathroom walls', 'Satin', 'Wipes clean and resists steam without highlighting every flaw.'],
        ['Door and window trim', 'Semi-gloss', 'Takes scuffs and fingerprints, and shows off crisp, sanded profiles.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and hides roller texture.'],
        ['Stair risers and handrails', 'Durable semi-gloss or enamel', 'Constant contact, so the film has to be hard.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask a Painter Before Work in Your Medford House',
      items: [
        'Was my house built before 1978, and how will you handle paint that may contain lead?',
        'Will loose plaster be tested and repaired, or just painted over?',
        'Which rooms get primer, and what kind, over old glossy or stained surfaces?',
        'How will you protect the stairs, floors and radiators in a house that stays occupied?',
        'What happens to furniture, and who moves it?',
        'How many finish coats are planned for each color change?',
        'How will you handle a second-floor tenant or an owner-occupant on the lower floor?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I have to move out of my Medford apartment while it is painted?',
      a: 'Usually not. Most interior painting is done room by room, and a plan that keeps the kitchen and one bathroom usable lets a household stay. Rooms with heavy sanding, strong-smelling primers or lead-safe containment are the ones where people sometimes sleep elsewhere for a night.',
    },
    {
      q: 'How do I know if the paint in my pre-1978 Medford house has lead?',
      a: 'You cannot tell by looking. A lead test of the specific surface answers it, and a contractor working under lead-safe rules will either test or treat the paint as if it contains lead. Ask which approach they use before the first scraping.',
    },
    {
      q: 'Can plaster cracks in an old Medford house be fixed before painting?',
      a: 'Hairline cracks can be filled with flexible patching compound. Wide or recurring cracks usually mean movement, and loose sections may need to be re-secured to the lath or replaced. A painter should tell you which kind each crack is.',
    },
    {
      q: 'Should I paint the trim in my triple-decker or just the walls?',
      a: 'Trim wears faster than walls and frames every room, so freshly painted walls beside tired trim look unfinished. If budget is limited, painting the highest-traffic trim, like doors and stair parts, along with the walls usually gives a better result than walls alone.',
    },
    {
      q: 'What is the best time of year to paint interiors in Medford?',
      a: 'Interiors can be painted year-round. Winter closed-window weather slows drying and strengthens odors, while spring and fall let you open windows. Heating season is a good time to schedule it if you want projects done before summer.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Medford',
      href: '/medford/exterior-painting',
      note: 'The outside of the same house, where salt, damp and sun do different damage.',
    },
    {
      label: 'Cabinet refinishing in Medford',
      href: '/medford/cabinet-refinishing',
      note: 'Often done with a kitchen repaint to avoid a mismatch between walls and doors.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading before you scrape anything built before 1978.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about the rooms and the age of your house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'medford/exterior-painting',
  title: 'Exterior House Painting in Medford, MA',
  description:
    'Exterior painting in Medford: clapboard, shingles and multi-family siding near the Mystic River, with prep and season notes for New England weather.',
  h1: 'Exterior Painting for Medford Houses',
  lede:
    'What the weather does to Medford siding, how the housing types differ, and when the outside of a house can actually be painted.',
  intro: [
    'Medford sits on the Mystic River in the Boston basin, so houses here take the same freeze-thaw cycles as the rest of eastern Massachusetts plus a steady supply of damp air from the river lowlands. The housing is mixed: Federal and Greek Revival clapboard houses near Old Ship Street, Queen Anne and Colonial Revival houses in the Hillside Avenue district, and a great many early 1900s two-families and triple-deckers laid out along the old streetcar routes.',
    'Each of those wears paint differently. A gabled Queen Anne has dozens of edges where water gets in; a triple-decker has three stories of wall to reach; a cape on a hillside street has a hot south face that bakes the finish. The best exterior job starts by reading which of those conditions your house has.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails on a Medford House First',
      intro: 'These are the areas to inspect before you ask anyone for a number.',
      items: [
        {
          title: 'Bottom courses of siding',
          text: 'Clapboards near the ground, especially on low lots closer to the river, stay damp after rain and peel first.',
        },
        {
          title: 'Window sills and corner boards',
          text: 'End grain absorbs water. Open joints and failed caulk at sills let rot start long before the paint looks bad.',
        },
        {
          title: 'Porch rails and floors on multi-family houses',
          text: 'Back stairs and porches on two- and three-families take foot traffic, rain and snow, and are often the most neglected parts of the building.',
        },
        {
          title: 'Sun-facing walls on the slopes',
          text: 'Hillside streets give some houses long afternoon sun. UV breaks down the binder, leaving a chalky film that new paint will not grip.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Across Medford, and What Each Asks of a Painter',
      columns: ['Siding', 'Typical house', 'What matters in prep'],
      rows: [
        ['Wood clapboard', 'Older single-families and 19th-century houses', 'Scrape, sand, spot-prime bare wood, replace rot, caulk joints, then prime and two coats.'],
        ['Wood shingles', 'Bungalows and some Queen Anne houses', 'Gentle washing, no hard sanding across the grain, and a primer that penetrates.'],
        ['Aluminum or vinyl over old wood', 'Many two- and three-family houses', 'Washing is the main step; painting vinyl needs a compatible color and product.'],
        ['Trim and brick together', 'Colonial Revival houses and some commercial-fronted buildings', 'Mask carefully, repoint before paint on masonry, and keep trim and brick colors working together.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year for Medford Exteriors',
      intro: 'Exterior paint has temperature and moisture limits that decide the real calendar.',
      items: [
        {
          title: 'Thaw-season inspection',
          text: 'Late April and May are good for inspection and early washing, but nights below the product’s minimum temperature can still hold the job back.',
        },
        {
          title: 'The June dry stretch',
          text: 'The most dependable stretch. Dry days, mild temperatures and long daylight. Scheduling fills up, so decisions made in winter do better.',
        },
        {
          title: 'September conditions',
          text: 'Heat and humidity can slow drying, but September often brings the best conditions of the year.',
        },
        {
          title: 'Cold months on the siding',
          text: 'Exterior painting generally stops. This is when estimates, color decisions and interior projects happen.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Older Paint: The Lead-Safe Rule That Applies Outside',
      intro:
        'Outdoor scraping and sanding spread chips into yards, planters and walkways, so the federal lead rule matters just as much outside as inside.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'steps',
      heading: 'How a Triple-Decker Gets Repainted, Story by Story',
      steps: [
        {
          title: 'Plan the access',
          desc: 'Three stories need ladders, scaffolding or lifts, and a plan for tight side yards and neighbor fences.',
        },
        {
          title: 'Wash and test the surface',
          desc: 'Dirt, mildew and chalk are washed off, and areas of failed paint are marked.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off, rot is cut out and replaced, and gaps are caulked with a flexible exterior product.',
        },
        {
          title: 'Prime bare areas',
          desc: 'Bare wood and patched areas get primer the same day, so moisture and sun do not reach them first.',
        },
        {
          title: 'Two coats on siding, then trim and details',
          desc: 'Siding gets full coverage first; trim, doors, porch parts and rails follow so the color lines stay crisp.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Color Choices on Streets of Mixed Houses',
      paragraphs: [
        'Medford streets rarely match: a Greek Revival house may stand beside a 1920s two-family and a 1950s cape. A palette that suits one can look wrong on the next. Federal and Greek Revival houses tend to suit restrained whites, soft grays and deep trim colors, while Queen Anne houses can carry several colors to bring out their detail.',
        'If your house is in an older district or on a street with historic status, ask the city’s planning or historic office whether a review applies to exterior color before you commit. I could not confirm the specific rules, so this is a question to ask rather than an assumption to make.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Painting Contract',
      items: [
        'Which surfaces will be scraped, and how will paint chips be contained and collected?',
        'How many coats are planned, and which primer goes on bare wood?',
        'Will rotted boards and sills be replaced, or only painted over?',
        'What temperature and moisture limits will delay work?',
        'How will plants, cars and neighboring property be protected?',
        'What is the plan if a story is blocked by a fence or tight setback?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Medford house need exterior repainting?',
      a: 'It depends on the siding, exposure and previous prep, not on a fixed number of years. Sun-facing walls and bottom courses show wear first, and a house is due when paint chalks, cracks or peels rather than on a calendar.',
    },
    {
      q: 'Can aluminum or vinyl siding on my two-family be painted?',
      a: 'Often yes, with proper washing and a suitable paint. Dark colors on vinyl can cause warping from heat, so lighter colors near the original shade are safer. Ask about the specific product.',
    },
    {
      q: 'Is it worth painting a house before selling it in Medford?',
      a: 'A fresh exterior improves how a house looks from the street, and peeling paint can raise questions during an inspection. It is worth weighing against your timeline and the condition of the siding.',
    },
    {
      q: 'Do I need to tell my tenants before exterior painting starts?',
      a: 'A courtesy notice helps: which days ladders will be at windows, which doors to use, and when porches are closed. Landlords of pre-1978 buildings should also ask how lead-safe work will be handled.',
    },
    {
      q: 'Why does paint peel on my porch more than on the walls?',
      a: 'Horizontal surfaces hold water, take foot traffic and get hit by snow and sun. Porch floors and rails need a tougher porch-rated product and good drainage, not just a standard wall paint.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Medford',
      href: '/medford/interior-painting',
      note: 'The plaster and trim inside the same older house.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How to match product type to our climate.',
    },
    {
      label: 'Painting in Cambridge, MA',
      href: '/cambridge/exterior-painting',
      note: 'Next door, with a similar mix of multi-family housing.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share your siding type and number of stories.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'medford/cabinet-refinishing',
  title: 'Cabinet Refinishing in Medford, MA: Refinish or Replace',
  description:
    'Cabinet refinishing for Medford kitchens: older wood boxes in two-families and capes, finish options, and how to decide between refinishing and replacing.',
  h1: 'Kitchen Cabinet Refinishing in Medford',
  lede:
    'A practical guide to deciding whether your Medford kitchen cabinets should be refinished, repainted or replaced.',
  intro: [
    'Medford kitchens come in a wide range because the housing does. Two-family and three-decker kitchens from the early 1900s have often been remodeled once or twice. Mid-century capes frequently still have their original wood boxes. Newer condos near Tufts and along the river have more recent laminate or thermofoil. Which of those you have decides what refinishing can do for you.',
    'The honest starting question is not what color you want but what condition the boxes are in. If the cabinet frames are solid and the layout works, refinishing the doors and frames is a way to change a kitchen without tearing it out. If the boxes are swollen or the layout fights you, replacement may make more sense. This page walks through how to tell.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Test Your Cabinets Before Choosing Refinish or Replace',
      intro: 'A few minutes at the kitchen will answer most of the question.',
      items: [
        'Open every door and drawer: do they hang straight and close without force?',
        'Press the cabinet floors and side panels near the sink: are they soft, swollen or stained?',
        'Look inside for cracked frames or loose face frames.',
        'Check whether the doors are solid wood, plywood, MDF or thermofoil.',
        'Decide whether the layout works for how you cook now, or whether you want a different configuration.',
        'Note any water damage, and find the source before spending on finish.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Repaint or Replace: What Each Gets You',
      columns: ['Option', 'Best when', 'Limits'],
      rows: [
        ['Refinish solid wood doors and frames', 'Boxes are sound and you like the layout', 'Cannot fix poor layout or damaged boxes.'],
        ['Repaint with a durable cabinet coating', 'You want a color change on painted or wood cabinets', 'Prep decides durability; skipped degreasing shows up as peeling.'],
        ['Replace doors and drawer fronts only', 'Boxes are fine but styling is dated', 'Needs exact measurements and a match with the hardware.'],
        ['Replace cabinets entirely', 'Boxes are damaged or the layout has to change', 'More cost and disruption, and may involve plumbing and electrical.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Medford Kitchen Eras Tend to Look Like',
      paragraphs: [
        'Older two-family and three-decker kitchens often have a patchwork: a 1950s metal sink base, a later set of wood uppers, and a pantry that was converted into a counter. The boxes in such kitchens are frequently solid, but the doors may be several different styles. Refinishing can unify the look, and replacing only the visible fronts can carry the rest.',
        'Mid-century cape kitchens usually have simple flat or shaker-like doors on plywood or solid boxes, and the proportions are small. These often refinish well because the wood is stable, and the compact layout can stay.',
        'Condos and newer units near the river and Tufts more often use thermofoil or laminate. These surfaces are harder to refinish, because they need a bonding primer and may not hold well if the foil is peeling. For them, replacing the doors is often the better route.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work for a Refinished Medford Kitchen',
      steps: [
        {
          title: 'Number and remove doors and hardware',
          desc: 'Doors and drawers are labeled so each goes back where it came from, and hinges and pulls are set aside.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Cooking film near the stove is the most common cause of cabinet paint failure, so it comes off before any sanding.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, old hardware holes and open joints are filled and sanded, and loose parts are re-glued.',
        },
        {
          title: 'Sand and prime with a bonding primer',
          desc: 'A primer made to bond to slick or previously finished surfaces helps the topcoat stay put.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Doors are best finished flat in a clean setup so the film cures evenly. Frames are finished in place with the room protected.',
        },
        {
          title: 'Reinstall and adjust',
          desc: 'Doors are rehung, hinges are adjusted so gaps are even, and you inspect every edge before the job closes.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Details Worth Deciding Early',
      items: [
        {
          title: 'Sheen',
          text: 'Satin hides fingerprints and wear better than gloss, while a higher sheen is easier to wipe but shows more flaws.',
        },
        {
          title: 'Color against the walls',
          text: 'Cabinet color should be chosen next to wall color, ideally with samples on the actual doors in your kitchen light.',
        },
        {
          title: 'Hardware changes',
          text: 'New pulls usually mean filling and drilling new holes, so choose hardware before finishing, not after.',
        },
        {
          title: 'Cure time',
          text: 'A cabinet coating can feel dry long before it is hard, so go gently on doors and drawers for the first couple of weeks.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around a Medford Household',
      items: [
        {
          title: 'Ahead of a big family meal',
          text: 'Kitchens go partly out of service during refinishing, so the weeks before a big family meal are poor timing.',
        },
        {
          title: 'Heated-house timing',
          text: 'Closed windows slow drying, and heating dries the air. A well-planned schedule still works, but allow longer between coats.',
        },
        {
          title: 'Open-window months',
          text: 'Open windows help ventilation and cure time, making these comfortable windows for a refinishing project.',
        },
        {
          title: 'Ahead of a listing',
          text: 'Refinished cabinets are a common way to refresh a kitchen before a listing without a full remodel.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can thermofoil cabinets in a Medford condo be painted?',
      a: 'Sometimes, with a bonding primer, if the foil is firmly attached. If the foil is peeling or bubbled, painting usually will not last, and replacing the doors is the more reliable fix.',
    },
    {
      q: 'How long is a kitchen unusable during cabinet refinishing?',
      a: 'The kitchen stays in place but cabinets are empty and doors are off for part of the project. Plan for a stretch of reduced use rather than a total shutdown, and ask your painter for a day-by-day plan.',
    },
    {
      q: 'Will refinished cabinets chip?',
      a: 'Any painted finish can chip at edges that get hit often, such as door corners and pull areas. Careful prep and a hard cabinet coating reduce it, but no finish is chip-proof.',
    },
    {
      q: 'Is it worth refinishing cabinets in a rental unit?',
      a: 'It can be, since a clean uniform finish changes a kitchen’s look without replacement cost. Choose a durable scrubbable finish and a neutral color that suits turnover between tenants.',
    },
    {
      q: 'Can I change the color from dark wood to white?',
      a: 'Yes, but dark wood with a heavy grain may show through, so extra priming or a grain filler may be needed for a smooth look. Ask to see a sample door.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A general guide to the same decision.',
    },
    {
      label: 'Interior painting in Medford',
      href: '/medford/interior-painting',
      note: 'Walls and trim in the same kitchen.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'Next door, with many older multi-family kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the kitchen and its age.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'medford/commercial-painting',
  title: 'Commercial Painting in Medford, MA for Local Businesses',
  description:
    'Commercial painting in Medford: storefronts in Medford and Magoun Squares, offices and occupied-space scheduling for shops and multi-unit buildings.',
  h1: 'Commercial Painting for Medford Businesses',
  lede:
    'How painting works for storefronts, offices and mixed-use buildings in a city built around neighborhood squares and a university.',
  intro: [
    'Medford’s commercial life is spread across its squares. The city’s own welcome guide describes ten neighborhoods including five squares, and Medford Square and Magoun Square are two of the names you will see on a map of local business. Add the Tufts area on the hillside, the Boston Avenue corridor and the neighborhood centers such as West Medford, and a painter works across a mix of storefronts, office suites, restaurants and apartments over shops.',
    'Painting a business is a scheduling problem as much as a color problem. Customers need to reach the door, tenants share walls, and a closed day costs money. This page covers what an owner or property manager in Medford should plan for.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Medford’s Squares',
      items: [
        {
          title: 'Ground-floor storefronts with apartments above',
          text: 'Common in square-style districts. The painter works with a shared facade, upper-story residents and a storefront that wants to stay open.',
        },
        {
          title: 'Quiet suites and treatment rooms',
          text: 'Quiet, clean work is the priority, with limited odor and tidy hours so patients and clients are not disrupted.',
        },
        {
          title: 'Food-service spaces',
          text: 'Kitchens and dining rooms need washable finishes and a plan for closing hours, because food areas cannot be painted around service.',
        },
        {
          title: 'Multi-unit residential buildings',
          text: 'Halls, stairwells and exterior trim on larger apartment buildings are commercial in scale even when the use is residential.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Medford Shop Without Closing It',
      intro: 'A staged approach is how most occupied businesses get painted.',
      steps: [
        {
          title: 'Agree on the quiet hours',
          desc: 'Early mornings, evenings or a closed day are chosen based on when your customers actually come in.',
        },
        {
          title: 'Divide the space into zones',
          desc: 'Painting one section at a time keeps a path open to the register and the restroom.',
        },
        {
          title: 'Protect stock and equipment',
          desc: 'Shelving, displays and electronics are covered or moved, and sprayed areas are sealed off.',
        },
        {
          title: 'Use low-odor products where people are present',
          desc: 'Product choice affects how soon staff and customers can return without irritation.',
        },
        {
          title: 'Walk the space before opening',
          desc: 'You inspect touch-up areas and edges, and the site is cleaned so the next opening looks normal.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Commercial Space',
      columns: ['Space', 'Finish type', 'Reason'],
      rows: [
        ['Waiting rooms and offices', 'Eggshell or matte', 'Soft appearance, hides wall flaws.'],
        ['Restaurant dining rooms', 'Satin or washable matte', 'Handles cleaning without a glossy look.'],
        ['Kitchens and prep areas', 'Semi-gloss or specialty coating', 'Resists grease and frequent washing.'],
        ['Storefront trim and doors', 'Exterior semi-gloss', 'Weather resistance and a crisp look from the sidewalk.'],
        ['Shared stairs and halls', 'Scrubbable satin', 'Heavy traffic and frequent scuffs.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Working Near a Campus and a Mix of Tenants',
      paragraphs: [
        'The Tufts area on Medford’s hillside brings a steady pattern of turnover and term-driven timing. Landlords of buildings near campus often work to a fixed window between tenants or terms, and exterior and common-area painting has to fit it. Planning back from the date the space has to be ready is more useful than picking a start day and hoping.',
        'In mixed-use buildings the tenants share a wall, a stair and often a front door. Notify everyone, agree who controls the common areas, and confirm in writing who is paying for what. That avoids disputes after the job.',
        'Signage and lighting deserve a line in the scope too. Sign brackets, awnings and fixtures that are in the way of the paint either get removed and reinstalled or get masked, and who does that should be written down, because it is the kind of detail that otherwise turns into an argument at the end of a job.',
        'On exteriors facing the street, remember that fresh paint is the first thing a customer sees. A storefront whose trim, signage backers and entry door have been done together looks cared for in a way that spot repairs do not.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Commercial Painting Calendar for Medford',
      items: [
        {
          title: 'Slow weeks after New Year',
          text: 'Slow season for many businesses and a good time for interior work, with the exterior reserved for spring.',
        },
        {
          title: 'Storefront weather window',
          text: 'Storefronts and exteriors, when temperatures allow.',
        },
        {
          title: 'Pre-term push in August',
          text: 'A window for projects before the busy fall, and for buildings near campus ahead of the term.',
        },
        {
          title: 'Peak retail weeks',
          text: 'Retail and restaurants usually avoid disruption; plan around peak weeks.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Medford Property Manager Should Confirm in Writing',
      items: [
        'The exact work hours and any days the space has to stay open.',
        'Which finishes go where, and the product type for each area.',
        'How common areas, stairs and entries will be kept safe and clean.',
        'How tenants will be notified and by whom.',
        'The plan for sign, light fixture and equipment removal and reinstallation.',
        'The cleanup and final walk-through procedure.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Medford restaurant be painted without closing?',
      a: 'Dining rooms can sometimes be done in sections or overnight, but kitchens and prep areas usually need a closed period because of food safety and odor. Plan around your slowest day.',
    },
    {
      q: 'How do I plan painting between student tenants near Tufts?',
      a: 'Work back from the date the unit must be ready, and allow buffer for repairs found during prep. Common areas can be done earlier while units are occupied.',
    },
    {
      q: 'Does storefront trim need a different paint than interior trim?',
      a: 'Yes. Exterior trim needs weather-rated paint, and metal parts may need rust treatment and a metal primer before color.',
    },
    {
      q: 'Who handles painting in a building with several owners?',
      a: 'Usually the association or the property manager, following the governing documents. Confirm who authorizes the work and who is billed before scheduling.',
    },
    {
      q: 'What should I check about older commercial buildings and lead paint?',
      a: 'A building constructed before 1978 may contain lead paint. Ask any contractor how work that disturbs paint will be handled under lead-safe rules.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General guidance on scheduling and scope.',
    },
    {
      label: 'Exterior painting in Medford',
      href: '/medford/exterior-painting',
      note: 'Siding and trim on the residential side.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'Neighboring city with a similar mix of squares.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and your operating hours.',
    },
  ],
};

export const medfordPages: LocalPage[] = [interior, exterior, cabinets, commercial];

/* ────────────────────────────────────────────────────────────────────────── */

export const medfordHub: LocalPage = {
  key: 'medford',
  title: 'Painting Contractor in Medford, MA: All Services',
  description:
    'Interior, exterior, cabinet and commercial painting for Medford, MA, and how its older housing and squares shape each job.',
  h1: 'Painting Services in Medford, Massachusetts',
  lede:
    'A look at what painting involves in Medford, from river-area clapboard to hillside capes and the squares’ storefronts.',
  intro: [
    'Medford is a Middlesex County city on the Mystic River, made up of ten neighborhoods that include five squares. Its housing reflects how it grew: Federal and Greek Revival houses from the shipbuilding era, Queen Anne and Colonial Revival houses on the hillside, and a large stock of two-family and three-decker houses along the old streetcar routes.',
    'That variety is what makes painting here specific. A job that works on a 1950s cape will not work on a three-story multi-family, and a storefront in a square has needs a house does not. Below are the four services, and how each one connects to what Medford actually looks like.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Painting, Four Medford Situations',
      items: [
        {
          title: 'Inside older houses',
          text: 'Plaster, layered trim and shared stairs. See the interior page for lead-safe preparation and finish choices.',
        },
        {
          title: 'Outside, near the river and on the hills',
          text: 'Damp low ground and sunny slopes wear siding in different ways. The exterior page covers season windows and siding types.',
        },
        {
          title: 'Kitchens with solid old boxes',
          text: 'Many Medford kitchens can be refinished instead of replaced. The cabinet page explains how to decide.',
        },
        {
          title: 'Shops, offices and rental buildings',
          text: 'Square-based storefronts and campus-adjacent buildings have scheduling needs of their own, covered on the commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Medford Street Before Picking Paint',
      paragraphs: [
        'The Old Ship Street district near the Mystic River was tied to the shipbuilding industry and is known for Federal and Greek Revival houses. Up on Hillside Avenue, the National Register district covers Colonial Revival, Tudor Revival and Queen Anne houses dating from 1875 to 1899. Elsewhere, especially along Boston Avenue and the Fellsway, the state survey points to three-decker and two-family houses built as the streetcar lines pushed growth outward.',
        'Because these types sit close together, a painter has to check the age and construction of each house rather than assume. Older houses may have lead paint under newer coats, plaster behind the walls and wood that has been moisture-cycled for generations.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Medford Estimate in Four Steps',
      steps: [
        {
          title: 'Describe the property',
          desc: 'Say what type of building it is, roughly when it was built and which areas you want painted.',
        },
        {
          title: 'Share photos or arrange a walk-through',
          desc: 'Images of peeling areas, cracks and rooms help narrow the scope before anyone visits.',
        },
        {
          title: 'Review the written scope',
          desc: 'Look for surfaces, coats, prep, protection and cleanup spelled out.',
        },
        {
          title: 'Choose colors and a schedule',
          desc: 'Samples on your own walls and a start window that fits your household or business.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Any Painter Working in Medford',
      items: [
        'Is the house older than 1978 and how will paint that may contain lead be handled?',
        'What preparation happens before primer goes on?',
        'How will occupied rooms, tenants or customers be accommodated?',
        'What weather or temperature conditions would delay exterior work?',
        'What is included in cleanup and final inspection?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Medford Page Fits Your Project',
      columns: ['Your project', 'Start with', 'Why'],
      rows: [
        ['Repainting rooms in an older house', 'Interior painting', 'Plaster, trim and lead-safe prep.'],
        ['Peeling siding or a tired porch', 'Exterior painting', 'Siding, sun and moisture.'],
        ['Dated but sound kitchen cabinets', 'Cabinet refinishing', 'Refinish versus replace.'],
        ['Storefront, office or apartment building', 'Commercial painting', 'Occupied-space scheduling.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around Medford’s Neighborhoods',
      paragraphs: [
        'From West Medford and South Medford to the Hillside and Tufts area, Lawrence Estates and Symmes Corner, different parts of the city have different housing and different business patterns. A request from one area can look very little like one from another, which is why the questions above start with the building rather than the zip code.',
        'Medford is also close to neighbors with their own housing mix. If you own property in more than one town, the Cambridge pages describe a similar blend of multi-family houses and square-based shops, and each town’s pages note where the details differ. Whatever the address, the useful first step is the same: write down the age of the building, the surfaces that look worst, and the date by which the work needs to be finished.',
        'Photographs help more than most people expect. A few shots of peeling trim, a stained ceiling or a cabinet door taken in daylight let an estimator see the scope before a visit, and they make it easier to compare written proposals against the same facts rather than against each other’s assumptions.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available for Medford homes and businesses?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Medford with local details.',
    },
    {
      q: 'How do I request a painting estimate in Medford?',
      a: 'Use the online form on the contact page and describe the property, the areas to paint and any timing needs. Requests go through the form or the site chat.',
    },
    {
      q: 'Do older Medford houses need special preparation before painting?',
      a: 'Many do. Pre-1978 houses may have lead paint, plaster walls need crack checks, and old exterior wood needs scraping and priming. Ask any painter how they approach it.',
    },
    {
      q: 'Can I get multiple services done together in Medford?',
      a: 'Often yes. Combining interior walls and cabinets, or exterior siding and trim, can keep colors consistent and reduce disruption. Mention it in your request.',
    },
    {
      q: 'Does the neighborhood in Medford affect what a job involves?',
      a: 'It can. Low ground near the river holds moisture longer, hillside homes get more sun, and square-based storefronts have customer-access constraints. The building type matters most.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Medford',
      href: '/medford/interior-painting',
      note: 'Plaster, trim and lead-safe preparation.',
    },
    {
      label: 'Exterior painting in Medford',
      href: '/medford/exterior-painting',
      note: 'Siding types, sun and moisture.',
    },
    {
      label: 'Cabinet refinishing in Medford',
      href: '/medford/cabinet-refinishing',
      note: 'Decide whether to refinish or replace.',
    },
    {
      label: 'Commercial painting in Medford',
      href: '/medford/commercial-painting',
      note: 'Storefronts, offices and occupied buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send the details through the online form.',
    },
  ],
};
