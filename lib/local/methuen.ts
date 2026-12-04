import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * METHUEN, MA — local research sheet and pages.
 *
 * Sources used:
 *  - Methuen History (methuenhistory.org, p=577 and p=337): Spicket Falls,
 *    Searles Estate at 209 Lawrence Street, mill housing on Railroad and
 *    Lowell Streets, double houses on Pine Street, Oakside District.
 *  - Wikipedia, Methuen, Massachusetts: ZIP 01844, Spicket River, Merrimack
 *    River frontage, I-93 / I-495 / Routes 28, 110, 113, 213, Searles Tenney
 *    Nevins Historic District (1992).
 *  - Median year built 1968 and roughly 60% detached single-family: Census
 *    ACS figures as reproduced by censusdepth.com and point2homes.com.
 *  - EPA Renovation, Repair and Painting Program pages (opened).
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to do work that disturbs paint in housing built before 1978, or in a child-occupied facility, must be certified in lead-safe work practices, and EPA says this includes sole proprietorships.',
    'Firms must be EPA- or state-certified, and certified renovators follow specific work practices to keep lead contamination from spreading.',
    'A landlord or property manager has to follow the rule when work disturbs paint in a rental, so a Methuen multi-family owner is covered when hiring or doing the work.',
    'Homeowners working on their own single-family home are generally exempt, but the rule applies if any part of the home is rented, used as a childcare center or flipped for profit.',
    'Massachusetts is listed by EPA among the states authorized to run this program, so ask any painter which certification they hold for work on a pre-1978 Methuen property.',
  ],
};


const EPA_INTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA requires lead-safe certification for anyone paid to disturb paint in a home built before 1978, sole proprietors included, so it applies to a hired painter sanding trim in a Methuen ranch.',
    'Certified renovators follow set work practices meant to stop lead dust from spreading through the rooms being worked on.',
    'An owner doing their own work in a single-family home they live in is generally outside the rule; renting out part of the house changes that.',
  ],
};

const EPA_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program-rules',
  sourceLabel: 'epa.gov — RRP rule page',
  rules: [
    'The 2008 rule says firms working in pre-1978 housing must be EPA- or state-certified.',
    'It applies to all firms, including one-person outfits, whenever paint is disturbed, which covers exterior scraping on an older clapboard house.',
    'Massachusetts is on EPA’s list of authorized states, so the state program may be the one that governs; ask the painter which certification they hold.',
  ],
};

const EPA_COMMERCIAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'According to EPA, a landlord or property manager must comply with the rule when work disturbs paint in a rental.',
    'The rule also covers child-occupied facilities built before 1978, such as a daycare in an older building.',
    'A building with apartments over a ground-floor shop is therefore treated as housing for the apartment portion.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'Pre-1978 is the line EPA draws: older housing means paid paint work needs a lead-safe certified firm.',
    'The rule does not exempt sole proprietorships, flippers or anyone renting the property.',
  ],
};

export const methuenProfile: CityProfile = {
  slug: 'methuen',
  county: 'Essex County',
  zips: ['01844'],
  areas: [
    'Methuen Center and the Spicket Falls area',
    'Pleasant–High Street district',
    'Searles Tenney Nevins Historic District',
    'Oakside District',
    'Railroad Street and Lowell Street mill housing',
    'Pine Street',
    'Broadway and Hampshire Street downtown',
  ],
  housing:
    'The median Methuen home was built around 1968, and roughly 60% of the roughly 19,500 housing units are detached single-family houses, with attached single-family making up about 8% more. That 1960s core means ranches, capes, raised ranches and split-levels, but the older layer is distinctive: Methuen grew around the Methuen Cotton Mills on the Spicket River, and the Methuen Company built mill housing on Railroad and Lowell Streets and double houses on Pine Street by the 1870s. Add the Searles-era estates and civic buildings and the city has far more variety of age than a suburban median suggests.',
  ground:
    'The Spicket River bisects the city and drops through a falls near the old mill center, while the Merrimack River runs along the northern edge of Methuen’s southern boundary. Glacial kames run through the western part of the city and give it rolling terrain, so many houses sit on slopes with real wind and sun exposure. Humid river-valley air, shaded north walls and freeze-thaw cycles are the main stresses on exterior paint.',
  landmarks: [
    'Searles Estate, 209 Lawrence Street',
    'Searles Chapel (completed 1918)',
    'Spicket Falls and the Spicket River',
    'Nevins Memorial Library',
    'Methuen Rail Trail',
    'Forest Lake',
    'Searles Tenney Nevins Historic District (established 1992)',
  ],
  roads: ['Interstate 93', 'Interstate 495', 'Route 213', 'Route 28', 'Route 110', 'Route 113', 'Broadway', 'Lowell Street', 'Hampshire Street', 'Pleasant Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'methuen/interior-painting',
  title: 'Interior Painting in Methuen, MA: Rooms & Trim',
  description:
    'Interior painting for Methuen, MA homes: 1960s ranches, mill-era doubles and older trim. Prep, lead-safe habits for pre-1978 walls and what to ask.',
  h1: 'Interior Painting for Methuen Homes',
  lede:
    'Walls, ceilings and woodwork in a city where a 1968 ranch and a Spicket River mill double can sit on the same street.',
  intro: [
    'A typical Methuen house was built around 1968, and about six in ten homes in the city are detached single-family houses. That tells you most of what the inside looks like: ranches, capes and split-levels with painted drywall or plaster, hollow-core doors, builder-grade trim and a lot of ceilings that were sprayed with texture and never touched again. The paint on those walls is often thirty years old or more.',
    'Then there is the other Methuen. The city grew around the Methuen Cotton Mills on the Spicket River, and the mill company put up worker housing on Railroad and Lowell Streets and double houses along Pine Street. Inside those older buildings you find tall baseboards, plaster that has been patched for a century and paint layers that nobody can date by eye. Interior work there is a different job from repainting a ranch, and this page is about telling the two apart before you pick colors.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Methuen Interiors, Two Different Prep Jobs',
      paragraphs: [
        'In a 1960s ranch or raised ranch, prep is mostly about the surface: filling nail pops in drywall, sanding old glossy trim so new paint bonds, caulking the gaps where baseboard meets wall and spot-priming stains from ceiling leaks or kitchen steam. The walls themselves are usually flat and in decent shape, so a good result depends on patience with the small stuff.',
        'In a mill-era double or an older house near the Pleasant–High Street district, the plaster does the talking. Hairline cracks follow the lath, corners have been rebuilt with joint compound, and ceilings may have been papered over. Those surfaces need to be checked for loose plaster, patched properly and primed so the repair does not flash through the final coat. Rushing here shows up within a year as cracks that return along the same lines.',
        'Methuen homes also take on a lot of seasonal moisture. Basement-adjacent rooms, bathrooms and the north walls of older houses can carry mildew in humid summers, and painting over it without cleaning and treating it only buries the problem.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Methuen Walls and the Federal Lead-Safe Rule',
      intro:
        'With a median build year of 1968, a large share of Methuen homes predate the 1978 cutoff. That affects how a paid painter has to work inside them.',
      permit: EPA_INTERIOR,
    },
    {
      kind: 'steps',
      heading: 'Walking a Room Before Anyone Opens a Can',
      intro: 'What a careful estimate visit in a Methuen house should cover, in order.',
      steps: [
        {
          title: 'Check the age of the paint, not just the house',
          desc: 'A 1968 ranch can still have older trim or doors reused from an earlier building, and a renovated mill double can have new drywall next to original plaster. Ask what is original and what was replaced.',
        },
        {
          title: 'Look at the ceilings first',
          desc: 'Stains, texture and hairline cracks on ceilings tell you about roof, plumbing and settling history. Those get fixed before the walls, not after.',
        },
        {
          title: 'Press on the plaster',
          desc: 'Light pressure along cracks shows whether plaster is loose from the lath. Loose sections get secured or replaced; painted over, they simply crack again.',
        },
        {
          title: 'Test the trim finish',
          desc: 'Old oil-based enamel needs de-glossing and a bonding primer. Latex dropped straight on top will peel at door edges and window sills first.',
        },
        {
          title: 'Plan the furniture and the dust',
          desc: 'Rooms get cleared or gathered in the center and covered, and sanding is done with dust control, especially in homes with children, pets or anyone with asthma.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Painting Plaster, Drywall and Old Trim: What Each Needs',
      intro: 'Different surfaces turn up in the same Methuen house, sometimes in the same room.',
      columns: ['Surface', 'Typical Methuen setting', 'What prep it needs', 'Common mistake'],
      rows: [
        [
          'Smooth drywall',
          '1960s to 1980s ranches, capes and additions',
          'Fill nail pops, skim-coat damaged areas, prime patches.',
          'Skipping patch primer, so repairs show as dull spots.',
        ],
        [
          'Old plaster',
          'Mill-era doubles and older homes near the Spicket Falls area',
          'Secure loose sections, patch, prime, sometimes line with paper before painting.',
          'Painting directly over cracks that are still moving.',
        ],
        [
          'Wallpapered walls',
          'Dining rooms and hallways of older houses',
          'Remove paper, wash off adhesive, prime before paint.',
          'Painting over paper that later bubbles at the seams.',
        ],
        [
          'Oil-painted woodwork',
          'Baseboards, window casings and doors in any older house',
          'Clean, scuff-sand, bonding primer, then a durable enamel.',
          'Using only a quick wipe before topcoat.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Methuen Rooms Tend to Hide',
      intro: 'Problems that come up often enough in this city’s housing to ask about up front.',
      items: [
        {
          title: 'Textured ceilings from the 1970s',
          text: 'Popcorn and swirl textures soak up paint, shed flakes if rolled hard and can hide moisture stains. Test and plan before deciding to paint, scrape or leave alone.',
        },
        {
          title: 'Paneled dens and finished basements',
          text: 'Wood paneling takes paint well when sanded and primed, but the grooves need filling if you want a smooth look, and basement walls need dry conditions first.',
        },
        {
          title: 'Radiator and baseboard heat marks',
          text: 'Older heating systems leave soot streaks and yellowing above radiators. They need washing and a stain-blocking primer or they bleed through.',
        },
        {
          title: 'Rooms repainted many times',
          text: 'Layer on layer of paint rounds off edges, clogs door hinges and softens crown detail. Sometimes stripping a small area is better than adding another coat.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Painter Before You Sign in Methuen',
      items: [
        'Was this house built before 1978, and how will you work in it if so?',
        'Which firm certification do you hold for lead-safe work in pre-1978 homes?',
        'How will you handle cracks in my plaster, and what primer goes over patches?',
        'Is trim sanded and primed, or only washed and recoated?',
        'Are ceilings, closets and the insides of doors included in the scope?',
        'How is dust contained when you sand, and how do you protect floors?',
        'Who is physically on site each day, and who do I reach if something goes wrong?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Methuen house was built in 1965. Does the painter need to follow lead-safe rules inside?',
      a: 'Federal rules say a contractor paid to disturb paint in housing built before 1978 must be certified in lead-safe work practices, and EPA says that includes sole proprietors. A 1965 house falls under that. Ask the painter which certification they hold and how they contain dust while sanding or scraping.',
    },
    {
      q: 'Can I paint over cracked plaster in an older Methuen double?',
      a: 'You can, but cracks that are still moving will come back through the paint. A sound repair means securing loose plaster, filling the cracks properly and priming the patches. Sometimes a paper liner helps hold a repaired wall together before the final coat.',
    },
    {
      q: 'How do I know if the walls are plaster or drywall?',
      a: 'Knock on them. Plaster feels hard and dense and may have fine map-like cracks, while drywall sounds hollow and shows seams or nail pops. Houses from the 1960s on are mostly drywall, while mill-era and older Methuen buildings are mostly plaster, often with drywall patches mixed in.',
    },
    {
      q: 'Is it worth repainting a rental unit between tenants in a Methuen multi-family?',
      a: 'Often yes, because fresh paint hides wear and makes the unit easier to show. If the building predates 1978, a landlord who disturbs paint needs to follow federal lead-safe rules, so plan scraping and sanding with that in mind before you schedule.',
    },
    {
      q: 'What sheen should I pick for a Methuen kitchen or bathroom?',
      a: 'Moisture-prone rooms usually do better with satin or semi-gloss because they wipe clean and resist mildew better than flat. Flat finishes hide wall flaws on bedroom and living room ceilings, but they scuff more easily where hands touch.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Methuen',
      href: '/methuen/exterior-painting',
      note: 'Once the inside is done, the same house needs its siding and trim checked.',
    },
    {
      label: 'Cabinet refinishing in Methuen',
      href: '/methuen/cabinet-refinishing',
      note: 'A kitchen repaint often pairs with refinishing the cabinets in the same room.',
    },
    {
      label: 'Interior painting in Lawrence',
      href: '/lawrence/interior-painting',
      note: 'The next city south has a heavier concentration of older multi-family interiors.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for any interior project.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'methuen/exterior-painting',
  title: 'Exterior Painting in Methuen, MA: Siding & Weather',
  description:
    'Exterior house painting in Methuen, MA: river-valley humidity, hilltop wind, vinyl, wood and aluminum siding, and the season window for a lasting finish.',
  h1: 'Exterior House Painting in Methuen, MA',
  lede:
    'Siding, trim and doors painted for a city split by the Spicket River, bordered by the Merrimack and rolling over glacial hills.',
  intro: [
    'Methuen sits on the northern bank of the Merrimack River, the Spicket River cuts through the middle of the city, and glacial kames give the western side its rolling shape. For a painter that means three different exposures inside one city: damp low ground near the water, open hilltops that catch wind and sun, and shaded lots under big trees where north walls stay wet long after rain.',
    'The houses are just as varied. With a median build year of about 1968, a large share of Methuen is capes, ranches and split-levels in wood, aluminum or vinyl. Alongside them are mill-era doubles and Victorian-era buildings near the Searles Tenney Nevins Historic District, where wood clapboard and detailed trim take far more work to keep sealed. This page is about how those differences change an exterior job.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What the Weather Does to a Methuen Exterior',
      intro: 'Four stresses that account for most of the peeling we are asked to look at in this part of the Merrimack Valley.',
      items: [
        {
          title: 'River-valley humidity',
          text: 'Moist air from the Merrimack and Spicket corridors keeps wood damp longer. Paint applied before boards dry can blister or grow mildew within a season.',
        },
        {
          title: 'Freeze-thaw at the joints',
          text: 'Water gets into open caulk lines, freezes and pries paint away from window casings, corner boards and the bottom edge of siding.',
        },
        {
          title: 'Hilltop wind and sun',
          text: 'Exposed west and south walls on the city’s higher ground fade and chalk faster than sheltered sides. Dark colors show it most.',
        },
        {
          title: 'Shade and tree cover',
          text: 'North walls under mature trees stay green with algae and mildew. They need washing and a mildew-resistant coating, not just another coat of the same paint.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Meet on Methuen Streets',
      intro: 'The right plan depends on what is actually on the wall.',
      columns: ['Siding', 'Where it turns up', 'How it takes paint', 'Watch for'],
      rows: [
        [
          'Wood clapboard',
          'Mill-era doubles and older houses near Pleasant and High Streets',
          'Excellent when scraped, primed and caulked; repaint cycle is shorter than other types.',
          'Soft or rotted boards, especially near the ground and under window sills.',
        ],
        [
          'Wood shingles',
          'Capes and some mid-century homes',
          'Soak up primer; need two careful coats.',
          'Curling or split shingles that let water behind.',
        ],
        [
          'Aluminum siding',
          'Mid-century ranches and capes that were resided',
          'Paintable with the right primer after thorough cleaning.',
          'Chalky residue that stops paint from bonding.',
        ],
        [
          'Vinyl siding',
          'Many 1980s to 2000s residings',
          'Can be painted in lighter-or-similar colors; very dark shades can cause warping.',
          'Color choices that absorb too much heat.',
        ],
        [
          'Trim and fascia',
          'All eras',
          'Takes the most abuse; fresh paint and caulk matter most here.',
          'Hidden rot behind peeling paint.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Weeks for Exterior Work in Methuen',
      intro: 'Paint wants dry surfaces and moderate temperatures. In this valley that narrows the calendar.',
      items: [
        {
          title: 'May once boards dry',
          text: 'Once wood has dried from the thaw and nights stay mild, spring is a good window. Low ground near the rivers dries later than the hilltops.',
        },
        {
          title: 'Hot July afternoons',
          text: 'Long days help, but surfaces in direct afternoon sun can get too hot, so crews often follow the shade around the house. Humid days slow drying.',
        },
        {
          title: 'September air',
          text: 'Cooler, drier air makes September a favorite for prep and painting before the first hard frost.',
        },
        {
          title: 'Deep-freeze months',
          text: 'Mostly not an exterior season. It is a good time to plan, get estimates and reserve a spot for spring.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Scraping to Final Coat on a Methuen House',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Dirt, algae and chalk come off first. Boards then need time to dry before anything else is applied.',
        },
        {
          title: 'Scrape and sand failing paint',
          desc: 'Loose paint is removed back to a sound edge. On a house built before 1978, this stage is where lead-safe practices matter most.',
        },
        {
          title: 'Repair what is rotted',
          desc: 'Soft wood is replaced or filled with a proper repair product, not painted over.',
        },
        {
          title: 'Prime bare spots and stains',
          desc: 'Raw wood, patched areas and knots get primer so topcoats cure evenly.',
        },
        {
          title: 'Caulk and paint',
          desc: 'Open joints are sealed with flexible exterior caulk, then two coats are applied with attention to edges and ends of boards.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Methuen Exteriors and Lead-Safe Work',
      intro:
        'Scraping an exterior is exactly the kind of work the federal lead-safe rule is written for.',
      permit: EPA_EXTERIOR,
    },
    {
      kind: 'checklist',
      heading: 'Walk Around Your Methuen House Before You Get Estimates',
      items: [
        'Press a screwdriver gently into wood at window sills and near the ground; if it sinks in, rot is present.',
        'Look for hairline gaps between trim and siding where water can enter.',
        'Check north-facing walls for green or black growth.',
        'Note which walls get afternoon sun and which stay in shade.',
        'See whether gutters overflow onto siding, which stains and rots boards.',
        'Take photos of peeling areas to show each bidder the same problems.',
        'Ask whether your property is in a historic district before choosing new colors.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should a wood house in Methuen be repainted?',
      a: 'It depends on exposure and prep quality, but sunny hilltop walls and damp shaded ones age at different rates. Look at the paint itself: chalking, cracked caulk and peeling at edges mean it is time, rather than a fixed number of years.',
    },
    {
      q: 'Why does paint peel on the north side of my house near the Spicket River?',
      a: 'Shaded walls stay damp longer, and moisture trapped in the wood pushes paint off from behind. The fix starts with finding where water gets in, like cracked caulk, a clogged gutter or poor drainage, then drying the wood before priming and painting.',
    },
    {
      q: 'Can I paint my vinyl siding?',
      a: 'Often yes, with a vinyl-safe paint and a color close to the original or lighter. Very dark colors absorb heat and can warp the panels, so color choice matters more than on wood.',
    },
    {
      q: 'Do I need approval to change exterior colors in Methuen?',
      a: 'Most homes are free to choose their colors, but part of the city sits inside the Searles Tenney Nevins Historic District, established in 1992. If your house is in or near it, ask the city before choosing colors or materials rather than after.',
    },
    {
      q: 'Is it okay to paint right after a rainy week?',
      a: 'Not if the wood is still damp. Surfaces should be dry to the touch and the forecast clear for at least a day or two after the final coat, with low ground near the rivers taking longer to dry.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Methuen',
      href: '/methuen/interior-painting',
      note: 'Plaster and trim work inside, with the same lead-safe questions.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A longer comparison of coatings for freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Andover',
      href: '/andover/exterior-painting',
      note: 'The neighboring town, with a different mix of older and larger homes.',
    },
    {
      label: 'Exterior painting in Haverhill',
      href: '/haverhill/exterior-painting',
      note: 'Across the Merrimack, with more river exposure and older stock.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and a few details through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'methuen/cabinet-refinishing',
  title: 'Cabinet Refinishing in Methuen, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Methuen, MA: 1960s ranch kitchens, mill-era double kitchens, finishes that hold up and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Methuen',
  lede:
    'Painting and refinishing existing cabinet boxes, doors and drawer fronts in Methuen kitchens built from the 1960s on.',
  intro: [
    'If your Methuen kitchen came with the house, there is a good chance the cabinets date from the 1960s or 1970s. The median home here was built around 1968, and kitchens in that era used solid wood or plywood boxes with flat or raised-panel doors, often finished in a dark stain or a yellowed enamel. The boxes are frequently stronger than what is sold new today, which is the main argument for refinishing.',
    'Older doubles and mill-era houses add a different version: kitchens that were remodeled once or twice, with mismatched cabinets, painted-over hardware holes and tall uppers to the ceiling. Whether the work is worth doing depends on the condition of the boxes and the layout, not on how tired the finish looks.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Choices Differ',
      intro: 'A quick way to see which route fits your kitchen.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Doors, drawer fronts and boxes get a new finish; layout stays',
          'Boxes are solid and the layout works for you.',
          'Cannot change door style or fix poor layout.',
        ],
        [
          'Reface',
          'New door and drawer fronts over existing boxes',
          'You want a new door style but the boxes are sound.',
          'Costs more than refinishing and still keeps the old layout.',
        ],
        [
          'Replace',
          'Everything comes out; new boxes, layout can change',
          'Boxes are damaged or the layout truly does not work.',
          'Highest disruption, and often needs counters, flooring and electrical work.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a 1960s Methuen Kitchen',
      paragraphs: [
        'A kitchen from the late 1960s in a Methuen ranch or split-level is usually a galley or L-shape with a window over the sink and a single run of uppers. Those boxes are often plywood or solid wood, and many have survived decades of steam and grease with only surface wear. That is good news for refinishing, because a stable box takes paint well.',
        'The finish is what fails: dark stain gone sticky near the stove, enamel yellowed above the range, edges worn through where hands open doors. All of that can be cleaned, sanded and recoated. What cannot be fixed by paint is swelling around the sink base, delaminating veneer or sagging shelves.',
        'In older houses near the Spicket Falls area and the mill housing streets, the story is different. Cabinets may be a mix of generations, with some built in place by a carpenter. Hand-built boxes are worth saving when they are square, and a careful refinish can unify the pieces.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Cabinets, Day by Day',
      intro: 'A general sequence for a professional refinish. Specific timing depends on the job.',
      steps: [
        {
          title: 'Doors and drawers come off and get labeled',
          desc: 'Hinges and hardware are removed, each door is numbered and its opening marked so everything returns to the same spot.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen grease is the biggest cause of finish failure. Surfaces are washed with a degreaser until water no longer beads.',
        },
        {
          title: 'Sand, repair and fill',
          desc: 'Old finish is scuffed or sanded, dings and old hinge holes are filled, and open wood grain on oak can be filled for a smoother look.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A bonding primer holds to glossy or stained surfaces, which is the layer that decides whether paint chips later.',
        },
        {
          title: 'Spray or brush the topcoats',
          desc: 'Thin, even coats of a durable cabinet coating go on in a controlled space, with curing time between them.',
        },
        {
          title: 'Rehang, adjust and touch up',
          desc: 'Doors go back with new or cleaned hardware, hinges are adjusted so reveals are even and small marks are touched up.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Methuen Kitchen Problems That Change the Plan',
      items: [
        {
          title: 'Smoke and grease film',
          text: 'Decades of cooking leave a film that blocks paint adhesion. Skipping the degreasing step is the most common reason a refinish chips.',
        },
        {
          title: 'Water-damaged sink bases',
          text: 'Swollen particleboard or lifted veneer at the sink does not go back. Replace that box and refinish the rest to match.',
        },
        {
          title: 'Oak grain showing through paint',
          text: 'Oak’s open grain telegraphs through a flat paint finish. Grain filler gives a smooth look; leaving it gives a textured look. Decide before work starts.',
        },
        {
          title: 'Soft-close and hinge upgrades',
          text: 'Older doors have worn hinges that sag. Replacing hinges during a refinish costs little compared to redoing doors later.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire Someone to Refinish Your Cabinets',
      items: [
        'Are my boxes solid wood or plywood, and are they square and sturdy?',
        'Will doors be sprayed in a controlled space or painted on site?',
        'What primer is used, and what topcoat sits over it?',
        'How will you handle old hinge holes and hardware changes?',
        'How long until I can use the kitchen, and how long until the finish is fully cured?',
        'What is included: boxes, drawer boxes, the insides, the toe kicks?',
        'If it is a pre-1978 kitchen, how will old paint be handled during sanding?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around Methuen Life',
      items: [
        {
          title: 'Ahead of Thanksgiving hosting',
          text: 'Many households want kitchens back in use by late fall. Booking early matters because finish needs cure time before heavy use.',
        },
        {
          title: 'Sticky July cure times',
          text: 'High humidity slows coating cure. A well-ventilated, climate-controlled workspace matters more in July than in October.',
        },
        {
          title: 'February planning lull',
          text: 'A quiet time for planning and for off-site spraying schedules.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it cheaper to refinish cabinets than replace them in a Methuen kitchen?',
      a: 'Usually refinishing costs far less than a full replacement because you keep the boxes and avoid counter, flooring and plumbing disruption. It makes sense when your layout works and the boxes are solid. If the layout needs to change, replacement may be the better route.',
    },
    {
      q: 'Can a 1960s kitchen cabinet be painted white and hold up?',
      a: 'Yes, if the surface is degreased, sanded, primed with a bonding primer and finished with a durable cabinet coating. White shows grease and wear more than darker colors, so choose a washable finish and plan to wipe down regularly.',
    },
    {
      q: 'How long should I stay out of my kitchen after cabinet painting?',
      a: 'Coatings feel dry in hours but take days to harden fully. Ask the painter about the cure schedule for the specific product and avoid heavy use, hard cleaning and stacking items against the doors until then.',
    },
    {
      q: 'What if my cabinet doors are laminate or thermofoil?',
      a: 'Those surfaces are harder to bond to and sometimes peel. Painting them is possible with the right primer, but results vary, so ask for a test door. Replacing the fronts is the alternative.',
    },
    {
      q: 'Can you change my cabinet layout by refinishing?',
      a: 'No. Refinishing changes color and finish only. Moving cabinets, adding an island or changing door style needs carpentry or replacement, which is a different project.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Methuen',
      href: '/methuen/interior-painting',
      note: 'Kitchen walls and trim are usually repainted alongside the cabinets.',
    },
    {
      label: 'Cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the refinish and replace trade-offs.',
    },
    {
      label: 'Cabinet refinishing in North Andover',
      href: '/north-andover/cabinet-refinishing',
      note: 'Nearby, with larger kitchens in newer homes.',
    },
    {
      label: 'Cabinet refinishing in Lawrence',
      href: '/lawrence/cabinet-refinishing',
      note: 'The next city south, with many older multi-family kitchens.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'methuen/commercial-painting',
  title: 'Commercial Painting in Methuen, MA: Occupied Spaces',
  description:
    'Commercial painting in Methuen, MA: storefronts, offices, multi-family and mill-era space, scheduled around tenants with durable coatings.',
  h1: 'Commercial Painting in Methuen, Massachusetts',
  lede:
    'Painting storefronts, offices, apartment buildings and converted mill space without shutting down the people who use them.',
  intro: [
    'Methuen’s commercial map is shaped by its roads. Interstate 93 ends here with three exits, Route 213 links it to Interstate 495, and Routes 28, 110 and 113 run through the city. Along Broadway, Hampshire Street and Lowell Street, older storefronts and mixed-use buildings sit near the Spicket Falls area where the mill company once concentrated its work.',
    'That mix produces very different jobs: a street-front shop with brick and trim, a multi-family building with shared halls, an office with a lobby that cannot close, and a converted industrial building with high ceilings and old masonry. The paint is only part of the work. The rest is scheduling, access and protecting people while it happens.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scoping a Commercial Painting Job in Methuen',
      intro: 'Information that makes a quote accurate rather than approximate.',
      items: [
        'Is the building occupied during work, and what hours are quiet?',
        'Who controls access: owner, property manager or tenants?',
        'What surfaces are involved: drywall, plaster, brick, metal, wood?',
        'How tall are walls and ceilings, and is lift or scaffold access needed?',
        'Is any of the paint older than 1978, especially in rental or multi-family space?',
        'Are there deadlines tied to a lease, an inspection or an opening date?',
        'Are there ongoing leaks or moisture problems that must be fixed first?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around People: Occupied Buildings on Broadway and Hampshire',
      paragraphs: [
        'Storefronts and small offices cannot stop for a week. Good scheduling means breaking a building into zones, finishing one at a time and moving after hours or on weekends where needed. Low-odor coatings and clear signage help keep customers and staff comfortable during the day.',
        'In multi-family buildings the job is as much about communication as paint. Tenants need notice about which hallways and units are affected, when doors will be blocked and how long paint takes to dry. A clear schedule posted at the entrance prevents most complaints.',
        'Entrances, lobbies and stairwells see the most wear and the most visitors, so they are often painted in sections with durable, washable finishes that stand up to scuffing and cleaning.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Rental and Multi-Family Buildings: When the Lead-Safe Rule Applies',
      intro:
        'A lot of Methuen’s commercial-adjacent property is older apartment housing, and that is where federal rules matter most.',
      permit: EPA_COMMERCIAL,
    },
    {
      kind: 'compare',
      heading: 'Coatings for Commercial Surfaces in Methuen',
      intro: 'Matching the product to the surface and the traffic.',
      columns: ['Surface', 'Typical use', 'Coating approach', 'Reason'],
      rows: [
        [
          'Interior drywall',
          'Offices, retail floors, corridors',
          'Washable low-odor acrylic in eggshell or satin.',
          'Handles scuffing and wipe-downs with minimal smell.',
        ],
        [
          'Exterior brick or masonry',
          'Older storefront facades',
          'Breathable masonry coating after cleaning and repair.',
          'Lets moisture out so paint does not blister.',
        ],
        [
          'Metal doors and rails',
          'Back entries, stairs, loading areas',
          'Rust treatment, metal primer and durable enamel.',
          'Prevents corrosion bleed and resists impact.',
        ],
        [
          'High ceilings and exposed structure',
          'Converted industrial space',
          'Sprayed finish with masking and lift access.',
          'Covers large uneven surfaces quickly.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Phased Plan for a Working Methuen Building',
      steps: [
        {
          title: 'Walk the site with the person who knows it',
          desc: 'Owners or managers know which tenants are sensitive to noise, which doors must stay open and where deliveries arrive.',
        },
        {
          title: 'Divide the building into zones',
          desc: 'Each zone gets its own start and finish time so only a small part is out of service at once.',
        },
        {
          title: 'Protect floors, fixtures and equipment',
          desc: 'Coverings, masking and barriers go up first, and are removed and cleaned at the end of each work period.',
        },
        {
          title: 'Prep and paint in daily bites',
          desc: 'Prep, priming and coats are sequenced so no area is left half-finished overnight when people are present.',
        },
        {
          title: 'Walk the finished zone and hand it back',
          desc: 'Someone from the building walks the zone, notes touch-ups and signs off before the next one begins.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Commercial Problems Particular to Methuen Buildings',
      items: [
        {
          title: 'Old brick that traps water',
          text: 'Sealed, painted-over brick can hold moisture and spall. Repairs and breathable coatings matter more than color.',
        },
        {
          title: 'Mixed tenant uses in one building',
          text: 'Retail on the ground floor and apartments above need different hours, noise limits and finishes.',
        },
        {
          title: 'Salt and slush at entries',
          text: 'Winter road salt eats at lower walls and door frames near entrances, which need tougher coatings.',
        },
        {
          title: 'Deadlines tied to inspections or openings',
          text: 'Fresh paint is often the last step before a new tenant or inspection, so schedules need slack.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a storefront on Broadway stay open while it is being painted?',
      a: 'Often yes, with zone-by-zone scheduling, low-odor products and after-hours work for the loudest tasks. It depends on the layout, so the plan should be agreed with the owner before work starts.',
    },
    {
      q: 'Who is responsible for lead-safe rules in a Methuen apartment building?',
      a: 'EPA says landlords and property managers must follow the rule when work disturbs paint in a rental. If the building was built before 1978, hire a contractor who holds the right certification and ask how they will contain dust.',
    },
    {
      q: 'How do I paint a converted mill-style space with very high ceilings?',
      a: 'Usually with lifts or scaffolding and sprayed coatings, with careful masking of floors and equipment. Access, not paint, is the main planning issue.',
    },
    {
      q: 'Which finish suits a busy Methuen office hallway?',
      a: 'Washable eggshell or satin acrylics are common because they resist scuffs and clean easily without the glare of gloss.',
    },
    {
      q: 'Should I repaint my commercial brick building?',
      a: 'Only if the brick is sound and the paint is failing. Painting over damp or damaged brick traps water. Ask for a moisture check and a breathable masonry coating.',
    },
  ],
  links: [
    {
      label: 'Methuen painting services overview',
      href: '/methuen',
      note: 'All four services in one place for Methuen.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A longer guide to scheduling, coatings and planning.',
    },
    {
      label: 'Commercial painting in Lawrence',
      href: '/lawrence/commercial-painting',
      note: 'Larger mill complexes and industrial space just south.',
    },
    {
      label: 'Commercial painting in Salem',
      href: '/salem/commercial-painting',
      note: 'A different downtown mix of retail and historic buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and schedule through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const methuenHub: LocalPage = {
  key: 'methuen',
  title: 'Painting Contractor in Methuen, MA | Mass Painters Pro',
  description:
    'Painting in Methuen, MA: interior, exterior, cabinet refinishing and commercial work, shaped by mill housing, the Spicket River and 1960s homes.',
  h1: 'Painting Services in Methuen, Massachusetts',
  lede:
    'Four painting services for a city of mill houses, 1960s ranches, river-valley weather and a busy commercial corridor.',
  intro: [
    'Methuen is the Essex County city at the northern end of Interstate 93, split by the Spicket River and bordered on the Merrimack. Its ZIP code is 01844, and its housing is a mix few other places match: a median home built around 1968, mill-company housing on Railroad and Lowell Streets, double houses on Pine Street and the estate-scale buildings of the Searles era on Lawrence Street.',
    'Painting a house here starts with working out which of those Methuens you own. This page gives an overview of the four services Mass Painters Pro offers in the city and links to a detailed page for each one.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'How Methuen’s History Shows Up on the Paint',
      paragraphs: [
        'The Methuen Cotton Mills were built at the Spicket River falls in the 1820s, and the town center moved toward the mills and the commercial streets near Broadway, Hampshire Street and Pleasant Street. The company built housing for its workers, including houses on Railroad and Lowell Streets and double houses along Pine Street by the 1870s. Many of those buildings are still painted wood, and many carry layers of paint older than 1978.',
        'Edward Searles, born in Methuen in 1841, built the estate at 209 Lawrence Street, and the city later established the Searles Tenney Nevins Historic District in 1992. The district includes the Spicket Falls and Pleasant–High Street districts. If your house is near these areas, ask the city about review before changing exterior colors or materials.',
        'Most of the city, though, was built later. About six in ten homes are detached single-family houses, and the median year built is about 1968. Those capes, ranches and split-levels are what most painting in Methuen actually involves.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, and Which Methuen Homes Need Them',
      items: [
        {
          title: 'Inside walls and trim',
          text: 'Walls, ceilings and trim in ranches, capes and mill-era doubles, with plaster repair and lead-safe habits in older homes.',
        },
        {
          title: 'Siding, trim and doors',
          text: 'Wood, aluminum and vinyl siding, trim and doors, planned around river-valley humidity and freeze-thaw.',
        },
        {
          title: 'Kitchen cabinet refinish',
          text: 'Existing kitchen cabinets from the 1960s onward, refinished instead of replaced when the boxes are sound.',
        },
        {
          title: 'Shops, offices, apartments',
          text: 'Storefronts, offices, apartment buildings and converted industrial space, scheduled around occupants.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Starting a Methuen Painting Project the Sensible Way',
      steps: [
        {
          title: 'Find out how old the building is',
          desc: 'The year built decides whether lead-safe rules apply and how scraping and sanding are handled.',
        },
        {
          title: 'Decide what the problem actually is',
          desc: 'Peeling, stains, tired colors and failing finishes call for different fixes, and sometimes the answer is repair, not paint.',
        },
        {
          title: 'Photograph the trouble spots',
          desc: 'Clear photos of peeling trim, cracked plaster or worn cabinets help every bidder see the same thing.',
        },
        {
          title: 'Request a free estimate through the form',
          desc: 'Share the address, building type and what you want done, and describe any deadlines.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule Every Methuen Owner of an Older Property Should Know',
      intro:
        'The federal lead-safe rule is the most common regulatory question in a city with this much pre-1978 housing.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'The Methuen Painting Calendar',
      items: [
        {
          title: 'After the thaw',
          text: 'Interior work any time; exterior work once wood has dried. Low ground near the rivers dries later than the hilltops.',
        },
        {
          title: 'Dry-weather exterior stretch',
          text: 'Prime exterior season, with attention to afternoon sun on west and south walls.',
        },
        {
          title: 'October into frost',
          text: 'Cool, dry weather suits exteriors until frost, and interior projects fit before the holidays.',
        },
        {
          title: 'Cold-weather indoor window',
          text: 'Interiors, cabinets and planning, with exterior estimates booked for spring.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Have Ready Before You Ask for a Methuen Estimate',
      items: [
        'The address and roughly what year the building was built.',
        'Whether the property is a single-family, a double, an apartment building or commercial space.',
        'Photos of any peeling, staining or damage.',
        'Which services you want and whether you want them done together.',
        'Any deadline, such as a sale, a tenant move-in or an event.',
        'Whether your street is in or near the historic district.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What neighborhoods does Mass Painters Pro paint in around Methuen?',
      a: 'The company serves Massachusetts, and Methuen projects range from Methuen Center and the Spicket Falls area to Oakside, Pleasant Street and the Lawrence Street corridor. Send the address through the form and the estimate will be set up around it.',
    },
    {
      q: 'Is there a historic district in Methuen that affects paint colors?',
      a: 'The Searles Tenney Nevins Historic District was established in 1992 and includes the Spicket Falls and Pleasant–High Street districts. If your house is in or near them, check with the city before changing colors or materials.',
    },
    {
      q: 'Why do so many Methuen homes need lead-safe work?',
      a: 'The median home here dates to about 1968, which is before the 1978 cutoff. Any paid work that disturbs paint in housing built before then falls under federal lead-safe rules.',
    },
    {
      q: 'Should I paint inside or outside first?',
      a: 'If the exterior is failing and water is getting in, fix that first because it protects the inside. Otherwise, many owners do interiors in the cold months and exteriors in warmer ones.',
    },
    {
      q: 'Can I get several services done in one project?',
      a: 'Often, yes. Interior walls, trim and cabinets are commonly done together, and exterior and interior can be coordinated. Mention everything you are considering in the estimate form.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Methuen',
      href: '/methuen/interior-painting',
      note: 'Plaster, drywall, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Methuen',
      href: '/methuen/exterior-painting',
      note: 'Siding types and weather exposure around the rivers.',
    },
    {
      label: 'Cabinet refinishing in Methuen',
      href: '/methuen/cabinet-refinishing',
      note: 'Refinish versus replace for 1960s kitchens.',
    },
    {
      label: 'Commercial painting in Methuen',
      href: '/methuen/commercial-painting',
      note: 'Storefronts, offices and multi-family buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Online form for Methuen projects.',
    },
  ],
};

export const methuenPages: LocalPage[] = [interior, exterior, cabinets, commercial];
