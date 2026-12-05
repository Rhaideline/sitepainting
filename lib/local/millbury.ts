import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * MILLBURY, MA.
 *
 * Sources actually opened:
 *  - EPA Renovation, Repair and Painting Program page:
 *    epa.gov/lead/renovation-repair-and-painting-program (loaded; Massachusetts
 *    is listed there as a state EPA has authorized to run its own program).
 * Background from search results (not page-verified, so kept general): the town
 * formed from mill villages on the Blackstone and Singletary rivers and was
 * incorporated in 1813; Armory Village dates to 1808; Dorothy Pond fed mills;
 * Old Common, Grass Hill and West Millbury are named village centers.
 * The town site and mass.gov refused automated access, so no local bylaw and no
 * mass.gov rule is stated here.
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with employees trained in lead-safe work practices.',
    'The page says this covers all firms, even sole proprietorships, and that landlords and property managers are covered when work disturbs paint in rental housing.',
    'Homeowners working on their own home are generally not covered, but EPA recommends hiring a lead-safe certified firm.',
    'Massachusetts is listed among the states EPA has authorized to run their own RRP program, so confirm the state-level details before the work starts.',
  ],
};

const HUB_RRP: PermitFact = {
  authority: 'U.S. EPA lead-safe renovation program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP program overview',
  rules: [
    'The agency treats 1978 as the dividing line, because lead-based paint was banned for homes, childcare facilities and preschools that year.',
    'A painter paid to disturb paint in anything older needs firm certification and trained workers, and a one-person business is not an exception.',
    'Rentals are included, so an owner of a multi-family house in town who hires out repainting is covered too.',
    'If you work on your own house yourself, the rule generally does not reach you, though the agency still suggests using a lead-safe certified firm.',
  ],
};

export const millburyProfile: CityProfile = {
  slug: 'millbury',
  county: 'Worcester County',
  zips: ['01527'],
  areas: ['Armory Village', 'Millbury Center', 'Old Common', 'Grass Hill', 'West Millbury'],
  housing:
    'Millbury grew out of mill villages along the Blackstone and Singletary rivers and was incorporated in 1813, so the oldest streets hold worker housing and village homes from the 1800s. Around those cores sit mid-century capes and ranches and later colonials, which is why the typical age of a Millbury house is mixed rather than one era.',
  ground:
    'Water shaped the town: the Blackstone and Singletary rivers and mill ponds such as Dorothy Pond powered the early industry. Homes near the river valleys deal with damp air and shaded siding, while hillside neighborhoods such as Grass Hill take more wind and sun.',
  landmarks: ['Blackstone River', 'Singletary River', 'Dorothy Pond', 'Armory Village', 'Old Common'],
  roads: ['Route 20', 'Route 122', 'Route 146', 'Interstate 90 (Massachusetts Turnpike)'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'millbury/interior-painting',
  title: 'Interior Painting in Millbury, MA: Old Plaster to Capes',
  description:
    'Interior painters for Millbury MA homes: plaster walls in mill-era houses, lead-safe prep before 1978, trim, ceilings and clean room-by-room work.',
  h1: 'Interior Painting for Millbury, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim in everything from 1800s village houses to mid-century capes, with prep matched to what the house is made of.',
  intro: [
    'Millbury is a town where two very different kinds of interior share a street. Near Armory Village, Millbury Center and Old Common, the houses came out of the mill era, and their rooms tend to have plaster walls, tall trim and layers of paint put on over many decades. Further out, the capes, ranches and colonials built later have drywall, flat ceilings and builder-grade trim that was painted once, quickly.',
    'The paint itself is the easy part. What decides whether an interior job in Millbury looks good in five years is the preparation: knowing whether a wall is plaster or board, whether the paint underneath might contain lead, and whether a damp corner is a paint problem or a water problem. This page walks through those decisions the way a homeowner in town would meet them.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Drywall and Everything Between in Millbury Houses',
      paragraphs: [
        'A house near the old village centers often has plaster walls on wood lath. Plaster is hard and cool to the touch, it hides small waves in the wall, and it develops hairline cracks as the frame moves with the seasons. Those cracks reopen through thin paint unless they are cut, filled with a flexible compound and sealed before color goes on. Skipping that step is the reason many repainted old rooms show the same cracks within a year.',
        'In a later cape or ranch the walls are usually gypsum board with taped seams. Here the problems are different: nail pops, seams that ghost through flat paint, and ceilings textured to hide imperfections. Scraping, skim-coating or simply priming and rolling a textured ceiling are all reasonable choices, and the right one depends on how the room is lit.',
        'Many Millbury homes have both, because additions were common. A kitchen with new drywall can sit beside a dining room with original plaster. A good estimate names each surface and says how each one will be prepared.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting Before 1978: The Federal Lead-Safe Rule and Your Millbury House',
      intro:
        'Millbury’s mill-village streets contain plenty of homes older than 1978, the year lead-based paint was banned for housing. That matters for any interior job that sands, scrapes or cuts into old paint.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'A Room-by-Room Sequence for an Older Millbury Interior',
      intro: 'The order matters more than the speed, particularly where kids or pets use the space.',
      steps: [
        {
          title: 'Walk the rooms and test the questions',
          desc: 'Note the wall material, the age of the house, any stains on ceilings or window corners, and which rooms are in daily use. Stains get diagnosed before they get covered.',
        },
        {
          title: 'Protect and contain',
          desc: 'Floors, stairs and furniture are covered, doorways are sealed with plastic where dust will be made, and registers are masked. In pre-1978 rooms this step is part of the lead-safe approach.',
        },
        {
          title: 'Repair what the paint will show',
          desc: 'Cracks are cut open and filled, loose plaster is re-secured or patched, nail pops are reset and sanded flush, and failed caulk lines are replaced.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Patched plaster, bare wood and stained spots get primer. A stain-blocking primer goes on old water marks only after the leak is confirmed gone.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top-down keeps drips off finished surfaces. Trim comes last so crisp edges are not touched by roller spatter.',
        },
        {
          title: 'Walk-through and touch-up',
          desc: 'With the room lit from its own windows, the walls are checked for flashing, lap marks and missed edges before the room is handed back.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Millbury Interior Problems That Are Not Really Paint Problems',
      intro: 'Some defects come back no matter how well the paint goes on. These are worth sorting out first.',
      items: [
        {
          title: 'Peeling near the river valley',
          text: 'Houses close to the Blackstone and Singletary corridors can carry more indoor humidity. Bathrooms without a working fan and basements without a dehumidifier cause blistering that new paint will not cure.',
        },
        {
          title: 'Stains in the top-floor ceiling',
          text: 'A brown ring under a roof valley or chimney usually means a flashing or ice-dam leak. Paint hides it for a season, and then it returns.',
        },
        {
          title: 'Window-sill peeling',
          text: 'Condensation on older single-glazed windows soaks the sill and the sash. Paint peels in sheets until the moisture source is reduced.',
        },
        {
          title: 'Cracks over doorways in older frames',
          text: 'Diagonal cracks at door corners come from the house settling over generations. They can be repaired for appearance, but flexible fillers and realistic expectations are the honest approach.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen for the Rooms You Actually Live In',
      intro: 'Sheen changes how much of the wall’s unevenness you see, which is a real consideration on old plaster.',
      columns: ['Room', 'Sheen to consider', 'Why it fits', 'Watch for'],
      rows: [
        [
          'Plaster living room with wavy walls',
          'Flat or matte',
          'Low sheen scatters light and hides ripples in the surface.',
          'Scuffs more easily near doorways and light switches.',
        ],
        [
          'Kitchen in a mid-century cape',
          'Satin',
          'Wipes clean after cooking splatter and still looks soft.',
          'Shows roller texture if the application is rushed.',
        ],
        [
          'Bathroom with limited ventilation',
          'Satin or semi-gloss',
          'Moisture resistance matters more than a flat look.',
          'Fix the fan first; paint cannot do a ventilation job.',
        ],
        [
          'Trim, doors and railings',
          'Semi-gloss',
          'Hard, washable and a clear edge against the wall color.',
          'Reveals every dent in old woodwork, so patching must be careful.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before an Interior Painter Starts in Millbury',
      intro: 'A few answers up front prevent most disagreements later.',
      items: [
        'Was the house built before 1978, and has the estimate said how lead-safe work will be handled?',
        'Which walls are plaster and which are drywall, and how will cracks be prepared in each?',
        'Who moves the furniture, and how will floors and stairs be protected?',
        'Will trim be brushed or sprayed, and how are adjacent rooms shielded from overspray?',
        'Are any stains active, and has the source been checked?',
        'How many coats of primer and finish does the estimate assume on each surface?',
        'Which rooms can you stay out of, and for how many days?',
        'What happens to leftover paint, and is the color name written down for touch-ups?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Through the Work in a Small Mill-Village House',
      paragraphs: [
        'Rooms in older Millbury houses tend to be smaller and more interconnected than in newer homes. That makes sequencing important: finishing one room completely before starting the next keeps you with a usable kitchen and a place to sleep.',
        'Ventilation is also different. Old windows may not open smoothly, and a closed room smells of paint longer. Low-odor products help, and so does opening a window on the opposite side of the room if the sash allows it. Ask the painter about airing out the space before the first night back.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my pre-1978 Millbury house need lead-safe practices for an interior repaint?',
      a: 'When a paid contractor disturbs painted surfaces in a home built before 1978, EPA’s program calls for certified firms and trained workers using lead-safe practices. Simply rolling fresh paint on intact walls disturbs little, but sanding, scraping and cutting into trim does. Ask any painter how they handle it and whether they hold the certification.',
    },
    {
      q: 'How can I tell if my walls are plaster or drywall?',
      a: 'Plaster feels hard and solid when you knock, may show a faint lath pattern in cracks and is often thicker at door openings. Drywall sounds hollower and shows straight taped seams. A painter will usually check in a closet or at an outlet cutout.',
    },
    {
      q: 'Why do cracks keep reappearing in my old Millbury plaster?',
      a: 'Old frames move a little with each season, and thin patches over a crack do not flex with them. Cutting the crack open and using a flexible compound with tape holds longer, though no repair on a moving wall is guaranteed permanent.',
    },
    {
      q: 'Can paint fix peeling near a bathroom or basement stair?',
      a: 'Only after the moisture is handled. If the bathroom fan is weak or a basement is damp, new paint will blister again. Fix the ventilation or water source first, then prep and repaint.',
    },
    {
      q: 'In what order are ceilings, walls and woodwork usually painted?',
      a: 'Most painters work ceilings first, then walls, then trim, so that finished edges are not splattered. On heavily damaged trim, repairs and priming happen early and the final coat waits until the end.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Millbury',
      href: '/millbury/exterior-painting',
      note: 'Siding and trim on the same older houses, and the season windows that apply to them.',
    },
    {
      label: 'Cabinet refinishing in Millbury',
      href: '/millbury/cabinet-refinishing',
      note: 'If the kitchen is the next room on the list.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in Grafton',
      href: '/grafton/interior-painting',
      note: 'The next town east, with its own mix of older and newer homes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'millbury/exterior-painting',
  title: 'Exterior House Painting in Millbury, MA: River Damp',
  description:
    'Exterior painters for Millbury MA: damp near the Blackstone, freeze-thaw on clapboard and trim, siding prep and the best weather windows to paint.',
  h1: 'Exterior House Painting in Millbury, MA',
  lede:
    'Clapboard, shingle and trim work planned around river-valley moisture, hillside wind and the short stretch of dry weather New England gives you.',
  intro: [
    'An exterior paint job in Millbury takes place in a town shaped by water. The Blackstone and Singletary rivers and old mill ponds such as Dorothy Pond sit behind the history of Armory Village, Millbury Center and Old Common, and a house in those low, shaded areas dries out more slowly than one up on Grass Hill. Siding that stays damp holds mildew, and paint on damp wood lifts.',
    'This page is about the choices that decide how long a coat lasts: what is on the surface now, how it is cleaned and primed, which products suit the siding, and when in the year the weather lets paint cure properly.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Millbury Exterior Paint Usually Fails First',
      intro: 'Look at these spots on your own house before anyone gives you an estimate.',
      items: [
        {
          title: 'Shaded walls on the valley side',
          text: 'Walls that rarely see sun, often near trees or the river valley, hold algae and mildew. If these are painted over rather than cleaned, the growth shows through again.',
        },
        {
          title: 'Sills and trim bottoms that hold water',
          text: 'Horizontal surfaces collect water. Paint cracks along the sill, water gets into end grain and the wood softens. Repair comes before any coat.',
        },
        {
          title: 'Porch rails, posts and treads',
          text: 'Handrails, posts and treads are rained on from above and splashed from below. They need a primer and finish system made for horizontal wear.',
        },
        {
          title: 'Rake boards under the roof edge',
          text: 'Ice dams and overflowing gutters drip behind fascia and soak the boards. The result is peeling in a stripe right below the gutter.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting Outside in Central Massachusetts',
      intro: 'The weather decides more than any product does. These are the practical windows for a Millbury house.',
      items: [
        {
          title: 'Late spring after the wood dries out',
          text: 'Wood has dried from winter, nights warm up and days are long. This is a strong window, but pollen and rain can interrupt it.',
        },
        {
          title: 'Summer scheduling and sun-baked walls',
          text: 'Dependable for scheduling. Avoid applying on walls baking in direct afternoon sun, which makes paint dry too fast. Painters often follow the shade around the house.',
        },
        {
          title: 'Early fall with cooler curing days',
          text: 'Cool, dry days are good for curing. Dew comes earlier in the evening, so the last coat of the day must be planned against it.',
        },
        {
          title: 'Cold months when exterior coats stall',
          text: 'Product labels set a minimum temperature, and cold, damp surfaces will not cure. Exterior repainting generally waits until spring, though prep carpentry may continue.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Washing to Final Coat on a Millbury Clapboard House',
      intro: 'Each stage protects the next one. Shortcutting the early ones is the common reason paint fails young.',
      steps: [
        {
          title: 'Wash the walls and clean out the mildew',
          desc: 'Gentle washing removes chalk, dirt and growth. High pressure can force water behind clapboard, so the pressure is kept low and the walls are left to dry.',
        },
        {
          title: 'Scrape and sand to a sound edge',
          desc: 'Loose paint is removed back to firm paint. On pre-1978 houses this is done under lead-safe practices with ground protection and cleanup.',
        },
        {
          title: 'Replace rot, not just cover it',
          desc: 'Soft sills, corner boards and trim pieces are repaired or replaced. Epoxy fillers can rebuild small areas; large rot means new wood.',
        },
        {
          title: 'Spot-prime bare wood and seal joints',
          desc: 'Bare areas get an exterior primer, and open joints at trim and corners get flexible caulk that tolerates the seasonal movement of wood.',
        },
        {
          title: 'Two finish coats',
          desc: 'A full-coverage coat and a finish coat give better film thickness than one thick pass. Edges are cut in by brush and the surface is back-rolled or brushed after spraying.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Millbury and How They Take Paint',
      intro: 'The same paint behaves differently on each surface.',
      columns: ['Siding', 'Typical home', 'Paint behavior', 'Prep focus'],
      rows: [
        [
          'Wood clapboard',
          'Village and mill-era houses',
          'Takes paint well and lasts for years if sealed at the butt joints and bottom edges.',
          'Scraping, rot repair and caulking.',
        ],
        [
          'Wood shingles',
          'Capes and older colonials',
          'Absorbs paint or stain unevenly; texture holds more.',
          'Washing, then a coat sized to the texture.',
        ],
        [
          'Vinyl',
          'Many mid-century houses with an add-on skin',
          'Can be painted with the right product, but dark colors can warp it.',
          'Cleaning and choosing a color close to the original.',
        ],
        [
          'Aluminum',
          'Older siding re-skins',
          'Chalks over time; a bonding primer restores it.',
          'Removing the chalk before primer.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Salt, Slush and Splash on Routes 20, 122 and 146',
      paragraphs: [
        'Houses facing busy roads such as Route 20, Route 122 and Route 146 collect more road grime and winter spray at their lower walls and foundation trim. That lower band of siding needs more cleaning before painting, and a hard-wearing finish helps it hold up.',
        'Salt does not hurt paint the way it hurts metal, but dirt that traps moisture does. Wash the lower three feet of the walls, rinse thoroughly and let them dry. Painters who skip washing at roadside houses often see the first peeling there.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Look For on a Millbury Exterior Estimate',
      intro: 'A written estimate should answer these, not leave them for later.',
      items: [
        'Is washing included, and how is water pressure controlled on old clapboard?',
        'How will loose paint be handled on a house built before 1978?',
        'Which boards, sills or trim pieces are expected to need replacement?',
        'Which primer goes on bare wood, and which on previously painted surfaces?',
        'How many finish coats are specified, and what product line?',
        'How are gutters, shrubs and walks protected?',
        'What temperature and dew limits will stop work for the day?',
        'How are paint color names and sheens recorded for future touch-up?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Color for a Hillside or Valley House',
      paragraphs: [
        'Light exposure changes how a color reads. A house on Grass Hill, in open sun, will make strong colors look brighter than the chip. A shaded valley house can make the same color look darker and cooler. Painting a test patch on the actual wall, and checking it morning and afternoon, saves disappointment.',
        'Neighbors matter too. Many Millbury streets carry houses of similar age side by side, so a color that respects the house’s era tends to look right longer. Trim in a lighter, contrasting shade also draws the eye to the details of older houses.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house in Millbury need exterior painting?',
      a: 'It depends on exposure, siding and the quality of the last job. Sunny south and west walls usually weather first, and shaded walls hold dirt and mildew. Inspect each side every year and plan a repaint when you see chalking, cracking or peeling rather than by a fixed number of years.',
    },
    {
      q: 'Is it safe to pressure wash old clapboard?',
      a: 'Done carelessly, no. Strong water can drive moisture behind the boards and strip paint unevenly. Low pressure with cleaner and a good rinse is the safer route, followed by a dry period before priming.',
    },
    {
      q: 'What is the best month to paint a house exterior in central Massachusetts?',
      a: 'Late spring, summer and early fall are the usual choices, when days are dry and nights are not too cold. Paint labels list minimum temperatures, and surfaces must be dry, so there is no single best week for every house.',
    },
    {
      q: 'Why does the paint peel under my gutters?',
      a: 'Overflowing or leaking gutters and ice dams keep the fascia and upper boards wet. Paint cannot hold on wood that is repeatedly soaked. Repair the water path first, then replace damaged boards and repaint.',
    },
    {
      q: 'Does my house need lead-safe work if it was built before 1978?',
      a: 'EPA’s program asks paid contractors who disturb paint in pre-1978 housing to be certified and use lead-safe practices. That affects scraping, sanding and cleanup on an exterior. Ask your painter about it before work begins.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Millbury',
      href: '/millbury/interior-painting',
      note: 'The inside of the same older houses, with plaster and trim prep.',
    },
    {
      label: 'Commercial painting in Millbury',
      href: '/millbury/commercial-painting',
      note: 'For storefronts and buildings along the main roads.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product choices for freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'The city next door, with more triple-deckers and tighter lots.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'millbury/cabinet-refinishing',
  title: 'Cabinet Refinishing in Millbury, MA: Cape & Ranch Kitchens',
  description:
    'Cabinet refinishing in Millbury MA: oak and maple boxes in capes and ranches, degreasing, bonding primer, durable finishes, refinish vs replace.',
  h1: 'Kitchen Cabinet Refinishing in Millbury, MA',
  lede:
    'A refinish for the sturdy wood cabinets already in Millbury capes, ranches and older village kitchens, without tearing out the layout.',
  intro: [
    'Many kitchens in Millbury were laid out decades ago and never moved. The cape or ranch that went up in the mid-century stretch of the town’s growth often has a compact galley or L-shaped kitchen with solid wood doors and sturdy boxes. The boxes are usually fine. What looks tired is the finish: yellowed varnish, worn edges by the stove and a dull film of cooking grease.',
    'That is the case for refinishing. If the cabinets are structurally sound and the layout works for you, new paint on the existing doors and frames changes the room for far less disruption than a tear-out. This page explains how to judge your cabinets, what the work involves and where refinishing is the wrong answer.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'A Ten-Minute Test of Your Millbury Kitchen Cabinets',
      intro: 'Stand in the kitchen with a flashlight and run through these before asking anyone to quote.',
      items: [
        'Do the doors close squarely, or are hinges pulling out of the frame?',
        'Are the boxes solid wood or plywood, or particleboard with swollen edges under the sink?',
        'Is the finish worn through to bare wood at handles and around the range?',
        'Do the drawers slide smoothly, or are the runners worn and catching?',
        'Does the layout work for how you cook, or is the real problem the footprint?',
        'Is there water damage under the sink or by the dishwasher?',
        'Do you want new hardware, and do the existing holes match the new pulls?',
        'Are the doors flat slabs, shaker style or raised panel with deep grooves?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Judging Your Millbury Kitchen',
      intro: 'No option is always cheapest or best. The condition of the boxes decides.',
      columns: ['Choice', 'What changes', 'Best when', 'Trade-off'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Doors, drawer fronts and frames get a new finish; boxes and layout stay.',
          'Boxes are sound and you like the layout.',
          'Wood grain texture can show through paint unless filled.',
        ],
        [
          'Reface',
          'New door fronts and veneer over the frames.',
          'You want a different door style.',
          'More involved than painting, and the old boxes stay.',
        ],
        [
          'Replace',
          'New boxes, new layout, new countertop likely.',
          'The boxes are damaged, or the layout truly does not work.',
          'The biggest disruption and the longest wait without a kitchen.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Cabinet Door Between Strip-Down and Cure',
      intro: 'A durable cabinet finish is a layered system, not a single coat.',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered by location so they return to the right opening, and hinges and pulls are bagged in matching sets.',
        },
        {
          title: 'Degrease before anything touches the wood',
          desc: 'Kitchen grease is invisible and stops paint from bonding. A strong degreaser and a rinse come before any sanding.',
        },
        {
          title: 'Scuff-sand and repair',
          desc: 'The old gloss is dulled so primer can grip. Dings are filled, and open grain on oak is filled if a smooth finish is wanted.',
        },
        {
          title: 'Bonding primer',
          desc: 'A primer made to stick to slick or stained wood goes on and is sanded lightly once dry.',
        },
        {
          title: 'Sprayed or finely rolled coats',
          desc: 'Thin, even coats of a hard-wearing cabinet enamel leave fewer brush marks than a thick brushed coat. Doors are laid flat on racks to dry.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Enamel feels dry long before it is hard. Doors are rehung, hinges are adjusted so gaps are even, and light use is advised while the finish hardens.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Older Millbury Kitchens Tend to Hide Behind the Doors',
      intro: 'Opening up a kitchen from a mill-village house or a mid-century cape often reveals the same few surprises.',
      items: [
        {
          title: 'Layers of old paint on the frames',
          text: 'Cabinet frames in older houses can carry several coats of paint. In a home built before 1978, sanding that paint falls under lead-safe rules, so ask how it will be done.',
        },
        {
          title: 'Soft wood under the sink',
          text: 'A slow drip rots the floor of the sink base. This should be repaired, not painted over.',
        },
        {
          title: 'Doors that no longer match',
          text: 'Remodels over the years leave doors of different thickness or style. Painting the set one color hides the mismatch, though a replacement door may still be needed.',
        },
        {
          title: 'Soffits and uneven ceilings',
          text: 'Cabinets that stop short of an old ceiling leave gaps and dust shelves. Trim can close them before painting.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak, Maple and Painted Birch: Reading the Wood Under the Varnish',
      paragraphs: [
        'Many mid-century and 1980s kitchens have oak cabinets with a strong open grain. Painted oak keeps a visible grain texture unless a grain filler is used, and some people like that, while others want a smooth modern look. Decide before the work begins, because filling the grain adds steps.',
        'Maple and birch have a tight grain, so they paint smoothly with less preparation. They are common in later colonials and many remodels. Stained cherry and similar woods often darken over the years, and a light-colored paint over them needs a stain-blocking primer so the tannins do not bleed through.',
        'If you are unsure what wood you have, look inside the cabinet at an unfinished edge or the back of a door, where the grain is easiest to see.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Job Around Humidity and Holidays',
      intro: 'A kitchen is the one room you cannot easily close off, and the weather affects curing.',
      items: [
        {
          title: 'Spring and summer humidity',
          text: 'Damp air near the river valleys slows drying. A dehumidifier or a slightly longer cure helps if the house feels muggy.',
        },
        {
          title: 'Autumn kitchen refresh ahead of Thanksgiving',
          text: 'This is a popular window. Build in time, since coatings are hard to the touch long before they are fully cured and heavy dishes should wait.',
        },
        {
          title: 'Winter dry air',
          text: 'Heated houses are dry, which helps coatings cure. Doors can be sprayed off-site or in a controlled area, away from the main living space.',
        },
        {
          title: 'During a larger remodel',
          text: 'If flooring or counters are changing, cabinets are usually refinished first or last depending on what could be damaged. Ask your painter to coordinate with other trades.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Hardware, Hinges and Details That Make a Refinish Look New',
      paragraphs: [
        'New pulls and knobs change a refinished kitchen more than most people expect. Matching the center-to-center spacing of the old holes avoids drilling new ones. Soft-close hinges are often a worthwhile upgrade when the doors come off anyway.',
        'Small details also matter: touching up the inside edges of doors, painting the toe kick, and treating the visible sides of end panels. A good job is judged by the places you look at while standing at the sink.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my old oak kitchen cabinets be painted without the grain showing?',
      a: 'The grain shows through unless it is filled. A grain filler and extra sanding give a smooth finish, but it adds steps. Many homeowners choose to keep a little texture. Decide which look you want before the estimate.',
    },
    {
      q: 'How long will a refinished kitchen cabinet finish last?',
      a: 'It depends on the product, the prep and how the kitchen is used. Edges near the stove, sink and trash take the most abuse. Proper degreasing and a bonding primer are the biggest factors in durability, and no honest painter can promise a set lifespan.',
    },
    {
      q: 'Is it better to replace the cabinets in my Millbury cape?',
      a: 'Only if the boxes are damaged or the layout does not work for you. If the boxes are solid and the footprint suits you, refinishing keeps the kitchen intact and avoids a full remodel.',
    },
    {
      q: 'Do I have to move out while the cabinets are refinished?',
      a: 'Usually not, but the kitchen is limited for a stretch. Doors can be finished off-site or in a protected area and rehung afterward. Plan simple meals and keep the sink area clear.',
    },
    {
      q: 'Is lead a concern when I sand old cabinet frames?',
      a: 'In a house built before 1978, old paint on frames may contain lead. EPA’s program covers paid work that disturbs paint in older homes, so ask about lead-safe practices and certification before sanding begins.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Millbury',
      href: '/millbury/interior-painting',
      note: 'Walls and trim to match the new cabinet color.',
    },
    {
      label: 'Painting vs replacing kitchen cabinets',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the choice.',
    },
    {
      label: 'Paint finishes and textures explained',
      href: '/blog/paint-finishes-textures-guide',
      note: 'How sheen and texture affect a cabinet finish.',
    },
    {
      label: 'Cabinet refinishing in Grafton',
      href: '/grafton/cabinet-refinishing',
      note: 'The neighboring town.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your kitchen.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'millbury/commercial-painting',
  title: 'Commercial Painting in Millbury, MA: Occupied Spaces',
  description:
    'Commercial painters for Millbury MA businesses: storefronts on Route 20 and 122, offices, mill-style space, after-hours scheduling, durable coatings.',
  h1: 'Commercial Painting for Millbury, MA Businesses',
  lede:
    'Storefronts, offices and industrial-style space painted around your operating hours, with coatings chosen for the way the room is used.',
  intro: [
    'Millbury started as a cluster of mill villages, and the working character of the town still shows in its commercial buildings. Brick and frame buildings near Millbury Center and Armory Village sit alongside roadside businesses on Route 20 and Route 122, and the Route 146 and Massachusetts Turnpike access that brings customers and deliveries through town.',
    'Painting a business is different from painting a house, because the doors have to open on schedule. The real work is planning: when the space can be empty, what the coating has to survive and how to finish without leaving staff or customers in fumes. This page covers those questions for owners and property managers in Millbury.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting a Working Business Without Closing the Doors',
      intro: 'Most disruption comes from poor sequencing, not from the paint.',
      steps: [
        {
          title: 'Walk the space during operating hours',
          desc: 'Seeing where staff and customers actually move shows which areas are hardest to close and which can be done in one night.',
        },
        {
          title: 'Split the building into zones',
          desc: 'Back offices, a storefront, a stockroom and a lobby can be painted in separate blocks, so only one zone is disturbed at a time.',
        },
        {
          title: 'Schedule around the quiet hours',
          desc: 'Evenings, early mornings, weekends and closed days are the usual windows. Low-odor coatings help a space reopen quickly.',
        },
        {
          title: 'Protect inventory, equipment and finishes',
          desc: 'Shelving, registers, machinery and flooring are covered or moved before surfaces are prepared.',
        },
        {
          title: 'Coat, cure and reopen with a punch list',
          desc: 'A walk-through at the end catches missed edges, and the space is released zone by zone, with notes on cure times for high-touch areas.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching the Coating to the Millbury Building Type',
      intro: 'A product that suits an office lobby can fail in a loading bay.',
      columns: ['Space', 'Coating consideration', 'Why', 'Watch for'],
      rows: [
        [
          'Retail storefront and entry',
          'Durable acrylic or enamel on doors and trim',
          'Constant hand contact and weather at the threshold.',
          'Color approvals if a landlord or a sign package applies.',
        ],
        [
          'Office and waiting room',
          'Low-odor, scrubbable wall paint',
          'Fumes and scuffs matter in occupied rooms.',
          'Chair rails and corners that take scuffs.',
        ],
        [
          'Brick or masonry mill-style space',
          'Breathable masonry coating or a block filler',
          'Rough surfaces soak up paint, and trapped moisture causes blistering.',
          'Efflorescence and damp walls that need to be solved first.',
        ],
        [
          'Warehouse or shop floor',
          'Floor coating or epoxy, and high-durability wall paint',
          'Forklifts, chemicals and washdowns.',
          'Concrete moisture and cure times before traffic returns.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Surface Problems in Older Millbury Commercial Buildings',
      intro: 'Buildings with a long history tend to share these.',
      items: [
        {
          title: 'Damp brick and block',
          text: 'Walls near the river valleys can hold moisture. Paint over it blisters, so a moisture source must be identified before coating.',
        },
        {
          title: 'Many layers of old coating',
          text: 'Older buildings can carry thick layers of paint. If a building predates 1978, EPA’s lead-safe program applies to paid work that disturbs paint, and some commercial uses such as child care are specifically covered.',
        },
        {
          title: 'High ceilings and exposed structure',
          text: 'Industrial-style space with tall ceilings, ducts and pipes needs lifts or scaffolding and often spray application, with masking planned in advance.',
        },
        {
          title: 'Weathered storefront trim',
          text: 'Street-facing trim gets sun, rain and road spray. Repair rot and failed caulk before repainting.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Route 20, Route 122 and the Roadside Business Strip',
      paragraphs: [
        'Businesses on the main roads are seen by everyone who drives by, so exterior condition does the job of a sign. Faded trim, chalky walls and peeling doors read as neglect even when the business inside is thriving. A fresh exterior coat, done in a dry season, is often a more visible improvement than interior work.',
        'Traffic also dirties surfaces. Road grime and winter spray collect on lower walls, so washing and a durable finish are worth planning for. Parking lot work such as striping, curbs and bollards can be coordinated with the paint schedule so the lot is closed only once.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Millbury Property Manager Before Hiring',
      intro: 'These cover the points most often left vague in commercial proposals.',
      items: [
        'Which hours will the crew work, and which areas will be closed at each point?',
        'Does the proposal list the product, sheen and number of coats for each area?',
        'How will occupied tenants be notified of the schedule?',
        'Who approves colors if there is a landlord, franchise standard or sign package?',
        'How will old paint be handled in a building older than 1978?',
        'What protects fixtures, inventory and floors?',
        'How will punch-list items be recorded and closed?',
        'Is there a plan for odor and ventilation in shared air systems?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Month for a Commercial Repaint in Millbury',
      intro: 'Business cycles and weather both affect when a repaint makes sense.',
      items: [
        {
          title: 'Spring prep for a summer-facing exterior',
          text: 'Washing and repairs after winter clear the way for fresh coats when surfaces are dry.',
        },
        {
          title: 'Summer slow periods',
          text: 'If your business has a quiet stretch, that is the time to schedule interior work and large exterior projects.',
        },
        {
          title: 'Fall before the busy season',
          text: 'Retail and service businesses often want interiors done before year-end traffic. Plan for cure time before holiday crowds.',
        },
        {
          title: 'Winter interiors',
          text: 'Heated interiors can be painted in cold months, and the space is often quieter then. Exterior work generally waits.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Millbury business be painted after hours so we do not lose a day?',
      a: 'Often yes. Evenings, weekends and closed days are common for occupied spaces, and zoning the building lets one area be finished while others stay open. Low-odor coatings help the space reopen sooner. The exact approach depends on the layout and the air system.',
    },
    {
      q: 'What kind of paint holds up in a high-traffic entry?',
      a: 'Hard-wearing enamel or a scrubbable acrylic is typical for doors, frames and wainscot areas. The finish should be matched to cleaning methods, since harsh cleaners can dull some coatings.',
    },
    {
      q: 'Is a Millbury shop or office covered by the federal lead-safe rule?',
      a: 'EPA’s program is aimed at housing and child-occupied facilities built before 1978, such as childcare centers and preschools. A purely commercial building is not the main target, but rental housing above a shop would be. Ask your painter what applies to your property.',
    },
    {
      q: 'How should damp masonry walls be treated before painting?',
      a: 'Find and fix the moisture first. A breathable masonry coating suits walls that need to release vapor, while a non-breathing film can trap water and blister. Cleaning and drying come before any coat.',
    },
    {
      q: 'Who decides colors in a leased Millbury storefront?',
      a: 'Usually the lease, the landlord or a brand standard sets the limits. Get approval in writing before ordering paint, and record the color names for future touch-ups.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Millbury',
      href: '/millbury/exterior-painting',
      note: 'The weather and siding side of a building repaint.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling for an occupied space.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'A larger business market next door.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share your building type and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const millburyHub: LocalPage = {
  key: 'millbury',
  title: 'Painting Contractor in Millbury, MA: All Four Services',
  description:
    'Painting in Millbury MA: interior, exterior, cabinet refinishing and commercial work for mill-era houses, capes, ranches and local businesses.',
  h1: 'Painting in Millbury, Massachusetts',
  lede:
    'A guide to painting a Millbury home or business: what the town’s housing and weather mean for each of the four services.',
  intro: [
    'Millbury’s story begins with water. Mill villages on the Blackstone and Singletary rivers joined to form a town in 1813, and places like Armory Village, Old Common and Grass Hill still carry those village names. The result is a town where an 1800s village house, a mid-century cape and a newer colonial can all be on the same drive.',
    'Each of those houses asks something different of a painter. This page gives an overview of how painting works in Millbury and points to the page for each service when you are ready for details.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built Along Two Rivers and Its Effect on Paint',
      paragraphs: [
        'The Blackstone and Singletary rivers and mill ponds such as Dorothy Pond explain why Millbury is where it is. They also explain why some houses stay damp. Low, shaded properties near the valleys dry slowly, so siding grows mildew and paint lifts earlier than it does on exposed hillsides like Grass Hill.',
        'Over time the town spread out from the old centers. Millbury Center, Armory Village, Old Common and West Millbury each have their own mix of buildings, and the road network of Route 20, Route 122, Route 146 and the Massachusetts Turnpike ties them to the rest of central Massachusetts.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Painting Services You Can Request in Millbury',
      intro: 'Each has its own page with local detail.',
      items: [
        {
          title: 'Millbury rooms, ceilings and woodwork',
          text: 'Plaster and drywall walls, ceilings and trim, with lead-safe care in pre-1978 homes. See the interior painting page for room-by-room detail.',
        },
        {
          title: 'Millbury siding, trim and porch work',
          text: 'Clapboard, shingle and trim work planned around river damp and the central Massachusetts weather calendar.',
        },
        {
          title: 'Kitchen cabinet doors and frames',
          text: 'New finishes on solid cabinet boxes in capes, ranches and older kitchens.',
        },
        {
          title: 'Storefronts, offices and masonry',
          text: 'Storefronts, offices and older masonry buildings, scheduled around business hours.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Millbury House Type Needs What',
      intro: 'A rough map from house type to the work that tends to matter most.',
      columns: ['House type', 'Common need', 'Main concern', 'Start with'],
      rows: [
        [
          'Mill-era village home',
          'Exterior repaint and plaster repair',
          'Old paint layers and aged wood',
          'Exterior and interior pages',
        ],
        [
          'Mid-century cape',
          'Kitchen refresh and interior repaint',
          'Worn cabinet finish, dated colors',
          'Cabinet and interior pages',
        ],
        [
          'Ranch',
          'Interior and trim',
          'Large ceilings and open rooms',
          'Interior page',
        ],
        [
          'Newer colonial',
          'Exterior refresh and trim',
          'Weathered south and west walls',
          'Exterior page',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule Worth Knowing Before You Hire in Millbury',
      intro:
        'Millbury has many houses built before 1978. When a paid contractor disturbs paint in one, a federal rule applies.',
      permit: HUB_RRP,
    },
    {
      kind: 'steps',
      heading: 'How to Move From Idea to Estimate in Millbury',
      intro: 'A short path that keeps the process simple.',
      steps: [
        {
          title: 'Decide what is in scope',
          desc: 'List the rooms, sides of the house or buildings you want painted, and note anything that looks like damage rather than wear.',
        },
        {
          title: 'Note the age and surfaces',
          desc: 'Write down the year of the house if known and whether the walls are plaster or drywall and the siding is wood, vinyl or other.',
        },
        {
          title: 'Request a free estimate through the form',
          desc: 'The online form on the site is the way to ask. Include photos if you can, and any deadlines.',
        },
        {
          title: 'Compare written scopes, not just totals',
          desc: 'Look for prep steps, coats, products and how the work is protected and cleaned up.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Street Before You Read a Quote',
      paragraphs: [
        'Walk a few blocks near Millbury Center or Old Common and the age of the houses shows quickly: tall narrow frames close to the sidewalk, porches added later, and between them newer homes set back on bigger lots. That variety is the best guide to what your own house needs. A frame house from the mill era usually wants careful scraping and repair before any coat. A mid-century cape often needs less carpentry and more attention to worn interiors and kitchens.',
        'It also helps to remember which way each wall faces. Sun-baked southern and western sides age first, while sheltered sides near the river valleys collect mildew. A good painter describes the work wall by wall, not as one number for the whole house.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Quick Millbury Homeowner Checks Before Any Paint Job',
      items: [
        'Look at shaded walls and sills for mildew or soft wood.',
        'Check ceilings under roof valleys and bathrooms for old stains.',
        'Find out whether the house was built before 1978.',
        'Test whether wall cracks are hairline or active.',
        'Check the cabinet boxes under the sink for water damage.',
        'Decide whether color changes are a repaint or a full style change.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting can I request for a home in Millbury?',
      a: 'Interior painting, exterior painting and cabinet refinishing for homes, plus commercial painting for businesses. Each has its own page on this site, and you can request an estimate through the online form.',
    },
    {
      q: 'Are mill-era houses harder to paint than newer ones?',
      a: 'They often need more preparation, because of plaster walls, many layers of old paint and aged wood. The paint application itself is similar, and the extra effort goes into prep and repairs.',
    },
    {
      q: 'Does being near the Blackstone River change how I should paint?',
      a: 'Damp locations can hold mildew and slow drying, so washing, thorough drying and good priming matter more. Fix drainage and ventilation before painting where moisture is the real cause.',
    },
    {
      q: 'How do I request an estimate for a Millbury project?',
      a: 'Use the online form on the contact page. Describe the project, the age of the building and what you want done, and add photos if you have them.',
    },
    {
      q: 'Can one painter handle my house and my business?',
      a: 'The four services cover both, though the planning differs. Homes need protection of living spaces, and businesses need scheduling around operating hours. Say which applies when you ask.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Millbury',
      href: '/millbury/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Millbury',
      href: '/millbury/exterior-painting',
      note: 'River damp and season windows.',
    },
    {
      label: 'Cabinet refinishing in Millbury',
      href: '/millbury/cabinet-refinishing',
      note: 'Cape and ranch kitchens.',
    },
    {
      label: 'Commercial painting in Millbury',
      href: '/millbury/commercial-painting',
      note: 'Storefronts and older masonry.',
    },
    {
      label: 'Painting in Worcester',
      href: '/worcester',
      note: 'The nearby city.',
    },
  ],
};

export const millburyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
