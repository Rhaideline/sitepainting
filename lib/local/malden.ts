import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * MALDEN, MA.
 *
 * Sources opened for this file:
 *  - EPA Renovation, Repair and Painting program page (epa.gov/lead/renovation-repair-and-painting-program)
 *  - Wikipedia, "Malden, Massachusetts": 2020 Census counts (66,263 people, 27,721 housing units,
 *    47.2% owner-occupied), neighborhoods and squares, geography (5.1 sq mi, Malden River, Middlesex
 *    Fells, Boojum Rock about 275 ft), routes (U.S. 1, Routes 28, 60, 99), Orange Line stops
 *  - City of Malden Historical Commission minutes (cityofmalden.org, 2021) for the commission's role
 *    reviewing exterior proposals; no adopted local historic district found, so no permit box for it
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA states that any renovation, repair or painting project in a pre-1978 home or building that has lead-based paint can easily create dangerous lead dust.',
    'The RRP Rule requires anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with employees trained in lead-safe work practices.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so the state program is the one a Malden contractor answers to.',
    'EPA recommends that homeowners planning a project in a pre-1978 home hire a contractor certified and trained in lead-safe work practices.',
  ],
};

const RRP_RENTAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule, rental and child-care provisions',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'The rule’s homeowner exception does not stretch to rentals: EPA says it applies if you rent all or part of your home.',
    'That matters in a city where only 47.2% of homes are owner-occupied (2020 Census), because a two-family or three-decker with a tenant upstairs is partly a rental for the purposes of the rule.',
    'It also applies if you operate a childcare center in your home.',
    'Anyone paid to disturb paint in pre-1978 housing, including a sole proprietor, has to be certified in lead-safe work practices.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'EPA lead-safe work rule for pre-1978 buildings',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA puts the cutoff at 1978, when the federal government banned lead-based paint for homes, childcare facilities and preschools.',
    'Roughly three-quarters of U.S. homes built before 1978 still contain some lead-based paint, according to EPA, and children can live safely in them while paint is intact and clean.',
    'The trouble starts when paint is worn, chipped or disturbed by repair work, since old coats on window sills and doors that rub can make dust.',
    'Because Massachusetts runs its own authorized program, a Malden owner should ask any painter about certification before work on an older building.',
  ],
};

export const maldenProfile: CityProfile = {
  slug: 'malden',
  county: 'Middlesex County',
  zips: ['02148'],
  areas: [
    'Malden Center',
    'Bellrock',
    'Belmont Hill',
    'Edgeworth',
    'Faulkner',
    'Ferryway',
    'Forestdale',
    'Linden',
    'Maplewood',
    'West End',
    'Oak Grove',
  ],
  housing:
    'Malden packs 27,721 housing units (2020 Census) into 5.1 square miles, and only 47.2% of them are owner-occupied, so a large share of the city is rented by the unit. The older, denser blocks around Malden Center, Edgeworth, Maplewood and the streets off Ferry and Salem Streets are commonly described by local listings as two-family homes and triple-deckers, while the hillier edges toward Melrose, Saugus and the Fells hold more single-family colonials and capes. Maplewood began as a planned residential development in 1847 on land bought along the Saugus Branch Railroad. Exact build-year shares were not found in an official source, so this file treats the stock as predominantly older and assumes pre-1978 paint until a house proves otherwise.',
  ground:
    'Malden is hilly woodland north of the Mystic River. The northwest corner climbs to Boojum Rock, about 275 feet, inside the Middlesex Fells Reservation, and the Malden River drains the city toward Everett on the south. Dense, closely spaced buildings, narrow side yards and tree cover on the hillsides mean many walls stay damp and shaded, while south-facing clapboard on open streets takes full sun. The city is inland but only a few miles from the harbor, so winters bring freeze-thaw cycling and sanded, salted streets.',
  landmarks: [
    'Converse Memorial Library (designed by Henry Hobson Richardson, built 1885)',
    'Middlesex Fells Reservation (56 acres in Malden) and Fellsmere Pond',
    'Pine Banks Park',
    'Bell Rock Memorial Park and Bell Rock Cemetery',
    'Malden River',
    'Northern Strand Trail (former Saugus Branch right of way)',
    'Malden Center and Oak Grove MBTA stations (Orange Line)',
    'Macdonald Stadium, Edgeworth',
  ],
  roads: ['U.S. Route 1', 'Route 28', 'Route 60', 'Route 99','Main Street', 'Ferry Street', 'Pleasant Street'],
  permits: [RRP, RRP_RENTAL],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'malden/interior-painting',
  title: 'Interior Painting in Malden, MA: Triple-Decker Rooms',
  description:
    'Interior painters for Malden, MA apartments, two-families and single-family homes: lead-safe prep, plaster repair, trim and rental turnovers explained.',
  h1: 'Interior Painting for Malden Homes and Apartments',
  lede:
    'Walls, ceilings and trim in the two-family and triple-decker rooms that fill Malden, with the prep older plaster and old paint layers demand.',
  intro: [
    'Interior painting in Malden is shaped by one fact about the city: most of its homes are not owner-occupied. The 2020 Census counted 27,721 housing units on 5.1 square miles, with 47.2% owner-occupied. That means a typical Malden painting job is not a sprawling suburban colonial. It is the first-floor unit of a two-family in Edgeworth, the owner’s flat in a triple-decker off Ferry Street, or a rental that has to look fresh before the next tenant moves in.',
    'Those rooms have features that decide how the job goes: tall plaster ceilings with hairline cracks, built-in trim that has been painted a dozen times, narrow stairwells shared between units and radiators that cannot be moved. This page covers what a Malden homeowner or landlord should know before asking for a painting estimate, including the lead-safe rules that apply when old paint gets disturbed.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Inside a Malden Two-Family or Three-Decker',
      paragraphs: [
        'Stacked-unit houses share structure, and that changes the work. A ceiling in the second-floor flat is the floor of the third. A shared front entry and back stair run through every unit, and the paint on them gets scuffed by moving days and grocery bags far faster than a bedroom wall does. When we plan an interior job in this kind of building, the first question is which spaces belong to one household and which are common, because the schedule and the finish choice differ.',
        'Rooms in older Malden houses tend to be modest and boxy, with doors and windows set in deep trim. That trim is where time goes. Casings, baseboards, picture rails and window stools carry many coats, and edges that were never sanded back leave a thick, rounded profile that hides detail. Painting over it without repair makes the build-up worse; stripping loose layers, filling and sanding gets crisp lines back.',
        'Because so much of the city is rented, many calls are about speed and durability: a scuff-resistant finish in halls and kitchens, a coat that covers the previous tenant’s accent color in a single pass, and a schedule that works around a lease turnover rather than a long renovation.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Older Malden Interiors',
      intro:
        'Malden is an old, dense city, and plenty of its buildings predate 1978, the year lead-based paint was banned for homes. Assume old coats contain lead until a test shows otherwise, especially on window sashes, doors and trim.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'From Bare Room to Finished Trim: How an Older Malden Room Gets Prepped',
      intro: 'The order matters more than the paint itself. Skipping a step shows up as peeling at the door casing within a year.',
      steps: [
        {
          title: 'Walk the room with the unit’s history in mind',
          desc: 'We look for water stains under bathrooms and radiators, patched plaster that was never primed and glossy trim where nothing will stick. A tenant-turnover room and a long-owned family room need different amounts of prep.',
        },
        {
          title: 'Contain the dust before touching a surface',
          desc: 'In a pre-1978 unit, floors are covered, vents are closed and work is kept from drifting into other apartments through shared stairs and doors.',
        },
        {
          title: 'Scrape, sand and wet-clean',
          desc: 'Loose paint comes off and edges are feathered. Wet methods and a HEPA vacuum keep sanding dust down rather than blowing it through the building.',
        },
        {
          title: 'Repair plaster and caulk the seams',
          desc: 'Hairline cracks in old ceilings are filled and reinforced; gaps at trim and baseboards get flexible caulk so seasonal movement does not reopen them.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Stain-blocking primer over water marks, bonding primer over glossy old enamel and patch primer over filler, so the finish coat dries evenly.',
        },
        {
          title: 'Cut in, roll and finish the trim last',
          desc: 'Ceilings first, then walls, then doors and casings, so drips fall on surfaces that have yet to be painted.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Surprises Behind the Paint in Malden Walls',
      intro: 'These are common in older city housing generally, and they are worth looking for before the quote, not after.',
      items: [
        {
          title: 'Old wallpaper hiding under the paint',
          text: 'Older rooms often hide one or two layers of wallpaper beneath later paint. Painting over a failing layer means bubbles in a month, so it has to be tested and, if needed, removed.',
        },
        {
          title: 'Leaks that arrive from the flat upstairs',
          text: 'A ceiling stain in a stacked house may come from a bathroom leak one floor up. Stain-blocking primer hides the mark, but the source needs repair first or the stain returns.',
        },
        {
          title: 'Radiator-adjacent paint failure',
          text: 'Steam and hot-water radiators bake the wall and the pipe fittings behind them. Heat-rated finishes and a bonding coat on the pipes matter more than on any other wall in the room.',
        },
        {
          title: 'Oil paint under latex',
          text: 'Old oil-based trim that was latexed over without sanding peels in sheets. Deglossing and a bonding primer solve it; skipping the primer is what causes it.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish Goes in Which Malden Room',
      intro: 'Sheen is a durability choice before it is a style choice, especially in rooms that see tenants, children or cooking.',
      columns: ['Room', 'Finish that usually fits', 'Why it fits here', 'Watch for'],
      rows: [
        [
          'Shared entry and back stair',
          'Satin or semi-gloss, scrubbable',
          'Shoulders, bags and furniture hit these walls constantly.',
          'Matching sheen on touch-ups across multiple floors.',
        ],
        [
          'Kitchen walls',
          'Satin',
          'Cooking vapor and splatters wipe off without burnishing.',
          'Peeling above the range if grease was left on the wall.',
        ],
        [
          'Bathroom',
          'Moisture-resistant satin or semi-gloss',
          'Small windows and shared steam mean slow drying.',
          'Failing caulk around tubs that lets water behind the paint.',
        ],
        [
          'Ceilings',
          'Flat',
          'Hides plaster waviness and roller marks in raking light.',
          'Stains that bleed through if not sealed first.',
        ],
        [
          'Trim and doors',
          'Semi-gloss or satin enamel',
          'Cleans easily and shows crisp edges against walls.',
          'Dust nibs if the room was sanded the same day.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask a Painter Before Booking a Malden Interior',
      items: [
        'Was my building built before 1978, and how will work be contained so dust does not reach other units?',
        'Will the plaster cracks be repaired before painting or just covered?',
        'Is the trim being stripped and sanded or simply recoated?',
        'Which primer goes on stains, patches and old glossy enamel?',
        'How will common areas such as the stair and entry be protected during work?',
        'Can the work be scheduled between tenants?',
        'What finish do you recommend for each room, and why?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need a lead-safe painter for an apartment in a Malden triple-decker?',
      a: 'If the building went up before 1978 and the work disturbs painted surfaces, EPA’s Renovation, Repair and Painting Rule applies to anyone paid to do the job, and it does not give landlords the homeowner exemption. The rule requires certification and lead-safe work practices. Most triple-deckers in a city this old should be treated as pre-1978 until proven otherwise.',
    },
    {
      q: 'How do I paint a Malden rental between tenants without losing weeks?',
      a: 'Treat it as a short, scoped job: a unit with sound walls usually needs spot repair, one prime-and-finish pass and trim touch-ups rather than a full strip. The schedule depends on room count, how much patching is needed and whether other trades are in the unit, so ask for a plan that names those items.',
    },
    {
      q: 'Why does my plaster ceiling crack again after repainting?',
      a: 'Old plaster moves with temperature and humidity, and a crack that was only painted over reopens. Repairing means opening the crack, bridging it with tape or mesh, filling in layers and priming. Even then, a hairline can return in a very old house.',
    },
    {
      q: 'Can you paint the shared hallway in a two-family I own in Edgeworth?',
      a: 'Yes, and the planning is different from a bedroom. Shared halls carry more wear, so a scrubbable finish makes sense, and the work should be sequenced so tenants can still get in and out. If the building is pre-1978, containment applies there too.',
    },
    {
      q: 'What causes peeling paint on bathroom ceilings in older Malden buildings?',
      a: 'Usually trapped moisture. Small bathrooms with weak ventilation hold steam, and paint applied over a damp or dirty surface lets go. Better ventilation, a mildew-resistant primer and a bathroom-rated finish solve the cause; a fresh coat alone does not.',
    },
    {
      q: 'Is it safe to stay in the apartment while it is painted?',
      a: 'For most low-odor work in a sound unit, yes, with ventilation. In a pre-1978 unit where sanding or scraping will happen, it is sensible to keep children away from the work area, so plan where household members will be during those hours.',
    },
  ],
  links: [
    {
      label: 'Complete guide to interior painting in Massachusetts',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'Sheen, prep and color choices explained in more depth.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What state and federal rules mean for a pre-1978 house.',
    },
    {
      label: 'Kitchen cabinet refinishing in Malden',
      href: '/malden/cabinet-refinishing',
      note: 'For kitchens where the walls are fine and the cabinet doors are what look tired.',
    },
    {
      label: 'Painting in Cambridge, MA',
      href: '/cambridge/interior-painting',
      note: 'Another dense city with many triple-deckers and rental units.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe the rooms and the age of the building.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'malden/exterior-painting',
  title: 'Exterior House Painting in Malden, MA: Siding and Trim',
  description:
    'Exterior painters for Malden, MA clapboard, shingle and porch work: shaded north walls, close lot lines, freeze-thaw prep and the best paint months.',
  h1: 'Exterior Painting for Malden Houses and Porches',
  lede:
    'Clapboard, shingles, porches and trim on houses built close together, where paint fails first on the damp side and the sill.',
  intro: [
    'Malden is a hilly, closely built city. Houses sit a few feet from their neighbors, rear porches stack three stories high on a triple-decker, and tree cover on the hillsides near the Middlesex Fells keeps some walls shaded most of the day. The city is inland but only a few miles from the harbor, and winters mean freeze-thaw cycles and salted streets. Exterior paint here fails in patterns: on the shaded side first, around the sills and porch decks, and at joints where water gets behind the film.',
    'This page is about what that means in practice for a Malden property owner: how close lot lines change access, which surfaces to inspect, when the weather lets paint cure, and what to ask before any scaffolding goes up between two houses.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Malden House',
      intro: 'Walk around the house in spring with this list. The spots are the same on most buildings in the city.',
      items: [
        {
          title: 'The shaded wall between two houses',
          text: 'With only a few feet between buildings, one wall may get almost no sun. Moisture lingers, mildew grows and paint softens years before the sunny side does.',
        },
        {
          title: 'Porch decks and rear stair treads',
          text: 'Stacked back porches carry standing water, foot traffic and snow shovels. Exposed deck boards and rail joints are where peeling begins and where rot hides.',
        },
        {
          title: 'Window sills and the bottom course of clapboard',
          text: 'Water runs down glass onto the sill and wicks into end grain. Paint blisters there first, and soft wood below it points to a bigger repair than paint.',
        },
        {
          title: 'South-facing walls on open streets',
          text: 'Full sun dries and cracks paint over time, producing alligatoring and chalking. These walls fade first but peel less, if prepared properly.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Working Between Houses: Access on Tight Malden Lots',
      paragraphs: [
        'Painters need room to set ladders and scaffolding, and many Malden lots do not offer much. Side yards can be a few feet wide, driveways may be shared, and a rear porch might be reachable only from a neighbor’s yard or a narrow walkway. Planning access is part of the estimate, not an afterthought: it decides whether the work can be done with extension ladders, a small scaffold or a lift.',
        'It also means courtesy. Overspray and dropped paint chips can land on a neighbor’s car or wall. Good practice is drop cloths along the foundation, careful sprayer use in wind and a conversation with the neighbor before work begins, especially if a ladder has to stand on their side of the lot line.',
        'On a triple-decker, the height changes pricing logic. Three stories of siding, plus a rear porch with its own railings, balusters and stairs, often costs more in setup and time than the paint itself, which is why comparing quotes by square footage alone misleads.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Find in Malden and How Each Takes Paint',
      intro: 'The surface decides the prep, the primer and how long the job should last.',
      columns: ['Siding', 'Typical Malden setting', 'Prep that matters', 'Main risk'],
      rows: [
        [
          'Wood clapboard',
          'Older two-families and triple-deckers, original or repaired',
          'Scrape loose paint, replace rotted boards, spot-prime bare wood, caulk joints',
          'Moisture behind the board and lead in old layers',
        ],
        [
          'Wood shingles',
          'Capes and some older single-families',
          'Brush-clean, check for curled or split shingles, prime bare spots',
          'Absorbent surface that drinks paint and needs thorough coverage',
        ],
        [
          'Aluminum or vinyl siding',
          'Many rental buildings that were resided',
          'Wash, use a primer made for the substrate and a paint rated for it',
          'Dark colors can warp vinyl; chalking on old aluminum',
        ],
        [
          'Composite or fiber-cement trim',
          'Newer repairs and renovations',
          'Seal cut edges, prime, finish with exterior-grade acrylic',
          'Unsealed ends that absorb water',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Exterior Paint Windows on the Malden Calendar',
      intro: 'Most exterior paints need dry surfaces and air and surface temperatures above the product’s stated minimum.',
      items: [
        {
          title: 'Late spring, May into June',
          text: 'Ground and wood have dried after winter. Good for scraping and priming, with fewer cold mornings than April.',
        },
        {
          title: 'Summer, June through August',
          text: 'Reliable dry weather, but hot afternoon sun on south and west walls can flash-dry paint, so crews often chase the shade around the house.',
        },
        {
          title: 'Early fall, September into October',
          text: 'Cooler nights, lower humidity and stable temperatures make it one of the best windows, if you book before the schedule fills.',
        },
        {
          title: 'Winter in Malden: book now, brush later',
          text: 'Not an exterior painting season in this climate, but a good time to book spring work and fix gutters and flashing.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Malden Exterior Repaint Is Built, Wall by Wall',
      steps: [
        {
          title: 'Inspect and mark repairs',
          desc: 'Probe sills, porch rail bases and the bottom of the siding with a screwdriver. Soft spots get marked and carpentry is agreed before paint starts.',
        },
        {
          title: 'Wash the house',
          desc: 'Low-pressure wash to remove mildew, dirt and chalk. High pressure drives water behind clapboard and is avoided on old wood.',
        },
        {
          title: 'Scrape, sand and contain old paint',
          desc: 'On a pre-1978 house, drop cloths, wet scraping and cleanup keep lead-containing chips off the ground and out of neighboring yards.',
        },
        {
          title: 'Repair, caulk and spot-prime',
          desc: 'Replace rotted wood, fill nail holes and caulk joints at trim and corners. Bare wood gets primer the same day it is exposed.',
        },
        {
          title: 'Prime and paint in two coats',
          desc: 'A full primer coat on heavily repaired areas, then two finish coats of exterior acrylic, working shade to sun to keep wet edges.',
        },
        {
          title: 'Do the trim, rails and porch last',
          desc: 'Windows, doors, balusters and deck boards are painted after siding so drips are caught. Deck surfaces get a floor-rated product.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Malden House',
      intro:
        'Exterior scraping scatters chips into yards that sit a few feet from the neighbors. That is exactly the situation EPA’s rule is written for.',
      permit: RRP_RENTAL,
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Quote in Malden',
      items: [
        'How will ladders or scaffolding be set up on my lot, and do you need access from a neighbor?',
        'Which boards, sills and porch parts will be replaced, and how are they priced?',
        'Is the house pre-1978, and how will lead-safe practices be handled?',
        'How many coats are being applied, and is primer included on bare wood?',
        'What temperature and weather limits will you apply before painting?',
        'How will you protect shrubs, cars and the neighbor’s property?',
        'Is a rear porch included in this quote or separate?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Malden house need exterior repainting?',
      a: 'There is no single number. Sun-exposed walls, shaded damp walls and porches age at different rates, and quality of prep matters as much as the paint. A reasonable habit is a yearly walk-around in spring, with touch-ups to bare spots before moisture gets in.',
    },
    {
      q: 'Can you paint a triple-decker with a rear porch?',
      a: 'Yes, but the porch is its own scope: railings, balusters, stair treads and deck boards each need different prep and products, and height raises setup time. Ask for the porch to be listed separately on the estimate.',
    },
    {
      q: 'The paint on the side of my house facing the neighbor is peeling. Why?',
      a: 'That wall probably stays damp. With little sun and poor airflow between buildings, moisture lingers and weakens the paint bond. Cleaning mildew, repairing any water entry and using a mildew-resistant finish helps, but trimming back plants and fixing the gutter above it matters too.',
    },
    {
      q: 'Is it okay to paint vinyl or aluminum siding on a Malden rental building?',
      a: 'It can be done with proper cleaning, a compatible primer and a paint made for the surface. Dark colors on vinyl can cause warping, so lighter colors near the original shade are safer. Ask the painter what product they use and why.',
    },
    {
      q: 'Does the Malden Historical Commission review exterior paint?',
      a: 'We found no adopted local historic district in Malden that regulates paint color on ordinary houses, but the city’s Historical Commission does review some proposals, such as siding replacement, under its demolition and alteration rules. If your project goes beyond paint on an older building, check with the commission or the building department first.',
    },
    {
      q: 'What month is best to paint the outside of a house near the Fells?',
      a: 'Early fall and late spring tend to be the most forgiving, with moderate temperatures and lower humidity. Wooded hillside lots stay damp longer, so allow extra drying time after rain before painting begins.',
    },
  ],
  links: [
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product types and how they handle freeze-thaw.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on why pre-1978 exteriors need extra care.',
    },
    {
      label: 'Interior painting in Malden',
      href: '/malden/interior-painting',
      note: 'The same buildings from the inside: plaster, trim and shared stairs.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Another dense city with close-set wood-frame houses.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'malden/cabinet-refinishing',
  title: 'Cabinet Refinishing in Malden, MA: Flat and Rental Kitchens',
  description:
    'Kitchen cabinet refinishing in Malden, MA: small two-family kitchens, old oil finishes, door and drawer prep, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Malden',
  lede:
    'Doors, drawer fronts and face frames refinished in place, for the compact kitchens that come with Malden two-families and condos.',
  intro: [
    'A kitchen in a Malden two-family or triple-decker is rarely large. It is often a galley or an L tucked at the back of the flat, with one window, a radiator and cabinets that have been in place far longer than the current owner or tenant. With 27,721 housing units in about 5.1 square miles, space is tight, and the cabinet boxes usually are not the problem. The doors are: grease film, worn finish around the handles and a color that no longer suits the room.',
    'Refinishing keeps the existing boxes and changes the surface. In a small kitchen that matters, because replacement means layout limits, delivery up a narrow stair and days without a working sink. This page covers what makes a cabinet refinish hold up, what to expect in an older Malden kitchen and how to judge whether your cabinets are worth keeping.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Judged for a Malden Kitchen',
      intro: 'The right answer depends on the condition of the boxes and what you want the room to do, not on the finish alone.',
      columns: ['Option', 'What changes', 'Fits a Malden kitchen when', 'Does not fit when'],
      rows: [
        [
          'Refinish (paint or finish existing)',
          'Surface only; boxes, doors and layout stay',
          'Boxes are sound and the layout works for how you cook.',
          'Doors are warped, boxes are water-damaged or the layout is the complaint.',
        ],
        [
          'Reface (new door fronts, veneer on frames)',
          'Door style and frame skin',
          'You want a different door profile and the boxes are in good shape.',
          'The cabinet interior is also worn out.',
        ],
        [
          'Replace',
          'Everything, including layout options',
          'Layout, storage or damage forces a rebuild.',
          'The flat is a rental and the kitchen is functionally fine.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Cabinet Door Between Taking It Off and Hanging It Back',
      steps: [
        {
          title: 'Label, remove and map every door',
          desc: 'Doors, drawer fronts and hinges are numbered so each returns to its own opening, which matters in older kitchens where openings are not identical.',
        },
        {
          title: 'Degrease the surface',
          desc: 'Cooking residue is the main reason paint on kitchen cabinets fails. A strong degreaser and a rinse come before any sanding.',
        },
        {
          title: 'Abrade and fill',
          desc: 'Existing finish is scuff-sanded for grip. Dings, old hardware holes and open grain are filled where the new look calls for it.',
        },
        {
          title: 'Bond, then build',
          desc: 'A bonding primer suited to the old finish goes on first, followed by sanded coats of a hard-curing cabinet enamel.',
        },
        {
          title: 'Cure before reassembly',
          desc: 'Cabinet enamel can feel dry long before it is hard. Stacking doors or rehanging too early leaves fingerprints and stuck edges.',
        },
        {
          title: 'Adjust hinges and reset hardware',
          desc: 'Doors are rehung and leveled, new pulls drilled using a template, and soft-close hardware added if wanted.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems That Show Up in Older Malden Kitchens',
      items: [
        {
          title: 'Oil-based finish under newer coats',
          text: 'Cabinets in older flats may have been painted in oil-based enamel decades ago. New water-based paint needs the right primer, or it can peel off in sheets near the sink.',
        },
        {
          title: 'Cabinets above the range',
          text: 'Heat and cooking vapor collect on the upper doors near the stove. Without thorough degreasing, the new finish fails there first.',
        },
        {
          title: 'Out-of-square openings',
          text: 'Old houses settle, so door gaps vary. Refinishing is the moment to adjust hinges and fix reveals that look uneven.',
        },
        {
          title: 'Radiator heat on adjacent doors',
          text: 'Cabinets next to a radiator or pipe run get repeated heat, and a finish not rated for it can soften or discolor.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is a Malden Kitchen Worth Refinishing? Check These Before You Ask',
      items: [
        'Open and close every door. Do they hang square without sagging?',
        'Check the base cabinet floor under the sink for soft or swollen board.',
        'Look inside drawers for broken glides or bottoms that have dropped.',
        'Press the face frames near the dishwasher or sink; soft wood means water damage.',
        'Decide whether you would change the layout if you could. If yes, refinishing will not fix that.',
        'If you rent out the unit, ask yourself whether a durable finish will last through tenant turnover.',
        'Check whether you want to keep the existing hardware holes or are changing pull style.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Through a Cabinet Job in a Shared House',
      paragraphs: [
        'Refinishing is done mostly off the cabinet boxes. Doors and drawer fronts are taken away or set up in a work area, and the boxes and frames are finished in place. In a flat, the fumes and dust matter to other households in the building, so ventilation and masking of the kitchen opening are part of the plan.',
        'You will have a kitchen without doors for a few days, and the sink and stove usually stay usable. Ask where the doors will be finished, how the area will be protected and when you can load the shelves again, since enamel cures gradually.',
        'If the building is pre-1978 and the work involves sanding old cabinet paint, ask how lead-safe practices apply. The same federal rule that governs walls and trim applies to a painted cabinet in an older house.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Cabinet Work Fits the Malden Year',
      items: [
        {
          title: 'Winter heating months',
          text: 'Heat is on and windows are closed, so ventilation takes planning. Dry indoor air helps enamel cure.',
        },
        {
          title: 'Muggy July and August kitchens',
          text: 'High humidity can slow curing and cloud some finishes. Air conditioning helps keep conditions stable.',
        },
        {
          title: 'Shoulder seasons',
          text: 'Spring and fall give moderate conditions and open windows when needed, which suits most cabinet work.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in my Malden condo be refinished without replacing the boxes?',
      a: 'Yes, if the boxes are structurally sound and the layout works for you. Refinishing changes only the surface, so water damage, sagging shelves and broken drawer hardware are repaired or replaced separately. Check your condo documents before any work that might create dust or odor for neighbors.',
    },
    {
      q: 'Will new paint stick to my old oil-finished cabinets?',
      a: 'It will if the surface is cleaned, abraded and primed with a bonding primer made for the old finish. Skipping those steps is what causes peeling. Ask the painter which primer they plan to use and why.',
    },
    {
      q: 'How long should I stay out of the kitchen after cabinets are refinished?',
      a: 'You can usually use the room soon after the work, but the enamel keeps hardening for days or weeks. Treat doors gently at first and avoid heavy cleaning products until the manufacturer’s cure time has passed.',
    },
    {
      q: 'My landlord wants the kitchen refreshed between tenants. Is cabinet refinishing realistic?',
      a: 'Often, yes, when the cabinets are structurally fine and only the finish is worn. It avoids the cost and downtime of replacement, though it adds drying time compared with painting a wall. Ask for a plan that matches your move-out and move-in dates.',
    },
    {
      q: 'Is it worth refinishing laminate or thermofoil cabinets?',
      a: 'Sometimes, but these are the trickiest surfaces. Thermofoil that is peeling or heat-damaged usually cannot be fixed by painting. Sound laminate can take a bonding primer, but results vary, so ask for a test area before committing.',
    },
    {
      q: 'What should I do with the cabinet hardware in a refinish?',
      a: 'Reuse it if the finish is intact and the style fits. If you change pull size, the old holes are filled and redrilled. Hinges are usually replaced or adjusted so doors close evenly.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller look at the decision and how to weigh it.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'How sheen affects durability and cleaning.',
    },
    {
      label: 'Interior painting in Malden',
      href: '/malden/interior-painting',
      note: 'Walls and trim in the same kitchen, and how the order of work is planned.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your kitchen and attach photos through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'malden/commercial-painting',
  title: 'Commercial Painting in Malden, MA: Storefronts to Offices',
  description:
    'Commercial painters for Malden, MA storefronts, offices, restaurants and mixed-use buildings: after-hours scheduling, durable coatings and tenant turnover.',
  h1: 'Commercial Painting for Malden Businesses and Property Owners',
  lede:
    'Storefronts, offices, restaurants and mixed-use buildings painted on schedules that keep a business open and a space leasable.',
  intro: [
    'Malden’s commercial life clusters around its squares and main streets: Malden Square at Main and Pleasant Streets, Converse Square where Main, Salem and Ferry Streets meet, Oak Grove Square by the Orange Line station, Bellrock Square and Maplewood Square. Many buildings along them have retail or offices at street level and apartments above, which makes painting a coordination job as much as a finishing one.',
    'Add the Orange Line stops at Malden Center and Oak Grove, routes such as U.S. 1, Route 60 and Route 99, and the foot traffic those bring, and the priorities for a business owner become clear: keep the entrance welcoming, finish interiors without losing sales days and use coatings that survive wear and cleaning. This page covers how that works in practice for Malden properties.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Mixed-Use Buildings Along the Squares',
      paragraphs: [
        'A building with a shop below and flats above has two kinds of paint on it. The storefront is a brand surface: it is seen from the sidewalk, ages visibly and affects how the business looks. The upper floors are housing, with different tenants, access and rules. Painters need to handle both without disturbing either, which usually means separate scopes and schedules inside one estimate.',
        'Façades along busy streets pick up exhaust film, salt spray in winter and the abuse of bags, bikes and delivery carts at the base. The lowest few feet of wall and the trim around doors take the most wear, and those are often painted in a tougher, more cleanable coating than the rest of the elevation.',
        'Property owners often ask whether to repaint the whole building or just the storefront. The practical answer depends on the condition of the upper floors, the budget and whether the owner wants a consistent appearance, so a good estimate gives separate prices that can be chosen from.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting an Occupied Malden Space Without Closing It',
      intro: 'The sequence is built around the business, not the paint.',
      steps: [
        {
          title: 'Map the hours and the sensitive areas',
          desc: 'Opening times, deliveries, meal services and quiet periods set when each zone can be worked. Entrances and customer paths are sequenced so one is always open.',
        },
        {
          title: 'Move and cover what stays',
          desc: 'Fixtures, counters and merchandise are shifted and covered. Floors are protected along the working path to the work area.',
        },
        {
          title: 'Prep in the least disruptive window',
          desc: 'Sanding and patching create dust and noise, so they go in early mornings, evenings or closed days where possible.',
        },
        {
          title: 'Use low-odor products where customers return quickly',
          desc: 'Restaurants, clinics and offices benefit from low-odor coatings, which let a space reopen sooner and ease complaints from neighbors.',
        },
        {
          title: 'Finish zone by zone',
          desc: 'Work is split into sections that can be finished and reopened in turn, rather than starting everything at once.',
        },
        {
          title: 'Walk through and punch list',
          desc: 'A final inspection with the owner or manager catches touch-ups before the space returns to full use.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings for Malden Commercial Spaces, by Where They Go',
      columns: ['Space', 'Coating type', 'Why', 'Consideration'],
      rows: [
        [
          'Storefront façade and doors',
          'Exterior acrylic or enamel in a durable sheen',
          'Handles weather, cleaning and wear at the base.',
          'Prep of old metal or wood is half the job.',
        ],
        [
          'Restaurant kitchen and back-of-house',
          'Washable, moisture-resistant epoxy or semi-gloss',
          'Steam, grease and frequent cleaning.',
          'Surfaces must be fully clean and dry before coating.',
        ],
        [
          'Office and waiting areas',
          'Low-odor, low-sheen wall paint',
          'Hides wall flaws and returns to use quickly.',
          'Scuffs at corners and chair rails.',
        ],
        [
          'Corridors and shared stairwells',
          'Scrubbable satin or semi-gloss',
          'Heavy traffic and cleaning.',
          'Coordinate with tenants and building management.',
        ],
        [
          'Warehouse and light industrial areas',
          'Heavy-duty enamel or floor coating',
          'Abrasion, forklifts and washdowns.',
          'Concrete must be dry and properly profiled.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Commercial Painting Needs We See in a City of This Density',
      items: [
        {
          title: 'Re-letting a space after a lease ends',
          text: 'Landlords need a space repainted quickly and neutrally. Scoping walls, trim and ceilings clearly speeds the turnaround.',
        },
        {
          title: 'Façade refresh before a new opening',
          text: 'A new business often wants the storefront painted before it opens. Weather windows and sign installation both influence the timing.',
        },
        {
          title: 'Common areas in multi-unit buildings',
          text: 'Halls and stairs in mixed-use buildings need work scheduled around residents and tenants.',
        },
        {
          title: 'Older buildings and their paint history',
          text: 'Buildings from before 1978 may carry lead paint, which affects scraping and containment even in commercial work.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'When Commercial Work Triggers the Lead Rule',
      intro:
        'The rule is about housing and child-occupied facilities built before 1978, which includes the apartments above a Malden storefront and a daycare in a commercial building.',
      permit: RRP_RENTAL,
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Hiring a Commercial Painter in Malden',
      items: [
        'Which hours and days is the space available, and which areas must stay open?',
        'Does the building include apartments, and does the work cross into them?',
        'Is the building older than 1978, and how will paint disturbance be handled?',
        'What coatings are proposed for floors, kitchens and façades?',
        'How will entrances and customer access be maintained?',
        'Is there a landlord or association whose approval is needed?',
        'Who handles trash, cleanup and punch-list items?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Malden restaurant be repainted without closing?',
      a: 'Sometimes, in sections, and often after hours. Kitchens and dining rooms are done separately where possible, with low-odor products and careful protection of food areas. A short closure may be easier if the whole space needs work, so ask for both options.',
    },
    {
      q: 'Who is responsible for painting a storefront in a leased Malden building?',
      a: 'It depends on the lease. Some leases make the tenant responsible for the interior and the landlord for the exterior, others do not. Check the lease and get written approval from the landlord before starting exterior work or changing the building’s look.',
    },
    {
      q: 'How do we schedule painting in an office that stays open?',
      a: 'The usual approach is to work in zones during evenings or weekends, move furniture in advance and use low-odor paint. Agree on a daily start and finish time, who locks up and where materials are stored.',
    },
    {
      q: 'Does a mixed-use building above a shop need lead-safe work?',
      a: 'If the building was built before 1978 and the work disturbs paint in housing, EPA’s rule applies to paid contractors, including in rental apartments. Ask how the painter handles certification and containment, especially if upper units are occupied.',
    },
    {
      q: 'What coating should we use on a metal storefront door in a salted sidewalk area?',
      a: 'A rust-inhibiting primer and a durable enamel made for metal are typical. Prep matters most: remove loose rust, clean and prime bare steel quickly. Ask the contractor what product system they plan to use.',
    },
    {
      q: 'Can a vacant Malden retail space be painted quickly for a new tenant?',
      a: 'If walls are sound, a neutral repaint can be a short job. The scope depends on patching, ceiling condition and trim, and moving faster is easier when the space is empty. Ask for a scope that matches the lease handover date.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and coating choices in more depth.',
    },
    {
      label: 'Exterior painting in Malden',
      href: '/malden/exterior-painting',
      note: 'Siding and façade prep on close-set buildings.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'Another dense city with mixed-use buildings and busy streets.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share the building type, hours and scope through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const maldenPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const maldenHub: LocalPage = {
  key: 'malden',
  title: 'Painting Contractor in Malden, MA | Mass Painters Pro',
  description:
    'Interior, exterior, cabinet and commercial painting for Malden, MA homes and businesses. See how each service fits the city, then request an estimate.',
  h1: 'Painters Serving Malden, Massachusetts',
  lede:
    'A city of squares, two-families and triple-deckers, with painting needs that vary from block to block.',
  intro: [
    'Malden is a dense Middlesex County city of about 66,000 people, north of the Mystic River and bordered by Melrose, Medford, Everett, Revere and Saugus. Its identity is organized around squares, from Malden Square and Converse Square to Oak Grove, Bellrock, Maplewood and Linden, and the character of the housing changes as you move between them.',
    'This page is the starting point for painting in Malden. It explains how the city’s layout, housing mix and weather shape each type of job, and points you to a page for each service. Mass Painters Pro serves Massachusetts, and you can request a free estimate through the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'How the Shape of Malden Affects a Paint Job',
      paragraphs: [
        'Malden covers about 5.1 square miles and held 27,721 housing units at the 2020 Census, a density that explains much of the work: narrow lots, shared walls and stairs, tall buildings on small footprints and a high share of rentals. Only 47.2% of homes were owner-occupied, so landlords and tenants are as much a part of the picture as homeowners.',
        'The terrain adds variety. The city rises toward Boojum Rock and the Middlesex Fells in the northwest, drains toward the Malden River in the south and is crossed by U.S. 1 and Routes 28, 60 and 99. Wooded hillsides stay damp, open streets take full sun and the winter brings salt and freeze-thaw to everything exposed.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Kinds of Painting Work in Malden, and Where Each Starts',
      items: [
        {
          title: 'Rooms: plaster, woodwork and common hallways',
          text: 'The rooms of two-families and triple-deckers, where prep and lead-safe handling matter most. See the interior painting page.',
        },
        {
          title: 'Exterior: close lot lines and porches',
          text: 'Clapboard, shingles and stacked rear porches on tight lots. See the exterior painting page.',
        },
        {
          title: 'Cabinets: compact flat kitchens',
          text: 'Refinishing in place, instead of ripping out small kitchens. See the cabinet refinishing page.',
        },
        {
          title: 'Commercial: storefronts and mixed-use buildings',
          text: 'Work scheduled around opening hours and tenants. See the commercial painting page.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Neighborhood-by-Neighborhood Look at What Owners Ask About',
      intro: 'Malden’s named areas are a handy way to think about the kind of building you own.',
      items: [
        'Edgeworth, in the southwest, near Everett and Medford: dense blocks and multi-family houses.',
        'Maplewood, planned in 1847 along the old Saugus Branch Railroad with wide streets and maple trees: older houses with mature trees close to the walls.',
        'Bellrock, south-central by the Malden River: mixed housing near Bell Rock Memorial Park.',
        'Malden Center and the West End: apartments, storefronts and transit-driven use around the Orange Line.',
        'Linden, Ferryway, Forestdale and Belmont Hill: neighborhood school areas with mixed single and multi-family housing.',
        'Oak Grove and the Melrose and Saugus edges: a short distance from the Fells and the station.',
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Federal Rule That Touches Most Malden Paint Jobs',
      intro:
        'Malden is an older city, and the federal lead rule is the main regulation affecting how painters work in it.',
      permit: RRP_HUB,
    },
    {
      kind: 'steps',
      heading: 'Planning a Malden Painting Project from First Question to Finished Walls',
      steps: [
        {
          title: 'Decide whether the job is inside, outside or both',
          desc: 'Exterior work is weather-limited, while interior work can run in winter. Many owners schedule outside work in warm months and inside work in the cold ones.',
        },
        {
          title: 'Note the building’s age and tenants',
          desc: 'A pre-1978 building with tenants changes containment, scheduling and notice, so say so when requesting an estimate.',
        },
        {
          title: 'Photograph the problem areas',
          desc: 'Peeling sills, stained ceilings and worn cabinet doors are easier to quote from photos than from description.',
        },
        {
          title: 'Request an estimate through the form',
          desc: 'Describe the rooms, surfaces and timing. The online form is the way to ask for a free estimate.',
        },
        {
          title: 'Compare written scopes, not only totals',
          desc: 'Look for what is included in prep, how many coats, who protects what and what happens on rotted wood.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Malden’s Painting Calendar',
      items: [
        {
          title: 'Spring thaw',
          text: 'Exterior inspection and the start of outdoor painting once surfaces have dried.',
        },
        {
          title: 'Summer in the squares',
          text: 'Peak exterior season and common time for apartment turnovers ahead of September.',
        },
        {
          title: 'September to October before the heat comes on',
          text: 'Stable temperatures, last outdoor window and a good time for stairwells before heat comes on.',
        },
        {
          title: 'Cold months for rooms and cabinets',
          text: 'Interior rooms, cabinets and commercial spaces; exterior planning for spring.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which areas of Malden do you paint in?',
      a: 'Mass Painters Pro serves Massachusetts, and Malden’s neighborhoods, including Edgeworth, Maplewood, Bellrock, Linden, Ferryway, Forestdale and the areas around Malden Center and Oak Grove, are part of what the service pages cover. Use the form to confirm your address.',
    },
    {
      q: 'How do I get a painting estimate for my Malden property?',
      a: 'Fill out the online form on the site with the type of work, the building type and any photos. The form and chat are how requests are made.',
    },
    {
      q: 'Is Malden mostly single-family or multi-family housing?',
      a: 'Census figures show 27,721 housing units on 5.1 square miles with under half owner-occupied, and local listings describe many two-families and triple-deckers in the older, denser areas, with more single-family houses toward the city’s edges. Check your own building’s age and unit count before requesting an estimate.',
    },
    {
      q: 'Does Malden have a historic district that controls paint colors?',
      a: 'We found no adopted local historic district regulating paint on ordinary houses, though the Malden Historical Commission reviews some proposals under the city’s demolition and alteration rules. If you plan more than painting on an older building, ask the commission first.',
    },
    {
      q: 'Why do landlords in Malden need to think about lead rules for painting?',
      a: 'EPA’s Renovation, Repair and Painting Rule applies to paid work disturbing paint in pre-1978 housing, and the homeowner exemption does not cover rented units. In a city where most homes are not owner-occupied, that rule comes up often.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Malden',
      href: '/malden/interior-painting',
      note: 'Plaster, trim, shared stairs and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Malden',
      href: '/malden/exterior-painting',
      note: 'Siding, porches and close lot lines.',
    },
    {
      label: 'Cabinet refinishing in Malden',
      href: '/malden/cabinet-refinishing',
      note: 'Small flat kitchens refinished in place.',
    },
    {
      label: 'Commercial painting in Malden',
      href: '/malden/commercial-painting',
      note: 'Storefronts, offices and mixed-use buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is how to start.',
    },
  ],
};
