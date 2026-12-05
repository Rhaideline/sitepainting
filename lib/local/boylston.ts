import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BOYLSTON, MA — painting content.
 *
 * Sources opened for this town:
 *  - Boylston Master Plan, Cultural & Historical Resources chapter (CMRPC, 2022):
 *    cmrpc.org/boylston-master-plan-historical-and-cultural-chapter. Source of the
 *    local historic district facts (Boylston Center, 1979, 21 properties, Historic
 *    District Commission under M.G.L. c. 40C), the National Register / Landmark
 *    listings, the reservoir history, Morningdale and the settlement timeline.
 *  - Wikipedia, Boylston, Massachusetts: ZIP 01505, Worcester County, 19.7 sq mi,
 *    Wachusett Reservoir about 5,000 acres in the northwest, predominantly
 *    residential, population 4,849 (2020), Tower Hill Botanic Garden.
 *  - Town of Boylston site (via search result): the town is crossed by Routes 70
 *    and 140. boylston-ma.gov itself refused automated fetches, so no permit box
 *    quotes it.
 * No median year built was found for the town, so none is stated.
 */

const HISTORIC_DISTRICT: PermitFact = {
  authority: 'Boylston Historic District Commission',
  sourceUrl: 'https://cmrpc.org/boylston-master-plan-historical-and-cultural-chapter',
  sourceLabel: 'Boylston Master Plan, Cultural & Historical Resources (CMRPC)',
  rules: [
    'Boylston has one local historic district, the Boylston Center Historic District, designated in 1979 and listing 21 historic properties, among them the Historic Town Hall on Central Street and houses on Main Street, Church Street, School Street and Scar Hill Road.',
    'Owners in the district who want to alter an exterior architectural feature must file an application with the Historic District Commission, which can issue a certificate of appropriateness, of non-applicability or of hardship.',
    'The district runs under M.G.L. Chapter 40C and Boylston’s own Local Historic District rules, which set out what the Commission reviews and which changes are exempt.',
    'The master plan notes that a local bylaw can exempt items such as paint color, storm windows and interior work, so whether a given repaint needs a filing depends on the wording of Boylston’s bylaw; confirm with the Commission before ordering materials.',
  ],
};

export const boylstonProfile: CityProfile = {
  slug: 'boylston',
  county: 'Worcester County',
  zips: ['01505'],
  areas: ['Boylston Center', 'Morningdale', 'Straw Hollow', 'Scar Hill'],
  housing:
    'Boylston stayed an agricultural town until the mid-1950s and then grew into a bedroom community for Worcester and Boston commuters, so the housing is a layered mix. Boylston Center holds late-1700s and early-1800s farmhouses and former taverns, Morningdale began as a cottage streetcar suburb of Worcester after the Main Street trolley opened in 1898, and most of the remaining stock is post-1950 suburban capes, ranches and colonials on larger lots. The town is predominantly residential.',
  ground:
    'A hilly orchard-and-pine town of about 19.7 square miles with the roughly 5,000-acre Wachusett Reservoir in its northwest corner and watershed pine plantations around it. Many lots are wooded or sit on hillsides, which keeps north and east walls shaded and damp, while hilltop houses take the wind.',
  landmarks: [
    'Wachusett Reservoir',
    'John B. Gough House (National Historic Landmark, 221 Main Street)',
    'Boylston Center Historic District',
    'Historic Town Hall (1830, Central Street)',
    'Sawyer Memorial Library (1904)',
    'Tower Hill Botanic Garden',
    'Boylston Town Common',
  ],
  roads: ['Route 70', 'Route 140', 'Main Street', 'Central Street', 'Scar Hill Road', 'Cross Street'],
  permits: [HISTORIC_DISTRICT],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'boylston/interior-painting',
  title: 'Interior Painting in Boylston, MA: Old and New Rooms',
  description:
    'Interior painting for Boylston, MA houses: 1800s farmhouse plaster, Morningdale cottages, post-1950 capes and ranches, with lead-safe prep before 1978.',
  h1: 'Interior Painting for Boylston Houses',
  lede:
    'Walls, ceilings and trim in a town where a 1790s tavern house and a 1960s ranch can be two miles apart, prepared for the house you actually have.',
  intro: [
    'Boylston did not grow all at once. The town stayed mostly farmland until the 1950s, so the oldest rooms around Boylston Center date to the 1700s and early 1800s, the Morningdale cottages came with the streetcar line in the late 1890s, and a large share of the rest was built when commuters started settling here after the mid-1950s. An interior painting job on one street can mean something completely different from the job on the next.',
    'This page walks through what changes room by room and decade by decade: how old plaster behaves, where post-war trim gives trouble, why homes built before 1978 deserve lead-safe preparation, and what to ask a painter before anyone moves furniture. It describes the work in general terms; every house still needs to be looked at in person.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Is Behind the Paint in a Boylston Wall',
      paragraphs: [
        'Around the Common and along Main Street, Church Street and School Street, the surviving houses include former taverns and parsonages from roughly 1760 to 1860. Their walls are usually plaster on wood lath, sometimes with later wallpaper or a sheet of drywall laid over a failed ceiling. Plaster of that age is rarely flat. It has hairline cracks that return every winter, patches from past wiring work and layers of distemper or oil paint underneath the latex.',
        'In the Morningdale area and on the capes and ranches that filled in after the 1950s, the walls are more likely to be plaster or early gypsum board, with painted pine trim and flush doors. These rooms are simpler, but they tend to be on their third or fourth coat of paint, and trim edges show the build-up as soft, rounded corners that need sanding and caulk before they look crisp again.',
        'Because the age of a house changes the right primer, the right patching compound and the amount of sanding, any estimate that does not begin with a walk through the rooms is guessing.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Three Boylston House Types and How the Prep Differs',
      intro: 'The same room size can need very different hours depending on the era.',
      columns: ['House type', 'Typical walls and trim', 'Prep that matters most', 'Common finish choice'],
      rows: [
        [
          'Late 1700s to mid-1800s farmhouse near Boylston Center',
          'Plaster on lath, wide casings, paneled doors, many old coats of oil paint',
          'Stabilizing cracks, bonding primer on chalky plaster, lead-safe handling of old trim',
          'Flat or matte walls that forgive uneven plaster, satin or semi-gloss on trim',
        ],
        [
          'Morningdale cottage from the streetcar-suburb years',
          'Small rooms, narrow halls, painted woodwork, mixed plaster and later patches',
          'Cleaning decades of kitchen and heating residue, spot-priming stains, caulking trim gaps',
          'Eggshell on walls to brighten small rooms, semi-gloss on trim',
        ],
        [
          'Post-1950 cape, ranch or colonial',
          'Gypsum board or plaster, stock trim, hollow-core doors, popcorn or textured ceilings in some',
          'Sanding built-up trim, patching nail pops, priming over stains or dark colors',
          'Eggshell walls, flat ceilings, satin trim and doors',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms That Take Longer Than They Look',
      intro: 'A few spaces in Boylston houses use up more of the schedule than their square footage suggests.',
      items: [
        {
          title: 'Stair halls in two-story farmhouses',
          text: 'Tall walls, steep stairs and a landing mean scaffold or planks, plus a long run of wainscot or banister that needs hand work.',
        },
        {
          title: 'Kitchen walls filmed with old cooking oil',
          text: 'Paint will not hold on a film of cooking residue. Walls and ceilings around the range are degreased and rinsed before primer goes on.',
        },
        {
          title: 'Bathrooms with a history of steam',
          text: 'Peeling near the shower usually means a moisture source, not a paint failure. The fan and any leak get checked first, then a mildew-resistant primer.',
        },
        {
          title: 'Finished basements and walk-out rec rooms',
          text: 'Common in hillside Boylston lots. Masonry and block walls need a different primer and honest moisture testing before any color goes on.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Occupied Boylston House Gets Painted Room by Room',
      intro: 'Most homeowners stay in the house during the work, so the order matters.',
      steps: [
        {
          title: 'Walk the rooms and test the surfaces',
          desc: 'Press on plaster for loose sections, check trim for old gloss, and note any water stains so the cause is fixed before paint covers it.',
        },
        {
          title: 'Move, cover and mask',
          desc: 'Furniture is gathered to the room center and covered, floors get drop cloths and hardware comes off or is masked so edges stay clean.',
        },
        {
          title: 'Repair before primer',
          desc: 'Cracks are opened and filled, nail pops reset, holes patched and sanded flush, trim joints caulked. This is where a good job is won.',
        },
        {
          title: 'Prime where it earns its keep',
          desc: 'Stains, bare plaster, patches and dark-to-light color changes get primer. Sound, clean paint in the same color family may not need it.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top-down keeps drips off finished surfaces, and cutting in the trim last gives the sharpest line.',
        },
        {
          title: 'Walk the finish in daylight',
          desc: 'Raking light from a window shows holidays and roller marks that lamp light hides, so touch-ups happen before the room goes back together.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick a Painter for a Pre-1978 Boylston Room',
      intro: 'Homes built before 1978 may have lead in old coatings. The lead paint guide on this site covers the rules in more detail.',
      items: [
        'Was my house built before 1978, and has the painter asked me that before quoting?',
        'Will sanding and scraping of old trim be done with containment and wet methods, not dry power sanding?',
        'Who is responsible for cleanup of dust, and how is it verified on floors and window sills?',
        'Are children, pregnant family members or pets in the house during the work, and how is the work area sealed off?',
        'Will cracked plaster be repaired or just covered by a thick coat of paint?',
        'Is primer included where I have stains, patches or bare plaster?',
        'Which sheen is proposed for each surface and why?',
        'What is the plan for furniture, floors and anything fragile in the room?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Color and Light in Hilltop and Wooded Boylston Homes',
      paragraphs: [
        'Boylston is a hilly, tree-covered town, and that changes how color reads indoors. Rooms on wooded lots get cool, filtered light that makes warm whites look gray, while hilltop houses with big south windows can make a pale color glare by noon. Testing sample patches on two walls and looking at them morning and evening is worth the wait.',
        'Older houses near the Center often have small windows and low ceilings, where a slightly warmer, softer white can keep a room from feeling closed in. Newer ranches with open floor plans carry color across several spaces, so choosing a single base color and varying only the trim sheen keeps the house calm.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Should I repair or replace the plaster ceiling in my old Boylston farmhouse before painting?',
      a: 'Small cracks and loose patches can usually be repaired and painted. A ceiling that sags, has large hollow areas or shows water damage may need to be re-secured or replaced first, because paint will not hold a failing surface. A painter or plasterer should press on the ceiling and tell you which category you are in.',
    },
    {
      q: 'Do I need to paint the whole house if I only want the living room redone in Boylston?',
      a: 'No. Painting one room is normal. The main thing to plan for is the transitions: where the new color meets a hallway or stair, a clean break at a corner or door casing keeps it looking intentional.',
    },
    {
      q: 'My Morningdale cottage has old woodwork painted many times. Can it be stripped?',
      a: 'Stripping is possible but is slow, messy and, in a house built before 1978, involves lead-safe handling. Often the better answer is to scrape loose paint, sand edges smooth, fill and prime, which restores a clean surface without removing every coat.',
    },
    {
      q: 'Is it safe to stay in the house during interior painting?',
      a: 'In most cases yes, with ventilation and the work area closed off. If the house predates 1978 and old coatings are being disturbed, ask how the area will be sealed and cleaned, and whether children or pregnant family members should be elsewhere during sanding.',
    },
    {
      q: 'What sheen works best on the walls of a Boylston ranch with big windows?',
      a: 'Eggshell is a common choice because it hides minor wall flaws better than satin while still wiping clean. Strong raking light from large windows exaggerates any imperfection, so flat or matte is better on ceilings and on walls with visible patches.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Boylston',
      href: '/boylston/exterior-painting',
      note: 'Hilltop exposure, shaded north walls and the Boylston Center review rules.',
    },
    {
      label: 'Cabinet refinishing in Boylston',
      href: '/boylston/cabinet-refinishing',
      note: 'Kitchens from several eras, often painted alongside the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What to know before disturbing old coatings in a pre-1978 room.',
    },
    {
      label: 'Interior painting in Shrewsbury',
      href: '/shrewsbury/interior-painting',
      note: 'The neighboring town to the south, with a different housing mix.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'boylston/exterior-painting',
  title: 'Exterior Painting in Boylston, MA: Hills, Pines, Wind',
  description:
    'Exterior painting for Boylston, MA: shaded pine-lot siding, windy hilltops, the Boylston Center historic district and the best weeks to paint.',
  h1: 'Exterior House Painting in Boylston, Massachusetts',
  lede:
    'Siding, trim and doors on hillsides, wooded lots and Common-area farmhouses, with prep and timing set by how the weather hits each wall.',
  intro: [
    'Boylston is a hilly town of about 19.7 square miles with the Wachusett Reservoir, roughly 5,000 acres of open water, filling its northwest corner and watershed pine plantations around it. That mix of hills, trees and water sets how paint ages here: one house is sandblasted by wind on a hilltop, its neighbor sits in shade under pines and grows green on the north wall.',
    'Exterior work also has a rule book in part of town. Boylston Center is a local historic district, and owners there file with the Historic District Commission before altering exterior features. This page covers the weather side of the job, the review side, the siding types you will meet, and a realistic painting season.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Painting Year on a Boylston Hillside',
      intro: 'Paint needs dry surfaces and mild temperatures, and central Massachusetts gives a limited window for both.',
      items: [
        {
          title: 'Snowmelt weeks, March to mid-May',
          text: 'Walls stay damp from snowmelt and spring rain. Good time for inspection, estimates and fixing rot, not for finish coats on north walls.',
        },
        {
          title: 'Boylston’s best dry weeks for a full repaint, late May and June',
          text: 'Warm days, cool nights and lower humidity than August. A strong window for full repaints once siding has dried out.',
        },
        {
          title: 'Hot July afternoons on Boylston south walls',
          text: 'Reliable dry weather, but hot south walls can dry paint too fast. Painters follow the shade around the house.',
        },
        {
          title: 'Cool dry weeks of early autumn',
          text: 'Cooler, steady weather suits finish coats. The limit is overnight temperature and morning dew, which must be off before work begins.',
        },
        {
          title: 'Deep winter, November to April',
          text: 'Mostly planning and interior work. Exterior paint has minimum temperature limits printed on the can that deep winter does not meet.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'If Your House Is in Boylston Center: The Historic District Check',
      intro:
        'Most of Boylston is outside the local district, but the Center is not, and it is where many of the oldest houses stand. Check before choosing materials or colors.',
      permit: HISTORIC_DISTRICT,
    },
    {
      kind: 'cards',
      heading: 'What Pines, Hills and Open Water Do to Siding',
      intro: 'Four patterns that show up on Boylston exteriors.',
      items: [
        {
          title: 'Green north walls under the pines',
          text: 'Shade and a carpet of needles keep siding damp, so mildew and algae return. Washing, a mildewcide and trimming back branches work better than repainting alone.',
        },
        {
          title: 'Wind-scoured hilltop elevations',
          text: 'Houses on exposed ridges take driven rain and sun on the same wall. Paint chalks and fails earlier there, and caulk joints open sooner.',
        },
        {
          title: 'Moisture near the reservoir and low ground',
          text: 'Lots near open water or wet ground stay humid longer. Hedge this by asking a painter to check moisture and ventilation behind failing paint.',
        },
        {
          title: 'Freeze-thaw at trim and sills',
          text: 'Water gets into joints, freezes and pops paint off. Sills, window heads and the bottoms of door casings fail first.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Find in Boylston and How They Paint',
      columns: ['Siding', 'Where it turns up', 'Prep that matters', 'What to expect'],
      rows: [
        [
          'Original wood clapboard',
          'Farmhouses and former taverns near the Center and on Scar Hill and School Streets',
          'Scraping, sanding, spot-priming bare wood, replacing rotted boards, careful lead-safe handling',
          'A well-prepped coat can last many years; poor prep fails at the edges within a few',
        ],
        [
          'Cedar shingles',
          'Morningdale cottages and some mid-century capes',
          'Cleaning, letting shingles dry, back-brushing stain or paint into the grain',
          'Absorbs finish; needs the right product for weathered shingle',
        ],
        [
          'Vinyl or aluminum over old wood',
          'Many post-1950 homes updated in later decades',
          'Washing and checking for chalk; only certain paints are suitable for vinyl',
          'Dark colors on vinyl can warp it; lighter colors are safer',
        ],
        [
          'Fiber cement or composite boards',
          'Newer construction and additions',
          'Priming cut edges, checking factory finish',
          'Holds paint well when joints are sealed',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Boylston Exterior',
      intro: 'A typical sequence for a full repaint.',
      steps: [
        {
          title: 'Inspect the wood, not just the paint',
          desc: 'Probe sills, corner boards and the bottoms of casings with a screwdriver. Soft wood is replaced or repaired before anything else.',
        },
        {
          title: 'Wash the house',
          desc: 'Mildew, pollen and chalk are rinsed off, and walls are given time to dry, often a full day or two in shade.',
        },
        {
          title: 'Scrape, sand and spot-prime',
          desc: 'Loose paint comes off, edges are feathered and bare wood is primed. On homes built before 1978, this stage follows lead-safe practices.',
        },
        {
          title: 'Caulk and patch',
          desc: 'Gaps at trim and siding joints are sealed with flexible exterior caulk so water does not return.',
        },
        {
          title: 'Two finish coats',
          desc: 'Applied in dry weather and following the shade, with the dry time on the label respected between coats.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Exterior Quote in Boylston',
      items: [
        'Is the house inside the Boylston Center Historic District, and if so, has the Commission been asked about this work?',
        'Which walls will be done first, and how is the weather forecast being used to schedule them?',
        'What is the plan for rotted sills and trim, and is carpentry priced separately?',
        'How are shrubs, gutters and the lawn protected under the house?',
        'Will the house be washed, and how long before painting begins?',
        'If the house is older than 1978, how is lead-safe work handled outside?',
        'How many coats are proposed and what product line is on the quote?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Doors, Porches and the Parts That Take the Beating',
      paragraphs: [
        'Front doors and porch floors take the sun, snow and boots. Raw wood on a door bottom wicks water and rots; sealing it when the door is painted is cheap insurance. Porch decks need a floor paint rated for foot traffic, not wall paint.',
        'Shutters, rails and window sashes on older houses carry many layers. Rather than adding another coat to a heavy build-up, often the better move is to scrape back to sound paint, sand the edge and build up fresh primer.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I choose any exterior color if my house is on Main Street in Boylston Center?',
      a: 'Not necessarily. Exterior changes in the local historic district go through the Historic District Commission, and what counts as reviewable depends on how the Boylston bylaw is written. Some local districts exempt paint color; others do not. Ask the Commission before buying paint.',
    },
    {
      q: 'Why does the north side of my Boylston house turn green every year?',
      a: 'Shade, tree cover and slow drying let algae and mildew grow on the damp side. Washing, a mildewcide, a good paint and cutting back branches that block sun and air all help.',
    },
    {
      q: 'What is the best month to paint a house in Boylston?',
      a: 'Late May through June and September into early October are usually the most dependable weeks, with dry surfaces and mild temperatures. Summer heat can dry paint too quickly on sunny walls, so painters often move around the house with the shade.',
    },
    {
      q: 'Is it worth painting vinyl siding on a Boylston ranch?',
      a: 'It can be done with the right paint and a lighter color, but dark colors can cause vinyl to warp. Washing and choosing a paint made for vinyl are the key steps; sometimes replacing faded siding is the better value.',
    },
    {
      q: 'How do I know if my old clapboards need replacing or just paint?',
      a: 'Press a screwdriver into sills and lower boards. If it sinks in easily, the wood is rotted and needs repair. Surface cracks and peeling alone usually mean scraping and repainting.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Boylston',
      href: '/boylston/interior-painting',
      note: 'The same houses seen from inside, from plaster to trim.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Paint types and what freeze-thaw does to them.',
    },
    {
      label: 'Exterior painting in Northborough',
      href: '/northborough/exterior-painting',
      note: 'The town to the southeast, with its own mix of older and newer homes.',
    },
    {
      label: 'Boylston painting overview',
      href: '/boylston',
      note: 'All four services in one place.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'boylston/cabinet-refinishing',
  title: 'Cabinet Refinishing in Boylston, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Boylston, MA: old farmhouse kitchens, cottage galleys and post-1950 oak and maple boxes, and refinish vs replace advice.',
  h1: 'Kitchen Cabinet Refinishing in Boylston',
  lede:
    'Painted or re-sprayed cabinet doors and frames for Boylston kitchens of every age, and a straight look at when replacing makes more sense.',
  intro: [
    'Boylston kitchens are a record of the town’s growth. A farmhouse near the Common may have a 1700s ell turned into a kitchen with a 1950s remodel on top of it. A Morningdale cottage from the streetcar years often has a compact galley. And the capes, ranches and colonials built after the mid-1950s mostly carry the stock wood cabinets of their decade, now scuffed, sun-faded or dark.',
    'Refinishing keeps the existing boxes and changes the doors, drawer fronts and frames with cleaned, sanded, primed and sprayed or brushed coats. It suits kitchens whose layout works and whose cabinets are structurally sound. It does not suit water-swollen boxes or a layout you dislike. Here is how to tell which kitchen you have.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Boylston Kitchen Decision Table',
      intro: 'Pick by the condition of the boxes and the layout, not the color.',
      columns: ['Option', 'Best when', 'Watch out for', 'Disruption'],
      rows: [
        [
          'Refinish (clean, prime, new finish)',
          'Solid wood or sturdy plywood boxes, layout works, doors are flat or have simple profiles',
          'Swollen particleboard, peeling thermofoil and open joints will not hold new paint',
          'Doors come off for spraying or sit in a protected work area; kitchen is usable most days',
        ],
        [
          'Reface (new doors on old boxes)',
          'Boxes are sound but you want a different door style',
          'Hinge and drawer hardware changes add cost, and opening sizes must match',
          'Moderate, mostly door fabrication lead time',
        ],
        [
          'Replace the cabinets',
          'Layout is wrong, boxes are water-damaged or you want a different footprint',
          'Wall and floor repairs, plumbing and electrical changes extend the project',
          'Highest; the kitchen is out of use for a while',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'What We Expect to Find in Boylston Kitchens by Era',
      intro: 'Not every kitchen fits these, but they show up often enough to plan for.',
      items: [
        {
          title: 'Farmhouse kitchens near the Center',
          text: 'Mixed eras in one room: an old cupboard, 1950s steel or wood units, and newer additions. Different materials need different primers, and old finishes may contain lead, so test before sanding.',
        },
        {
          title: 'Morningdale cottage galleys',
          text: 'Small runs of cabinets with little counter space. Refinishing in a lighter color can help a tight room read bigger without the cost of moving walls.',
        },
        {
          title: 'Post-1950 oak and maple boxes',
          text: 'Flat panel or raised panel doors with a worn clear finish. Open-grain oak shows through paint unless grain filler is used, a choice to make on purpose.',
        },
        {
          title: 'Updated but dated kitchens',
          text: 'Cabinets replaced in recent decades with honey-toned or cherry-stained doors. These usually refinish well because the boxes are in good shape.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Door to Cured Finish',
      intro: 'The work is mostly preparation, and the cure time decides when the kitchen is back to normal.',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered so they go back where they came from, and hinges and pulls are kept together.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Kitchen cabinets carry a film of cooking oil that blocks adhesion. A degreaser and a clean rinse come before any sanding.',
        },
        {
          title: 'Sand, fill and prime',
          desc: 'Dull the old finish, fill dents and open grain where needed, and apply a bonding primer suited to the existing surface.',
        },
        {
          title: 'Build the finish in thin coats',
          desc: 'Two or more thin coats of a durable cabinet-grade finish with light sanding between them give a smooth, hard surface.',
        },
        {
          title: 'Allow the cure, then rehang',
          desc: 'A finish can feel dry in a day but stays soft for longer. Rehanging too soon leaves marks at hinges and door edges.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Boylston Kitchen a Candidate for Refinishing?',
      items: [
        'Are the cabinet boxes firm when you push on them, with no swelling near the sink or dishwasher?',
        'Do drawers slide properly, or will hardware need replacing too?',
        'Is the surface solid wood, plywood or laminate, and is any thermofoil peeling?',
        'Do you want the same layout, or are you moving the sink, range or refrigerator?',
        'Is there open-grain oak, and are you comfortable with some grain showing through paint?',
        'Is the house older than 1978, so old finishes should be tested for lead before sanding?',
        'Where will you cook and wash dishes while doors are off?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Heat, Steam and Winter in a Boylston Kitchen',
      paragraphs: [
        'Central Massachusetts winters mean closed windows and long heating seasons, and kitchens collect the steam and grease of that closed-in cooking. Cabinets beside the range and above the dishwasher take the most punishment, so finish choice matters there: a hard, cleanable coat holds up better than a soft one.',
        'Refinishing during the cold months is still possible because the work happens mostly indoors, but the finish needs a room above the minimum temperature on its label to cure properly. Ask how temperature and ventilation are handled in the shop or on site, especially in an older house with uneven heat.',
        'In houses with moisture problems, such as a basement-level kitchen or a leaky sink base, fix the water first. Paint over a wet box peels in months.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around Boylston Life',
      items: [
        {
          title: 'Getting Boylston kitchen doors back before Thanksgiving',
          text: 'The kitchen is in demand from November through December. Plan a late-fall refinish early so doors are back before the heavy cooking.',
        },
        {
          title: 'February and March lulls',
          text: 'A quiet period for most households and a practical time to work indoors while exterior jobs wait for spring.',
        },
        {
          title: 'Humid Boylston summer days and slow curing',
          text: 'Open windows help ventilation, but high humidity can slow curing. Ask how the finish handles damp days.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painted cabinets in a Boylston farmhouse kitchen hold up to daily use?',
      a: 'Yes, if the surface is properly cleaned, sanded and primed and a durable cabinet-grade finish is used. Most failures come from skipped prep rather than the paint itself, so ask what the preparation steps are.',
    },
    {
      q: 'Will the grain of my oak cabinets show through new paint?',
      a: 'It can. Oak has a deep open grain that remains visible unless a filler is used. Some homeowners like the texture; others want a smooth finish and ask for grain filling.',
    },
    {
      q: 'How long are my kitchen doors gone during a refinish?',
      a: 'It depends on whether they are sprayed off site or on site, the number of coats and the cure time of the product. A painter can give an estimated window for your kitchen; ask what happens if humidity slows the cure.',
    },
    {
      q: 'Is refinishing worth it for cabinets that are 30 or 40 years old?',
      a: 'If the boxes are sound, usually yes. The structure of older solid-wood cabinets is often better than newer particleboard, and refinishing is often much less disruptive than replacement. Swollen boxes and failing laminate are the exception.',
    },
    {
      q: 'Do I need to test my old kitchen cabinets for lead before sanding in a pre-1978 Boylston house?',
      a: 'It is a smart step for any house built before 1978, because old finishes can contain lead. Ask the painter whether testing is part of the plan and what containment is used if it is positive.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Boylston',
      href: '/boylston/interior-painting',
      note: 'Kitchen walls and ceilings are often repainted along with the cabinets.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at when each option makes sense.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'The nearby city, with denser housing and different kitchen eras.',
    },
    {
      label: 'Paint finishes and textures',
      href: '/blog/paint-finishes-textures-guide',
      note: 'Sheen choices for surfaces that get cleaned often.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'boylston/commercial-painting',
  title: 'Commercial Painting in Boylston, MA: Small-Town Sites',
  description:
    'Commercial painting in Boylston, MA: small offices and shops along Routes 70 and 140, civic and historic buildings, and scheduling around occupied space.',
  h1: 'Commercial Painting for Boylston Businesses',
  lede:
    'Interior and exterior repainting for small offices, shops and institutional buildings in a mostly residential town, scheduled so the doors stay open.',
  intro: [
    'Boylston is described as predominantly residential, with a population of 4,849 in the 2020 census. That shapes commercial painting here: it is less about large retail strips and more about small buildings, civic and institutional sites and the occasional office or workshop along Routes 70 and 140, which cross the town.',
    'Small buildings have their own challenges. Many are old houses converted to other uses, or historic buildings where the town cares about the look. Customers and staff are usually on site, parking is limited and there is rarely a spare room to move into. This page covers how those factors change a commercial painting job.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Kinds of Commercial Space You Find in a Town Like Boylston',
      intro: 'None of these are specific jobs; they are building types that raise predictable painting questions.',
      items: [
        {
          title: 'Former houses now used as offices',
          text: 'Residential walls, stairs and trim with commercial wear. Hallways and reception areas take scuffs fast and need washable finishes.',
        },
        {
          title: 'Small shops and service buildings',
          text: 'Often a single room with a counter. Painting happens around stock and customers, which favors early mornings, evenings or one-day closures.',
        },
        {
          title: 'Town-hall, library and church-type buildings',
          text: 'Town halls, libraries, schools and churches have public hours and high ceilings. Scaffolding and scheduling matter more than color.',
        },
        {
          title: 'Agricultural and visitor-facing sites',
          text: 'Barns, outbuildings and welcome areas on larger properties, where weather, dust and seasonal visitors decide the timing.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Historic Buildings Raise the Bar on Commercial Work',
      paragraphs: [
        'The Boylston Center Historic District lists 21 properties, and they are not all houses. They include the Historic Town Hall on Central Street, the Sawyer Memorial Library on Main Street and the former Bond Corner Store at 1 Central Street. A commercial or institutional building in the district falls under the Historic District Commission’s review of exterior architectural features.',
        'Practically, that means checking with the Commission before repainting a facade, replacing signs or changing trim. The extent of review depends on Boylston’s bylaw, so do not assume. A painter who asks first can save a stop-work conversation later.',
        'Even outside the district, a building in a town of this size is highly visible. A sloppy exterior reads as neglect to the neighbors, and a clean one is free advertising.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting Around Business Hours Without Closing the Doors',
      intro: 'A common sequence for an occupied small commercial space.',
      steps: [
        {
          title: 'Map the foot traffic',
          desc: 'Walk the space at its busiest and quietest hours to find where customers and staff move, and plan the work in sections.',
        },
        {
          title: 'Pick the window',
          desc: 'Early morning, evening, weekend or a planned closure, depending on the business. Fast-curing products reduce downtime.',
        },
        {
          title: 'Protect fixtures and stock',
          desc: 'Counters, shelving and inventory are moved or covered. Signage and security equipment are masked, not painted over.',
        },
        {
          title: 'Work in zones',
          desc: 'One area is finished and reopened while the next is started, so no part of the business is closed longer than necessary.',
        },
        {
          title: 'Ventilate and air out',
          desc: 'Low-odor products and fans keep the smell down. A walkthrough at the end confirms the space is ready for customers.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Commercial Surface',
      columns: ['Surface', 'Wear it takes', 'Sheen to consider', 'Why'],
      rows: [
        [
          'Reception and corridor walls',
          'Scuffs from bags, carts and shoulders',
          'Eggshell or satin',
          'Cleans without burnishing and hides minor flaws better than gloss.',
        ],
        [
          'Trim, doors and handrails',
          'Constant hand contact',
          'Semi-gloss',
          'Hard surface that tolerates wiping and disinfecting.',
        ],
        [
          'Ceilings',
          'Little wear, but visible in large rooms',
          'Flat',
          'Hides imperfections and does not reflect overhead light.',
        ],
        [
          'Exterior facade and signage frames',
          'Sun, rain, snow and plow spray',
          'Satin or low-sheen exterior',
          'Sheds water and stays clean; sheen is a style decision in historic settings.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Painting an Occupied Boylston Building',
      items: [
        'Is the building inside the Boylston Center Historic District, and has the Commission been consulted about exterior work?',
        'Which hours can the painter work, and are any areas off limits at certain times?',
        'Is parking limited, and where will the crew’s vehicles and equipment go?',
        'Are there fire exits, alarms or accessibility routes that must stay clear?',
        'Do tenants or staff have allergies or sensitivities that call for low-odor products?',
        'Is the building older than 1978, and does that change how old coatings are handled?',
        'Who signs off at the end, and what is the punch-list process?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Commercial Painting Through a Central Massachusetts Year',
      items: [
        {
          title: 'Slow-traffic winter months',
          text: 'Interior work fits well when traffic is slower. Heated spaces cure paint reliably.',
        },
        {
          title: 'Post-thaw weeks',
          text: 'Exterior work waits for dry walls. Interior touch-ups after winter wear are common.',
        },
        {
          title: 'Warm-weather exterior window',
          text: 'The main exterior window. Watch for visitor seasons that make some days unsuitable for noisy work.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a shop in Boylston stay open while it is being repainted?',
      a: 'Often yes, with the work done in zones, in off hours and with low-odor products. The right plan depends on the size of the space and the business. Ask for a schedule that names which areas are closed on which days.',
    },
    {
      q: 'Does a commercial building in Boylston Center need approval to repaint?',
      a: 'If it is in the local historic district, exterior changes go through the Historic District Commission. Whether a simple repaint is reviewable depends on the bylaw, so ask the Commission before the work begins.',
    },
    {
      q: 'What paint holds up on a converted-house office with heavy hallway traffic?',
      a: 'A washable finish like eggshell or satin on walls and semi-gloss on trim handles scuffs better than flat. Lower hallways often benefit from a tougher, scrubbable product.',
    },
    {
      q: 'Is exterior commercial painting in Boylston limited to summer?',
      a: 'Mostly late spring through early fall, when surfaces are dry and temperatures are within the limits on the label. Interior commercial work can happen year-round.',
    },
    {
      q: 'What should a small Boylston business ask for in a commercial painting proposal?',
      a: 'A clear scope by area, a work schedule that fits business hours, a note on products and sheens, how cleanup and protection are handled and who is on site. If the building is older than 1978, ask how old coatings are handled.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for occupied commercial spaces.',
    },
    {
      label: 'Exterior painting in Boylston',
      href: '/boylston/exterior-painting',
      note: 'Weather, siding and the historic district check for outdoor surfaces.',
    },
    {
      label: 'Commercial painting in Shrewsbury',
      href: '/shrewsbury/commercial-painting',
      note: 'The larger neighboring town with more retail and office space.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and your hours using the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'boylston',
  title: 'Painting Contractor in Boylston, MA: All 4 Services',
  description:
    'Painting in Boylston, MA: interior, exterior, cabinet refinishing and commercial work, matched to hilltop farmhouses, Morningdale cottages and newer homes.',
  h1: 'Painting Services in Boylston, Massachusetts',
  lede:
    'A town guide to interior, exterior, cabinet and commercial painting, written around how Boylston’s houses and weather actually behave.',
  intro: [
    'Boylston sits in Worcester County, with ZIP code 01505, about 4,800 residents and the Wachusett Reservoir across its northwest corner. It is a hilly, wooded, mostly residential town, and its houses reflect that history: farmhouses and taverns from the 1700s and 1800s around the Center, cottages in Morningdale from the streetcar years and a large body of post-1950 homes on bigger lots.',
    'Mass Painters Pro serves Massachusetts, and homeowners and business owners here request a free estimate through the online form. This page is a map of the four services as they apply in Boylston, with links to the page for each.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Boylston Questions',
      intro: 'Each service has its own page; this is the short version.',
      items: [
        {
          title: 'Boylston rooms: plaster, trim and prep',
          text: 'Plaster in 1800s farmhouses, trim in Morningdale cottages and lead-safe preparation before 1978. Read the interior page for rooms and prep.',
        },
        {
          title: 'Siding, shade and wind',
          text: 'Shaded pine lots, windy hilltops and the historic district check in Boylston Center. The exterior page covers siding and season.',
        },
        {
          title: 'Boylston kitchen doors, drawer fronts and frames',
          text: 'Kitchens from several eras, and when to refinish instead of replace. See the cabinet page for the decision table.',
        },
        {
          title: 'Small commercial buildings',
          text: 'Small offices, shops and civic buildings painted around business hours. The commercial page covers scheduling and finishes.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How Boylston Grew, and Why Its Houses Paint Differently',
      paragraphs: [
        'Settled in the early 1700s and incorporated in 1786, Boylston was an orchard and dairy town. The master plan records 30 cider mills by 1806 and more than 100 farmers in early tax lists. The Wachusett Reservoir, built between 1895 and 1905, flooded the Nashua River valley, erased the mill village of Sawyer’s Mills and displaced 302 people.',
        'After the trolley opened along Main Street in 1898, Morningdale grew as a cottage suburb of Worcester. The town stayed largely agricultural until the mid-1950s and then became a bedroom community, which is when most of the capes, ranches and colonials arrived.',
        'For a homeowner, the takeaway is simple. The age of the house tells you what is under the paint, and the location on the hill tells you what the weather will do to it.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Short List for Any Boylston Painting Project',
      items: [
        'Find out when the house was built; before 1978 changes the prep.',
        'Check whether the property is inside the Boylston Center Historic District.',
        'Note which walls stay shaded and damp and which face the wind.',
        'Decide the room or surface order so you can live in the house during the work.',
        'Ask for a written scope that lists prep, primer and coats.',
        'Plan around the season: late spring and early fall for exterior work.',
        'Ask who handles lead-safe preparation if the house or building was built before 1978.',
        'Keep photos of the problem areas so every bidder prices the same repairs.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Online Form to a Walked-Through Boylston Job',
      intro: 'The general path of a project, without promises about timing.',
      steps: [
        {
          title: 'Submit the online form',
          desc: 'Describe the house, the rooms or surfaces and when you hope to have the work done.',
        },
        {
          title: 'Review the scope in writing',
          desc: 'Check that prep, repairs, primer and the number of coats are listed for each surface.',
        },
        {
          title: 'Settle the details',
          desc: 'Colors, sheens, access, pets and parking are decided before the first day.',
        },
        {
          title: 'Walk the finished work',
          desc: 'Inspect in daylight, note touch-ups and confirm the space is cleaned up.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Boylston Painting Job Fits Which Season',
      columns: ['Service', 'Best months', 'Why'],
      rows: [
        ['Exterior painting', 'Late May to June, September to early October', 'Dry surfaces and mild temperatures.'],
        ['Interior painting', 'Any time of year', 'Heated rooms cure paint reliably, and winter is quieter.'],
        ['Cabinet refinishing', 'Late winter, or early fall before the holidays', 'Doors need steady indoor temperatures to cure.'],
        ['Commercial painting', 'Interior in winter, exterior in summer and early fall', 'Matches traffic patterns and weather windows.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Landmarks and Roads That Shape Local Jobs',
      paragraphs: [
        'Routes 70 and 140 cross the town, and Main Street connects the Center with Morningdale. The Boylston Center Historic District, with 21 properties on Central, Church, School, Main and Scar Hill, is the one place where exterior changes have a formal review step.',
        'Other familiar names include the John B. Gough House on Main Street, a National Historic Landmark, the Sawyer Memorial Library and Tower Hill Botanic Garden. They are reminders that this is a town where the look of buildings is noticed.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting services are available in Boylston, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page on this site, and you request a free estimate through the online form.',
    },
    {
      q: 'Is Boylston a good place for older-house painting?',
      a: 'It has a lot of older houses, from 1700s and 1800s farmhouses near the Center to Morningdale cottages, and each needs prep suited to its age. Before 1978, lead-safe practices matter on any surface being sanded or scraped.',
    },
    {
      q: 'What area does the Boylston Center Historic District cover?',
      a: 'According to the town master plan, it lists 21 properties on Central, Church, School, Main and Scar Hill streets, among them the Historic Town Hall. If you are near the Center, ask the Historic District Commission whether your address is inside.',
    },
    {
      q: 'Does Boylston weather limit when I can paint outside?',
      a: 'Yes. Late spring to early fall is the practical window, with cool nights and morning dew setting the daily limits. Shaded north walls take longer to dry than sunny ones.',
    },
    {
      q: 'How do I ask for a painting estimate for my Boylston home or business?',
      a: 'Use the online form on the site and describe the property, the work and any timing needs. Mass Painters Pro serves Massachusetts, and the form is the way to request a free estimate.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Boylston',
      href: '/boylston/interior-painting',
      note: 'Plaster, trim and lead-safe prep room by room.',
    },
    {
      label: 'Exterior painting in Boylston',
      href: '/boylston/exterior-painting',
      note: 'Siding, weather and the historic district check.',
    },
    {
      label: 'Cabinet refinishing in Boylston',
      href: '/boylston/cabinet-refinishing',
      note: 'Refinish, reface or replace.',
    },
    {
      label: 'Commercial painting in Boylston',
      href: '/boylston/commercial-painting',
      note: 'Small commercial and civic buildings.',
    },
    {
      label: 'Painting in nearby Shrewsbury',
      href: '/shrewsbury',
      note: 'The neighboring town to the south.',
    },
  ],
};

export const boylstonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const boylstonHub: LocalPage = hub;
