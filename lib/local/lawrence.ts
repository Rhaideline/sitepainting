import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LAWRENCE, MA. Research notes.
 * Opened and read: EPA Renovation, Repair and Painting program page
 * (epa.gov/lead/renovation-repair-and-painting-program).
 * Not opened (blocked or unreachable when researched), so used only as
 * "ask the city" guidance and never as a stated rule: Lawrence historic
 * district ordinance, Massachusetts Lead Law pages.
 * Secondary sources: NPS National Register material for the
 * Arlington-Basswood district (89 properties, mostly triple-deckers and other
 * multi-unit housing), Massachusetts Heritage Landscape report (four local
 * historic districts), city-data / Homes.com neighborhood listings.
 */

const RRP_HOMES: PermitFact = {
  authority: 'U.S. EPA Lead Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'Anyone paid to do work that disturbs painted surfaces in a home built before 1978 must be certified, and their workers must be trained as certified renovators or on the job by one, in lead-safe work practices.',
    'The rule covers all firms, sole proprietorships included, and it applies to rental housing as well as owner-occupied homes.',
    'When a tenant’s unit is being worked on, the landlord or property manager is the party responsible for complying.',
    'Homeowners working on their own pre-1978 home are generally not covered by the rule, but the EPA page lists rentals and house flipping for profit as covered.',
    'The EPA page lists Massachusetts among the states that run their own RRP program, so confirm the current state requirements as well.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'U.S. EPA Lead RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'Paid work that disturbs paint in a pre-1978 home or childcare facility is covered by the EPA’s RRP rule, which requires certification and lead-safe work practices.',
    'The EPA says sole proprietors are covered too, so a small contractor gets no exemption.',
    'An owner doing the work personally on a home they live in is generally outside the rule, while rental properties and flips are not.',
    'Massachusetts is on the EPA’s list of states running their own program, so ask any painter what the state version requires.',
  ],
};

const RRP_CHILDCARE: PermitFact = {
  authority: 'U.S. EPA Lead Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'The federal RRP rule is not limited to houses: it names child-occupied facilities built before 1978, including childcare centers and preschools.',
    'Renovation in a pre-1978 childcare building may only be performed by a lead-safe certified renovation firm.',
    'A business owner who rents space for a daycare or preschool in an older Lawrence building should ask the landlord how the rule applies before any repaint that sands or scrapes.',
    'The EPA lists Massachusetts among the authorized states with their own program, so the state’s version governs the paperwork.',
  ],
};

export const lawrenceProfile: CityProfile = {
  slug: 'lawrence',
  county: 'Essex County',
  zips: ['01840', '01841', '01842', '01843'],
  areas: ['Downtown and the mill district', 'Arlington', 'South Common', 'South Lawrence', 'Mount Vernon', 'Prospect Hill', 'the Merrimack River waterfront'],
  housing:
    'Lawrence is a planned 19th-century mill city of roughly 89,000 people, and multifamily buildings outnumber single-family homes. The housing stock is mostly from the 1890s through the 1920s: two- and three-family houses, triple-deckers (less common here than in other Massachusetts mill cities, according to a National Register nomination), Victorian-era frame houses and brick mill buildings. The Arlington-Basswood district alone lists 89 properties, most of them triple-deckers or other multi-unit houses. Lawrence has eight National Register districts and, per a Massachusetts Heritage Landscape report, four local historic districts.',
  ground:
    'The city sits on both banks of the Merrimack River, below the Great Stone Dam, with the Spicket River running through the Arlington side. River-valley air is damp, the south and east faces of tall buildings bake in summer, and dense blocks leave many walls only a few feet from the next house, which limits ladder and lift access and holds moisture on shaded clapboard.',
  landmarks: [
    'Merrimack River and the Great Stone Dam',
    'Lawrence Heritage State Park',
    'Everett Mill and the Ayer Mill clock tower',
    'Lawrence Common and the South Common',
    'Arlington-Basswood Historic District',
    'Prospect Hill',
    'Spicket River',
  ],
  roads: ['Essex Street', 'Broadway', 'Route 28', 'Route 114', 'Route 110', 'Interstate 495'],
  permits: [RRP_HOMES, RRP_CHILDCARE],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'lawrence/interior-painting',
  title: 'Interior Painting in Lawrence, MA: Triple-Deckers & More',
  description:
    'Interior painting for Lawrence MA two- and three-families, triple-deckers and condos: lead-safe prep, plaster repair and trim. Request a free estimate.',
  h1: 'Interior Painting for Lawrence Apartments and Houses',
  lede:
    'Walls, ceilings and woodwork in the two-family and three-decker homes that make up most of Lawrence, with prep matched to a century of old paint.',
  intro: [
    'In Lawrence the typical interior is not a suburban colonial. It is a third-floor apartment with a back stair, a two-family where the owner lives downstairs and rents upstairs, or a flat in a block near the mills. Multifamily buildings outnumber single-family houses here, and most of the stock was put up between the 1890s and the 1920s. That shapes how an interior paint job goes: high ceilings, plaster that has been patched many times, woodwork painted over so often that the profiles have softened, and a shared entry that has to stay usable.',
    'This page is about the inside of those homes. It covers what the surfaces are, what the prep involves, and how to plan the work when a tenant, a landlord or a neighbor is in the building too.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Inside a Lawrence Flat Built Around 1910',
      paragraphs: [
        'A house from the mill-city building boom was built to be rented or shared. Rooms tend to be arranged in a line, with a kitchen at the back, a front parlor and bedrooms between. Ceilings often run high, which means a painter needs real staging rather than a short stepladder, and the walls above the chair rail are the hardest to reach cleanly.',
        'Behind the paint is usually plaster over wood lath. Plaster cracks along the lath lines, sags where moisture got in, and has often been covered with a layer of wallpaper, then a layer of paint, then another. Skim-coating and patching come before any color, because a glossy new coat on a crazed wall makes every flaw show.',
        'The woodwork is the other half of the story. Window casings, baseboards, picture rails and doors in these buildings have been brushed over for decades. We talk through whether to strip down, fill and sand smooth, or simply clean and recoat, because each choice changes the finish and the number of days the unit is torn up.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Federal Lead-Safe Rule for Paid Work on Pre-1978 Homes',
      intro:
        'Nearly everything built in Lawrence before the 1920s is covered by this. It matters most when you are a landlord paying a contractor to repaint an occupied unit.',
      permit: RRP_HOMES,
    },
    {
      kind: 'steps',
      heading: 'Order of Work in an Occupied Lawrence Apartment',
      intro: 'A sequence that keeps a family or tenant living in the unit while the painting happens.',
      steps: [
        {
          title: 'Walk the unit with whoever lives there',
          desc: 'Rooms that must stay usable, such as a child’s bedroom or the kitchen, get scheduled last or first depending on the household. Furniture is pulled to the center and covered.',
        },
        {
          title: 'Test what you are sanding',
          desc: 'In a pre-1978 unit, assume old coatings may contain lead until a test says otherwise, and plan containment, wet methods and clean-up accordingly.',
        },
        {
          title: 'Repair before paint',
          desc: 'Cracks, nail pops, water stains and failed wallpaper adhesive are fixed and primed. Stain-blocking primer goes over old leaks so they do not come back through.',
        },
        {
          title: 'Ceilings, then walls, then woodwork',
          desc: 'Working top down keeps drips off finished surfaces. Doors and trim come last, with time between coats so they cure before being touched.',
        },
        {
          title: 'Final walk and touch-up',
          desc: 'Light is checked at different times of day, since a long hallway with one window shows roller marks that a bright room hides.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems Lawrence Interiors Run Into',
      items: [
        {
          title: 'Back-stair and shared-entry walls',
          text: 'Common stairs take scuffs from bikes, strollers and groceries. A scrubbable satin on the lower half holds up better than flat.',
        },
        {
          title: 'Old-building radiator heat near fresh paint',
          text: 'Many older buildings still have radiators. Paint near them yellows and flakes, so a heat-tolerant enamel is worth specifying on the radiators themselves.',
        },
        {
          title: 'Steam in the interior bath',
          text: 'Interior baths in these floor plans hold steam. Without a working fan, even good bathroom paint mildews, and a painter should say so instead of just recoating.',
        },
        {
          title: 'Water stains from the unit above',
          text: 'In a three-decker a leak upstairs shows on your ceiling. The source is fixed first, then the stain is sealed and the ceiling repainted.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Room in an Older Lawrence Home',
      columns: ['Surface', 'Finish to consider', 'Why it suits an older unit'],
      rows: [
        ['Ceilings with patched plaster', 'Flat, tinted white', 'Hides uneven skim coats and repairs under raking light.'],
        ['Living and bedroom walls', 'Eggshell or matte', 'Forgiving on walls that are not perfectly flat.'],
        ['Kitchen and bath walls', 'Satin', 'Wipes clean and tolerates steam better than flat.'],
        ['Trim, doors and casings', 'Semi-gloss or satin enamel', 'Stands up to hands and cleaning and shows the profile of old moldings.'],
        ['Stair risers and rails', 'Durable enamel', 'Takes constant contact and needs a hard, cleanable film.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire for a Lawrence Unit',
      intro: 'Questions a landlord or owner-occupant should have answered in writing.',
      items: [
        'Was the building built before 1978, and how will the contractor handle lead-safe work practices?',
        'Who is responsible for moving furniture, and how are tenants’ belongings protected?',
        'Does the estimate list plaster repair, priming and number of coats, or only “paint”?',
        'How will the shared hallway and stairs be protected during the job?',
        'What is the plan if the work uncovers water damage or wallpaper under paint?',
        'How many days will each room be unusable?',
        'Who will be in the home each day?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I stay in my third-floor Lawrence apartment while it is being painted?',
      a: 'Usually, yes, with planning. Painters can work room by room and keep the kitchen and a bedroom usable until the end. Sanding old paint is the part that calls for more care, so ask how dust will be contained and cleaned up before you decide.',
    },
    {
      q: 'Does a landlord in Lawrence have to use a lead-safe contractor to repaint a rental?',
      a: 'For paid work that disturbs paint in a rental built before 1978, the federal RRP rule applies, according to the EPA program page, and the landlord or property manager is responsible for compliance. Ask any contractor for their certification and how they will follow lead-safe practices.',
    },
    {
      q: 'Why does fresh paint on my old plaster ceiling show cracks again?',
      a: 'Plaster over lath moves with humidity and building settling. If cracks are only painted over, they reopen. Proper repair means cutting out loose material, taping or skimming, and priming before the finish coat, and even then very old ceilings can crack again.',
    },
    {
      q: 'Is it worth stripping the woodwork in an old Lawrence two-family?',
      a: 'It depends on how many layers there are. If the profiles are still crisp, careful sanding and filling often gives a good result. If the detail is buried, stripping can reveal it, but it is slower and in a pre-1978 home it brings the lead question forward. A painter should show you a test area first.',
    },
    {
      q: 'What paint works on steam radiators in an older Lawrence building?',
      a: 'Ask for a heat-rated enamel made for radiators, applied over a clean, lightly scuffed surface. Ordinary wall paint can yellow or peel when the radiator is hot.',
    },
    {
      q: 'How do I paint a hallway shared by two or three units in Lawrence?',
      a: 'Agree on the plan with the other owners or tenants first: which days, which colors and who pays. A scrubbable satin on the lower half of the wall and a clearly marked drying time on the stairs avoid most disputes.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Lawrence triple-deckers and clapboard',
      href: '/lawrence/exterior-painting',
      note: 'The outside of the same buildings, with a river-valley weather plan.',
    },
    {
      label: 'Kitchen cabinet refinishing in Lawrence',
      href: '/lawrence/cabinet-refinishing',
      note: 'The room that usually gets painted along with the walls.',
    },
    {
      label: 'Interior painting in Methuen',
      href: '/methuen/interior-painting',
      note: 'Next door to Arlington, with more single-family homes.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what pre-1978 paint means for a project.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe the unit and the rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'lawrence/exterior-painting',
  title: 'Exterior House Painting in Lawrence, MA',
  description:
    'Exterior painting for Lawrence MA clapboard, shingle and brick-trimmed houses along the Merrimack: scraping, priming and season planning. Free estimate.',
  h1: 'Exterior Painting in Lawrence, Massachusetts',
  lede:
    'Siding, trim, porches and railings on river-valley houses that sit close together, face the weather and are mostly a century old or more.',
  intro: [
    'An exterior in Lawrence is painted under unusual conditions. The houses stand on both banks of the Merrimack, below the Great Stone Dam, and the river air keeps shaded walls damp long after rain. Lots are narrow, so a wall may be six or eight feet from the neighbor’s, with no room for a ladder to stand straight. Many of the buildings are two- and three-families with porches stacked three high.',
    'Those conditions decide how long a paint job lasts and what it costs to do properly. This page walks through what the outside of a Lawrence house faces and what a sound exterior project should include.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for the Merrimack Valley',
      intro: 'Paint cures only inside a temperature and moisture range, and Lawrence has a short stretch where both are right.',
      items: [
        {
          title: 'Late April to May',
          text: 'Surfaces are drying out after winter. Wood needs to read dry before primer goes on, and cold nights can still stall latex.',
        },
        {
          title: 'June to mid-September',
          text: 'The main painting window. Work the shaded sides in the heat of the day and the sun-baked sides early, so paint does not skin over too fast.',
        },
        {
          title: 'Late September to October',
          text: 'Cooler and often drier, but morning dew on river-side walls delays the start. Watch dew point, not just the daytime high.',
        },
        {
          title: 'Deep winter, December through March',
          text: 'Not a time for exterior coating. Use it to get estimates, choose colors and schedule spring work.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why River-Valley Dampness Peels Paint',
      paragraphs: [
        'Moisture is the main enemy of exterior paint here. Walls in the shade of a taller neighbor stay wet, and wood that holds moisture swells and shrinks with each freeze and thaw. Paint that was applied over damp or dirty clapboard lets go in sheets, usually first on the north side, near gutters and below porch roofs.',
        'Mildew follows damp. A gray or black film on the shaded wall often needs washing and a mildew treatment before any coating, or it comes back through the new paint within a season or two.',
        'Dense blocks add another factor. When houses are close together, there is little air movement between them, and a downspout that dumps beside a foundation can soak a lower wall year after year. A painter can spot these patterns, but the fix may be a gutter or a downspout extension rather than more paint.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Lawrence Houses',
      intro: 'Each surface needs a different preparation and holds paint differently.',
      columns: ['Surface', 'What to expect', 'Prep that matters'],
      rows: [
        ['Wood clapboard', 'The original siding on much of the older stock; paint builds up in layers', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints'],
        ['Wood shingles', 'Common on gables and porch fronts', 'Brush into the texture; spraying can leave bare patches'],
        ['Aluminum or vinyl over old wood', 'Added to many buildings in the mid-century', 'Vinyl needs special color limits; aluminum needs a bonding primer'],
        ['Brick or brownstone details', 'Accent bands, sills and foundations', 'Masonry paint only if the surface is sound; repair mortar first'],
        ['Porch decking and railings', 'The first things to fail', 'Fresh porch-grade enamel on sanded, primed wood'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Three-Decker and Two-Family Problems',
      items: [
        {
          title: 'Stacked porches',
          text: 'Three levels of porch means three levels of railings, spindles, posts and ceilings to prep. Scaffolding or lifts often cost as much time as the painting.',
        },
        {
          title: 'Shared walls and tight setbacks',
          text: 'With little space between buildings, drop cloths and shields protect the neighbor’s windows, cars and siding. Ask who is responsible for any overspray.',
        },
        {
          title: 'Owner and tenant coordination',
          text: 'Painting windows shut and blocking porch access affects every unit. A written schedule that gives tenants notice avoids conflict.',
        },
        {
          title: 'Decades of layered paint',
          text: 'Old buildings may carry many coats. Scraping disturbs them, and if the house was built before 1978 the lead-safe rules apply to paid work.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What an Exterior Job Should Include',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Pressure or soft washing removes dirt and mildew, and the wall then needs a dry spell before anything is applied.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off, rotted boards are replaced or filled, and any glazing putty that has failed on window sashes is redone.',
        },
        {
          title: 'Prime bare spots',
          desc: 'Raw wood gets a primer suited to the substrate. Bleeding knots and old stains need a stain-blocking primer.',
        },
        {
          title: 'Caulk what moves',
          desc: 'Joints around trim and windows are sealed with flexible exterior caulk, not rigid filler.',
        },
        {
          title: 'Two finish coats',
          desc: 'The finish is brushed or rolled and back-brushed where needed, with the manufacturer’s recoat time respected between coats.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Lawrence Exterior Bid',
      items: [
        'Does the estimate describe the scraping and priming, or just the color?',
        'How will scaffolding or a lift be set up on a lot with a neighbor six feet away?',
        'Is the house inside one of the city’s local historic districts, such as Prospect Hill, where exterior changes may need approval before work?',
        'What is the plan for porches that tenants use every day?',
        'How is lead-safe work handled if the paint dates before 1978?',
        'What happens if rain or dew stops work for a few days?',
        'How are neighboring cars and windows protected?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best month to paint a house exterior in Lawrence?',
      a: 'Late spring through early fall gives the most reliable conditions, with June through September the core window. The key is a stretch of dry days and nights above the paint’s minimum application temperature, so a good painter watches the forecast rather than the calendar.',
    },
    {
      q: 'Why does the paint on the north side of my Lawrence house peel first?',
      a: 'That wall gets little sun, so it stays damp. Moisture working through the wood lifts the coating from behind. Washing, drying, priming and fixing the source of the water, such as a leaking gutter, are what stop a repeat.',
    },
    {
      q: 'Do I need approval to repaint my house in a Lawrence historic district?',
      a: 'Lawrence has local historic districts, and Prospect Hill has its own district commission, so the first step is asking the city’s planning office whether your address is inside one and whether a color or material change needs a certificate. Many commissions treat ordinary repainting differently from replacing siding, but check before buying paint.',
    },
    {
      q: 'Can you paint around tenants on a three-decker without blocking their porch?',
      a: 'Usually, with phasing. Porches can be done one level at a time, with dry-time signs and a schedule shared in advance. It lengthens the job but keeps the units usable.',
    },
    {
      q: 'Is vinyl siding on my Lawrence two-family paintable?',
      a: 'Sometimes. Vinyl can warp if painted a dark color because it absorbs heat, so paint makers specify a color range. Faded vinyl in a light-to-medium tone can be repainted with a vinyl-safe paint after cleaning.',
    },
    {
      q: 'How do I deal with mildew on the shaded wall facing my neighbor’s house?',
      a: 'Wash with a mildew-killing solution, rinse, let it dry fully, then prime and coat. If the wall never gets light or air, expect the mildew to return sooner and consider trimming back vegetation or fixing drainage.',
    },
  ],
  links: [
    {
      label: 'Interior painting for Lawrence apartments',
      href: '/lawrence/interior-painting',
      note: 'The inside work that often follows a porch and trim repaint.',
    },
    {
      label: 'Lawrence painting overview',
      href: '/lawrence',
      note: 'All four services in one place for this city.',
    },
    {
      label: 'Exterior painting in Haverhill',
      href: '/haverhill/exterior-painting',
      note: 'Also on the Merrimack, with a similar damp-wall problem.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How different coatings handle freeze and thaw.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'lawrence/cabinet-refinishing',
  title: 'Cabinet Refinishing in Lawrence, MA',
  description:
    'Kitchen cabinet refinishing for Lawrence MA flats and two-families: old wood boxes, galley layouts, degreasing, bonding primer and hardware choices.',
  h1: 'Kitchen Cabinet Refinishing in Lawrence',
  lede:
    'Painted and refinished cabinets for the small, hard-worked kitchens in Lawrence’s older flats, two-families and condo conversions.',
  intro: [
    'Kitchens in a Lawrence triple-decker are rarely large. A galley or an L-shape tucked at the back of the unit, a window onto the rear porch and a run of cabinets that may date from the 1950s or 1960s is a common picture. The boxes are often solid and the layout works, but the doors are worn, the finish has gone sticky near the stove and the color is tired.',
    'Refinishing keeps the cabinet boxes you have and changes the surface. For an owner who lives in one unit and rents the others, or a landlord turning a unit over, it is a way to refresh a kitchen without gutting it. Below is what the work involves and how to decide whether it fits your kitchen.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Lawrence Kitchen Decision',
      columns: ['Option', 'Best when', 'Watch for'],
      rows: [
        ['Refinish (paint or finish the existing doors and boxes)', 'The boxes are solid, the layout works and doors are intact', 'Warped doors, water damage under the sink, particleboard that has swollen'],
        ['Reface (new doors over the old boxes)', 'You want a new door style and the boxes are sound', 'Costs more than refinishing and still leaves old interiors'],
        ['Replace', 'The layout is wrong or the boxes have failed', 'Walls and floors in old buildings are rarely square, so fitting new cabinets can reveal repairs'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Kitchens in Older Lawrence Buildings Are Made Of',
      paragraphs: [
        'Cabinets in homes of this age fall into a few groups. Older built-in wood cabinets, sometimes with beadboard or flat-panel doors, were often painted many times. Mid-century metal or plywood boxes show up in some kitchens. Later laminate or thermofoil doors appear where an owner updated in the 1980s or 1990s.',
        'Each calls for a different process. Solid wood takes paint well after a good sand. Laminate and thermofoil need a bonding primer made for slick surfaces, and a thermofoil door that is already peeling is a candidate for replacement instead. Metal needs rust treatment before anything else.',
        'In small kitchens, color matters more than usual. A galley kitchen with one window usually looks bigger in a light, warm tone, while dark cabinets suit a space with good natural light and a longer wall.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Refinishing Is Done, Door by Door',
      steps: [
        {
          title: 'Number, remove and label',
          desc: 'Doors and drawer fronts come off and are numbered so each goes back in its own opening. Hinges and pulls are bagged by position.',
        },
        {
          title: 'Degrease heavily',
          desc: 'Cooking residue that has built up over decades is what makes new paint fail. Cabinets near the range get the most attention.',
        },
        {
          title: 'Sand, repair and fill',
          desc: 'Old finish is scuffed, dents and old hardware holes are filled, and rough edges are smoothed.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'Primer chosen for the specific surface, whether wood, laminate or metal, locks the new coating to the old one.',
        },
        {
          title: 'Spray or brush the finish',
          desc: 'A hard-wearing cabinet enamel goes on in thin coats with time to cure between them.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Hardware goes back on, doors are lined up and soft-close or new hinges are installed if they were chosen.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Issues That Come Up in Lawrence Kitchens',
      items: [
        {
          title: 'Greasy buildup near the stove',
          text: 'Old kitchens without a strong range hood coat the upper cabinets in a film. It is cleaned off before any primer.',
        },
        {
          title: 'Warped or swollen bottoms',
          text: 'Water from a sink leak swells the cabinet floor. Painting hides it for a while, but it is usually better to repair or replace that box.',
        },
        {
          title: 'Out-of-square walls',
          text: 'In old buildings, doors that were hung to fit a crooked opening show gaps when repainted. Hinge adjustment can help.',
        },
        {
          title: 'Rental turnover timing',
          text: 'A landlord between tenants has a short window. Doors can be refinished off site while the boxes are done in place.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Refinishing Starts',
      items: [
        'Take photos of the kitchen and count the number of doors and drawer fronts.',
        'Decide whether you are keeping the hardware or buying new pulls, and check the existing hole spacing.',
        'Ask how long the kitchen will be without doors and whether you will have somewhere to put dishes.',
        'Choose a finish level: satin hides fingerprints better than gloss.',
        'Ask about cure time, since a finish that is dry to the touch may take weeks to harden fully.',
        'If the building was built before 1978, ask how old paint on the boxes will be handled.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around the Year',
      items: [
        {
          title: 'Cold months in a closed-up kitchen',
          text: 'Closed windows make it harder to ventilate, so plan for fans and for a spray area off site if possible.',
        },
        {
          title: 'Shoulder seasons for curing',
          text: 'Moderate humidity helps finishes cure well, and open windows help with fumes.',
        },
        {
          title: 'Humid July kitchens',
          text: 'High humidity slows curing, so air conditioning or a dehumidifier helps.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the cabinets in my Lawrence triple-decker be painted without removing them?',
      a: 'The boxes stay in place. Doors and drawer fronts are usually taken off and sprayed or brushed in a controlled area, then rehung. Painting everything in place is possible but gives a rougher result.',
    },
    {
      q: 'Is it worth refinishing 1960s cabinets in a small Lawrence kitchen?',
      a: 'If the boxes are sturdy and the layout works, often yes. Replacing in a small kitchen can cost much more than the refinish, and old solid boxes can be better built than some new ones. If the interiors are damaged or the layout is the problem, replacement may be the better choice.',
    },
    {
      q: 'Will paint stick to laminate or thermofoil cabinet doors?',
      a: 'With the right preparation, yes. A deglossing step and a primer made for slick surfaces are essential. Thermofoil that is lifting at the edges generally cannot be saved and the door may need replacing.',
    },
    {
      q: 'How long do refinished cabinets last in a rental kitchen?',
      a: 'It depends on prep, product and use. A hard cabinet enamel on well-prepared surfaces can last for years, but heavy use in a rental will show wear around handles and the stove sooner. Ask about touch-up options.',
    },
    {
      q: 'Can I change the color from dark to white in a galley kitchen?',
      a: 'Yes, though going from dark to light usually takes a good primer and sometimes an extra coat. Light colors show dirt and cooking splatter more, so a washable satin is a practical choice.',
    },
    {
      q: 'What do I do with my dishes while the doors are off?',
      a: 'Plan to box up what is in the upper cabinets and keep a small set for daily use. Ask your painter for a day-by-day schedule so you know when the kitchen is usable again.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lawrence',
      href: '/lawrence/interior-painting',
      note: 'Walls and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Andover',
      href: '/andover/cabinet-refinishing',
      note: 'Larger kitchens in a neighboring town, with different layouts.',
    },
    {
      label: 'Cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper look at the refinish-or-replace decision.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and door counts through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'lawrence/commercial-painting',
  title: 'Commercial Painting in Lawrence, MA',
  description:
    'Commercial painting in Lawrence MA: storefronts on Essex Street and Broadway, mill-building offices, shops and daycares, scheduled around open hours.',
  h1: 'Commercial Painting for Lawrence Businesses',
  lede:
    'Storefronts, offices, restaurants and converted mill space, painted around business hours and the way each building is actually used.',
  intro: [
    'Lawrence has a working downtown: storefronts along Essex Street and Broadway, offices and shops in converted mill buildings near the Merrimack, and small businesses spread through the neighborhoods. The city’s buildings are old, and many commercial spaces occupy ground floors of brick blocks with apartments above, or large open floors left by the textile mills.',
    'A painting project in these places is different from a residential one. Customers walk in, tenants live upstairs, and a landlord has to deal with a vacancy clock. This page looks at the work from the point of view of a business owner or property manager in Lawrence.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Planning a Repaint Without Closing the Doors',
      intro: 'Questions to answer before a crew arrives.',
      items: [
        'Which hours can the space be used for painting: evenings, early mornings, a closed day?',
        'Which areas can be closed off in phases while the rest stays open?',
        'What is the odor policy for a restaurant, clinic or shop with customers close by?',
        'Does the landlord or the tenant approve colors?',
        'Is there a lease clause on returning the space in its original color?',
        'Are any surfaces special, such as exposed brick, tin ceilings or industrial steel?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You See Around Lawrence',
      items: [
        {
          title: 'Brick blocks with ground-floor shops',
          text: 'Interiors usually mean plaster walls, tin or plaster ceilings and a storefront facade that needs its own preparation.',
        },
        {
          title: 'Converted mill space',
          text: 'High ceilings, brick walls, exposed beams and large windows. Lifts or scaffolds are common, and exposed ceilings often call for spray application.',
        },
        {
          title: 'Small offices and clinics',
          text: 'Smaller rooms where low-odor, quick-dry products matter because staff or patients are close by.',
        },
        {
          title: 'Restaurants and food service',
          text: 'Kitchens and dining rooms need washable, moisture-resistant coatings and a plan for health inspections.',
        },
        {
          title: 'Daycares and preschools',
          text: 'Older buildings used for childcare carry extra obligations when paint is disturbed.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Childcare and Preschool Spaces in Pre-1978 Buildings',
      intro:
        'Lawrence has many older buildings used for services that include children. Painting in one is covered by a separate federal rule.',
      permit: RRP_CHILDCARE,
    },
    {
      kind: 'steps',
      heading: 'A Phased Schedule for an Occupied Commercial Space',
      steps: [
        {
          title: 'Site walk with the manager',
          desc: 'We note foot traffic, deliveries, security and what must stay accessible, and mark the surfaces that will be painted.',
        },
        {
          title: 'Phase the areas',
          desc: 'The space is divided into zones so that work moves through it while the business keeps running elsewhere.',
        },
        {
          title: 'Protect fixtures and inventory',
          desc: 'Counters, shelving, equipment and stock are covered or moved, and floors are protected.',
        },
        {
          title: 'Work after hours where needed',
          desc: 'Loud or smelly steps, like sanding and spraying, are placed in evening or weekend windows.',
        },
        {
          title: 'Hand back clean',
          desc: 'Each zone is cleaned, checked and reopened before the next one starts.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Commercial Surface',
      columns: ['Surface', 'Typical coating', 'Reason'],
      rows: [
        ['Customer-area walls', 'Low-odor satin or eggshell', 'Cleans easily and does not linger in the air'],
        ['Exposed ceilings and ductwork', 'Sprayed flat coating', 'Covers uneven surfaces quickly'],
        ['Metal doors and rails', 'Direct-to-metal enamel', 'Handles wear and hand contact'],
        ['Kitchen and prep areas', 'Washable, moisture-resistant finish', 'Withstands steam and cleaning chemicals'],
        ['Exterior storefront trim', 'Exterior-grade enamel', 'Must stand up to weather and be easy to touch up'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Storefronts and the Street Face',
      paragraphs: [
        'For a business on Essex Street, Broadway or another commercial street, the front is part of how customers find you. Peeling trim, a faded cornice or tired window frames are noticeable. Exterior work on a storefront is mostly about trim, cornices, doors and window frames, and it is timed for dry weather and opening hours.',
        'If your building is inside a local historic district, ask the city’s planning office whether exterior color or material changes need approval before ordering paint or signs.',
        'Property managers with several units should consider painting the common stairwell and entry at the same time, so the building looks consistent and the work happens once.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a shop on Essex Street stay open during a painting project?',
      a: 'Often yes, if the work is phased and loud or smelly steps happen after hours. The painter and the owner should agree on zones, hours and where customers can walk.',
    },
    {
      q: 'What is the right way to paint exposed brick in a Lawrence mill building?',
      a: 'First decide whether to paint it at all, since paint on brick is difficult to remove later. If the brick is sound and you want a uniform look, a breathable masonry coating over cleaned, repaired brick is used. If moisture is coming through, fix that first.',
    },
    {
      q: 'Who decides the paint color in a leased Lawrence storefront?',
      a: 'Check the lease. Many landlords require approval of colors and sometimes require the space to be returned to a neutral tone. Get approval in writing before ordering paint.',
    },
    {
      q: 'Does a daycare in an older Lawrence building need special painting practices?',
      a: 'The EPA’s RRP rule covers child-occupied facilities built before 1978, and renovation in those buildings is performed by a lead-safe certified firm, according to the EPA page. The owner or landlord should ask how the rule applies to the planned work.',
    },
    {
      q: 'How do I keep paint fumes from bothering customers?',
      a: 'Choose low-odor products, schedule strong-smelling steps outside opening hours and run fans or air movers. A restaurant should ask about a cure time before food service resumes.',
    },
    {
      q: 'Can a landlord paint hallways and stairwells in a mixed-use building all at once?',
      a: 'Yes, and it often saves time. Tell tenants the dates, keep one stair open when possible and post wet-paint signs.',
    },
  ],
  links: [
    {
      label: 'Commercial painting in Methuen',
      href: '/methuen/commercial-painting',
      note: 'Neighboring business districts with larger lots and newer buildings.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners and managers.',
    },
    {
      label: 'Exterior painting in Lawrence',
      href: '/lawrence/exterior-painting',
      note: 'Weather and siding notes for the outside of a building.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and the hours it is open.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const lawrencePages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const lawrenceHub: LocalPage = {
  key: 'lawrence',
  title: 'Painters in Lawrence, MA: Interior to Commercial',
  description:
    'Painting in Lawrence MA: interior, exterior, cabinet refinishing and commercial work for a mill city of triple-deckers, two-families and brick blocks.',
  h1: 'Painting in Lawrence, Massachusetts',
  lede:
    'A city built in the 1800s around the Merrimack mills, with housing and storefronts that ask for a different approach than a suburban repaint.',
  intro: [
    'Lawrence was planned as a mill city, and it still looks like one. Rows of two- and three-family houses climb away from the river, brick mill buildings stand along the water, and the neighborhoods, including Arlington, South Lawrence, Mount Vernon and Prospect Hill, each have their own character. Roughly 89,000 people live here, and multifamily buildings outnumber single-family homes.',
    'That mix shapes every painting job. Landlords and owner-occupants both end up weighing the same things: building age, shared walls, tenants and owners, old paint and tight lots all enter the picture. This page gives an overview of how painting works in Lawrence and points to the page for each service. Neighbors in Methuen, Andover and North Andover live in a different mix of housing, which is why this city gets its own plan. Think of the four service pages as chapters: pick the one that matches the part of the building you want painted, then use the estimate form to describe the whole property so the crew arrives with the right access gear, protection and schedule.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Services, Seen Through Lawrence Buildings',
      items: [
        {
          title: 'Interior: plaster, trim and shared stairs',
          text: 'Old flats with high ceilings and layered woodwork. See the interior painting page for the prep sequence.',
        },
        {
          title: 'Exterior: river damp and tight lots',
          text: 'Clapboard, stacked porches and shade that holds moisture. The exterior page covers the season calendar.',
        },
        {
          title: 'Cabinets: small kitchens, solid boxes',
          text: 'Galley and L-shaped layouts where refinishing often makes more sense than replacing.',
        },
        {
          title: 'Commercial: storefronts and mill space',
          text: 'Phased work for shops, offices and food service that stay open.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Sets Lawrence Apart From a Suburban Town',
      paragraphs: [
        'Most Massachusetts painting advice assumes a single-family house with a yard. In Lawrence, multifamily buildings outnumber single-family homes, so many jobs involve several households: an owner downstairs, tenants above, a shared entry and a neighbor close enough to touch.',
        'The stock is also old. A National Register nomination notes that the triple-decker is less common in Lawrence than in some other mill cities, but two- and three-family houses and multi-unit buildings still dominate. The Arlington-Basswood district alone lists 89 properties, most of them triple-deckers or other multi-unit housing.',
        'Lawrence has eight National Register districts, and a Massachusetts Heritage Landscape report counts four local historic districts. Whether your address is in one of them can matter for exterior changes, so confirm with the city before work begins.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Starting a Painting Project in Lawrence',
      steps: [
        {
          title: 'Decide what the building is',
          desc: 'Owner-occupied two-family, investment property, storefront or mixed-use block. The answer sets who signs off, who lives with the work and who pays.',
        },
        {
          title: 'Find out when it was built',
          desc: 'Pre-1978 buildings bring lead-safe rules for paid work. Most of Lawrence falls in that group.',
        },
        {
          title: 'Check for a historic district',
          desc: 'Ask the city’s planning office whether your street is in a local district.',
        },
        {
          title: 'Describe the job in the estimate form',
          desc: 'Rooms, surfaces, number of units and access help produce an estimate that fits.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work on Pre-1978 Buildings',
      intro: 'The one rule that touches almost every older Lawrence painting job.',
      permit: RRP_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Questions Lawrence Owners and Landlords Should Ask',
      items: [
        'How will the contractor handle old paint if the building predates 1978?',
        'Who communicates with tenants about dates and access?',
        'Is the estimate itemized by unit, room or surface?',
        'What is the plan for shared stairs, porches and entries?',
        'Is the building in a local historic district?',
        'What happens if repairs turn up behind old paint?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Which Work Fits Which Part of the Year',
      items: [
        {
          title: 'Spring thaw checkup',
          text: 'Exterior inspection after winter, and the start of the outdoor window once surfaces are dry.',
        },
        {
          title: 'Summer outdoor push',
          text: 'Prime time for exterior and porch work; interiors can go on whenever windows can be opened.',
        },
        {
          title: 'Early fall second window',
          text: 'A second exterior window, then a shift to interior and cabinet work.',
        },
        {
          title: 'Indoor-work winter months',
          text: 'Best for interiors, cabinets and commercial work that does not depend on weather.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What does painting a three-family house in Lawrence involve compared with a single-family home?',
      a: 'More coordination. There are more people to schedule around, shared stairs and porches to protect and often a larger exterior with several levels. The estimate should be clear about which units and areas are covered.',
    },
    {
      q: 'Which Lawrence neighborhoods have the oldest houses?',
      a: 'Much of the city dates from the late 1800s and early 1900s because of the mill-era growth. Arlington-Basswood is a documented National Register district of triple-deckers and multi-unit houses, and Prospect Hill has its own historic district.',
    },
    {
      q: 'Should I paint inside or outside first on an old Lawrence house?',
      a: 'Exterior work depends on weather, so do it in the warm months, and use the colder months for interiors. If the interior has water damage from an exterior problem, fix the exterior first.',
    },
    {
      q: 'How do I get a painting estimate for my Lawrence property?',
      a: 'Use the free estimate form on the site. Describe the property, the number of units, which surfaces you want painted and any access issues.',
    },
    {
      q: 'Does Lawrence have rules that affect repainting my building?',
      a: 'The federal lead-safe rule affects paid work in pre-1978 housing, and local historic districts may regulate exterior changes. Ask the city’s planning office about your address.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lawrence',
      href: '/lawrence/interior-painting',
      note: 'Plaster, trim and shared hallways.',
    },
    {
      label: 'Exterior painting in Lawrence',
      href: '/lawrence/exterior-painting',
      note: 'River-valley weather and multi-level porches.',
    },
    {
      label: 'Cabinet refinishing in Lawrence',
      href: '/lawrence/cabinet-refinishing',
      note: 'Small kitchens in older buildings.',
    },
    {
      label: 'Commercial painting in Lawrence',
      href: '/lawrence/commercial-painting',
      note: 'Storefronts, offices and mill-building space.',
    },
    {
      label: 'Painting in nearby Andover',
      href: '/andover',
      note: 'The suburban side of the Merrimack Valley.',
    },
  ],
};
