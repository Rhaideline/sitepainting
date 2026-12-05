import type { CityProfile, LocalPage } from './types';

/*
 * PAXTON, MA.
 *
 * Sources actually read: Wikipedia "Paxton, Massachusetts" (settled 1749,
 * incorporated 1765, ZIP 01612, 15.5 sq mi, elevation 1,158 ft, Asnebumskit
 * Hill and Pond, Moore State Park, no natural gas or sewer service in town,
 * meetinghouse frame raised 1766, 5,004 people in 2020). A search snippet
 * from the Massachusetts Historical Commission town survey describes
 * Reservoir Drive, Pleasant Street and Richards Avenue as the main road
 * through the meetinghouse center. The MHC PDF, town site and mass.gov could
 * not be opened, so no permit facts are claimed (permits is empty).
 */

export const paxtonProfile: CityProfile = {
  slug: 'paxton',
  county: 'Worcester County',
  zips: ['01612'],
  areas: ['Paxton Center', 'South Paxton (the Worcester line)'],
  housing:
    'A small hill town of about 5,000 people. The meetinghouse center dates to the 1760s and has genuinely old houses around it, while most of the town is single-family housing from later decades; local estimates put the typical home in the 1970s to 1980s. The town has no natural gas or sewer service, so oil, propane, electric and wood heat and private septic are the norm.',
  ground:
    'High, hilly country: 15.5 square miles with a high point around 1,158 feet, wooded lots, Asnebumskit Hill and Pond (the town drinking-water source), Thompson Pond and Moore State Park. Exposed to wind and full freeze-thaw winters.',
  landmarks: [
    'Paxton Center and the 1766 meetinghouse',
    'Asnebumskit Hill and Asnebumskit Pond',
    'Moore State Park',
    'Thompson Pond',
    'Richards Memorial Library',
    'Paxton Center School',
    'Anna Maria College campus',
  ],
  roads: ['Pleasant Street', 'Richards Avenue', 'Reservoir Drive'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'paxton/interior-painting',
  title: 'Interior Painting in Paxton, MA: Oil Heat & Old Trim',
  description:
    'Interior painting for Paxton, MA homes: plaster near the center, 1970s-80s walls and trim, soot from oil and wood heat, lead-safe prep.',
  h1: 'Interior Painting for Paxton, Massachusetts Homes',
  lede:
    'Rooms, ceilings and trim in a hill town where the heat comes from oil, propane and wood stoves, and where the houses range from 1760s farmhouses to 1980s colonials.',
  intro: [
    'Paxton is a small town on high ground, settled in 1749 and incorporated in 1765, and its houses reflect that mix. Around Paxton Center, where the meetinghouse frame was raised in 1766, you find genuinely old houses with plaster walls, deep window casings and layers of paint on the trim. Out along the hills the typical home is much newer, and local estimates put it in the 1970s to 1980s: drywall, hollow-core doors, builder-grade trim and a lot of beige.',
    'There is one fact about the town that shapes interior painting more than people expect. Paxton has no natural gas service. Homes here heat with oil, propane, electricity and wood, and that changes how walls and ceilings age. This page walks through what an interior repaint involves in Paxton, what to ask a painter, and where an older house needs extra care before any paint goes on.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Paxton House, Two Kinds of Wall',
      paragraphs: [
        'In the older houses near the center, walls are often plaster over wood lath. Plaster develops hairline cracks as a house settles through decades of freeze and thaw, and a repaint is the moment those cracks either get repaired properly or telegraph through the new coat within a season. Proper repair means opening the crack, bridging it and skim-coating, not just caulking a line.',
        'In the 1970s and 1980s houses, the walls are drywall, and the problems are different: popped fasteners, tape seams that show in raking light, and textured ceilings that have been painted over several times. Those jobs depend on sanding, priming and choosing a finish that hides imperfections rather than highlighting them.',
        'Neither wall type is better. What matters is knowing which one you have before you choose paint, because the prep for each is not interchangeable.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Oil, Propane and Wood Heat Leave on Paxton Walls',
      intro:
        'With no natural gas in town, heating choices vary house to house, and each leaves its own mark on interior paint.',
      items: [
        {
          title: 'Soot lines above baseboard heat',
          text: 'Hot-water baseboard and an older oil burner can leave a gray shadow along the top of the wall and on the ceiling above the unit. That film has to be washed off and sealed with a stain-blocking primer, or it bleeds through.',
        },
        {
          title: 'Smoke film near a wood stove',
          text: 'Wood stoves are common in a wooded hill town. The wall and ceiling near the stove and the stovepipe pick up a sticky film that repels paint until it is degreased.',
        },
        {
          title: 'Dry air in January',
          text: 'Forced heat in a house on high ground dries out wood trim and plaster. Joints open in winter and close in humid weather, so flexible caulk at trim joints holds up better than rigid filler.',
        },
        {
          title: 'Damp lower levels and mudrooms',
          text: 'Lots near ponds and wooded slopes can have damp lower levels. Paint over a damp wall blisters; the source of moisture has to be dealt with first.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Sequence for a Paxton Repaint',
      intro: 'A sensible order of work for an occupied house, so you keep a working kitchen and bedroom throughout.',
      steps: [
        {
          title: 'Walk the house with a flashlight',
          desc: 'Hold a light flat against each wall and ceiling. Shadows reveal seams, cracks and dents that daylight hides, and they become the repair list.',
        },
        {
          title: 'Move, cover and protect',
          desc: 'Furniture goes to the room center under plastic, floors get rosin paper or drop cloths, and heating registers and outlets are masked or removed.',
        },
        {
          title: 'Wash, scrape and repair',
          desc: 'Soot, smoke film and kitchen grease come off first. Loose paint is scraped, then holes, cracks and seams are filled and sanded.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Stained areas, bare patches and new filler get primer. Skipping this step is why one patch shows through a whole new wall.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces. Trim goes last, in a finish hard enough to survive door slams and cleaning.',
        },
        {
          title: 'Walk it again in daylight',
          desc: 'Touch-ups are easiest while the tools are still out. You check every room before the crew packs up.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Painting a Pre-1978 Paxton House',
      intro:
        'Houses near the center may carry lead-based paint under later coats. These questions apply to any older home, and the blog guide linked below explains the rules in detail.',
      items: [
        'Was the house built before 1978, or does any trim, window or door date from before then?',
        'Will the painter sand, scrape or heat-strip, and if so, how is dust contained and cleaned?',
        'Are children, pregnant family members or pets using the rooms being worked on?',
        'Is the painter following lead-safe work practices for disturbed surfaces, and can they explain them to you?',
        'Which rooms can be sealed off with plastic and a closed door during prep?',
        'How will floors and window sills be cleaned at the end, not just swept?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Paxton Rooms',
      intro: 'Sheen decides how a room hides flaws and how it handles wear.',
      columns: ['Surface', 'Usual sheen', 'Reason', 'Watch for'],
      rows: [
        [
          'Living and bedroom walls',
          'Flat or matte',
          'Hides drywall seams and old plaster waves',
          'Marks easily; scrub gently',
        ],
        [
          'Kitchen and bath walls',
          'Satin or eggshell',
          'Wipes clean after steam and splatter',
          'Shows roller marks and patch spots more',
        ],
        [
          'Window and door trim',
          'Semi-gloss',
          'Hard film that survives cleaning and contact',
          'Highlights every dent and drip, so prep matters',
        ],
        [
          'Ceilings',
          'Flat',
          'Cuts glare from windows and lights',
          'Soot and water stains need blocking primer first',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing an Indoor Project Around a Hill-Town Year',
      items: [
        {
          title: 'Mud season weeks indoors',
          text: 'Good for indoor work. Windows stay shut anyway, and boots in the mudroom are the only mess to plan around.',
        },
        {
          title: 'Open-window months for trim work',
          text: 'Open windows help drying and ventilation, especially for oil-based trim paint, though humid days slow cure times.',
        },
        {
          title: 'Fall before the stove season',
          text: 'Repaint near wood stoves and heaters before the first fires of the year, so fresh paint is not baked on day one.',
        },
        {
          title: 'January air in a heated Paxton house',
          text: 'Closed houses mean slower drying and stronger odors, so choose low-odor products and keep the heat steady while paint cures.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Why do the ceilings in my Paxton house look gray above the radiators?',
      a: 'That is usually soot and dust carried by rising warm air from oil or wood heat, which settles on the cooler surface above. It has to be cleaned and covered with a stain-blocking primer before repainting, or the shadow reappears.',
    },
    {
      q: 'Do I need a different approach for plaster walls in the center of town?',
      a: 'Yes. Old plaster over lath needs cracks opened and bridged, loose areas secured and often a skim coat. Painting straight over cracks gives a short-lived result, so ask how the painter handles repair.',
    },
    {
      q: 'Is lead paint a concern in a house in Paxton?',
      a: 'It can be in any home built before 1978. The sensible step is to treat old painted surfaces as possibly lead-containing and to use lead-safe prep. The blog guide on older Massachusetts homes explains what that means.',
    },
    {
      q: 'Is it realistic to live in a Paxton house during an interior repaint?',
      a: 'Most families do. Work is staged room by room, doors are closed, and low-odor products help. Young children and anyone sensitive to fumes may want to sleep in a finished room away from active prep.',
    },
    {
      q: 'How do I pick colors for a 1980s colonial that feels dark inside?',
      a: 'Wooded lots filter daylight, so test large samples on two walls and look at them morning and evening. Warm whites and soft neutrals tend to hold up better than cool grays in low light.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Paxton',
      href: '/paxton/exterior-painting',
      note: 'The same house from the outside, where hilltop wind and frost take over.',
    },
    {
      label: 'Cabinet refinishing in Paxton',
      href: '/paxton/cabinet-refinishing',
      note: 'The kitchen is often the room where wall color and cabinet finish are decided together.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What to know before sanding or scraping anything built before 1978.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'The neighboring city, with denser housing and many multi-family buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send the rooms and house age through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'paxton/exterior-painting',
  title: 'Exterior Painting in Paxton, MA: Hilltop Wind & Frost',
  description:
    'Exterior house painting in Paxton, MA: wind on high ground, wooded-lot mildew, clapboard and trim prep, and when the weather allows a lasting paint job.',
  h1: 'Exterior House Painting in Paxton, Massachusetts',
  lede:
    'Siding, trim, doors and decks on a town whose high point reaches about 1,158 feet, where wind, shade and freeze-thaw decide how long paint lasts.',
  intro: [
    'Paxton covers about 15 square miles of hills in Worcester County, with a high point around 1,158 feet. Houses on the ridges take wind-driven rain and snow that sheltered valley homes never see, while houses tucked into the woods near Asnebumskit Pond, Thompson Pond or Moore State Park stay damp and shaded for most of the year. Both conditions break down exterior paint, just in different ways.',
    'An exterior repaint here is mostly prep and timing. The coating itself is the last step. What follows covers how Paxton weather treats a house, what to inspect before choosing a painter, and how to read a proposal so you know what you are paying for.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Paxton Weather Attacks a Painted House',
      intro: 'Four patterns to expect on a hill-town exterior, and what each looks like on the wall.',
      items: [
        {
          title: 'Wind-driven rain on the exposed side',
          text: 'The side of the house facing the prevailing weather weathers first. Expect peeling at the lower clapboard courses and around window heads, while the sheltered side still looks fine.',
        },
        {
          title: 'Green film on the shaded north wall',
          text: 'Trees close to the house keep siding wet. Mildew and algae show up as green or black patches that must be washed off before paint, or they grow back through it.',
        },
        {
          title: 'Frost cracking along trim joints',
          text: 'Water gets into open caulk lines and cracks, freezes and pushes paint off the wood. Corner boards, butt joints and trim returns are the usual first failures.',
        },
        {
          title: 'Snow load and ice at the lower edge',
          text: 'Roof snow that slides or ice that dams at the eaves soaks fascia, soffits and the top courses of siding, and trim there often needs repair before repainting.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Around Test Before You Collect Proposals',
      intro: 'Ten minutes outside tells you whether you need a repaint, repairs or both.',
      items: [
        'Press a screwdriver tip into the bottom of window sills and door thresholds; soft wood means rot to replace first.',
        'Look for bare gray wood or chalky paint on the windward side.',
        'Check the north wall and anything under trees for green film.',
        'Note cracked or missing caulk at trim joints and around windows.',
        'Find where gutters overflow or downspouts splash, since those walls stay wet.',
        'Look at deck rails and steps, which take the most sun and snow.',
        'Check peeling near the foundation, where splashback and snow piles collect.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Proper Exterior Proposal Should Spell Out',
      intro: 'Proposals that look alike on price can differ greatly in what they include.',
      steps: [
        {
          title: 'Washing method and dry time',
          desc: 'A low-pressure wash with a mildew treatment, then enough drying days that the wood is truly dry before primer.',
        },
        {
          title: 'Scraping and sanding standard',
          desc: 'Loose paint removed back to a sound edge. Feathering the edges matters; painting over failing paint just reproduces the failure.',
        },
        {
          title: 'Wood repair and replacement',
          desc: 'Rotted trim, sills and boards are listed with where they are and how they will be repaired or replaced.',
        },
        {
          title: 'Spot priming of bare wood',
          desc: 'Every bare patch gets primer, and knots or stains get a blocking product so they do not bleed through.',
        },
        {
          title: 'Caulking of the right joints',
          desc: 'Flexible exterior caulk at trim and window joints, not at the lap joints of clapboards that need to breathe.',
        },
        {
          title: 'Number of finish coats',
          desc: 'Two coats of exterior-grade paint on prepared surfaces is the usual expectation, and the proposal should say so.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Around Paxton and How Each Takes Paint',
      intro: 'Houses here range from wood-sided farmhouses to later vinyl and composite siding.',
      columns: ['Siding', 'Paint behavior', 'Typical prep', 'Note'],
      rows: [
        [
          'Wood clapboard',
          'Holds paint well when the wood is dry and primed; fails at end grain and joints',
          'Scrape, sand, spot prime, caulk trim joints',
          'Older houses near the center often have many layers to deal with',
        ],
        [
          'Wood shingle',
          'Soaks stain or paint unevenly and is rough on brushes',
          'Wash, let dry, brush or spray with back-brushing',
          'Common on capes and contemporary designs',
        ],
        [
          'Vinyl siding',
          'Can be painted in a suitable color, but darker colors can warp it from heat',
          'Wash and use paint made for vinyl',
          'Check with the manufacturer on color limits before changing shade',
        ],
        [
          'Composite or fiber cement',
          'Takes paint very well and tends to hold it for longer',
          'Wash, prime any cut edges',
          'Seams and nail heads need attention',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Painting Window on a Paxton Hillside',
      intro: 'Paint needs dry surfaces and moderate temperatures, which narrows the year.',
      items: [
        {
          title: 'Late May once the wood has dried out',
          text: 'Wood has dried out after mud season and temperatures are mild. A strong window for jobs that need repair first.',
        },
        {
          title: 'Midsummer',
          text: 'Long days, but dark siding in direct sun can flash-dry paint. Painters often follow the shade around the house.',
        },
        {
          title: 'Cooler, drier air in early fall',
          text: 'Cooler, drier air and a good time for finish coats. Check that nights stay above the temperature on the can label.',
        },
        {
          title: 'November to April',
          text: 'Not a time for exterior coatings in most of New England. Use these months to book work and plan repairs instead.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Color for a Wooded Paxton Lot',
      paragraphs: [
        'Exterior color looks different on a hill lot than on a cul-de-sac in the open. Tall trees put a green cast on light colors, and a house set against a forested slope can disappear if the color is too dark or too close to the leaves. Mid-tone neutrals, muted greens and deep blues tend to sit comfortably against foliage without vanishing.',
        'Test two or three samples on boards or on a hidden section of siding, and look at them at several times of day, on both the sunny and shaded sides. Sheen matters as well: satin on siding and semi-gloss on trim is a common pairing that sheds water and cleans easily.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Paxton house need exterior repainting?',
      a: 'It depends on exposure, siding, and the quality of the last job. Houses on windy ridges and darker colors often need attention sooner than sheltered ones. A walk-around every spring tells you more than any fixed schedule.',
    },
    {
      q: 'Is it worth painting over vinyl siding on my 1980s Paxton house?',
      a: 'Sometimes. If the vinyl is sound but faded, paint made for vinyl can refresh it. Stay close to the existing color or lighter, because dark colors absorb heat and can warp panels. Check the siding manufacturer’s guidance first.',
    },
    {
      q: 'What causes the green stuff on my north wall?',
      a: 'Mildew and algae, which thrive where siding stays damp and shaded. It needs to be washed with a mildew-killing solution before any paint goes on. Trimming back branches helps the wall dry between rains.',
    },
    {
      q: 'Can paint be applied in cool fall weather?',
      a: 'Within limits. Every exterior paint states a minimum temperature for application and for the first night after. Cold or damp mornings, and dew on siding, can ruin adhesion even when afternoons feel mild.',
    },
    {
      q: 'What happens to soft window sills in a Paxton repaint?',
      a: 'Yes. Painting over soft or rotted wood hides the problem for a season, and the paint then peels along with the damage. Repair or replacement is a separate line in the proposal and should be agreed before painting starts.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Paxton',
      href: '/paxton/interior-painting',
      note: 'Rooms, trim and heat-related soot on the inside of the same house.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle frost, humidity and sun.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'Next door, with taller multi-family buildings and different access.',
    },
    {
      label: 'Exterior painting in Shrewsbury',
      href: '/shrewsbury/exterior-painting',
      note: 'A nearby town with a later mix of houses and fewer woods.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos of the worst walls through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'paxton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Paxton, MA: Dated Kitchens',
  description:
    'Cabinet refinishing for Paxton, MA kitchens: oak and laminate from the 1970s to 1990s, refinish versus replace, door and drawer prep and finish durability.',
  h1: 'Kitchen Cabinet Refinishing in Paxton, Massachusetts',
  lede:
    'Sprayed or brushed finishes on the oak, maple and painted boxes found in Paxton kitchens, with an honest look at when refinishing beats replacing.',
  intro: [
    'Most Paxton kitchens that need work are not broken, only dated. Local estimates put the typical house in the 1970s to 1980s, which means a lot of honey oak, raised-panel doors and brass hardware, along with a few older kitchens near the center that have been altered several times. In the great majority of cases the cabinet boxes are solid and well built. What has failed is the finish.',
    'Refinishing keeps those boxes and changes everything you see: color, sheen and the hardware. This page explains how that works, what to ask about preparation, and how to decide between refinishing and replacing.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Which Fits Which Paxton Kitchen',
      intro: 'The right answer depends on layout, box condition and how long you plan to stay.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Doors, drawer fronts and frames get a new finish',
          'Layout works and boxes are sound',
          'Cannot change door style or add storage',
        ],
        [
          'Reface',
          'New door and drawer fronts over existing boxes',
          'You want a different door profile',
          'Costs more than refinishing and needs exact measuring',
        ],
        [
          'Replace',
          'Everything, including layout',
          'Layout is wrong or boxes are water-damaged',
          'Biggest disruption and the longest wait',
        ],
        [
          'Refinish plus new hardware',
          'Finish and pulls or hinges',
          'Hardware is the main thing that looks dated',
          'Old hinge holes must be filled or matched',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a 1970s or 1980s Kitchen Before Painting It',
      paragraphs: [
        'Kitchens from that era used oak veneer, solid oak frames and factory finishes with a thick, amber lacquer. That lacquer is hard to paint over unless it is degreased and sanded properly. Skipping this step is the most common reason a paint job on cabinets chips at the edges within months.',
        'Laminate and thermofoil doors, which turn up in some later remodels, are a different story. They can be painted with the right bonding primer, but peeling or swollen edges mean the door is past saving and should be replaced rather than coated.',
        'In older houses, the kitchen may have been rebuilt in pieces over the decades, so door sizes and finishes sometimes differ from one cabinet run to the next. A good estimate walks each run and notes these differences instead of treating the room as one set.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinet Doors Go From Dated to Done',
      intro: 'The sequence is the same whether the finish is sprayed or brushed.',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered so they return to the same opening, and hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Cabinets near the stove and the sink carry a cooking film that is invisible but keeps paint from bonding.',
        },
        {
          title: 'Sand and fill',
          desc: 'The old finish is scuffed, dings are filled, and open oak grain is filled if a smooth painted look is wanted.',
        },
        {
          title: 'Prime with a bonding product',
          desc: 'A primer made for slick or previously finished surfaces gives the topcoat something to hold.',
        },
        {
          title: 'Apply the finish in thin coats',
          desc: 'Two or more light coats with light sanding between them give a smoother, harder surface than one heavy coat.',
        },
        {
          title: 'Cure before rehanging',
          desc: 'Doors need time to harden before they are stacked or hung, or they can mark and stick at the edges.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Painted Cabinets Wear Out First',
      items: [
        {
          title: 'Edges around pulls',
          text: 'Fingers and nails wear the finish near handles. Harder topcoats and clean preparation slow this down.',
        },
        {
          title: 'Cabinet under the kitchen sink',
          text: 'Steam and drips swell the bottom edge of doors and frames. Sealing every edge, including the back, helps.',
        },
        {
          title: 'Doors beside the range',
          text: 'Grease and heat dull finishes fastest here. Regular gentle cleaning keeps them looking good.',
        },
        {
          title: 'The drawer front corners',
          text: 'Corners take the most contact. Check how the proposal handles corners and joints, where paint tends to crack.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to a Cabinet Painter in Paxton',
      items: [
        'Will doors be taken off site or finished in my kitchen, and where will the dust and fumes go?',
        'How is the old finish cleaned and sanded before primer?',
        'Which primer and topcoat will be used, and are they made for cabinets?',
        'How many coats, and how long before the doors can be rehung and used?',
        'What happens with the cabinet interiors and the backs of doors?',
        'Can existing hinges be reused, or should they be replaced while the doors are off?',
        'How will I cook and wash dishes during the work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around Kitchen Life in a Small Town',
      items: [
        {
          title: 'Before a holiday season',
          text: 'Plan to finish well before big family meals. Cure time matters, and a kitchen back in service needs the finish fully hard.',
        },
        {
          title: 'Wet-air weeks and slow curing',
          text: 'Wet air slows curing. Good airflow and a stable room temperature keep the finish on schedule.',
        },
        {
          title: 'Warm-weather dust on wet finishes',
          text: 'Open windows help ventilation, though dust from outdoors can settle on wet finishes.',
        },
        {
          title: 'Dead of winter at the cabinet bench',
          text: 'Closed houses hold odor, so low-odor finishes are worth asking for.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will oak grain still show if my Paxton cabinets go white?',
      a: 'Yes. The grain pattern of oak shows through paint unless it is filled, so decide whether you like that texture. Proper degreasing, sanding and a bonding primer matter more than the color you choose.',
    },
    {
      q: 'Is refinishing really cheaper than replacing kitchen cabinets?',
      a: 'Generally it costs a fraction of replacement because the boxes stay. It only makes sense when the layout works and the boxes are sound, so an in-person look at the cabinets is the first step.',
    },
    {
      q: 'What decides how long a refinished kitchen finish holds up?',
      a: 'It depends on preparation, the coating and how the kitchen is used. Good prep and a hard cabinet-grade finish can hold up for many years, while shortcuts show wear in months. No honest painter can promise a number without seeing the kitchen.',
    },
    {
      q: 'Do I need to remove everything from my cabinets?',
      a: 'Drawers and shelves usually need to be emptied so doors, drawer fronts and frames can be worked on. Plan a temporary spot for dishes, and ask whether interiors will be painted or left alone.',
    },
    {
      q: 'My cabinet doors are laminate. Can they be refinished?',
      a: 'Often yes with the right bonding primer, as long as the surface is intact. If edges are peeling or swollen, those doors are better replaced, and a painter should tell you that up front.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Paxton',
      href: '/paxton/interior-painting',
      note: 'Walls and trim around the kitchen, painted to suit the new cabinet color.',
    },
    {
      label: 'Painting versus replacing kitchen cabinets',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller guide to the refinish-or-replace decision.',
    },
    {
      label: 'Cabinet refinishing in Shrewsbury',
      href: '/shrewsbury/cabinet-refinishing',
      note: 'A nearby town with a newer mix of kitchens.',
    },
    {
      label: 'Cabinet refinishing in Grafton',
      href: '/grafton/cabinet-refinishing',
      note: 'Another close option, with older village homes and updated interiors.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of your cabinets through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'paxton/commercial-painting',
  title: 'Commercial Painting in Paxton, MA: Occupied Spaces',
  description:
    'Commercial painting in Paxton, MA for small offices, shops, schools, churches and institutional buildings: after-hours scheduling and durable finishes.',
  h1: 'Commercial and Institutional Painting in Paxton, Massachusetts',
  lede:
    'Offices, storefronts, civic buildings and campus space painted around the people using them, in a town where most buildings are small and well known.',
  intro: [
    'Paxton is a town of roughly 5,000 people, and its commercial and institutional buildings are small by city standards: a town center around the meetinghouse and common, civic buildings such as the Richards Memorial Library, Paxton Center School, small offices, and a college campus on the hill. Painting a building like that is rarely about volume. It is about doing the work without closing the doors.',
    'The rest of this page covers what matters to an owner, manager or board member in a town this size: how to schedule around staff and visitors, which surfaces need tougher coatings, and how to compare proposals.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting a Paxton Building Without Closing It',
      intro: 'A practical sequence for a space that has to stay open or reopen on a deadline.',
      steps: [
        {
          title: 'Walk the building with the person who opens it',
          desc: 'The manager, custodian or office lead knows the busy hours, the sensitive rooms and the areas that cannot be blocked.',
        },
        {
          title: 'Agree on work zones',
          desc: 'Divide the space into sections, so only one area is under plastic and tape at a time.',
        },
        {
          title: 'Plan evenings, weekends and breaks',
          desc: 'Schools, churches and offices have natural quiet periods. Prep and noisy sanding go there, and low-odor coatings handle the rest.',
        },
        {
          title: 'Protect the contents',
          desc: 'Computers, records, shelving and furnishings are covered or moved, and floors are protected along the traffic routes.',
        },
        {
          title: 'Paint in order of disruption',
          desc: 'Ceilings and high walls first, then walls, then doors and trim, and finish with the entrance last so the public path stays usable.',
        },
        {
          title: 'Hand each zone back with a walk-through',
          desc: 'Signing off area by area catches touch-ups early and lets the next section begin.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types in a Small Hill Town',
      intro: 'Each kind of building has different priorities for a paint contractor.',
      items: [
        {
          title: 'Civic and library buildings',
          text: 'Public buildings such as a town hall or library need durable, washable finishes in corridors and entrances, and work often has to avoid public hours and meeting nights.',
        },
        {
          title: 'School corridors and classrooms',
          text: 'Scuff-resistant paint matters, and the work usually falls in summer break or school vacation weeks. Low-odor products and thorough ventilation are the standard request.',
        },
        {
          title: 'Sanctuaries and meeting rooms',
          text: 'Tall ceilings, high walls and stairs call for planning around lifts or scaffolds, and services and events set the schedule.',
        },
        {
          title: 'Small offices and shops',
          text: 'Owners often want an overnight or weekend turnaround, so the sales floor or reception is ready on Monday morning.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Changes When a Campus Building Changes Use',
      paragraphs: [
        'Paxton has had a college campus on its hill, and public reporting indicates the college was due to stop operating at the end of the spring 2026 semester. Whatever happens next to those buildings, a change of use is a common reason for a large repaint: dormitory rooms become offices, classrooms become something else, and finishes need to match the new purpose.',
        'In a changeover, the painting plan usually starts with an inventory: which rooms, how many coats, what substrate and what damage. Cinder block, plaster, drywall and wood trim each need different prep, and older institutional buildings may have layers of paint that call for lead-safe handling if they predate 1978.',
        'If you manage or are considering such a property, ask for a room-by-room scope instead of a lump-sum guess.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings for Traffic Areas Versus Quiet Rooms',
      intro: 'Using one product everywhere is how small buildings end up repainting a hallway every few years.',
      columns: ['Area', 'Finish', 'Why', 'Trade-off'],
      rows: [
        [
          'Entry, hallways and stairwells',
          'Satin or semi-gloss, scuff-resistant',
          'Takes scrubbing and contact',
          'Shows wall flaws more than flat paint',
        ],
        [
          'Offices and classrooms',
          'Eggshell or matte, washable',
          'Balanced between looks and cleaning',
          'Needs touch-ups near desks and doors',
        ],
        [
          'Restrooms and kitchens',
          'Semi-gloss or moisture-resistant paint',
          'Steam and splashes',
          'Needs good ventilation to cure',
        ],
        [
          'Exterior doors and storefront trim',
          'Exterior-grade enamel',
          'Sun, rain and salt tracked in',
          'Needs regular inspection and touch-ups',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Paxton Property Manager Should Settle in Writing',
      items: [
        'Which hours the crew can work, and which areas are off limits at what times.',
        'How noise, odors and dust will be controlled around staff, students or visitors.',
        'What happens to furniture, equipment and records in each zone.',
        'Whether any surface may contain lead paint, and how it will be handled.',
        'How many coats each area gets and which products are used.',
        'Who communicates with building users, and how changes are announced.',
        'How the work ends: punch list, walk-through and cleanup standards.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Matching Work to the Calendar of a Small Town',
      items: [
        {
          title: 'Vacation weeks at Paxton Center School',
          text: 'The best slots for school and institutional work, with empty corridors and open windows for ventilation.',
        },
        {
          title: 'The lull after the shopping rush',
          text: 'Shops can paint in the lull after the holiday rush, early in the year.',
        },
        {
          title: 'Warm months for exteriors',
          text: 'Entrances, trim and railings should be painted when dry weather is reliable, usually late spring through early fall.',
        },
        {
          title: 'Heated-building work in the cold months',
          text: 'Interior work indoors is possible all winter if the building is heated and ventilated.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Paxton business stay open while it is being painted?',
      a: 'Often yes. Work is divided into zones, noisy and smelly tasks are placed after hours, and low-odor products are used. Some businesses prefer a weekend closure for the fastest result.',
    },
    {
      q: 'How do I get a commercial painting estimate for a small building?',
      a: 'Send the building type, approximate size, the areas to be painted and your preferred timing through the online form. A site visit usually follows so the scope is based on the real surfaces.',
    },
    {
      q: 'What paint is best for school and public building hallways?',
      a: 'A scuff-resistant, washable finish in satin or semi-gloss is standard for corridors. The exact product should be agreed in the proposal, with low-odor and low-VOC options for occupied buildings.',
    },
    {
      q: 'Do older institutional buildings in town need lead testing?',
      a: 'If a building was constructed before 1978, ask whether painted surfaces have been tested and how disturbance will be handled. Lead-safe practices apply when sanding or scraping old paint.',
    },
    {
      q: 'Can painting be done during school vacation week?',
      a: 'It is a common time for schools. Plan early, since vacation weeks are short, and confirm the schedule, access and cure times well before the date.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and choosing coatings for a working space.',
    },
    {
      label: 'Exterior painting in Paxton',
      href: '/paxton/exterior-painting',
      note: 'Storefront trim, doors and siding outside the building.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The nearby city, with larger office and multi-tenant buildings.',
    },
    {
      label: 'Commercial painting in Westborough',
      href: '/westborough/commercial-painting',
      note: 'A larger business park market within reach of central Massachusetts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and the quiet hours through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const paxtonHub: LocalPage = {
  key: 'paxton',
  title: 'Painters in Paxton, MA: Interior, Exterior & More',
  description:
    'Painting in Paxton, MA: a hill town of old center houses and 1970s-80s homes. See how interior, exterior, cabinet and commercial painting differ here.',
  h1: 'Painting Contractor Serving Paxton, Massachusetts',
  lede:
    'A guide to painting in a high, wooded Worcester County town, with links to each of the four services.',
  intro: [
    'Paxton was settled in 1749 and incorporated in 1765, and it still feels like a hill town: about 5,000 people, open town meeting, a meetinghouse center, ponds and woods, and long stretches of road between houses. Painting here means working with that geography. Wind on the ridges, shade near the water, no natural gas, and a housing stock that runs from 1760s survivors to 1980s colonials.',
    'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting across Massachusetts, and you request an estimate with the form on the site. Below is how each service fits a Paxton property, so you can pick the right starting point.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Services, Read for Paxton',
      items: [
        {
          title: 'Rooms with old plaster or newer drywall',
          text: 'Old center houses and newer drywall homes need different prep, and heating by oil, propane and wood leaves marks to treat first.',
        },
        {
          title: 'Exterior painting on exposed hills',
          text: 'Ridge houses take wind and rain, and wooded lots keep siding damp, so washing, repair and timing matter most.',
        },
        {
          title: 'Cabinet refinishing for dated kitchens',
          text: 'Oak and laminate from the 1970s to 1990s can often be refinished rather than replaced when boxes are sound.',
        },
        {
          title: 'Commercial painting for small buildings',
          text: 'Civic, school, church and office spaces are painted in zones and after hours so they stay in use.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Paxton Is Not Quite Like the Towns Around It',
      paragraphs: [
        'Paxton sits right beside Worcester but has none of its density. There is no natural gas or municipal sewer service across most of the town, according to published town information, so homes depend on septic systems and delivered fuels. Lots tend to be larger and wooded, with ponds, brooks and Moore State Park as neighbors.',
        'For painting, that means two things. First, exterior work is shaped by tree cover and elevation more than by city grime. Second, interior walls reflect the heating system in use. A painter who understands both will ask about them during the first conversation.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Paxton Painting Projects',
      items: [
        {
          title: 'The weeks after the snow leaves',
          text: 'Time to inspect siding, book exterior work and do interiors while the ground is soft outside.',
        },
        {
          title: 'Late spring to early fall',
          text: 'The window for exterior coatings, when surfaces are dry and nights are mild.',
        },
        {
          title: 'Before heating season',
          text: 'A good moment to repaint rooms near stoves and heaters.',
        },
        {
          title: 'Cold months on the hilltop',
          text: 'Interior projects, cabinets and planning for next season.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Start a Paxton Painting Project',
      steps: [
        {
          title: 'Decide what is bothering you most',
          desc: 'Peeling siding, dark rooms, tired cabinets or a building that needs refreshing each point to a different service.',
        },
        {
          title: 'Gather the basics',
          desc: 'House age, siding type, number of rooms and a few clear photos make an estimate much more accurate.',
        },
        {
          title: 'Send the request through the form',
          desc: 'The online form on the site is the way to ask for a free estimate.',
        },
        {
          title: 'Compare scopes, not just totals',
          desc: 'Look at what each proposal says about prep, repairs, coats and cleanup before comparing numbers.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Paxton Homeowner Pre-Estimate Checklist',
      items: [
        'Do you know roughly when the house was built, and has the paint been tested for lead if it predates 1978?',
        'Which sides of the house get the most wind and which stay shaded?',
        'Is any trim soft, and have you pressed on sills and thresholds?',
        'Are there stains near heaters, stoves or ceilings?',
        'Do your kitchen cabinet boxes feel solid?',
        'Are there specific dates you need the work finished by?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Near Worcester and the Surrounding Towns',
      paragraphs: [
        'Paxton neighbors Worcester, Holden, Leicester, Rutland, Oakham and Spencer, and many households here have ties to Worcester for work and shopping. If you own property in more than one of these towns, a single estimate conversation can cover several buildings.',
        'The pages for nearby places describe how housing and exposure differ there, which is useful if you are comparing, for instance, a Paxton hilltop house with a denser neighborhood in the city.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kind of painting work comes up most in Paxton?',
      a: 'Exterior repainting is a common need on wooded and windy lots, along with interior refreshes in 1970s and 1980s houses. Kitchens with dated oak cabinets are another frequent project.',
    },
    {
      q: 'Does Paxton have special rules on house paint colors?',
      a: 'We have not verified a local historic district rule on exterior colors in Paxton, so ask the town before changing the look of an older house near the center. Most ordinary repainting does not involve review.',
    },
    {
      q: 'How do I request an estimate for a Paxton property?',
      a: 'Use the online form on the site and describe the building, the work and your timing. The form and chat are the ways to reach Mass Painters Pro.',
    },
    {
      q: 'Is the Paxton painting season shorter than in eastern Massachusetts?',
      a: 'The elevation means cooler mornings and earlier cold snaps, so the exterior window can feel shorter in spring and fall. Planning ahead and being flexible on dates helps.',
    },
    {
      q: 'Can one contractor handle both house and building work in town?',
      a: 'Mass Painters Pro offers residential and commercial painting, so an owner with a house and a small commercial property can discuss both at once.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Paxton',
      href: '/paxton/interior-painting',
      note: 'Plaster, drywall, heating soot and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Paxton',
      href: '/paxton/exterior-painting',
      note: 'Wind, shade, siding types and the painting window.',
    },
    {
      label: 'Cabinet refinishing in Paxton',
      href: '/paxton/cabinet-refinishing',
      note: 'Refinish versus replace for dated kitchens.',
    },
    {
      label: 'Commercial painting in Paxton',
      href: '/paxton/commercial-painting',
      note: 'Occupied-space scheduling for small buildings.',
    },
    {
      label: 'Painting in Worcester',
      href: '/worcester',
      note: 'The neighboring city and its housing stock.',
    },
  ],
};

export const paxtonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
