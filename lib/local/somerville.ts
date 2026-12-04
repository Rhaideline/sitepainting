import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SOMERVILLE, MA.
 *
 * Sources opened for this file:
 *  - City of Somerville, Historic Preservation page and demolition review page
 *    (somervillema.gov/historicpreservation, somervillema.gov/dro)
 *  - EPA Renovation, Repair and Painting program page (epa.gov/lead/renovation-repair-and-painting-program)
 *  - ZIP and neighborhood listings (zip-codes.com, statisticalatlas.com); housing age shares
 *    (Point2Homes, NeighborhoodScout: about 59% built before 1940, median year about 1938)
 *  - Harvard JCHS note on triple-deckers (built mostly 1880 to 1930)
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA states that any renovation, repair or painting project in a pre-1978 home or building that has lead-based paint can easily create dangerous lead dust.',
    'The RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, with workers trained in lead-safe work practices.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent all or part of the property, run a childcare business in it, or flip it for profit.',
    'A landlord or property manager has to follow the rule when work disturbs paint in a rental, which matters in a city where so many triple-deckers are rented by the unit.',
    'EPA recommends that homeowners hire a lead-safe certified contractor for this kind of work.',
  ],
};

const HISTORIC: PermitFact = {
  authority: 'City of Somerville Historic Preservation Commission',
  sourceUrl: 'https://www.somervillema.gov/historicpreservation',
  sourceLabel: 'somervillema.gov: Historic Preservation',
  rules: [
    'The city’s Historic Preservation page names local historic districts that include the Morrison Avenue district (added in 2014) and the Westwood Road district, which was later expanded into the Westwood-Benton Road district.',
    'The city also publishes a list of local historic districts by address, so the first step for a house on one of those streets is to check that list for your address.',
    'The city’s demolition review page describes the ordinance as covering structures 50 years of age or older that are not inside a local historic district, and a proposal on that page would define demolition to include partial demolition of 25 percent or more of a property.',
    'Neither page says that repainting an existing exterior needs review, so confirm with the Commission staff before changing the look of a house on a historic street.',
  ],
};

export const somervilleProfile: CityProfile = {
  slug: 'somerville',
  county: 'Middlesex County',
  zips: ['02143', '02144', '02145'],
  areas: [
    'Union Square',
    'Davis Square',
    'Ball Square',
    'Magoun Square',
    'Teele Square',
    'Winter Hill',
    'Spring Hill',
    'Prospect Hill',
    'East Somerville',
    'Wellington-Harrington',
    'Assembly Square',
  ],
  housing:
    'Roughly 59 to 60 percent of Somerville homes were built before 1940, and the median build year is about 1938. The signature building is the triple-decker, a three-floor, three-unit house built mostly between 1880 and 1930, alongside two-family houses, Victorian single-families on the hills, brick rowhouses and a growing number of condominium conversions and new mid-rise buildings near Assembly Square and the transit stations.',
  ground:
    'Somerville is one of the most densely built cities in New England and is shaped by hills, including Prospect Hill, Spring Hill and Winter Hill, with flatter ground toward East Somerville and the Mystic River side. Most lots are small, buildings often stand a few feet from a neighbor, and street trees, brick and pavement hold heat in summer and slow drying after rain.',
  landmarks: [
    'Prospect Hill Park',
    'Davis Square MBTA Red Line station',
    'Union Square and the Green Line Extension stations',
    'Somerville Community Path',
    'Assembly Square',
  ],
  roads: ['Broadway', 'Somerville Avenue', 'Highland Avenue', 'Washington Street', 'Route 28 (McGrath Highway)'],
  permits: [RRP, HISTORIC],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'somerville/interior-painting',
  title: 'Interior Painting in Somerville, MA: Triple-Decker Units',
  description:
    'Interior painting for Somerville triple-deckers, condos and rowhouses: plaster repair, layered trim, lead-safe prep and tidy work in occupied homes.',
  h1: 'Interior Painting for Somerville Apartments and Houses',
  lede:
    'One floor of a triple-decker, a Victorian on Prospect Hill or a converted condo: how repainting works inside Somerville’s older buildings.',
  intro: [
    'Inside most Somerville homes the walls are older than anyone living there. About 59 to 60 percent of the housing here went up before 1940, and the triple-decker, usually built between 1880 and 1930, sets the pattern: one family per floor, a shared stair, tall ceilings and a back porch that doubles as a pantry. Painting a room in that kind of building is rarely just painting. It means reading what is under the surface first.',
    'The city is also unusually dense and rented. Many units turn over every year or two, many owners live on the first floor and rent out the upper two, and many condo buyers inherit trim that has had a dozen coats. This page walks through what interior work involves in those buildings, what to ask before anyone opens a paint can, and where lead rules come into it.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Is Behind the Paint in a Pre-1940 Somerville Unit',
      paragraphs: [
        'Plaster over wood lath was the standard wall in Somerville’s early housing. Over a century it cracks along door heads, lets go near bay windows and crumbles where a roof or porch once leaked. Paint hides this for a while, then a hairline crack opens again within a season. A good repaint treats the crack: it gets opened slightly, filled, taped or mesh-bridged where needed, skim-coated and primed, so it does not telegraph through.',
        'Trim is the other layer. Baseboards, window casings and picture rails in a house of this age often carry many coats of oil and latex. Edges soften, corners fill in, and doors stop closing smoothly. Sometimes the right call is careful scraping and feathering of loose areas; sometimes a heavy build-up deserves stripping back so the profile reads sharp again.',
        'Then there are the oddities of triple-decker floor plans: a long railroad-style hallway, a dining room with a bay, a kitchen added later in a different wall material, a bathroom with painted tile or a ceiling that has been patched a few times. Each needs its own prep and often its own paint type.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When the House Predates 1978',
      intro:
        'Nearly every Somerville building older than the mid-1970s may hold lead paint somewhere on trim, doors or windows. These are the federal rules worth knowing before sanding anything, taken from EPA’s own page.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Sequence for an Occupied Floor',
      intro: 'Most Somerville work happens while someone lives there. This order keeps the home usable.',
      steps: [
        {
          title: 'Walk-through with the stair and the neighbors in mind',
          desc: 'A shared hall and stair means protecting a common space too. We agree on where drop cloths go, which hours are noisy and how the building’s other tenants get through.',
        },
        {
          title: 'Test and map the problem areas',
          desc: 'Before sanding on a pre-1978 unit, ask whether suspect paint has been tested. Mapping cracks, peeling and water stains also shows which spots need repair before color.',
        },
        {
          title: 'Move, cover and contain',
          desc: 'Furniture to the room center, floors covered, doors and vents sealed off. In a small apartment, rooms get done one or two at a time so the kitchen and one bedroom stay in use.',
        },
        {
          title: 'Repair, prime, then caulk',
          desc: 'Patching and skim work first, spot priming on repairs and stains, and a flexible caulk at trim joints so old seams do not reopen on a heating-season shrink.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Top down, so drips never land on finished work. Trim and doors last, with enough dry time that nothing sticks to its frame.',
        },
        {
          title: 'Walk it again in daylight',
          desc: 'Raking light from a bay window shows flashing, lap marks and missed spots that lamps hide. Touch-ups happen before the room is put back.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms That Need Extra Thought in Somerville',
      intro: 'Some spaces here behave differently from a standard suburban bedroom.',
      items: [
        {
          title: 'Bay windows and turret corners',
          text: 'Many Victorian-era houses on Spring Hill and Prospect Hill have curved or angled walls with plaster that cracks along the seams. They need patience and brush work rather than a fast roller pass.',
        },
        {
          title: 'Back stairs and enclosed porches',
          text: 'Painted bead-board and steps take the hardest wear in a triple-decker. Durable enamel and good adhesion matter more here than a pretty color.',
        },
        {
          title: 'Kitchens with a past',
          text: 'Steam, grease and a century of previous coats build up on walls and ceilings. Degreasing before priming decides whether the new coat holds.',
        },
        {
          title: 'High ceilings, short budgets',
          text: 'Ten-foot ceilings in older units mean scaffolding or tall ladders, which changes the effort for a repaint far more than the floor area suggests.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint Choices for Different Somerville Surfaces',
      intro: 'A general guide to what tends to hold up on the surfaces in older homes.',
      columns: ['Surface', 'Finish to consider', 'Why', 'Watch for'],
      rows: [
        ['Living-room and bedroom walls', 'Matte or eggshell', 'Hides plaster waves that a glossy finish would show.', 'Scuffing near hallways in rentals.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and handles steam.', 'Peeling where old oil paint was never primed.'],
        ['Baseboards and casings', 'Semi-gloss enamel', 'Stands up to vacuums, feet and cleaning.', 'Heavy build-up that hides the original profile.'],
        ['Doors and stair railings', 'Hard enamel', 'Hands and shoes touch these every day.', 'Sticking in humid weeks if cured too little.'],
        ['Ceilings', 'Flat ceiling paint', 'Hides patches and roller lines under raking light.', 'Water rings that bleed through without a stain-blocking primer.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire for a Somerville Repaint',
      intro: 'Questions that matter more in a dense, older, often rented building.',
      items: [
        'Was the house built before 1978, and who will confirm lead-safe practices for sanding and scraping?',
        'How will the shared stair and entry be protected during the work?',
        'Will cracks be repaired or only covered, and with what method?',
        'Can the work be staged so one bathroom and the kitchen stay usable?',
        'What is the plan for parking and loading on a narrow street?',
        'If you are a landlord, how will a turnover repaint be scheduled between tenants?',
        'How will paint, brushes and cleanup be kept out of shared hallways and basement sinks?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Inside Work Fits the Year Here',
      items: [
        { title: 'Turnover weeks in July and August', text: 'Many leases roll over around September, so July and August fill with turnover repaints. Open windows speed drying, but humid days can stall it.' },
        { title: 'Radiator months', text: 'Radiators and forced air dry paint fast and also open old plaster cracks. Patches done in winter are best checked again in spring.' },
        { title: 'April and May stains', text: 'A good time to fix water stains left by a winter leak once you know the roof or porch above is sealed.' },
        { title: 'September before the holidays', text: 'Windows still open on mild days, and a repaint before holidays gives the shared stair time to cure before guests arrive.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need a lead-safe contractor to repaint my Somerville apartment?',
      a: 'If the building was built before 1978 and the work disturbs painted surfaces, EPA’s RRP rule requires certified, trained workers for paid jobs in homes and childcare spaces. The rule generally does not cover an owner working on their own home, but it does apply if you rent out any part of it. Most Somerville buildings are old enough for this to matter.',
    },
    {
      q: 'My plaster keeps cracking in the same spot after repainting. Why?',
      a: 'Old plaster moves with temperature and humidity, and a crack that was only painted over will reopen. Lasting repairs open the crack slightly, fill it, bridge it with tape or mesh and skim over it before priming. Even then, ceilings under a roof leak or near a bay window may keep moving a little.',
    },
    {
      q: 'Can only one floor of a triple-decker be painted without affecting the others?',
      a: 'Yes. A single unit can be painted on its own, though the stairs and shared hall need protection and a plan for the neighbors’ access. Color on a shared entry is worth agreeing on with the other owners so it does not clash with their floors.',
    },
    {
      q: 'Is it better to repaint rental units between tenants or every few years?',
      a: 'Many Somerville landlords repaint at turnover because walls and trim are empty and easy to reach. A durable, washable finish helps between turnovers, and any building with pre-1978 paint should treat each repaint as a lead-safe job, since landlords are covered by the RRP rule.',
    },
    {
      q: 'How do I paint over thick old trim without losing the details?',
      a: 'When layers have filled corners and softened the profile, loose areas get scraped and feathered, and heavily built-up trim may be stripped back. Skipping that step means another coat on top of the rounding. It is a judgment call that is better made after seeing the trim in raking light.',
    },
  ],
  links: [
    { label: 'Exterior painting for Somerville triple-deckers', href: '/somerville/exterior-painting', note: 'Siding, porches and the street side of the same buildings.' },
    { label: 'Cabinet refinishing in Somerville', href: '/somerville/cabinet-refinishing', note: 'Older kitchens often get cabinets done along with walls.' },
    { label: 'Interior painting in Cambridge', href: '/cambridge/interior-painting', note: 'Next door, with a similar mix of three-deckers and Victorians.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What owners and tenants should know about older paint.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'somerville/exterior-painting',
  title: 'Exterior Painting in Somerville, MA: Porches & Clapboard',
  description:
    'Exterior painting in Somerville MA: triple-decker clapboard, porches, trim and tight lots. Scraping, priming, lead-safe work and when to paint.',
  h1: 'Exterior House Painting in Somerville',
  lede:
    'Triple-decker clapboard, stacked porches and houses a few feet apart: what it takes to repaint a Somerville exterior properly.',
  intro: [
    'A Somerville house is painted in tight quarters. Lots are small, the next building is often an arm’s length away, and a triple-decker means three floors of siding, three stacked porches and trim that has to be reached by ladder, scaffold or lift. The weather side of such a house takes sun, rain, freeze-thaw and road salt spray off streets like Broadway and Somerville Avenue.',
    'With about 59 to 60 percent of the housing built before 1940, most exteriors here carry many layers of paint, some of them lead-based. This page covers what to look for, what the prep involves, where historic review might apply and when the weather lets the paint actually cure.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How a Somerville Exterior Fails First',
      intro: 'Paint usually gives out in the same places on these houses.',
      items: [
        { title: 'Porch rails and floors', text: 'Horizontal surfaces collect water. Rail caps, steps and deck boards fail first, often under a stack of porches where the one above drips onto the one below.' },
        { title: 'Window sills and lower sashes', text: 'Sills face the weather and hold water in corners. Peeling here often signals open joints that need caulking and sealing, not just paint.' },
        { title: 'North-facing clapboard', text: 'Walls that rarely dry out grow mildew and hold moisture behind the paint. Washing and priming matter more than a second finish coat.' },
        { title: 'Wall-to-wall gaps', text: 'On lots where houses nearly touch, the narrow gap between them stays damp and shaded. That side of the house often looks worst and is the hardest to reach.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'The Prep That Decides How Long Paint Lasts',
      intro: 'For a triple-decker the order of work matters as much as the paint.',
      steps: [
        { title: 'Inspect from the ground and up close', desc: 'We look for soft wood, open joints, failed caulk and rust stains from nails. Anything rotted gets flagged for carpentry before painting.' },
        { title: 'Test for lead and plan the containment', desc: 'On a pre-1978 building, scraping and sanding are done with lead-safe practices: plastic under work areas, wet methods where suitable and magnetic sweeps at the end.' },
        { title: 'Wash and scrape', desc: 'Low-pressure washing, then hand scraping of loose film. High pressure can drive water behind old clapboard, so it is used with care.' },
        { title: 'Repair and spot prime', desc: 'Wood repairs, epoxy where it fits, bare wood primed the same day and caulk at joints that move.' },
        { title: 'Full primer where the film is weak', desc: 'A full coat of primer on chalky or heavily scraped walls gives the finish coats something to hold on to.' },
        { title: 'Two finish coats, trim last', desc: 'Body color first, then trim, doors and porch details, with a final walk-around for runs, misses and drips.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Somerville Siding Types and What They Need',
      intro: 'Most of the city’s houses fall into a few categories.',
      columns: ['Siding', 'Where you see it', 'Paint needs', 'Common issue'],
      rows: [
        ['Wood clapboard', 'Original triple-deckers and Victorians', 'Scrape, prime bare wood, two finish coats', 'Peeling at lower courses and window heads'],
        ['Wood shingle', 'Gables and upper floors of older houses', 'Thorough cleaning, penetrating primer, brush application', 'Texture holds dirt and traps moisture'],
        ['Vinyl or aluminum', 'Many triple-deckers resided in the last decades', 'Usually left alone; trim and porches still need paint', 'Hidden rot behind the siding'],
        ['Brick', 'Rowhouses and larger multi-family buildings', 'Typically left unpainted; trim, doors and cornices are painted', 'Failed mortar joints letting water in'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Historic Streets and Review in Somerville',
      intro:
        'Most houses can be repainted without anything beyond a good plan, but a few streets sit in local historic districts, so check your address first.',
      permit: HISTORIC,
    },
    {
      kind: 'seasons',
      heading: 'Painting Windows That Actually Work in Somerville',
      intro: 'Temperature, humidity and dew point decide when exterior paint is safe to apply.',
      items: [
        { title: 'Late spring, nights above 50', text: 'Once nights stay above roughly 50 degrees, finish coats cure well. Rain delays are common, so schedule slack.' },
        { title: 'Shade-chasing in July', text: 'Long days help, but surfaces in direct afternoon sun can get too hot. Crews follow the shade around the house.' },
        { title: 'The September window', text: 'Dry, stable weather and cooler nights make September and early October a favored window, though morning dew needs time to burn off.' },
        { title: 'Planning in January', text: 'Exterior paint stays off most walls. It is a good time to plan, get scaffolding quotes and book spring dates.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Signing an Exterior Painting Agreement in Somerville',
      intro: 'Ask each bidder these questions and compare the answers.',
      items: [
        'How will you reach the third floor and the sides next to the neighbor, and who arranges the lift or scaffold?',
        'Is the house pre-1978, and how will lead-safe work be handled and cleaned up?',
        'Which rotted pieces will be repaired and which only covered?',
        'How many coats are included on body and trim, and is primer separate?',
        'Where will you work if cars are parked tight to the house or the street is narrow?',
        'How will you protect the neighbor’s property, plantings and parked cars from overspray?',
        'Is my street in a local historic district, and have you checked?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Somerville triple-decker need exterior painting?',
      a: 'There is no single number. Sun-facing sides and porches wear faster than shaded walls, and a good prep job lasts noticeably longer than a quick one. Many owners repaint porches and trim more often than the body of the house. A yearly walk-around catching peeling early is cheaper than a full redo.',
    },
    {
      q: 'Do I need permission to repaint my house in Somerville?',
      a: 'For most houses, repainting an existing exterior is ordinary maintenance. Properties on a local historic district street, such as Morrison Avenue or the Westwood-Benton Road area, should check with the city’s Historic Preservation staff before changing appearance. The city’s published materials do not say that repainting needs review, but confirm for your address.',
    },
    {
      q: 'The paint on my porch peels every year. What am I doing wrong?',
      a: 'Usually nothing; it is water. Porch floors and rails are horizontal, and water sits on them. Fixes include sealing end grain, caulking joints, using a porch-grade enamel and keeping gutters from dripping onto the porch below. Painting over wet or unprimed wood fails quickly.',
    },
    {
      q: 'Is vinyl siding painted, or just washed?',
      a: 'Vinyl is normally washed rather than painted, and color changes can void its finish or warp it in dark shades. Trim, doors, porches and any wood details around vinyl still need regular painting, and they are often where the rot is.',
    },
    {
      q: 'How do crews paint a house when the neighbor is three feet away?',
      a: 'Slowly and with planning: narrow scaffolding, tarps, brush and roller work in place of spraying, and an agreement about when to ask the neighbor to move a car or grill. Overspray is a real risk in dense blocks, so spraying is limited to calm days or avoided on sides that touch other properties.',
    },
  ],
  links: [
    { label: 'Interior painting in Somerville', href: '/somerville/interior-painting', note: 'The same buildings from the inside, including lead-safe prep.' },
    { label: 'Commercial painting in Somerville', href: '/somerville/commercial-painting', note: 'Storefronts and multi-unit buildings around the squares.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product types that hold up to freeze-thaw and humidity.' },
    { label: 'Exterior painting in Cambridge', href: '/cambridge/exterior-painting', note: 'Cambridge shares many of the same house types.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'somerville/cabinet-refinishing',
  title: 'Cabinet Refinishing in Somerville, MA: Small Kitchens',
  description:
    'Cabinet refinishing for Somerville MA kitchens: triple-decker galleys, 1920s built-ins and condo layouts. Refinish or replace, and what the job involves.',
  h1: 'Kitchen Cabinet Refinishing in Somerville',
  lede:
    'Galley kitchens, painted-over built-ins and condo layouts: when refinishing the cabinets you have beats tearing them out.',
  intro: [
    'Kitchens in Somerville’s older buildings are small, and they were not built for the appliances people now own. A triple-decker unit often has a galley or an L-shaped room a few feet wide, with cabinets built in the 1920s or 1930s, replaced in the 1970s, or refaced at some point since. In a layout that tight, moving walls or ordering a full set of new cabinets is a big step, and many owners reasonably ask whether the boxes they have can simply be refinished.',
    'The answer depends on the boxes, the doors and the finish already on them. This page explains how refinishing works, which kitchens in town suit it, where replacement makes more sense and what to ask before agreeing to a spray job in an apartment.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Somerville Comparison',
      intro: 'Three routes, and how they fit the kitchens common in this city.',
      columns: ['Route', 'What happens', 'Fits when', 'Falls short when'],
      rows: [
        ['Refinish (paint or finish existing doors and boxes)', 'Clean, degrease, sand, prime and spray or brush a durable coating.', 'Boxes are solid and the layout works for you.', 'Boxes are sagging, water-damaged or the wrong size.'],
        ['Reface (new doors, existing boxes)', 'Boxes are refinished and new doors and drawer fronts are fitted.', 'Door style is dated or damaged but boxes are sound.', 'You want to change the footprint of the kitchen.'],
        ['Replace', 'Old cabinets come out and new ones go in.', 'Layout must change, or the boxes are failing.', 'Budget or building access is tight, such as walk-up stairs.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Kitchens and What They Do to a Spray Job',
      paragraphs: [
        'A kitchen in a third-floor unit is not a place to spray finish in place without thought. Doors and drawer fronts usually come off and get finished in a controlled area, while the boxes in the kitchen are masked, sealed off from the rest of the apartment and ventilated. Ask where doors will be finished, how long they will be away and where they will be stored in between.',
        'The reverse concern is access. Carrying a full new cabinet set up a narrow stair and through a tight doorway is a real cost in a triple-decker, and so is removing the old one. Refinishing sidesteps that, which is one reason it is common here.',
        'Layout still matters. If a refrigerator does not fit, if there is no counter beside the stove or the sink sits in a corner you cannot use, refinishing will not fix that. In that case a partial replacement, such as a new run on one wall with refinished uppers, can make sense.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Types You Meet in Older Somerville Kitchens',
      intro: 'Each type has its own refinishing needs.',
      items: [
        { title: 'Painted-over wood from the early 1900s', text: 'Solid frames and flat panel doors, coated many times. They often refinish well once the loose paint is removed and the grain filler and primer are right.' },
        { title: '1950s to 1970s metal or plywood boxes', text: 'Steel cabinets need rust treatment and a bonding primer; plywood needs edge sealing. Either can be refinished if the structure is sound.' },
        { title: 'Laminate and thermofoil doors', text: 'Peeling or heat-damaged thermofoil rarely refinishes well. Replacing just the doors is usually a better fit than painting over failing film.' },
        { title: 'Condo-conversion cabinets', text: 'Builder-grade stock cabinets from a conversion are often refinish-ready, and a new finish can transform them without touching the layout.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Runs From Start to Finish',
      intro: 'A typical sequence for a Somerville kitchen.',
      steps: [
        { title: 'Evaluate boxes, doors and hinges', desc: 'Check for water damage under the sink, sagging shelves, warped doors and worn hinges before choosing a finish.' },
        { title: 'Label and remove doors and hardware', desc: 'Every door and drawer front is numbered so it returns to the same opening.' },
        { title: 'Degrease and sand', desc: 'Years of cooking residue is the main reason new coatings fail, so cleaning is done twice.' },
        { title: 'Repair and fill', desc: 'Dings, old hardware holes and open grain are filled and sanded flat.' },
        { title: 'Prime and finish', desc: 'A bonding primer, then multiple thin coats of a cabinet-grade finish with light sanding between coats.' },
        { title: 'Cure, re-hang and adjust', desc: 'Doors are re-hung after the finish hardens enough to handle, with hinges and soft-close hardware adjusted.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask a Cabinet Refinisher Before Agreeing',
      items: [
        'Where will doors and drawer fronts be sprayed, and how will dust be kept out of my unit?',
        'What primer and finish are used, and is it made for cabinets rather than walls?',
        'Is the building older than 1978, and how will old paint on frames be handled safely?',
        'How many days will the kitchen be unusable, and what stays available?',
        'Will hinges, pulls and soft-close hardware be replaced or reused?',
        'How are inside edges and backs of doors finished?',
        'What happens if a door warps or a joint opens during curing?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Somerville Life',
      items: [
        { title: 'Between leases', text: 'Landlords often refinish between tenants, when the kitchen is empty and doors can come off without disruption.' },
        { title: 'Sticky August air', text: 'High humidity slows curing. Good airflow or a pause on very damp days gives a harder, smoother surface.' },
        { title: 'Dry February air', text: 'Heating season keeps humidity low, which helps coatings cure, though closed windows mean ventilation needs planning.' },
        { title: 'Ahead of a showing', text: 'A fresh finish helps a unit show well; schedule it early enough that cure time is done before photos or showings.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in a triple-decker kitchen really be refinished instead of replaced?',
      a: 'Often yes. If the boxes are solid and the layout works, refinishing avoids hauling a new set up a narrow stair and keeps the kitchen footprint the same. Water-damaged or sagging cabinets, or a layout that does not fit your appliances, are the reasons to replace instead.',
    },
    {
      q: 'How long does a refinished cabinet finish stay durable?',
      a: 'It depends on prep and product. Cleaning off grease and using a bonding primer matter more than the topcoat. Heavy-use areas such as doors beside the stove and drawer pulls wear first, and a good cure period before heavy use helps.',
    },
    {
      q: 'Can painted-over old wood cabinets be saved?',
      a: 'In many cases, yes. Layers of old paint are scraped and sanded to a smooth base, and the grain is filled where needed. If the building is older than 1978, the paint may contain lead, so sanding needs lead-safe handling rather than dry power sanding.',
    },
    {
      q: 'What about the smell and dust while cabinets are being finished?',
      a: 'Finishing is done with doors out of the unit when possible, the kitchen sealed from the rest of the apartment and fans venting outside. Ask about low-odor products if someone in the unit is sensitive, and where the work will happen if the building has shared hallways.',
    },
    {
      q: 'Should I change the cabinet color or keep it traditional in an older unit?',
      a: 'Both work. White and soft gray are common in small kitchens because they reflect light, and deeper colors suit lower cabinets with lighter uppers. Look at the color next to your counters and floor in daytime light before committing, and test a sample door.',
    },
  ],
  links: [
    { label: 'Interior painting in Somerville', href: '/somerville/interior-painting', note: 'Walls and trim around a refinished kitchen.' },
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A general guide to the decision.' },
    { label: 'Cabinet refinishing in Cambridge', href: '/cambridge/cabinet-refinishing', note: 'A nearby city with similar older kitchens.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send kitchen photos and measurements through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'somerville/commercial-painting',
  title: 'Commercial Painting in Somerville, MA: Squares & Studios',
  description:
    'Commercial painting in Somerville MA: storefronts in Davis, Union and Ball Squares, restaurants, studios and offices, scheduled around open hours.',
  h1: 'Commercial Painting for Somerville Businesses',
  lede:
    'Storefronts, restaurants, studios and offices around the squares: painting that works around opening hours and shared buildings.',
  intro: [
    'Somerville’s business life is clustered in its squares. Davis Square, Union Square, Ball Square, Magoun Square and Teele Square each have their own mix of storefronts, restaurants, studios and offices, many of them in older brick or wood buildings with apartments above. Assembly Square and the new transit areas add larger, newer buildings. A painting job in any of these is shaped less by the paint than by the schedule, the neighbors upstairs and the street outside.',
    'This page covers how commercial painting differs here: working around opening hours, handling shared buildings and what to ask a contractor before a storefront or a lease-end repaint.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scoping a Commercial Paint Job Around a Somerville Square',
      intro: 'Decide these before asking for quotes.',
      items: [
        'Is the space leased, and what does the lease say about color, exterior changes and restoration at move-out?',
        'Are there apartments above, and when are quiet hours?',
        'What are your open hours, delivery windows and busiest days?',
        'Is the building older than 1978, so that lead-safe handling matters?',
        'Does the work include the storefront, signage band, doors and cornice, or only the interior?',
        'Where can a lift, ladder or loading vehicle stand on a narrow street?',
        'Who signs off on the finish and when?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Working in Buildings With Apartments Upstairs',
      paragraphs: [
        'Many commercial spaces here sit on the ground floor of a mixed building. That means shared hallways, shared basement access and residents who hear and smell what happens below. Sanding and spraying are scheduled with them in mind, and low-odor products are worth asking about for restaurants and cafes that share a ventilation path with an apartment.',
        'It also means the building owner’s rules apply. Some require notice before work, some limit the hours when noise is allowed and some require protection of common areas. A contractor who asks about those before the first day saves you a complaint on the second.',
        'Exterior storefront work adds the street: sidewalks stay open, signage and awnings stay protected and pedestrians are kept clear of ladders and wet paint.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Business Types and How Their Painting Differs',
      intro: 'The same city, very different jobs.',
      columns: ['Business', 'Main concern', 'Likely schedule', 'Finish consideration'],
      rows: [
        ['Restaurant or cafe', 'Grease, steam and health-code cleanability', 'Overnight or on a closed day', 'Washable, durable finishes in kitchens and prep areas'],
        ['Retail storefront', 'Appearance from the sidewalk and a short closure', 'Early morning or a closed day, with the storefront prepped first', 'Exterior-grade enamel on doors, trim and the sign band'],
        ['Office or studio', 'Noise, odor and disrupted work', 'Evenings and weekends, or section by section', 'Low-odor, low-VOC options where people work close by'],
        ['Gym, salon or clinic', 'Moisture, high contact and cleaning chemicals', 'Closed days, then a cure period', 'Scrubbable coatings on walls, doors and trim'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Phasing a Repaint So the Doors Stay Open',
      intro: 'A sequence that keeps a business running.',
      steps: [
        { title: 'Walk the space at its busiest hour', desc: 'Seeing the floor during service shows where staff and customers move and which areas can safely close first.' },
        { title: 'Divide into zones', desc: 'The dining room, back of house, restrooms and entry become separate zones, each with its own timing.' },
        { title: 'Prep after closing', desc: 'Move fixtures, protect floors and counters, and patch walls while the space is empty.' },
        { title: 'Finish and ventilate', desc: 'Coats go on with enough fans and dry time so the room is ready to open, with odor controlled.' },
        { title: 'Reset and inspect', desc: 'Furniture goes back, touch-ups are done and a final walk with the owner or manager closes the job.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Somerville’s Commercial Districts',
      items: [
        { title: 'Brick storefronts with cast-iron or wood details', text: 'Trim, cornices and sign bands are painted, while the brick itself is often left alone. Water at the cornice is the usual cause of peeling.' },
        { title: 'Converted triple-deckers and houses', text: 'Offices and studios in former residences have residential plaster and trim, so prep resembles a house rather than a retail unit.' },
        { title: 'Industrial and former warehouse space', text: 'High ceilings, exposed brick and metal. Lifts, masking and coating choice for concrete and steel drive the job.' },
        { title: 'New mid-rise commercial and retail', text: 'Drywall, metal doors and smooth finishes, often with a property manager’s color standards to follow.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Business Year for Paint in Somerville',
      items: [
        { title: 'January and February', text: 'Slower retail weeks suit interior repaints and kitchen work in restaurants.' },
        { title: 'April storefront work', text: 'Exterior storefronts and sign bands, once temperatures are steady and before patio season starts.' },
        { title: 'August lease turnover', text: 'Student and lease turnover can mean office and studio moves, with repaints done between tenants.' },
        { title: 'Early November retail deadline', text: 'Retail repaints wrap up by early November so the space is ready for the busy weeks.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a restaurant in Somerville be repainted without closing for days?',
      a: 'Often with phasing. Dining rooms, restrooms and back-of-house areas can be done in separate stretches, usually overnight or on a closed day. Kitchens need washable coatings and enough ventilation time, so schedule extra cure time before health inspections or reopening.',
    },
    {
      q: 'Who pays for repainting when I lease a storefront near Davis Square?',
      a: 'It depends on the lease. Some require tenants to return a space in its original color, and some require landlord approval for any color change. Read the clause before choosing colors, and ask the landlord in writing about exterior or sign band changes.',
    },
    {
      q: 'What should I know about painting a commercial unit under apartments?',
      a: 'Noise, odor and shared access are the main issues. Check quiet hours with the building owner, ask for low-odor products and plan protection for hallways and stairs. A short notice to residents before spraying or sanding prevents most complaints.',
    },
    {
      q: 'Does an older Somerville commercial building need lead-safe work?',
      a: 'If it was built before 1978 and the work disturbs painted surfaces, EPA’s RRP rule applies to paid work in homes and childcare spaces, and the same prudent practices are worth using on any older building with residential units above. Ask any bidder how they handle testing, containment and cleanup.',
    },
    {
      q: 'How do I keep a storefront looking good between full repaints?',
      a: 'Wash the lower walls and doors regularly, touch up chips before water gets in and recaulk joints at trim every few years. Door bottoms, sills and kick plates take the most wear and are cheap to refresh.',
    },
  ],
  links: [
    { label: 'Exterior painting in Somerville', href: '/somerville/exterior-painting', note: 'For storefront facades and mixed-use buildings.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice for owners.' },
    { label: 'Commercial painting in Cambridge', href: '/cambridge/commercial-painting', note: 'Business districts next door.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space and your open hours in the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'somerville',
  title: 'Painters in Somerville, MA: Interior, Exterior & More',
  description:
    'Painting in Somerville MA: how the city’s triple-deckers, hills and dense blocks shape interior, exterior, cabinet and commercial painting work.',
  h1: 'Painting Contractor Services in Somerville, Massachusetts',
  lede:
    'A guide to painting in one of New England’s densest cities, from Prospect Hill to Assembly Square.',
  intro: [
    'Somerville packs a lot into a small area. It sits in Middlesex County, covers ZIP codes 02143, 02144 and 02145, and is made of neighborhoods with their own character: Union Square, Davis Square, Ball Square, Magoun Square, Winter Hill, Spring Hill, Prospect Hill and East Somerville, plus the newer Assembly Square. Hills rise above flatter streets, and buildings stand close together almost everywhere.',
    'For painting, the defining fact is age. About 59 to 60 percent of the housing here was built before 1940, with the triple-decker as the signature type. That means old plaster, thick layers of paint, shared porches and stairs, and a good chance of lead-based coatings under newer ones. Mass Painters Pro offers four services in Somerville: interior painting, exterior painting, cabinet refinishing and commercial painting. You can request a free estimate through the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A City Built on Hills and Close Blocks',
      paragraphs: [
        'Prospect Hill, Spring Hill and Winter Hill give Somerville its slopes, and the streets climbing them carry houses with long exposures to sun and weather. On flatter ground toward East Somerville the blocks are tighter still. Most lots are small, so work often happens within a few feet of a neighbor, with parking and street access shaping the plan as much as the paint itself.',
        'Main routes such as Broadway, Somerville Avenue, Highland Avenue and Washington Street carry traffic, salt and dust, and the transit stations at Davis Square and along the Green Line Extension have pulled new buildings and new businesses into the older fabric.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Seen Through Somerville',
      intro: 'Each page goes deeper on one part of the city’s painting.',
      items: [
        { title: 'Inside the triple-deckers', text: 'Plaster repair, layered trim, shared stairs and lead-safe preparation in homes older than 1978. See the interior page.' },
        { title: 'Facing the weather', text: 'Clapboard, stacked porches and tight side yards, with prep and timing for New England seasons. See the exterior page.' },
        { title: 'Small kitchens', text: 'Galley layouts and older cabinets, and when to refinish instead of replace. See the cabinet page.' },
        { title: 'Around the squares', text: 'Restaurants, studios, shops and offices, and how to schedule around opening hours. See the commercial page.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Paint Under New Paint Across the City',
      paragraphs: [
        'With so many buildings from before 1940, a wall in Somerville can hold a century of coatings. Anyone planning work in a building older than 1978 should ask up front how scraping and sanding will be contained and cleaned up, whether the building is owner-occupied, rented or mixed-use. The interior and exterior pages explain what that looks like in practice.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Rhythm for Somerville Paint Projects',
      items: [
        { title: 'Spring porch check', text: 'Exteriors, porches and trim planning after winter’s damage shows.' },
        { title: 'Peak exterior months', text: 'The busy window for exterior work and lease-turnover repaints.' },
        { title: 'Early autumn handoff', text: 'Dry, stable weather for finishing exterior projects and starting interior ones.' },
        { title: 'Quiet-season interiors', text: 'Interior rooms, kitchens and commercial spaces during quieter weeks.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Painter in Somerville',
      items: [
        'Is my building older than 1978, and how will lead-safe work be handled?',
        'How will shared stairs, hallways and neighbors be protected?',
        'What is the plan for parking, ladders and lifts on my street?',
        'Is my street in a local historic district?',
        'What prep is included, and what is extra?',
        'How will I be told about schedule changes from weather?',
      ],
    },
    {
      kind: 'steps',
      heading: 'From a Form Request to a Finished Job',
      intro: 'How a Somerville project typically moves.',
      steps: [
        { title: 'Send the request', desc: 'Use the online form to describe the building, rooms or surfaces and any deadlines.' },
        { title: 'Review the scope', desc: 'The scope covers surfaces, prep, coats and how shared or occupied spaces will be handled.' },
        { title: 'Agree on a schedule', desc: 'Dates take account of weather for exterior jobs and tenants or opening hours for the rest.' },
        { title: 'Do the work and walk it', desc: 'A walk-through at the end catches touch-ups before the job is closed.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What neighborhoods in Somerville do you paint in?',
      a: 'The service area covers the whole city, including Union Square, Davis Square, Ball Square, Magoun Square, Winter Hill, Spring Hill, Prospect Hill, East Somerville and Assembly Square. Tell us your address in the estimate form and we will confirm.',
    },
    {
      q: 'Why are so many Somerville homes a lead paint concern?',
      a: 'Because most were built before 1978; about 59 to 60 percent date from before 1940. Older paint often sits under newer coats, and sanding or scraping can release dust. EPA’s RRP rule sets requirements for paid work in pre-1978 homes and childcare spaces.',
    },
    {
      q: 'How do I request an estimate for a Somerville property?',
      a: 'Use the online form on the site, tell us what you want painted, and attach photos if you can. The form is the way to start.',
    },
    {
      q: 'Can a landlord with several units get one coordinated painting plan?',
      a: 'Yes. Owners with multi-unit buildings can request interior work by unit, shared stair and hall work and exterior painting as one plan, scheduled around tenants or turnovers.',
    },
    {
      q: 'Do you handle both homes and businesses in Somerville?',
      a: 'Yes. The four services are interior painting, exterior painting, cabinet refinishing and commercial painting, which covers homes, rental buildings, shops, restaurants and offices.',
    },
  ],
  links: [
    { label: 'Interior painting in Somerville', href: '/somerville/interior-painting', note: 'Plaster, trim and lead-safe prep in older units.' },
    { label: 'Exterior painting in Somerville', href: '/somerville/exterior-painting', note: 'Clapboard, porches and tight lots.' },
    { label: 'Cabinet refinishing in Somerville', href: '/somerville/cabinet-refinishing', note: 'Galley kitchens and older cabinets.' },
    { label: 'Commercial painting in Somerville', href: '/somerville/commercial-painting', note: 'Shops, restaurants and offices around the squares.' },
    { label: 'Painting in Cambridge', href: '/cambridge', note: 'The neighboring city.' },
  ],
};

export const somervillePages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const somervilleHub: LocalPage = hub;
