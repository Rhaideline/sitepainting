import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * GARDNER, MA.
 *
 * Sources actually opened:
 *  - EPA Renovation, Repair and Painting Program:
 *    epa.gov/lead/renovation-repair-and-painting-program (pre-1978 rule, firm certification,
 *    owner exemption and its exceptions, Massachusetts listed as an authorized state)
 *  - Wikipedia, Gardner, Massachusetts (ZIP 01440, elevation 1,063 ft, Reservoir Hill, Crystal Lake,
 *    area, 9,411 housing units, chair-factory history, current employers, landmarks)
 *  - Search summaries of NeighborhoodScout / Point2Homes: roughly four in ten homes built before 1940,
 *    median build year in the 1950s (pages themselves refused automated access, so stated loosely).
 * The city website and mass.gov refused connections, so no municipal or state permit claim is made.
 */

const RRP_INTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA’s rule requires anyone paid to do work that disturbs painted surfaces in homes, child care facilities and preschools built before 1978 to be certified, and the page states that this includes all firms, even sole proprietorships.',
    'EPA notes that the federal government banned lead-based paint for homes in 1978 and that roughly three-quarters of US homes built before then still contain some of it.',
    'Massachusetts is on EPA’s list of states authorized to run their own version of the program, so ask a contractor which certification applies to the job.',
    'In general the rule does not cover homeowners working on their own pre-1978 home, but it does apply if you rent all or part of it, which matters in Gardner’s many two- and three-family houses.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA RRP Program, exterior scraping and sanding',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'The same EPA page says any renovation, repair or painting project in a pre-1978 building with lead-based paint can easily create dangerous lead dust, and exterior scraping is a classic way to do it.',
    'Paid work that disturbs painted surfaces on a pre-1978 house needs a certified firm, so exterior prep on a century-old Gardner house falls inside the rule.',
    'EPA’s page links to a search tool for lead-safe certified firms, which is a quick way to check a bidder before scraping starts.',
    'A landlord or property manager must follow the rule when work disturbs paint in a rental, including one side of a two-family.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'EPA lead-safe program for pre-1978 buildings',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP overview',
  rules: [
    'EPA says the program covers homes, child care facilities and preschools built before 1978.',
    'The page lists exceptions to the homeowner exemption: renting out part of your home, running a child care center in it, or buying, renovating and selling for profit.',
    'Training providers must be EPA-accredited, or accredited by an authorized state program such as Massachusetts’s.',
  ],
};

export const gardnerProfile: CityProfile = {
  slug: 'gardner',
  county: 'Worcester County',
  zips: ['01440'],
  areas: ['Downtown Gardner', 'West Gardner', 'Crystal Lake area', 'Reservoir Hill'],
  housing:
    'Gardner grew around furniture and chair factories: by 1910 the city had twenty chair factories turning out about four million chairs a year. Workers’ housing followed, so the older core is full of wood-frame single-families, two-families and three-deckers built close to the shops. Published estimates put roughly four in ten homes at 1939 or older, with a median build year in the 1950s, and the city counts about 9,400 housing units. Mid-century capes and ranches fill the rest.',
  ground:
    'Gardner sits at about 1,063 feet above sea level, with Reservoir Hill topping 1,280 feet near the center. That is high ground for Worcester County: colder winters, more snow load and more freeze-thaw cycles than the Boston area. Crystal Lake lies at the heart of the city, and water is only a small share of Gardner’s 23 square miles.',
  landmarks: [
    'Crystal Lake',
    'Reservoir Hill',
    'Gardner Heritage State Park',
    'Dunn State Park',
    'Mount Wachusett Community College',
    'Central Street at Heywood Place',
    'Blue Moon Diner',
    'West Gardner Square Historic District',
  ],
  roads: ['Route 2'],
  permits: [RRP_INTERIOR, RRP_EXTERIOR],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'gardner/interior-painting',
  title: 'Interior Painting in Gardner, MA: Chair City Homes',
  description:
    'Interior painting in Gardner, MA for factory-era two-families and mid-century capes: plaster and trim prep, lead-safe work in pre-1978 rooms.',
  h1: 'Interior Painting for Gardner Houses and Apartments',
  lede:
    'Walls, ceilings and woodwork in a city built around furniture shops, where the rooms are older than the paint on them.',
  intro: [
    'When Gardner was turning out about four million chairs a year in the early 1900s, the housing went up fast and close to the factories. That is why so many Gardner interiors today are narrow two- and three-family layouts with plaster walls, deep window casings and staircases that every household in the building uses. A repaint in those rooms is mostly a repair job with color at the end.',
    'Roughly four in ten homes in the city date to 1939 or earlier, and most of the rest are mid-century capes and ranches. That mix means two different painting jobs: plaster and heavy trim in the old core, and drywall with flat hollow-core doors in the newer streets. This page covers what to expect in each and what to ask any painter you invite in.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Lath and Layers: What Old Gardner Rooms Hide',
      paragraphs: [
        'Plaster applied over wood lath behaves differently from drywall. It cracks along the lines where the lath moves, it can loosen from the lath and bulge, and it has usually been patched, skimmed and repainted several times. Tapping a wall with a knuckle tells you a lot: a dull thud near a ceiling corner often means plaster that has let go.',
        'Before color, we look for the cause of each flaw. A hairline crack that keeps coming back is movement, and it needs flexible patching and a note to you. A brown ring on the ceiling is a past leak, and it needs a stain-blocking primer once you are sure the leak is fixed. Painting over either without that step is the most common reason a fresh coat looks bad by spring.',
        'Gardner’s elevation of about 1,063 feet also matters inside the house. Heating season is long, so radiator walls and window sills dry out and flake first, and cold exterior corners can show condensation and mildew on a bedroom wall.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Gardner Rooms Built Before 1978',
      intro:
        'A large share of the city’s housing predates 1978, so any paid painter who sands or scrapes should be able to explain the lead rules before work begins.',
      permit: RRP_INTERIOR,
    },
    {
      kind: 'cards',
      heading: 'Room-by-Room Trouble Spots in Older Gardner Homes',
      intro: 'Where we expect to spend extra prep time in this housing stock.',
      items: [
        {
          title: 'Shared stairwells in two- and three-deckers',
          text: 'Handrails, newel posts and wall corners take years of scuffs. They need a hard-wearing enamel and a thorough cleaning first, or the new paint peels in strips.',
        },
        {
          title: 'Kitchens with old gloss on the walls',
          text: 'Decades of cooking leaves a greasy film under the paint. It gets degreased and scuff-sanded; skipping that is why new paint beads up and flakes.',
        },
        {
          title: 'Bathrooms with no exhaust fan',
          text: 'Many older baths vent through a window. Mildew shows up on the ceiling first, so we use a mildew-resistant primer and suggest a fan if there is none.',
        },
        {
          title: 'Attic bedrooms under sloped ceilings',
          text: 'Knee walls, angled ceilings and tight corners slow the work. Cold roof planes can also show nail pops and condensation staining.',
        },
        {
          title: 'Radiator walls and window returns',
          text: 'Heat dries the finish and the wood moves with the seasons, so caulk lines crack. Flexible caulk and a good primer keep them closed longer.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Furnished Gardner Apartment Ready to Paint',
      intro: 'Many Gardner interiors are lived-in units, so the order of work protects your belongings and the people in the next unit.',
      steps: [
        {
          title: 'Decide which rooms close and when',
          desc: 'Work is staged so one bedroom or the kitchen is offline at a time. Tell the painter which room you need first and which door you use daily.',
        },
        {
          title: 'Clear the walls, group the furniture',
          desc: 'Furniture goes to the room center and under plastic. In a shared building, hallway landings and common stairs get covered too.',
        },
        {
          title: 'Dust-controlled prep',
          desc: 'In a pre-1978 room, wet scraping, covered floors and a HEPA vacuum are the baseline, not extras.',
        },
        {
          title: 'Prime and patch, then wait',
          desc: 'Primer needs time to dry before the finish coat. Painters who rush it leave patches that flash through the color.',
        },
        {
          title: 'Finish coats and a walk-through',
          desc: 'Two coats on walls, then trim. Walk each room in daylight and again with lamps on, because both show different flaws.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint Sheen by Room in a Gardner House',
      intro: 'Sheen affects how a finish looks on imperfect plaster and how well it cleans.',
      columns: ['Room or surface', 'Sheen to consider', 'Why here'],
      rows: [
        ['Plaster ceilings with old patches', 'Flat', 'Hides roller marks and uneven surfaces better than any glossier option.'],
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Forgiving on walls that are not perfectly flat.'],
        ['Kitchens and baths', 'Satin', 'Wipes clean and resists moisture on walls that fog during winter.'],
        ['Door and window trim', 'Semi-gloss', 'Stands up to hands and vacuum bumps; shows imperfections, so prep matters most here.'],
        ['Stair rails and balusters', 'Satin or semi-gloss enamel', 'Constant handling wears flat paint to a shine in a year.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask a Painter Before Booking a Gardner Interior',
      intro: 'A short list that sorts the careful bidders from the rest.',
      items: [
        'Was the house built before 1978, and how will you handle dust if any wall is scraped or sanded?',
        'Can you show proof of lead-safe certification for the firm?',
        'How do you repair plaster cracks, and what do you do about one that keeps returning?',
        'Do you prime stains and bare spots, or only paint over them?',
        'Which rooms will be unusable at any one time?',
        'How many coats are in the price on walls and on trim?',
        'Who takes out outlet covers and returns them?',
        'What will you do if you open a wall and find water damage or a hidden repair?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Gardner two-family need a lead-safe painter if I live in one unit and rent the other?',
      a: 'In a pre-1978 building, yes in practice. EPA’s page says the homeowner exemption does not apply if you rent all or part of the home, so a paid painter should be certified and the work should follow lead-safe practices for the whole job.',
    },
    {
      q: 'Why does the paint peel in my old Gardner kitchen soon after repainting?',
      a: 'The usual cause is a greasy or glossy layer left under the new coat. Old kitchens collect cooking film, and gloss alkyd paint does not accept a new coat without cleaning and scuff-sanding. A bonding primer is often the fix.',
    },
    {
      q: 'Can plaster cracks in an older Gardner house be fixed before painting?',
      a: 'Most can. Static cracks are filled and primed, and a moving crack over a door or window may need mesh tape and flexible compound. If a ceiling section is loose from the lath, it needs repair first or the paint will fail.',
    },
    {
      q: 'Is it better to paint the interior of a Gardner house in winter?',
      a: 'Interior paint can go on in any season if the rooms are heated enough to dry it, ideally above about 50 degrees. Winter makes ventilation harder, so ask how the painter plans to air the rooms between coats.',
    },
    {
      q: 'How should I prepare a rented unit in Gardner for painting between tenants?',
      a: 'Empty the unit, note stains and damaged plaster, and ask for repairs and primer before color. Turnover jobs go faster when the painter sees the unit first and knows if it is a pre-1978 building.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Gardner',
      href: '/gardner/exterior-painting',
      note: 'Siding, trim and the season windows for painting outside at 1,000 feet.',
    },
    {
      label: 'Cabinet refinishing in Gardner',
      href: '/gardner/cabinet-refinishing',
      note: 'A way to refresh an older kitchen without a full remodel.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'The longer guide behind the pre-1978 rules above.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'A larger city with its own mix of triple-deckers and older single-families.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send the room list and the year the house was built.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'gardner/exterior-painting',
  title: 'Exterior House Painting in Gardner, MA: Hilltop Weather',
  description:
    'Exterior painting in Gardner, MA, a hilltop city over 1,000 feet up: scraping and priming old clapboard, freeze-thaw wear, and when the paint season is.',
  h1: 'Exterior House Painting in Gardner, Massachusetts',
  lede:
    'Clapboard, shingles and trim on a city that sits at about 1,063 feet, where snow load and freeze-thaw decide how long a paint job lasts.',
  intro: [
    'Gardner is higher than most of Worcester County. The city sits around 1,063 feet above sea level, and Reservoir Hill near the center tops 1,280 feet. That elevation means longer winters and more cycles of freezing and thawing than at the coast, and it is hard on any film of paint on wood. Water gets behind a failing coat, freezes, and lifts it off in sheets.',
    'The housing adds its own demands. About four in ten Gardner homes were built in 1939 or earlier, many of them wood-frame two-families and three-deckers with tall walls and several layers of old paint. This page explains how exposure and house age shape an exterior painting job here, and what to expect from a careful contractor.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Hilltop Weather Wears Paint in Gardner',
      intro: 'Four ways the local climate shows up on a house exterior.',
      items: [
        {
          title: 'Freeze-thaw lifts the coat from behind',
          text: 'Moisture gets under cracked paint or a gap in caulk, freezes overnight, and pushes the film away from the wood. March and April are when it shows.',
        },
        {
          title: 'Snow and ice at roof edges',
          text: 'Ice dams back water up under shingles and down the wall. Stains and peeling under eaves and above porch roofs are the first sign.',
        },
        {
          title: 'Wind on exposed ridges',
          text: 'Houses on higher streets catch wind-driven rain on the windward wall. That side usually fails years before the sheltered one.',
        },
        {
          title: 'Shade, damp and mildew',
          text: 'North walls and lots under mature trees stay damp longer. Mildew takes hold on them and needs washing before any primer.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping a Pre-1978 Gardner House: The Lead Rule',
      intro:
        'Exterior prep is where old lead paint gets disturbed most, so the rule matters before the ladders go up.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'prose',
      heading: 'Three-Deckers, Capes and Clapboard: Prep by House Type',
      paragraphs: [
        'On a factory-era two- or three-family, the walls are tall, the porches are stacked, and the trim is often decorative. Scaffolding or lifts are usually needed above the second floor, and the upper porch decks, railings and column bases are common rot points. Ask how rotted wood will be handled and whether it is priced separately from painting.',
        'Mid-century capes and ranches are lower and simpler, with fewer ladders, but the siding may be older aluminum, vinyl or asbestos-cement shingles. Painting vinyl takes a color rated for it, and shingles of unknown type need testing before sanding. A painter who simply starts scraping without asking what the siding is has skipped a basic step.',
        'Wood clapboard is the most common surface on older Gardner streets. It needs washing, scraping of loose paint, spot-priming of bare wood, caulking of joints that move, and two finish coats. Back-brushing the first coat into the grain helps it grip.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Gardner Painting Calendar',
      intro: 'At this altitude the window for exterior work is shorter than in eastern Massachusetts.',
      items: [
        {
          title: 'After the March melt',
          text: 'A good time to inspect. Walk the house after the melt and mark peeling, soft wood and failed caulk. Wait until walls are dry before painting.',
        },
        {
          title: 'First dry stretch, June',
          text: 'Often the first reliable stretch of dry days. Shorter nights mean paint cures without overnight dew or frost.',
        },
        {
          title: 'August and the steadiest weather',
          text: 'The window with the most steady weather. Book early, since good painters fill their calendars.',
        },
        {
          title: 'September nights at 1,000 feet',
          text: 'Still workable but temperature drops at night. Check the label for minimum application temperatures and expect shorter working days.',
        },
        {
          title: 'January to March: plan, do not paint',
          text: 'Not a season for exterior painting. Use it to plan the project, choose colors and schedule.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Gardner Houses',
      columns: ['Siding', 'How it holds paint', 'What to ask the painter'],
      rows: [
        ['Wood clapboard', 'Good with proper prep, but expands and contracts with moisture.', 'How will loose paint be removed, and is lead-safe prep planned?'],
        ['Wood shingles', 'Absorbent. Needs a coating suited to rough surfaces.', 'Will it be brushed, rolled or sprayed, and how is the primer applied?'],
        ['Aluminum siding', 'Chalks over time and can be painted after cleaning.', 'Which primer and paint are rated for metal siding?'],
        ['Vinyl siding', 'Can fade, and darker colors can warp it from heat.', 'Is the new color light enough for vinyl?'],
        ['Asbestos-cement shingles', 'Hard and brittle. Should not be sanded or scraped.', 'Has the material been identified before any prep?'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Careful Exterior Job Looks Like on Gardner Clapboard',
      steps: [
        {
          title: 'Wash and let dry',
          desc: 'Mildew, chalk and dirt come off first. Paint does not bond to a dirty surface.',
        },
        {
          title: 'Scrape and sand loose paint',
          desc: 'Only failed paint is removed, with dust controlled in pre-1978 houses and drop cloths laid on the ground.',
        },
        {
          title: 'Repair rot and set nails',
          desc: 'Soft boards are patched or replaced, and popped nails are driven or replaced so they do not rust through the new coat.',
        },
        {
          title: 'Prime bare wood',
          desc: 'Bare spots are primed the same day. Left open overnight, raw wood soaks up moisture.',
        },
        {
          title: 'Caulk joints that move',
          desc: 'Gaps at trim and corners are filled with exterior caulk that stays flexible through winter cold.',
        },
        {
          title: 'Two finish coats',
          desc: 'Paint applied in dry, moderate weather, with the sun off the wall if possible, and the second coat after the first has cured.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign an Exterior Contract in Gardner',
      items: [
        'Is the house pre-1978, and is the firm lead-safe certified?',
        'How is rotted wood handled, and what does extra carpentry cost per board?',
        'How many coats of primer and finish are included?',
        'What season will the work happen in, and what happens if the weather changes?',
        'Are lifts or scaffolding needed on a three-story wall?',
        'How are shrubs, porches and the neighbor’s driveway protected?',
        'Which products are specified, and are they rated for exterior use in cold weather?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Gardner house need repainting outside?',
      a: 'There is no single number. Wood siding facing wind and sun can need attention sooner than shaded walls, and quality of prep decides more than the calendar. Look for peeling, chalking, cracked caulk and soft wood rather than counting years.',
    },
    {
      q: 'Can I paint my Gardner house in October?',
      a: 'Sometimes, but at this elevation nights drop below the label minimums early. Paint needs the surface and air above a set temperature while it dries, and morning dew can ruin a coat. Ask your painter what their cut-off temperature is.',
    },
    {
      q: 'Why does paint peel on the north side of my Gardner house first?',
      a: 'That side stays damp. Without sun to dry it, moisture builds in the wood, mildew grows and paint loses its grip. Wash, treat, prime and consider extra caulking on that wall.',
    },
    {
      q: 'Do I need to test for lead before repainting an old Gardner three-decker?',
      a: 'In a pre-1978 building a paid contractor should follow lead-safe practices whether or not the paint tests positive. EPA says the rule applies to rentals, and a three-decker is rarely an owner-only home.',
    },
    {
      q: 'Is it worth repairing rotted porch trim before painting in Gardner?',
      a: 'Yes. Paint over soft wood fails fast, especially on porch floors, rails and column bases where water collects. Replace or patch first, then prime every cut edge.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Gardner',
      href: '/gardner/interior-painting',
      note: 'The same older houses, painted from the inside.',
    },
    {
      label: 'Commercial painting in Gardner',
      href: '/gardner/commercial-painting',
      note: 'Larger exteriors, storefronts and old shop buildings.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How to pick a paint that handles cold and moisture.',
    },
    {
      label: 'Exterior painting in Grafton',
      href: '/grafton/exterior-painting',
      note: 'Another Worcester County town to compare housing and exposure.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Include siding type and the year the house was built.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'gardner/cabinet-refinishing',
  title: 'Cabinet Refinishing in Gardner, MA: Older Kitchens',
  description:
    'Cabinet refinishing in Gardner, MA: painting or refinishing solid-wood kitchens in older homes, when refinishing beats replacing, and what it involves.',
  h1: 'Kitchen Cabinet Refinishing in Gardner, MA',
  lede:
    'Painted and stained finishes for the solid-wood cabinets in Gardner’s older kitchens, and a clear look at when replacing makes more sense.',
  intro: [
    'Gardner built its name on wood furniture, and a lot of its homes still have the solid-wood cabinets to show for it. In a house from the early 1900s or the mid-century years, the kitchen boxes are often better built than many new stock cabinets: real wood frames, dovetailed or nailed drawers and doors that still close square. What has failed is the finish, not the cabinet.',
    'That is the case for refinishing in Gardner. With roughly four in ten homes dating to 1939 or earlier and most of the rest from the mid-century decades, plenty of kitchens have good cabinets in tired condition. This page explains how refinishing works, how to tell if yours qualify, and what to ask before you hand over the keys.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Can Your Gardner Cabinets Be Refinished? A Quick Test',
      intro: 'Open every door and drawer and check these before getting any quote.',
      items: [
        'Are the boxes and frames solid wood or plywood, with no swollen particleboard at the sink base?',
        'Do the doors hang flat, or are some warped or twisted?',
        'Do drawers slide, or is the problem only a worn runner that can be replaced?',
        'Is the layout still workable, with enough counter and landing space beside the stove?',
        'Is the finish worn but sound, or flaking off in sheets?',
        'Are hinges and pulls worth keeping, or are you planning new hardware?',
        'Do you want to keep the same wood tone, or change to paint?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Gardner Kitchen Edition',
      columns: ['Option', 'What changes', 'Best fit', 'Watch out for'],
      rows: [
        ['Refinish (paint or stain)', 'Finish only. Boxes and doors stay.', 'Solid, well-built cabinets with worn surfaces.', 'Hides nothing: dents and gaps stay unless repaired.'],
        ['Reface', 'New doors and veneer over the old frames.', 'Sound boxes where you want a different door style.', 'Costs more than refinishing and depends on the frames being flat.'],
        ['Replace', 'Everything new, often with a new layout.', 'Water-damaged boxes, awkward layouts or a full remodel.', 'Longest disruption and the most waste.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Gardner Kitchens Look Like Across the Decades',
      paragraphs: [
        'In the older core, the kitchen is often a small room at the back of a two-family, with a pantry or a built-in hutch from a time when kitchens had furniture-style storage. Those pieces are worth keeping when the wood is good. Stripping them can be wasteful; a clean, well-prepped repaint often looks better and preserves the character.',
        'Mid-century capes and ranches usually have a compact U or galley layout with flush or shaker-style doors. Wood from that period is often birch or maple veneer, and the finish has yellowed. Those cabinets respond well to a new color or a refreshed clear finish after sanding.',
        'Later renovations from past decades may have laminate or thermofoil doors. Those need a bonding primer to accept paint, and thermofoil that is peeling at the edges is usually a replace-the-door case.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Is Done, Door by Door',
      intro: 'The finish is only as good as the prep underneath it.',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts come off and are numbered so they go back where they came from.',
        },
        {
          title: 'Degrease and clean',
          desc: 'Kitchen cabinets collect cooking film. Without a thorough clean, primer will not stick.',
        },
        {
          title: 'Repair and fill',
          desc: 'Old hinge holes, dents and gouges are filled and sanded flat. Loose joints are glued or tightened.',
        },
        {
          title: 'Sand and prime',
          desc: 'A bonding primer goes on to hold paint on sealed or glossy surfaces and to block tannin bleed on oak and maple.',
        },
        {
          title: 'Finish coats with cure time',
          desc: 'Thin, even coats with time between them. Rushing the cure is why some painted cabinets chip in months.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Doors are rehung, hinges adjusted, and the reveal between doors checked so everything lines up.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices That Suit an Older Gardner Kitchen',
      items: [
        {
          title: 'Painted satin or semi-gloss',
          text: 'A hard, cleanable paint in white, gray or a deeper color. It is the most common choice and hides worn stain colors.',
        },
        {
          title: 'Stain and clear coat',
          text: 'Keeps the wood grain visible. Works best on cabinets with attractive grain and a sound existing finish.',
        },
        {
          title: 'Uppers and lowers in different colors',
          text: 'Painted uppers with a different lower color, or painted cabinets with a natural-wood island. It breaks up a small kitchen visually.',
        },
        {
          title: 'Glaze or distressing',
          text: 'A decorative finish that suits some older homes but takes more labor and shows wear faster in a busy kitchen.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Job Around a Gardner Year',
      items: [
        {
          title: 'Closed-window winter kitchens',
          text: 'Closed windows mean limited ventilation. Good for planning and ordering hardware, but ask how fumes and dust will be controlled.',
        },
        {
          title: 'April, windows cracked open',
          text: 'Moderate humidity and open windows help finishes cure. A common time to refresh before graduations and family visits.',
        },
        {
          title: 'July humidity and slow curing',
          text: 'Humidity slows curing. Air conditioning or a dehumidifier helps if the kitchen is closed off.',
        },
        {
          title: 'Dry fall air before Thanksgiving',
          text: 'Dry air and mild days. A good window before holidays when the kitchen gets heavy use.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Are my old solid-wood kitchen cabinets in Gardner worth refinishing?',
      a: 'Often, yes. Solid wood frames and doors from older houses are frequently sturdier than modern stock cabinets. If the boxes are sound and the layout works, a refinish costs less than replacement and keeps what is good.',
    },
    {
      q: 'Can painted cabinets hold up in a Gardner winter kitchen with a steaming kettle?',
      a: 'With good prep and a hard cabinet paint, yes. Steam and temperature swings are tough on finishes, so degreasing, bonding primer and full cure time matter more than the color.',
    },
    {
      q: 'My Gardner cabinet doors have a peeling plastic coating. Can they be painted?',
      a: 'They can sometimes be painted with a bonding primer, but peeling thermofoil at the edges usually means the doors should be replaced while the boxes are kept.',
    },
    {
      q: 'How long should I stay out of the kitchen during a cabinet refinish?',
      a: 'It depends on the scope and the product. Doors are often finished off-site or in a separate space, but the boxes in your kitchen need drying time. Ask for a day-by-day plan and when you can safely put things back.',
    },
    {
      q: 'Can you change a dated oak finish to a lighter color in a Gardner kitchen?',
      a: 'Yes, by painting. Oak grain shows through unless it is filled, so ask whether the contractor will fill the grain for a smooth look or leave it visible deliberately.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Gardner',
      href: '/gardner/interior-painting',
      note: 'Walls and trim to match the new cabinet color.',
    },
    {
      label: 'Cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'The longer comparison of both routes.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'Sheen choices explained for kitchens.',
    },
    {
      label: 'Cabinet refinishing in Westborough',
      href: '/westborough/cabinet-refinishing',
      note: 'A different town with different housing eras.',
    },
    {
      label: 'Get a free estimate',
      href: '/contact',
      note: 'Send photos of the kitchen and the cabinet condition.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'gardner/commercial-painting',
  title: 'Commercial Painting in Gardner, MA: Shops & Offices',
  description:
    'Commercial painting in Gardner, MA: storefronts, former factory space, offices and rental buildings, planned around open hours and occupied floors.',
  h1: 'Commercial Painting for Gardner Businesses',
  lede:
    'Storefronts, shop floors, offices and multi-unit buildings in a city that grew around furniture factories and still makes things.',
  intro: [
    'Gardner’s commercial buildings reflect its past. The chair and furniture industry filled the city with brick and wood-frame shop buildings, and some of that stock has been reused for new tenants. Standard Chair of Gardner, Saloom Furniture and Seaman Paper still operate, and Wood You Build It opened a Gardner manufacturing site in 2023, so making things remains part of the local economy.',
    'Downtown, Central Street and the blocks around Heywood Place hold storefronts, offices and restaurants. Each building type needs a different plan, and the most important factor is usually not the paint but the schedule: when the space can be empty, when customers or staff need access, and how long the coating needs to cure.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Painting Job Around a Working Gardner Business',
      intro: 'An occupied building needs a written plan before the first can is opened.',
      steps: [
        {
          title: 'Walk the space with the person who knows the day',
          desc: 'The manager or owner knows when deliveries, shifts and customer rushes happen. That decides the work window.',
        },
        {
          title: 'Map the zones',
          desc: 'Break the building into areas that can close for a day or a night: front counter, back office, stockroom, restrooms.',
        },
        {
          title: 'Choose low-odor products where people stay',
          desc: 'Offices, dining rooms and clinics need low-odor, low-VOC options so the space reopens quickly.',
        },
        {
          title: 'Work off-hours where needed',
          desc: 'Evening and weekend crews keep the doors open during the day. Confirm how access and alarms are handled.',
        },
        {
          title: 'Protect inventory and equipment',
          desc: 'Shelving, machines, displays and records are covered or moved before prep and spraying.',
        },
        {
          title: 'Sign off zone by zone',
          desc: 'Walk each area before it reopens, with a punch list for touch-ups.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types in Gardner and What Each Needs',
      columns: ['Building', 'Typical surfaces', 'Main concern'],
      rows: [
        ['Downtown storefronts on Central Street', 'Painted wood trim, brick, signage panels, metal doors', 'Curb appeal and keeping the entrance open during business hours.'],
        ['Former factory and shop buildings', 'Brick, concrete block, steel, wood floors', 'Large surfaces, high ceilings, and old coatings of unknown type.'],
        ['Offices and clinics', 'Drywall, trim, doors', 'Low odor, quick turnaround, and working around staff.'],
        ['Restaurants and diners', 'Washable walls, kitchen areas, exterior signs', 'Grease-resistant finishes and short closures.'],
        ['Rental buildings and multi-unit properties', 'Hallways, stairwells, exteriors, unit turnovers', 'Pre-1978 lead rules and scheduling across tenants.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Brick and Block: Painting the Gardner Factory Stock',
      paragraphs: [
        'Older brick and masonry buildings in New England take paint differently from wood. Moisture moves through brick, so a coating that seals it shut can trap water and peel. A breathable masonry paint suits these walls better, after loose and flaking material is removed and the surface is cleaned.',
        'Interior spaces in converted shop buildings may have old oil-based coatings on trim and concrete block walls. Testing a small patch for adhesion tells you whether a primer is enough or the surface needs more prep.',
        'On high walls, lifts or scaffolding drive the schedule. Ask whether equipment rental is in the proposal, and how the work will be protected from traffic around the site.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Rental and Mixed-Use Buildings: The Pre-1978 Lead Rule',
      intro:
        'Many commercial and mixed-use buildings in older cities also have apartments above, which brings the lead rules into the project.',
      permit: RRP_HUB,
    },
    {
      kind: 'cards',
      heading: 'Where Gardner Commercial Paint Jobs Go Wrong',
      items: [
        {
          title: 'Choosing a finish for looks, not use',
          text: 'A flat paint in a busy hallway or kitchen scuffs and cannot be cleaned. Match sheen to traffic and washing.',
        },
        {
          title: 'No plan for cure time',
          text: 'Floors, doors and equipment coated with products that need hours to cure can reopen too soon. Dates should reflect cure, not just application.',
        },
        {
          title: 'Skipping surface testing',
          text: 'Old coatings of unknown type can fail under new paint. Adhesion tests prevent a repaint of the repaint.',
        },
        {
          title: 'Ignoring winter',
          text: 'Exterior work in cold weather is limited by temperature, so schedule it for the warmer months rather than hoping for a late warm spell.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Include in a Commercial Scope for a Gardner Property',
      items: [
        'Square footage or elevations by area, with heights noted for lifts.',
        'Surfaces to be painted and surfaces to be left alone.',
        'Hours the crew can work and who gives them access.',
        'Product requirements for odor, durability or washability.',
        'Protection plan for inventory, machines and records.',
        'Lead-safe requirements if any part of the building predates 1978.',
        'Cleanup, disposal and a final walk-through.',
        'Contact for questions on site during the work.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Gardner restaurant be repainted without closing for several days?',
      a: 'Often by staging. Dining rooms and restrooms can be done in overnight shifts, while kitchens need their own plan. Ask for a zone-by-zone schedule and low-odor products.',
    },
    {
      q: 'What paint works on an old brick storefront in downtown Gardner?',
      a: 'Brick should be able to breathe. A masonry or elastomeric product made for brick, after cleaning and removal of loose paint, is better than a coating that traps moisture. Ask your painter what product they propose and why.',
    },
    {
      q: 'How do I paint around tenants in a mixed-use Gardner building?',
      a: 'Give notice, set a schedule by unit, and cover shared stairs and hallways. If the building predates 1978, EPA’s rule applies to rentals, so ask the contractor for lead-safe certification.',
    },
    {
      q: 'Should a manufacturing space in Gardner be painted differently from an office?',
      a: 'Often yes. Shop floors and walls may need coatings that resist abrasion, oil and washing, and safety markings may be part of the scope. Describe the use and the equipment so the contractor can choose properly.',
    },
    {
      q: 'Is it better to repaint a Gardner commercial exterior in spring or summer?',
      a: 'Warmer months are safer for coatings that need dry conditions. Spring can be damp and cold at this elevation, and early fall nights can fall below product minimums, so late spring through summer is usually the dependable stretch.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Gardner',
      href: '/gardner/exterior-painting',
      note: 'Siding and trim details for older buildings.',
    },
    {
      label: 'Interior painting in Gardner',
      href: '/gardner/interior-painting',
      note: 'Offices, hallways and apartment turnovers.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A longer guide to scoping and scheduling.',
    },
    {
      label: 'Commercial painting in Shrewsbury',
      href: '/shrewsbury/commercial-painting',
      note: 'Another central Massachusetts market for comparison.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe the building, the hours and the surfaces.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const gardnerHub: LocalPage = {
  key: 'gardner',
  title: 'Painting Contractor in Gardner, MA | Mass Painters Pro',
  description:
    'Painting in Gardner, MA, the Chair City: interior, exterior, cabinet and commercial work for older hilltop homes and shops. Free online estimate.',
  h1: 'Painters Serving Gardner, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting for the Chair City, a hilltop city of older wood-frame houses and former factory buildings.',
  intro: [
    'Gardner, in northern Worcester County, calls itself the Chair City. In 1910 it had twenty chair factories making around four million chairs a year, and the houses built for the people who worked in them are still the heart of the city. Today the city has about 9,400 housing units, with roughly four in ten dating to 1939 or earlier.',
    'Painting here is shaped by two facts: the age of the houses and the altitude. At about 1,063 feet, with Reservoir Hill above 1,280, Gardner gets harder winters than most of eastern Massachusetts. This page explains how that affects each type of work and points you to the page for the service you need.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Quick Reading of Gardner for Anyone Planning Paint',
      paragraphs: [
        'The city covers about 23 square miles, centered on Crystal Lake and Reservoir Hill, with downtown along Central Street. West Gardner has its own historic square. Gardner Heritage State Park, Dunn State Park and Mount Wachusett Community College sit within the city, and Route 2 runs along its edge.',
        'For a homeowner, that means a wide spread of properties: old three-deckers and two-families near the original shops, mid-century capes and ranches on later streets, and hilltop houses that catch wind and weather. No single painting plan fits all of them.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Chair City Roots and What They Mean for Your Walls',
      paragraphs: [
        'Gardner’s furniture history shows up in small ways in its houses. Wood was the local trade, so many homes have generous wood trim, built-in cabinets and porches with turned posts. That woodwork is worth keeping and worth painting well, because decades of paint layers and weather exposure eventually need proper prep rather than another quick coat.',
        'Today Standard Chair of Gardner, Saloom Furniture and Seaman Paper still operate in the city, and downtown hosts the annual Chair Luge on the last Saturday in September. For a property owner, the lesson is practical: the city has real, working buildings of many ages, and a painter should ask about each one instead of applying a single formula.',
        'If you own an investment property, the picture is slightly different. Two- and three-family buildings need exterior work on a cycle, stairwells and hallways need durable finishes, and unit turnovers need a quick, clean repaint. Describing the building type up front helps match the scope to the property.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Gardner Angles',
      intro: 'Each service has its own page with local detail.',
      items: [
        {
          title: 'Old plaster and shared stairs',
          text: 'Plaster and heavy trim in older houses, shared stairwells in multi-family buildings, and lead-safe prep. See interior painting in Gardner.',
        },
        {
          title: 'Hilltop freeze-thaw and clapboard',
          text: 'Freeze-thaw at altitude, clapboard prep, siding types and the short paint season. See exterior painting in Gardner.',
        },
        {
          title: 'Furniture-town kitchens',
          text: 'Solid-wood kitchens worth saving in an old furniture town. See cabinet refinishing in Gardner.',
        },
        {
          title: 'Central Street and shop buildings',
          text: 'Downtown storefronts, shop buildings, offices and mixed-use property. See commercial painting in Gardner.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Gardner Service Fits Which Property',
      columns: ['Property', 'Start with', 'Why'],
      rows: [
        ['Three-decker or two-family near downtown', 'Exterior and interior', 'Tall walls, shared stairs and likely lead paint under old coats.'],
        ['Mid-century cape or ranch', 'Interior or cabinets', 'Sound structures where finishes and kitchens have aged.'],
        ['Hilltop house with wind exposure', 'Exterior', 'Weather wears the exposed wall first.'],
        ['Shop, office or restaurant', 'Commercial', 'Schedules matter as much as products.'],
        ['Rental property of any age', 'Interior or exterior with lead-safe check', 'EPA’s rule covers rentals built before 1978.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Rule That Touches Most Older Gardner Painting',
      intro:
        'There is no special Gardner ordinance we have confirmed for painting, but a federal rule affects many jobs in a city this old.',
      permit: RRP_HUB,
    },
    {
      kind: 'seasons',
      heading: 'How the Year Runs for Painting in Gardner',
      items: [
        {
          title: 'January through March, inside only',
          text: 'Interior projects, cabinet work and planning. Exterior painting waits.',
        },
        {
          title: 'April, after the thaw',
          text: 'Inspect the house after the thaw and book the exterior while calendars are open.',
        },
        {
          title: 'June to August, outside',
          text: 'The main exterior window, and a good time for commercial exteriors.',
        },
        {
          title: 'September and October, wrapping up',
          text: 'Finish exterior work before nights drop too low, then shift to interiors.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request an Estimate for a Gardner Property',
      intro: 'Have these ready and the conversation will be quicker and more accurate.',
      items: [
        'The year the building was built, or your best guess.',
        'Whether any part of it is rented.',
        'The siding type, if it is an exterior job.',
        'Photos of any peeling, stains or rot.',
        'The rooms, cabinets or surfaces involved.',
        'Your preferred season and any date you cannot move.',
        'Whether the building is occupied during work.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why do Gardner houses need different paint plans than houses near Boston?',
      a: 'Gardner sits at about 1,063 feet, so winters are longer and freeze-thaw cycles more frequent than near the coast. Plus, the city’s housing is older, with about four in ten homes built in 1939 or earlier.',
    },
    {
      q: 'Where do I request a painting estimate for my Gardner property?',
      a: 'Use the online form on the contact page. Describe the property, the services you want and the year it was built, and add photos if you have them.',
    },
    {
      q: 'What kinds of buildings does painting in Gardner usually involve?',
      a: 'A mix of three-deckers and two-families, mid-century capes and ranches, downtown storefronts, former factory buildings and offices. Each type has different prep needs.',
    },
    {
      q: 'Does Gardner have a historic district that limits exterior colors?',
      a: 'We have not confirmed any local rule that limits paint colors. A West Gardner Square Historic District exists, so if your house is near it, ask the city before choosing a color or a material.',
    },
    {
      q: 'Is it worth painting a Gardner house I plan to sell?',
      a: 'Fresh exterior paint and clean, neutral interiors are among the simplest ways to improve how a house presents. Prioritize peeling areas, entry doors and trim, and ask for a scope that matches your timeline.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Gardner',
      href: '/gardner/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Gardner',
      href: '/gardner/exterior-painting',
      note: 'Weather, siding and the season window.',
    },
    {
      label: 'Cabinet refinishing in Gardner',
      href: '/gardner/cabinet-refinishing',
      note: 'Solid-wood kitchens, painted or stained.',
    },
    {
      label: 'Commercial painting in Gardner',
      href: '/gardner/commercial-painting',
      note: 'Storefronts, shops and offices.',
    },
    {
      label: 'Painting in Worcester',
      href: '/worcester',
      note: 'The nearest large city, for comparison.',
    },
  ],
};

export const gardnerPages: LocalPage[] = [interior, exterior, cabinets, commercial];
