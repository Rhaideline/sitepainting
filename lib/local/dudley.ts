import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * DUDLEY, MA.
 *
 * dudleyma.gov and mass.gov refused automated fetches (HTTP 403), so the
 * research sheet only keeps what search results and the EPA page confirmed:
 *  - Median year built 1967, about 24% of homes before 1940 (Census ACS data as
 *    quoted by point2homes.com; Homes.com lists 1973, so the text says "late 1960s").
 *  - Dudley Hill Historic District along Center Street, Nichols College founded
 *    as Nichols Academy in 1816, Black Tavern and Stevens Linen Works on the
 *    National Register list (town pages and Wikipedia via search).
 *  - Town lies between the French and Quinebaug Rivers, just north of Connecticut.
 *  - EPA RRP page opened: epa.gov/lead/renovation-repair-and-painting-program.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'The RRP Rule requires anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, and their employees to be trained.',
    'The certification requirement covers all firms, including sole proprietorships.',
    'EPA says approximately three-quarters of U.S. homes built before 1978 still contain some lead-based paint.',
    'The rule generally does not apply to homeowners working on their own home, but it does apply if you rent out part of the home, run a childcare center there or flip it for profit.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so confirm the state’s current requirements as well.',
  ],
};

export const dudleyProfile: CityProfile = {
  slug: 'dudley',
  county: 'Worcester County',
  zips: ['01571'],
  areas: ['Dudley Center', 'Dudley Hill'],
  housing:
    'Census-based figures put the median Dudley home at about 1967, with roughly a quarter of homes built before 1940. That gives the town two layers: a thick band of 1950s to 1970s capes, ranches and raised ranches, and an older group of farmhouses, colonials and mill-era houses around Dudley Hill and the old industrial sites.',
  ground:
    'Dudley sits between the French River and the Quinebaug River, just north of the Connecticut line, in the hilly, wooded uplands of south-central Worcester County. Valley houses see damp air and long-lasting shade; hilltop houses take wind, sun and weather head-on.',
  landmarks: [
    'Dudley Hill Historic District (Center Street)',
    'Nichols College (founded as Nichols Academy in 1816)',
    'Black Tavern',
    'Stevens Linen Works',
    'French River',
    'Quinebaug River',
  ],
  roads: ['Route 12', 'Route 197', 'Interstate 395'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'dudley/interior-painting',
  title: 'Interior Painting in Dudley, MA: Capes to Farmhouses',
  description:
    'Interior painting for Dudley, MA homes: 1960s capes and ranches, older farmhouses, plaster repair and lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting for Dudley, Massachusetts Homes',
  lede:
    'Walls, ceilings, trim and doors painted with the age of your Dudley house in mind, from a late-1960s raised ranch to a farmhouse near Dudley Hill.',
  intro: [
    'Census-based figures put the median Dudley house at roughly 1967, and about a quarter of the homes date from before 1940. That split decides how an interior paint job should go. A ranch from the sixties usually has flat drywall, hollow doors and builder-grade trim. A farmhouse near Dudley Hill may have plaster walls, wide baseboards, many coats of old oil paint and a few rooms that were never squared up.',
    'This page is about the inside of the house only: what to expect in each type of Dudley home, where the prep time really goes, and what to ask before you let anyone open a can. The form on the site is how you ask for an estimate; the rest of this page helps you describe the job so the estimate is accurate.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Dudley Houses, Three Different Interiors',
      intro: 'The same paint on the same walls can be a quick job in one house and a slow one in another.',
      columns: ['House type', 'What the walls are like', 'Where the time goes'],
      rows: [
        [
          'Capes and ranches from the 1950s to 1970s',
          'Drywall or a drywall-over-plaster mix, often with textured ceilings and hollow-core doors.',
          'Patching nail pops and old wallpaper residue, then a clean, even finish across big open walls.',
        ],
        [
          'Raised ranches and split-levels',
          'Two separate living levels, a lower-level family room and a long stairwell.',
          'Ladder and scaffold work in the stairwell, plus damp-prone lower walls near the foundation.',
        ],
        [
          'Farmhouses and older colonials',
          'Plaster over lath, deep casings, uneven corners and many layers of earlier paint.',
          'Crack repair, sanding or scraping failed layers, priming, and lead-safe handling where the paint is old.',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When a Pre-1978 Dudley Interior Is Disturbed',
      intro:
        'With so many Dudley homes built before 1978, this is not a rare case. It applies to the people you hire, not just to you.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How Prep Runs Inside a Dudley House',
      intro: 'The paint goes on last. Most of the quality is decided earlier.',
      steps: [
        { title: 'Walk the rooms and list the surprises', desc: 'Stains, cracks, loose tape seams, peeling trim and any wallpaper are noted room by room so the scope is written down before work begins.' },
        { title: 'Protect floors, furniture and fixtures', desc: 'Floors are covered, furniture is grouped and covered, and switch plates, vents and hardware come off. In older homes with possible lead paint, containment goes up before sanding or scraping.' },
        { title: 'Repair what the light will show', desc: 'Holes, cracks and dings are filled and sanded flush. Raking light from a window is what exposes a lazy patch, so repairs are checked at that angle.' },
        { title: 'Prime stains and bare spots', desc: 'Water marks, smoke, knots and patched areas get a stain-blocking or bonding primer so they do not telegraph through the finish coat.' },
        { title: 'Cut in, roll and recoat', desc: 'Ceilings first, then walls, then trim. Two finish coats is the norm where the color changes much or the old surface is chalky.' },
        { title: 'Walk it again with you', desc: 'Touch-ups are marked in daylight and in the evening with lamps on, because the two show different flaws.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trim, Doors and Stair Parts in Older Dudley Homes',
      intro: 'These are the surfaces people notice up close, and the ones that get rushed.',
      items: [
        { title: 'Wide baseboards and crown', text: 'Old profiles collect decades of paint in the corners. Soft, rounded details usually mean too many layers; a good job strips back or fills so the shape reads crisp again.' },
        { title: 'Six-panel and cottage doors', text: 'Panels need brushing in the right order so paint does not pool in the corners. Doors that stick often swell from humidity, so the edges are sealed as well.' },
        { title: 'Window casings and sills', text: 'Sills take condensation and sun. Soft or checking wood is repaired and primed before gloss goes on.' },
        { title: 'Dudley stair rails, spindles and newel posts', text: 'Many small surfaces in a high-touch spot. A hard, cleanable enamel and patient sanding between coats matter more here than anywhere else.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Finishes and Colors for Rooms Dudley Families Actually Use',
      paragraphs: [
        'A sheen decision affects how often you will repaint. Flat and matte hide wall flaws but scuff in hallways and kids’ rooms; eggshell and satin wipe clean; semi-gloss belongs on trim, doors and kitchen or bath walls that get steamy. The paint finishes guide on the site explains the differences in plain terms.',
        'Many Dudley houses have smaller rooms with modest windows, and the lower levels of raised ranches get little daylight. Lighter, warmer whites and soft neutrals make those rooms read bigger, but test a sample on two walls and look at it morning and night before committing. Color on a three-inch chip lies.',
        'If a room has dark paint now, say so in your request. Covering a deep red or navy takes primer and often an extra coat, and that changes the scope.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Tell Dudley Painters Before an Interior Estimate',
      items: [
        'Roughly when the house was built, since that decides the lead-safe handling.',
        'Which rooms, and whether ceilings, closets, trim and doors are included.',
        'Any water stains, and whether the source was fixed; paint over an active leak fails.',
        'Wallpaper or textured ceilings that need removing or skimming.',
        'The stairwell or any two-story open space where ladders or scaffolds are needed.',
        'Whether the house will be lived in during the work, with pets or young children.',
        'Photos of the worst wall in each room, taken in daylight.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Worcester County Year',
      items: [
        { title: 'January with the furnace running', text: 'Closed windows mean slower drying and stronger fumes. Low-odor paints and a steady indoor temperature help; plan fan-and-vent time for each day.' },
        { title: 'Damp basement season', text: 'Damp basements and wet air slow cure times on lower levels. Wait for a dry stretch before painting foundation-adjacent walls.' },
        { title: 'Open-window weeks indoors', text: 'Open windows speed drying, but humid days still leave a tacky film on trim. Check the forecast before enamel coats.' },
        { title: 'October and November room refreshes', text: 'A popular time for finishing rooms before guests arrive, so lead times for estimates tend to stretch. Ask early.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a house from the 1960s in Dudley still need lead-safe precautions?',
      a: 'Lead paint was restricted in homes in 1978, so a 1960s house is within the range where it can be present. If paint will be scraped, sanded or cut out, a paid contractor is covered by the EPA lead-safe rule and should be certified and use containment and clean-up. Ask to see that certification before work starts.',
    },
    {
      q: 'How do I paint over the dark paneling in my Dudley ranch?',
      a: 'Wood paneling from that era is usually glossy and needs a thorough clean, a light scuff and a bonding primer. The grooves between panels will still show unless they are filled, so decide whether you want that look or a smooth wall before you start.',
    },
    {
      q: 'My plaster walls have hairline cracks. Will painting hide them?',
      a: 'Not for long. Fine cracks usually return if they are only painted over. A flexible patching compound or fabric tape, then primer, lasts longer. Wide or growing cracks can point to movement, which is a framing question rather than a paint question.',
    },
    {
      q: 'Why does the paint peel in my Dudley basement or lower level?',
      a: 'Usually moisture moving through a masonry wall. Paint will not hold against that. Address gutters, grading and humidity first, then use a masonry-rated primer and finish. Skipping that step is the most common reason lower-level paint fails.',
    },
    {
      q: 'How many coats should a bedroom need?',
      a: 'One coat of primer on bare or patched areas and two coats of finish is a safe expectation for a color change. A similar shade over a sound, clean wall may need less, and a big jump from dark to light may need more. A good estimate states the number of coats up front.',
    },
  ],
  links: [
    { label: 'Exterior painting in Dudley', href: '/dudley/exterior-painting', note: 'When the inside is done and the siding is next.' },
    { label: 'Cabinet refinishing in Dudley', href: '/dudley/cabinet-refinishing', note: 'Match kitchen cabinets to the freshly painted walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More on what pre-1978 paint means for a renovation.' },
    { label: 'Interior painting in Worcester', href: '/worcester/interior-painting', note: 'The nearby city, with denser and older housing.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The form is the way to start.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */
const exterior: LocalPage = {
  key: 'dudley/exterior-painting',
  title: 'Exterior Painting in Dudley, MA: Siding & Trim',
  description:
    'Exterior house painting in Dudley, MA: river-valley damp, hilltop wind, freeze-thaw, clapboard and vinyl-era siding. Get a free estimate online.',
  h1: 'Exterior House Painting in Dudley, Massachusetts',
  lede:
    'Scraping, priming and repainting for Dudley houses that sit in river-valley shade or on exposed hills, with the work timed to Central Massachusetts weather.',
  intro: [
    'Dudley lies between the French River and the Quinebaug River, just north of Connecticut, in hilly country with plenty of trees. Two houses a mile apart can age very differently. One in a shaded, damp hollow grows green film on the north wall and holds moisture in its trim. One on an open rise takes wind-driven rain and strong afternoon sun, and its south wall chalks and cracks first.',
    'Add the winter cycle of freezing and thawing and you have a place where exterior paint is judged less by the color than by the prep underneath. This page covers what that prep involves, how to read the condition of your siding, and when in the year the work can actually be done properly.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Valley Damp Versus Hilltop Wind: Read Your Lot First',
      paragraphs: [
        'Look at where your house sits before choosing a schedule or product. In low ground near the rivers, air stays damp, shade lingers into late morning and dew sits on north-facing boards. Mildew and algae are the usual first problem, and wood trim stays wet long enough to soften. The work there starts with a proper wash and a mildew-resistant coating, and often with trimming back the shrubs that touch the wall.',
        'On a hill, the story reverses. Wind pushes rain sideways into joints, and sun bakes the south and west walls. Oil-based coatings on old siding crack there; flexible acrylics hold better. Caulk joints open faster on exposed walls, so they need checking every couple of years rather than only at repaint time.',
        'Most Dudley houses fall somewhere between, with one or two bad faces and the rest fine. A good estimate says which faces get the full prep and which only need cleaning and a topcoat.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Dudley Houses and How Each Takes Paint',
      intro: 'The age mix, with a median around the late 1960s and many older houses, means several materials show up.',
      columns: ['Siding', 'Typical house', 'Painting notes'],
      rows: [
        ['Wood clapboard', 'Pre-1940 farmhouses and colonials', 'Needs scraping of failed paint, spot priming of bare wood and replacement of soft boards. Best when the old coating is sound underneath.'],
        ['Wood shingle', 'Capes and older cottages', 'Takes stain or paint, but the texture drinks product. Wash well and expect to use more material.'],
        ['Hardboard or composite panels', '1960s to 1980s houses', 'Edges swell if water reaches them. Seal cut edges and check the lower courses before painting.'],
        ['Aluminum siding', 'Some mid-century homes', 'Can be painted after cleaning off chalk, using a bonding primer and a flexible paint made for metal.'],
        ['Vinyl', 'Replacement siding on many houses', 'Painting is possible only with certain colors and coatings, since heat can warp dark colors on vinyl. Ask before assuming.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Typical Order of Work on a Dudley Exterior',
      steps: [
        { title: 'Inspect and mark problem boards', desc: 'Wood is probed for softness, caulk and flashing are checked and anything needing carpentry is flagged before cleaning begins.' },
        { title: 'Wash the whole house', desc: 'Dirt, mildew and chalk are removed with a low-pressure wash. High pressure drives water behind siding and can strip sound paint, so it is used with care.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint comes off back to a firm edge, rot is cut out and replaced, and nail holes and gaps are filled.' },
        { title: 'Prime bare wood and stains', desc: 'Bare areas and knots get a primer suited to the substrate. Skipping this step is why many repaints fail in two or three years.' },
        { title: 'Caulk the joints that move', desc: 'Flexible exterior caulk goes at trim joints, corners and window and door edges, not on joints that must drain.' },
        { title: 'Apply two finish coats', desc: 'Body first, then trim and doors, with attention to the weather window so coats dry before dew or rain arrives.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Exterior Painting Works in Central Massachusetts',
      intro: 'Most exterior coatings have minimum temperature and dryness limits printed on the can, and Dudley winters are well below them.',
      items: [
        { title: 'May and early June', text: 'Wood has dried out from the thaw, but nights can still be cold. Wait for stretches where overnight lows stay above the product’s minimum.' },
        { title: 'Midsummer exterior stretch', text: 'The most dependable stretch. Avoid painting a wall in full midday sun, which can flash-dry the coat and cause lap marks.' },
        { title: 'Low-humidity September afternoons in Dudley', text: 'Cooler days and lower humidity suit paint well, but morning dew and shorter days narrow each working window.' },
        { title: 'Deep cold, January to March', text: 'A time for inspecting, planning and booking the next season rather than exterior coating, unless the work is interior.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on Houses Here',
      items: [
        { title: 'Shaded north faces near the river lowlands', text: 'Algae and mildew settle in, then the paint beneath loosens. Cleaning and a mildew-resistant coat are the fix, not another plain coat.' },
        { title: 'Window sills and door bottoms', text: 'Water pools there and wood cycles between wet and frozen. Peeling at these spots often signals soft wood.' },
        { title: 'Streaks below overflowing gutters', text: 'Overflow runs down boards and ice dams push water under the edge. Paint peels in streaks where gutters have been leaking.' },
        { title: 'Garage doors and porch floors', text: 'Foot traffic, plow spray and road salt wear these first. Use a floor or door-grade enamel built for the exposure.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Around Your House Before Requesting an Estimate',
      items: [
        'Press a screwdriver tip into sills and lower trim; soft wood needs replacing, not painting.',
        'Note which wall faces look worst, and whether they face a tree line or open yard.',
        'Look for loose caulk at corners, windows and where trim meets masonry.',
        'Check the foundation line for peeling that could signal water from the ground.',
        'Photograph the siding type and any damaged areas.',
        'Tell the estimator the house age, since lead-safe handling applies to pre-1978 homes.',
        'Decide if shutters, garage door, porch and deck are in or out of scope.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Houses Near Dudley Hill and the Older Village Centers',
      paragraphs: [
        'Dudley Center, on Dudley Hill, is the site of the town’s colonial hilltop settlement, and the Dudley Hill Historic District runs along Center Street. It is on the National Register of Historic Places, which by itself does not restrict what a private owner paints. Whether a particular address falls under any local review is a question for the town, so ask before choosing an unusual color or changing materials.',
        'For older wooden houses of that kind, the priority is preserving what is sound. Scraping, spot priming and repainting in a color that suits the era usually do more good than replacing siding. Stripping every board to bare wood is expensive and rarely necessary unless the coating has failed throughout.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should a Dudley house be repainted outside?',
      a: 'It varies with exposure and the last job’s prep. Shaded damp walls and sunny hill-facing walls wear out at different rates, so there is no single number. Inspect yearly, and plan a repaint when you see chalking, cracking or peeling rather than by the calendar.',
    },
    {
      q: 'Can vinyl siding on my Dudley house be painted?',
      a: 'Sometimes. It needs thorough cleaning and a paint made for vinyl, and the new color should not be much darker than the old one, because dark colors absorb heat and can cause warping. Ask any painter how they handle that risk before agreeing.',
    },
    {
      q: 'Why is there green film on the shady side of my Dudley house?',
      a: 'Algae and mildew, helped by shade and damp air near the rivers and wooded lots. Washing it off with a proper cleaning solution and applying a coating with mildew resistance helps. Trimming back plants that touch the wall lets it dry faster.',
    },
    {
      q: 'Why did my paint peel only a few years after the last job?',
      a: 'Most early peeling traces to prep: wet wood, no primer on bare spots, dirty surfaces or a skipped caulking step. Leaks from gutters or ice dams also cause it. Look for a pattern before repainting, or the new paint will fail in the same place.',
    },
    {
      q: 'Is it okay to paint when the forecast shows rain overnight?',
      a: 'Not if the coat is still wet or tacky. Paint needs a dry period after application and often a minimum overnight temperature. A careful painter checks the label limits and the forecast and holds the last coat for a better day.',
    },
  ],
  links: [
    { label: 'Interior painting in Dudley', href: '/dudley/interior-painting', note: 'Rooms, trim and plaster repair inside the same house.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A guide to products that handle freeze-thaw.' },
    { label: 'Commercial painting in Dudley', href: '/dudley/commercial-painting', note: 'Storefronts and larger buildings along the main roads.' },
    { label: 'Exterior painting in Worcester', href: '/worcester/exterior-painting', note: 'A city with more triple-deckers and tight lots.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Include photos of the worst walls.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */
const cabinets: LocalPage = {
  key: 'dudley/cabinet-refinishing',
  title: 'Cabinet Refinishing in Dudley, MA: Kitchens & Baths',
  description:
    'Kitchen and bath cabinet refinishing for Dudley, MA homes: oak and maple boxes from the 1970s on, prep, finish options and refinish-or-replace advice.',
  h1: 'Kitchen Cabinet Refinishing in Dudley, Massachusetts',
  lede:
    'Sprayed or brushed cabinet finishes for the kitchens in Dudley’s capes, raised ranches and farmhouses, when the boxes are sound and the look is tired.',
  intro: [
    'A kitchen in a late-1960s Dudley cape or raised ranch often still has its original cabinet boxes. They are usually solid framing with plywood or particleboard sides and wood or veneered doors, and they have survived decades of steam, grease and handles. The finish is what has failed: yellowed varnish, worn edges near the stove and a sticky film around the pulls.',
    'In an older farmhouse kitchen, the story is different. Cabinets may have been added or rebuilt piecemeal, with mixed wood, uneven door sizes and layers of old paint. This page is about deciding whether yours are good candidates for refinishing, what the process involves and what the finish will and will not do.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Dudley Kitchens Typically Have, Era by Era',
      items: [
        { title: 'Kitchens in Dudley’s 1950s and 1960s capes', text: 'Plain flat or raised-panel doors, often birch or maple with a worn clear coat. Small kitchens with limited counter space make a lighter color valuable.' },
        { title: 'Raised ranches and split-levels', text: 'Usually builder-grade oak with a heavy grain. Oak grain shows through paint unless filled, so decide whether you want it visible.' },
        { title: 'Renovated colonials', text: 'Newer boxes with thermofoil or laminate doors. Thermofoil can peel and needs different prep, and some are not good refinishing candidates.' },
        { title: 'Farmhouse kitchens', text: 'A blend of old built-ins and added cabinets, with different woods and ages in one room. Matching them takes more prep time.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Choice Usually Goes',
      intro: 'The guide on kitchen cabinet painting versus replacement covers the money side; this is the practical side.',
      columns: ['Option', 'Good when', 'Not great when'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid and the layout works. The doors have only surface wear.', 'Doors are warped, boxes are water-damaged or the layout truly does not suit you.'],
        ['Reface (new doors on old boxes)', 'You want a different door style and the boxes are sound.', 'You need to change the footprint or fix swollen bases.'],
        ['Replace', 'The kitchen needs a new layout, or the boxes are failing.', 'The boxes are fine and only the color bothers you.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Inside a Cabinet Refinishing Job',
      steps: [
        { title: 'Number and remove doors and drawers', desc: 'Every door and drawer front is labeled so it returns to its opening, and hinges and pulls are bagged by position.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen cabinets carry a film of cooking oil. A strong degreaser and a rinse are needed or the new finish will fail to bond.' },
        { title: 'Repair and fill', desc: 'Old hardware holes are filled if the pulls change, and chips and dents are patched. Open oak grain can be filled for a smooth look.' },
        { title: 'Sand and prime', desc: 'A scuff sand gives tooth, then a bonding primer made for slick or wood surfaces goes on.' },
        { title: 'Apply a hard finish', desc: 'A cabinet-grade enamel, sprayed or brushed and rolled, is applied in thin coats with light sanding between them.' },
        { title: 'Cure and rehang', desc: 'Coats need to harden before heavy use. Doors are rehung, adjusted for even reveals and fitted with new or cleaned hardware.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Cabinet Finishes Fail in Houses With Real Winters',
      paragraphs: [
        'Central Massachusetts homes swing between dry heated winters and humid summers, and cabinets swell and shrink with it. A rigid, thin finish cracks at door joints within a few seasons. Quality prep and a flexible, hard-curing enamel are what hold.',
        'Location matters too. Cabinets next to a dishwasher or above a kettle catch steam, and the doors around the sink get wet hands all day. Those spots can be sealed more heavily, and an estimate should point out which doors take the most abuse.',
        'The other threat is a rushed job. Cabinets painted without proper degreasing can look perfect for a month, then peel at the edges where hands touch them. Ask how long coats cure before doors are rehung and what the painter does about grease.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Dudley Kitchen a Good Candidate?',
      items: [
        'Press on the cabinet sides near the sink; swollen, soft particleboard should be replaced, not painted.',
        'Check that doors close flat; warped doors may be reshaped or replaced.',
        'Look for peeling vinyl-like film, which suggests thermofoil that needs a special approach.',
        'Decide whether you like the layout, since refinishing does not move anything.',
        'Pick a finish you can live with: painted looks, stain keeps grain, and each shows wear differently.',
        'Plan where you will cook for several days while doors are off.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Cabinet Work Around Weather and Household',
      items: [
        { title: 'Cabinets in the slow months', text: 'A natural time, since the work is indoors. Closed windows slow ventilation, so choose a finish with low odor and allow time between coats.' },
        { title: 'Dehumidifier weeks in July and August', text: 'High humidity slows curing. Dehumidifiers or air conditioning help a lot with a satisfactory result.' },
        { title: 'Ahead of a hosting deadline', text: 'Finish early. Cabinet work has to wait for coats to harden, and rushing a hosting deadline risks scuffed doors.' },
        { title: 'Mild April and May kitchens', text: 'A good period when windows can open on mild days to move air through the kitchen.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak cabinets from a 1970s Dudley home be painted smooth?',
      a: 'Yes, but the open oak grain will telegraph through the paint unless it is filled first. Grain filler adds time. If you like a little texture, a primer and enamel alone gives a softer look. Decide before the estimate so the scope is clear.',
    },
    {
      q: 'Do refinished cabinet doors chip around the handles?',
      a: 'A properly prepped and cured cabinet enamel resists everyday contact well, but no paint is chip-proof. Edges near handles and the sink take the most wear. Touch-up paint left with you handles small nicks.',
    },
    {
      q: 'How long should my kitchen be out of commission?',
      a: 'It depends on how many doors, the finish system and weather. Cabinets can usually still be opened and used lightly before the finish fully hardens, but heavy use should wait. Ask the painter for their curing guidance in writing.',
    },
    {
      q: 'Should I change the knobs and pulls at the same time?',
      a: 'It is cheapest to do it during refinishing, since holes are already being handled. If new pulls have a different hole spacing, old holes are filled and redrilled. Bring the hardware you want so spacing is known up front.',
    },
    {
      q: 'Does a bathroom vanity count as part of the same job?',
      a: 'Often yes. Vanities face steam and splashes, so they need a moisture-tolerant coating and careful sealing at the bottom edges and around the sink. Mention them in your request so they are included.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at which path suits your kitchen.' },
    { label: 'Interior painting in Dudley', href: '/dudley/interior-painting', note: 'Walls and trim to match the new cabinets.' },
    { label: 'Cabinet refinishing in Shrewsbury', href: '/shrewsbury/cabinet-refinishing', note: 'A nearby town with newer subdivisions.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Add photos of the kitchen and its worst doors.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */
const commercial: LocalPage = {
  key: 'dudley/commercial-painting',
  title: 'Commercial Painting in Dudley, MA: Shops & Offices',
  description:
    'Commercial painting in Dudley, MA: occupied-space scheduling, storefronts, offices, industrial buildings and campus-style spaces. Request a free estimate.',
  h1: 'Commercial Painting for Dudley, Massachusetts Businesses',
  lede:
    'Offices, shops, industrial space and institutional buildings painted around the way they are actually used, with a plan you can read before work starts.',
  intro: [
    'Dudley’s working buildings are a mix: small retail and service businesses along Route 12 and Route 197, industrial and warehouse space within reach of Interstate 395, former mill buildings such as the Stevens Linen Works site, and an institutional core around Nichols College, which began as Nichols Academy in 1816 and occupies much of Dudley Center.',
    'Each type asks for something different. A shop wants its doors open on Saturday. A warehouse wants floors, doors and walls coated in a way that survives forklifts. A campus building wants work done between semesters. This page focuses on how to plan commercial painting around those realities, and on what to put in a written scope.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Building Types Around Dudley and What Each Needs',
      columns: ['Building', 'Main challenge', 'Planning point'],
      rows: [
        ['Retail and service storefronts', 'Customer access, entry doors, signage and window trim.', 'Work in sections or off-hours so the front stays open.'],
        ['Offices and medical suites', 'Noise, odor and confidential records.', 'Low-odor coatings, weekend or evening shifts and clear rules for desks and files.'],
        ['Warehouses and light industrial', 'High walls, steel, floors and safety striping.', 'Lifts or scaffolds, coatings rated for abrasion and clear aisles for equipment.'],
        ['Former mill buildings', 'Brick, old timber and large windows.', 'Surface prep depends on condition; ask about masonry primers and lead-safe handling if the building predates 1978.'],
        ['Campus and institutional buildings', 'Fixed calendars and heavy hallway traffic.', 'Schedule around breaks, and use durable washable finishes in corridors.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning an Occupied-Space Paint Job From Walkthrough to Handover',
      steps: [
        { title: 'Walk the building with the person who runs it', desc: 'Hours, deliveries, quiet times and no-go areas are written down so the schedule reflects the real business.' },
        { title: 'Write the scope by area', desc: 'Each room, hallway or elevation is listed with surface, coating, number of coats and who moves what.' },
        { title: 'Phase the work', desc: 'The job is split into zones so only one part of the building is disrupted at a time and the rest keeps operating.' },
        { title: 'Control dust, odor and access', desc: 'Barriers, signage, ventilation and low-odor products are set up before sanding or spraying begins.' },
        { title: 'Inspect each zone at completion', desc: 'A punch list is made while the area is still masked and the lights are on, not weeks later.' },
        { title: 'Restore the space and hand it back', desc: 'Furniture, signage and fixtures go back, and the last walkthrough happens with you before the final day.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Commercial Paint Gets Hit Hardest Here',
      items: [
        { title: 'Entry doors and vestibules', text: 'Salt, slush and constant hands. Use a tough exterior enamel and keep a touch-up kit on site.' },
        { title: 'Hallway walls scuffed by carts and hand trucks', text: 'Carts and hand trucks scuff the lower walls. Semi-gloss or a scrubbable finish handles it far better than flat paint.' },
        { title: 'Loading docks and bay doors', text: 'Plow spray, truck traffic and weather. Metal doors need rust treatment and a proper primer before color.' },
        { title: 'Restrooms and break rooms', text: 'Steam and cleaning chemicals. Moisture-resistant coatings and sealed edges prevent peeling.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in a Commercial Painting Request',
      items: [
        'Square footage or number of rooms, and ceiling heights where they are unusual.',
        'The hours the building can be accessed, including any weekend or overnight windows.',
        'Whether the building predates 1978, so lead-safe handling can be planned.',
        'Any surfaces that need special coatings: floors, metal, masonry or wet areas.',
        'Brand or color standards your company or landlord requires.',
        'Names of anyone who must approve the work, such as a property manager.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Commercial and Child-Occupied Buildings and Lead-Safe Work',
      intro: 'Most commercial buildings are outside the rule, but not all. The edge cases are the ones that catch owners out.',
      permit: {
        authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov: Lead RRP Program',
        rules: [
          'EPA’s RRP page says the rule covers paid work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978.',
          'A daycare or preschool operating in an older building is covered, even if the building is otherwise commercial.',
          'Mixed-use buildings with apartments above shops can fall under the housing side of the rule.',
          'Paying a certified firm is how that requirement is met, and EPA lists Massachusetts among states that run their own authorized program.',
        ],
      },
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Business Painting Around the Calendar',
      items: [
        { title: 'Summer break at the college', text: 'The campus and nearby rental housing empty out, which opens room for corridor and classroom painting.' },
        { title: 'Retail’s busy months', text: 'Shops avoid work in the weeks before holidays. Early fall or January are quieter windows.' },
        { title: 'Exterior commercial work', text: 'Limited to warm, dry months; plan building exteriors from late spring to early fall.' },
        { title: 'Weekend interior shifts in cold months', text: 'Warehouses and offices can be done on weekends in cold months, since interior work does not depend on outdoor temperatures.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Dudley shop stay open while it is being painted?',
      a: 'Often, with planning. Work can be phased by zone, done before opening or after closing, and use low-odor products. Agree up front on which areas are off limits and when, so customers and staff are not caught by wet paint.',
    },
    {
      q: 'What should a commercial painting scope contain?',
      a: 'The areas covered, surface prep, products and number of coats, working hours, protection of furniture and equipment, clean-up and who is responsible for moving items. A vague scope is how disputes begin, so ask for it in writing.',
    },
    {
      q: 'Do I need low-VOC paint in my business?',
      a: 'It is not always required, but low-odor and low-VOC products reduce disruption in occupied spaces, and some leases or schools ask for them. Mention any occupant sensitivities in your request.',
    },
    {
      q: 'How do I handle painting an old mill-style building?',
      a: 'Start with the condition of the brick, timber and windows. Moisture and loose masonry need attention first, and a pre-1978 building raises lead questions. A masonry primer and breathable coating are common choices, but the right choice depends on the substrate.',
    },
    {
      q: 'Who decides colors in a rented commercial space?',
      a: 'Your lease usually sets it. Many landlords require approval of colors, and some require a return to neutral at move-out. Check before ordering, and get any approval in writing.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning guidance that applies to any building.' },
    { label: 'Exterior painting in Dudley', href: '/dudley/exterior-painting', note: 'Building exteriors and the weather windows for them.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'Larger buildings and downtown business districts.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your building and hours in the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'dudley',
  title: 'Painters in Dudley, MA: Interior, Exterior & More',
  description:
    'Painting services in Dudley, MA: interior, exterior, cabinet refinishing and commercial work, planned around the town’s housing and weather.',
  h1: 'Painting Services in Dudley, Massachusetts',
  lede:
    'A guide to painting in Dudley: what the town’s houses and buildings need, and which of the four services fits your project.',
  intro: [
    'Dudley is a Worcester County town of about 12,000 people in the hills between the French and Quinebaug Rivers. Its housing is a layered one: a median year built around 1967, and about a quarter of homes from before 1940. The town’s center sits on Dudley Hill, with a National Register historic district along Center Street and Nichols College beside it.',
    'That mix is why painting here is rarely one-size-fits-all. This page is the starting point: a short picture of Dudley, how the four services map onto it, and how to decide where to begin.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Which Service Fits Which Dudley Project',
      items: [
        { title: 'Dudley rooms, ceilings and trim', text: 'Rooms, ceilings, trim and doors, from sixties ranches to older plaster houses, with lead-safe prep when older paint is disturbed.' },
        { title: 'Dudley siding, trim and entry doors', text: 'Siding, trim and doors, planned around river-valley damp, hilltop wind and a short season for coatings.' },
        { title: 'Cabinets with good bones', text: 'Kitchen and bath cabinets with sound boxes and a tired finish, as an alternative to replacing them.' },
        { title: 'Occupied business buildings', text: 'Shops, offices, industrial space and institutional buildings, scheduled around occupancy.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town Between Two Rivers and a Hilltop Center',
      paragraphs: [
        'Dudley sits just north of the Connecticut line, and the land moves between wooded hills and river valleys. That affects paint more than most people expect: valley houses stay damp and shaded, hilltop houses take wind and sun. Two neighbors might need different prep for what looks like the same siding.',
        'The center of town is on Dudley Hill, the site of the town’s colonial-era hilltop settlement. The Dudley Hill Historic District runs along Center Street, and Nichols College, started as Nichols Academy in 1816, occupies a large share of that area.',
        'Main routes include Route 12, Route 197 and Interstate 395, which is where a good deal of the town’s commercial activity sits.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Starting a Dudley Painting Project in Four Moves',
      steps: [
        { title: 'Decide what is in scope', desc: 'Pick the surfaces: rooms, exterior walls, cabinets, a commercial space. Rough lists help the estimate.' },
        { title: 'Gather the house facts', desc: 'Age of the building, siding or wall types, and any water problems. Photos beat descriptions.' },
        { title: 'Choose the season', desc: 'Exteriors need warm, dry months; interiors and cabinets fit winter well.' },
        { title: 'Send the request form', desc: 'Use the free estimate form on the site and describe the work as precisely as you can.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work in a Town With Many Pre-1978 Homes',
      intro: 'With a median build year near 1967, a large share of Dudley houses are in this category.',
      permit: {
        authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov: Lead RRP Program',
        rules: [
          'Federal law ties lead-safe work practices to the year a building was put up: 1978 is the cutoff EPA uses.',
          'Any firm paid to disturb paint in a covered older building has to hold certification, whatever its size.',
          'Owners doing their own work on a home they live in are generally outside the rule, unlike landlords and house flippers.',
          'Because Massachusetts runs its own authorized program, the state’s version of the rule is worth checking too.',
        ],
      },
    },
    {
      kind: 'checklist',
      heading: 'Points to Settle Before You Hire Any Painter in Dudley',
      items: [
        'Ask whether the contractor is certified for lead-safe work if the building is pre-1978.',
        'Get the scope in writing, with the areas and number of coats.',
        'Ask how weather delays are handled for exterior work.',
        'Confirm who moves furniture and who cleans up.',
        'Check whether your property sits in a historic district before changing exterior colors.',
        'Compare estimates on what they include rather than only the total.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Age of a Dudley House Before You Plan Anything',
      paragraphs: [
        'A rough build year tells you most of what a painter needs to know. A house from the 1950s through the early 1970s probably has drywall or plaster, wood trim and possibly lead in its older coatings. A farmhouse from before 1940 adds uneven walls, thick layers of paint and wood that has been wet and dry for a century.',
        'Newer additions complicate this. Many houses have had a family room, porch or kitchen added in a different decade, so one house can need two kinds of prep. Mention additions when you describe the project.',
        'Businesses follow the same logic. A converted mill building, a roadside shop and an office park unit each carry different surfaces and rules, which is why the commercial page treats them separately.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Central Massachusetts',
      items: [
        { title: 'Post-thaw inspection', text: 'Inspect the exterior after the thaw and book work; start with interiors while the wood dries.' },
        { title: 'Summer for siding and school buildings', text: 'The main season for exteriors, and a good time for school and campus buildings.' },
        { title: 'Last dry weeks before the first hard frost', text: 'A short window of cooler dry weather for exteriors before frost.' },
        { title: 'Cold months for indoor work', text: 'Interiors, cabinets and planning; exteriors wait.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are offered in Dudley?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Dudley with details about local housing and conditions.',
    },
    {
      q: 'How do I ask for a painting estimate in Dudley?',
      a: 'Use the free estimate form on this site. Describe the project, the age of the building and add photos if you can. The form and the site chat are the ways to reach us.',
    },
    {
      q: 'Is Dudley’s town center regulated for exterior colors?',
      a: 'The Dudley Hill Historic District is on the National Register, which alone does not restrict private owners, but local rules may apply to specific addresses. Check with the town before choosing unusual colors or materials.',
    },
    {
      q: 'When is the best time to paint a Dudley house outside?',
      a: 'Late spring through early fall, when temperatures and dryness fit the coating’s limits. Midsummer is the most dependable, and early fall works if you book early.',
    },
    {
      q: 'Do you paint both houses and businesses in Dudley?',
      a: 'Yes. Homes are covered by the interior, exterior and cabinet services, and shops, offices and institutional buildings by commercial painting.',
    },
  ],
  links: [
    { label: 'Interior painting in Dudley', href: '/dudley/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'Exterior painting in Dudley', href: '/dudley/exterior-painting', note: 'Siding, damp and wind.' },
    { label: 'Cabinet refinishing in Dudley', href: '/dudley/cabinet-refinishing', note: 'Kitchen and bath cabinets.' },
    { label: 'Commercial painting in Dudley', href: '/dudley/commercial-painting', note: 'Shops, offices and industrial space.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The form is the quickest start.' },
  ],
};

export const dudleyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const dudleyHub: LocalPage = hub;
