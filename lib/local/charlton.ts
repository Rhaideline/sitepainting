import type { CityProfile, LocalPage } from './types';

/*
 * CHARLTON, MA.
 *
 * Sources used for this town (no permit claims are made; the town website
 * could not be reached while researching, so no local rule is cited):
 *  - Wikipedia, Charlton, Massachusetts (ZIP codes 01507/01508/01509,
 *    elevation, area, routes, points of interest, mill and farming history)
 *  - Wikipedia / National Register listing 95001227, Charlton Center
 *    Historic District (listed October 20, 1995; Federal, Gothic Revival and
 *    Late Victorian styles; 1905 Colonial Revival Town Hall)
 *  - Massachusetts Secretary of the Commonwealth incorporation list
 *    (district from Oxford 1755, town 1775)
 */

export const charltonProfile: CityProfile = {
  slug: 'charlton',
  county: 'Worcester County',
  zips: ['01507', '01508 (Charlton City)', '01509 (Charlton Depot)'],
  areas: ['Charlton Center', 'Charlton City', 'Charlton Depot', 'Northside Village'],
  housing:
    'Charlton was settled in 1735, became a district in 1755 and a town in 1775. Farming was the main occupation through the 1800s, and woolen mills were built along the town’s brooks by about 1900. The old center holds Federal and Gothic Revival houses inside a National Register district, while the Route 20 and Massachusetts Turnpike corridors made commuting practical and brought later residential and light industrial growth.',
  ground:
    'The town covers about 43.8 square miles, with the town center sitting near 896 feet of elevation on two hilltops. Roughly 2.9% of the area is water, and brooks that once ran the woolen mills cross town. Hill-top houses take wind and driven rain, while homes near brooks and Buffumville Lake see more damp and shade.',
  landmarks: [
    'Charlton Center Historic District',
    'Northside Village Historic District',
    'Charlton Town Hall (1905)',
    'Buffumville Lake',
    'Capen Hill Nature Sanctuary',
    'Rider Tavern',
    'John Spurr House',
    'Dexter Memorial Hall (Charlton Public Library)',
    'Bay Path Regional Vocational Technical High School',
    'Tree House Brewing Company',
    '508 International Outdoor Motorsports Center',
  ],
  roads: ['Route 20', 'Route 31', 'Route 169', 'Massachusetts Turnpike (I-90, no exit in Charlton)', 'Main Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'charlton/interior-painting',
  title: 'Interior Painting in Charlton, MA: Farmhouse to New Build',
  description:
    'Interior painting for Charlton MA homes: Federal-era farmhouses near the center, mid-century capes and newer colonials. Prep, trim and ceilings explained.',
  h1: 'Interior Painting for Charlton Homes, Old Center to New Street',
  lede:
    'Walls, ceilings and trim prepared for the house you actually own, whether it sits near Main Street or on a newer road toward Route 20.',
  intro: [
    'Charlton is a big, spread-out town of about 43.8 square miles, and its houses reflect that. Near Charlton Center you find Federal and Gothic Revival homes that have been repainted for well over a century. In Charlton City, Charlton Depot and Northside, the housing mixes farmhouses, mill-era dwellings and houses from later decades, many of them built after the Route 20 and Turnpike corridors made commuting easier.',
    'This page covers what a Charlton homeowner should know before interior work: how the age of the house changes the prep, where trim and ceilings cause trouble, and which questions to ask a painter before anything is sanded. When you know the rooms you want covered, you can request a free estimate using the form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Walls You Will Meet in Charlton',
      paragraphs: [
        'In the oldest houses around the center, expect plaster over lath, deep window reveals and woodwork carrying many coats of paint. Plaster that has settled over generations develops hairline cracks that return after a quick patch, so the repair method matters as much as the paint. A flatter finish forgives a wavy wall far better than a satin one.',
        'Mid-century capes and ranches are usually drywall with simple trim, and the wear shows in different places: nail pops, scuffed corners, yellowed enamel on doors and baseboards. Newer colonials bring tall foyers and large flat walls, where the job turns on cutting a clean line and keeping a uniform sheen across a big surface.',
        'Before you choose a color, walk each room in daylight and in the evening. Charlton’s many wooded lots mean some rooms get little direct sun, and a color that looks soft at noon can turn muddy by dusk.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Interior Paint Jobs Go Wrong in Older Charlton Houses',
      intro: 'These are the repeat offenders, and a careful estimate should mention each one that applies to your home.',
      items: [
        {
          title: 'Sashes painted shut',
          text: 'Old double-hung windows collect layers of paint in the channels. Freeing them without gouging the wood takes slow scraping, and rushing it leaves ridges that show under glossy trim.',
        },
        {
          title: 'Stained ceilings from past roof leaks',
          text: 'A brown ring bleeds through ordinary paint unless it is sealed first. Fix the source of the leak, then use a stain-blocking primer before the finish coat.',
        },
        {
          title: 'Wallpaper and its glue',
          text: 'Homes of several generations often hide old paper under the paint. Leftover adhesive must be washed off or the new coat will wrinkle and peel.',
        },
        {
          title: 'Basement and mudroom dampness',
          text: 'Rooms near the foundation can hold moisture. Paint will not cure a damp wall, so identify the moisture first and choose a primer made for masonry if the wall is block or concrete.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Finish Room by Room',
      intro: 'Sheen is a practical decision, not only a style one. This guide suits the way Charlton households tend to live.',
      columns: ['Space', 'Sheen to consider', 'Why it fits'],
      rows: [
        ['Ceilings in plaster houses', 'Flat', 'Hides patches and the slight waviness of old plaster.'],
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Soft look, and touch-ups blend more easily than on shinier paint.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean after cooking splatter and shower steam.'],
        ['Trim, doors and window casings', 'Semi-gloss', 'Stands up to hands and cleaning, and makes crisp edges against the wall color.'],
        ['Mudrooms and back entries', 'Satin', 'Handles boots, wet coats and frequent wiping.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Prepared Before the First Coat',
      intro: 'The prep is where most of the time goes, and where a lasting job is won or lost.',
      steps: [
        { title: 'Walk-through and moisture check', desc: 'Look for stains, cracks, loose plaster and damp spots, and note anything that needs repair before it is painted over.' },
        { title: 'Protect what stays', desc: 'Furniture is moved or covered, floors are covered, and outlet plates and hardware come off so edges stay clean.' },
        { title: 'Repair and sand', desc: 'Holes and cracks are filled, patches feathered, and glossy old trim scuffed so new paint can grip.' },
        { title: 'Prime where it matters', desc: 'Stains, bare patches and dramatic color changes get primer. Skipping it is why dark walls ghost through light paint.' },
        { title: 'Coats and cure time', desc: 'Two finish coats are common. Allow each to dry fully before taping or moving furniture back.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before You Sign Off on an Estimate',
      items: [
        'Does the estimate state how many coats and what primer is planned for each room?',
        'If your home was built before 1978, how will the painter handle sanding and dust? Ask about lead-safe practices directly.',
        'Which repairs are included (cracks, nail pops, trim gaps) and which are extra?',
        'Who moves the furniture, and how are floors and stairs protected?',
        'What is the plan for ceilings, closets and the insides of doors?',
        'How will the home be ventilated while paint cures, especially in a tightly sealed winter house?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Indoors Around a New England Calendar',
      intro: 'Interior work is not limited to summer, but each season has its quirks in a hilltop town like Charlton.',
      items: [
        { title: 'Snowmelt months indoors', text: 'Humidity climbs with snowmelt. Let basements dry out before painting walls near the foundation.' },
        { title: 'Weeks with the windows cracked open', text: 'Open windows help drying, but very humid days slow it down. Keep a fan going in closed rooms.' },
        { title: 'Before the holiday guests', text: 'A good window before holiday guests arrive. Furnace startup can stir dust, so wipe surfaces first.' },
        { title: 'Sealed-house season', text: 'A closed house means paint odors linger. Plan for ventilation, and keep rooms warm enough for the paint to cure properly.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Charlton house has plaster walls. Can they be painted like drywall?',
      a: 'Yes, but plaster needs more attention. Loose sections get secured or removed, cracks are patched with materials that flex, and a flat or matte finish hides the unevenness that old plaster tends to have.',
    },
    {
      q: 'How do I know whether my home has lead paint?',
      a: 'Homes built before 1978 may contain it. Testing is the only way to know for sure. If your house predates that year, ask any painter how they contain dust and clean up, and read our guide on older Massachusetts homes for background.',
    },
    {
      q: 'Why do some rooms in my house look different shades at different times?',
      a: 'Light direction and nearby trees change how color reads. Test large samples on two walls and look at them morning and evening before committing.',
    },
    {
      q: 'Do I need to empty a room before it is painted?',
      a: 'Not usually. Large pieces are generally pulled to the center and covered. Smaller items, wall art and shelves of breakables are best removed beforehand.',
    },
    {
      q: 'Can interior painting happen while we live in the house?',
      a: 'Yes, many families stay home. Work is often done room by room so you keep part of the house usable, and ventilation plus low-odor paint options help with comfort.',
    },
  ],
  links: [
    { label: 'Exterior painting in Charlton', href: '/charlton/exterior-painting', note: 'Siding, trim and the weather that shapes outside paint here.' },
    { label: 'Cabinet refinishing in Charlton', href: '/charlton/cabinet-refinishing', note: 'Pair new wall color with refreshed kitchen cabinets.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading for pre-1978 houses.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Use the form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'charlton/exterior-painting',
  title: 'Exterior Painting in Charlton, MA: Hilltop Weather',
  description:
    'Exterior painting in Charlton MA: wind and driven rain on hilltops, damp near brooks and Buffumville Lake, siding types and the best season windows.',
  h1: 'Exterior Painting Built for Charlton’s Hills and Weather',
  lede:
    'Siding, trim and doors prepared for hilltop wind, shaded brook-side damp and a freeze-thaw winter, with the season windows that make paint last.',
  intro: [
    'Charlton’s town center sits around 896 feet above sea level on two hilltops, and the land stretches across roughly 43.8 square miles of hills, woods, brooks and open fields. Paint on a house here is under steady pressure: wind and driven rain on the exposed faces, long shade and slow drying under the trees, and a winter of freezing and thawing that pries at every gap in the siding.',
    'That is why a Charlton exterior job is more about preparation and timing than the color on the can. This page walks through how exposure changes what your house needs, what to look for on different siding, and how to read an estimate. To start, you can request a free estimate through the form on this site.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When Outside Painting Actually Works Here',
      intro: 'On a hilltop town, the calendar decides more than the contractor does.',
      items: [
        { title: 'Once the wood dries out', text: 'Once nights stop dropping near freezing and the wood has dried from snowmelt, scraping and priming can begin. Rushing this step on a damp house traps moisture.' },
        { title: 'High summer on exposed walls', text: 'The main window. Plan around morning dew, and avoid painting in direct afternoon sun on south and west walls, where the paint can dry before it bonds.' },
        { title: 'The September stretch', text: 'Cooler, steadier days are ideal for finish coats. The window closes as nights approach the temperature limits printed on the paint label.' },
        { title: 'Frozen months', text: 'Exterior paint is not applied in freezing weather. It is a good season to schedule work, pick colors and plan repairs for spring.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Hilltop Wind Versus Brook-Side Shade',
      paragraphs: [
        'A house near the center or on a ridge takes the weather head-on. Wind-driven rain gets behind loose clapboards and into end grain, and the faces that catch the most sun and rain wear first. These are the walls where peeling and cracked caulk show up years ahead of the others.',
        'Homes tucked near the brooks that once powered Charlton’s woolen mills, or close to Buffumville Lake, have the opposite issue. Shade and slow drying let mildew and algae settle in, especially on north-facing siding and under overhangs. Cleaning thoroughly and treating mildew before priming matters more there than in open yards.',
        'A good estimate separates the sides of your house, because the north wall and the south wall are rarely the same job.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Found in Charlton and How Each Takes Paint',
      intro: 'Older center homes and newer builds use different materials, and each needs its own approach.',
      columns: ['Siding', 'Typical home', 'Prep concern'],
      rows: [
        ['Wood clapboard', 'Federal and Victorian-era houses, farmhouses', 'Scrape loose paint, sand edges, replace rotted boards, prime bare wood and caulk joints.'],
        ['Wood shingle', 'Shingle-style and older cottages', 'Absorbs a lot of paint or stain, and the textured surface needs careful cleaning.'],
        ['Vinyl', 'Later and newer houses', 'Usually not painted; dark colors can warp it. Cleaning is often the better option.'],
        ['Fiber cement or engineered wood', 'Newer construction', 'Needs paint suited to the board and sealed cut edges to keep out water.'],
        ['Trim, soffits and fascia', 'All of the above', 'Often fails first; look for open joints and soft spots at corners.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Damage Charlton Homeowners Should Spot Before It Spreads',
      items: [
        { title: 'Peeling at window sills', text: 'Water sits where the sill meets the glass. Repair the wood before repainting or the new paint will peel along the same line.' },
        { title: 'Dark streaks on shaded walls', text: 'Often mildew rather than dirt. It returns through new paint unless it is treated and rinsed first.' },
        { title: 'Cracks at corner boards', text: 'Gaps that open and close with the seasons let water in behind the siding. Use a flexible exterior caulk.' },
        { title: 'Chalky film on old paint', text: 'A powdery surface means the old coating is breaking down. Wash it and prime so the new paint grips.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Written Exterior Estimate Should Spell Out',
      items: [
        'The method of surface prep, such as scraping, sanding, washing or spot-priming.',
        'Which areas get wood repair, and what happens if hidden rot is found.',
        'How many coats, and whether primer is used on bare wood.',
        'What caulk is planned for joints, and where.',
        'Protection for shrubs, walkways and windows around the house.',
        'How rain delays are handled, since Charlton weather can shift quickly.',
        'For homes built before 1978, how paint chips and dust will be contained and cleaned up.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Clapboard to Finished Coat',
      steps: [
        { title: 'Wash the house', desc: 'Remove dirt, mildew and chalk so primer can bond. Allow plenty of dry time before moving on.' },
        { title: 'Scrape and sand', desc: 'Take off failing paint back to a sound edge, and feather the transition so it does not show through the new coat.' },
        { title: 'Repair and caulk', desc: 'Replace soft boards, fill checks in the wood, and seal open joints and trim junctions.' },
        { title: 'Prime bare spots', desc: 'Raw wood and patches get primer, which also helps color hold over time.' },
        { title: 'Finish coats', desc: 'Apply two coats in suitable weather, and keep an eye on the forecast for dew and overnight temperatures.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Charlton house need to be repainted outside?',
      a: 'There is no single number. Exposed hilltop faces and sun-baked south walls wear sooner than sheltered ones, and good prep stretches the life of any coating. Look for peeling, cracking and chalking rather than counting years.',
    },
    {
      q: 'Can I paint my siding in October?',
      a: 'Sometimes. Paint labels list a minimum temperature, and nights in New England can drop below it quickly. Daytime warmth alone is not enough if dew and cold nights follow.',
    },
    {
      q: 'Is vinyl siding worth painting?',
      a: 'It can be done, but dark colors can cause warping and the result may not last. Many homeowners find that a thorough wash gives the best return.',
    },
    {
      q: 'Why does my north wall keep growing green film?',
      a: 'That side gets little sun and dries slowly, which suits algae and mildew. Treating the film, trimming back nearby branches and improving airflow all help.',
    },
    {
      q: 'Should rotted trim be replaced or filled?',
      a: 'Small soft spots can be consolidated and filled, but widespread rot means the board should be replaced. Painting over rot only hides it for a short while.',
    },
  ],
  links: [
    { label: 'Interior painting in Charlton', href: '/charlton/interior-painting', note: 'For the rooms inside once the outside is handled.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product and weather background.' },
    { label: 'Charlton painting overview', href: '/charlton', note: 'All four services in one place.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us about your siding and trouble spots.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'charlton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Charlton, MA: Refresh or Replace',
  description:
    'Cabinet refinishing for Charlton MA kitchens: farmhouse built-ins, 1970s oak and newer stock cabinets. Prep, finishes and refinish-or-replace advice.',
  h1: 'Kitchen Cabinet Refinishing for Charlton Homes',
  lede:
    'Door fronts, frames and drawer boxes refinished to a hard, cleanable surface, with honest guidance on when replacement makes more sense.',
  intro: [
    'Kitchens in Charlton cover a wide span. Some sit in farmhouses near the center where the room has been remodeled and extended more than once, some are the oak-and-laminate kitchens of later decades, and some belong to newer builds with stock cabinets that simply no longer match the family’s taste. In most of them the cabinet boxes are sound, and the problem is the finish.',
    'Refinishing keeps your layout and your solid cabinet boxes, and changes the surface. This page explains how it works, what it cannot fix, and how to decide between refinishing and tearing out. You can request a free estimate on this site when you want specifics for your kitchen.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Which Kitchen Do You Have?',
      intro: 'The right treatment depends on what is in front of you.',
      items: [
        { title: 'Older painted wood cabinets', text: 'Often built-in cupboards with many layers of paint. They need heavy cleaning, sanding back to a sound surface and a bonding primer before new color.' },
        { title: 'Solid oak with open grain', text: 'Common from the later 20th century. The grain texture can show through paint, so decide whether to fill it or embrace it.' },
        { title: 'Peeling thermofoil or laminate fronts', text: 'These can peel or bubble. Peeling thermofoil usually calls for new doors rather than paint.' },
        { title: 'Stock builder cabinets', text: 'Often MDF or veneer. They paint well if the edges are sealed and the existing finish is cleaned and scuffed.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Kitchen Paint Fails Without Proper Prep',
      paragraphs: [
        'Cabinets live a harder life than walls. Cooking grease settles on every door near the stove, hands touch the same spots dozens of times a day, and steam from the dishwasher and kettle works at the edges. Paint applied over residue peels first at the pulls and around the sink, which is why cleaning and degreasing are not optional.',
        'The stages that decide durability are the unglamorous ones: removing the doors and hardware, degreasing, sanding for a mechanical bond, applying a primer matched to the material, and finishing with a hard, cleanable coating. A cabinet sprayed in place with the doors still hanging will not hold up the same way.',
        'Allow for cure time too. Many cabinet finishes feel dry to the touch well before they reach full hardness, and heavy use of the doors in the first days can mark them.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Refinishing Job Moves Through Your Kitchen',
      steps: [
        { title: 'Survey and decisions', desc: 'Doors, frames and drawers are inspected, and you choose color, sheen and any hardware changes.' },
        { title: 'Doors off, labeled', desc: 'Doors and drawer fronts are removed and numbered so they return to the right opening.' },
        { title: 'Degrease and sand', desc: 'All surfaces are cleaned, then sanded so new coatings grip.' },
        { title: 'Repair and prime', desc: 'Dings are filled, open grain treated if you want a smooth look, and primer applied.' },
        { title: 'Finish and reinstall', desc: 'Finish coats go on, cure, and doors return with adjusted hinges and new or reused hardware.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Three Routes for Tired Cabinets: Refinish, Reface, Replace',
      columns: ['Option', 'What changes', 'Good when', 'Watch for'],
      rows: [
        ['Refinish', 'Color and surface only', 'Boxes are solid and the layout works', 'Worn hinges and warped doors remain unless replaced.'],
        ['Reface', 'New door fronts on existing boxes', 'You want a different door style', 'Costs more effort and the box faces still need covering.'],
        ['Replace', 'Entire cabinetry', 'Layout needs change or boxes are damaged', 'Longest disruption and usually the largest investment.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Hands-On Cabinet Inspection Before Choosing a Route',
      items: [
        'Press on door panels and box sides. Soft, swollen or crumbling material signals water damage.',
        'Open every drawer. Broken glides and cracked boxes are separate repairs from finishing.',
        'Look under the sink, where leaks hide and cabinet bottoms often swell.',
        'Think about the layout. If the work triangle bothers you, paint will not fix it.',
        'Choose hardware early so old holes can be filled or reused.',
        'Ask how long the kitchen will be without doors, and what the cure period involves.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Color for a Kitchen You Will See Every Day',
      paragraphs: [
        'Charlton kitchens in wooded settings often get softer light, so very dark cabinets can make a small room feel closed in. Warm whites, soft greens and muted grays tend to hold up across seasons, while a bold lower cabinet color paired with lighter uppers adds contrast without darkening the whole room.',
        'Sheen matters as much as color. Satin or semi-gloss hides fingerprints less but wipes cleaner. Test a painted sample door beside your countertop and flooring, and look at it at night with your actual lights on.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Will cabinet paint chip where the pulls are?',
      a: 'It can if prep was thin. Degreasing, proper sanding, a bonding primer and a hard finish reduce that risk, and soft-close hinges and bumpers cut impact on door edges.',
    },
    {
      q: 'Can I keep my oak grain visible?',
      a: 'Yes. A stain or toner refresh keeps the grain, while paint tends to show it unless it is filled first. It is a matter of which look you prefer.',
    },
    {
      q: 'What if my cabinet doors are warped?',
      a: 'A warped door is better replaced than painted. Replacement doors can often be ordered to fit existing boxes and then finished to match.',
    },
    {
      q: 'Will I lose my Charlton kitchen entirely while the cabinets are being refinished?',
      a: 'Usually not. Plan for limited kitchen use while doors are off and for a cure period afterward, and set up a temporary spot for the coffee maker and dishes.',
    },
    {
      q: 'Is it worth refinishing cabinets in an older farmhouse kitchen?',
      a: 'Often yes if the built-ins are solid wood and fit the room. Refinishing preserves their character and avoids altering walls and floors around them.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A closer look at the trade-offs.' },
    { label: 'Interior painting in Charlton', href: '/charlton/interior-painting', note: 'Coordinate wall color with new cabinet color.' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'Understand sheen before you pick.' },
    { label: 'Get a free estimate', href: '/contact', note: 'Describe your kitchen and cabinets.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'charlton/commercial-painting',
  title: 'Commercial Painting in Charlton, MA: Route 20 and Center',
  description:
    'Commercial painting for Charlton MA businesses: Route 20 storefronts, restaurants, offices and light industrial space, scheduled around operating hours.',
  h1: 'Commercial Painting for Charlton Businesses',
  lede:
    'Storefronts, offices, restaurants and light industrial buildings painted with the schedule, prep and finishes that suit a working space.',
  intro: [
    'Business in Charlton is spread along the town’s main roads rather than packed into one downtown. Route 20 carries traffic across the town, Route 31 and Route 169 connect the villages, and the Massachusetts Turnpike passes through without an exit in Charlton itself. Along those roads and in the old center you find storefronts, offices, a well-known brewery, a motorsports venue and light industrial buildings.',
    'Painting a commercial space differs from painting a home: the building has to stay open, surfaces take heavy wear, and customers judge the place at first glance. This page explains how to plan the job, what to ask, and how different building types call for different coatings. When you are ready, you can request a free estimate with the form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Where Businesses Sit Along the Road',
      paragraphs: [
        'Because Charlton is large and spread out, a business owner is often painting a freestanding building with parking, signage and a visible front elevation, not a unit in a block. That makes the exterior a bigger marketing piece than it would be on a crowded street, and it means weather exposure matters: the wind, sun and rain that hit a roadside building also hit its trim, doors and loading areas.',
        'In the old center near the Town Hall, buildings have a different character. Many are older structures with clapboard or similar siding, and any exterior work there benefits from awareness of the National Register historic district, which spans Main Street between Mugget Hill Road and Masonic Home Road. The listing recognizes the area; it is worth confirming with the town whether any local review applies before choosing exterior colors.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Painter for a Working Building',
      items: [
        'Agree on work hours, whether early morning, evenings or closed days.',
        'Confirm how customers and staff will move around wet paint, ladders and equipment.',
        'Ask how fumes will be managed in a space with food, fabric or sensitive equipment.',
        'Request a written scope listing every surface, including doors, rails, columns and signs.',
        'Plan for touch-up paint to be left on site with the color name recorded.',
        'Decide who moves shelves, displays and office furniture.',
        'Ask how weather delays will be handled on an exterior schedule.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Sequencing a Job Without Closing the Doors',
      intro: 'The order of work is the difference between a smooth week and a lost one.',
      steps: [
        { title: 'Walk the space with the manager', desc: 'Note peak hours, deliveries, noise limits and areas that cannot be shut down.' },
        { title: 'Divide into zones', desc: 'Break the building into sections so one area is finished and open while another is painted.' },
        { title: 'Prep after hours when possible', desc: 'Sanding, masking and furniture moving are done when customers are not present.' },
        { title: 'Paint in controlled blocks', desc: 'Apply coats in each zone with enough time to dry before reopening it.' },
        { title: 'Final walk and punch list', desc: 'Inspect together, mark misses, and fix them before final sign-off.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Each Building Type Asks of a Coating',
      items: [
        { title: 'Restaurants and taprooms', text: 'Steam, grease and frequent cleaning call for washable finishes, and the kitchen and dining room often need different products.' },
        { title: 'Retail storefronts', text: 'The front elevation, door frames and signage get the most attention, and sun fades color on exposed faces.' },
        { title: 'Offices, clinics and waiting rooms', text: 'Low-odor paint helps in occupied space, and a durable finish handles hallways with steady foot traffic.' },
        { title: 'Block-wall shops and warehouses', text: 'Concrete block, metal doors and rails need prep suited to each material, and floor-level surfaces take the most abuse.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior and Exterior Commercial Work Side by Side',
      columns: ['Factor', 'Interior', 'Exterior'],
      rows: [
        ['Main limit', 'Odor and disruption to customers', 'Weather and temperature'],
        ['Best schedule', 'Nights, weekends or slow days', 'Late spring through early fall'],
        ['Typical wear', 'Scuffs, spills, hand marks', 'Fading, chalking, peeling at joints'],
        ['Key prep', 'Cleaning, patching, masking', 'Washing, scraping, sealing joints'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Across the Year',
      items: [
        { title: 'Thaw-time planning for storefronts', text: 'Plan exterior prep as soon as nights are consistently above freezing and surfaces are dry.' },
        { title: 'Peak weeks for building fronts', text: 'Prime season for storefronts, and a good time to repaint before heavier fall business.' },
        { title: 'Wrapping up before frost', text: 'Finish exterior work before cold nights return, and begin interior projects.' },
        { title: 'Off-peak repaint of the sales floor', text: 'Interior repaints in slower periods keep business running with less lost revenue.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Charlton store stay open during painting?',
      a: 'Often yes, if the work is divided into zones and heavy tasks are done outside business hours. The right plan depends on your layout and customer traffic.',
    },
    {
      q: 'Do I need approval before repainting a building near the town center?',
      a: 'Part of the center lies in a National Register historic district, which is a federal recognition. Whether any local review applies is something to confirm with the town before choosing exterior colors.',
    },
    {
      q: 'How do I keep the paint smell away from customers?',
      a: 'Low-odor products, good ventilation and doing the most intensive work after hours help. Ask your painter to describe the plan in writing.',
    },
    {
      q: 'What finish works for a high-traffic restaurant?',
      a: 'Washable satin or semi-gloss in dining and prep areas holds up to cleaning. Kitchens and dining rooms often use different coatings.',
    },
    {
      q: 'Should I paint a metal warehouse door myself?',
      a: 'It can be done, but rust treatment and the right primer matter. Poor prep leads to peeling in a single season.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning guidance for owners.' },
    { label: 'Exterior painting in Charlton', href: '/charlton/exterior-painting', note: 'Weather and siding detail for building fronts.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'For businesses working across the larger nearby city.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share your building type and hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const charltonHub: LocalPage = {
  key: 'charlton',
  title: 'Painting Contractor in Charlton, MA: Four Services',
  description:
    'Painting in Charlton MA: interior, exterior, cabinet refinishing and commercial work for hill-town homes and Route 20 businesses. Request a free estimate.',
  h1: 'Painting in Charlton, Massachusetts',
  lede:
    'A look at what painting really involves in a large hill town of villages, farmhouses and roadside businesses, with links to each service.',
  intro: [
    'Charlton was settled in 1735, set off from Oxford as a district in 1755 and incorporated as a town in 1775. Farming shaped it for most of the 1800s, and woolen mills later grew up along its brooks. Today it covers about 43.8 square miles and is divided among several villages, so two homes with the same ZIP code can face very different paint problems.',
    'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting across Massachusetts. This page gives a Charlton homeowner or business owner the local background first, then points to the service page that fits. Estimates are requested with the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'One Town, Several Villages, Different Needs',
      paragraphs: [
        'Charlton Center holds the National Register historic district, listed in 1995, with Federal and Gothic Revival houses, the 1905 Colonial Revival Town Hall and the Overlook building. Charlton City and Charlton Depot, with their own ZIP codes (01508 and 01509), and Northside Village, with its own historic district, each have their own mix of older and newer housing.',
        'That spread matters when you hire a painter. A farmhouse in the center may need plaster repair and careful scraping, a house near Buffumville Lake may fight damp and shade, and a roadside business on Route 20 needs a plan that keeps it open. The right approach starts by looking at your building, not a town average.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which of the Four Services Fits Your Charlton Job',
      items: [
        { title: 'Rooms that need a refresh', text: 'Walls, ceilings and trim, with prep matched to plaster or drywall. See interior painting in Charlton.' },
        { title: 'A house that is peeling', text: 'Siding, trim and doors prepared for hilltop wind and shaded damp. See exterior painting in Charlton.' },
        { title: 'A tired kitchen', text: 'New finish on existing cabinets instead of a full tear-out. See cabinet refinishing in Charlton.' },
        { title: 'A business to keep open', text: 'Storefronts, offices and industrial space scheduled around operating hours. See commercial painting in Charlton.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'How the Four Services Differ in Practice',
      columns: ['Service', 'Biggest variable', 'Best time to plan'],
      rows: [
        ['Interior', 'Age and condition of walls', 'Any time; winter works with ventilation'],
        ['Exterior', 'Weather and exposure', 'Late spring through early fall'],
        ['Cabinets', 'Material and wear of existing doors', 'Any time; allow cure days'],
        ['Commercial', 'Operating hours and building type', 'Slow periods, or after hours'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting From a Question to a Quote',
      steps: [
        { title: 'Describe the project', desc: 'Use the form to say what you want painted, the age of the building and any trouble spots.' },
        { title: 'Share photos and context', desc: 'Peeling, stains and cracks all affect the plan, so mention them up front.' },
        { title: 'Review the written scope', desc: 'Check surfaces, prep, coats and who handles furniture or protection.' },
        { title: 'Set the schedule', desc: 'Work is timed for weather if outside, or around your routines if inside.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Know If Your Charlton House Is Older',
      items: [
        'Houses built before 1978 may have lead paint. Ask how a painter plans to control dust and cleanup.',
        'Old plaster cracks again if patched thinly, so ask how repairs are done.',
        'Multiple paint layers on windows and trim need careful scraping.',
        'Wood clapboard needs prime on any bare spots before finish coats.',
        'Check whether your property lies inside a historic district and what review, if any, applies.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting in a Hill Town',
      items: [
        { title: 'Booking ahead in April and May', text: 'Book exterior work early, and let wet areas dry before prep begins.' },
        { title: 'The July rush', text: 'The main season for exteriors and storefronts.' },
        { title: 'Closing out outdoor jobs', text: 'Finish outdoor jobs before cold nights and start interior projects.' },
        { title: 'Indoor work and next-year planning', text: 'Interior rooms, cabinets and planning for next season.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Charlton ZIP codes do you cover?',
      a: 'Charlton uses 01507, 01508 (Charlton City) and 01509 (Charlton Depot). Mass Painters Pro serves Massachusetts, and the form on the site is the way to confirm your address.',
    },
    {
      q: 'Is part of Charlton a historic district?',
      a: 'Charlton Center and Northside Village each have historic districts. The center district was listed on the National Register in 1995. Check with the town on any local review before choosing exterior colors.',
    },
    {
      q: 'What is the best way to start a painting project in Charlton?',
      a: 'Identify what needs painting, gather photos and note the age of the building, then request a free estimate through the form on this site.',
    },
    {
      q: 'Do different villages in Charlton need different paint approaches?',
      a: 'They can. Hilltop homes take more wind and rain, brook-side homes see more damp and shade, and older center houses need more prep than newer ones.',
    },
    {
      q: 'Is it sensible to repaint the kitchen walls and refinish the cabinets in the same visit?',
      a: 'Often yes. Coordinating them lets wall color and cabinet color work together and cuts down repeated disruption.',
    },
  ],
  links: [
    { label: 'Interior painting in Charlton', href: '/charlton/interior-painting', note: 'Rooms, trim and ceilings.' },
    { label: 'Exterior painting in Charlton', href: '/charlton/exterior-painting', note: 'Siding, trim and weather.' },
    { label: 'Cabinet refinishing in Charlton', href: '/charlton/cabinet-refinishing', note: 'Kitchen cabinets without a tear-out.' },
    { label: 'Commercial painting in Charlton', href: '/charlton/commercial-painting', note: 'Storefronts and workplaces.' },
    { label: 'Free estimate request', href: '/contact', note: 'Start with the online form.' },
  ],
};

export const charltonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
