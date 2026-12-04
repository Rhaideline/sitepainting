import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * CAMBRIDGE, MA — painting research sheet and pages.
 *
 * Sources actually opened:
 *  - Cambridge Historical Commission, "Painting Historic Exteriors":
 *    cambridgema.gov/Services/paintinghistoriccolors
 *  - Cambridge Historical Commission, District Information:
 *    cambridgema.gov/historic/districtsHistoricProperties
 * Lead-safe renovation rules (454 CMR 22.00, EPA RRP) are mentioned only in
 * general terms in prose; the mass.gov page could not be opened, so no
 * PermitFact is made for them.
 */

const PAINT_REVIEW: PermitFact = {
  authority: 'Cambridge Historical Commission',
  sourceUrl: 'https://www.cambridgema.gov/Services/paintinghistoriccolors',
  sourceLabel: 'cambridgema.gov: Painting Historic Exteriors',
  rules: [
    'Paint colors must be approved by the Historical Commission for properties in the Old Cambridge Historic District and for some properties governed by preservation easements.',
    'Color consultations are free for those properties; for any other address in the city, the Commission’s staff member with historic paint experience offers on-site consultations for a $100 fee that covers a one-hour visit, a follow-up letter and a later inspection of paint samples on the building.',
    'The Commission also sells its guide “Painting Historic Exteriors: Colors, Application, and Regulation”, which covers color schemes by architectural style and period.',
  ],
};

const DISTRICTS: PermitFact = {
  authority: 'Cambridge Historical Commission and neighborhood conservation district commissions',
  sourceUrl: 'https://www.cambridgema.gov/historic/districtsHistoricProperties',
  sourceLabel: 'cambridgema.gov: District Information',
  rules: [
    'Cambridge has two Historic Districts, Old Cambridge and Fort Washington, and four Neighborhood Conservation Districts: Mid Cambridge, Half Crown-Marsh, Avon Hill and Harvard Square.',
    'The conservation district commissions are empowered to approve new construction, demolition and alterations that are visible from a public way.',
    'The city describes conservation district rules as often less strict than those in the historic districts.',
    'The page does not say whether paint color is reviewed in each conservation district, so confirm your own address with the Commission before choosing exterior colors.',
  ],
};

export const cambridgeProfile: CityProfile = {
  slug: 'cambridge',
  county: 'Middlesex County',
  zips: ['02138', '02139', '02140', '02141', '02142'],
  areas: [
    'Harvard Square',
    'Kendall Square',
    'Central Square',
    'Inman Square',
    'Porter Square',
    'East Cambridge',
    'Cambridgeport',
    'Riverside',
    'Mid-Cambridge',
    'Avon Hill',
    'Agassiz',
    'North Cambridge',
    'Strawberry Hill',
    'Huron Village',
  ],
  housing:
    'Cambridge is a dense, old city of wood-frame three-deckers, Victorian two-families, brick rowhouses and condo conversions, with large institutional and lab buildings around Kendall Square. Many of the houses date from the late 1800s through the 1930s, and a large share of units are condominiums or rentals rather than owner-occupied single-family homes. Exterior walls are often clapboard or wood shingle, frequently covered at some point by vinyl or aluminum siding.',
  ground:
    'Cambridge sits on the north bank of the Charles River, and much of the lower ground near the river and Alewife Brook was originally marsh or filled land, so basements and first-floor walls run damp in some blocks. Lots are small and buildings sit close together, which limits airflow and sunlight on side walls and makes some elevations stay damp longer. Winters bring freeze-thaw cycles and road salt; summers are humid.',
  landmarks: [
    'Harvard Yard and Harvard Square',
    'MIT campus along Massachusetts Avenue',
    'Charles River and Memorial Drive',
    'Fresh Pond Reservation',
    'Mount Auburn Cemetery',
    'Old Cambridge Historic District',
    'Fort Washington Historic District',
  ],
  roads: ['Massachusetts Avenue', 'Memorial Drive', 'Broadway', 'Cambridge Street', 'Route 2 (Alewife Brook Parkway)', 'Concord Avenue'],
  permits: [PAINT_REVIEW, DISTRICTS],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'cambridge/interior-painting',
  title: 'Interior Painting in Cambridge, MA: Old Walls, Tight Units',
  description:
    'Interior painting for Cambridge MA three-deckers, Victorians and condos: plaster repair, trim, lead-safe prep and clean work in occupied homes.',
  h1: 'Interior Painting for Cambridge Homes and Condos',
  lede:
    'Plaster walls, layered trim and stairwells shared with neighbors: how interior repainting works in a city of three-deckers and old brick.',
  intro: [
    'Most interior painting in Cambridge starts with the building, not the color. A large share of the housing here was framed between the late 1800s and the 1930s: three-deckers in Cambridgeport and East Cambridge, Victorian two-families around Inman Square and Agassiz, brick rowhouses near Harvard Square. Walls in those buildings are usually plaster over wood lath, trim has been painted a dozen times, and ceilings carry decades of hairline cracks from seasonal movement.',
    'A second thing sets Cambridge apart: so many people live in condos and rental units. A painter here is often working in a single floor of a shared building, with a common stair outside the door, a neighbor above, and sometimes a condo association with its own rules. This page covers what that means for rooms, trim, prep and scheduling, so you can ask better questions when you request an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Plaster and Lath Ask of a Painter',
      paragraphs: [
        'Plaster over lath behaves differently from drywall. It cracks along the lines where boards behind it meet, it sounds hollow where the keys that hold it to the lath have broken, and it often has a skim of old oil or distemper paint that does not like fresh latex without the right primer. A smooth, finished-looking wall in an older Cambridge unit is usually the result of repair work you will never see: cracks opened and filled, loose sections re-secured, bare patches primed so they do not flash through the topcoat.',
        'Ceilings deserve the same attention. In top-floor three-decker units the ceiling sits right under the roof, and heat swings in summer and winter move it more than a middle-floor ceiling. Expect cracks to return if they are only painted over. Flexible patching products and fabric or tape over active cracks hold longer, and a painter who explains which cracks are cosmetic and which are moving is giving you useful information.',
        'None of this is cosmetic fussiness. Paint is only as durable as the surface under it, and in a plaster building the prep is most of the job.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Repainting a Cambridge Apartment, Start to Finish',
      intro: 'A realistic order of work for a floor-through unit in an older building, written around the constraints of a shared house.',
      steps: [
        {
          title: 'Walk the unit and the way in',
          desc: 'The estimate visit covers more than the rooms. How do materials get up the stairs? Is there a landing where drop cloths can stay overnight? Is parking on the street a factor? These details shape the schedule as much as square footage does.',
        },
        {
          title: 'Protect floors, radiators and built-ins',
          desc: 'Older units have oak or pine floors, cast-iron radiators and sometimes built-in china cabinets. Each needs its own kind of protection. Radiators are cooled or masked, never painted with the wrong coating.',
        },
        {
          title: 'Repair before anything is coated',
          desc: 'Cracks, nail pops, failed tape joints and water stains get fixed first. Stains from old leaks are sealed with a stain-blocking primer once the source is confirmed dry.',
        },
        {
          title: 'Sand, scrape and prime trim',
          desc: 'Casings, baseboards and picture rails in these buildings often wear many layers. Loose layers are removed, edges feathered and bare wood primed so the new finish does not peel in sheets.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top-down keeps drips off finished surfaces. Doors and windows come last, with enough time between coats for the finish to harden before it is touched.',
        },
        {
          title: 'Walk-through and common-area cleanup',
          desc: 'The last pass includes the shared stair or hallway: wiping marks, removing tape and leaving the entry the way the neighbors would want to find it.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms in Older Cambridge Buildings That Need a Plan',
      items: [
        {
          title: 'The back stair and kitchen entry',
          text: 'Three-decker back stairs collect scuffs from groceries, strollers and bikes. A scrubbable, harder finish on the lower wall and a flatter finish above it keeps the stairwell looking clean longer.',
        },
        {
          title: 'Bathrooms with no window',
          text: 'Interior baths in older conversions often rely on a small fan. Peeling near the ceiling and shower is usually a ventilation problem. A moisture-resistant paint helps, but only after the fan actually moves air.',
        },
        {
          title: 'Bay windows and tall sashes',
          text: 'Victorian bays have many small surfaces: sash, stops, casings, sills and panel work. They take more hours than the floor area suggests, and they are where cheap paint jobs show brush marks first.',
        },
        {
          title: 'Rooms with high ceilings',
          text: 'Ceilings of nine or ten feet are common in older buildings. They need scaffolding or tall ladders in place of a step stool, and a plan for cutting in cleanly where the ceiling meets crown molding.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Lead-Safe Questions for a Pre-1978 Unit',
      intro:
        'Painted surfaces in older Massachusetts housing can contain lead, and disturbing them by sanding or scraping creates dust. Massachusetts has its own lead-safe renovation rules alongside the federal EPA rule. Confirm current requirements with the state before work starts, and ask any contractor these questions.',
      items: [
        'Was the building constructed before 1978, and is there a child under six living in or visiting the unit regularly?',
        'Will the work involve sanding, scraping or removing paint on trim, windows or doors?',
        'How will dust be contained: plastic sheeting, sealed doorways, HEPA vacuums instead of a household vacuum?',
        'Does the contractor follow lead-safe work practices, and can they show you what that means on this job?',
        'What is the plan for cleanup, and how is the work area checked afterward?',
        'If the building has other units, how are neighbors and shared stairs kept clear of dust?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Interior Work Fits the Cambridge Calendar',
      items: [
        {
          title: 'Late summer turnover',
          text: 'Many Cambridge leases turn over around the start of September, so rental units and condo sales compete for the same few weeks. Booking earlier in summer gives room to repair and let paint cure.',
        },
        {
          title: 'Fall and early winter',
          text: 'Heat is running, windows are mostly closed and drying is predictable. It is a good window for full-unit repaints, with fans and cracked windows for ventilation.',
        },
        {
          title: 'Deep winter',
          text: 'Radiator heat dries paint fast and dries plaster out too, so new cracks sometimes appear. A humidifier and steady temperature help.',
        },
        {
          title: 'Spring and early summer',
          text: 'Open windows speed ventilation, though humidity near the river can slow drying on rainy days. Plan extra time between coats.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Condos, Landlords and Shared Hallways',
      paragraphs: [
        'If you own a condo, check your master deed and association rules before scheduling. Some associations govern what color a front door or hall side of a unit can be, when contractors may work and how elevators or stairs must be protected. Trim, windows and exterior-facing sashes can count as common elements even when the interior side is yours.',
        'If you are a landlord repainting between tenants, the useful questions are about scope and sequence: which rooms, how many coats, who repairs the damage, and how quickly the unit can be turned around once surfaces are dry. Consistent color across units makes touch-ups later far easier.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does painting over old plaster cracks in a Cambridge three-decker actually last?',
      a: 'It depends on whether the crack is moving. Stable hairline cracks fill and stay hidden. Cracks along seams or in top-floor ceilings flex with temperature, so they come back unless they are bridged with a flexible patch or tape. A good estimate separates the two.',
    },
    {
      q: 'Do I need to worry about lead paint if my Cambridge apartment was built before 1978?',
      a: 'It is worth taking seriously. Older paint layers may contain lead, and sanding or scraping can create dust. Massachusetts has lead-safe renovation requirements and there is also a federal EPA rule for renovation work in older housing, so confirm current requirements with the state and ask your painter how dust will be contained.',
    },
    {
      q: 'Can only one floor of a multi-family building be painted without disturbing the others?',
      a: 'Yes, in most cases. The work happens inside one unit, and the shared stair is protected and cleaned. What matters is advance notice to neighbors and a plan for where materials are staged.',
    },
    {
      q: 'Why do some of my walls look wavy even after painting?',
      a: 'Hand-troweled plaster is never perfectly flat, and a glossier finish exaggerates the waves. A matte or eggshell finish and careful skim patching minimize them, though they are part of the character of an older building.',
    },
    {
      q: 'Should I paint the radiators when I repaint the room?',
      a: 'Often yes, but only with a coating made for heated metal, applied when the radiator is cold and fully cooled. Ordinary wall paint can yellow or smell when the heat comes on.',
    },
    {
      q: 'Can I choose any wall color in a condo I own?',
      a: 'Inside your unit, usually yes. Hallway sides of entry doors, shared stairs and any surfaces facing common areas may be controlled by the association, so read the governing documents first.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'Kitchens in older units often get refinished in the same round as the walls.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Clapboard, trim and porches in the city’s dense blocks.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what to know before disturbing old paint.',
    },
    {
      label: 'Interior painting in Somerville',
      href: '/somerville/interior-painting',
      note: 'Next door, with a similar mix of two- and three-families.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'cambridge/exterior-painting',
  title: 'Exterior Painting in Cambridge, MA: Siding, Trim, Porches',
  description:
    'Exterior painting for Cambridge MA clapboard, shingle and brick buildings: river humidity, tight lots, porch rot, historic color review and season windows.',
  h1: 'Exterior House Painting in Cambridge, Massachusetts',
  lede:
    'Clapboards a few feet from the neighbor, porches stacked three high and a historic commission to check: how exterior painting works in Cambridge.',
  intro: [
    'Exterior painting in Cambridge is shaped by how close everything is. Many buildings stand only a few feet from the next one, side walls get little sun and almost no airflow, and a three-decker can have porches stacked on the back, each with railings, balusters and deck boards that are exposed to weather on every side. Those conditions are hard on paint long before it ever looks old.',
    'There is also a rules layer many owners find out about late. Cambridge has two historic districts and four neighborhood conservation districts, and paint colors in the Old Cambridge Historic District must be approved by the Historical Commission. This page covers the wood, the weather and the review, so you know what to check before scheduling.',
  ],
  sections: [
    {
      kind: 'permit',
      heading: 'Check Your Address With the Historical Commission First',
      intro:
        'Before picking colors for a house near Harvard Square or elsewhere in the older parts of the city, find out which district, if any, your address falls in. Here is what the city’s own page says.',
      permit: PAINT_REVIEW,
    },
    {
      kind: 'prose',
      heading: 'Why Paint Fails Faster on Cambridge’s Tight Lots',
      paragraphs: [
        'Paint breaks down where moisture stays. On a lot with ten feet between houses, the shaded north or side wall may dry slowly after rain, grow mildew and hold water behind the paint film. Low-lying blocks near the river and Alewife Brook are damper still. These are the walls where peeling and dark staining show up first.',
        'The bottom edge of clapboard, the underside of window sills, the joints at corner boards and the top of porch posts all trap water. They are also the surfaces that get the least attention during a quick repaint. A thorough job treats them first: scraping, sanding, priming bare wood, and caulking joints that need to move without letting water in.',
        'Winter adds freeze-thaw. Water in small gaps freezes, widens the gap and lets in more water in the next thaw. Road salt on sidewalks splashes onto the lowest courses of siding and onto masonry steps. By spring, the first few feet of a wall can look much worse than the rest.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Siding Types You Meet in Cambridge, and What Each Needs',
      items: [
        {
          title: 'Wood clapboard on Victorians',
          text: 'Real wood siding takes paint well when it is sound. It needs scraping of loose paint, spot priming and a flexible caulk at joints. Replacing a few rotted boards is normally better than coating over them.',
        },
        {
          title: 'Wood shingle on older and Arts and Crafts houses',
          text: 'Shingles have deep texture that holds dirt and spray paint unevenly. They are often stained or painted with a coating that is brushed or back-rolled so it works into the grooves.',
        },
        {
          title: 'Vinyl or aluminum over old wood',
          text: 'Many Cambridge three-deckers were sided decades ago. Aluminum can be cleaned and painted with the right primer. Vinyl is more limited, and dark colors can cause warping because of heat.',
        },
        {
          title: 'Brick and masonry',
          text: 'Brick usually should not be painted unless it already is. Peeling on painted brick often points to moisture inside the wall, so joints and flashing are checked before anything is coated.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Staging a Paint Job Between Two Houses',
      intro: 'Close neighbors change the logistics. This is the sequence that keeps the work safe and keeps things civil.',
      steps: [
        {
          title: 'Tell the neighbors the dates',
          desc: 'Ladders, scaffolding and spray overspray can reach the next lot. A short heads-up before work begins avoids most disagreements.',
        },
        {
          title: 'Plan the setup point for ladders and lifts',
          desc: 'With narrow side yards, scaffolding may need to sit on the sidewalk or street. Ask your painter whether any permission is needed from the city for that and who handles it.',
        },
        {
          title: 'Wash and let dry',
          desc: 'Low-pressure washing removes dirt and mildew. The wall needs time to dry before primer, which can be slow on shaded sides.',
        },
        {
          title: 'Prep by hand where it counts',
          desc: 'Scraping, sanding and wood repair are done on the trim, windowsills and porch parts that take the most weather.',
        },
        {
          title: 'Prime bare wood, caulk, then coat',
          desc: 'Bare spots get primer the same day they are exposed. Two finish coats are normal over bare or patched areas.',
        },
        {
          title: 'Protect plantings and parked cars',
          desc: 'Gardens in small front yards and cars on the street both need covers, and the work area is cleaned of paint chips before leaving.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Season Windows for Painting a Cambridge Exterior',
      items: [
        {
          title: 'Late spring on the exterior',
          text: 'Walls are dry after winter and temperatures are mild. This is a busy window, so it helps to schedule early.',
        },
        {
          title: 'Summer on the exterior',
          text: 'Long days help, but humid river air and direct afternoon sun on west walls call for working one elevation at a time.',
        },
        {
          title: 'Early fall on the exterior',
          text: 'Cooler, drier air and stable temperatures are often the best conditions for paint to cure on south and west walls.',
        },
        {
          title: 'Late fall and winter on the exterior',
          text: 'Most exterior coatings need a minimum surface and air temperature to cure, so winter is mainly for planning, estimates and ordering colors.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Estimate in Cambridge',
      items: [
        'Is the house in one of the historic or conservation districts, and has the color been checked with the Commission?',
        'Which boards, sills and porch parts are rotted, and who is replacing them?',
        'What primer is planned for bare wood, aluminum or old glossy paint?',
        'How are the shaded and damp elevations being dried and prepped?',
        'Where will scaffolding or lifts sit, and does that affect the sidewalk or street?',
        'How many coats are included on trim, doors and porch floors?',
        'What happens to the lead-containing paint chips if the house is older than 1978?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Exterior Surfaces: Repaint, Repair or Replace',
      columns: ['Condition', 'Repaint', 'Repair first', 'Replace'],
      rows: [
        ['Light chalking or fading', 'Clean and paint', 'Not needed', 'Not needed'],
        ['Peeling on shaded side', 'Only after drying', 'Find moisture source', 'If wood is soft'],
        ['Soft wood at porch posts', 'Not enough', 'Epoxy fill for small spots', 'Common for balusters and rails'],
        ['Cracked caulk at corners', 'No', 'Re-caulk with flexible product', 'Rare'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need Historical Commission approval to repaint my Cambridge house?',
      a: 'It depends on the address. The city says paint colors must be approved for properties in the Old Cambridge Historic District and some properties under preservation easements. The conservation districts work differently, so confirm your address with the Commission before choosing colors.',
    },
    {
      q: 'Why does the side of my house facing the neighbor peel first?',
      a: 'It gets the least sun and airflow, so water stays in the wood longer. Fixing the moisture, whether a gutter, a joint or a drainage issue, matters as much as repainting.',
    },
    {
      q: 'Can aluminum siding on my three-decker be painted?',
      a: 'Usually yes, once it is cleaned and primed with a product made for metal. Chalky or oxidized aluminum needs extra care. Vinyl is more restricted, particularly with darker colors.',
    },
    {
      q: 'What is the best time of year to paint a house exterior around Cambridge?',
      a: 'Late spring and early fall are the most reliable because temperatures are steady and walls are dry. Summer works if work follows the sun around the building.',
    },
    {
      q: 'Are the stacked back porches on three-deckers worth painting or should I replace them?',
      a: 'It depends on how much wood is soft. Sound porches can be scraped, primed and painted. Rotted posts, rails and deck boards should be replaced because paint will not stop rot.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Cambridge',
      href: '/cambridge/interior-painting',
      note: 'The inside of the same older buildings, with plaster and trim.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paints compare through freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Somerville',
      href: '/somerville/exterior-painting',
      note: 'The neighboring city with similar tight lots.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your house and any district questions.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'cambridge/cabinet-refinishing',
  title: 'Cabinet Refinishing in Cambridge, MA Kitchens',
  description:
    'Cabinet refinishing for Cambridge MA kitchens in three-deckers and condos: galley layouts, old built-ins, finish choices and refinish vs replace.',
  h1: 'Kitchen Cabinet Refinishing in Cambridge',
  lede:
    'Small galley kitchens, original built-ins and condo remodels: when refinishing the cabinets you have beats tearing them out.',
  intro: [
    'Kitchens in Cambridge are rarely large. A typical three-decker unit has a galley or an L-shaped room tucked between the back stair and the dining room, and a condo conversion may fit a full kitchen into what used to be a pantry. In rooms that size, the cabinet boxes are usually fine and the finish is what has gone: yellowed varnish, chipped corners near the stove, worn edges on the doors people open most.',
    'That makes refinishing a sensible option for a lot of Cambridge owners, especially when moving the layout would mean opening walls in a building with plaster, shared plumbing stacks and a neighbor downstairs. Below is how to decide, what the process involves, and the questions to ask before anyone sands a door.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Cambridge Kitchen Decision Table',
      intro: 'The right answer depends on the boxes, the layout and the building.',
      columns: ['Situation', 'Refinish', 'Reface', 'Replace'],
      rows: [
        ['Boxes are solid wood or good plywood, layout works', 'Good fit', 'Possible', 'Usually unnecessary'],
        ['Layout is awkward but walls and plumbing are fixed', 'Keeps the layout and updates the look', 'Same limits', 'May solve it but means opening walls'],
        ['Boxes are swollen, sagging or water-damaged', 'Not enough on its own', 'Not enough', 'Strong case'],
        ['Condo with strict work rules and shared stack', 'Low disruption', 'Moderate', 'Highest disruption'],
        ['Doors are damaged, boxes sound', 'Replace doors and finish boxes', 'Often fits', 'Not required'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Cambridge Kitchens Are Actually Made Of',
      paragraphs: [
        'In the older three-deckers and Victorians, you may find painted wood cabinets built on site, with beaded face frames and flat-panel or raised-panel doors. They often carry many coats of oil-based paint, and some are older than the neighborhood’s most recent renovation waves. These cabinets are usually worth saving because the wood and joinery are better than most stock cabinets sold today.',
        'In mid-century and later renovations, you are more likely to see plywood or particleboard boxes with laminate or thin veneer doors. Refinishing is more limited on those: thermofoil and laminate need specific bonding primers, and swollen particleboard cannot be repaired by paint.',
        'In condo conversions, cabinets are often stock or semi-custom with a factory finish. They can usually be refinished when the factory coating is sound, and the gains are in color and sheen rather than structure.',
        'Knowing which of these you have is the first step. A reputable estimate tells you what the boxes are made of and what that means for the finish.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Kitchen Refinish Moves Through a Small Unit',
      steps: [
        {
          title: 'Label and remove doors and drawer fronts',
          desc: 'Each door is numbered and mapped to its opening so it returns to the same spot. Hinges and pulls are bagged and labeled.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Cooking grease builds up on door edges and above the stove, and paint does not stick to it. Cleaning is a real step, not a wipe.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dents, chipped corners, old hardware holes and cracked joints are filled. Sanding opens the surface for a bonding primer.',
        },
        {
          title: 'Prime with the right product',
          desc: 'Old oil paint, laminate, thermofoil and stained wood each call for a different primer. Picking the wrong one is why some refinish jobs peel.',
        },
        {
          title: 'Spray or brush the finish in controlled conditions',
          desc: 'Doors are often finished off the boxes in a clean area so dust and drying conditions are controlled, with boxes coated in place and masked.',
        },
        {
          title: 'Cure before rehanging',
          desc: 'Hard-wearing cabinet coatings need time to harden. Rehanging too early leaves fingerprints and stuck doors.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Layout Problems in Cambridge Kitchens That Paint Cannot Fix, and Some It Can',
      items: [
        {
          title: 'Sagging shelves and loose boxes',
          text: 'These are carpentry problems. Shelves can be reinforced and boxes re-screwed to the wall before finishing, which is part of preparing a refinish.',
        },
        {
          title: 'Doors that no longer close',
          text: 'Humidity near the river and radiator heat in winter move wood. Re-hanging with new hinges often corrects what paint alone cannot.',
        },
        {
          title: 'Dated colors',
          text: 'Dark stain and brown laminate respond very well to a lighter painted finish, which also helps a small galley feel brighter.',
        },
        {
          title: 'Hardware that no longer fits the style',
          text: 'New pulls can change a kitchen as much as the finish. Different hole spacing needs to be planned before the doors are filled and primed.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before a Cabinet Refinishing Estimate',
      items: [
        'What are the boxes and doors made of, and does that change the finish system?',
        'Are doors sprayed off site or in the unit, and how is dust handled in a shared building?',
        'How long will the kitchen be unusable, and is there a plan for a temporary setup?',
        'What primer is used for my cabinet material?',
        'Are hinges and pulls replaced, and who orders them?',
        'Is there lead paint risk on cabinets in a pre-1978 unit before sanding?',
        'How long should the finish cure before heavy use?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Refinish Around Cambridge Weather and Moves',
      items: [
        {
          title: 'Humid summers',
          text: 'High humidity slows curing of some finishes. Ventilation and air movement matter, and a dry day is better than a muggy one.',
        },
        {
          title: 'Heating season',
          text: 'Dry radiator heat helps finishes cure but can make wood shrink slightly, so doors may need a small adjustment afterward.',
        },
        {
          title: 'Before a sale or move-in',
          text: 'Refinishing before listing a condo or before moving into a new unit is easier when the space is empty.',
        },
        {
          title: 'Holiday weeks',
          text: 'If you cook for guests, avoid scheduling a refinish right before. Fresh finishes need gentle use for a while.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in an old Cambridge three-decker be refinished instead of replaced?',
      a: 'Often yes. Older site-built wood cabinets are usually solid, and the finish is what has failed. Replacement only makes sense when boxes are damaged by water or the layout truly does not work.',
    },
    {
      q: 'Will refinishing hide the grease buildup around my stove?',
      a: 'No. Grease must be fully removed before any coating, otherwise the new finish peels. Degreasing is one of the main steps.',
    },
    {
      q: 'Is it possible to change the color of dark stained cabinets to white?',
      a: 'Yes, with a proper primer and a durable cabinet coating. Open-grained woods like oak show grain through paint unless it is filled first, so ask about grain filling.',
    },
    {
      q: 'How do I handle dust in a condo building when cabinets are sanded?',
      a: 'Ask for dust control such as sanding with vacuum attachments, plastic barriers and clean-up of shared areas. Check condo rules about work hours and common-area protection.',
    },
    {
      q: 'What if my kitchen is in a pre-1978 building and the cabinets have old paint?',
      a: 'Old paint may contain lead, and sanding creates dust. Massachusetts has lead-safe renovation requirements, so confirm them with the state and ask your contractor how the work will be done.',
    },
    {
      q: 'Can my existing hinges be reused?',
      a: 'Sometimes, but old hinges often wear out. New soft-close hinges are a small cost relative to refinishing, and they fix doors that no longer hang square.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the trade-offs.',
    },
    {
      label: 'Interior painting in Cambridge',
      href: '/cambridge/interior-painting',
      note: 'Walls and trim around the kitchen.',
    },
    {
      label: 'Cabinet refinishing in Somerville',
      href: '/somerville/cabinet-refinishing',
      note: 'Neighboring city with similar galley kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your kitchen in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'cambridge/commercial-painting',
  title: 'Commercial Painting in Cambridge, MA: Shops to Labs',
  description:
    'Commercial painting for Cambridge MA storefronts, restaurants, offices and lab buildings: after-hours scheduling and work in occupied spaces.',
  h1: 'Commercial Painting for Cambridge Businesses',
  lede:
    'Storefronts on Massachusetts Avenue, restaurants in Central Square and offices around Kendall: painting that works around a business that stays open.',
  intro: [
    'Business space in Cambridge ranges from a ground-floor shop in an old brick block to a modern office or lab near Kendall Square. Harvard Square, Central Square, Inman Square and Porter Square each have their own mix of retail, restaurants and services, many in older buildings whose walls and ceilings were not designed with modern uses in mind. What these spaces share is that downtime costs money.',
    'Good commercial painting is mostly scheduling and protection. Surfaces matter, but so do access hours, shared corridors, landlord rules and the people who still have to work or eat there the next morning. This page covers how that planning goes.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting a Space That Cannot Close for Long',
      intro: 'A typical plan for a Cambridge storefront or office that stays in operation.',
      steps: [
        {
          title: 'Walk the space during operating hours',
          desc: 'Seeing how customers and staff move through it shows where work can start and what must stay accessible.',
        },
        {
          title: 'Choose a work window',
          desc: 'Evenings, overnight and weekends keep disruption low. Some jobs run in zones so one part stays open while another is painted.',
        },
        {
          title: 'Protect fixtures, stock and equipment',
          desc: 'Shelving, point-of-sale equipment, kitchen gear and merchandise are covered or moved before surfaces are touched.',
        },
        {
          title: 'Prep walls, ceilings and trim',
          desc: 'High-traffic walls get patched and scuff-sanded. Ceilings and exposed ductwork follow their own prep.',
        },
        {
          title: 'Coat in sequence and ventilate',
          desc: 'Low-odor products and airflow let people return the next morning without a paint smell, wherever the schedule allows it.',
        },
        {
          title: 'Final walk and cleanup before opening',
          desc: 'Touch-ups are done before staff or customers return, and the entry is left clean and ready.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Cambridge Business Districts and What Each Asks of a Painter',
      items: [
        {
          title: 'Harvard Square retail and cafes',
          text: 'Older brick buildings with older plaster, tight back-of-house areas and customers on foot all day. Harvard Square also has a conservation district, so exterior signage and storefront color changes should be checked with the city.',
        },
        {
          title: 'Central Square restaurants and bars',
          text: 'Kitchen grease, steam and heavy cleaning wear walls fast. Washable, moisture-resistant coatings and fast turnaround matter more than the exact color.',
        },
        {
          title: 'Kendall Square offices and labs',
          text: 'Large open floors, controlled access and strict cleanliness. Coatings and schedules are often set with building management, and low-odor products are the norm.',
        },
        {
          title: 'Inman and Porter Square shops and studios',
          text: 'Smaller spaces in mixed-use buildings, often with apartments above. Noise, odor and hours need to respect residents upstairs.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings by Commercial Surface',
      columns: ['Surface', 'Common choice', 'Why', 'Consideration'],
      rows: [
        ['Restaurant kitchen walls', 'Washable, moisture-resistant semi-gloss', 'Stands up to steam and degreasing', 'Needs complete degreasing before painting'],
        ['Retail sales floor walls', 'Scuff-resistant eggshell or satin', 'Hides cart and bag marks', 'Accent colors need consistent batches'],
        ['Office corridors', 'Durable satin', 'Withstands cleaning and furniture', 'Work often happens overnight'],
        ['Exposed ceilings and ductwork', 'Sprayed flat or low-sheen coating', 'Even coverage over uneven surfaces', 'Needs masking of everything below'],
        ['Metal doors and frames', 'Direct-to-metal or primed enamel', 'Resists chipping with heavy use', 'Surface rust must be treated first'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Working Around the Academic Calendar and Busy Seasons',
      paragraphs: [
        'Cambridge has a seasonal rhythm driven by the universities. Move-in and commencement weeks fill streets and restaurants, and summer is quieter for many businesses near campus. Retailers and cafes near Harvard Square often find summer or the weeks between terms the easiest time to close for a day or two.',
        'Offices and lab tenants follow their own calendars, often tied to lease terms, funding cycles and building maintenance windows. Aligning a repaint with a lease renewal or a move-in date saves a second round of disruption.',
        'The practical advice is to name your quiet weeks early. A painter who knows them can propose a sequence, rather than guessing at a slow period and running into your busiest day.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With Your Landlord Before Painting a Cambridge Commercial Space',
      items: [
        'Does the lease require approval for wall colors or storefront changes?',
        'Are there building rules for contractors, such as access hours, elevator use and loading?',
        'Is the space in a historic or conservation district where visible exterior changes need review?',
        'Does the landlord need a certificate showing the contractor’s coverage, and what do they require?',
        'Who is responsible for restoring walls to a base color when the lease ends?',
        'Do neighbors or residential tenants upstairs need notice?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Planning for Cambridge Business Interiors and Storefronts',
      items: [
        {
          title: 'Summer between terms',
          text: 'Foot traffic near campus drops, making it the easiest time to close a restaurant or shop for a short stretch.',
        },
        {
          title: 'Early fall for storefronts and offices',
          text: 'Freshen entries and storefronts before the busy fall season and before the weather turns.',
        },
        {
          title: 'Winter for storefronts and offices',
          text: 'Interior work continues, though salt tracked in from sidewalks makes entry walls and floors a priority to protect.',
        },
        {
          title: 'Spring for storefronts and offices',
          text: 'Exterior storefronts and signage can be painted when temperatures are steady, in coordination with the landlord.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Cambridge restaurant be painted without losing a full week of business?',
      a: 'Often it can be done in a few overnight shifts or zones. The key is planning so the kitchen and dining area are never both unusable, and so paint has time to cure before service.',
    },
    {
      q: 'Does my Harvard Square storefront need approval to change its exterior colors?',
      a: 'Harvard Square is one of the city’s neighborhood conservation districts, which can review alterations visible from a public way. Whether paint color is covered is something to confirm with the Cambridge Historical Commission.',
    },
    {
      q: 'What kind of paint is best for an office in a lab building?',
      a: 'Low-odor, low-VOC coatings are typical for occupied offices, and building management often sets the requirements. Ask what the property manager specifies before choosing a product.',
    },
    {
      q: 'Who protects neighbors in the apartments above my shop during a paint job?',
      a: 'Planning handles it: ventilation, low-odor products, working hours that respect residents and clear notice. Your landlord may also have rules for contractors.',
    },
    {
      q: 'How do I schedule a commercial repaint around a lease renewal?',
      a: 'Check what the lease says about condition at turnover and color. Painting before renewal or move-out can avoid disputes, so list those dates when requesting an estimate.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and surface choices.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Storefront facades and the review that may apply.',
    },
    {
      label: 'Commercial painting in Somerville',
      href: '/somerville/commercial-painting',
      note: 'Davis Square and Union Square businesses next door.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share your hours and timeline in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'cambridge',
  title: 'Painting Contractor in Cambridge, MA',
  description:
    'House and business painting in Cambridge MA: interior, exterior, cabinet refinishing and commercial work, with notes on historic districts.',
  h1: 'Painting in Cambridge, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting for a city of three-deckers, brick blocks, condos and lab buildings.',
  intro: [
    'Cambridge is one of the densest and oldest places in Massachusetts to paint. The city runs from the Charles River at Memorial Drive up through Cambridgeport, Central Square, Inman Square and Porter Square to North Cambridge and Alewife Brook, and the buildings along the way change with every neighborhood.',
    'Mass Painters Pro serves Cambridge with four services: interior painting, exterior painting, cabinet refinishing and commercial painting. This page is an overview of how painting in the city differs from the suburbs, with links to the service pages that cover each in detail.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A City Built Close Together',
      paragraphs: [
        'Much of Cambridge was built densely, with wood-frame three-deckers and two-families sitting a few feet apart, brick rowhouses along older streets and larger institutional and lab buildings around Kendall Square. A large share of housing is condominium or rental rather than single-family ownership.',
        'That mix changes how painting works. Neighbors are close, so staging and notice matter. Shared stairs and common elements mean condo rules matter. Older plaster walls and layered trim mean prep matters more than the color on the can.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Seen Through Cambridge',
      items: [
        {
          title: 'Interior painting for plaster, trim and shared stairs',
          text: 'Older units need crack repair, careful trim prep and lead-safe thinking in pre-1978 buildings. See the interior page for rooms and finishes.',
        },
        {
          title: 'Exterior painting on tight lots',
          text: 'Shaded side walls, stacked porches and a historic commission shape how exterior jobs are planned. See the exterior page for siding types and seasons.',
        },
        {
          title: 'Cabinet refinishing for small kitchens',
          text: 'Galley kitchens and original built-ins are often worth saving. See the cabinet page for the refinish, reface or replace decision.',
        },
        {
          title: 'Commercial painting for open businesses',
          text: 'Storefronts, restaurants and offices need scheduling around operating hours. See the commercial page for how the districts differ.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Historic and Conservation Districts in the City',
      intro: 'Where you live inside Cambridge can decide whether exterior changes are reviewed. The city’s district page lists the following.',
      permit: DISTRICTS,
    },
    {
      kind: 'steps',
      heading: 'Requesting an Estimate for a Cambridge Property',
      steps: [
        {
          title: 'Note the building type and era',
          desc: 'Three-decker, brick rowhouse, condo or commercial space, and roughly when it was built. This tells a painter what to expect under the surface.',
        },
        {
          title: 'Mention your district if you know it',
          desc: 'If the house is near Harvard Square or in an older neighborhood, say so, so color review can be part of the plan.',
        },
        {
          title: 'Describe access',
          desc: 'Stairs, parking, elevator use and neighbor proximity all affect how the job is staged.',
        },
        {
          title: 'Send photos with the form',
          desc: 'Peeling areas, cracks and rooms to paint help a painter explain what is needed.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year in Cambridge',
      items: [
        {
          title: 'Spring in the city',
          text: 'Exterior season opens once walls dry. Walk the house for winter damage near the ground and at porch rails.',
        },
        {
          title: 'Summer in the city',
          text: 'Good for exteriors on dry days and for interiors in vacated rentals and student housing between terms.',
        },
        {
          title: 'Fall in the city',
          text: 'Steady weather for exterior finishing and a good time to plan interiors before the heating season.',
        },
        {
          title: 'Winter in the city',
          text: 'Interior projects, cabinet refinishing and planning for spring exterior work.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Cambridge-Specific Points to Raise With Any Painter',
      items: [
        'Is the building older than 1978, and how will paint dust be controlled?',
        'Does the address fall inside a historic or conservation district?',
        'If it is a condo, what do the association rules say about work hours, colors and common areas?',
        'How will scaffolding or ladders be set up between close buildings?',
        'Who repairs rotted wood on porches and sills before painting?',
        'What is the plan for protecting floors, radiators and built-ins?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is different about hiring a painter in Cambridge versus the suburbs?',
      a: 'Density, building age and shared ownership. Neighbors are close, many buildings predate 1978, and condo rules and historic districts can apply, so the planning is as important as the painting.',
    },
    {
      q: 'Which painting services are available in Cambridge?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local detail.',
    },
    {
      q: 'How do I know if my Cambridge home is in a historic district?',
      a: 'The Cambridge Historical Commission publishes district information on the city website. Contact the Commission to confirm your address, since the districts have different rules.',
    },
    {
      q: 'Can I request an estimate without sharing my address publicly?',
      a: 'Yes. The online form is the way to request an estimate, and you can add the details of the property there.',
    },
    {
      q: 'Is it better to paint inside or outside first in an older Cambridge building?',
      a: 'Exterior work depends on weather and season, so it usually goes first when the weather allows. Interior work fits the winter months and the gaps between tenants.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Cambridge',
      href: '/cambridge/interior-painting',
      note: 'Plaster, trim and stairs.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Siding, porches and districts.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'Small kitchens.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'Storefronts and offices.',
    },
    {
      label: 'Painting in Somerville',
      href: '/somerville',
      note: 'The neighboring city.',
    },
  ],
};

export const cambridgePages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const cambridgeHub: LocalPage = hub;
