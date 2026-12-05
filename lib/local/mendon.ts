import type { CityProfile, LocalPage } from './types';

/*
 * MENDON, MA.
 *
 * Research notes: mendonma.gov refused automated connections, so `permits` is
 * intentionally empty and no bylaw is stated as fact beyond what search
 * results from the town site showed: town meeting created the Mendon Center
 * Historic District and the Taft Homestead District on May 5, 2017, and the
 * Historic District Commission (Town Hall, 20 Main Street) reviews exterior
 * changes visible from public ways. Other facts (incorporated May 15, 1667;
 * ZIP 01756; about 18.3 square miles; 2020 population about 6,228; Mill River
 * and Hartford Avenue mill of 1664; Route 16 commercial growth; Southwick's
 * Zoo; Lake Nipmuc Park; Mendon Center Historic District and North Avenue
 * Rural Historic District on the National Register; Blackstone River Valley
 * National Heritage Corridor) come from Wikipedia and the town's search
 * results. Housing-age wording follows the site's own city data and is hedged.
 */

export const mendonProfile: CityProfile = {
  slug: 'mendon',
  county: 'Worcester County',
  zips: ['01756'],
  areas: ['Mendon Center', 'Hartford Avenue corridor', 'North Avenue', 'Lake Nipmuc area', 'Route 16 commercial strip'],
  housing:
    'A small rural town of roughly 6,200 people, incorporated in 1667, where a handful of antique farmhouses and village houses sit among many colonials, ranches and capes from the 1960s through the 1980s, plus newer subdivisions on former farmland.',
  ground:
    'Rolling, wooded and open farmland on about 18 square miles with very little open water, so houses are exposed to wind on cleared ridges and shaded and damp under tree cover. Winters bring hard freeze-thaw cycles to wood siding and trim.',
  landmarks: [
    'Mendon Center Historic District (National Register of Historic Places)',
    'North Avenue Rural Historic District (National Register)',
    'Mill River and the Hartford Avenue crossing',
    'Southwick’s Zoo',
    'Lake Nipmuc Park',
    'Mendon Twin Drive-In',
    'Town Hall, 20 Main Street',
  ],
  roads: ['Route 16', 'Hartford Avenue', 'North Avenue', 'Main Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'mendon/interior-painting',
  title: 'Interior Painting in Mendon, MA | Mass Painters Pro',
  description:
    'Interior painting for Mendon, MA farmhouses, colonials and ranches: plaster and trim repair, lead-safe prep before 1978. Free online estimate.',
  h1: 'Interior Painting for Mendon Homes',
  lede:
    'Walls, ceilings and woodwork in 1700s farmhouses, 1960s capes and newer subdivision colonials, prepped for what each one is built from.',
  intro: [
    'Mendon was incorporated in 1667, so it counts among the oldest towns in Worcester County. A few antique farmhouses and village houses remain near the center and along the older roads. Most of the later housing is colonials, ranches and capes from about the 1960s through the 1980s, with newer houses on former farmland.',
    'The inside of each one asks for a different plan. An antique room may have plaster on lath, wide pine floors and trim buried in old coats. A 1970s ranch has drywall, hollow-core doors and stock casings. Below is how those differences change the work, and what a Mendon homeowner can ask before agreeing to a scope.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Antique Plaster, Wavy Ceilings and Buried Trim in Early Mendon Houses',
      paragraphs: [
        'Rooms from the settlement era and the 1800s usually carry plaster that has flexed through two or three centuries of woodstoves, furnaces and humid summers. Hairline cracks reopen each January. Proper prep cuts out loose areas, sets new patches, skims dips and finishes with a primer designed to bond to chalky, aged surfaces.',
        'Few walls in these houses are plumb. A window on one side throws raking light across the plaster and shows every roller track, which is why a flat, dead-matte coat usually suits. A shiny sheen on a rippled wall draws the eye to the very flaws you want hidden.',
        'Mantels, chair rails and casings tend to be the best features and the most abused. Layers of paint round off their edges. Scraping to firm ground and priming only the bare spots keeps carved profiles readable.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Lead-Safe Questions for a Mendon House Built Before 1978',
      intro:
        'With so many Mendon homes older than 1978, the lead question is a normal part of planning, not an exception.',
      items: [
        'Does the bid name the federal rule for disturbing paint in pre-1978 housing, and say who on the crew is trained under it?',
        'Where will plastic go: doorways, floors, registers, the stair?',
        'Will window and door trim be wet-scraped or worked with a vacuum-equipped sander?',
        'Is anyone in the house under six, expecting, or sensitive? Say so before rooms are sequenced.',
        'Is end-of-day cleanup a HEPA vacuum and damp wipe?',
        'If you plan to DIY, read the blog guide on lead in older Massachusetts homes first.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Sheen Goes Where in a Mendon House',
            columns: ['Room', 'Mendon setting', 'Finish that usually fits', 'Why'],
      rows: [
        ['Back entry', 'Barn coats, boots, wet dogs, road salt', 'Satin or semi-gloss', 'Walls get splashed and scuffed from fall to spring and need to scrub clean.'],
        ['Front parlor in a farmhouse', 'Old plaster, uneven walls', 'Flat or matte', 'Hides waves and patch edges under side light.'],
        ['Ranch living room', 'Drywall with taped seams', 'Eggshell', 'Wipes clean without exaggerating seam lines.'],
        ['Kitchen and bath', 'Steam, grease, small windows', 'Satin over a mildew-resistant primer', 'Moisture needs a coat that can be wiped and will not blister.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Walking a Mendon Job From First Visit to Last Touch-Up',
      steps: [
        { title: 'Tour every room with the estimator', desc: 'Point out stains, cracks, old patches and any lead suspicion. Photos help if the house has an addition or an ell.' },
        { title: 'Put each repair in writing', desc: 'Cracks, nail pops, water marks and failing caulk should be listed individually, not hidden under “prep included.”' },
        { title: 'Test color on your own wall', desc: 'Large samples on two walls, seen morning and evening. Trees outside change the light a lot.' },
        { title: 'Cover and contain', desc: 'Floors, built-ins and old hardware are protected or removed. In pre-1978 rooms, lead-safe containment goes up first.' },
        { title: 'Match primer to problem', desc: 'Bare plaster, stained spots and glossy old trim each need a different primer before color goes on.' },
        { title: 'Inspect by daylight', desc: 'Check corners and trim lines with a work light and again by window light before final payment.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots Inside Rural Mendon Houses',
      items: [
        { title: 'Rings under an old chimney', text: 'Brown rings on a ceiling near a flue mean moisture has traveled. Stop the water, let the plaster dry, then seal before painting.' },
        { title: 'Peeling on a damp cellar-side wall', text: 'Walls that share an earth-contact foundation wick moisture. Paint peels from a damp wall however good the product is.' },
        { title: 'Sashes that shed paint every winter', text: 'Old sashes and sills collect condensation each winter. They need scraping, sound glazing putty and a bonding primer.' },
        { title: 'Seams at an addition', text: 'Where a later addition meets an older wall, movement opens a crack. Flexible caulk and tape work better than extra paint.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Indoor Work Through a Mendon Year',
      items: [
        { title: 'February lull before the exterior rush', text: 'Exteriors are shut down and heated houses are dry, so interior schedules often loosen up.' },
        { title: 'Boots-and-mud weeks in March and April', text: 'Tracked-in dirt on rural roads is heaviest now; plan floor protection and entry painting for after it dries.' },
        { title: 'Sticky July days and water-based coatings', text: 'Open windows help, but very damp days slow water-based paint. Plan around the forecast.' },
        { title: 'The October scramble before hosting season', text: 'Entire first floors are a common fall request, so ask about scheduling early.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it normal for plaster cracks to return in a Mendon farmhouse?',
      a: 'Yes. Old plaster moves with seasonal humidity and heat. Cracks that are cut out, filled and taped hold longer than cracks that are simply painted over, but some movement is part of living in an old house.',
    },
    {
      q: 'Should I worry about lead paint in my Mendon home?',
      a: 'If the house was built before 1978, assume lead may be in the older layers on trim, windows and doors. That is a reason to ask how prep and cleanup are contained, not a reason to avoid painting.',
    },
    {
      q: 'What sheen works on the walls of a house with rough old plaster?',
      a: 'Flat or matte finishes are the usual choice because they scatter light and hide waves. Save satin and semi-gloss for trim, kitchens, baths and entries that get scrubbed.',
    },
    {
      q: 'Do we have to move out of our Mendon house during a repaint?',
      a: 'Generally no. Rooms are done in sequence. Ask for a plan that keeps a bedroom and the kitchen usable, and for furniture and floors to be covered each day.',
    },
    {
      q: 'Why do my walls look different in the evening than in the store?',
      a: 'Sample chips are seen under store lighting. A large painted sample on your own wall, viewed with the windows and bulbs you actually use, gives a more honest answer.',
    },
  ],
  links: [
    { label: 'Exterior painting in Mendon', href: '/mendon/exterior-painting', note: 'The outside half of the same older-house story.' },
    { label: 'Cabinet refinishing in Mendon', href: '/mendon/cabinet-refinishing', note: 'Kitchen updates that go well with fresh walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Plain-language background before any sanding.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'mendon/exterior-painting',
  title: 'Exterior House Painting in Mendon, MA',
  description:
    'Exterior painting in Mendon, MA: clapboard, trim and shingles prepped for freeze-thaw and shade, plus historic district notes. Free estimate.',
  h1: 'Exterior House Painting in Mendon, Massachusetts',
  lede:
    'Siding, trim and doors on farmhouses, colonials and ranches, prepared for open ridges, heavy tree shade and a hard New England winter.',
  intro: [
    'A Mendon house can sit on an open rise in full wind and sun, or back in the trees where the north wall never dries. The town covers about 18 square miles of rolling woods and former farmland with very little open water, so the exposure that matters most is local: which way the wall faces, how much shade it gets and how close the ground is.',
    'Add Massachusetts freeze-thaw and the result is predictable. Old paint fails first at the joints, the bottom edges of clapboards, window sills and the south face that bakes. This page walks through what to inspect, when the weather allows painting, and what to confirm if your house is near the center of town.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Spots Where Paint Fails First on Mendon Exteriors',
      intro: 'Look here before you look anywhere else.',
      items: [
        { title: 'Lowest clapboard course near the ground', text: 'Splash from the ground and snow piled against the siding keep the lowest course damp. Paint blisters and wood softens there first.' },
        { title: 'Where water sits on trim edges', text: 'Horizontal surfaces collect water, and end grain drinks it. Sills usually need dry-out, repair and a full primer coat.' },
        { title: 'The sunny south or west wall', text: 'UV chalks and cracks the film, and heat cycles open the joints between boards.' },
        { title: 'Shaded north walls under trees', text: 'Mildew and algae feed on shade and dampness. Washing and a mildew-resistant coating matter more here than on any other wall.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Exposure on Open Ridges and Wooded Lots in Mendon',
      paragraphs: [
        'Mendon’s long farming history left cleared fields and hillsides, and many houses sit on them with nothing to break the wind. Wind-driven rain pushes water into cracks on the exposed face, so that wall tends to need more frequent attention than the sheltered ones.',
        'Houses tucked into the woods have the opposite issue. Leaves and needles sit in gutters and on roof valleys, shade holds moisture, and green growth appears on the north side. In these locations, washing the siding before painting and trimming back branches does more for paint life than a more expensive coating.',
        'The honest way to plan is to walk all four sides and treat them separately. It is common for one wall of a Mendon house to need scraping and priming while another only needs washing and a topcoat.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Find on Mendon Houses',
      intro: 'What the surface is determines the prep and the coating.',
      columns: ['Siding', 'Typical house', 'Prep that matters', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Farmhouses, capes, older colonials', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints', 'Soft rot at lower courses and around windows'],
        ['Cedar shingles', 'Capes and some newer homes', 'Wash, then stain or paint with a product made for shingles', 'Splitting and mildew on shaded faces'],
        ['Vinyl', '1980s and later additions', 'Wash; painting is possible only in suitable colors', 'Warping from dark colors'],
        ['Fiber cement or composite trim', 'Newer builds', 'Clean, prime cut edges, topcoat', 'Unsealed cut ends'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Exterior Painting Works on the Mendon Calendar',
      intro: 'General timing for this part of Central Massachusetts, not a promised schedule.',
      items: [
        { title: 'Once the yard dries out in May', text: 'Once siding has dried out after mud season and nights stay mild, prep and priming can begin.' },
        { title: 'June through August on dry days', text: 'The main window. Avoid painting a wall in direct midday sun, and skip days when afternoon storms are forecast.' },
        { title: 'September cool-down days', text: 'Cooler days and lower humidity suit finishing work, but morning dew and cold nights shorten the useful hours.' },
        { title: 'January through March planning', text: 'Mostly for estimates, color decisions and booking; low temperatures stop most exterior coatings from curing.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Repaint Is Sequenced on a Mendon House',
      steps: [
        { title: 'Wash the whole house', desc: 'Dirt, pollen and mildew come off first so the coating bonds to siding, not to grime.' },
        { title: 'Scrape and sand to a sound edge', desc: 'Loose paint is removed back to a firm edge. Pre-1978 houses call for lead-safe handling of debris.' },
        { title: 'Repair what is rotted', desc: 'Soft boards, sills and trim pieces are repaired or replaced before any paint goes on them.' },
        { title: 'Prime bare areas, caulk joints', desc: 'Bare wood gets primer; open joints get exterior-grade flexible caulk.' },
        { title: 'Two finish coats', desc: 'A topcoat applied in suitable temperatures, with trim and doors finished separately for a clean line.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Near Mendon Center: Check Review Before Choosing a Color',
      paragraphs: [
        'Mendon Center is on the National Register of Historic Places, and town meeting also created a local Mendon Center Historic District and a Taft Homestead District in May 2017. Search results from the town site describe a Historic District Commission, based at Town Hall on Main Street, that reviews exterior changes visible from public ways. National Register listing alone does not regulate private work; the local district can.',
        'We could not open the commission’s own pages while preparing this page, so we are not stating its exact rules. Before ordering paint, ask the town whether your address falls in a local district and whether a color change or siding repair needs approval. A short email now is cheaper than repainting.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Mendon Exterior Painting Quote',
      items: [
        'Which sides of the house need scraping and priming, and which only need washing?',
        'How will rotted wood be handled, and is carpentry listed separately?',
        'Is my house older than 1978, and how will paint debris be contained?',
        'What temperature and weather conditions will the crew wait for?',
        'Is my address in a local historic district that reviews exterior changes?',
        'How many coats are included on siding, trim and doors?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Mendon house need exterior repainting?',
      a: 'It varies with exposure, prep quality and the wall in question. Sun- and wind-exposed faces tend to wear first, so inspect each side every year or two instead of using one calendar number for the whole house.',
    },
    {
      q: 'Can I paint right after mud season ends?',
      a: 'Wait until the siding is dry and nights are not cold. Damp wood under fresh paint is a common cause of early blistering.',
    },
    {
      q: 'Does my house need approval to change its color in Mendon?',
      a: 'It depends on whether the property is in a local historic district. The town has a Historic District Commission that reviews exterior changes visible from public ways, so confirm your address with the town before choosing a color.',
    },
    {
      q: 'Why is the north side of my house turning green?',
      a: 'Shade keeps the wall damp, which feeds algae and mildew. Washing, trimming back vegetation and using a mildew-resistant finish deal with the cause, not just the stain.',
    },
    {
      q: 'Can the old vinyl on my Mendon addition be painted?',
      a: 'Sometimes, if the vinyl is sound and the new color is not much darker than the old one. Dark colors can make vinyl warp, so get the product and color checked before committing.',
    },
  ],
  links: [
    { label: 'Interior painting in Mendon', href: '/mendon/interior-painting', note: 'Rooms, trim and plaster inside the same older houses.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How coatings handle freeze-thaw and humidity.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'A neighboring Worcester County town with its own mix of older homes.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your siding and which walls are failing.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'mendon/cabinet-refinishing',
  title: 'Cabinet Refinishing in Mendon, MA | Free Estimate',
  description:
    'Kitchen cabinet refinishing in Mendon, MA: prep, degreasing, finishes and when to refinish instead of replace. Free online estimate.',
  h1: 'Kitchen Cabinet Refinishing in Mendon',
  lede:
    'Painted and refinished cabinet doors, frames and drawer fronts for the farmhouse, cape and colonial kitchens common in Mendon.',
  intro: [
    'Many Mendon kitchens date from the decades when the town filled in with ranches, capes and colonials, and the cabinets from that period are often solid wood boxes with doors that have simply worn out their finish. Replacing them means demolition, new countertops and plumbing changes. Refinishing keeps the boxes and changes how they look and feel.',
    'Whether that is the right call depends on the cabinets themselves. This page describes what refinishing involves, how kitchens of different eras behave, and what to ask so you are comparing like with like.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Mendon Kitchen Decision Table',
      intro: 'A general guide, not a quote.',
      columns: ['Situation', 'Refinishing fits when', 'Replacing fits when'],
      rows: [
        ['Solid wood boxes, dated finish', 'Frames are square and doors close properly', 'Boxes are swollen or sagging'],
        ['Layout works as it is', 'You like where the sink and range sit', 'You want walls moved or islands added'],
        ['Hardware and hinges', 'Updating knobs, pulls and hinges is enough', 'Doors are warped or veneer is peeling in sheets'],
        ['Budget and disruption', 'You want the kitchen usable most of the time', 'You are already renovating the whole room'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Mendon Kitchens From Different Decades Tend to Have',
      paragraphs: [
        'A kitchen in an older Mendon farmhouse may have been remodeled several times, sometimes with 1950s metal cabinets, sometimes with 1970s oak boxes, sometimes with a mix. Each has its own prep needs: metal needs rust treatment and a bonding primer, oak has open grain that shows through paint unless filled.',
        'Ranches and capes from the 1960s and 1970s usually have plain flat or raised-panel doors on maple or oak frames. Those take paint well after thorough degreasing, since decades of cooking leaves a film that stops coatings from sticking.',
        'Newer homes sometimes have thermofoil or laminate doors, which are a different matter. Peeling thermofoil often cannot be painted successfully and the doors are better replaced while the frames are refinished.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinet Refinishing Runs, Door by Door',
      steps: [
        { title: 'Label and remove', desc: 'Doors, drawer fronts and hardware come off and are numbered so each returns to its own opening.' },
        { title: 'Degrease and clean', desc: 'Kitchen grease is cut with a degreaser; skipping this is the leading reason paint peels.' },
        { title: 'Repair and fill', desc: 'Dings, old hardware holes and open grain are filled and sanded flat.' },
        { title: 'Prime with a bonding coat', desc: 'A primer made for glossy or previously finished surfaces gives the paint something to hold.' },
        { title: 'Apply finish coats', desc: 'Thin, even coats with drying time between them, on doors laid flat and on frames in place.' },
        { title: 'Rehang and adjust', desc: 'Doors go back on, hinges are adjusted and hardware is fitted.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Options a Mendon Homeowner Can Choose Between',
      items: [
        { title: 'Painted, satin sheen', text: 'The usual choice: wipeable, forgiving of fingerprints and available in almost any color.' },
        { title: 'Painted, semi-gloss', text: 'Shinier and easier to scrub, but it shows brush marks and surface flaws more.' },
        { title: 'Stained and clear-coated', text: 'Keeps wood grain visible. Works best on sound, uniform wood without heavy old paint.' },
        { title: 'Different colors above and below', text: 'Different colors on uppers and lowers or on an island, a common way to modernize a plain kitchen.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check Before You Sign a Cabinet Contract',
      items: [
        'Will doors and drawer fronts be removed and finished off the wall, or sprayed hanging in place?',
        'How is grease removed and what primer is used?',
        'How many coats of finish are included, and how long between coats?',
        'Does the price cover new hinges and hardware or only the finish?',
        'How long is the kitchen out of use, and where will dishes and food go?',
        'What care instructions apply for the first few weeks while the finish hardens?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Refinish Around Mendon Weather',
      items: [
        { title: 'Ventilation when Mendon storm windows stay closed', text: 'Closed windows limit ventilation, so ask how fumes are managed and which products are low odor.' },
        { title: 'Damp-air weeks in summer', text: 'Water-based finishes dry slower on damp days; a dehumidifier can help.' },
        { title: 'Before the November family dinners', text: 'If you host in November, book far enough ahead that the finish has hardened before the family arrives.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Grease and Woodsmoke Film Decide the Outcome in Mendon Kitchens',
      paragraphs: [
        'Many kitchens in this part of Worcester County double as the warmest room in the house, with a woodstove nearby or a range that runs most of a winter day. Over years that leaves an invisible film of cooking oil and smoke on door edges and around pulls. Paint will not hold to it, so most of the labor in a refinish is cleaning, not coating.',
        'Around the sink and dishwasher, look at the bottom rails and the face frame. Swollen, dark or soft wood there means water has been getting in, and the repair should be done before any finish is applied. Painting over a damp frame traps the problem.',
        'Ask also about the inside of the boxes. Many owners want the visible faces done and the insides left alone, which is a reasonable scope as long as it is written down.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in an old Mendon farmhouse kitchen be refinished?',
      a: 'Often yes, if the boxes are sound. Older wood cabinets usually refinish well; metal needs rust treatment, and heavily damaged or sagging units may not be worth saving.',
    },
    {
      q: 'How well does a refinished cabinet door stand up to daily use?',
      a: 'Any painted surface can chip at edges that take daily use. Good prep and a hard-wearing cabinet coating reduce the risk, and touch-ups are straightforward.',
    },
    {
      q: 'How long does the kitchen stay out of service?',
      a: 'It depends on kitchen size and the drying time of the products. Ask for the plan in days and for the order in which areas will be reachable.',
    },
    {
      q: 'Is going from dark stained oak to a light paint realistic?',
      a: 'Yes, but dark stained oak needs thorough priming and grain fill to avoid bleed-through and a rough look.',
    },
    {
      q: 'Do I need to replace the hinges and pulls?',
      a: 'Not necessarily. Worn or dated hardware is the cheapest part of a visible update, and fresh hinges help doors close squarely.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer comparison of the two routes.' },
    { label: 'Interior painting in Mendon', href: '/mendon/interior-painting', note: 'Match walls and trim to new cabinets.' },
    { label: 'Cabinet refinishing in Worcester', href: '/worcester/cabinet-refinishing', note: 'Larger city, many older kitchens and layouts.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us about your cabinet material and condition.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'mendon/commercial-painting',
  title: 'Commercial Painting in Mendon, MA | Mass Painters Pro',
  description:
    'Commercial painting for Mendon, MA businesses: Route 16 storefronts, offices and farm buildings, scheduled around hours. Free estimate.',
  h1: 'Commercial Painting for Mendon Businesses',
  lede:
    'Storefronts on Route 16, small offices, historic-center buildings and rural business properties painted around customers and opening hours.',
  intro: [
    'Mendon is not a big commercial town, which shapes the work. Wikipedia notes significant commercial development along Route 16 in recent years, and the town also has visitor-driven businesses such as Southwick’s Zoo and the Mendon Twin Drive-In. Between those are small offices, farm stands, shops and service buildings in older structures and newer strip buildings.',
    'Painting a business is different from painting a home. Customers still need to find the door, tenants have leases, and the job has to fit around hours of operation. This page covers what to plan and what to ask for.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Sequencing Paint Work Around a Working Mendon Business',
      intro: 'A typical plan for an occupied space.',
      steps: [
        { title: 'Walk the site with the person who opens the doors', desc: 'Hours, deliveries, alarm codes and busy periods all decide the schedule.' },
        { title: 'Choose the work window', desc: 'Early mornings, evenings, closed days or sectioned areas so the business keeps running.' },
        { title: 'Protect fixtures and stock', desc: 'Shelving, counters, displays and inventory are covered or moved before surfaces are touched.' },
        { title: 'Work zone by zone', desc: 'Finishing one section at a time lets customers use the rest.' },
        { title: 'Reopen clean', desc: 'Tape, plastic and dust come out before opening, and wet-paint signs are placed where needed.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Route 16 Storefronts and Strip Buildings',
      paragraphs: [
        'Newer commercial buildings along Route 16 tend to be flat-faced with metal, stucco-type or composite trim. Those surfaces need cleaning and the right primer for the substrate more than they need scraping. Road dirt and salt spray in winter coat the lowest section, so washing first is part of any exterior repaint.',
        'Signage, light fixtures and awnings are in the way on a storefront. Plan around them, and have the owner or landlord confirm anything that must come down first. Tenant leases often specify who is responsible for exterior color, so check that before choosing a paint.',
        'Parking lot lines, bollards and curbs are often part of the same visit. Ask whether those are included, since they are separate coatings with their own traffic and cure-time needs.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Property Types in Mendon That Call for Different Approaches',
      items: [
        { title: 'Small practices and service offices', text: 'Quiet, clean work after hours, low-odor coatings and care around electronics and records.' },
        { title: 'Retail and food service', text: 'Washable finishes behind counters and in prep zones, and fast turnaround to keep sales going.' },
        { title: 'Farm stands, barns and agricultural buildings', text: 'Rough-sawn wood and metal take specific primers, and weather decides the window.' },
        { title: 'Visitor attractions', text: 'Seasonal operations mean off-season scheduling is usually the best fit.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Buildings in and Near Mendon Center',
      paragraphs: [
        'Mendon Center is on the National Register of Historic Places, and the town created a local Mendon Center Historic District in 2017. Search results for the town site also show a Historic District Commission hearing in February 2024 about a facade replacement at 15 Main Street, a commercial address in that district.',
        'That shows commercial owners in the center should treat exterior changes as something to confirm first. We could not open the commission’s own pages, so we do not state its rules. Ask the town whether your building is in a local district before changing a storefront color, trim or siding.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Mendon Business Owner Should Confirm Before Painting Starts',
      items: [
        'Does the lease or landlord specify exterior colors or require approval?',
        'Is the building in a local historic district?',
        'When can the crew access the space, and when must it be clear?',
        'Which finishes are low odor, quick to dry and washable?',
        'How will dust and fumes be kept away from customers or food areas?',
        'Is surface repair priced separately from painting?',
        'Who handles signage, light fixtures and alarms during the job?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior Commercial Finishes and Where They Belong',
      columns: ['Area', 'Finish type', 'Why it fits'],
      rows: [
        ['Customer-facing walls', 'Eggshell or matte', 'Looks clean and hides minor wall flaws'],
        ['Kitchens, restrooms, prep rooms', 'Semi-gloss or specialty washable coating', 'Stands up to cleaning chemicals and moisture'],
        ['Doors, frames and rails', 'Semi-gloss enamel', 'Handles repeated contact and scuffs'],
        ['Warehouse and back-of-house', 'Durable low-sheen or epoxy-type floor coatings', 'Takes traffic and wear'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Hidden Costs on a Commercial Repaint That Mendon Owners Should Ask About',
      items: [
        { title: 'Surface repair before color', text: 'Cracked stucco, rusted metal and peeling old coatings are priced separately from the topcoat, and skipping them shortens the life of everything on top.' },
        { title: 'Lift or scaffold time', text: 'Taller storefronts and gable ends need equipment, and its rental time often appears as its own line.' },
        { title: 'After-hours labor', text: 'Evening and weekend windows can change how work is scheduled and billed.' },
        { title: 'Touch-up and return visits', text: 'Ask whether a post-job walkthrough and later touch-ups are part of the agreement.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Mendon storefront be painted without closing?',
      a: 'Often, by working in sections or outside opening hours. The plan depends on the layout, how busy the space is and how the paint dries.',
    },
    {
      q: 'Who decides my building’s exterior color, me or my landlord?',
      a: 'Leases differ. Read yours and ask the landlord, and also check whether the building is in a local historic district that reviews exterior appearance.',
    },
    {
      q: 'Is exterior painting practical in a Mendon winter?',
      a: 'Cold stops most exterior coatings from curing properly, so exterior work is normally planned for warmer months. Interior work can go on year-round.',
    },
    {
      q: 'What prep does a metal or composite commercial exterior need?',
      a: 'Cleaning to remove road grime, treating rust and using a primer made for the substrate are the key steps. Painting over dirt or rust shortens the life of the coat.',
    },
    {
      q: 'Can painting a rural business building be done in off-season?',
      a: 'Seasonal and agricultural businesses often prefer their quiet months for interior work. Ask about the schedule that suits your own busy periods.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling background.' },
    { label: 'Exterior painting in Mendon', href: '/mendon/exterior-painting', note: 'Siding and trim prep on any outdoor surface.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'A larger business district to the north.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share your hours and building type.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const mendonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const mendonHub: LocalPage = {
  key: 'mendon',
  title: 'Painting Contractor in Mendon, MA | Mass Painters Pro',
  description:
    'Painting in Mendon, MA: interior, exterior, cabinet refinishing and commercial work for antique farmhouses, 1960s capes and Route 16 businesses.',
  h1: 'Painting Services in Mendon, Massachusetts',
  lede:
    'A town incorporated in 1667, with farmhouses, capes and colonials, a historic center and a growing Route 16 strip.',
  intro: [
    'Mendon was incorporated on May 15, 1667, and settlers had arrived several years earlier. Today it is a town of roughly 6,200 people on about 18 square miles in Worcester County, part of the Blackstone River Valley National Heritage Corridor. Houses range from antique farmhouses to ranches and capes to newer homes on old fields.',
    'That mix means painting needs vary a lot from one address to the next. This page gives an overview of how the work breaks down in Mendon and points to the page for each service. Mass Painters Pro serves Massachusetts and takes estimate requests through the online form.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Kinds of Painting Work Mendon Owners Ask About',
      items: [
        { title: 'Inside the older Mendon house', text: 'Plaster repair, trim, ceilings and lead-safe handling for pre-1978 rooms. See the Mendon interior page for details.' },
        { title: 'Siding, sills and doors', text: 'Clapboard, shingles and trim exposed to open ridges, shade and freeze-thaw.' },
        { title: 'Refinishing solid kitchen cabinets', text: 'Keeping solid wood kitchen boxes and updating their finish.' },
        { title: 'Shops, offices and farm buildings', text: 'Route 16 storefronts, offices and rural business buildings, scheduled around operations.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Short Read on Mendon’s Houses and Landscape',
      paragraphs: [
        'A water-powered mill was built on Mill River where it crosses today’s Hartford Avenue in 1664, so settlement here is old. The town’s later farming history left open fields and wooded edges, which is why one house can be wind-exposed and another sits in damp shade.',
        'Mendon Center and the North Avenue area are on the National Register of Historic Places as historic districts. The town also has a local Mendon Center Historic District created in 2017, so owners near the center should check before changing exterior appearance.',
        'Outside the center, newer growth has concentrated along Route 16, with subdivision homes built across the later twentieth century.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through a Mendon Year at a Glance',
      items: [
        { title: 'Cold-month projects around Mendon', text: 'Interior work, color planning and estimates.' },
        { title: 'After the mud dries', text: 'Wait out the mud, then begin exterior inspection and prep.' },
        { title: 'Weeks when ladders go up', text: 'The main exterior window in dry weather.' },
        { title: 'Leaf-fall deadline', text: 'Finishing exteriors early and booking interiors before the holidays.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Starting Checklist for Mendon Property Owners',
      items: [
        'Find out the year your house was built; before 1978 means lead-safe practices apply.',
        'Walk each side of the exterior and note which faces peel, chalk or stay damp.',
        'Check whether your address is in a local historic district.',
        'Photograph problem areas before requesting an estimate.',
        'Decide which rooms or surfaces matter most if budget is limited.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Requesting Painting Help in Mendon, Step by Step',
      steps: [
        { title: 'Describe the job', desc: 'Use the online form to say whether it is interior, exterior, cabinets or a business property.' },
        { title: 'Share photos and age', desc: 'House age and photos help the estimate reflect real prep.' },
        { title: 'Review the written scope', desc: 'Compare which repairs, coats and surfaces are included.' },
        { title: 'Agree on timing', desc: 'Pick a season and a work window that suits the weather and your household or business.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Mendon Painting Page Fits Your Situation',
      columns: ['If you have', 'Start with', 'Because'],
      rows: [
        ['Cracked plaster or old trim', 'Interior painting', 'Prep and lead-safe handling lead the job'],
        ['Peeling siding or sills', 'Exterior painting', 'Moisture and exposure decide the repair'],
        ['Dated but solid kitchen cabinets', 'Cabinet refinishing', 'Avoids full replacement'],
        ['A shop, office or farm building', 'Commercial painting', 'Scheduling around operations is the key issue'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Who Mendon Painting Pages Are Written For',
      paragraphs: [
        'Mendon is small enough that most owners know their house’s history: who built the ell, which room flooded, which wall always blisters. That is useful information for an estimator, and it is worth writing down before a visit. The more specific the description, the more accurate the scope.',
        'Business owners along Route 16 and in the center have a separate set of questions about hours, tenants and historic review, and the commercial page covers those. Homeowners with kitchens that still work but look tired should read the cabinet page before ordering replacements.',
        'Nearby towns such as Grafton and Worcester have their own pages, written from their own housing stock and weather exposure. Mendon’s differs mainly in how rural it is: more wind on cleared ground, more shade under woods.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does Mass Painters Pro paint in Mendon, Massachusetts?',
      a: 'Mass Painters Pro serves Massachusetts. Submit the online form with your address and the work you need to ask about an estimate.',
    },
    {
      q: 'What kinds of homes does painting in Mendon usually involve?',
      a: 'A mix of antique farmhouses, mid-century capes and ranches, later colonials and newer subdivision houses, each with different prep needs.',
    },
    {
      q: 'Is the Mendon Center Historic District subject to paint rules?',
      a: 'The town created a local Mendon Center Historic District in 2017 with a commission that reviews exterior changes visible from public ways. Confirm with the town whether your address and work are covered.',
    },
    {
      q: 'Which service should I book first if I need several?',
      a: 'Exterior work depends on weather, so many owners plan it first in the warm months and schedule interior or cabinet work in colder ones.',
    },
    {
      q: 'Is the estimate free?',
      a: 'People request a free estimate through the online form on the site.',
    },
  ],
  links: [
    { label: 'Interior painting in Mendon', href: '/mendon/interior-painting', note: 'Rooms, plaster and trim.' },
    { label: 'Exterior painting in Mendon', href: '/mendon/exterior-painting', note: 'Siding and weather exposure.' },
    { label: 'Commercial painting in Mendon', href: '/mendon/commercial-painting', note: 'Storefronts and offices.' },
    { label: 'Painting in Grafton', href: '/grafton', note: 'A nearby town in Worcester County.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form.' },
  ],
};
