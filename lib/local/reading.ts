import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * READING, MA.
 *
 * Sources used:
 *  - Housing age and type: NeighborhoodScout Reading (2023) and Point2Homes
 *    Reading demographics (median year built 1960; about 35% mid-century,
 *    about 27-28% pre-1940, about 23% 1970-1999; about 71% single-family detached)
 *  - ZIP 01867, Route 28, I-93, I-95/Route 128, Parker Tavern (1694): Wikipedia, Reading
 *  - Common Historic District, National Register 1985 (Main and Salem Streets)
 *  - Ipswich River headwaters in the Wilmington-Reading area (USGS); Bare Meadow
 *    Brook and Walkers Brook on the town flood map (readingma.gov)
 *  - EPA Renovation, Repair and Painting rule: epa.gov (page opened)
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to perform work that disturbs paint in housing built before 1978 must be certified in lead-safe work practices, and that includes sole proprietorships.',
    'The rule also covers child-occupied facilities such as childcare centers and preschools built before 1978.',
    'Homeowners working on their own home are generally not covered, but the rule applies if you rent out all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'A landlord or property manager has to follow the rule when work disturbs paint in a rental.',
    'Massachusetts is one of the states authorized to run its own version of the program.',
  ],
};

const RRP_INTERIOR: PermitFact = {
  authority: 'EPA Renovation, Repair and Painting Rule (interior sanding and scraping)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'A firm paid to sand, scrape or otherwise disturb painted walls and trim in a home built before 1978 has to be certified in lead-safe work practices.',
    'The EPA page says this covers every kind of firm, down to a one-person business.',
    'Owners doing their own work in their own home are generally outside the rule, but a landlord renting out the unit is not.',
  ],
};
const RRP_EXTERIOR: PermitFact = {
  authority: 'EPA Renovation, Repair and Painting Rule (exterior prep)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Per the EPA page, a contractor paid to disturb paint on a house built before 1978 must hold certification and use lead-safe practices, which matters when old siding and trim are scraped.',
    'Childcare centers and preschools built before 1978 fall under the same rule, so a home daycare is covered.',
    'Massachusetts appears on the EPA list of states authorized to run their own version of the program.',
  ],
};
const RRP_HUB: PermitFact = {
  authority: 'EPA lead-safe painting rule, summary',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The EPA requires paid painters and renovators to be certified when work disturbs paint in housing built before 1978.',
    'Renters are protected too: the page says a landlord or property manager must follow the rule when work disturbs paint.',
  ],
};


export const readingProfile: CityProfile = {
  slug: 'reading',
  county: 'Middlesex County',
  zips: ['01867'],
  areas: ['Reading Common and downtown', 'Birch Meadow', 'the Washington Street corridor'],
  housing:
    'About 71% of Reading’s housing units are single-family detached, and the median home was built around 1960. Roughly 35% of the stock is mid-century (capes, ranches and early split-levels), around 27 to 28% was built before 1940, and about 23% dates from 1970 to 1999. That mix puts a large share of Reading homes in the age range where lead-based paint is likely under newer coats.',
  ground:
    'Reading sits at the headwaters of the Ipswich River, in the Wilmington-Reading area, and the town flood map shows Walkers Brook and Bare Meadow Brook among its watercourses. Low, wet ground near those streams and conservation land means shaded, damp exposures on some lots, which matters for mildew on siding and trim.',
  landmarks: [
    'Common Historic District (National Register, 1985, centered on Main and Salem Streets)',
    'Parker Tavern on Washington Street (built 1694)',
    'Birch Meadow Park',
    'Reading Town Forest and Bare Meadow conservation land',
    'Reading commuter rail station on the Haverhill line',
  ],
  roads: ['Route 28', 'Interstate 93', 'Interstate 95 / Route 128', 'Main Street', 'Washington Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'reading/interior-painting',
  title: 'Interior Painting in Reading, MA: 1960s Capes & More',
  description:
    'Interior painting for Reading, MA homes: plaster and drywall prep, trim in older houses, and lead-safe habits for pre-1978 walls. Free estimate form.',
  h1: 'Interior Painting for Reading, Massachusetts Homes',
  lede:
    'Rooms, trim and ceilings painted for the houses Reading actually has: mid-century capes and ranches, pre-1940 houses near the Common and 1980s colonials.',
  intro: [
    'Reading’s housing stock is old in a very particular way. The median home was built around 1960, about 35% of the town is mid-century, and more than a quarter of it predates 1940. Only roughly a quarter went up between 1970 and 1999. For an interior painter that is a town of plaster walls, layered trim, narrow cape stairwells and paint that has been recoated many times.',
    'This page is about what that means inside the house. Which surfaces need repair before color goes on, why the trim in an older Reading home deserves more attention than the walls, and what a careful crew does differently when the paint under the surface may contain lead. It is written for a homeowner who wants to ask better questions before choosing a painter.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built Around 1960: What the Walls Tell You',
      paragraphs: [
        'With the median Reading house dating to about 1960, the typical interior is a mix of two wall systems. Houses from the 1940s and earlier are usually plaster over wood lath, sometimes skim-coated over the decades. Houses from the 1950s onward move toward gypsum board, often with a plaster-look texture or a heavy roller finish from a past owner. Many homes have both after an addition or a kitchen remodel.',
        'The difference matters for prep. Plaster hairline cracks follow seasonal movement and come back if they are only filled with paint. Drywall seams show as ridges when they were taped in a hurry. A painter who walks the house with a work light held low against each wall will find both, and that walk is the most honest preview of the job you will get.',
        'Capes and ranches from the mid-century band have another feature in common: small rooms with many edges. A 1950s cape can have a dozen doors and windows in under 1,200 square feet, which means the trim carries a bigger share of the labor than homeowners expect.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Surfaces That Eat the Prep Hours in Reading Houses',
      intro: 'These show up in older houses across town and are worth pointing out when you get an estimate.',
      items: [
        {
          title: 'Stairwell walls in two-story capes',
          text: 'Tall, narrow walls above steep stairs need staging or a ladder setup. Scuffs and handprints build up at shoulder height, so these get washed and primed before they are recoated.',
        },
        {
          title: 'Window trim with ten coats of history',
          text: 'Old double-hung windows often have thick, ridged paint that has been painted over their own sash locks. Scraping loose edges, sanding and filling is what lets the new coat sit flat.',
        },
        {
          title: 'Kitchen and bath ceilings',
          text: 'Steam lifts old flat paint and leaves mildew speckles above showers. The fix starts with a cleaner and a mildew-resistant primer, then a washable ceiling finish.',
        },
        {
          title: 'Plaster patches from past wiring work',
          text: 'Rewired and re-plumbed houses carry patches that flash through new paint. Spot-priming the patches before the first full coat keeps them from showing as dull rectangles.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Paint Under the New Paint: The Federal Lead-Safe Rule',
      intro:
        'Because so much of Reading was built before 1978, this rule applies to a large share of the interior jobs in town. This is the official federal summary, from the EPA page.',
      permit: RRP_INTERIOR,
    },
    {
      kind: 'steps',
      heading: 'How an Interior Repaint Moves Through a Reading House',
      intro: 'The order matters more than the speed. Doing it out of sequence is how drips land on finished floors.',
      steps: [
        {
          title: 'Walk the house and mark every flaw',
          desc: 'Cracks, nail pops, peeling spots and stains get marked with tape so nothing is skipped when the room is lit differently later.',
        },
        {
          title: 'Protect what stays',
          desc: 'Floors, stairs and furniture are covered. In a pre-1978 house, plastic and taped seams contain dust where paint will be sanded or scraped.',
        },
        {
          title: 'Repair, then sand',
          desc: 'Fill, patch and skim where needed, let it dry fully, then sand smooth. Wet sanding or HEPA-vacuum sanding keeps dust down in older homes.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Patches, stains and bare wood get a primer matched to the problem. Primer is also what keeps a color change from needing four coats.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top to bottom means drips fall on what is still to be painted. Trim last gives the sharpest lines.',
        },
        {
          title: 'Walk it again with the light behind you',
          desc: 'Touch-ups are done in daylight and with a work light, then furniture goes back once the paint is dry to the touch.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Plaster, Drywall and Mixed Rooms: What to Expect',
      intro: 'The same color behaves differently depending on what is under it.',
      columns: ['Wall type', 'Common in Reading homes from', 'Typical prep', 'Watch for'],
      rows: [
        [
          'Plaster over lath',
          'Pre-1940 houses and many 1940s capes',
          'Fill hairline cracks with flexible patching compound, sand, spot-prime.',
          'Cracks reappearing near door corners and over windows after the first heating season.',
        ],
        [
          'Drywall, smooth finish',
          '1960s to 1990s additions and renovated rooms',
          'Skim seams, sand, prime new compound before color.',
          'Flashing where joint compound absorbs paint differently from the board.',
        ],
        [
          'Textured or heavily rolled walls',
          '1970s and 1980s remodels',
          'Knock down loose texture, skim if a flat finish is wanted.',
          'Cost and time rise if the goal is a perfectly flat wall.',
        ],
        [
          'Painted paneling',
          'Mid-century basements and dens',
          'Clean, scuff-sand, prime with a bonding primer.',
          'Visible seams between panels, which show through unless filled.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Painter Before Work Starts in an Older Reading Home',
      intro: 'Bring these to the estimate walk-through.',
      items: [
        'Was my house built before 1978, and how will the crew handle sanding and scraping in that case?',
        'Does the crew hold the EPA lead-safe certification for work that disturbs paint in older housing?',
        'Which rooms have plaster, and how will cracks be repaired rather than covered?',
        'How are window sashes and old trim being prepped: scraped, sanded, caulked, primed?',
        'Which finishes are planned for kitchens, baths and ceilings, and why?',
        'How will floors, stairs and furniture be protected, and who cleans up each day?',
        'Is a second coat included on every wall or only on color changes?',
        'What touch-up happens after furniture goes back?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How should I get a Reading living room ready before painters start?',
      a: 'Clear small items, take down art and curtains, and slide furniture to the middle of the room. Mention old leaks or stains so they get repaired first.',
    },
    {
      q: 'Is my Reading house likely to have lead paint inside?',
      a: 'It is possible if the house was built before 1978. In Reading, roughly 27 to 28% of homes date from before 1940 and about 35% from the mid-century era, so a large share of the town falls under that cutoff. The only way to know is testing, and anyone paid to disturb paint in a pre-1978 home is covered by the EPA lead-safe rule.',
    },
    {
      q: 'Why do my plaster walls crack again after I filled them?',
      a: 'Plaster over wood lath moves with the seasons. Rigid filler pops out at the edge of the crack. A flexible patching compound, sometimes with mesh tape on wider cracks, holds better, though very active cracks may still show faint lines after a few winters.',
    },
    {
      q: 'Should I paint a mid-century cape’s trim the same color as the walls?',
      a: 'It is a style choice with a practical side. Matching trim hides the many edges in a small room and makes the space feel larger. A contrasting trim shows off woodwork and cleans up more easily, but it demands sharper cut lines.',
    },
    {
      q: 'Can painters work while we live in the house in Reading?',
      a: 'Usually yes. Rooms are done one or two at a time, with plastic and drop cloths, and the crew keeps the path to bedrooms and bathrooms clear. Strong-smelling products can be swapped for low-odor ones when someone in the house is sensitive.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Reading houses',
      href: '/reading/exterior-painting',
      note: 'The outside of the same older houses, with siding and weather in mind.',
    },
    {
      label: 'Cabinet refinishing in Reading',
      href: '/reading/cabinet-refinishing',
      note: 'Kitchens from the mid-century band are often a good fit for refinishing.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-English guide to what lead paint means for a repaint.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your rooms and the year your house was built.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'reading/exterior-painting',
  title: 'Exterior House Painting in Reading, MA',
  description:
    'Exterior painting for Reading, MA houses: damp ravines, shaded siding, old wood clapboards and the Common district. Prep, seasons and what to ask.',
  h1: 'Exterior Painting Done for Reading’s Weather and Streets',
  lede:
    'Clapboard, shingle and trim work for Reading homes, planned around shade, damp ground near the Ipswich River headwaters and a short painting season.',
  intro: [
    'An exterior paint job in Reading starts with the house’s age. Around 27 to 28% of the town was built before 1940, and about 35% is from the mid-century band, which means wood clapboards, cedar shingles, original trim and layers of old paint. These are the houses that benefit most from careful scraping and priming, and the ones that fail early when prep is rushed.',
    'The setting matters too. Reading sits at the headwaters of the Ipswich River, with Walkers Brook and Bare Meadow Brook on the town flood map and a good deal of conservation land. Lots near that damp, wooded ground stay shaded and humid, which favors mildew and slows drying. This page covers what that does to exterior paint and how to plan around it.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Shade, Damp Ground and the North Side of Your House',
      paragraphs: [
        'Mildew grows where paint stays damp, and in Reading that is usually the north and east walls, the lower courses of siding close to the soil, and any wall shaded by mature trees. A green or gray film on those spots is often mildew rather than dirt. If it is only washed and painted over, it comes back in a season or two.',
        'The better sequence is to wash with a cleaner that kills mildew, let the wall dry fully, then prime and paint with a finish formulated for damp exposures. If the same wall keeps going green, the cause may be a downspout, a gutter overflow, shrubs pressed against the siding or soil sitting too high against the house.',
        'Properties near wooded conservation land such as the Town Forest area or the brook corridors get extra leaf litter and sap. Gutters clogged with leaves spill over the walls below, and that water stain turns into a paint failure line.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Fails First on Older Reading Exteriors',
      intro: 'These are the repeat offenders on pre-1940 and mid-century houses.',
      items: [
        {
          title: 'Sash bottoms that never dry out',
          text: 'Water sits on horizontal surfaces. Check for soft wood and open joints; paint over rot just hides it for a year.',
        },
        {
          title: 'Open joints at corner boards',
          text: 'Caulk dries and cracks, letting rain run behind the trim. Replace with a flexible exterior sealant before painting.',
        },
        {
          title: 'Lowest clapboards where snow piles up',
          text: 'Splash-back and snow piled against the house keep the lowest boards wet. Expect more peeling there than anywhere else.',
        },
        {
          title: 'Porch rails and steps',
          text: 'Horizontal surfaces get the worst of freeze and thaw. A porch-grade finish and a coat on the end grain add years.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Reading Exterior Painting Calendar',
      intro: 'Paint cures only inside a temperature and moisture window, so the season shapes everything.',
      items: [
        {
          title: 'Walls drying out after a Reading winter',
          text: 'Walls are drying out from winter. Start with inspection and wood repair, and paint once nights stay above the temperature on the can.',
        },
        {
          title: 'Dependable weeks from June into September',
          text: 'The most dependable window. Watch for dew in the morning and humid afternoons, and avoid painting walls that are in direct midday sun.',
        },
        {
          title: 'The narrowing window of early autumn',
          text: 'Cooler, drier days are good for paint, though shorter days and cold nights narrow the working hours.',
        },
        {
          title: 'Freezing months set aside for planning',
          text: 'Paint should not be applied in freezing weather. This is the season for scheduling, color decisions and interior projects.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Exterior Paint: What the EPA Rule Says',
      intro:
        'Exterior scraping and sanding on a pre-1978 house throw paint chips into the soil. The federal rule below governs paid work that disturbs that paint.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Seen on Reading Houses and How They Paint',
      intro: 'The surface decides the prep, and the prep decides how long the paint lasts.',
      columns: ['Siding', 'Typical house', 'Prep', 'Keep in mind'],
      rows: [
        [
          'Wood clapboard',
          'Pre-1940 houses and many capes',
          'Scrape loose paint, sand edges, spot-prime bare wood, replace rotted boards.',
          'Most forgiving to repaint when the substrate is sound.',
        ],
        [
          'Cedar shingles',
          'Capes and shingle-style homes',
          'Clean, let dry, back-prime any replaced shingles.',
          'Rough surface uses more paint than smooth siding.',
        ],
        [
          'Aluminum or vinyl',
          'Houses re-sided from the 1960s on',
          'Wash well, then use a paint made for that substrate.',
          'Paint must be flexible, and dark colors can warp vinyl.',
        ],
        [
          'Brick or masonry trim',
          'Chimneys, foundations and steps',
          'Wash, repair mortar, use breathable masonry paint if painting.',
          'Sealing moisture inside brick can cause spalling.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate to Final Coat on a Reading Exterior',
      intro: 'A realistic order of work for a full exterior repaint.',
      steps: [
        {
          title: 'Look at the damp spots first',
          desc: 'The estimate walk should include the north wall, the base of the siding and every sill, because that is where problems hide.',
        },
        {
          title: 'Wash the house',
          desc: 'A low-pressure wash with a mildew cleaner removes chalk, grime and growth. High pressure can force water behind clapboards.',
        },
        {
          title: 'Repair wood and caulk',
          desc: 'Rotted trim is replaced or repaired with epoxy filler, and joints are sealed with a flexible exterior caulk.',
        },
        {
          title: 'Scrape, sand and prime',
          desc: 'Bare spots get primer the same day. In a pre-1978 house, the crew contains chips and cleans the ground afterward.',
        },
        {
          title: 'Two finish coats',
          desc: 'Two coats of exterior paint give film thickness that one coat cannot, especially on weathered wood.',
        },
        {
          title: 'Final walk-around',
          desc: 'Check the trim lines, windows, gutters and ground for stray paint before the staging comes down.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick a Date for Exterior Work in Reading',
      items: [
        'Is the house inside the Common Historic District area, and have I asked the town whether exterior color or material changes need review?',
        'Were gutters and downspouts checked so water does not wet the walls?',
        'Is any siding soft, cracked or loose and in need of repair first?',
        'Will shrubs be cut back so walls can be reached and can dry?',
        'Is the existing paint likely to contain lead, and how will chips be contained?',
        'How many coats are included and over what primer?',
        'What is the plan if rain delays a coat?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Reading house need approval to change its exterior color?',
      a: 'It depends on where the house sits. Reading has a National Register Common Historic District centered on Main and Salem Streets, and the town also administers local historic district rules through its Historic District Commission. Check with the town about your address before choosing colors or materials.',
    },
    {
      q: 'Why does mildew keep returning on my north wall?',
      a: 'Shade and moisture. The wall never gets enough sun to dry between rains. Washing with a mildew cleaner, trimming back plants and fixing any gutter or splash problem usually helps more than repainting alone.',
    },
    {
      q: 'How long does exterior paint last on a Reading house?',
      a: 'It varies with prep, exposure and finish. South and west walls in direct sun fade and chalk first, while shaded walls tend to grow mildew. Good prep and two coats extend the interval on every side.',
    },
    {
      q: 'Is it better to paint or to re-side an older Reading house?',
      a: 'If the clapboards are mostly sound, painting after repairs costs far less than replacement. If many boards are rotted or the house has hidden moisture damage, siding work may be the better investment before paint.',
    },
    {
      q: 'Can you paint over aluminum or vinyl siding?',
      a: 'Often yes, with proper cleaning and a paint made for that surface. Dark colors on vinyl absorb heat and can cause warping, so lighter shades are usually recommended.',
    },
    {
      q: 'What happens to the old paint chips around my foundation?',
      a: 'On a pre-1978 house, chips can contain lead, so they should be caught on plastic and cleaned up rather than left in the soil. Ask any painter how they contain debris.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Reading',
      href: '/reading/interior-painting',
      note: 'Plaster, trim and room-by-room prep for the same older houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle freeze, thaw and humidity.',
    },
    {
      label: 'Painting in Reading overview',
      href: '/reading',
      note: 'All four painting services for Reading in one place.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Send photos and the year your house was built through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'reading/cabinet-refinishing',
  title: 'Cabinet Refinishing in Reading, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Reading, MA: mid-century wood boxes, 1980s oak, small cape kitchens. Refinish or replace, finishes and what to ask.',
  h1: 'Cabinet Refinishing for Reading Kitchens',
  lede:
    'Painted and refinished cabinets for the kitchens in Reading’s capes, ranches and colonials, with an honest look at refinish versus replace.',
  intro: [
    'Reading kitchens tend to be small, original in layout and attached to solid houses. With a median build year around 1960 and about 35% of homes from the mid-century era, many kitchens have wood or early plywood cabinet boxes that are still sturdy even when the doors look dated. Refinishing keeps that structure and changes the face.',
    'The decision is rarely only about looks. The layout, the counters, the hinges and the condition of the boxes all feed into whether refinishing is the right move. This page walks through the kitchen types common in town and gives a straight comparison so you can decide before you request an estimate.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Reading Kitchen Decision Table',
      intro: 'Neither is always right. These are the factors that tip it.',
      columns: ['Situation', 'Refinishing fits when', 'Replacement fits when', 'Why'],
      rows: [
        [
          'Solid boxes, dated doors',
          'Boxes are square, firm and the layout works.',
          'The layout itself is the complaint.',
          'Refinishing changes color, not the floor plan.',
        ],
        [
          'Water-damaged sink base',
          'Damage is limited to one cabinet that can be swapped.',
          'Swelling is widespread through the run.',
          'Painted swollen particleboard will not hold.',
        ],
        [
          'Worn finish, good wood',
          'The wood is sound and can be sanded and primed.',
          'Veneer is peeling in large sheets.',
          'Peeling veneer needs repair before any paint.',
        ],
        [
          'Poor hardware',
          'New hinges and pulls can be fitted to existing doors.',
          'Doors are warped beyond adjustment.',
          'Warped doors rarely close flush after painting.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'The Kitchens We Expect to See Around Reading',
      intro: 'These are patterns in the housing stock, not a count of past jobs.',
      items: [
        {
          title: 'Mid-century cape galley kitchens',
          text: 'Narrow rooms with a run of wall cabinets on each side. Light colors help, and the doors are often flat-panel and straightforward to refinish.',
        },
        {
          title: 'Ranch kitchens from the 1950s and 1960s',
          text: 'Longer layouts with a pass-through or eating nook. Original wood boxes are often better built than their replacements.',
        },
        {
          title: 'Oak kitchens from the 1980s and 1990s',
          text: 'Raised-panel oak with heavy grain. A grain filler step is what gives a smooth painted surface rather than a visible wood texture.',
        },
        {
          title: 'Pre-1940 house kitchens',
          text: 'Cabinets may be built-ins or later additions, with thick old paint. These need careful stripping or scuffing before new finish goes on.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Is Sequenced in a Working Kitchen',
      intro: 'You can usually keep using part of the kitchen for most of the job.',
      steps: [
        {
          title: 'Number and remove doors',
          desc: 'Doors and drawer fronts come off with hardware, numbered so each returns to its own opening.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Years of kitchen grease repel paint. A strong degreaser and a rinse come before any sanding.',
        },
        {
          title: 'Repair and fill',
          desc: 'Old hardware holes, dings and open grain are filled, then sanded smooth.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made to stick to slick or stained surfaces is the foundation of a durable finish.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Thin, even coats with light sanding between them give a smooth, hard surface. Spraying leaves fewer marks than brushing.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors go back after the finish has hardened enough to handle. Hinges are adjusted so reveals are even.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Finishes and Colors for Smaller Reading Kitchens',
      paragraphs: [
        'In a compact cape kitchen, color choice does a lot of work. Soft whites and light neutrals reflect light and make walls feel farther apart. Deeper tones on a lower run or an island add contrast without shrinking the room, as long as the upper cabinets stay light.',
        'Finish sheen matters as much as color. A satin or low-sheen cabinet enamel hides small flaws and wipes clean. High gloss shows every dent and brush mark, and is more demanding to apply well. Ask for a physical sample on one of your own doors before committing.',
        'Hardware is part of the look. New pulls often cost far less than new cabinets and change the feel of the room. If you switch from knobs to pulls, the old holes need to be filled and re-drilled, so settle that before the finishing starts.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Check Before Hiring Anyone to Refinish Your Cabinets',
      items: [
        'Are doors and drawers removed and finished off the boxes, or sprayed in place?',
        'What primer and topcoat will be used, and why that pair for my wood?',
        'How will oak grain, if I have it, be filled for a smooth finish?',
        'How are surrounding counters, floors and appliances protected from overspray?',
        'Will hinges, drawer glides and pulls be replaced, adjusted or left?',
        'How long must doors cure before they are hung and used?',
        'What is the plan for the edges of the boxes that stay in place?',
        'Is the sink base solid, or does it show water damage?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Cabinet Work Fits a Reading Household',
      items: [
        {
          title: 'Done ahead of a family Thanksgiving',
          text: 'Many households want the kitchen done by late fall. Book early because the window fills with other seasonal projects.',
        },
        {
          title: 'Dehumidifier weeks in a Reading summer',
          text: 'High humidity slows curing. A dehumidifier in the work area helps the finish harden evenly.',
        },
        {
          title: 'Dry winter stretches',
          text: 'Indoor air is dry, which helps coatings cure, and the kitchen is easy to empty if you travel.',
        },
        {
          title: 'Spring before entertaining',
          text: 'Another popular slot. Give yourself a buffer in case a cure time runs over.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the original wood cabinets in my Reading cape be refinished?',
      a: 'Usually yes if the boxes are solid. Mid-century wood cabinets are often better made than many replacements. The doors are removed, cleaned, sanded and primed, and then given a durable finish.',
    },
    {
      q: 'How do I know if my cabinets are worth saving?',
      a: 'Open the sink base and check for swelling, softness or mold. Press on the sides and bottoms. If the boxes are firm and square and the layout works, refinishing is usually viable.',
    },
    {
      q: 'Will my oak cabinet grain show through paint?',
      a: 'It can, unless the grain is filled first. A grain filler step before primer gives a smooth modern look. If you like the texture, you can leave it unfilled for a more traditional painted-oak appearance.',
    },
    {
      q: 'How long should I stay out of the kitchen after refinishing?',
      a: 'Coatings feel dry quickly but harden over days. Treat doors gently for the first week and avoid heavy cleaning products until the finish has fully cured.',
    },
    {
      q: 'Can I change the cabinet layout when refinishing?',
      a: 'Refinishing changes the surface, not the layout. If you want to move or remove cabinets, that is carpentry work done before or after the refinish.',
    },
    {
      q: 'Will sprayed cabinet doors in my Reading kitchen hold up better than brushed ones?',
      a: 'Spraying gives a smoother, more even surface with fewer lines. Brushing and rolling can look good with the right products and care, but spraying is commonly preferred on flat-panel doors.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the same decision.',
    },
    {
      label: 'Interior painting in Reading',
      href: '/reading/interior-painting',
      note: 'Walls, ceilings and trim to match refinished cabinets.',
    },
    {
      label: 'Painting services in Reading',
      href: '/reading',
      note: 'All four services for Reading homes and businesses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos of your cabinets through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'reading/commercial-painting',
  title: 'Commercial Painting in Reading, MA',
  description:
    'Commercial painting in Reading, MA: downtown storefronts, offices near Route 128 and I-93, and occupied-space scheduling. What to plan and ask.',
  h1: 'Commercial Painting for Reading Businesses',
  lede:
    'Storefronts, offices and shared buildings painted around business hours, with a plan for access, smell, dust and customers.',
  intro: [
    'Reading is a commuter town with a compact downtown around the Common and Main Street and easy highway access via Route 28, I-93 and I-95/Route 128. The town has a commuter rail station on the Haverhill line. That combination produces a mix of small storefronts, professional offices, medical and service suites and some larger buildings out along the highway corridors.',
    'Commercial painting is mostly a scheduling problem. The paint itself is familiar. The hard part is working around tenants, customers and deliveries without disrupting them. This page lays out the questions a Reading business owner or property manager should settle before work begins.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting an Occupied Reading Space Without Closing It',
      intro: 'A sequence that keeps most businesses running.',
      steps: [
        {
          title: 'Site walk with the person who opens the door',
          desc: 'Learn hours, deliveries, alarm codes and quiet times, and which areas must stay usable.',
        },
        {
          title: 'Choose work zones',
          desc: 'Divide the space into sections that can be closed off one at a time.',
        },
        {
          title: 'Set the hours',
          desc: 'Evenings, early mornings, weekends or a closed day, whichever suits your business.',
        },
        {
          title: 'Protect and contain',
          desc: 'Cover fixtures, inventory and flooring, and seal off work zones to limit dust and odor.',
        },
        {
          title: 'Paint with low-odor products where needed',
          desc: 'Offices, clinics and food-service spaces often call for low-odor, low-VOC coatings.',
        },
        {
          title: 'Reset each morning',
          desc: 'Floors are cleaned and masking removed so the space is presentable when you open.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Reading and What Each Needs',
      intro: 'The category tells you which questions matter most.',
      items: [
        {
          title: 'Storefronts near the Common and Main Street',
          text: 'Older buildings with painted trim, signage and awnings. Exterior work depends on weather and foot traffic, and façade rules may apply near the Common.',
        },
        {
          title: 'Quiet suites with carpet and cubicles',
          text: 'Quiet, clean and often carpeted. Work moves to evenings or weekends, and corridors need to stay clear.',
        },
        {
          title: 'Medical and personal-service suites',
          text: 'Washable finishes, low odor and strict cleanup. Cure time before patients return is a real constraint.',
        },
        {
          title: 'Multi-tenant buildings',
          text: 'Shared hallways and entries need coordination with the manager and tenants, and a clear notice schedule.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes Where in a Reading Office or Shop',
      intro: 'The right product depends on traffic, cleaning and appearance.',
      columns: ['Surface', 'Typical coating', 'Why', 'Trade-off'],
      rows: [
        [
          'Office walls',
          'Low-VOC eggshell or satin',
          'Hides touch-ups and cleans acceptably.',
          'Needs a good primer on previous glossy paint.',
        ],
        [
          'Corridors and entries',
          'Scrubbable satin or semi-gloss',
          'Handles scuffs from carts, bags and traffic.',
          'Shows wall flaws more than flat finishes.',
        ],
        [
          'Metal doors and frames',
          'Direct-to-metal or primer plus enamel',
          'Resists wear and rust.',
          'Surface prep takes more time than walls.',
        ],
        [
          'Exterior storefront trim',
          'Exterior acrylic over primer',
          'Withstands sun, rain and freeze-thaw.',
          'Limited by weather and street access.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Reading Property Manager or Owner to Settle First',
      items: [
        'When can the space be empty or quiet, and for how many hours at a stretch?',
        'Which areas must stay open to customers or tenants during the work?',
        'Do any tenants have odor or allergy restrictions?',
        'Does the lease assign painting to the landlord, the tenant or both?',
        'Do exterior changes need landlord or town sign-off, especially near the Common?',
        'Who provides access, keys and alarm instructions?',
        'How will dust, odor and wet-paint hazards be signed and contained?',
        'What touch-up will be done after hours of operation resume?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Working Around a Commuter Town’s Rhythm',
      paragraphs: [
        'Reading has a daily pattern shaped by commuting. Morning and evening traffic along Main Street and Route 28 affects deliveries, parking and when a crew can unload. Downtown businesses that serve commuters often see their busiest hours near train times, so those are the hours to avoid for noisy or odorous work.',
        'Weekends bring a different mix, with errands and local events. A crew that arrives after close and finishes before opening usually avoids all of these peaks. The cost of off-hours labor is something to ask about openly rather than discover later.',
        'Parking and loading are practical issues in a compact downtown. If the building has limited access, plan where the crew will park and where materials will be staged so customers are not blocked.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Commercial Painting Calendar for Reading',
      items: [
        {
          title: 'Late winter interior window',
          text: 'Slower retail months suit interior repaints, and exterior work is on hold for cold weather.',
        },
        {
          title: 'Storefront trim once nights warm up',
          text: 'Once temperatures are steady, storefront trim and signs can be painted.',
        },
        {
          title: 'Summer for large exterior jobs',
          text: 'Long days and dry weather help big building exteriors.',
        },
        {
          title: 'Fall refresh before the holiday rush',
          text: 'Retail and service businesses often refresh interiors before holiday traffic arrives.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Reading shop stay open during repainting?',
      a: 'Often yes. Work is split into zones and done in off hours, with products chosen for low odor. The right plan depends on your hours and your customers.',
    },
    {
      q: 'Do I need landlord approval to repaint a rented commercial space?',
      a: 'Usually the lease addresses it. Many require written approval for color changes or exterior work. Read the lease and ask the property manager before scheduling.',
    },
    {
      q: 'How do commercial painters handle smell in an office?',
      a: 'By choosing low-odor, low-VOC products, ventilating the space and working in zones. Painting in the evening lets odors clear overnight.',
    },
    {
      q: 'Are downtown Reading buildings subject to design review?',
      a: 'Parts of the town fall within historic districts, and exterior changes may need review. Confirm with the town before changing a storefront’s color or materials.',
    },
    {
      q: 'What finish is best for a medical or dental suite?',
      a: 'A washable, low-odor finish such as satin or semi-gloss in treatment areas. Confirm any cleaning or infection-control requirements with your own compliance contact before choosing.',
    },
    {
      q: 'How is a multi-tenant hallway painted without blocking tenants?',
      a: 'In sections, with notice to tenants and wet-paint signs. Hours are set with the property manager so entries stay usable.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and product choices in more depth.',
    },
    {
      label: 'Exterior painting in Reading',
      href: '/reading/exterior-painting',
      note: 'Weather, siding and season windows for the outside of a building.',
    },
    {
      label: 'Painting in Reading',
      href: '/reading',
      note: 'The full list of services for the town.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about the building, hours and any tenant limits.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const readingHub: LocalPage = {
  key: 'reading',
  title: 'House & Business Painters in Reading, MA',
  description:
    'Painting in Reading, MA: interior, exterior, cabinet refinishing and commercial work, matched to a town of capes, ranches and pre-1940 houses.',
  h1: 'Painting Services in Reading, Massachusetts',
  lede:
    'Four painting services for a town where the median house dates to around 1960, with notes on what that means for your project.',
  intro: [
    'Reading is a Middlesex County town about 16 miles north of Boston, with ZIP code 01867 and highway access by Route 28, I-93 and I-95/Route 128. Its housing is overwhelmingly single-family, about 71% of units, and old: a median build year near 1960, with roughly 35% mid-century and a little over a quarter built before 1940.',
    'That profile shapes every painting decision here. Older plaster, thick trim paint and possible lead under the surface affect interior work. Shaded, damp lots near the Ipswich River headwaters affect exteriors. Compact kitchens affect cabinets, and a commuter downtown affects commercial schedules. Use this page to pick the right service, then follow the link for the details.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Pick the Painting Service That Matches Your Reading Project',
      intro: 'Each service has its own page with Reading-specific detail.',
      items: [
        {
          title: 'Plaster rooms, ceilings and woodwork',
          text: 'Plaster repair, trim prep and lead-safe habits for older houses. See interior painting in Reading.',
        },
        {
          title: 'Clapboards, shingles and porch rails',
          text: 'Mildew control, wood repair and season windows. See exterior painting in Reading.',
        },
        {
          title: 'Dated cabinet doors on sound boxes',
          text: 'Refinishing mid-century and 1980s kitchens, with a refinish-or-replace table. See cabinet refinishing in Reading.',
        },
        {
          title: 'Occupied offices and tenant corridors',
          text: 'Occupied-space scheduling and finishes for common building types. See commercial painting in Reading.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Reading’s Housing Mix Means for a Painter',
      paragraphs: [
        'The numbers are worth reading together. Mid-century homes make up about 35% of the stock, pre-1940 homes about 27 to 28% and 1970 to 1999 homes about 23%. The remainder is newer construction. A painter in Reading is therefore mostly working in houses old enough that surface prep, not color, decides the quality of the result.',
        'The mid-century band brings small rooms, many doors and windows, and early drywall. The older band brings plaster, layered trim and original wood siding. The 1970s and later houses are easier to prep but often carry dated cabinets and builder-grade finishes worth refreshing.',
        'Nearby towns have their own pages on this site if you own property elsewhere, for example Cambridge and Natick, but each town’s housing and rules differ, so Reading’s notes should not be assumed to carry over.',
        'When you request an estimate, the year your house was built is the single most useful detail you can give. It tells the painter how to plan prep, what to ask about lead and which products to bring.',
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Federal Rule Every Reading Homeowner Should Know',
      intro:
        'Painters working in pre-1978 homes must follow lead-safe work practices. Here is what the EPA page says.',
      permit: RRP_HUB,
    },
    {
      kind: 'prose',
      heading: 'Landmarks and Streets That Shape the Work',
      paragraphs: [
        'Reading’s historic core is centered on the Common, at Main and Salem Streets, which is listed on the National Register as the Common Historic District. Parker Tavern on Washington Street, built in 1694, shows how old some of the town’s buildings are. If your property is near the Common, check with the town about any review of exterior changes before you choose colors.',
        'Away from the center, conservation land such as the Town Forest and the Bare Meadow area, along with brooks that feed toward the Ipswich River headwaters, creates shaded and damp conditions that matter for exteriors.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Question to Finished Job in Reading',
      steps: [
        {
          title: 'Gather the basics',
          desc: 'Note the age of the house, the rooms or sides involved and a few photos.',
        },
        {
          title: 'Send the request form',
          desc: 'Use the free estimate form on this site and describe what you want painted.',
        },
        {
          title: 'Walk the project',
          desc: 'Review surfaces, prep needs and any areas of concern in person.',
        },
        {
          title: 'Confirm scope in writing',
          desc: 'Rooms or elevations, coats, primer and prep should all be spelled out.',
        },
        {
          title: 'Schedule around weather and your life',
          desc: 'Exterior work follows the season. Interior and cabinet work follow your calendar.',
        },
        {
          title: 'Do a final walk-through',
          desc: 'Check lines, coverage and cleanup together before the job closes.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request a Painting Estimate in Reading',
      items: [
        'Do you know roughly when the house was built?',
        'Have you noted rot, peeling, cracks or stains you want repaired?',
        'Do you know whether the property is near the Common or another historic area?',
        'Are children under six or a pregnant person living in the house?',
        'Have you chosen finishes or only colors so far?',
        'Do you have photos of each area?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are offered in Reading, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page on this site with details for Reading.',
    },
    {
      q: 'How do I request a painting estimate in Reading?',
      a: 'Use the free estimate form on the website. Include the address area, what you want painted and the approximate age of the house.',
    },
    {
      q: 'Which painting job should come first on an old Reading house?',
      a: 'Repairs first, always. Fix leaks, rot and drainage, then do exterior work in the season window, and schedule interiors afterward so new damage does not ruin fresh paint.',
    },
    {
      q: 'Does Reading’s age profile affect painting cost?',
      a: 'Prep tends to take more time in older houses, so the scope of repairs, not the paint, often drives the cost difference between homes.',
    },
    {
      q: 'Is painting different near Reading’s Common?',
      a: 'It can be. The Common area is a National Register historic district, and the town may review exterior changes in local districts. Ask the town about your address first.',
    },
    {
      q: 'Can one project combine interior and cabinet work?',
      a: 'Yes. Combining them lets the wall color, trim and cabinet finish be chosen together and the disruption happens once.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Reading',
      href: '/reading/interior-painting',
      note: 'Plaster, trim and lead-safe prep in older houses.',
    },
    {
      label: 'Exterior painting in Reading',
      href: '/reading/exterior-painting',
      note: 'Mildew, siding and the painting season.',
    },
    {
      label: 'Cabinet refinishing in Reading',
      href: '/reading/cabinet-refinishing',
      note: 'Refinish or replace for small older kitchens.',
    },
    {
      label: 'Commercial painting in Reading',
      href: '/reading/commercial-painting',
      note: 'Occupied-space scheduling for shops and offices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

export const readingPages: LocalPage[] = [interior, exterior, cabinets, commercial];
