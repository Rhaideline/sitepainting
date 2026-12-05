import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BLACKSTONE, MA — research notes.
 *
 * Sources actually opened:
 *  - Wikipedia: Blackstone, Massachusetts (ZIP 01504, 11.2 sq mi, Blackstone River on
 *    the south border, elevation 187 ft, settled 1662, incorporated 1845 out of Mendon,
 *    3,331 housing units in the 2000 census, 9,208 people in 2020, thirteen named
 *    village areas, neighbors Millville, Mendon, Bellingham, North Smithfield and
 *    Woonsocket RI, inside the Blackstone River Valley National Heritage Corridor)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead)
 * The mass.gov walking tour returned 403 and the town website was not read, so no local
 * board rule and no state lead-law statement is quoted. No year-built breakdown was found.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, Renovation, Repair and Painting Program',
  rules: [
    'EPA says the federal government banned the sale of lead-based paint for use in homes, childcare facilities and preschools in 1978.',
    'The RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, and their employees trained.',
    'EPA states that this includes all firms, even sole proprietorships.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 homes, but it does apply if you rent out all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'Massachusetts is on EPA’s list of states that operate their own program, so ask any painter how the state’s current certification applies to your house.',
  ],
};

const EPA_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA lead-safe work rule for older buildings',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, who the RRP rule covers',
  rules: [
    'Scraping, sanding or power-washing old paint on a house built before 1978 is work that disturbs painted surfaces, so a paid exterior job on such a house falls under the lead-safe rule.',
    'A one-person painting firm is covered exactly as a large company is.',
    'An owner painting a personal residence is generally outside the rule; a landlord with a pre-1978 rental in Blackstone is not.',
    'If you rent a pre-1978 home, EPA says your landlord or property management company must comply with the rule.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA RRP program (Massachusetts runs its own)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program overview',
  rules: [
    'The cut-off year is 1978, and it covers homes, childcare facilities and preschools built before then.',
    'Renovations of child-occupied facilities in pre-1978 buildings must be done only by lead-safe certified renovation firms.',
    'The rule has an emergency provision that exempts firms from certain requirements after a disaster.',
    'Massachusetts is one of the states EPA lists as running its own authorized program.',
  ],
};

export const blackstoneProfile: CityProfile = {
  slug: 'blackstone',
  county: 'Worcester County',
  zips: ['01504'],
  areas: [
    'Blackstone Village',
    'Central Village',
    'East Blackstone',
    'Farnum’s Gate',
    'Five Corners',
    'High Rocks',
    'Millerville',
    'New City',
    'Privilege',
    'Rural District',
    'Waterford',
    'Wheelockville',
    'Woonsocket Junction',
  ],
  housing:
    'Blackstone is a town of 9,208 people (2020 census) packed into 11.2 square miles along the Rhode Island line. It was settled in 1662, split off from Mendon and incorporated in 1845, and sits inside the Blackstone River Valley National Heritage Corridor, the river Wikipedia calls the birthplace of the Industrial Revolution in the United States. The 2000 census counted 3,331 housing units, about 305 per square mile, which is dense for Worcester County. A year-built breakdown was not available from the sources opened, so house age should be checked house by house: the river villages invite the question of older mill-era houses, and the rest of town can hold capes, ranches and later colonials.',
  ground:
    'The Blackstone River runs west to southeast along the south border of town, and only about 0.3 square miles of the 11.2 total is water. Elevation is about 187 feet, low for central Massachusetts, in a river valley where mornings are damp and air settles. Low, damp ground and a river corridor mean more moisture on north-facing walls, shaded clapboards and trim near the water than on a hilltop house.',
  landmarks: [
    'The Blackstone River on the south border of town',
    'The Blackstone Canal corridor',
    'Blackstone River Valley National Heritage Corridor',
    'The town’s thirteen named village areas, from Blackstone Village to Woonsocket Junction',
  ],
  roads: [],
  permits: [EPA_RRP, EPA_EXTERIOR, EPA_HUB],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'blackstone/interior-painting',
  title: 'Interior Painting in Blackstone, MA: Mill-Era Homes',
  description:
    'Interior painting for Blackstone MA homes: plaster and trim in river-village houses, lead-safe prep before 1978, and a free estimate by online form.',
  h1: 'Interior Painting for Blackstone, Massachusetts Homes',
  lede:
    'Walls, ceilings, doors and trim painted around the age of your Blackstone house, from river-village rooms to newer split-levels.',
  intro: [
    'Blackstone packs 3,331 housing units (the 2000 count) into just 11.2 square miles, so houses here sit close together and, in the older river villages, close to the street. The town was settled in 1662, incorporated in 1845, and grew up beside the Blackstone River, which Wikipedia describes as the birthplace of the Industrial Revolution in the United States. A house near the river may be much older than one a mile away, and the inside of each tells its age.',
    'This page is about the rooms: what is on the walls, how trim gets prepared, which spots fail first and what to ask before a painter opens a can. Because house age drives almost every choice, the first question is always whether the paint could contain lead. The federal rule below explains who has to follow lead-safe practice, then the page walks through rooms, finishes and scheduling.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Is Under the Paint in a Blackstone Village House',
      paragraphs: [
        'Older homes in the river villages often have plaster walls, many layers of paint and trim that has been repainted more times than anyone can count. Thick built-up paint rounds sharp edges on casings and fills the detail in panel doors. Good prep means scraping what is loose, feathering the edges, setting cracks and priming bare spots so the new coat dries evenly rather than flashing.',
        'Plaster moves with the seasons. Hairline cracks that open in a dry January and close in a humid August are normal in houses of this age, and a flexible patching compound lasts longer than a hard filler that cracks again. On ceilings, a stain-blocking primer matters wherever an old leak left a brown ring that bleeds through ordinary paint.',
        'Houses from later decades usually have drywall, where the problems are different: visible joints, nail pops and roller texture that does not match from room to room. A skim of compound and a sanding pass cost little and change how the finished wall looks under a window.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Blackstone Interiors',
      intro:
        'If your house or apartment building is old enough that its paint could contain lead, the federal rule shapes how a paid painter prepares surfaces. Settle this before choosing colors.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Spots Blackstone Rooms Wear Out First',
      intro: 'The same handful of places keep coming up in houses of this size and age.',
      items: [
        {
          title: 'Basement stairs and the walls beside them',
          text: 'Damp valley air and a cold masonry foundation feed peeling at the bottom of walls. Fix the moisture source, then use a masonry-friendly primer rather than painting over efflorescence.',
        },
        {
          title: 'Windows in rooms facing the river side',
          text: 'Condensation sits on sills and sashes in winter. Old paint there blisters, and bare wood needs sealing before it gets a finish coat.',
        },
        {
          title: 'The back-door entry',
          text: 'Wet boots and plowed-snow slush hit lower walls. A tougher, washable finish on the bottom half of the wall and semi-gloss trim hold up better.',
        },
        {
          title: 'Kitchens in two-family houses',
          text: 'Shared heavy use means grease and steam on walls and ceilings. A degreasing wash before priming matters more than the topcoat.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Picks for Plaster, Casings and Ceilings',
      intro: 'Sheen changes how plaster and trim read as much as color does.',
      columns: ['Surface', 'Sheen to consider', 'Why', 'Watch for'],
      rows: [
        ['Rippled plaster walls', 'Flat or matte', 'Low sheen hides waves and patched spots.', 'Marks are harder to scrub away.'],
        ['Kitchen and bath walls', 'Satin', 'Wipes clean and tolerates steam.', 'Shows roller laps if the work is rushed.'],
        ['Doors, casings and baseboards', 'Semi-gloss', 'Takes hand wear and repeated cleaning.', 'Reveals every sanding scratch; prep decides the look.'],
        ['Ceilings', 'Flat', 'Hides roller marks and light flaws.', 'Stain-block first over old water rings.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Occupied-House Painting Week Runs',
      intro: 'Most Blackstone homeowners stay in the house during the work. This is the usual order.',
      steps: [
        { title: 'Walk the rooms together', desc: 'Cracks, stains, glossy trim and wallpaper are noted before colors are discussed, because they change prep time.' },
        { title: 'Move and cover', desc: 'Furniture goes to the middle of the room under plastic, and floors are masked, especially bare wood that shows every drip.' },
        { title: 'Contain dust in older rooms', desc: 'Where the paint may be lead-based, work is done with wet methods and a HEPA vacuum instead of dry sanding.' },
        { title: 'Patch, caulk and prime', desc: 'Repairs and spot primer go on first so the topcoat sheen is even.' },
        { title: 'Ceilings, walls, then trim', desc: 'Top to bottom keeps drips off finished work, with edges cut by brush.' },
        { title: 'Check in daylight and lamplight', desc: 'The walk-through happens with window light and lamps on, because flaws show differently under each.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before Anyone Paints in Blackstone',
      items: [
        'Was the house built before 1978, and has anyone tested the paint?',
        'Will the painter follow lead-safe practice on any surface that gets scraped or sanded?',
        'Is any wall damp, stained or peeling near the foundation, and has the cause been fixed first?',
        'Who moves furniture, and who protects the floors?',
        'Which rooms must stay usable each night, such as a kitchen or the only bathroom?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Interior Work Fits the Valley Year',
      items: [
        { title: 'Deep-winter indoor stretch', text: 'A good time for interior work because the exterior is off the table. Keep the heat on so paint cures, and run a fan for dry time.' },
        { title: 'March thaw in the cellar', text: 'Damp basements and stained ceilings show themselves now. Note them before painting over.' },
        { title: 'August dampness inside', text: 'High humidity slows drying. Open windows on dry days and avoid painting damp lower walls.' },
        { title: 'October before the furnace', text: 'Windows still open for ventilation, and the house is ready before the heating season starts.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Blackstone house need lead-safe painting?',
      a: 'If it was built before 1978, the answer for a paid job is generally yes. EPA says anyone paid to disturb painted surfaces in a home built before 1978 must be certified, including one-person firms. The rule generally does not cover homeowners working on their own home, but it does cover landlords. Ask any painter how they handle it.',
    },
    {
      q: 'How do I know how old my house in the river villages really is?',
      a: 'Check the deed, the assessor’s property card and the style of the trim and windows. House age varies house by house in Blackstone, so assume nothing from the street name. If the year is close to 1978 or earlier, treat the paint as possibly lead-containing until tested.',
    },
    {
      q: 'Why is paint peeling at the bottom of my basement wall?',
      a: 'Usually moisture moving through masonry, not bad paint. Damp valley air and a cold foundation both contribute. Look for gutter and grading problems first, then scrape, let it dry and prime with a product made for masonry before repainting.',
    },
    {
      q: 'Can plaster cracks in an older Blackstone home be fixed before painting?',
      a: 'Hairline cracks usually can, with flexible patching compound and primer. Wide, stepped or growing cracks can signal movement behind the wall, and those are worth a closer look before anything is covered.',
    },
    {
      q: 'Do I have to leave the house while the rooms are painted?',
      a: 'Generally no, though it depends on the product, ventilation and who lives there. Many people stay and keep one room clear. Ask about low-odor products if anyone in the home is sensitive to fumes.',
    },
  ],
  links: [
    { label: 'Exterior painting in Blackstone', href: '/blackstone/exterior-painting', note: 'Siding and trim on river-valley houses, once the inside is done.' },
    { label: 'Cabinet refinishing in Blackstone', href: '/blackstone/cabinet-refinishing', note: 'Kitchen cabinets often get refinished in the same project as the walls.' },
    { label: 'Interior painting in Grafton', href: '/grafton/interior-painting', note: 'A nearby Worcester County town with a different housing mix.' },
    { label: 'Guide to interior painting in Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'Prep, primers and finishes explained in more depth.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send the room list and house age through the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'blackstone/exterior-painting',
  title: 'Exterior House Painting in Blackstone, MA',
  description:
    'Exterior painting for Blackstone MA houses: river-valley damp, freeze-thaw, clapboard and trim prep, and when the season window actually opens.',
  h1: 'Exterior Painting in Blackstone, Massachusetts',
  lede:
    'Siding, trim, doors and porches prepped and painted for a river-valley climate that keeps wood damp for a long part of the year.',
  intro: [
    'Blackstone sits at about 187 feet above sea level on the north bank of the Blackstone River, which forms the south border of town. That is low ground for central Massachusetts. Air settles in the valley, mornings stay damp and shaded north-facing walls dry slowly, which is exactly where mildew starts and where old paint lets go first.',
    'On top of that, the town has the usual New England freeze-thaw cycle: water gets behind a failing paint film, freezes, and lifts it a little more each winter. Houses here sit close together on small lots in the village areas, so shade from the neighbor’s house and from trees adds to the problem. This page is about exposure, siding and timing rather than rooms.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Valley Climate Reads Differently on a Wall',
      paragraphs: [
        'The south side of a Blackstone house gets sun and dries; the north side stays cool and damp. Paint failure rarely shows evenly. You see it first on the shaded side as dark green or black mildew, then as flaking at the lower courses of clapboard where splash from the ground and slow drying work together.',
        'Close lots make this worse. A side wall four or five feet from a neighbor’s house gets almost no sun and little air movement. That wall deserves a mildew wash, a deeper look at the bottom boards and a more breathable approach than a south wall that bakes dry every afternoon.',
        'Trim takes the worst of it. Window sills, corner boards, the bottom of door casings and the porch rail ends all hold water. Replace soft pieces, prime every cut end and caulk joints where water enters before a single topcoat goes on.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Fails First on River-Valley Siding',
      intro: 'The same four problems account for most of the repaint calls on older village houses.',
      items: [
        { title: 'Green film on the shady side', text: 'Needs a cleaning solution and rinsing before paint; painting over it only feeds it.' },
        { title: 'Peeling at the sill line', text: 'Moisture rises from the foundation or splashes off the ground. Clearance and grading matter as much as paint.' },
        { title: 'Open joints at corners and trim', text: 'Caulk shrinks after a few winters. Water enters here and rots the wood behind.' },
        { title: 'Blistered south-facing boards', text: 'Dark colors heat up and moisture pushes the film out. Lighter or more flexible coatings help.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping a Pre-1978 Blackstone House Safely',
      intro:
        'Exterior scraping is the most common way lead paint gets disturbed. The federal rule applies to paid work on older houses.',
      permit: EPA_EXTERIOR,
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Blackstone Exterior',
      intro: 'A typical sequence from wash to final coat.',
      steps: [
        { title: 'Walk the house and probe the wood', desc: 'Soft spots at sills and corners are found by pressing a screwdriver in, not by looking.' },
        { title: 'Wash and let it dry', desc: 'A low-pressure wash removes chalk and mildew. Walls then need dry weather before primer goes on.' },
        { title: 'Scrape and sand with containment', desc: 'Loose paint comes off by hand or with HEPA-attached tools, and ground drop cloths catch chips.' },
        { title: 'Repair and replace', desc: 'Rotted trim comes out, epoxy fills small damage and new boards are primed on every face.' },
        { title: 'Spot prime and caulk', desc: 'Bare wood gets primer first and joints get flexible exterior caulk.' },
        { title: 'Two finish coats', desc: 'Applied in dry weather with enough time between coats for the first to cure.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Blackstone',
      intro: 'What the surface is determines how it gets prepped.',
      columns: ['Siding', 'Typical prep', 'Paint concern', 'Repaint rhythm'],
      rows: [
        ['Wood clapboard', 'Scrape, sand, spot-prime', 'Moisture at lower courses', 'Depends on exposure; shaded sides age faster'],
        ['Wood shingles', 'Light scrape, brush-in primer', 'Paint gathers at shingle edges', 'Check every few years'],
        ['Aluminum or vinyl', 'Wash, test adhesion', 'Chalking and fading', 'Painting is possible with the right product'],
        ['Brick and masonry trim', 'Repoint first, then masonry coating if wanted', 'Sealed moisture can spall brick', 'Rarely repainted unless already painted'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Realistic Painting Window in Blackstone',
      intro: 'Dry weather and temperature both matter, and the valley can hold dampness longer than the forecast suggests.',
      items: [
        { title: 'Late-May dry spell', text: 'The first reliable stretch once nights stay above the temperature on the can. Walls need a few dry days after the spring damp.' },
        { title: 'July heat and flashing', text: 'Longest window, but start shaded walls in the afternoon and sunny walls in the morning to avoid dry-flashing in direct heat.' },
        { title: 'September dew watch', text: 'Often the best conditions: lower humidity and cooler days. Watch morning dew and falling night temperatures.' },
        { title: 'Off-season trim planning', text: 'Planning season. Trim repairs, color decisions and scheduling happen now.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign an Exterior Painting Estimate in Blackstone',
      items: [
        'Was the house built before 1978, and how will lead-safe practice be handled?',
        'Which boards will be replaced, and what is the price per piece if more rot turns up?',
        'Is mildew being washed off the shaded sides before priming?',
        'How many coats are included, and on which surfaces?',
        'How are shrubs, windows and the neighbor’s property protected on close lots?',
        'What happens if rain delays the work?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Blackstone?',
      a: 'Usually late spring through early fall, when nights are mild and walls are dry. In a low river valley, morning dew can linger, so painters often wait until surfaces are dry to the touch. There is no single date; weather decides.',
    },
    {
      q: 'Why does the north side of my Blackstone house peel first?',
      a: 'It gets little sun, so it stays damp longer and mildew takes hold. Water also gets behind the paint at lower courses. Cleaning, repairs and breathable primer on that side matter most.',
    },
    {
      q: 'Is it safe to scrape old paint on a house built in the 1920s?',
      a: 'Not without precautions. Paint from before 1978 can contain lead, and dry scraping or sanding creates dust. Paid contractors have to follow lead-safe practice, and owners doing their own work should read EPA’s guidance first.',
    },
    {
      q: 'Can aluminum or vinyl siding on my Blackstone house be painted?',
      a: 'Often yes, with a good wash and a paint made for that surface. Light colors work best because dark colors on vinyl can warp it in the heat. Test a small area first.',
    },
    {
      q: 'How close can a painter work to my neighbor’s house on a tight village lot?',
      a: 'Often only a few feet, which makes ladders, scaffolding and drop cloths a planning issue. Ask how overspray and access will be handled and whether you should tell the neighbor first.',
    },
  ],
  links: [
    { label: 'Interior painting in Blackstone', href: '/blackstone/interior-painting', note: 'Plaster, trim and lead-safe prep inside older homes.' },
    { label: 'Commercial painting in Blackstone', href: '/blackstone/commercial-painting', note: 'For storefronts and buildings rather than houses.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'Neighboring Worcester County town with a different landscape.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product choices for freeze-thaw and humidity.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us your siding type and the year the house was built.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'blackstone/cabinet-refinishing',
  title: 'Cabinet Refinishing in Blackstone, MA',
  description:
    'Kitchen and bath cabinet refinishing in Blackstone MA: how to judge refinish versus replace, what prep means, and the questions to ask first.',
  h1: 'Kitchen Cabinet Refinishing in Blackstone, MA',
  lede:
    'Existing cabinet boxes and doors cleaned, sanded, primed and sprayed or brushed, for kitchens that are sound but tired.',
  intro: [
    'In a town of about 9,200 people living in 3,331 housing units (the 2000 count) on 11.2 square miles, many kitchens are small and many of the houses around them are old. Replacing every cabinet in a compact kitchen can cost more in plumbing, flooring and countertop work than the cabinets themselves. Refinishing keeps the boxes you have and changes how they look.',
    'Whether it makes sense depends on the boxes, not the doors. If they are solid wood or sturdy plywood and the layout works, a new finish can last a long time. If the boxes are swollen, delaminating or badly laid out, paint will not fix that. This page helps you tell the difference before you spend anything.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Five-Minute Test: Is Your Blackstone Kitchen a Refinish Candidate?',
      intro: 'Open the cabinets and look at these things before getting any estimate.',
      items: [
        'Are the cabinet boxes solid wood or plywood, rather than crumbling particleboard?',
        'Are the door frames flat, with no warped or split panels?',
        'Is the layout one you could live with for another ten years?',
        'Are the hinges and slides still working, or are they cheap enough to replace?',
        'Is the damage mostly worn finish near the stove and sink rather than swollen wood?',
        'Does the kitchen get enough ventilation that new paint will not be greased over again?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens in Older River-Village Houses',
      paragraphs: [
        'Houses near the Blackstone River are among the oldest in town, and their kitchens have often been remodeled in pieces over the decades. It is common to find a 1960s wood cabinet run on one wall and a newer laminate run on another, with several layers of paint on the older one. Old paint layers can fill the grain, round edges and hide small cracks, and they need a careful degloss and a good bonding primer.',
        'Because these kitchens are often compact, the cabinets work hard. A single wall of uppers carries daily dishes, and the base cabinets around the sink take water. Finish choice matters more than color here: a catalyzed or durable cabinet-grade coating handles wet hands and cleaning sprays much better than wall paint.',
        'If the house predates 1978, the same lead-safe question applies as with any painted trim. Sanding old cabinet paint creates dust, so ask how the work will be contained and cleaned up.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What Each Really Changes',
      intro: 'The right choice depends on condition and budget, not on a showroom preference.',
      columns: ['Option', 'What changes', 'What stays', 'Best when'],
      rows: [
        ['Refinish', 'Color and finish on existing doors and boxes', 'Layout, boxes, hardware locations', 'Boxes are sound and the layout works'],
        ['Reface', 'New door fronts and veneer on box faces', 'Existing box structure', 'You want a different door style'],
        ['Replace', 'Everything, including layout', 'Nothing', 'Boxes are damaged or the room needs to be reconfigured'],
        ['Hybrid', 'Refinish most, replace a failed section', 'Most boxes', 'One wall is damaged but others are sound'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Cabinet Finishing, Step by Step',
      intro: 'This is where most of the quality is decided, long before color goes on.',
      steps: [
        { title: 'Label and remove doors', desc: 'Doors and drawer fronts are numbered, hardware is bagged and doors go to a work area.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen grease blocks paint adhesion. A strong cleaner goes on every surface, and it is rinsed.' },
        { title: 'Sand and repair', desc: 'Scuff sanding gives the primer something to grip. Dents and open grain are filled where wanted.' },
        { title: 'Prime with a bonding primer', desc: 'This is the layer that sticks to old finish and blocks tannin bleed from oak.' },
        { title: 'Apply finish coats', desc: 'Thin coats with light sanding between them build a smooth, hard surface better than one thick coat.' },
        { title: 'Cure before rehanging', desc: 'Paint feels dry before it is hard. Rehanging too soon causes marks where doors touch the frames.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finishes That Hold Up Near a Sink or Stove',
      items: [
        { title: 'Cabinet-grade enamel', text: 'Self-leveling, hard-curing and made to be scrubbed. The usual choice for a working kitchen.' },
        { title: 'Satin versus semi-gloss', text: 'Satin hides fingerprints and small flaws better; semi-gloss wipes cleaner. Pick based on how the kitchen is used.' },
        { title: 'Painted versus stained', text: 'Stain keeps wood grain visible but needs wood in good condition. Paint covers wear and mismatched woods.' },
        { title: 'Dark bases, light uppers', text: 'Darker bases and lighter uppers help a small kitchen feel taller, and hide scuffs at the bottom.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work Around Blackstone Weather',
      intro: 'Cabinets are an indoor job, but weather still matters.',
      items: [
        { title: 'Sticky July doors', text: 'High humidity slows curing and can leave tacky doors. Run air conditioning or a dehumidifier if the finish is drying.' },
        { title: 'Heated-house curing in winter', text: 'A heated house cures finishes reliably, though spraying needs ventilation that can pull in cold air.' },
        { title: 'Doors off before Thanksgiving', text: 'Doors can be out for several days. Plan meals around a kitchen with open shelves.' },
        { title: 'Pairing cabinets with April wall work', text: 'A good time to combine cabinets with wall repainting once heating season has ended.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing old cabinets in a small Blackstone kitchen?',
      a: 'Often, if the boxes are solid and the layout works. Replacing cabinets in a compact kitchen can trigger flooring, counter and plumbing work, while refinishing changes the look and leaves everything else in place. If the boxes are damaged, refinishing will not fix them.',
    },
    {
      q: 'How long should my kitchen be out of use for cabinet refinishing?',
      a: 'It depends on the number of doors, the finish and drying conditions. Doors are usually off for several days, and the finish needs additional time to harden. Ask for a day-by-day plan, especially if you have only one kitchen.',
    },
    {
      q: 'Will refinished cabinets chip like a painted wall?',
      a: 'A cabinet-grade finish is harder than wall paint, but all finishes can chip at edges and handles. Prep and curing time matter more than product. Ask what coating is used and how long it needs before heavy use.',
    },
    {
      q: 'Can oak cabinets with heavy grain be painted smooth?',
      a: 'Yes, with grain filler before primer, which takes extra time. Without it, the grain shows through as texture, which some people like. Decide before work starts.',
    },
    {
      q: 'Do I need to worry about lead paint on cabinets in an older home?',
      a: 'If the house was built before 1978, painted cabinets can carry old lead paint, and sanding creates dust. EPA rules cover paid work in such homes, so ask the contractor about lead-safe practice.',
    },
  ],
  links: [
    { label: 'Interior painting in Blackstone', href: '/blackstone/interior-painting', note: 'Walls and trim to go with the new cabinet color.' },
    { label: 'Blackstone painting overview', href: '/blackstone', note: 'All four painting services for the town in one place.' },
    { label: 'Cabinet refinishing in Grafton', href: '/grafton/cabinet-refinishing', note: 'A nearby town with larger newer kitchens.' },
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos of the kitchen through the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'blackstone/commercial-painting',
  title: 'Commercial Painting in Blackstone, MA',
  description:
    'Commercial painting in Blackstone MA: storefronts, offices and older mill-era buildings, painted around business hours with a free estimate by form.',
  h1: 'Commercial Painting for Blackstone Businesses',
  lede:
    'Storefronts, offices, shops and older brick or wood buildings painted around your hours, with clear scopes and clean-up.',
  intro: [
    'Blackstone is a small, dense town on the Rhode Island line, with Woonsocket and North Smithfield just across the border to the south and Millville, Mendon and Bellingham on its other sides. Businesses here sit in and around the old river villages, where buildings can be older than the companies inside them, and customers may come from several towns and two states.',
    'A commercial painting job differs from a house job in how it is scheduled and scoped. The question is not only color, it is when the space can be closed, how long fumes can linger, whether customers will walk past wet paint and who signs off. This page is about those practical points.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Keeping a Blackstone Counter Open While Walls Change',
      intro: 'The order that keeps a shop, office or restaurant working while the walls change.',
      steps: [
        { title: 'Agree on closed hours and zones', desc: 'Pick the evenings, mornings or days a section can be closed, and which areas stay open.' },
        { title: 'Walk the space with the manager', desc: 'Note high-traffic walls, dark areas, ceilings, trim and anything that cannot be moved.' },
        { title: 'Prep after hours', desc: 'Washing, patching, taping and masking happen when customers are not there.' },
        { title: 'Coat in sections', desc: 'Working in zones means a lobby or counter can reopen while the back room is still being painted.' },
        { title: 'Ventilate and cure', desc: 'Low-odor products and fans help, but cure time still matters before a space is heavily used.' },
        { title: 'Sign off with a punch list', desc: 'Walk the finished space together and list touch-ups before final payment.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Buildings in a River-Village Town',
      paragraphs: [
        'Blackstone grew up along the Blackstone River, which Wikipedia calls the birthplace of the Industrial Revolution in the United States, and the town’s history is tied to that river. The result is that older buildings are part of the commercial landscape. Brick walls, wood trim and tall windows are common in buildings of that age, and each needs a different approach to prep.',
        'Brick that was never painted should usually stay unpainted, because coatings can trap moisture and cause spalling. Painted brick needs masonry-compatible primer, and loose paint should be scraped back to sound edges. Wood storefront trim needs scraping and spot priming at the lower edges where rain splash accumulates.',
        'If a building predates 1978, the lead-safe rules for pre-1978 housing and child-occupied facilities do not automatically cover every commercial space, but childcare or preschool operators and mixed-use buildings with apartments upstairs are covered. Ask the owner or property manager what the building has been used for.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching the Coating to the Building Type',
      intro: 'A lobby, a warehouse bay and a storefront face call for different products.',
      columns: ['Space', 'Surface', 'Usual approach', 'Watch for'],
      rows: [
        ['Retail interior', 'Drywall and trim', 'Washable satin walls, semi-gloss trim', 'Fixtures and displays that block access'],
        ['Office suite', 'Drywall and ceilings', 'Low-odor, quick-dry products in sections', 'Cubicle layouts and cabling'],
        ['Restaurant or food service', 'Kitchen walls, ceilings', 'Scrubbable coatings and grease cleaning first', 'Health inspection timing'],
        ['Storefront exterior', 'Wood, metal, brick', 'Prep by surface, then exterior-grade coatings', 'Weather and customer access'],
      ],
    },
    {
      kind: 'cards',
      heading: 'First Failure Points in Blackstone Commercial Spaces',
      items: [
        { title: 'Entry vestibules', text: 'Salt, slush and constant door traffic wear paint at the bottom of walls and doors.' },
        { title: 'Counter-height walls', text: 'Carts, chairs and bags scuff the wall at one level. Tougher finishes at that height pay off.' },
        { title: 'Restroom ceilings', text: 'Steam and poor ventilation cause peeling. Mildew-resistant paint and an exhaust fan help.' },
        { title: 'Exterior trim at the street', text: 'Plow spray and sun hit trim at the storefront first. Prep and caulk matter more than color.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in a Commercial Painting Scope in Blackstone',
      intro: 'A written scope prevents most disputes.',
      items: [
        'Which rooms, walls, ceilings, doors and trim are included, and which are not?',
        'What hours can painters work, and who provides access and security?',
        'Who moves furniture, shelving and displays?',
        'What colors and sheens are specified, and who approves samples?',
        'How are customers and employees kept away from wet paint and fumes?',
        'Is the building older than 1978, and does any part serve children?',
        'What is the punch-list process and who signs off?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Quiet Weeks for a Blackstone Business',
      intro: 'Every business has a slow stretch. Painting belongs inside it.',
      items: [
        { title: 'Heated-building work in the slow months', text: 'Interior work in a heated building proceeds reliably, and some retail and service businesses are slower.' },
        { title: 'Salt rinse-off before exterior prep', text: 'Exterior planning starts, and cleaning off salt from winter prepares surfaces.' },
        { title: 'Peak-season trade-offs outdoors', text: 'Longest exterior window, but busy for outdoor-dependent businesses.' },
        { title: 'Finish line before holiday shoppers', text: 'Good exterior weather and a chance to finish before holiday traffic.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Blackstone store stay open while it is being painted?',
      a: 'Often, with work in sections and after-hours prep. Customer flow, fumes and wet paint all have to be managed. Ask for a zone plan before agreeing to a schedule.',
    },
    {
      q: 'Should the unpainted brick on my old Blackstone building be painted?',
      a: 'Usually not. Coatings can trap moisture and cause the face of the brick to spall. If it is already painted, use a masonry-compatible system and repoint first where mortar is failing.',
    },
    {
      q: 'What do I need to tell a painter about an apartment above my shop?',
      a: 'Tell them the building’s age and who lives there. Pre-1978 rental housing is covered by EPA’s lead-safe rule, so the apartment side of a mixed-use building may need lead-safe practice even if the shop does not.',
    },
    {
      q: 'How long before my restaurant can reopen after a repaint?',
      a: 'It depends on product, ventilation and what was painted. Ask about low-odor, quick-curing coatings and confirm with your inspector if one is needed. Plan for a margin beyond the dry-to-touch time.',
    },
    {
      q: 'Who decides colors and sheens for a multi-tenant Blackstone building?',
      a: 'Usually the owner or property manager, and sometimes the lease. Get approvals in writing before ordering paint, especially for exterior and common areas.',
    },
  ],
  links: [
    { label: 'Exterior painting in Blackstone', href: '/blackstone/exterior-painting', note: 'Siding and trim prep for wood buildings.' },
    { label: 'Blackstone painting overview', href: '/blackstone', note: 'All four services for the town in one place.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'A larger city with bigger building types.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning, scheduling and scope advice.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space and your hours through the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const blackstoneHub: LocalPage = {
  key: 'blackstone',
  title: 'Painters in Blackstone, MA: Interior to Commercial',
  description:
    'Painting in Blackstone MA across river villages and compact lots: interior, exterior, cabinet refinishing and commercial work, free estimate by form.',
  h1: 'Painting Services in Blackstone, Massachusetts',
  lede:
    'A guide to painting in a river-valley mill town, with links to interior, exterior, cabinet and commercial pages.',
  intro: [
    'Blackstone is a town of 9,208 people (2020 census) on 11.2 square miles along the Rhode Island line. Wikipedia lists thirteen named village areas, from Blackstone Village and Central Village to Wheelockville and Woonsocket Junction, and the Blackstone River runs along its southern border. Settled in 1662 and incorporated in 1845, it belongs to the Blackstone River Valley National Heritage Corridor.',
    'What that means for painting is practical. Housing is dense, so lots are small and neighbors are close. Ground is low, around 187 feet, so shaded walls stay damp. House ages vary house by house. The pages linked below cover each service from a different angle, and the rest of this page covers what applies across all of them.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Blackstone Painting Pages, Four Angles',
      intro: 'Each page treats the same town from a different side.',
      items: [
        { title: 'Plaster, casings and lead-safe prep', text: 'Plaster, trim and lead-safe prep in older homes. See interior painting in Blackstone.' },
        { title: 'Damp siding outdoors', text: 'Damp valley exposure, siding types and the season window. See exterior painting in Blackstone.' },
        { title: 'Compact kitchen cabinets', text: 'Refinish, reface or replace for compact kitchens. See cabinet refinishing in Blackstone.' },
        { title: 'Older commercial buildings', text: 'Scheduling and surfaces for older commercial buildings. See commercial painting in Blackstone.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Thirteen Villages, One Small Town',
      paragraphs: [
        'The list of named areas in Blackstone is long for a town this size: Blackstone Village, Central Village, East Blackstone, Farnum’s Gate, Five Corners, High Rocks, Millerville, New City, Privilege, Rural District, Waterford, Wheelockville and Woonsocket Junction. Most are no more than a short drive apart, and they developed at different times around mills, rail and the river.',
        'For a homeowner, that means a street name tells you less about a house than its deed and condition do. Two houses on the same road can differ by decades. Ask for the year built, look at the trim and windows, and treat anything near 1978 or earlier as possibly lead-painted until tested.',
        'For a business owner, it means customers arrive from several directions, including across the state line in Woonsocket and North Smithfield, and building age and use vary by block.',
      ],
    },
    {
      kind: 'permit',
      heading: 'The 1978 Line That Applies Across Blackstone',
      intro: 'This is the one rule that touches almost every painting project on an older property.',
      permit: EPA_HUB,
    },
    {
      kind: 'compare',
      heading: 'Choosing a Service for the Job in Front of You',
      intro: 'A quick way to see which page to read first.',
      columns: ['Situation', 'Start with', 'Main concern', 'Best season'],
      rows: [
        ['Faded or peeling siding', 'Exterior painting', 'Moisture and prep', 'Late spring to early fall'],
        ['Tired walls and trim', 'Interior painting', 'Plaster repair and lead-safe prep', 'Any time'],
        ['Worn kitchen, sound boxes', 'Cabinet refinishing', 'Refinish versus replace', 'Any time with ventilation'],
        ['Shop, office or restaurant', 'Commercial painting', 'Scheduling around business hours', 'Slowest business weeks'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Form to Finished Walls in Blackstone',
      intro: 'What the process looks like from your side.',
      steps: [
        { title: 'Send the request form', desc: 'Describe the rooms or building, the year it was built and any trouble spots.' },
        { title: 'Get a site visit', desc: 'A painter looks at surfaces, measures and notes access on tight lots.' },
        { title: 'Review a written scope', desc: 'Prep, coats, sheens and clean-up should be listed so you can compare estimates fairly.' },
        { title: 'Agree on dates', desc: 'Weather and your schedule both matter, especially for exterior and commercial work.' },
        { title: 'Walk the finished job', desc: 'Check the work in daylight and agree on touch-ups.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year in a River Valley Town',
      items: [
        { title: 'Color picks in January', text: 'Choose colors, schedule exterior work and do interior projects with the heat on.' },
        { title: 'Post-thaw sill inspection', text: 'Look at trim and sills after the thaw and note any moisture damage.' },
        { title: 'Long days, sticky air', text: 'Longest exterior window, with humidity that can slow drying.' },
        { title: 'Finishing before the cold nights', text: 'Often good exterior weather before nights turn cold.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Calling Any Painter in Blackstone',
      items: [
        'Know the year your building was built.',
        'Photograph peeling, stained or cracked areas.',
        'Decide which rooms, sides or surfaces are in scope.',
        'Ask how lead-safe practice will be handled on older paint.',
        'Ask what is included in each coat and prep step.',
        'Ask about access on a small lot or in an occupied business.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What neighborhoods does Mass Painters Pro cover in Blackstone?',
      a: 'The painting pages here cover the town as a whole, including its named areas such as Blackstone Village, Central Village, East Blackstone, Millerville and Wheelockville. Request an estimate through the form and mention your address.',
    },
    {
      q: 'How do I get a painting estimate for my Blackstone property?',
      a: 'Use the online form on the contact page. Describe the work, the age of the building and any problem areas. The site works through the form and chat.',
    },
    {
      q: 'Does the 1978 lead rule apply to my Blackstone rental property?',
      a: 'EPA says landlords and property management companies must comply with the RRP Rule for pre-1978 rental housing when paint is disturbed. Ask any painter how they are certified and how the work will be contained.',
    },
    {
      q: 'Is Blackstone near enough to Woonsocket for a business there to be served from the same crew?',
      a: 'The towns are neighbors, with Woonsocket, Rhode Island, just across the south border. This site covers Massachusetts, so ask about the Rhode Island side separately.',
    },
    {
      q: 'Which painting job should a Blackstone homeowner do first?',
      a: 'Usually exterior moisture problems come first, because water damage gets worse. Interior and cabinet work can follow. A site visit helps set the order.',
    },
  ],
  links: [
    { label: 'Interior painting in Blackstone', href: '/blackstone/interior-painting', note: 'Rooms, plaster and lead-safe prep.' },
    { label: 'Exterior painting in Blackstone', href: '/blackstone/exterior-painting', note: 'Valley damp, siding and season windows.' },
    { label: 'Cabinet refinishing in Blackstone', href: '/blackstone/cabinet-refinishing', note: 'Refinish or replace in compact kitchens.' },
    { label: 'Commercial painting in Blackstone', href: '/blackstone/commercial-painting', note: 'Older buildings and open-business scheduling.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to start.' },
  ],
};

export const blackstonePages: LocalPage[] = [interior, exterior, cabinets, commercial];
