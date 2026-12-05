import type { CityProfile, LocalPage } from './types';

/*
 * IPSWICH, MA.
 *
 * Sources read: Historic Ipswich (historicipswich.net: Architectural
 * Preservation District page, color guide by John Fiske, historic houses
 * index) and NeighborhoodScout housing shares (about 62% single-family
 * detached, about 28% built before 1939). The town bylaw and the mass.gov
 * lead pages returned 403, so `permits` is intentionally empty.
 */

export const ipswichProfile: CityProfile = {
  slug: 'ipswich',
  county: 'Essex County',
  zips: ['01938'],
  areas: [
    'Meeting House Green',
    'High Street',
    'the East End',
    'South Green',
    'Ipswich Mills',
    'Brownville',
    'Mount Pleasant',
    'Linebrook',
    'Ipswich Village',
    'Candlewood',
    'Argilla Road',
  ],
  housing:
    'Single-family detached houses make up roughly 62% of Ipswich housing, and about 28% of all homes predate 1939. The oldest layer is a set of First Period timber-frame houses, many along High Street, followed by Georgian and Federal houses, Victorian neighborhoods near the center, mill-era housing, high-post Capes in Ipswich Village and Linebrook, and later suburban houses.',
  ground:
    'Ipswich sits on the coast of Essex County, with the Ipswich River running through the center of town, the Town Wharf on the tidal river, and Crane Beach and Castle Neck on the ocean side. Houses near the river and the shore see damp air, salt and strong wind; inland parishes like Linebrook are drier but exposed to full freeze-thaw cycles.',
  landmarks: [
    'Meeting House Green',
    'South Green',
    'Town Wharf',
    'Ipswich River',
    'Crane Beach and Castle Neck',
    'Argilla Road',
    'Ipswich Mills Historic District',
    'Architectural Preservation District (about 220 acres around the center)',
  ],
  roads: ['Route 1 (Turnpike Road)', 'Route 1A', 'Route 133', 'High Street', 'Argilla Road', 'Linebrook Road'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'ipswich/interior-painting',
  title: 'Interior Painting in Ipswich, MA | Mass Painters Pro',
  description:
    'Interior painting for Ipswich homes, from First Period timber frames to 1950s Capes: plaster repair, trim, lead-safe prep and what to ask first.',
  h1: 'Interior Painting for Ipswich Houses, Old and Older',
  lede:
    'Low beams, wide boards, plaster walls and a century of paint layers: what interior work involves in a town this old.',
  intro: [
    'Ipswich is an unusual place to repaint a room. About 28 percent of the homes in town were built before 1939, and the oldest are First Period timber-frame houses with hand-hewn posts, summer beams and walls that were never square. Even a house that looks modern from the street may be a Cape from Ipswich Village or Linebrook with plaster that has been patched for seventy years.',
    'That mix changes how interior painting should be planned. A newer drywall bedroom is mostly a matter of masking and two clean coats. A room with horsehair plaster, wide pine paneling or twelve coats of oil paint on the window casings needs inspection, repair and the right primer before any color goes on. This page walks through what that looks like and the questions worth asking before you accept an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Ipswich Plaster and Drywall Tell You First',
      paragraphs: [
        'Start with what the walls are made of. In the oldest parts of Ipswich, walls may be plaster over lath, plaster over a masonry-filled frame, or boards that were later skim-coated. Plaster in these houses moves with the seasons, so hairline cracks along corners and above doorframes are normal. A good prep pass opens those cracks, fills them with a flexible compound, and reinforces anything that is likely to reopen.',
        'Drywall appears in additions, renovated kitchens and the mid-century houses built after the town grew outward. It is easier to finish but shows every sanding mistake under raking light, which matters in rooms with big south windows. Whichever surface you have, ask the painter to test a small area under the same lighting you use in the evening before committing to a whole room.',
        'Color is the last decision, not the first. Historic Ipswich publishes a color guide prepared by John Fiske for the Ipswich Historical Commission and the Architectural Preservation District Commission. It is aimed at exteriors, but its notes on period schemes are a useful reference if you want interior colors that suit an old house.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Painter Before an Ipswich Room Is Touched',
      intro: 'These come up in older houses in particular. Good answers are specific.',
      items: [
        'Was the house built before 1978, and how will lead paint be handled when surfaces are sanded or scraped?',
        'Which rooms have plaster, and how will cracks be repaired so they do not telegraph through the new paint?',
        'Will old window sash and casings be scraped, sanded or stripped, and who cleans the dust?',
        'What primer goes over glossy oil paint or stained wood?',
        'How will floors, built-ins and any wide-board flooring be protected?',
        'Can the work be staged room by room so the household stays livable?',
        'How is trim finished: brushed, sprayed, or both, and in which sheen?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Features That Make Ipswich Rooms Different',
      intro: 'Each of these shows up in town and each needs its own handling.',
      items: [
        {
          title: 'Exposed beams and posts',
          text: 'Timber frames in First Period houses are usually left natural or lightly finished. Painters mask them tightly, and ceilings between beams need a steady hand with a brush rather than a roller.',
        },
        {
          title: 'Wide pine paneling',
          text: 'Raised-panel walls around fireplaces are common in Georgian and Federal houses. Layers of paint can fill the profiles; careful cleaning keeps the edges crisp.',
        },
        {
          title: 'Knee-wall bedrooms',
          text: 'High-post Capes in Ipswich Village and Linebrook have sloped ceilings and short walls upstairs. These rooms have many corners, and cutting clean lines takes time.',
        },
        {
          title: 'Victorian trim packages',
          text: 'Houses near the center have tall baseboards, heavy casings and picture rails. Preparing all that molding is the biggest part of the labor.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Moves From Tired to Finished',
      intro: 'The sequence matters more than the number of coats.',
      steps: [
        {
          title: 'Walk the room with a flashlight',
          desc: 'Held at a low angle, light shows bumps, ridges and failed patches that are invisible in normal light.',
        },
        {
          title: 'Protect, then repair',
          desc: 'Floors and furniture are covered before any sanding. Cracks, nail pops and loose plaster are fixed and spot-primed.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Patches, bare wood and stained areas get primer so the finish coat dries evenly instead of showing flashing.',
        },
        {
          title: 'Ceilings first, walls second, trim last',
          desc: 'Working top down keeps drips off finished surfaces, and trim goes on after the walls so edges can be cut crisply.',
        },
        {
          title: 'Inspect in daylight and lamplight',
          desc: 'Touch-ups are easiest while the crew still has masking up, so a final walk-through happens before cleanup.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Rooms in an Older House',
      intro: 'Sheen changes how every flaw reads.',
      columns: ['Surface', 'Sheen to consider', 'Reason'],
      rows: [
        ['Imperfect plaster walls', 'Flat or matte', 'Low sheen hides waves and patch edges.'],
        ['Kitchens and baths', 'Eggshell or satin', 'Wipes clean and resists moisture.'],
        ['Window casings and doors', 'Satin or semi-gloss', 'Takes handling and cleans without burnishing.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides roller marks.'],
        ['Paneling and built-ins', 'Satin', 'Shows the profiles without looking glossy.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead Paint and Old Ipswich Trim',
      paragraphs: [
        'Any house built before 1978 may have lead in its paint, and the oldest Ipswich homes certainly do. Lead is most hazardous when it becomes dust, so dry sanding and open flame on old trim are the practices to avoid. In Massachusetts, paid renovation work in pre-1978 housing is covered by state lead-safe renovation rules that follow the federal RRP program, and contractors doing that work are expected to hold the right certification.',
        'The practical advice is simple. Ask a painter how they contain dust, whether they use wet methods, and how they clean after the job. If young children or a pregnant household member live in the house, tell the painter before the estimate. Our guide on lead paint in older Massachusetts homes explains the basics in more detail.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around an Ipswich Year',
      items: [
        {
          title: 'Heated-house months, December to March',
          text: 'Heated houses are dry, so paint cures well, but windows stay shut. Choose low-odor products and plan ventilation with fans.',
        },
        {
          title: 'River-damp April and May',
          text: 'Damp weeks along the river can slow drying in basements and north rooms. Hold off on those until humidity falls.',
        },
        {
          title: 'Humid coastal July and August',
          text: 'Open windows help drying, but humid days near the coast can stretch cure times. Early starts keep the work moving.',
        },
        {
          title: 'Pre-holiday October and November',
          text: 'A good window before the holidays. Settled houses, stable humidity and milder temperatures suit trim work.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint over plaster walls in a First Period Ipswich house?',
      a: 'Yes, if the plaster is sound. The usual steps are cleaning, stabilizing loose areas, filling cracks with a flexible compound, priming and then painting. Plaster that has lost its bond with the lath may need repair by a plasterer first, and a painter should tell you plainly when that is the case.',
    },
    {
      q: 'Should I paint the exposed beams in my old Ipswich house?',
      a: 'It depends on the house and your goals. Historic frames are often left natural, and paint is hard to remove once applied. Many owners paint only the plaster between the beams. If you are unsure, test a hidden spot or talk to a preservation-minded professional before deciding.',
    },
    {
      q: 'How do I know whether my Ipswich house has lead paint?',
      a: 'Any house built before 1978 may have it, and homes older than that are likely to. A certified lead inspector or a testing kit approved for the purpose can confirm. If sanding or scraping is planned, assume lead is present until testing says otherwise.',
    },
    {
      q: 'Why do my paint touch-ups look different from the rest of the wall?',
      a: 'Sheen and texture change from patch to patch. A touch-up with a brush on a rolled wall will often flash. Re-rolling an entire wall to a corner generally hides it better than dabbing at a spot.',
    },
    {
      q: 'What is the best way to paint the sloped upstairs ceilings in a Cape?',
      a: 'Treat each plane as its own surface and finish ceilings before walls. Cut in carefully at the knee walls, use extension poles for the steep sections and keep a wet edge so laps do not show. Good lighting while you work makes a visible difference.',
    },
    {
      q: 'Do I need to move out while the rooms are being painted?',
      a: 'Usually not. Most households stay, with work staged room by room. If a lot of sanding or oil-based products are involved, some people choose to stay elsewhere for a day or two. Ask the painter to describe the plan for each room.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Ipswich houses',
      href: '/ipswich/exterior-painting',
      note: 'Clapboard, salt air and the district color guide, from the outside.',
    },
    {
      label: 'Cabinet refinishing in Ipswich',
      href: '/ipswich/cabinet-refinishing',
      note: 'Kitchens in old houses and how the cabinets inside them get refinished.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What pre-1978 paint means for sanding and prep.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms and the age of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'ipswich/exterior-painting',
  title: 'Exterior Painting in Ipswich, MA: Salt, Wind, Clapboard',
  description:
    'Exterior house painting in Ipswich MA: coastal exposure, historic clapboard, color guidance near the preservation district and the best seasons.',
  h1: 'Exterior House Painting in Ipswich, Massachusetts',
  lede:
    'Clapboard, shingles and trim between the Ipswich River and the Atlantic, and the prep that decides how long a paint job lasts.',
  intro: [
    'Paint on an Ipswich house fights three things at once: wind-driven damp from the tidal river and the ocean, strong summer sun, and a winter that freezes and thaws the same boards a dozen times. Houses near the Town Wharf, the East End and the road toward Crane Beach take more of that than houses farther inland, and the shaded north walls of any house stay damp the longest.',
    'The housing mix matters just as much. Ipswich has an exceptional number of old houses, including First Period timber frames along High Street, Georgian and Federal houses, Victorian streets near the center and many high-post Capes. Each has its own siding, trim and history of past paint, which is why one standard process rarely fits every address.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What the Weather Does to Paint Near the Coast',
      intro: 'These are the failure patterns most visible on Ipswich exteriors.',
      items: [
        {
          title: 'Algae film on shaded Ipswich walls',
          text: 'North sides, walls behind shrubs and boards near the ground stay damp. Mildew grows on the film and needs to be washed off, not painted over.',
        },
        {
          title: 'Lifting paint along the lower board edge',
          text: 'Water wicks into the lower edge of each board. When the bottom edge and butt joints are not primed, paint lifts there first.',
        },
        {
          title: 'Chalking and fading on sunny sides',
          text: 'South and west walls bleach first. Dark colors fade faster, which is worth remembering if you want a deep historic tone.',
        },
        {
          title: 'Salt film on windows, trim and hardware',
          text: 'Salt in the air leaves a residue that interferes with adhesion if surfaces are not rinsed before scraping and priming.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Siding Types You Will Find in Town',
      paragraphs: [
        'Wood clapboard is the typical siding on older Ipswich houses and handles repainting well if the boards are sound. Cedar shingles, common on Capes and on houses nearer the shore, behave differently: they are rough, absorb more paint and are often left to weather or stained rather than painted.',
        'Trim details are where old houses take the most time. Corner boards, window casings, cornices and door surrounds on Georgian and Federal houses have profiles that collect paint and water. Rotten sections need to be cut out and replaced with matching pieces before painting, not filled with putty.',
        'Newer houses may have vinyl, fiber cement or composite trim. Vinyl is not usually painted. Fiber cement and primed composite boards accept paint, but the caulk joints between them need attention every few years.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint Systems for Ipswich Exteriors',
      intro: 'Choices differ by surface and exposure.',
      columns: ['Surface', 'Typical approach', 'Why it suits the climate'],
      rows: [
        ['Sound clapboard', 'Wash, scrape, spot-prime, two coats of acrylic', 'Flexible film that moves with seasonal swelling.'],
        ['Heavily peeled boards', 'Scrape to sound paint or bare wood, prime, then topcoat', 'Prevents new paint from lifting with the old layer.'],
        ['Cedar shingles', 'Penetrating stain or solid-color stain', 'Soaks into the wood instead of forming a film that cracks.'],
        ['Window and door trim', 'Oil or bonding primer, then satin or semi-gloss acrylic', 'Handles rain, sun and frequent contact.'],
        ['Porch floors and steps', 'Porch-grade enamel after priming', 'Withstands foot traffic and standing water.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Weeks for Exterior Work in Ipswich',
      intro: 'Coastal humidity changes the calendar a little.',
      items: [
        {
          title: 'May and early June on the North Shore',
          text: 'Wood has dried out after winter and temperatures are stable. Early mornings can still be damp near the river, so crews wait for dew to burn off.',
        },
        {
          title: 'Late June and July sun',
          text: 'Long days and steady weather. Avoid painting sunny walls in the hottest part of the afternoon so the film does not dry too fast.',
        },
        {
          title: 'Crisp-night weeks after Labor Day',
          text: 'Often the best window: cooler nights, lower humidity and no pollen. Overnight lows need to stay above the paint maker’s minimum.',
        },
        {
          title: 'Winter bookings and planning',
          text: 'Not a season for exterior paint. It is a good time to book, choose colors and plan carpentry repairs.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Dirty Siding to Finished Walls',
      steps: [
        {
          title: 'Wash and rinse',
          desc: 'Soft washing removes mildew, chalk and salt. Boards then need to dry fully before anything is applied.',
        },
        {
          title: 'Scrape and sand with dust control',
          desc: 'On pre-1978 houses, lead-safe practices apply: containment, wet methods and a clean-up that includes the ground below.',
        },
        {
          title: 'Repair carpentry',
          desc: 'Rotten sills, casings and board ends are replaced or patched with exterior-grade materials.',
        },
        {
          title: 'Prime bare wood and caulk joints',
          desc: 'Every cut edge and bare spot gets primer. Gaps are sealed with flexible exterior caulk, but not the bottoms of clapboards, which need to breathe.',
        },
        {
          title: 'Apply two finish coats',
          desc: 'Brushing, back-brushing or spraying and back-rolling push paint into the surface. Doors and trim are done last.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Color Choices Near the Architectural Preservation District',
      paragraphs: [
        'Ipswich has an Architectural Preservation District covering roughly 220 acres from the South Green along the river to the Town Wharf, East and High Streets, North Main Street and Meeting House Green. It is run by an Architectural Preservation District Commission, which also provides design guidelines. Before you change anything visible on a pre-1900 building inside that area, ask the town what applies to your address; do not assume that paint is excluded.',
        'Historic Ipswich hosts a color guide prepared by John Fiske for the Ipswich Historical Commission and the Preservation District Commission. It explains, for example, that First Period houses were usually painted in two colors, with trim and sash matching. It is a good starting point for schemes that fit an old house, whether or not your property is inside the district.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Estimate Line Items for an Ipswich Clapboard House',
      items: [
        'Does the estimate list which boards will be scraped, repaired or replaced?',
        'How will mildew and salt be cleaned off before priming?',
        'What primer is used on bare wood and glossy old paint?',
        'Is the house pre-1978, and how will lead-safe practices be followed?',
        'How many finish coats are included, and on which surfaces?',
        'How will shrubs, gardens and windows be protected?',
        'What happens if rain interrupts a coat?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near the Ipswich River need repainting?',
      a: 'There is no single number. Sunny, exposed walls tend to show wear first, and shaded walls hold mildew. A careful inspection every year or two, looking at the south side and the bottom of boards, tells you when it is time. Good prep can stretch the life of a job considerably.',
    },
    {
      q: 'Can I choose any color for my house in the Architectural Preservation District?',
      a: 'Not necessarily. The district has an Architectural Preservation District Commission and design guidelines, and rules differ by building. Contact the town’s building department or the commission before choosing, so you know whether your address needs review.',
    },
    {
      q: 'Is it better to paint or stain cedar shingles?',
      a: 'Stain is usually easier to maintain, because it soaks in and fades instead of peeling. Paint gives a more uniform look but can crack on rough shingles. Match the choice to how the house looked originally and how much upkeep you want.',
    },
    {
      q: 'Why does paint peel at the bottom of my clapboards?',
      a: 'Water gets in at the lower edge and behind the board, often from splashback or a missing drip detail. Fixing the water path, priming the bottom edge and keeping soil and plantings away from the siding addresses the cause rather than just the symptom.',
    },
    {
      q: 'Does salt air really matter for paint adhesion?',
      a: 'It can. Salt left on the surface acts as a barrier, so rinsing is part of good prep, especially on homes close to the water. Washing with clean water and letting surfaces dry before priming is a normal step.',
    },
    {
      q: 'What do I need to know about lead paint on an old Ipswich exterior?',
      a: 'Houses built before 1978 may have it, and the oldest houses in town almost certainly do. Dry sanding, burning and power-washing old paint into the soil are the practices to avoid. Ask any painter how they contain debris and who on the crew holds lead-safe certification.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Ipswich',
      href: '/ipswich/interior-painting',
      note: 'Plaster, beams and trim inside the same older houses.',
    },
    {
      label: 'Commercial painting in Ipswich',
      href: '/ipswich/commercial-painting',
      note: 'Storefronts and buildings around the downtown and the mills.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Paint types and how they hold up through freeze-thaw.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'Another old North Shore town with historic streets.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Share photos and the age of the house through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'ipswich/cabinet-refinishing',
  title: 'Cabinet Refinishing in Ipswich, MA: Old-House Kitchens',
  description:
    'Kitchen cabinet refinishing in Ipswich MA: painted or sprayed doors, refinish versus replace in older houses, and what to ask before you start.',
  h1: 'Cabinet Refinishing for Ipswich Kitchens',
  lede:
    'Small kitchens, additions bolted onto old frames and cabinets of every decade: how refinishing fits an Ipswich house.',
  intro: [
    'Ipswich kitchens are rarely the open boxes seen in newer suburbs. In a house with a First Period core, the kitchen is often a later addition at the back, tucked under a low ceiling or squeezed between a chimney and an outside wall. Capes in Ipswich Village and Linebrook usually have compact galley or L-shaped layouts, and Victorian houses near the center may have a kitchen carved out of what used to be a pantry.',
    'Those footprints are one reason refinishing makes sense here. Replacing cabinets in a room with uneven floors and crooked walls can mean carpentry, plumbing and electrical work the owner did not plan on. If the boxes are solid and the layout works, refinishing the doors, drawer fronts and frames can change the room without touching any of that.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Ways to Handle Tired Ipswich Cabinets',
      intro: 'The right answer depends on the condition of the boxes and what you want the room to do.',
      columns: ['Option', 'Best when', 'Watch for'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are sturdy and the layout works', 'Worn edges, swollen door panels and hinge holes that no longer hold.'],
        ['Reface', 'You want a new door style on existing boxes', 'Veneer on boxes that are not square can show gaps.'],
        ['Replace', 'Layout, storage or structure is failing', 'Walls and floors in old houses may need work before new boxes fit.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Cabinet Between Strip-Out and Reinstall',
      intro: 'Most of the quality of a refinish is in the unseen steps.',
      steps: [
        {
          title: 'Number and remove doors and hardware',
          desc: 'Each door and drawer front is labeled so it returns to its original position. Hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Kitchen cabinets carry years of cooking film. Paint over it will fail, so everything is cleaned with a degreaser and rinsed.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, open grain, old hardware holes and failing edges are filled and sanded flat.',
        },
        {
          title: 'Scuff-sand and prime with a bonding primer',
          desc: 'A bonding primer holds on glossy factory finishes and on old oil paint. This step decides whether the finish chips or wears.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Sprayed finishes lay out smooth when dried flat; brushed and rolled work is possible on site, leaving a little texture.',
        },
        {
          title: 'Cure before rehanging',
          desc: 'Doors rest until the coating hardens enough to take hinges, bumpers and handling.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Cabinets From Three Eras of Ipswich Kitchens',
      paragraphs: [
        'In houses that have been renovated since the 1950s, you may find painted wood or plywood boxes with flat or simple raised-panel doors. They are usually strong, and a good cleaning, sanding and bonding primer prepare them well for a new finish.',
        'Cabinets from the 1970s through the 1990s are often oak, maple or laminate with thin veneers. Oak has an open grain that shows through paint unless it is filled; laminate can be refinished only with the right bonding primer and a careful sanding schedule. Ask the painter how they treat each material instead of hearing one answer for all.',
        'Older built-in cupboards, such as a pantry or a corner cupboard in a Georgian or Federal house, are often solid wood with years of paint on them. Those can be repainted, but anyone working on pre-1978 finishes should follow lead-safe practices and avoid dry sanding.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check These Before Agreeing to Refinish',
      items: [
        'Are the boxes solid, with no soft spots near the sink or dishwasher?',
        'Do the doors close evenly, or do hinges need to be replaced?',
        'Is the wood open-grained oak that needs filling, or smooth maple and paint-grade board?',
        'Are you planning new counters that could damage a fresh finish?',
        'Where will the doors be sprayed, and how will dust be controlled in the house?',
        'Which finish: a durable factory-style coating, or a traditional paint?',
        'How long will the kitchen be without doors, and is a temporary setup planned?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems That Often Show Up in Older Kitchens',
      items: [
        {
          title: 'Swollen doors near the sink',
          text: 'Years of moisture can make door panels swell and split. These need repair or replacement before refinishing, not paint over them.',
        },
        {
          title: 'Uneven floors and walls',
          text: 'Old-house kitchens settle. A refinish is forgiving about that, but new boxes may have to be shimmed and scribed.',
        },
        {
          title: 'Stained interiors from past leaks',
          text: 'Drawer and cabinet interiors can hold odors and stains. Stain-blocking primer is used inside as well as outside when needed.',
        },
        {
          title: 'Layered paint on built-ins',
          text: 'Painted cupboards in older houses may hold many coats. Heavy buildup can fill details and may be stripped back before refinishing.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Refinish Through the Year',
      items: [
        {
          title: 'Low-humidity weeks',
          text: 'Low humidity helps coatings cure, which matters for spray finishes and waterborne enamels.',
        },
        {
          title: 'Sticky August weeks',
          text: 'Coastal humidity can slow curing. Plan extra drying time before rehanging doors.',
        },
        {
          title: 'Kitchen ready for Thanksgiving',
          text: 'Fall is popular. Book early if you want the kitchen finished before guests arrive.',
        },
        {
          title: 'Closed-window months for a kitchen',
          text: 'Closed windows limit ventilation. Choose low-odor coatings and a schedule that allows airing out.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is refinishing my cabinets cheaper than replacing them?',
      a: 'Generally refinishing costs less than new cabinetry, because the boxes, layout and installation stay in place. How much less depends on the condition of the cabinets and the finish chosen. Ask for an itemized estimate that shows what is included.',
    },
    {
      q: 'Does open oak grain telegraph through painted cabinet doors in an older house?',
      a: 'Yes, unless the grain is filled. Open-grain oak shows a texture through paint, which some owners like. A grain filler before primer gives a smooth look. Decide beforehand which finish you want.',
    },
    {
      q: 'Is it realistic to refinish laminate or thermofoil kitchen doors?',
      a: 'Sometimes. Intact laminate can take a bonding primer, but peeling thermofoil usually cannot be saved. A painter should test a hidden area and tell you honestly whether it is worth doing.',
    },
    {
      q: 'How long should refinished cabinets last?',
      a: 'It depends on the prep, the coating and how the kitchen is used. Good surface prep and a hard, cross-linking finish help. Wiping spills and avoiding harsh cleaners protects the finish.',
    },
    {
      q: 'Do I need to empty every cabinet?',
      a: 'Usually yes, at least those whose fronts are being refinished. Contents are removed so doors and frames can be cleaned and masked. Drawer interiors can often stay.',
    },
    {
      q: 'Should I refinish cabinets in a kitchen I plan to remodel soon?',
      a: 'Probably not. If you plan to move walls or change the layout in the next few years, a refinish may be money spent on something you will remove. Refinishing suits kitchens whose layout you intend to keep.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Ipswich',
      href: '/ipswich/interior-painting',
      note: 'Walls and trim around the kitchen, painted to coordinate.',
    },
    {
      label: 'Painting or replacing kitchen cabinets',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A closer look at the trade-offs.',
    },
    {
      label: 'Cabinet refinishing in Andover',
      href: '/andover/cabinet-refinishing',
      note: 'Inland neighbor to the west with many newer kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the cabinets and attach photos through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'ipswich/commercial-painting',
  title: 'Commercial Painting in Ipswich, MA | Mass Painters Pro',
  description:
    'Commercial painting in Ipswich MA: storefronts, restaurants, offices and mill-era buildings, with after-hours scheduling and clear scopes of work.',
  h1: 'Commercial Painting for Ipswich Businesses',
  lede:
    'Downtown storefronts, mill buildings and roadside commercial spaces, painted without losing days of business.',
  intro: [
    'Business space in Ipswich is a mix of very old and very ordinary. Downtown shops and restaurants occupy buildings that go back centuries, while the Ipswich Mills Historic District holds mill-era industrial structures, and Route 1 and Route 1A carry roadside offices, services and small retailers. A painting plan that suits a brick mill does not suit a wood-frame storefront near the Town Wharf.',
    'Seasonal traffic adds another layer. Crane Beach brings visitors in summer and early fall, so restaurants, shops and inns have limited quiet time. Planning the work around opening hours and the busy season is as important as picking paint.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Working Around an Open Business',
      intro: 'A realistic sequence for occupied space.',
      steps: [
        {
          title: 'Walk the site during normal hours',
          desc: 'Seeing the space with customers or staff in it reveals traffic paths, delivery times and areas that cannot be closed.',
        },
        {
          title: 'Define the scope in writing',
          desc: 'Walls, ceilings, trim, doors, signs and any exterior work are listed separately so the estimate and schedule are clear.',
        },
        {
          title: 'Stage by area',
          desc: 'Dining rooms, offices or sales floors are done in sections, with clear signage and barriers.',
        },
        {
          title: 'Use evening or early-morning shifts when needed',
          desc: 'Low-odor products and fast-drying coatings help the space reopen on schedule.',
        },
        {
          title: 'Final walk before reopening',
          desc: 'Touch-ups happen while the crew is still on site and before staff or customers return.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types and What They Ask of Paint',
      items: [
        {
          title: 'Downtown wood-frame storefronts',
          text: 'Clapboard, window trim and signboards on older buildings need wood repair and good priming. If the building lies in the Architectural Preservation District, check what applies before changing exterior colors.',
        },
        {
          title: 'Brick and masonry mill buildings',
          text: 'Ipswich Mills structures are masonry with large windows and high ceilings. Surface prep and access equipment are the main considerations.',
        },
        {
          title: 'Dining rooms near the Town Wharf and High Street',
          text: 'Kitchens and dining rooms need washable, moisture-resistant finishes and careful scheduling around health inspections and service hours.',
        },
        {
          title: 'Roadside offices and light commercial',
          text: 'Along Route 1 and Route 1A, buildings are mostly simple boxes where speed, durable finishes and clear exterior upkeep schedules matter.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings by Area in a Commercial Space',
      columns: ['Area', 'Typical finish', 'Reason'],
      rows: [
        ['Dining rooms and retail floors', 'Eggshell or satin', 'Cleanable without a shiny look.'],
        ['Kitchens and prep areas', 'Semi-gloss or epoxy-type coating', 'Resists moisture, grease and frequent washing.'],
        ['Restrooms', 'Satin or semi-gloss', 'Handles humidity and cleaning products.'],
        ['Ceilings', 'Flat', 'Hides imperfections and reduces glare.'],
        ['Exterior doors and handrails', 'Durable enamel', 'Withstands touch, weather and cleaning.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Planning Around the Beach Season',
      paragraphs: [
        'Ipswich businesses that depend on summer visitors usually prefer to paint in late fall, winter or early spring. That leaves the key months free, but exterior painting then depends on the weather, so many owners split the work: interiors in the off season, exteriors in the first dry weeks of spring or early fall.',
        'For businesses that stay open all year, shifts matter more than months. Early-morning or after-close work, in sections, can keep a shop open most days. Ask a contractor how they handle fumes, signage, floor protection and daily clean-up, because those details affect customers directly.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Occupied Buildings Along Route 1 and Route 1A',
      paragraphs: [
        'Roadside commercial space has its own rhythm. Deliveries arrive early, customers park close to the door, and a freshly painted entry can be touched within minutes. Painters working in these buildings usually protect entrances first, use wet-paint signage and schedule door and railing coats for the quiet end of the day.',
        'Tenants should also settle who is responsible for what. Many leases require landlord approval for color changes, and some require the space to be returned to a neutral tone. Confirm that in writing before choosing colors, so the estimate matches what the lease allows.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Commercial Estimate Should Spell Out',
      items: [
        'Square footage or areas covered, and surfaces within each area.',
        'Preparation: washing, scraping, patching, priming.',
        'Number of coats and the type of coating on each surface.',
        'Working hours, access, and how the area will be sealed off.',
        'Handling of signs, lighting, fixtures and displays.',
        'Whether lead-safe practices apply on older buildings.',
        'Landlord or tenant approvals and who obtains them.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Commercial Painting Fits Ipswich’s Year',
      items: [
        {
          title: 'After the leaf-peeping crowds',
          text: 'After the beach crowds thin out, interior work can proceed with fewer constraints.',
        },
        {
          title: 'Deep-winter indoor projects',
          text: 'Good for interiors and for planning. Heated spaces cure paint reliably, and exterior projects can be scheduled.',
        },
        {
          title: 'Thaw-season starts near the river',
          text: 'Exterior work starts when temperatures stabilize. Damp mornings near the river can delay starts.',
        },
        {
          title: 'Beach-season crunch',
          text: 'The busiest period for visitor-based businesses. Limit work to small, quick jobs outside peak hours.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a restaurant in Ipswich stay open while the dining room is painted?',
      a: 'Sometimes, if the work is staged in sections and done outside service hours. Many owners prefer to close for a day or two. Discuss odor, drying time and daily clean-up with the contractor before setting dates.',
    },
    {
      q: 'Do I need approval to repaint a commercial building downtown?',
      a: 'It depends on the building. Part of the downtown lies in the Architectural Preservation District, which has a commission and guidelines. Ask the town about your address before changing exterior colors or materials.',
    },
    {
      q: 'What paint works in a busy retail space?',
      a: 'Durable, scrubbable finishes such as eggshell or satin on walls and semi-gloss on trim. Low-odor, low-VOC formulas let the space reopen sooner. Ask the painter for the product data sheet.',
    },
    {
      q: 'How do I prepare a tenant space before painters arrive?',
      a: 'Clear shelves and displays away from walls, move furniture to the center of rooms and cover or remove valuables. The contractor handles masking and floor protection, but a clear space speeds the work.',
    },
    {
      q: 'Can an old mill building be repainted without sandblasting?',
      a: 'Often yes. Many masonry and painted surfaces can be cleaned, repaired and coated without blasting. The right approach depends on the existing coating and substrate, and a test patch is a sensible first step.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Ipswich',
      href: '/ipswich/exterior-painting',
      note: 'Siding and trim details that apply to storefronts too.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and scope.',
    },
    {
      label: 'Commercial painting in Haverhill',
      href: '/haverhill/commercial-painting',
      note: 'A larger neighboring city with its own mill buildings.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Describe your space and hours through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const ipswichHub: LocalPage = {
  key: 'ipswich',
  title: 'Painting Contractor in Ipswich, MA | Mass Painters Pro',
  description:
    'Painting in Ipswich MA: interior, exterior, cabinet refinishing and commercial work for a town of First Period houses, Capes, mills and coastal exposure.',
  h1: 'Painting in Ipswich, Massachusetts',
  lede:
    'A guide to painting in an old coastal town: what the houses, the weather and the buildings ask for.',
  intro: [
    'Ipswich in Essex County has an unusually old building stock. Historic Ipswich lists First Period timber-frame houses along High Street, Georgian and Federal houses, Victorian streets near the center, high-post Capes in Ipswich Village and Linebrook, and mill-era buildings in the Ipswich Mills Historic District. Roughly a quarter of the housing predates 1939, and about six in ten homes are single-family detached.',
    'The setting is just as important as the age. The Ipswich River runs through the center of town, the Town Wharf sits on the tidal water, and Crane Beach and Castle Neck face the ocean. Salt, damp air and freeze-thaw cycles all shape how paint lasts, and the right approach changes from the East End to Linebrook.',
    'Mass Painters Pro is a painting contractor serving Massachusetts. This page ties together the four services available in town and points to the pages that go deeper on each.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Kinds of Painting Work in Town',
      intro: 'Each has its own page with detail specific to Ipswich.',
      items: [
        {
          title: 'Plaster rooms and heavy casings',
          text: 'Plaster walls, beams, paneling and heavy trim in old houses, with lead-safe prep where it applies.',
        },
        {
          title: 'Clapboard, shingles and salt air',
          text: 'Clapboard and shingle exteriors facing salt air, wind and sun, plus color guidance near the preservation district.',
        },
        {
          title: 'Compact old-house kitchens',
          text: 'Compact kitchens in older houses, with a look at refinish versus replace.',
        },
        {
          title: 'Storefronts, mills and offices',
          text: 'Downtown storefronts, mill buildings and roadside offices, scheduled around open hours and beach season.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Neighborhoods and What They Tend to Have',
      paragraphs: [
        'Around Meeting House Green, High Street, the East End and the South Green are the oldest houses, many of them in the Architectural Preservation District, a roughly 220-acre area administered by its own commission. Houses there often have clapboard siding, multi-pane windows and layers of historic paint.',
        'Central and Washington Street areas, Mount Pleasant and Brownville have Victorian and mill-era housing, with detailed trim and porches. Ipswich Village, Linebrook and Candlewood are more rural, with high-post Capes, farmhouses and later houses on larger lots. Argilla Road leads toward the ocean and Crane Beach, where exposure is greatest.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Ipswich',
      items: [
        {
          title: 'January color choices and bookings',
          text: 'Choose colors, check what applies at your address and book interior work. Heated rooms cure paint well.',
        },
        {
          title: 'April siding inspection',
          text: 'Inspect siding for winter damage and schedule carpentry. Exterior painting starts once wood has dried.',
        },
        {
          title: 'Long-day exterior painting',
          text: 'Long days suit painting, but avoid direct afternoon sun on the walls being coated.',
        },
        {
          title: 'Last coats before the freeze',
          text: 'Cooler, drier weeks are good for trim, doors and a last coat before winter.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why an Old Coastal Town Rewards Careful Prep',
      paragraphs: [
        'In a town where houses were framed before paint was a commodity, the surface under the new coat is rarely blank. Boards carry decades of oil and latex, plaster has been patched many times, and window sash may be original. Time spent cleaning, scraping, repairing and priming is what separates a finish that lasts from one that peels within a couple of seasons.',
        'The same logic applies to schedule. Damp spring mornings near the river, hot afternoons on south walls and cold October nights all affect when a coat can go on. A written scope and a flexible calendar matter more here than a quick start date.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Painter in Ipswich',
      items: [
        'Is the house older than 1978, and how will lead-safe practices be followed?',
        'Is the property inside the Architectural Preservation District, and has the town confirmed what review applies?',
        'Does the estimate list repairs and prep, not just coats of paint?',
        'Will you use the online form to share photos and the age of the house?',
        'What is the plan for rain days and for protecting plants and floors?',
        'Is the scope written down, including trim, doors and any carpentry?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service for Which Ipswich Property',
      columns: ['Property', 'Likely service', 'Main consideration'],
      rows: [
        ['First Period or Georgian house', 'Exterior and interior', 'Historic fabric and lead-safe practices.'],
        ['High-post Cape in Ipswich Village', 'Interior and cabinets', 'Sloped ceilings and compact kitchens.'],
        ['Victorian near the center', 'Exterior trim, interior', 'Detail work on porches and moldings.'],
        ['Downtown storefront', 'Commercial', 'Scheduling and building age.'],
        ['Mill-era building', 'Commercial exterior and interior', 'Masonry surfaces and access.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting Started With a Free Estimate',
      steps: [
        {
          title: 'Fill in the online form',
          desc: 'Describe the property, the rooms or surfaces, and what you hope to change.',
        },
        {
          title: 'Share photos and the age of the house',
          desc: 'Pictures of problem areas and any known history help the estimate reflect real conditions.',
        },
        {
          title: 'Review the written scope',
          desc: 'Look for prep steps, products, coats and who handles repairs before deciding.',
        },
        {
          title: 'Plan the timing',
          desc: 'Agree on a season and sequence that fits the weather and your household or business.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro offer in Ipswich?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page in this section, and you can request a free estimate through the online form on the site.',
    },
    {
      q: 'Does paint need special handling in the oldest Ipswich houses?',
      a: 'Often, yes. Pre-1978 paint may contain lead, and old plaster, wood and window sash need careful prep. Ask any painter how dust is controlled and what primer is used over old finishes.',
    },
    {
      q: 'Where do I find out whether my house is in the Architectural Preservation District?',
      a: 'The district covers roughly 220 acres around the center, from the South Green to Meeting House Green. The town and the district commission can confirm whether a specific address is covered and which changes need review.',
    },
    {
      q: 'Is coastal salt a concern for paint in Ipswich?',
      a: 'Near the river, wharf and ocean it can be. Salt and damp stay on siding and trim, so cleaning and rinsing before priming matters, and shaded walls need extra attention to mildew.',
    },
    {
      q: 'When is the best time of year to paint an Ipswich house exterior?',
      a: 'Late spring through early fall, when wood is dry and temperatures stay within the paint maker’s range. Early fall is often favored for its lower humidity and cooler nights.',
    },
    {
      q: 'How do I get an estimate for painting in Ipswich?',
      a: 'Use the online form on the site. The more you can tell us about the age of the house, the surfaces and the work you want, the more specific the estimate can be.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Ipswich',
      href: '/ipswich/interior-painting',
      note: 'Plaster, trim and lead-safe prep inside older houses.',
    },
    {
      label: 'Exterior painting in Ipswich',
      href: '/ipswich/exterior-painting',
      note: 'Weather, siding and color guidance for coastal exteriors.',
    },
    {
      label: 'Cabinet refinishing in Ipswich',
      href: '/ipswich/cabinet-refinishing',
      note: 'Refresh a kitchen without replacing it.',
    },
    {
      label: 'Commercial painting in Ipswich',
      href: '/ipswich/commercial-painting',
      note: 'Storefronts, mills and offices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

export const ipswichPages: LocalPage[] = [interior, exterior, cabinets, commercial];
