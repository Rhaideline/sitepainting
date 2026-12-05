import type { CityProfile, LocalPage } from './types';

/*
 * BOLTON, MA.
 *
 * Sources actually read (search result text; townofbolton.com, mass.gov and
 * ecode360 refused automated fetches, so no permit facts are claimed):
 *  - Town of Bolton history pages and Wikipedia: incorporated 1738, 25 miles
 *    west-northwest of Boston along I-495, 2020 population 5,665, drumlins
 *    left by glaciers (the five that make up Long Hill).
 *  - National Register nomination: 73-acre Bolton Center Historic District at
 *    Main and Mechanic Streets (Route 117).
 *  - MassDOT/MDI FY22 Bolton Main Street economic study: car-oriented street,
 *    most businesses small, 81% independent single-location.
 *  - 2006 heritage landscape report: Fryville village; apple orchards dominate
 *    surviving farmland.
 *  - Housing: 2025 MetroWest/495 community profile (ACS 2023): about 14% built
 *    1959 or earlier, 29% 1960-1979, 30% 1980-1999, 28% 2000 or later;
 *    median year built about 1988 (Point2Homes / TopHap).
 */

export const boltonProfile: CityProfile = {
  slug: 'bolton',
  county: 'Worcester County',
  zips: ['01740'],
  areas: ['Bolton Center', 'Fryville', 'Main Street (Route 117) corridor', 'Long Hill'],
  housing:
    'Mostly detached single-family homes, with a median build year around 1988. Roughly 14% of structures date from 1959 or earlier (farmhouses, Greek Revival and Federal homes around the Center), about 29% from 1960 to 1979, about 30% from 1980 to 1999 and about 28% from 2000 on.',
  ground:
    'Glacial country: drumlins left by the ice sheets, including the five hills that make up Long Hill, with wooded lots and apple orchards on the surviving farmland. About 25 miles west-northwest of Boston, so full New England freeze-thaw.',
  landmarks: ['Bolton Center Historic District (73 acres, Main and Mechanic Streets)', 'Long Hill drumlins', 'Fryville village', 'Bolton Common'],
  roads: ['Route 117 (Main Street)', 'Interstate 495'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'bolton/interior-painting',
  title: 'Interior Painting in Bolton, MA: Homes 1960 to Today',
  description:
    'Interior painting for Bolton MA homes: 1980s colonials, 2000s open plans and pre-1960 farmhouses, with lead-safe prep where the house is old enough.',
  h1: 'Interior Painting for Bolton, Massachusetts Homes',
  lede:
    'Walls, ceilings, trim and doors painted around how Bolton houses were actually built, from Center farmhouses to two-story colonials with soaring foyers.',
  intro: [
    'Bolton is a town of roughly 5,665 people, and most of them live in detached single-family houses. The median home was built around 1988, which tells you what the inside of a typical Bolton house looks like: a two-story colonial or a contemporary with a two-story foyer, builder-grade flat paint in beige, and oak or pine trim that has darkened under years of varnish.',
    'That is only part of the picture. About 14 percent of the structures here go back to 1959 or earlier, mostly around the Center, and another 29 percent date from the 1960s and 1970s. Those houses have plaster, layers of old oil paint and, often, lead in the film. This page covers how interior painting differs across those three groups, what to ask before a crew starts, and how to plan the work around a Worcester County winter.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Bolton Interior, Three Different Preps',
      paragraphs: [
        'A house from the 1990s or 2000s usually has drywall, a factory-primed trim package and ceilings that stretch to nine feet or more. The main prep issues are nail pops, tape seams that have started to ghost through, and builder paint that was sprayed thin. Fixing those takes a skim of compound and a proper primer coat, not extra coats of finish.',
        'The 1960s and 1970s ranches and splits have a different problem: textured ceilings, paneling that someone painted over, and a wall surface that has taken thirty years of oil-based trim paint next to latex wall paint. Where the two meet, edges chip. Sanding and a bonding primer solve it.',
        'The oldest homes are the careful ones. Plaster walls move with the seasons, hairline cracks open along door heads, and the trim may carry decades of glossy buildup. Deciding whether to strip, scrape or just skim and prime is the most important call on those jobs.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the Crew Arrives: A Bolton Homeowner Walkthrough',
      intro: 'Ten minutes with this list makes the estimate more accurate and the job smoother.',
      items: [
        'Note the year your house was built; anything before 1978 changes how sanding and scraping must be handled.',
        'Mark ceilings taller than nine feet, including the two-story foyer, because they need scaffolding or tall ladders.',
        'Point out water stains below bathrooms, roof valleys or the chimney so the source is checked before paint covers them.',
        'Decide which rooms stay in use during the job and which can be emptied.',
        'Choose a sheen for each surface: flat or matte for ceilings, eggshell or satin for walls, semi-gloss for trim.',
        'Set aside leftover paint cans, since a label helps match touch-ups.',
        'Ask how furniture, floors and stair treads will be protected.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Surfaces That Cause Trouble in Bolton Colonials and Capes',
      intro: 'The same handful of spots come up again and again in this town’s housing stock.',
      items: [
        {
          title: 'Stained and yellowed oak trim',
          text: 'Builder oak from the 1980s and 1990s carries a glossy varnish that paint will not grip. It needs deglossing and a stain-blocking primer, or the tannins show through the finish.',
        },
        {
          title: 'Two-story foyer walls',
          text: 'The tall wall above the front stair is the most expensive square footage in a colonial. Scaffolding, careful cutting-in at the ceiling line and consistent lighting matter more here than anywhere else.',
        },
        {
          title: 'Basement and finished lower levels',
          text: 'Wooded, hilly lots mean damp lower levels. Paint over a moisture problem and it peels; the cause has to be found first.',
        },
        {
          title: 'Plaster cracks in older farmhouses',
          text: 'Seasonal movement reopens cracks around doors and windows. Flexible fillers and a primer coat hold better than hard patching compound alone.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Painted, Start to Finish',
      intro: 'The sequence matters because each step protects the next one.',
      steps: [
        {
          title: 'Protect and clear',
          desc: 'Furniture is moved to the center and covered, floors are taped and draped, outlets and switch plates come off.',
        },
        {
          title: 'Repair what is cracked or loose',
          desc: 'Holes, cracks and nail pops are filled, sanded smooth and spot-primed so patches do not flash through the finish.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Stain-blocking primer on water marks and tannin trim, bonding primer on glossy surfaces, standard primer on new compound.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top-down keeps drips off finished surfaces and leaves the trim for last, when the edges can be cut cleanly.',
        },
        {
          title: 'Walk the room in daylight',
          desc: 'Touch-ups are easiest to spot with a work light held at an angle, before the tape and drop cloths come up.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes for the Rooms Bolton Families Use Hardest',
      intro: 'Choosing the right sheen is about wear and cleaning, not just looks.',
      columns: ['Room', 'Typical sheen', 'Why', 'Watch for'],
      rows: [
        ['Kitchen and mudroom', 'Satin', 'Wipes clean after boots, groceries and sports gear.', 'Glossier sheens show every wall imperfection.'],
        ['Bedrooms', 'Matte or eggshell', 'Hides small flaws and reads calm in low light.', 'Matte marks easily around light switches.'],
        ['Bathrooms', 'Satin or semi-gloss', 'Resists steam and mildew better than flat paint.', 'A working fan matters as much as the paint.'],
        ['Foyer and stairwell', 'Eggshell', 'Takes frequent touching but stays soft in light.', 'Plan on touch-ups on the tall wall.'],
        ['Trim and doors', 'Semi-gloss', 'Hard film that handles fingerprints.', 'Needs proper deglossing on old varnish.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Why Winter Is a Good Interior Painting Season Here',
      intro: 'Exterior work stops in the cold, but indoor work keeps going.',
      items: [
        { title: 'Bolton deep-winter painting weeks', text: 'Heated houses cure paint evenly. Many Bolton homeowners schedule bedrooms and trim in the months when the yard is frozen.' },
        { title: 'Snowmelt weeks indoors', text: 'Mud season and snowmelt raise indoor humidity. Basements and bathrooms should wait until things dry out.' },
        { title: 'Open-window summer rooms', text: 'Open windows speed drying but humid days slow it. Avoid painting on days when the house feels damp.' },
        { title: 'Pre-holiday refresh in October', text: 'A good time to refresh rooms before holiday guests arrive, with windows still open for ventilation.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Dust Control in Bolton Houses Older Than 1978',
      paragraphs: [
        'Roughly four in ten Bolton structures were built before 1980, so lead paint is a real possibility in a large share of the town. Massachusetts and the federal EPA both have rules on lead-safe renovation for pre-1978 housing, and a contractor who disturbs painted surfaces in such a home is expected to know them.',
        'In practice that means asking about the age of the house up front, containing dust with plastic and wet methods, and avoiding dry sanding of old trim. If you are unsure whether your house falls under the rules, the blog guide on lead paint in older Massachusetts homes is a useful first read, and the estimate request form is the place to flag it.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my 1990s Bolton colonial need primer, or just two coats of paint?',
      a: 'It depends on what is on the wall now. Fresh drywall compound and stained spots need primer. Sound builder paint in good condition often takes two finish coats, but a color change from dark to light may call for primer too.',
    },
    {
      q: 'How do I paint stained oak trim from the 1980s without it looking cheap?',
      a: 'Clean and deglossing come first, then a bonding or stain-blocking primer, then at least two thin coats of an enamel with a hard finish. Skipping the primer step is why painted oak often peels or bleeds.',
    },
    {
      q: 'What happens to the walls in my Bolton farmhouse when the plaster cracks again?',
      a: 'Plaster moves with temperature and humidity, so hairline cracks near doors and windows are normal. Flexible patching compound and a quality primer reduce how often they return, though they may never stop entirely.',
    },
    {
      q: 'Can interior painting be done in January in a house on a wooded Bolton lot?',
      a: 'Yes. Heated interiors hold steady temperatures, which is what paint needs to cure. The main thing to manage is ventilation, since windows are closed for weeks.',
    },
    {
      q: 'How tall a ladder or scaffold does a two-story foyer need?',
      a: 'Foyers in many Bolton colonials run sixteen to twenty feet, which usually calls for scaffolding or a tall extension ladder with a stabilizer. A contractor should explain how they plan to reach it before quoting.',
    },
    {
      q: 'Do I have to move out while a room is painted?',
      a: 'Usually not. Low-odor paint and open windows let most families stay, though a bedroom is best left empty for the first night.',
    },
  ],
  links: [
    { label: 'Exterior painting in Bolton', href: '/bolton/exterior-painting', note: 'The outside of the same house, with a different set of weather concerns.' },
    { label: 'Cabinet refinishing in Bolton', href: '/bolton/cabinet-refinishing', note: 'Pairs well with a kitchen repaint, especially in 1990s homes.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What the state and EPA expect for pre-1978 housing.' },
    { label: 'Interior painting in Northborough', href: '/northborough/interior-painting', note: 'The next town east along Route 117 and I-495.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'bolton/exterior-painting',
  title: 'Exterior House Painting in Bolton, MA',
  description:
    'Exterior painting in Bolton MA: wooded-lot mildew, freeze-thaw on clapboard and vinyl-era trim, and the short season that paint needs to cure well.',
  h1: 'Exterior Painting Built Around a Bolton Winter',
  lede:
    'Siding, trim, porches and doors painted with the damp, shade and freeze-thaw of a hilly Worcester County town in mind.',
  intro: [
    'Bolton sits about 25 miles west-northwest of Boston along I-495, on ground shaped by glaciers. The drumlins, including the five that make up Long Hill, give the town its rolling lots, and a lot of those lots are wooded or tucked beside orchard land. For an exterior paint job that means shade, moisture that lingers on north walls, and a hard freeze every winter.',
    'The houses wearing that weather are varied. A small group of old farmhouses and Center buildings carry wood clapboard and old paint. A much bigger group, built mostly from the 1960s through the 2000s, wears a mix of clapboard, cedar shingle, fiber cement and vinyl with painted trim, shutters and doors. This page explains what each of them needs and when the weather lets paint do its job.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Short Painting Window in Worcester County',
      intro: 'Paint needs the right temperature and dry surfaces to bond, and Bolton does not offer that for most of the year.',
      items: [
        { title: 'Bolton post-snowmelt window', text: 'Surfaces are drying out from snowmelt. Wait until north walls feel dry to the touch, not just the sunny side.' },
        { title: 'Main Bolton painting stretch', text: 'The main season. Mornings can be damp, so crews often wait for dew to burn off before starting and stop before evening condensation.' },
        { title: 'Last warm Bolton days', text: 'Still workable on warm days, but the window closes quickly once nights drop near freezing.' },
        { title: 'Frozen-ground months', text: 'Not for exterior latex. This is when estimates, color selection and scheduling happen for the next season.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Shade and Dampness Do to Paint on Wooded Lots',
      intro: 'Many Bolton houses sit under mature trees, and the north side takes the toll.',
      items: [
        { title: 'Green film on shaded Bolton walls', text: 'Dark green or black film on shaded siding is usually mildew, not dirt. It has to be washed with a cleaner before painting or it grows back through the new coat.' },
        { title: 'Failing lowest clapboard courses', text: 'Splash-back from the ground and slow drying cause the lowest clapboard to fail first. Raising mulch and fixing gutters helps more than extra paint.' },
        { title: 'Failure at window sills', text: 'Horizontal surfaces hold water. Caulk gaps and sills that have gone soft should be repaired before they are painted.' },
        { title: 'Leaf and pollen stain', text: 'Orchards and old trees drop blossom, pollen and leaves that stain light colors. Washing yearly keeps finish clean.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You See in Bolton and How They Take Paint',
      intro: 'The surface decides the prep, not the color.',
      columns: ['Siding', 'Typical age here', 'Prep', 'Paint outlook'],
      rows: [
        ['Wood clapboard', 'Pre-1960 farmhouses and many 1980s colonials', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints.', 'Takes paint well and can be repainted many times if prepped.'],
        ['Cedar shingle', 'Capes and contemporaries from the 1970s onward', 'Wash, let dry fully, prime or stain.', 'Stain or solid-color stain often lasts longer than paint.'],
        ['Fiber cement', '2000s and newer homes', 'Wash and spot-prime cut edges.', 'Holds paint well; check caulk at butt joints.'],
        ['Vinyl with painted trim', 'Many 1990s and 2000s houses', 'Siding itself is usually left alone; trim, doors and porch get paint.', 'Painting vinyl is a specialty call; ask before assuming.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Center Buildings Versus Newer Subdivision Homes',
      paragraphs: [
        'The Bolton Center Historic District covers about 73 acres around Main and Mechanic Streets, and it holds civic, religious and residential buildings from earlier centuries. Houses there often wear multiple layers of old paint that has to be scraped carefully, and older coatings may contain lead.',
        'Past the Center, the town is mostly homes from the second half of the twentieth century. Their paint failures are more mundane: caulk that dried out, trim that was never primed on the back, and a color that has chalked in the sun. A good estimate sorts the repair jobs from the repaint jobs.',
        'If your house is in or near the Center, check with the town before choosing materials, because Bolton does have a historical commission and a demolition delay bylaw; neither is a paint rule, but they show the town cares about its older buildings.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Bolton House Before Calling for an Estimate',
      intro: 'Look at each side of the house in daylight, with a notepad.',
      items: [
        'Press on the lowest clapboard and sill with a screwdriver tip; soft wood needs repair, not paint.',
        'Look at the north and east sides for green or black growth.',
        'Check whether caulk has cracked at window casings and corner boards.',
        'Note where gutters overflow and stain the siding below.',
        'See whether the front door and porch get direct sun, which fades finishes fast.',
        'Mark shutters that are warped or have hardware that rusts through.',
        'Ask when the house was last painted; a coat older than ten years is likely to have worn through in spots.',
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job in the Order It Should Happen',
      steps: [
        { title: 'Wash the house', desc: 'Remove dirt, chalk and mildew, then allow the walls to dry fully, often a full day or more in shade.' },
        { title: 'Scrape and sand failing paint', desc: 'Loose paint comes off down to a sound edge; the surrounding area is feathered smooth.' },
        { title: 'Repair wood and caulk', desc: 'Rotted trim is replaced or patched, joints are caulked with a paintable sealant.' },
        { title: 'Prime bare spots', desc: 'Raw wood and patched areas get an exterior primer so the finish coat does not flash.' },
        { title: 'Two finish coats', desc: 'Applied when temperature and humidity are in range, with trim and doors done last.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the best month to paint a house exterior in Bolton?',
      a: 'Generally late spring through early fall. Paint needs dry surfaces and temperatures above the label minimum, often around 50 degrees, both during application and for the first night.',
    },
    {
      q: 'Why does my shaded north wall keep going green after painting?',
      a: 'Mildew spores survive if they were not killed before painting. A proper wash with a mildew cleaner, plus trimming back vegetation so the wall gets some sun, makes a difference.',
    },
    {
      q: 'Is it worth repainting vinyl siding on a Bolton colonial?',
      a: 'Sometimes, if the color has faded badly, but vinyl expands and contracts, and dark colors can warp it. Many owners choose to repaint trim and doors only. Ask the contractor what they would use and why.',
    },
    {
      q: 'Does a house near apple orchard land need anything special?',
      a: 'Not special paint, but pollen, blossom fall and spray drift can dirty light siding. Yearly rinsing keeps the finish clean and extends the time between repaints.',
    },
    {
      q: 'How do I know whether my Center-area farmhouse has lead in the old paint?',
      a: 'Any house built before 1978 may. A lead test kit or lab test on a paint chip tells you. If the answer is yes, scraping and sanding should be done with containment.',
    },
  ],
  links: [
    { label: 'Interior painting in Bolton', href: '/bolton/interior-painting', note: 'Indoor work that fills the winter months when exteriors wait.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How paint types handle freeze-thaw.' },
    { label: 'Exterior painting in Southborough', href: '/southborough/exterior-painting', note: 'Neighboring town to the east with a similar climate.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your siding and the form takes it from there.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'bolton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Bolton, MA Kitchens',
  description:
    'Cabinet refinishing for Bolton MA kitchens: 1980s and 1990s oak, 2000s maple and thermofoil, with honest advice on refinishing versus replacing.',
  h1: 'Kitchen Cabinet Refinishing for Bolton Homes',
  lede:
    'Oak boxes from the 1980s, raised-panel maple from the 2000s and everything between, refinished instead of ripped out.',
  intro: [
    'Bolton’s housing stock tilts newer than most Massachusetts towns: the median home was built around 1988, with about 30 percent from 1980 to 1999 and about 28 percent from 2000 on. That means the kitchens here are mostly from two eras, and the cabinets in them are old enough to look tired but usually sound enough to keep.',
    'Refinishing is a decision, not just a service. Some cabinets are worth the work and some are not, and the answer depends on the boxes, the layout and the plan for the room. This page walks through what Bolton kitchens typically hold and how to decide.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Bolton Kitchen Decision Table',
      intro: 'The right choice follows from what is wrong with the kitchen.',
      columns: ['Situation', 'Refinish', 'Replace', 'Notes'],
      rows: [
        ['Solid boxes, dated color', 'Good fit', 'Overkill', 'Painting keeps the layout and costs a fraction of new cabinets.'],
        ['Layout does not work', 'Will not fix it', 'Needed', 'Moving walls or islands means new cabinets anyway.'],
        ['Water-damaged sink base', 'Repair the base, refinish the rest', 'Replace only the bad piece', 'Particleboard swells and cannot be saved once soaked.'],
        ['Thermofoil peeling', 'Hard to refinish well', 'Often replaced', 'Foil needs full removal or special bonding primer.'],
        ['Oak with heavy grain', 'Possible with grain filler', 'Optional', 'Open grain shows through paint unless filled.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What 1980s and 1990s Bolton Kitchens Are Usually Hiding',
      paragraphs: [
        'The typical kitchen from that era has face-frame boxes in solid oak or oak veneer, a raised-panel door and a honey finish that has gone amber with age. The frames are solid wood and the boxes are usually plywood or particleboard, so they hold hardware and take paint well when prepped.',
        'Many have a soffit above the uppers, which makes the room feel lower. Refinishing does not remove that, but a lighter color visually lifts the ceiling, and removing the soffit is a separate carpentry decision worth raising early.',
        'Hinges and pulls from the time are often worn or outdated. Most refinishing jobs include replacing hardware at the same time, since the old holes can be reused for pulls of the same size, avoiding extra filling.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Refinishing Looks Like, Door by Door',
      intro: 'Doors and drawer fronts are usually taken off and finished away from the room.',
      steps: [
        { title: 'Label and remove doors', desc: 'Every door and drawer front gets a number so it returns to its original position.' },
        { title: 'Degrease and sand', desc: 'Kitchen cabinets hold years of cooking film; paint will not stick to it.' },
        { title: 'Fill and prime', desc: 'Dings are patched and a bonding primer is applied to all surfaces.' },
        { title: 'Spray or brush the finish', desc: 'Multiple thin coats of cabinet-grade enamel, with light sanding between coats.' },
        { title: 'Cure and rehang', desc: 'Doors are rehung only once the finish has hardened enough to resist fingerprints.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems That Show Up in Bolton Cabinet Jobs',
      items: [
        { title: 'Worn edges around the stove', text: 'Heat and grease break down old finish first. These areas need extra degreasing and sometimes a heat-tolerant primer.' },
        { title: 'Bolton kitchen doors that rock on the shelf', text: 'Humidity swings warp thin door panels. Minor warping can be corrected; severe warping means replacement doors.' },
        { title: 'Open grain showing through paint', text: 'Oak grain reads as texture in a painted finish. Some owners like it; others want grain filler for a smooth look.' },
        { title: 'Sagging shelves', text: 'Long spans of particleboard shelf sag under load. Add support or replace the shelf before painting.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before You Hire for Cabinet Work',
      items: [
        'Will the doors be removed and sprayed off site, or painted in place?',
        'What primer is used on glossy, factory-finished surfaces?',
        'How many coats of finish go on, and how long between coats?',
        'How long before the cabinets can be used normally?',
        'What happens with hinges and hardware: reused, replaced, or your choice?',
        'How are countertops, floors and the stove protected?',
        'What will not be fixed, such as warped doors or damaged boxes?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Family Life in Bolton',
      items: [
        { title: 'Bolton kitchens before the November rush', text: 'Kitchens get hardest use from late November on. Finish well before guests arrive.' },
        { title: 'Cabinet finish curing behind shut Bolton windows', text: 'Heated houses cure finishes steadily, but windows stay closed, so ask about low-odor products.' },
        { title: 'Damp April cabinet days', text: 'Humidity from snowmelt can slow curing; aim for dry days.' },
        { title: 'Humid July spray days', text: 'Good for open windows, but very humid days slow drying.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing 1990s oak cabinets in Bolton, or should I replace them?',
      a: 'If the boxes are solid and you like the layout, refinishing is usually a sound choice. Replace when the layout needs changing or the boxes are water damaged.',
    },
    {
      q: 'Will painted oak cabinets show the grain?',
      a: 'Yes, unless grain filler is used. Some people like that texture; for a smooth look, ask the painter to fill the grain before priming.',
    },
    {
      q: 'Will refinished Bolton cabinets chip near the sink and stove?',
      a: 'It depends on prep, product and use. Well-prepped cabinets with a hard enamel can hold up for years, but high-touch areas near the stove and sink wear first. I cannot promise a number.',
    },
    {
      q: 'Can thermofoil cabinets from the 2000s be painted?',
      a: 'Sometimes, with the right bonding primer, but peeling foil is hard to fix and often means replacing doors. A painter should test a small area first.',
    },
    {
      q: 'Can I use the kitchen while cabinets are being refinished?',
      a: 'Expect disruption. Doors come off and the finish needs time to harden, so plan on limited kitchen use. Ask about a day-by-day schedule up front.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller look at the cost-and-fit tradeoff.' },
    { label: 'Interior painting in Bolton', href: '/bolton/interior-painting', note: 'Walls and trim around the new cabinet color.' },
    { label: 'Cabinet refinishing in Westborough', href: '/westborough/cabinet-refinishing', note: 'Nearby town with a larger share of 1980s homes.' },
    { label: 'Ask for a cabinet estimate', href: '/contact', note: 'Send photos and the form covers the rest.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'bolton/commercial-painting',
  title: 'Commercial Painting in Bolton, MA: Main Street Shops',
  description:
    'Commercial painting for Bolton MA businesses on Main Street and Route 117: small shops, offices and service buildings, scheduled around open hours.',
  h1: 'Commercial Painting for Bolton Businesses',
  lede:
    'Storefronts, offices and service buildings painted on a schedule that works around customers, deliveries and a busy state route.',
  intro: [
    'A 2022 economic study of Bolton’s Main Street found that the corridor is more oriented to vehicles than pedestrians and that most businesses are small: about 81 percent are independently owned, single-location operations. That shapes commercial painting here. There are few big-box buildings, and most jobs are a storefront, an office suite, a converted house or a small service building where closing for a day costs real money.',
    'Bolton also sits right on Interstate 495 and Route 117, so customers arrive by car and the first impression is the building from the road. This page covers how to plan painting for a small commercial space in town, what the work involves and how to keep the business open while it happens.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting a Working Business Without Closing It',
      intro: 'The work is sequenced so customers can still come in.',
      steps: [
        { title: 'Walk the space during business hours', desc: 'See the traffic flow, deliveries and the quietest windows before proposing a schedule.' },
        { title: 'Agree on zones', desc: 'The space is split into sections painted one at a time, so the front counter or main aisle stays open.' },
        { title: 'Work in off hours where it helps', desc: 'Early mornings, evenings and weekends handle the loudest or smelliest steps.' },
        { title: 'Use low-odor products indoors', desc: 'Low-VOC paints let people work or shop nearby on the same day.' },
        { title: 'Final walkthrough before reopening', desc: 'The owner inspects the finished zone before furniture and stock return.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'The Main Street Building Mix',
      paragraphs: [
        'Bolton’s commercial buildings are mostly small. The Main Street study describes a corridor with limited sense of place, plenty of parking and small independent businesses. That means exteriors range from converted older homes with wood siding to newer single-story offices with painted block or stucco-style finishes.',
        'Each of those takes different prep. Wood storefronts need scraping, caulking and priming. Block or masonry needs cleaning and masonry primer. Metal doors and rails need rust treatment. A good estimate lists what each surface needs rather than quoting one line for the building.',
        'Because visibility from the road matters so much, trim, entry doors and signage areas often get the most attention, with the field color kept neutral and durable.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior Versus Exterior Commercial Work in Town',
      columns: ['Aspect', 'Interior', 'Exterior', 'Local note'],
      rows: [
        ['Season', 'Year-round', 'Late spring to early fall', 'Winter weather rules out most exterior latex.'],
        ['Disruption', 'Zone by zone', 'Mostly outside, with some entrance impact', 'Entrances may need a staged approach.'],
        ['Surfaces', 'Drywall, trim, doors, ceilings', 'Siding, trim, block, metal', 'Mixed building types mean mixed prep.'],
        ['Durability', 'Scuff-resistant finishes in traffic areas', 'Weather-grade coatings', 'Road salt and snow storage affect lower walls.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Things Bolton Commercial Owners Often Overlook',
      items: [
        { title: 'Snow piles against the building', text: 'Plowed snow stored along a wall soaks the bottom course. Paint there fails first unless drainage and storage are managed.' },
        { title: 'Customer-facing doors', text: 'Entry doors take the most touches and weather. Use durable enamel and plan for yearly touch-ups.' },
        { title: 'Parking lot salt splash', text: 'Spring salt residue on lower walls should be washed before it breaks down the finish.' },
        { title: 'Landlord and tenant responsibility', text: 'Who pays for exterior versus interior paint depends on the lease. Check before requesting an estimate.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Preparing a Bolton Business for Painting Day',
      items: [
        'Choose which hours the space can be closed or restricted.',
        'Tell staff and regular customers about the schedule.',
        'Clear shelving and displays from walls to be painted.',
        'Protect computers, inventory and any food or medical supplies.',
        'Mark any wall-mounted fixtures, signs or fire equipment that must stay accessible.',
        'Confirm lease permissions with the landlord if you rent.',
        'Ask how fire exits and walkways will stay clear during the work.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Commercial Painting Calendar for Route 117',
      items: [
        { title: 'Quiet retail weeks after New Year', text: 'Slower retail weeks make good interior painting windows.' },
        { title: 'Spring exterior planning on Route 117', text: 'Exterior planning and early work once surfaces dry.' },
        { title: 'Peak summer storefront season', text: 'Peak exterior season, but also peak customer traffic.' },
        { title: 'Late-autumn commercial touch-ups', text: 'Final exterior touch-ups before cold, and interior work ahead of year-end.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Bolton shop stay open while it is being painted?',
      a: 'Often yes, with zoning and off-hours work. How much disruption you can expect depends on the building and the scope. A contractor should lay out a schedule before work starts.',
    },
    {
      q: 'What does a commercial paint estimate for a small Route 117 building include?',
      a: 'Look for the surfaces being painted, the prep for each, the number of coats, the products used and the schedule. A written scope reduces surprises.',
    },
    {
      q: 'Do I need low-VOC paint for an office in Bolton?',
      a: 'It is not always required, but it is a practical choice where people work in the space. Ask for the product data sheet if odor or air quality matters to you.',
    },
    {
      q: 'Who handles painting in a leased Bolton storefront?',
      a: 'The lease normally says. Many leases require landlord approval of colors and of the contractor. Check before you schedule.',
    },
    {
      q: 'When is the best time to paint a business exterior near the interstate?',
      a: 'Late spring through early fall, when surfaces are dry and temperatures are in range. Road dust and salt residue should be washed off first.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning guidance.' },
    { label: 'Interior painting in Bolton', href: '/bolton/interior-painting', note: 'For the residential side of the town.' },
    { label: 'Commercial painting in Shrewsbury', href: '/shrewsbury/commercial-painting', note: 'A larger commercial market down the road.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Describe the building and hours in the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const boltonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const boltonHub: LocalPage = {
  key: 'bolton',
  title: 'Painters in Bolton, MA: Interior, Exterior & More',
  description:
    'Painting in Bolton, Massachusetts: interior, exterior, cabinet refinishing and commercial work for a town of drumlins, orchards and 1980s homes.',
  h1: 'Painting in Bolton, Massachusetts',
  lede:
    'A guide to painting a house or business in Bolton, from the Center’s old buildings to the colonials along the back roads.',
  intro: [
    'Bolton is a Worcester County town of about 5,665 people, incorporated in 1738 and set about 25 miles west-northwest of Boston along I-495. Its landscape comes from glaciers: drumlins such as the five that make up Long Hill, wooded lots and apple orchards on the farmland that remains.',
    'Painting a house here means working with that setting. The median home dates to about 1988, but the town also holds a historic core around Main and Mechanic Streets and a village at Fryville. Mass Painters Pro serves Massachusetts, and this page is a starting map of what painting in Bolton involves, with a link to each service.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services Mapped to Bolton Needs',
      intro: 'Each service has its own page with local detail.',
      items: [
        { title: 'Bolton rooms and trim', text: 'Colonials with tall foyers, oak trim and older plaster. See the interior page for how prep differs by era.' },
        { title: 'Bolton siding and shade', text: 'Shaded wooded lots, freeze-thaw and a short painting season. See the exterior page.' },
        { title: 'Bolton kitchen cabinets', text: 'Oak kitchens from the 1980s and 1990s, and maple from the 2000s. See the cabinet page.' },
        { title: 'Bolton storefronts and offices', text: 'Small independent businesses along Route 117. See the commercial page.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'How Old Bolton’s Houses Really Are',
      paragraphs: [
        'Recent community data puts about 14 percent of Bolton structures at 1959 or earlier, about 29 percent from 1960 to 1979, about 30 percent from 1980 to 1999 and about 28 percent from 2000 onward. Most are detached single-family houses.',
        'That spread matters for paint. Newer homes bring drywall, factory trim and sealed windows. The older ones bring plaster, layered coatings and possibly lead. A paint plan for either should start with the age of the house.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month for Each Job in Bolton',
      items: [
        { title: 'Bolton winter indoor projects', text: 'Interior work, cabinets and commercial space refreshes.' },
        { title: 'Bolton spring estimate season', text: 'Estimates and exterior prep as surfaces dry.' },
        { title: 'Bolton summer exterior push', text: 'Main exterior painting season.' },
        { title: 'Bolton fall wrap-up', text: 'Finish exteriors before the frost, then move indoors.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Know Before Hiring Any Painter in Town',
      items: [
        'Ask for a written scope listing surfaces, prep and coats.',
        'Tell the painter the year your house was built.',
        'Ask how weather delays are handled on exterior work.',
        'Find out how furniture, floors and landscaping are protected.',
        'Confirm who handles cleanup and disposal.',
        'Check any condo, HOA or lease rules on colors.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Bolton Estimate Started',
      steps: [
        { title: 'Fill in the estimate form', desc: 'Share your address, the service and a few photos.' },
        { title: 'Review the scope', desc: 'Compare the written description to what you expected.' },
        { title: 'Pick your window', desc: 'Match the work to the season and your household schedule.' },
        { title: 'Walk the finished job', desc: 'Check surfaces in daylight before signing off.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Bolton in Context: Neighbors Along Route 117 and I-495',
      paragraphs: [
        'Bolton sits between larger towns. Northborough, Southborough and Westborough are the closest neighbors in the same corridor, and each has its own mix of housing and businesses. If you own property in more than one town, the neighbor pages give a different angle.',
        'A town’s character shapes its painting needs, which is why each town page here is written separately. Bolton’s mix of a historic Center, wooded back roads, commuter-era subdivisions and a compact Main Street business strip means a single approach rarely fits every property. Start from the age and exposure of your own building, then pick the service page that matches the work you have in mind. The exterior and interior pages cover seasonal timing, the cabinet page covers the refinish-or-replace decision for the 1980s and 1990s kitchens that fill much of town, and the commercial page covers keeping a small business open while the work happens.',
        'If you are not sure which service you need, describe the problem in the estimate form. A peeling porch ceiling, a yellowed kitchen, a dated office lobby and a faded storefront door each lead to a different scope, and writing down what you see is the quickest way to get a useful answer.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro offer in Bolton?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page on this site, and you can request an estimate with the online form.',
    },
    {
      q: 'How do I request a painting estimate in Bolton?',
      a: 'Use the free estimate form on the site. Include the service, a short description and photos if you have them.',
    },
    {
      q: 'Are Bolton’s older homes more complicated to paint?',
      a: 'They can be. Houses from before 1978 may have lead paint, plaster walls and many layers of coating, so prep is more involved.',
    },
    {
      q: 'Is there a town historic district I should know about in Bolton?',
      a: 'The Bolton Center Historic District covers about 73 acres around Main and Mechanic Streets. If you live there, ask the town about any review that could apply before choosing materials.',
    },
    {
      q: 'Do you serve towns near Bolton?',
      a: 'Mass Painters Pro serves Massachusetts, and the site has pages for nearby towns such as Northborough, Southborough and Westborough.',
    },
  ],
  links: [
    { label: 'Interior painting in Bolton', href: '/bolton/interior-painting', note: 'Rooms, trim and lead-safe prep by house era.' },
    { label: 'Exterior painting in Bolton', href: '/bolton/exterior-painting', note: 'Shade, freeze-thaw and the season window.' },
    { label: 'Cabinet refinishing in Bolton', href: '/bolton/cabinet-refinishing', note: 'Refinish or replace for older kitchens.' },
    { label: 'Commercial painting in Bolton', href: '/bolton/commercial-painting', note: 'Small-business spaces along Route 117.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};
