import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * RANDOLPH, MA.
 *
 * Sources opened for this file:
 *  - Wikipedia, Randolph, Massachusetts: ZIP 02368, incorporated 1793 out of the
 *    south precinct of Braintree, shoe and boot industry, population 7,634 (1940),
 *    9,982 (1950), 18,900 (1960), 27,035 (1970), 34,984 (2020), Cochato and Blue Hill
 *    rivers, 10.5 sq mi, Blue Hill Observatory 1991-2020 normals (53.86 in
 *    precipitation, 69.7 in snowfall), Stetson Hall (1842), Jonathan Belcher House
 *    (1806), Routes 24, 28, 139, I-93, US 1, Holbrook/Randolph commuter rail station
 *  - Redfin and Homes.com neighborhood names: North Randolph, South Randolph,
 *    Downtown Randolph
 *  - EPA Renovation, Repair and Painting Program: epa.gov/lead/renovation-repair-and-painting-program
 *    (opened)
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA says lead-based paint was banned for homes in 1978, and that roughly three quarters of U.S. homes built before then still contain some of it.',
    'Anyone paid to disturb painted surfaces in a home, childcare facility or preschool built before 1978 has to be certified, and the workers have to be trained in lead-safe work practices.',
    'In general the rule does not cover homeowners working on their own pre-1978 house, but it does apply if you rent all or part of the home or run a childcare center in it.',
    'Worn lead paint on friction surfaces such as window sills and doors is the main source of chips and dust, which is why sanding and scraping are the steps the rule is aimed at.',
  ],
};

export const randolphProfile: CityProfile = {
  slug: 'randolph',
  county: 'Norfolk County',
  zips: ['02368'],
  areas: ['North Randolph', 'South Randolph', 'Downtown Randolph'],
  housing:
    'Randolph was a small shoe and boot town until the early 1900s, then a suburb. Population was 7,634 in 1940, 9,982 in 1950, 18,900 in 1960 and 27,035 in 1970, so most of the housing went up in those post-war decades: Capes, ranches, small colonials and split-levels, plus multi-family buildings. Older houses from the shoe-making era sit along the original village streets, and a minority of the stock predates 1939.',
  ground:
    'Randolph covers about 10.5 square miles and is drained by the Cochato River and the Blue Hill River, both feeding the Neponset. The Blue Hills lie just to the north. The nearby Blue Hill Observatory records about 54 inches of precipitation and roughly 70 inches of snow in an average year, with winter lows near the teens and summer highs in the 80s and low 90s.',
  landmarks: [
    'Stetson Hall (built 1842, National Register)',
    'Jonathan Belcher House (built 1806, National Register)',
    'Turner Free Library',
    'Cochato River',
    'Blue Hills Reservation (to the north)',
    'Holbrook/Randolph commuter rail station',
  ],
  roads: ['Route 24', 'Route 28', 'Route 139', 'Interstate 93', 'U.S. Route 1'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'randolph/interior-painting',
  title: 'Interior Painting in Randolph, MA: Capes to Splits',
  description:
    'Interior painting in Randolph, MA for post-war Capes, ranches and split-levels: plaster repair, trim, stairwells and lead-safe prep for pre-1978 homes.',
  h1: 'Interior Painting for Randolph Homes',
  lede:
    'Walls, ceilings and trim in the Capes, ranches, split-levels and older village houses that make up most of Randolph.',
  intro: [
    'Randolph’s population nearly tripled between 1950 and 1970, from 9,982 to 27,035 people, and the houses built to hold them are the ones you are probably standing in. Walk the side streets and you find the same few shapes repeating: a story-and-a-half Cape, a low ranch, a compact colonial, a split-level with a half-flight of stairs in the middle. Behind them are older houses from the shoe-making decades, and a good number of two- and three-family buildings.',
    'Those eras paint differently. A 1955 Cape has narrow rooms, lots of trim and walls that may be plaster over lath. A 1968 split has drywall, a tall stairwell and a lower level someone finished in the 1980s. This page is about what each of those means for the paint on your walls, and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Randolph House Types and What Their Walls Ask For',
      intro: 'The house shape tells you more about the prep than the paint color does.',
      items: [
        {
          title: 'Story-and-a-half Cape',
          text: 'Sloped upstairs ceilings, knee walls and dormer closets mean a lot of cutting-in on angles. Plaster in these houses often has hairline cracks that return unless they are bridged, not just filled.',
        },
        {
          title: 'Ranch with a long hallway',
          text: 'One level, many doors. The hall is where fingerprints, scuffs and old patch marks show under raking light from the end window, so the sheen you pick for it matters.',
        },
        {
          title: 'Split-level with a split stairwell',
          text: 'The entry stairwell is two stories of wall with a landing in between. It needs scaffold planks or an extension ladder setup, and it is the area people most often skip for years.',
        },
        {
          title: 'Older multi-family unit',
          text: 'Shared walls, original woodwork painted many times over and tenants coming and going. Unit-by-unit scheduling and thorough wall prep decide whether a turnover repaint holds up.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Plaster, Drywall and What Is Behind Fifty Years of Paint',
      paragraphs: [
        'In a house from the early post-war years, walls may be plaster on wood lath or gypsum lath, which was common before drywall took over. Plaster is dense and takes paint well when it is sound, but it cracks along stud lines and around door heads as a house settles through freeze and thaw. The patch that lasts is a mesh or paper tape embedded in compound, not a swipe of spackle.',
        'By the late 1960s, builders in a fast-growing town like Randolph were hanging drywall, and the problems change. Nail pops come up where lumber dried, seams telegraph through flat paint, and old glossy paint in kitchens and baths can keep new coats from bonding unless it is scuffed and primed.',
        'Moisture is the third thing to check. Painting over a stain that is still active just hides it for a season, so a good estimate walk includes a look at where the water is coming from.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Federal Lead-Safe Rule for Randolph Houses Built Before 1978',
      intro:
        'Because most of the town was built before 1978, this rule affects a large share of interior jobs here. These points come from EPA’s own page.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Order for Repainting a Randolph Split-Level',
      intro: 'Split-levels are the house type where sequence matters most, because the levels share one stairwell.',
      steps: [
        {
          title: 'Walk every level with the lights off and a flashlight',
          desc: 'Raking light shows dents, roller marks and dead patches that overhead lighting hides. Mark them with tape before anything is covered.',
        },
        {
          title: 'Do the stairwell first, while the house is empty of foot traffic',
          desc: 'The tall walls are the slowest part and the part that gets scuffed by every later step of the job, so they come before the bedrooms and living areas.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Top-down keeps drips off finished work. Trim goes last so crisp lines are not dragged through by a roller.',
        },
        {
          title: 'Lower level last, with a moisture check',
          desc: 'Finished basement walls get tested for dampness first. Masonry paint or a vapor-aware primer may be needed where concrete shows through.',
        },
        {
          title: 'Furniture back, touch-ups, and a walk-through',
          desc: 'Touch-ups are marked and fixed in daylight, and you check each room against the marks you made in step one.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen and Paint Type by Room in a Typical Randolph Home',
      intro: 'General guidance, not a brand recommendation. Ask any bidder to put the specific product and sheen in writing for each room.',
      columns: ['Room', 'Common sheen', 'Why', 'Watch for'],
      rows: [
        ['Hallway and stairwell', 'Eggshell or satin', 'Wipeable where hands and bags touch the wall', 'High sheen shows every flaw on a long straight wall'],
        ['Bedrooms', 'Flat or matte', 'Hides small imperfections in old plaster', 'Flat marks easily, so keep a touch-up quart'],
        ['Kitchen', 'Satin or semi-gloss', 'Cleans grease and steam', 'Degrease first or the coat will not bond'],
        ['Bathroom', 'Satin or semi-gloss, mildew-resistant', 'Handles shower humidity', 'A working exhaust fan matters more than the paint'],
        ['Trim and doors', 'Semi-gloss', 'Hard, cleanable edge', 'Many coats of old paint can hide detail; strip only where needed'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Randolph Homeowner Should Settle Before the Estimate Visit',
      items: [
        'Do you know roughly when the house was built, and is any of the trim original?',
        'Does anyone in the home rent a room or unit, or run childcare, which changes the lead rules?',
        'Which walls have cracks that have come back after a previous patch?',
        'Is there a bathroom or basement wall with any sign of dampness?',
        'Will you need the stairwell painted, and is there a safe place to set up access?',
        'Which rooms need to stay usable, such as a bedroom for a child or a home office?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is my Randolph house likely to have lead paint?',
      a: 'If it was built before 1978, it may. EPA notes that about three quarters of U.S. homes from before that year still contain some lead-based paint, and Randolph’s housing boom came largely before then. A lead test kit or a lab test of a paint chip is the only way to know for a specific wall.',
    },
    {
      q: 'Can paint cover the hairline cracks in my 1950s plaster walls?',
      a: 'Paint alone usually will not. Cracks open and close with the seasons, so a lasting fix bridges them with tape and compound before priming. Even then, a crack along a stud line can return.',
    },
    {
      q: 'How do I handle the tall stairwell in my split-level?',
      a: 'It generally needs staging, planks or a ladder setup rated for the height, and it is easiest when done before the rest of the house. Ask any painter how they plan to reach the upper wall safely.',
    },
    {
      q: 'Do I need to repaint the ceiling too, or just the walls?',
      a: 'If walls are a new color and the ceiling is yellowed or stained, new wall paint will make the ceiling look worse. Many people do both. Stained spots need a stain-blocking primer first.',
    },
    {
      q: 'What should I do about peeling paint in a Randolph bathroom?',
      a: 'Find out why first. Peeling usually means moisture is reaching the wall, from a missing fan or a leak. Scrape, prime and repaint only after that source is fixed, or the paint will fail again.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Randolph',
      href: '/randolph/exterior-painting',
      note: 'Siding and trim exposed to the same weather that stresses the inside walls.',
    },
    {
      label: 'Cabinet refinishing in Randolph',
      href: '/randolph/cabinet-refinishing',
      note: 'The kitchen is often the next room after a repaint.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'More background for pre-1978 houses.',
    },
    {
      label: 'Interior painting in Braintree',
      href: '/braintree/interior-painting',
      note: 'The neighboring town along the Cochato River.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'randolph/exterior-painting',
  title: 'Exterior Painting in Randolph, MA: Weather & Siding',
  description:
    'Exterior house painting in Randolph, MA: siding prep for 54 inches of precipitation, snow load, mildew in shade and the best weeks to paint.',
  h1: 'Exterior Painting and Siding Care in Randolph',
  lede:
    'How a Randolph exterior ages in the Blue Hills climate, and what prep and timing decide how long a coat lasts.',
  intro: [
    'Weather records from the Blue Hill Observatory, a few miles north of Randolph, average about 54 inches of precipitation and close to 70 inches of snow a year. The temperature runs from near zero on the coldest nights to the low 90s in summer. A house here goes through hundreds of freeze and thaw cycles, long wet stretches and a few weeks of strong sun, and paint is the layer that takes all of it.',
    'Most of Randolph’s homes are decades old, so many exteriors already carry several coats, and the question is rarely just color. It is whether the surface under the paint is sound, whether water has a way out of the wall, and whether the work is scheduled in a week when coatings can actually cure.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Exterior Painting Calendar for a Randolph House',
      intro: 'Dates shift every year; temperature and dry days matter more than the calendar.',
      items: [
        {
          title: 'Mud season, April into early May',
          text: 'Wet ground, cold nights and leftover moisture in the wood. Good for estimates and for spotting winter damage, but wood is often too damp to paint yet.',
        },
        {
          title: 'Late May into the June dry spells',
          text: 'Often the best stretch. Days warm up, humidity is still moderate and surfaces dry fast after rain.',
        },
        {
          title: 'Midsummer heat on south-facing boards',
          text: 'Hot siding can dry paint too quickly. Work follows the shade around the house, and humid mornings can leave dew on boards that needs to burn off.',
        },
        {
          title: 'Cool, dry weeks after Labor Day',
          text: 'Cooler, drier air and long enough days. A second strong window, as long as overnight lows stay above the minimum on the can.',
        },
        {
          title: 'Deep cold from Thanksgiving to March',
          text: 'Too cold for most exterior coatings. Use these months to plan, choose colors and schedule spring work.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Water Is the Main Enemy on the Cochato Side of the Blue Hills',
      paragraphs: [
        'Randolph is drained by the Cochato River and the Blue Hill River, and the Blue Hills sit just to the north. Wooded lots and low areas hold moisture, so north-facing walls under trees can stay damp for days and grow mildew that looks like dirt but is a living film. Washing and a mildew treatment come before any primer, or the new coat sits on top of what is already growing.',
        'Water gets into a house through places paint cannot fix on its own: gutters pulled away from the fascia, a cracked piece of flashing over a window, bare end grain on a clapboard, a failed caulk line at a corner board. A reliable painter points these out at the estimate, because paint over an open water path peels within a couple of seasons.',
        'Snow adds another load. Drifts that bank against a foundation or a porch post keep the wood wet for weeks, and ice dams push meltwater under shingles and down behind siding. Look for stains below the eaves and at the top of walls after a thaw.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Common on Randolph Houses and How Each Takes Paint',
      columns: ['Siding', 'Typical prep', 'What to expect', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Scrape, sand, spot-prime bare wood, caulk joints', 'Paint adheres well when the wood is dry; repainting every several years is normal', 'Rot at bottom edges and around windows'],
        ['Cedar shingles', 'Wash, let dry thoroughly, prime or stain', 'Absorbs coating deeply; texture holds color well', 'Mildew in the shade and splits near nails'],
        ['Aluminum siding', 'Wash to remove chalk, spot-prime bare metal', 'Can be repainted in a lighter or similar-value color', 'Dents and chalking; dark colors can warp it if the metal is thin'],
        ['Vinyl siding', 'Wash; usually not painted', 'Most vinyl should stay its color; dark paint can cause warping', 'Ask for the manufacturer’s guidance before any coating'],
        ['Brick or masonry trim', 'Wash, repoint if needed, masonry-rated coating only where already painted', 'Breathability matters; wrong coatings trap water', 'White efflorescence means moisture moving through'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Spots We Look at First on a Randolph Exterior',
      items: [
        {
          title: 'Sills where rain pools on the sash',
          text: 'Water sits on the horizontal surfaces. Soft wood or open joints here are the first signs of failing paint.',
        },
        {
          title: 'Bottom courses of siding near the ground',
          text: 'Splashback from rain and snow melt keeps these boards wet. Check for rot and for mildew before painting.',
        },
        {
          title: 'Porch posts, rails and steps',
          text: 'End grain absorbs water. Posts that touch the deck without a gap rot from the bottom.',
        },
        {
          title: 'The gutter line and fascia',
          text: 'Overflowing gutters stain and peel the board behind them. Fix the gutter before painting the fascia.',
        },
        {
          title: 'Garage door and trim facing the road',
          text: 'Road spray from busy streets leaves film on the lower parts of a house and door, so rinse them well before priming.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Pressure Wash to Final Walk-Around on a Randolph House',
      steps: [
        {
          title: 'Wash at a pressure that fits the siding',
          desc: 'Soft wash for wood and shingles, gentler for aluminum. High pressure drives water behind the boards.',
        },
        {
          title: 'Let it dry',
          desc: 'Dry days, not just dry surfaces: wood should rest after washing before it gets primer.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off back to a sound edge. Rotted wood is cut out and replaced or filled with a suitable repair material.',
        },
        {
          title: 'Prime bare spots and caulk',
          desc: 'Bare wood and metal get primer. Joints and trim get exterior caulk, which stays flexible through the temperature swings.',
        },
        {
          title: 'Two finish coats, trim last',
          desc: 'Two coats of quality exterior paint, with the trim after the body so the lines are crisp.',
        },
        {
          title: 'Walk it in daylight',
          desc: 'You and the painter check for misses, drips and caulk gaps, then clean up.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for a Randolph Exterior Job',
      items: [
        'Does the estimate describe washing, scraping, priming and caulking, or just paint?',
        'How many coats are included, and on which surfaces?',
        'Who repairs rotted wood, and is it itemized separately?',
        'What is the plan for plants, windows, cars and neighbors’ property?',
        'Are there pre-1978 painted surfaces where lead-safe practices apply?',
        'What temperature and dry-weather conditions will the crew wait for?',
        'Is the paint product named in writing, along with the colors and sheens?',
        'How will touch-ups be handled after the final walk-around?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Randolph house need exterior repainting?',
      a: 'It depends on the siding, the exposure and the quality of the last job. South-facing walls and sheltered ones age differently, so look at each side. Peeling, chalk that rubs off on your hand and bare spots on trim are signs it is time.',
    },
    {
      q: 'Is it a bad idea to repaint the vinyl siding on my Randolph house?',
      a: 'It can be done with the right coating and a color similar to the original, but dark colors can warp vinyl by absorbing heat. Check the manufacturer’s guidance first, and ask the painter whether it makes sense for your siding.',
    },
    {
      q: 'Why is there green growth on the north side of my house?',
      a: 'Shade and damp let mildew and algae grow. It should be cleaned with a wash made for that purpose before painting. Trimming back branches that keep the wall wet helps it last longer.',
    },
    {
      q: 'Will paint peel faster near the highways in Randolph?',
      a: 'Road spray and exhaust film do not usually peel paint themselves, but they leave a layer that primer can stick to poorly. A thorough wash and rinse of the lower walls before painting handles most of it.',
    },
    {
      q: 'Should I fix my gutters before or after painting?',
      a: 'Before. Gutters that overflow wet the fascia and wall behind them and can ruin new paint in a season. Replace or reset them first, then paint the fascia.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Randolph',
      href: '/randolph/interior-painting',
      note: 'The indoor side of the same house.',
    },
    {
      label: 'The best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Coating types and how they handle freeze and thaw.',
    },
    {
      label: 'Randolph painting overview',
      href: '/randolph',
      note: 'All four services in one place.',
    },
    {
      label: 'Exterior painting in Weymouth',
      href: '/weymouth/exterior-painting',
      note: 'A South Shore neighbor with more coastal exposure.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your siding and the age of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'randolph/cabinet-refinishing',
  title: 'Cabinet Refinishing in Randolph, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Randolph, MA: sprayed finishes for post-war Cape and ranch kitchens, refinish vs reface vs replace, and what to ask first.',
  h1: 'Cabinet Refinishing for Randolph Kitchens',
  lede:
    'Refinishing the doors and boxes you already have, for the compact kitchens common in Randolph’s Capes, ranches and split-levels.',
  intro: [
    'Many Randolph kitchens were laid out in the 1950s and 1960s, when the town’s population was jumping from under 10,000 to over 27,000. They are usually small, built around a single wall of cabinets and a window over the sink. The layout works, but the finish is often worn thin around the handles and below the sink, and the color belongs to another decade.',
    'Refinishing keeps the cabinet boxes and doors you have and changes the surface. It suits kitchens where the layout is fine and the wood is solid. This page covers how to tell whether yours qualifies, what the work involves, and what questions to ask before doors leave your house.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'The Path Your Kitchen Cabinets Take From Worn to Refinished',
      intro: 'A general sequence. Ask any contractor which parts happen at your house and which happen in a shop.',
      steps: [
        {
          title: 'Label, remove and photograph',
          desc: 'Doors and drawer fronts are numbered, hardware is removed and bagged by position, and photos record how it all went back together.',
        },
        {
          title: 'Deep degrease',
          desc: 'Decades of cooking film sit on cabinets near the stove. If it is not removed, new coatings will not bond.',
        },
        {
          title: 'Sand and repair',
          desc: 'Surfaces are scuffed or sanded, dents and cracks are filled, and any water-damaged edges are looked at before finishing.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'Slick factory finishes and old varnish need a primer made to stick to them, followed by a light sand.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'A sprayed finish usually lays out smoother than brushed, especially on raised panels. Two coats are typical, with drying time between.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors come back after the coating has hardened enough to handle. Hinges are adjusted so they close evenly.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Post-War Randolph Kitchen',
      intro: 'No option is right for every kitchen. This is how they usually compare.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish', 'Finish color and sheen on existing doors and boxes', 'Layout works and the wood or panels are sound', 'Cannot change door style or fix a layout that does not suit you'],
        ['Reface', 'New door and drawer fronts, veneer on box faces', 'You want a different door style and the boxes are solid', 'Boxes stay the same size; damaged boxes limit the result'],
        ['Replace', 'Everything, including layout and boxes', 'Boxes are failing or the layout has to change', 'Usually involves plumbing, electrical and countertops; a bigger project'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What We Look For Behind and Under Randolph Cabinet Doors',
      items: [
        {
          title: 'Wear around pulls and the sink base',
          text: 'Hands and steam wear these first. Bare wood or swelling at the sink base can mean a slow leak that needs fixing before any coating.',
        },
        {
          title: 'Painted-over hinges and sagging doors',
          text: 'Older kitchens often have doors that have been painted shut or hung crooked. New hinges may be worth adding while the doors are off.',
        },
        {
          title: 'Plywood, particleboard or solid wood',
          text: 'Solid wood and plywood refinish well. Swollen particleboard edges are harder to hide and may tip the choice toward reface or replace.',
        },
        {
          title: 'Grease film above the range',
          text: 'The cabinets next to or above the stove carry the heaviest film and need the most careful cleaning.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Randolph Kitchens and Why Finish Choice Matters More',
      paragraphs: [
        'In a compact Cape or ranch kitchen, the cabinets are most of what you see. Color changes the whole room: a pale tone makes a small space look larger, while a deep one can make a dark kitchen feel closed in. Because there is little wall to balance it, the finish sheen matters too. A satin or low-sheen finish hides small marks, while a glossy one shows every fingerprint.',
        'Natural light is the other factor. Kitchens with one window need a color that holds up at night under artificial light, so test a sample board next to the countertop and the floor before choosing. Wood cabinets from the 1950s and 1960s often have orange or yellow undertones that clash with certain whites, so the sample matters.',
        'Take stock of the hardware as well. Old pulls often have different hole spacing than new ones, and swapping them means filling and refinishing the old holes. Decide before the work starts so it is done in one pass.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Before Cabinet Doors Leave Your Randolph House',
      items: [
        'Where will the doors be sprayed, and how will they be protected during transport?',
        'How will the kitchen be kept usable, with or without doors on the boxes?',
        'What primer and finish are being used, and is it a catalyzed or water-based coating?',
        'How many coats are included, and what is the drying time between them?',
        'Are the insides of boxes and drawers included, or only the faces?',
        'How will damaged edges and swollen panels be handled?',
        'What happens if hinges or hardware need replacing?',
        'What does the finish need in the first few weeks, such as no heavy cleaning?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Fitting a Kitchen Refinish Around Randolph Family Life',
      items: [
        {
          title: 'Done by October, ahead of the November baking rush',
          text: 'If the kitchen is in heavy use from November on, finish the work in October or earlier, so coatings have time to harden.',
        },
        {
          title: 'Muggy midsummer weeks for fresh coatings',
          text: 'Humidity can slow curing of some finishes. Air conditioning and a dehumidifier help in shop or home.',
        },
        {
          title: 'January with every window shut',
          text: 'Fumes linger in a sealed house, so ask about low-odor finishes and plan for ventilation.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I refinish cabinets that have been painted before?',
      a: 'Usually, yes. Old paint has to be cleaned, sanded and sound. Peeling or chipping paint needs to be removed back to a stable surface first, or it will show through the new coat.',
    },
    {
      q: 'How long will a refinished cabinet finish last?',
      a: 'It depends on the prep and the coating, and on how hard the kitchen is used. Edges around handles wear first. A properly prepped and cured finish should handle everyday cleaning, but it is not the same as a factory finish.',
    },
    {
      q: 'Will refinishing hide the wood grain on my old oak cabinets?',
      a: 'Painted finishes show grain unless it is filled first. Open-grain oak shows through two coats of paint, and grain filler can smooth it if you do not want that texture.',
    },
    {
      q: 'Is my laminate or thermofoil cabinet a candidate?',
      a: 'Sometimes. Laminate can be painted with the right bonding primer. Peeling thermofoil is difficult because it comes away from the core, and replacing the doors may be better.',
    },
    {
      q: 'Do I have to move out of the kitchen while this is done?',
      a: 'No, but you may not be able to use the cabinets for a few days. Plan for meals around the doors being off, and ask how the boxes will be kept clean.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the decision.',
    },
    {
      label: 'Interior painting in Randolph',
      href: '/randolph/interior-painting',
      note: 'Walls and trim to match the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Quincy',
      href: '/quincy/cabinet-refinishing',
      note: 'The next city north, with similar post-war kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and measurements of your kitchen through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'randolph/commercial-painting',
  title: 'Commercial Painting in Randolph, MA Businesses',
  description:
    'Commercial painting in Randolph, MA: offices, retail, light industrial and multi-family buildings, with after-hours, phased work in occupied space.',
  h1: 'Commercial Painting for Randolph Buildings',
  lede:
    'Offices, storefronts, light industrial spaces and apartment buildings, painted around the people who use them.',
  intro: [
    'Randolph grew up on boots and shoes, and the factory era left behind a working economy: light manufacturing and services, according to the town’s history, now fill the roles those mills once did. Businesses cluster along the main roads through town, where Routes 24, 28 and 139 meet I-93 and U.S. Route 1, and a commuter rail station sits at the Holbrook line.',
    'That mix means commercial painting here is rarely one job type. A small storefront needs a different plan than a warehouse bay or a three-story apartment building. This page is about how to scope the work, schedule it around a business that stays open, and what to ask before a crew starts.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around a Business That Does Not Close',
      paragraphs: [
        'Most Randolph commercial spaces cannot shut down for a repaint. A dental office, a retail unit, a school-related program or a medical practice has people coming in daily. The practical answer is phasing: paint a section at a time, usually at night or on weekends, and put the space back in use each morning.',
        'Smell and dust are the two complaints that stop a business from reopening on schedule. Low-odor, low-VOC coatings and containment sheeting reduce both. Ask about the products and how the crew will separate the work area from customers.',
        'Access matters as well. Loading docks, parking, elevators and lobby hours all affect when a crew can work. A building manager who shares those details up front gets a more accurate schedule.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Have Ready Before Bids Come In',
      items: [
        'Square footage or a floor plan showing which areas are included.',
        'The hours the building is open and when work is allowed.',
        'Any tenants whose lease limits noise, odor or access.',
        'Surface types: drywall, block, metal, exposed brick, previously coated concrete.',
        'Whether any part of the building was built before 1978 and might involve lead paint.',
        'Colors and sheens, or brand standards from a franchise or corporate office.',
        'Insurance and access paperwork that the building requires from contractors.',
        'Whether furniture, shelving or inventory needs moving, and by whom.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings for Common Commercial Surfaces',
      intro: 'General guidance. Product choice should follow the surface, the traffic and the manufacturer’s data sheet.',
      columns: ['Surface', 'Typical coating', 'Why', 'Watch for'],
      rows: [
        ['Office and lobby drywall', 'Low-VOC acrylic, eggshell or satin', 'Low odor and wipeable', 'Heavy traffic corridors scuff first'],
        ['Concrete block', 'Block filler then acrylic', 'Fills the pores for an even finish', 'Efflorescence points to moisture'],
        ['Metal doors and frames', 'Rust-inhibitive primer and enamel', 'Resists chips and rust', 'Loose rust must be removed first'],
        ['Warehouse floors and walls', 'Epoxy or industrial coating', 'Handles abrasion and cleaning', 'Needs clean, dry concrete and proper cure time'],
        ['Exterior storefront trim', 'Exterior acrylic or enamel', 'Handles sun, rain and salt spray from the road', 'Cold nights limit application in spring and fall'],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Phased Repaint of a Multi-Tenant Randolph Building',
      steps: [
        {
          title: 'Walk the building with the manager',
          desc: 'Every floor, stairwell and entry is reviewed, with notes on tenants, access and trouble spots.',
        },
        {
          title: 'Draw up zones and a calendar',
          desc: 'The building is split into sections so a floor or wing can be painted and handed back before the next starts.',
        },
        {
          title: 'Notify tenants and protect shared areas',
          desc: 'Tenants get notice of dates and smells. Floors, carpets and fixtures in shared halls are covered.',
        },
        {
          title: 'Prep and paint one zone at a time',
          desc: 'Patch, prime and paint, then clean up and open the area before moving to the next.',
        },
        {
          title: 'Final walk-through with a punch list',
          desc: 'Touch-ups are marked in daylight and corrected, and the manager signs off section by section.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Randolph Property Types and What Each Usually Needs',
      items: [
        {
          title: 'Storefront and small office',
          text: 'Interior walls, a street-facing trim and often a sign wall. Short jobs that suit a weekend or an overnight schedule.',
        },
        {
          title: 'Light industrial and warehouse',
          text: 'Large block or metal-panel walls, high ceilings that need lifts, and floor coatings where forklifts run.',
        },
        {
          title: 'Apartment and multi-family',
          text: 'Common hallways, stairwells and unit turnovers, where occupied-building scheduling and tenant notice are the main challenge.',
        },
        {
          title: 'Dental, medical and similar practices',
          text: 'Quiet, low-odor work with infection-control rules in treatment rooms and clear separation from waiting areas.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Commercial Work Fits the Randolph Calendar',
      items: [
        {
          title: 'Exterior work, late spring to early fall',
          text: 'Cold nights and wet weather limit exterior coatings. Plan storefront and building exteriors for the warmer months.',
        },
        {
          title: 'Interior work, any time of year',
          text: 'Slow periods for your business are the best window. Winter can be a good time for retail and offices.',
        },
        {
          title: 'Around snow plowing',
          text: 'Winter snow and plow piles affect access to loading areas, so coordinate with your plow contractor.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Randolph commercial space be painted without closing the business?',
      a: 'Often yes, with phased work at night or on weekends and low-odor coatings. It depends on the space and the type of business, so describe your hours and customers in the estimate request.',
    },
    {
      q: 'Do I need to tell my tenants before painting an apartment building?',
      a: 'Yes. Give them dates, what areas are affected, and an idea of smell and noise. Written notice avoids complaints and access problems on the day.',
    },
    {
      q: 'What coating should go on a warehouse floor?',
      a: 'It depends on traffic and what is spilled. Epoxy and urethane systems are common, but concrete has to be clean, dry and prepared correctly, so ask any bidder what prep they plan.',
    },
    {
      q: 'Is lead paint a concern for a commercial building?',
      a: 'It can be if the building was built before 1978, and EPA’s rule specifically covers childcare facilities and preschools in such buildings. Ask the contractor how they handle older painted surfaces.',
    },
    {
      q: 'How should I compare commercial painting bids?',
      a: 'Check that each one covers the same area, number of coats, prep and cleanup, and names the products. Differences in scope explain most gaps between quotes.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling advice.',
    },
    {
      label: 'Exterior painting in Randolph',
      href: '/randolph/exterior-painting',
      note: 'Siding and trim for mixed-use and residential buildings.',
    },
    {
      label: 'Commercial painting in Braintree',
      href: '/braintree/commercial-painting',
      note: 'The nearby retail and office district.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const randolphHub: LocalPage = {
  key: 'randolph',
  title: 'Painters in Randolph, MA: Interior, Exterior & More',
  description:
    'Painting in Randolph, MA: interior, exterior, cabinet refinishing and commercial work for post-war homes, shoe-era houses and busy road corridors.',
  h1: 'Painting in Randolph, Massachusetts',
  lede:
    'A guide to painting work in Randolph: the houses, the weather, and which service fits which problem.',
  intro: [
    'Randolph, in Norfolk County with ZIP code 02368, was incorporated in 1793 from the south precinct of Braintree and became one of the country’s leading boot-making towns by 1850. When shoe production faded early in the twentieth century, the town turned into a suburb, and the big jump came after the war: 9,982 residents in 1950, 27,035 in 1970, and 34,984 in 2020.',
    'For painting, that history means a town of mostly mid-century houses with a layer of older ones and plenty of multi-family buildings, all under New England weather. The sections below explain how that shapes interior, exterior, cabinet and commercial work.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Which Randolph Painting Service Fits Which Problem',
      columns: ['Problem', 'Service', 'Where to read more'],
      rows: [
        ['Faded walls, cracked plaster, scuffed trim', 'Interior painting', '/randolph/interior-painting'],
        ['Peeling siding, mildew, weathered trim', 'Exterior painting', '/randolph/exterior-painting'],
        ['Dated, worn kitchen cabinets in a good layout', 'Cabinet refinishing', '/randolph/cabinet-refinishing'],
        ['Storefront, office, warehouse or apartment building', 'Commercial painting', '/randolph/commercial-painting'],
      ],
    },
    {
      kind: 'prose',
      heading: 'The Town in Three Areas and What Each Tends to Need',
      paragraphs: [
        'Listing sites commonly divide Randolph into North Randolph, South Randolph and Downtown Randolph. They do not have hard boundaries, but the labels are useful shorthand. Older homes cluster near the traditional center, where houses date from the shoe era and have many layers of paint and original woodwork.',
        'Further out, the post-war subdivisions dominate: Capes, ranches and split-levels on residential streets. Those tend to need exterior washing and repainting of wood or aluminum siding, and interior repaint with attention to plaster or drywall repairs.',
        'Along the busy routes, commercial and mixed-use buildings take road spray and need exterior coatings that clean well, plus interior work scheduled around business hours.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Shoe Mills, Suburbs and the Paint Under Your Feet',
      paragraphs: [
        'Randolph’s street pattern reflects its two lives. The older center was laid out when farmers and bootmakers lived close to their work, so lots are tight and houses sit near the sidewalk. The post-war streets were built for cars and young families, with deeper yards, attached garages and basements that people later finished.',
        'Both types lean on the same weather. The Cochato and Blue Hill rivers drain the town toward the Neponset, the Blue Hills rise just north, and winter brings freeze and thaw on repeat. A paint job here is judged by how it handles damp shade in March and strong sun in July, not by how it looks the week it is finished.',
        'For that reason each service page for Randolph focuses on a different part of the same question: what is the surface, where does water go, and what should you ask before work starts. Read the one that matches your project, then use the estimate form.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Three Things About Randolph That Affect Any Paint Job',
      items: [
        {
          title: 'Age of the housing',
          text: 'Most of the town was built before 1978, which means lead-safe practices may apply to paint work and plaster may sit behind your walls.',
        },
        {
          title: 'Wet, snowy climate',
          text: 'Blue Hill Observatory data shows about 54 inches of precipitation and roughly 70 inches of snow a year, so water management shapes exterior work.',
        },
        {
          title: 'Mixed housing types',
          text: 'Single-family homes, two- and three-family buildings and commercial properties all call for different schedules and scopes.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Start a Painting Project in Randolph',
      steps: [
        {
          title: 'Decide what the project is',
          desc: 'List rooms, sides of the house or areas of the building, plus any repairs you already know about.',
        },
        {
          title: 'Gather photos and the age of the building',
          desc: 'A few photos and the approximate year built help an estimator understand prep and lead-safe needs.',
        },
        {
          title: 'Fill in the online estimate form',
          desc: 'The site uses a form for free estimates, so describe the job and your preferred timing there.',
        },
        {
          title: 'Compare scopes, not just totals',
          desc: 'Check that prep, coats, products and cleanup match across bids.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Randolph Homeowner’s Checklist Before Asking for Estimates',
      items: [
        'Do you know roughly when the house was built?',
        'Is there any rental unit or childcare in the home?',
        'Are there areas with moisture, rot or peeling you want addressed first?',
        'Which service do you need, or do you want to combine more than one?',
        'What is your preferred season and time of week for work?',
        'Do you have color ideas or samples?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through the Randolph Year',
      items: [
        {
          title: 'Spring thaw and estimates',
          text: 'Good for estimates and interior work. Exterior work waits for dry weather.',
        },
        {
          title: 'Warm-weather exterior stretch',
          text: 'Prime exterior season, with attention to humidity and heat on siding.',
        },
        {
          title: 'Second exterior window in October',
          text: 'A second exterior window, and a good time to plan interiors before winter.',
        },
        {
          title: 'Indoor-project season',
          text: 'Interior projects, cabinets and planning for the spring schedule.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of homes are most common in Randolph?',
      a: 'Mostly post-war Capes, ranches, small colonials and split-levels, with older houses near the traditional centers and a number of multi-family buildings.',
    },
    {
      q: 'Does Randolph have a historic district that limits exterior colors?',
      a: 'Randolph has a few National Register properties, such as Stetson Hall and the Jonathan Belcher House, but a listing alone does not set color rules. Check with the town before altering the exterior of an older or listed building.',
    },
    {
      q: 'How do I request a painting estimate in Randolph?',
      a: 'Use the online estimate form on this site. Describe the work, the age of the building and any known problems.',
    },
    {
      q: 'Can I combine interior and cabinet work in one project?',
      a: 'Often, yes. Doing them together lets colors match and keeps disruption to one stretch of time. Describe both in your request.',
    },
    {
      q: 'Which season is best for painting in Randolph?',
      a: 'Late spring and early fall are common for exteriors. Interior work and cabinet refinishing can go on year-round.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Randolph',
      href: '/randolph/interior-painting',
      note: 'Walls, ceilings and trim in post-war houses.',
    },
    {
      label: 'Exterior painting in Randolph',
      href: '/randolph/exterior-painting',
      note: 'Siding, trim and weather exposure.',
    },
    {
      label: 'Cabinet refinishing in Randolph',
      href: '/randolph/cabinet-refinishing',
      note: 'Kitchens with a layout that works.',
    },
    {
      label: 'Commercial painting in Randolph',
      href: '/randolph/commercial-painting',
      note: 'Offices, storefronts and multi-family buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your project.',
    },
  ],
};

export const randolphPages: LocalPage[] = [interior, exterior, cabinets, commercial];
