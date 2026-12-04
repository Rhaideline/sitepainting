import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BROOKLINE, MA.
 *
 * Sources used for this file:
 *  - EPA Renovation, Repair and Painting program page (epa.gov/lead/renovation-repair-and-painting-program), opened
 *  - Wikipedia, Brookline, Massachusetts (neighborhood names, ZIP codes, Route 9, triple-decker ban, 1924 zoning)
 *  - NeighborhoodScout and Point2Homes (roughly half of homes built before 1940)
 * The town website and the by-law text blocked automated access, so no local historic district or
 * paint-color rule is stated as fact here. Homeowners are told to confirm with the town.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'The RRP Rule covers paid work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978.',
    'EPA says the rule requires the firm to be certified and its workers trained in lead-safe work practices, and that this includes sole proprietorships.',
    'The rule generally does not apply to a homeowner working on their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare business in it, or buy, renovate and sell for profit.',
    'In a pre-1978 rental, EPA says the landlord or property management company must comply when work disturbs paint, which matters in a town with many rented apartments.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so confirm the state requirements before work starts.',
  ],
};

export const brooklineProfile: CityProfile = {
  slug: 'brookline',
  county: 'Norfolk County',
  zips: ['02445', '02446', '02447', '02467 (Chestnut Hill)'],
  areas: [
    'Coolidge Corner',
    'Brookline Village',
    'Washington Square',
    'Cottage Farm',
    'Pill Hill',
    'Fisher Hill',
    'Aspinwall Hill',
    'Corey Hill',
    'Longwood',
    'Griggs Park',
    'Brookline Hills',
    'Chestnut Hill',
    'South Brookline',
  ],
  housing:
    'Roughly half of Brookline’s homes were built before 1940, according to NeighborhoodScout and Point2Homes. Early in the 20th century the town banned new triple-deckers, and a 1924 zoning change limited most of the town to single-family houses, so many of the apartment buildings that exist today predate that change. The result is a mix of large single-family houses, older multi-family buildings, brick and stucco apartment blocks and a large condominium market.',
  ground:
    'Brookline is a hilly, densely built town wrapped around Boston on three sides. Neighborhood names such as Corey Hill, Fisher Hill, Aspinwall Hill and Pill Hill reflect the slopes, and exposure varies from sheltered streets lined with mature trees to open south-facing walls on the hills. Winters bring freeze-thaw cycles and road salt along Route 9 and the main avenues, and summers are humid.',
  landmarks: [
    'Larz Anderson Park (64-acre former estate)',
    'Olmsted Park and the Riverway (part of the Emerald Necklace)',
    'Coolidge Corner Theatre',
    'S.S. Pierce Building, Coolidge Corner',
    'Brookline Village Commercial District (National Register, 1979)',
    'Brookline Town Green',
  ],
  roads: ['Route 9 (Boylston Street)', 'Beacon Street', 'Harvard Street', 'Washington Street'],
  permits: [RRP],
};

const RRP_INT: PermitFact = {
  authority: 'EPA lead-safe rule for paid interior work',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA’s page says a firm paid to disturb painted surfaces inside a home built before 1978 must be certified, with its workers trained in lead-safe practices.',
    'A sole proprietor is not exempt: the page says the requirement reaches every firm, even a one-person company.',
    'If you own and live in the house and do the work yourself, the rule generally does not reach you.',
    'Renting out any part of the building changes that, and EPA says a landlord or property management company must comply when painted surfaces are disturbed in a pre-1978 rental.',
    'Massachusetts is on EPA’s list of states running their own authorized program, so a Brookline owner should also ask the contractor how the state rules apply.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: 'EPA lead-safe rule for outside scraping and prep',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'According to EPA, the Renovation, Repair and Painting Rule applies to homes, childcare facilities and preschools built before 1978.',
    'Paid work that disturbs paint on a pre-1978 house, which includes scraping clapboard or sanding trim, calls for a certified firm using lead-safe work practices.',
    'The agency notes that buying, renovating and reselling a house for profit also brings the rule into play for the seller.',
    'Homeowners working on their own pre-1978 house are generally outside the rule, but EPA still recommends hiring a certified firm.',
    'Because Massachusetts runs its own authorized program, ask what the state expects in addition to the federal page.',
  ],
};

const RRP_CAB: PermitFact = {
  authority: 'EPA lead-safe rule and old cabinet finishes',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA states that renovation, repair or painting in a home built before 1978 can create dangerous lead dust.',
    'Sanding or stripping a cabinet door that carries old paint counts as disturbing a painted surface under the rule when a firm is paid to do it.',
    'A certified firm is required for that paid work, along with trained workers using lead-safe methods.',
    'If you rent the unit to a tenant, the landlord or manager carries the compliance duty rather than the tenant.',
    'Ask whether doors will be refinished in place or off site, and how dust is contained either way.',
  ],
};

const RRP_COM: PermitFact = {
  authority: 'EPA RRP rule for commercial and mixed-use buildings',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA’s program page names three building types covered by the rule: homes, childcare facilities and preschools built before 1978.',
    'A pre-1978 storefront with apartments above it, or a daycare in a rented suite, can therefore be covered even though most of the building is commercial.',
    'Property managers who perform, offer or claim to perform covered work must themselves become a lead-safe certified firm, the page says.',
    'EPA also points to HUD’s Lead Safe Housing Rule for rental and sale of older housing.',
    'Tell any bidder the year the building was built and how its units are used.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'EPA lead-safe rule, in brief',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'The federal Renovation, Repair and Painting Rule is EPA’s lead-dust rule for work in housing and child-care buildings from before 1978.',
    'It asks paid contractors to be certified and to follow lead-safe practices when they disturb paint.',
    'Owners doing their own work in their own home are generally outside it, while landlords, childcare operators and house flippers are not.',
    'The page lists Massachusetts among the states with their own authorized program.',
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'brookline/interior-painting',
  title: 'Interior Painting in Brookline, MA: Prewar Rooms',
  description:
    'Interior painting for Brookline houses and condos: plaster walls, old trim and lead-safe prep in pre-1978 buildings. Request a free estimate.',
  h1: 'Interior Painting for Brookline Homes and Condos',
  lede:
    'Plaster walls, layered trim and high ceilings in prewar houses and apartment buildings, prepared the way an older Brookline interior needs.',
  intro: [
    'About half of Brookline’s homes were built before 1940, and a large share of them are plaster-walled, trim-heavy and many coats of paint deep. Painting those rooms is different from painting a drywall box. Hairline cracks open along ceilings, radiator walls hold moisture, and window casings carry decades of oil-based buildup that has to be handled before any new color goes on.',
    'The town is also a place where interiors are often part of a larger building. A condo on Beacon Street, a unit in an apartment block near Coolidge Corner, a single-family house on Fisher Hill: each comes with its own access rules, floor protection needs and expectations about noise and hours. This page is about what to know and ask before painting inside a Brookline home.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Prewar Plaster Asks of the Painter in Brookline',
      paragraphs: [
        'Plaster over wood lath is common in Brookline houses from the early 1900s. It is hard and smooth when sound, but it moves with the seasons, so the same cracks tend to return along door heads, ceiling corners and stair walls. A durable repair starts by opening the crack, bridging it with mesh or tape, and filling in thin layers instead of smearing one thick pass over it.',
        'Where plaster has lost its bond to the lath, you will feel a soft, drummy spot when you press on it. Those areas need to be re-secured or patched out before painting, because primer will not hold a loose surface in place. A painter who skips this step is selling you a nice-looking wall that cracks again by the next heating season.',
        'Skim-coated walls from a past renovation behave differently again. They can hide a mixed surface, part plaster and part drywall, so a good estimate walks each room instead of pricing by square footage alone.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rooms: The EPA Lead-Safe Rule Applies to Paid Work',
      intro:
        'Given the age of Brookline’s housing, many interiors have lead paint somewhere under the top coats, usually on trim, doors, radiators and windows.',
      permit: RRP_INT,
    },
    {
      kind: 'cards',
      heading: 'Room-by-Room Problems in Older Brookline Interiors',
      intro: 'The same handful of spots account for most of the repair work we would expect to scope.',
      items: [
        {
          title: 'Window casings with stuck sashes',
          text: 'Paint bridges the gap between sash and stop, and the window stops opening. Freeing it means cutting the paint film cleanly, which is also where lead-safe handling matters most.',
        },
        {
          title: 'Radiator walls and cover shelves',
          text: 'Steam and hot-water radiators bake the paint behind them and cause peeling and staining. Heat-tolerant primer and enamel on the surrounding wall hold up better.',
        },
        {
          title: 'Stairwell and entry hall walls',
          text: 'Tall walls need scaffold or a proper ladder setup, and they take the scuffs from every trip upstairs with groceries. A washable finish makes sense here.',
        },
        {
          title: 'Ceilings with old water stains',
          text: 'A brown ring returns through ordinary paint unless it is sealed with a stain-blocking primer, and the leak that caused it has been fixed first.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before a Painter Walks Into Your Brookline Condo or Apartment',
      intro: 'Buildings with shared hallways and neighbors add steps that a house does not have.',
      items: [
        'Ask your condo association or property manager whether there are posted work hours and whether a certificate of insurance is requested for contractors.',
        'Find out where materials can be staged and which elevator or stair can be used, so deliveries do not block a neighbor.',
        'Confirm how floors and common hallways will be protected on the way in and out.',
        'Ask whether any walls you share with a neighbor have recent plaster repairs that need curing time.',
        'Tell the painter if a child under six or a pregnant person lives in or visits the unit, so lead-safe handling is planned around that.',
        'Decide who moves furniture and who handles art, books and rugs in rooms with older, dusty surfaces.',
        'Agree in writing which rooms, ceilings, closets and trim are in scope.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Brookline Room From Bare Plaster to Final Coat',
      steps: [
        {
          title: 'Walk the room with a light held low',
          desc: 'A flashlight raked along the wall shows ridges, cracks and old patch edges that daylight hides. Mark them before anything is moved.',
        },
        {
          title: 'Contain and protect',
          desc: 'Plastic sheeting, taped seams and clean floor covering go down first, with extra care in pre-1978 rooms where dust control is part of the job.',
        },
        {
          title: 'Repair, sand wet or with a HEPA vacuum attached',
          desc: 'Cracks are opened and filled, loose paint is scraped, and surfaces are smoothed with dust control instead of dry sanding clouds.',
        },
        {
          title: 'Spot prime, then prime where needed',
          desc: 'Stain blockers go on water marks, bonding primer on glossy old enamel, and ordinary primer on fresh patches so the finish coat has an even surface.',
        },
        {
          title: 'Cut in trim and ceilings first',
          desc: 'Ceilings, then crown and trim, then walls. Sequence matters in rooms with tall casings, because drips fall downward.',
        },
        {
          title: 'Finish coats and a daylight walkthrough',
          desc: 'Two coats of the chosen finish, then a look at the work in morning and late light before the room is put back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Brookline Rooms With Mixed Surfaces',
      columns: ['Surface', 'Finish to consider', 'Why it fits'],
      rows: [
        ['Plaster walls in living rooms', 'Matte or eggshell', 'Low sheen hides small waves in old plaster that a glossier paint would show.'],
        ['Door and window casings', 'Satin or semi-gloss', 'Wipes clean and resists the knocks that trim takes over the years.'],
        ['Kitchen and bathroom walls', 'Satin', 'Handles steam and splashes better than flat paint in rooms with little ventilation.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and hides roller marks on large surfaces.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth painting plaster walls in an old Brookline house before fixing the cracks?',
      a: 'Not usually. Cracks in prewar plaster come back through paint unless they are opened, bridged and filled first. A painter should be able to explain how each crack will be handled before you agree to a color.',
    },
    {
      q: 'Do I need to leave my Brookline condo while the interior is painted?',
      a: 'Often you can stay, but it depends on the rooms involved, ventilation and whether older paint is being disturbed. For a pre-1978 unit with trim work, many owners choose to be out of the affected rooms during prep.',
    },
    {
      q: 'My building is from the 1920s. Does the painter need to follow lead-safe rules?',
      a: 'Under the EPA rule, paid work that disturbs painted surfaces in pre-1978 housing falls under lead-safe requirements for the contractor, and rentals have extra responsibilities for the landlord. Ask any painter to explain their lead-safe procedure.',
    },
    {
      q: 'How should I pick whites for a Brookline apartment with limited north light?',
      a: 'Test large sample swatches on two walls and look at them at different times of day. North light makes cool whites look gray, so many people lean toward a warmer white in dim rooms.',
    },
    {
      q: 'Can I paint just the trim and doors without repainting the walls?',
      a: 'Yes, and it is a common request in older homes where trim has the worst wear. Walls next to the trim should still be checked and touched up so the new finish does not make them look tired.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Brookline',
      href: '/brookline/exterior-painting',
      note: 'Siding, trim and the sun and salt exposure that outside work has to handle.',
    },
    {
      label: 'Cabinet refinishing in Brookline',
      href: '/brookline/cabinet-refinishing',
      note: 'Often done in the same visit as kitchen walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer guide to what lead-safe prep involves.',
    },
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'The neighboring town, with a different mix of house types.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'brookline/exterior-painting',
  title: 'Exterior House Painting in Brookline, MA',
  description:
    'Exterior painting in Brookline: wood clapboard, stucco, brick trim and porches on hilly lots, with prep, season windows and lead-safe work covered.',
  h1: 'Exterior Painting on Brookline’s Hills and Side Streets',
  lede:
    'Clapboard, shingle, stucco and trim on large older houses, with scraping, priming and weather windows planned around a New England year.',
  intro: [
    'Brookline’s streets climb. Corey Hill, Fisher Hill, Aspinwall Hill and Pill Hill are names on the map because the land rises, and a hillside house often has a tall downhill wall that needs scaffolding and a south or west face that takes full sun. Those walls weather faster than the shaded side of the same house.',
    'Exterior painting here is mostly about prep and timing. Many houses were built before 1940, so the wood has been painted many times, and old oil layers crack and lift. This page covers what to look for on your siding, which parts fail first, and when the weather lets paint cure well.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Choosing a Painting Window Around a Greater Boston Year',
      intro: 'Exterior coatings have temperature and dryness limits, and the town’s mix of humid summers and cold winters shapes the calendar.',
      items: [
        {
          title: 'Late April through early June',
          text: 'Wood has dried out after winter and mornings are cool. Good for scraping and priming, though pollen can land on tacky paint.',
        },
        {
          title: 'Mid-June through August',
          text: 'Long working days, but heat on sun-baked walls can make paint dry too fast. Crews often follow the shade around the house.',
        },
        {
          title: 'September into October',
          text: 'Often the best conditions: lower humidity, steady days and no pollen. Watch overnight lows and morning dew before starting a wall.',
        },
        {
          title: 'November through March',
          text: 'Mostly planning, estimates and color decisions. Cold, damp surfaces do not accept most exterior paint properly.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How a Hillside Lot Changes the Job',
      paragraphs: [
        'On a sloped Brookline lot, the front wall might be two stories while the back is three. Ladders on uneven ground are a hazard, so scaffolding or leveled ladder setups add planning time that a flat suburban lot would not need. Ask how access to the tall wall will be handled and whether landscaping or a retaining wall near the foundation limits it.',
        'Slope also moves water. Runoff from a driveway or neighboring grade can splash against the lower siding and keep it wet, which is a common cause of peeling at the base. Fixing the splash source matters as much as the paint.',
        'Mature trees add shade and leaf litter. Branches that touch the wall scrape paint in wind, and damp shade grows mildew on north faces. Trimming back and washing before painting extends the life of the finish.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding and Trim Types Found Around Brookline',
      columns: ['Surface', 'What to expect', 'Prep that matters'],
      rows: [
        ['Wood clapboard', 'Common on older colonials and Victorians; paint peels where moisture gets behind boards.', 'Scrape loose paint, sand edges, prime bare wood, caulk joints where the movement is small.'],
        ['Wood shingle', 'Rough texture that holds a lot of paint and stain.', 'Wash well, let dry fully, and use a sprayer or brush that works into the grooves.'],
        ['Stucco', 'Seen on Tudor and Mediterranean-style houses and some apartment buildings.', 'Repair hairline cracks, use masonry-appropriate primer, and choose a breathable coating.'],
        ['Brick with painted trim', 'Brick stays natural while trim, cornices and porches take paint.', 'Focus on trim rot, flashing joints and caulk lines where brick meets wood.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Brookline House',
      intro:
        'Exterior scraping is where lead dust spreads the most, onto soil, walkways and neighbors’ yards.',
      permit: RRP_EXT,
    },
    {
      kind: 'cards',
      heading: 'Where Exterior Paint on Brookline Houses Fails First',
      items: [
        {
          title: 'Porch decks and rail joints',
          text: 'Horizontal surfaces hold water. Peeling starts at the edges of boards and at railing joints. Priming the end grain helps a great deal.',
        },
        {
          title: 'Window sills and lower sash rails',
          text: 'Water runs down the glass and soaks in at the sill. Soft wood here needs repair or filler before it is painted.',
        },
        {
          title: 'South and west walls',
          text: 'Sun bakes paint and makes it chalk and crack sooner. These walls are the first to need a recoat.',
        },
        {
          title: 'Gutter lines and fascia',
          text: 'Overflowing gutters stain and rot the trim directly below. Clean and repair gutters before painting.',
        },
        {
          title: 'Wall bases near walkways',
          text: 'Winter road and walkway salt splashes the lowest boards, so use a good primer and check them each spring.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Repaint Sequence for an Older Brookline House',
      steps: [
        { title: 'Inspect from the ground and the ladder', desc: 'Probe suspect wood with a screwdriver. Soft spots mean rot repair, not just paint.' },
        { title: 'Wash and let it dry', desc: 'Remove dirt and mildew gently, then allow days of dry weather before scraping and priming.' },
        { title: 'Scrape, sand and set up lead-safe controls', desc: 'Drop cloths extend past the drip line, and debris is collected instead of left on the ground.' },
        { title: 'Repair wood and caulk', desc: 'Replace rotted boards or fill small defects, then caulk joints that move little.' },
        { title: 'Prime bare areas and apply finish coats', desc: 'Two finish coats over primed surfaces give the best film thickness, applied in the right temperature range.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a wood-sided Brookline house need repainting?',
      a: 'It depends on exposure, prep quality and the paint system, so there is no single number. South and west walls usually wear first, and a yearly walk-around catches small failures before they spread.',
    },
    {
      q: 'Can exterior painting be done on a steep Brookline lot without damaging my garden?',
      a: 'Usually yes, with planning. Drop cloths, plant covers and careful ladder or scaffold placement protect beds. Ask the painter how they will reach the tall downhill wall.',
    },
    {
      q: 'Do I need approval from a historic commission before changing my house color?',
      a: 'It depends on whether your property is in a local historic district or subject to another review. Check your address with the town’s preservation staff before choosing a new color, especially for a visible change.',
    },
    {
      q: 'Should stucco be painted in Brookline or left alone?',
      a: 'Painted stucco needs a breathable masonry coating and crack repair first. If the stucco has moisture problems, find the cause before putting any coating over it.',
    },
    {
      q: 'What is the best way to keep road salt from damaging the bottom of my siding?',
      a: 'Prime the lowest boards well, keep gardens and snow piles away from the wall, and rinse salt residue in spring. Houses along busy streets like Route 9 see more spray.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Brookline',
      href: '/brookline/interior-painting',
      note: 'Plaster, trim and condo access for rooms inside.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Milton',
      href: '/milton/exterior-painting',
      note: 'A nearby town with a similar hilly landscape.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe the house and surfaces.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'brookline/cabinet-refinishing',
  title: 'Cabinet Refinishing in Brookline, MA Kitchens',
  description:
    'Cabinet refinishing in Brookline: prewar kitchens, condo galley layouts and mid-century cabinets, plus refinish versus replace advice.',
  h1: 'Cabinet Refinishing for Brookline Kitchens',
  lede:
    'Painted and refinished cabinets for prewar apartments, condo galley kitchens and larger single-family remodels.',
  intro: [
    'Kitchens in Brookline are as varied as its buildings. A condo in a converted apartment block may have a compact galley kitchen with original wood boxes, while a large house on a hill may have a kitchen that was remodeled in stages over decades. In many of them the cabinet boxes are solid and the problem is the finish: worn edges, grease around the stove and doors that no longer match the room.',
    'Refinishing keeps the existing boxes and changes what you see. It is not right for every kitchen, so this page explains how to decide, what the work involves, and what to check when cabinets sit in a condo or a building with shared utilities.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Brookline Kitchen Decision Table',
      intro: 'The right answer depends on the condition of the boxes and what you want to change.',
      columns: ['Option', 'Good when', 'Watch out for'],
      rows: [
        ['Refinish (paint or finish existing)', 'Boxes are sound and the layout works.', 'Doors that are warped or swollen from steam and a poor existing finish.'],
        ['Reface (new doors on old boxes)', 'You want new door styles and the boxes are square.', 'Costs more than paint and takes longer because doors are ordered.'],
        ['Replace', 'Layout is wrong, boxes are damaged or you need more storage.', 'Condo approval, plumbing and electrical moves, and access in a building with limited elevators.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Prewar Kitchens and What Finish Has to Survive',
      paragraphs: [
        'Many older Brookline apartments have kitchens built around a single wall of cabinets and a window over the sink. In a small room, steam, cooking oil and hand contact reach every surface. A cabinet finish there has to resist moisture and be cleanable, so the choice of primer and topcoat matters more than the color.',
        'Prewar painted cabinets often carry many layers. If the old paint is soft or sticky, or if grease has soaked in, a new coat will not bond until the surface is cleaned with a degreaser and sanded or deglossed. Skipping that step is how a brand new finish ends up peeling around the handles within a year.',
        'Cabinet interiors also matter. Shelves in old boxes can have a different finish than the doors, and a full job addresses visible interior edges so that a freshly painted door does not open onto a worn, stained shelf.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Brookline Kitchen During Cabinet Refinishing',
      steps: [
        { title: 'Number, remove and label the doors', desc: 'Doors, drawer fronts and hardware are labeled so that every piece returns to its original opening.' },
        { title: 'Degrease and clean every surface', desc: 'Kitchen grease is the main reason new paint fails. Boxes and doors are cleaned thoroughly before sanding.' },
        { title: 'Repair and fill', desc: 'Dents, old hinge holes and worn corners are filled and sanded flat, with wood grain filled where a smooth finish is wanted.' },
        { title: 'Prime with a bonding primer', desc: 'A primer made for slick or previously finished surfaces gives the topcoat something to hold.' },
        { title: 'Spray or brush the finish in thin coats', desc: 'Thin coats with light sanding between them give a harder, smoother film than one heavy coat.' },
        { title: 'Cure before rehanging', desc: 'Finishes feel dry before they are hard. Doors should cure long enough that hinges and bumpers do not mark them.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Eras You Will Find Across Brookline',
      items: [
        { title: 'Prewar painted wood', text: 'Often tall, simple-paneled cabinets with thick paint layers. Cleaning and deglossing are the main work.' },
        { title: 'Mid-century birch and maple', text: 'Natural wood doors with worn clear finish near the sink. These can be restained or painted depending on what you want.' },
        { title: 'Early 2000s thermofoil or laminate', text: 'Peeling is common and refinishing is limited. Replacement doors may be the more reliable path.' },
        { title: 'Recent condo-conversion cabinets', text: 'Usually sturdy but plain. A color change and new hardware can modernize them cheaply.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask a Refinisher in a Brookline Condo Building',
      items: [
        'Does the association require advance notice or insurance paperwork for contractors?',
        'Will doors be sprayed on site or taken to a shop, and how will overspray and fumes be controlled in a shared building?',
        'How will floors, appliances and countertops be covered?',
        'What primer and topcoat are used, and are they rated for kitchens?',
        'How long until the doors can be rehung, and when can I use the kitchen normally?',
        'How are hinge and handle changes handled if I switch hardware?',
      ],
    },
    {
      kind: 'permit',
      heading: 'If the Cabinets Sit in a Pre-1978 Kitchen',
      intro:
        'Cabinet doors in older buildings can be coated with lead paint, and sanding them in the home creates dust.',
      permit: RRP_CAB,
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in a small Brookline galley kitchen be refinished without moving out?',
      a: 'Often yes, though the kitchen will be out of use for some days. Doors are usually removed and finished away from the kitchen, and the boxes are protected during the work.',
    },
    {
      q: 'Why is my painted cabinet finish sticky around the stove?',
      a: 'Grease and heat soften old paint. Cleaning with a degreaser and using a durable cabinet-grade finish helps. If the old paint is still soft after cleaning, it may need to be removed back to a sound layer.',
    },
    {
      q: 'Is refinishing cheaper than replacing cabinets in a Brookline condo?',
      a: 'Usually it costs less, and it avoids the building logistics of hauling new cabinets and old debris. Replacement makes more sense when the layout itself needs to change.',
    },
    {
      q: 'Can I switch from dark stain to white without replacing the doors?',
      a: 'Yes, if the doors are in decent shape. The old finish needs thorough prep and a bonding primer, and open-grain woods may show texture through the paint unless filled.',
    },
    {
      q: 'Will refinished cabinets hold up to daily kitchen use?',
      a: 'Quality depends on prep and the finish system. A properly cleaned, primed and cured cabinet finish handles daily use, but impacts and standing water can still damage any painted surface.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the two paths.',
    },
    {
      label: 'Interior painting in Brookline',
      href: '/brookline/interior-painting',
      note: 'Walls and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Wellesley',
      href: '/wellesley/cabinet-refinishing',
      note: 'Larger single-family kitchens a few towns west.',
    },
    {
      label: 'Brookline painting overview',
      href: '/brookline',
      note: 'All four services in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'brookline/commercial-painting',
  title: 'Commercial Painting in Brookline, MA Storefronts',
  description:
    'Commercial painting in Brookline: Coolidge Corner and Brookline Village storefronts, offices and apartment common areas, scheduled around you.',
  h1: 'Commercial Painting Around Coolidge Corner and Route 9',
  lede:
    'Storefronts, offices, medical suites and apartment common areas, scheduled around the people who use them.',
  intro: [
    'Brookline’s commercial life centers on a few compact districts. Coolidge Corner and Washington Square are its two main retail areas, and Brookline Village is the original retail center, with a commercial district on the National Register since 1979. Route 9 carries offices and services along Boylston Street, and the edge of Longwood adds medical and professional space.',
    'Painting in those places is a scheduling problem as much as a surface problem. Shops want to stay open, offices want mornings undisturbed, and apartment lobbies need to remain usable for residents. This page covers how to plan the work so the building keeps running.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Paint Job Around an Occupied Brookline Space',
      intro: 'A sequence that keeps the business open or limits disruption.',
      steps: [
        { title: 'Walk the space with the person who knows the hours', desc: 'The manager knows when deliveries, clients and cleaners arrive. The schedule is built around that.' },
        { title: 'Divide the space into zones', desc: 'Painting one section at a time keeps the rest available and limits the odor and traffic problems.' },
        { title: 'Choose low-odor products where people stay', desc: 'Low-VOC paints reduce smell in offices, clinics and restaurants, though they do not remove the need for ventilation.' },
        { title: 'Work in off-hours where needed', desc: 'Evenings, early mornings or closed days suit retail and food service. Confirm building access and security in advance.' },
        { title: 'Walk the finished zone before reopening', desc: 'Check cut lines, touch-ups and cure time so furniture and customers do not mark fresh paint.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Brookline Painters Are Asked About',
      items: [
        { title: 'Storefronts in older mixed-use blocks', text: 'Ground-floor retail with apartments above. Exterior trim, signs and awnings sit beside residential windows and need careful masking.' },
        { title: 'Medical and professional suites', text: 'Clean, quiet and fast. Washable finishes in exam rooms and low odor in waiting areas matter most.' },
        { title: 'Apartment lobbies, stairs and corridors', text: 'High traffic and scuff-prone. Durable satin finishes and work that leaves one route open at all times.' },
        { title: 'Restaurants and cafes', text: 'Grease, steam and frequent cleaning. Moisture-resistant finishes and work scheduled between service hours.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Where Neighbors Share a Wall',
      paragraphs: [
        'Brookline’s commercial blocks are tight. A shop in Coolidge Corner may share walls, an alley or a rear entrance with an apartment or another business. Overspray, ladders in a shared passage and noise at the wrong hour are real complaints, so a good plan tells neighbors what is happening and when.',
        'On the street side, masking glass, signage and awnings protects things that are costly to clean. For exterior storefront work, think about foot traffic: wet paint near a doorway needs signs and barriers, and the schedule should avoid peak shopping hours.',
        'Interior shared walls deserve the same thought. Sanding dust and primer odor travel through old buildings, so sealing off the work zone and running air movement helps neighbors and customers stay comfortable.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Finish to Commercial Use',
      columns: ['Space', 'Finish to consider', 'Reason'],
      rows: [
        ['Retail sales floor', 'Eggshell or matte, with durable trim', 'Looks clean and hides small flaws while trim takes bumps.'],
        ['Clinic or exam room', 'Washable satin', 'Handles frequent cleaning.'],
        ['Apartment hallway', 'Scuff-resistant satin', 'Handles luggage, strollers and moving days.'],
        ['Restaurant kitchen walls', 'Semi-gloss or specialty coating', 'Resists steam and cleaning chemicals.'],
        ['Exterior metal or trim', 'Exterior enamel over primer', 'Resists weather and road salt.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Brookline Property Manager Should Settle Before Work Starts',
      items: [
        'Written scope, including every surface, how many coats and who supplies the colors.',
        'Access hours, key or code procedures and which doors the crew will use.',
        'Notice to tenants or neighboring businesses and where it will be posted.',
        'How the crew will protect floors, fixtures, signage and landscaping.',
        'Proof of the contractor’s insurance if your building or lease requires it, to be provided by the contractor directly.',
        'Cure time before shelves, furniture or customers return to the space.',
        'A plan for touch-ups after the space is back in use.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Commercial Buildings and Lead Paint',
      intro:
        'Many of Brookline’s commercial blocks and apartment buildings predate 1978, and the EPA rule treats childcare and rental spaces specially.',
      permit: RRP_COM,
    },
  ],
  faqs: [
    {
      q: 'Can a Brookline shop stay open while the interior is painted?',
      a: 'Often yes if the work is done in zones or during slow hours. The better question is which areas can close for a day and which cannot.',
    },
    {
      q: 'How do I paint a storefront facade on a busy street like Harvard or Beacon?',
      a: 'Plan around foot traffic, mask windows and signs, and use barriers where paint is wet. Early mornings often work best, with weather checked ahead of time.',
    },
    {
      q: 'What matters when painting apartment hallways in an occupied building?',
      a: 'Keeping an exit route open, notifying residents, using low-odor products and scheduling by floor. Durable finishes cut how often the work is repeated.',
    },
    {
      q: 'Do commercial tenants need landlord approval for paint color?',
      a: 'Often, because many leases restrict changes to walls and facades. Check your lease and get approval in writing before choosing colors.',
    },
    {
      q: 'Is a pre-1978 office building subject to special rules when it is repainted?',
      a: 'The EPA RRP rule covers paid work disturbing paint in pre-1978 homes, childcare facilities and preschools, and a rental or childcare use can trigger it. Ask the contractor to explain how it applies to your space.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for occupied spaces.',
    },
    {
      label: 'Exterior painting in Brookline',
      href: '/brookline/exterior-painting',
      note: 'For facades, trim and weather exposure.',
    },
    {
      label: 'Commercial painting in Quincy',
      href: '/quincy/commercial-painting',
      note: 'South Shore business districts for comparison.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space and hours in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'brookline',
  title: 'Painters in Brookline, MA: Homes and Businesses',
  description:
    'Painting in Brookline, MA: interior, exterior, cabinet refinishing and commercial work for prewar houses, condos and storefronts. Request a free estimate.',
  h1: 'Painting in Brookline, Massachusetts',
  lede:
    'Four painting services for a hilly, older town: what Brookline buildings are made of, and what that means for the work.',
  intro: [
    'Brookline sits in Norfolk County, surrounded on three sides by Boston, and its housing reflects a century of choices. Roughly half of the homes date from before 1940. The town banned new triple-deckers early in the 20th century and moved to mostly single-family zoning in 1924, which left a landscape of large houses, older apartment buildings and condominiums.',
    'That age and variety shape every painting decision. Pre-1978 paint, plaster walls, hillside access and shared buildings come up again and again. Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting, and this page shows how each one applies in Brookline.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Services and Where They Fit in Brookline',
      items: [
        { title: 'Rooms, plaster and trim', text: 'Plaster rooms, tall trim and condo logistics. See the interior page for lead-safe prep and finish choices.' },
        { title: 'Siding, porches and hillside walls', text: 'Hillside walls, clapboard, stucco and porches, planned around the seasons.' },
        { title: 'Kitchen doors and boxes', text: 'Prewar and mid-century kitchens where the boxes are sound and the finish is worn.' },
        { title: 'Storefronts and common areas', text: 'Storefronts in Coolidge Corner and Brookline Village, offices and apartment common areas.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town Made of Villages and Hills',
      paragraphs: [
        'Brookline is not one neighborhood. Coolidge Corner, Brookline Village and Washington Square are its retail centers. Cottage Farm, Pill Hill, Fisher Hill, Aspinwall Hill and Corey Hill describe where the land rises, and Longwood, Griggs Park and Brookline Hills each have their own character. Chestnut Hill, with its own ZIP code of 02467, extends beyond the town line.',
        'ZIP codes 02445, 02446 and 02447 cover most of the town. Route 9, called Boylston Street locally, divides north from south Brookline, while Beacon Street and Harvard Street meet at Coolidge Corner. Parks such as Larz Anderson Park and Olmsted Park along the Riverway give many streets mature trees and shade.',
        'For painting, this means exposure and access vary block by block: a shaded street near the Riverway weathers differently from an open hillside face, and a Beacon Street apartment building has different logistics from a house on Fisher Hill.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Brookline Painting Project Usually Gets Started',
      steps: [
        { title: 'Describe the building and the surfaces', desc: 'House, condo or storefront; age; wood, plaster, stucco or brick. The online form is the starting point.' },
        { title: 'Flag anything old or sensitive', desc: 'Mention the year built, any known lead paint, historic review, or association rules.' },
        { title: 'Walk the property', desc: 'Surfaces are inspected, access is checked and the scope is defined before anything is priced.' },
        { title: 'Agree the scope and schedule', desc: 'Weather, building hours and tenant or neighbor needs shape when the work happens.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Brookline’s Pre-1978 Buildings',
      intro:
        'With so much housing from before 1978, this is the one rule most Brookline painting projects touch.',
      permit: RRP_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Questions Brookline Owners Should Ask Any Painter',
      items: [
        'How will you handle lead-safe preparation in my pre-1978 building?',
        'What is your plan for access to my tall or sloped walls?',
        'If I live in a condo, what paperwork or notice does the building need?',
        'Which prep steps are included for plaster, old trim or damaged siding?',
        'How are neighbors, tenants or customers kept informed?',
        'What happens if weather delays exterior work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through the Brookline Year',
      items: [
        { title: 'Thaw weeks', text: 'Exterior inspection after winter, and good interior weather for opening windows.' },
        { title: 'Warm months', text: 'Exterior work on shaded walls, interior projects while many residents travel.' },
        { title: 'Autumn stretch', text: 'Often the best exterior conditions, before cold nights arrive.' },
        { title: 'Deep-winter weeks', text: 'Interior painting, cabinet refinishing and planning for spring jobs.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting projects are common in Brookline?',
      a: 'Interior repaints in prewar houses and condos, exterior repaints of wood and stucco homes, kitchen cabinet refinishing and storefront or common-area work in commercial buildings.',
    },
    {
      q: 'Does Brookline have older homes that need special care when painted?',
      a: 'Yes. About half of the homes were built before 1940, so lead-safe prep, plaster repair and careful trim work are common parts of the job.',
    },
    {
      q: 'How do I request a painting estimate for a Brookline property?',
      a: 'Use the online form on the contact page. Include the type of building, the rooms or walls involved and any concerns such as age, access or association rules.',
    },
    {
      q: 'Can painters work in Brookline condo buildings with strict rules?',
      a: 'Yes, but check with your association first about hours, insurance paperwork, elevator use and hallway protection, then share those rules before work is scheduled.',
    },
    {
      q: 'Are there differences between painting north and south Brookline?',
      a: 'Mainly in building type and exposure. The area north of Route 9 has denser apartment and condo buildings, while the south has more single-family houses and hillside lots.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Brookline',
      href: '/brookline/interior-painting',
      note: 'Plaster, trim and lead-safe preparation.',
    },
    {
      label: 'Exterior painting in Brookline',
      href: '/brookline/exterior-painting',
      note: 'Hillside walls, siding and seasons.',
    },
    {
      label: 'Cabinet refinishing in Brookline',
      href: '/brookline/cabinet-refinishing',
      note: 'Refinish or replace in older kitchens.',
    },
    {
      label: 'Commercial painting in Brookline',
      href: '/brookline/commercial-painting',
      note: 'Storefronts, offices and common areas.',
    },
    {
      label: 'Painting in Wellesley',
      href: '/wellesley',
      note: 'A neighboring community to the west.',
    },
  ],
};

export const brooklinePages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const brooklineHub: LocalPage = hub;
