import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * UXBRIDGE, MA.
 *
 * Sources used:
 *  - Housing-age shares (Neilsberg and Point2Homes Uxbridge pages: median year
 *    built about 1977, roughly 31% of homes from 1939 or earlier, roughly 36%
 *    from 1970 to 1999). Other providers list a later median, so the figure is
 *    given as a range of sources, not as an official number.
 *  - National Register listings in Uxbridge: Rivulet Mill Complex (Mendon
 *    Street, North Uxbridge), Wheelockville District (Mendon and Henry
 *    streets), Rogerson's Village Historic District, Ironstone Mill Housing,
 *    Blackstone Canal Historic District.
 *  - Blackstone River and Canal Heritage State Park, visitor center at
 *    287 Oak Street; main tract runs to the Blackstone and Mumford confluence.
 *  - Uxbridge sits at the junction of Routes 16 and 122 (state directions sheet).
 *  - EPA RRP rule page, opened: epa.gov/lead/renovation-repair-and-painting-program
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to perform work that disturbs painted surfaces in housing and child-occupied facilities built before 1978 must be certified in lead-safe work practices, and their employees must be trained.',
    'EPA says this applies to all firms, even sole proprietorships.',
    'The rule does not apply to homeowners doing their own work in their own pre-1978 home, but it does reach people who rent out all or part of the home, run a child care center in it, or buy, renovate and sell homes for profit.',
    'EPA’s page lists Massachusetts among the states with their own authorized program, so state requirements can differ from the federal text; ask any painter how they meet them.',
  ],
};

export const uxbridgeProfile: CityProfile = {
  slug: 'uxbridge',
  county: 'Worcester County',
  zips: ['01569'],
  areas: ['Uxbridge Center', 'North Uxbridge', 'Wheelockville', 'Rogerson’s Village', 'Ironstone', 'Blackstone River corridor'],
  housing:
    'Uxbridge’s housing is split between very old and fairly recent. Sources put the median build year between the late 1970s and the late 1980s, and one set of figures has roughly 31% of homes dating to 1939 or earlier and about 36% to 1970 through 1999. The older share is mill-village housing, farmhouses and Victorian houses in the villages along the Blackstone; the newer share is colonials, ranches and capes on rural roads.',
  ground:
    'The Blackstone River and the Mumford River meet in town, and the old Blackstone Canal ran alongside. Village houses sit in the low, damp river valley, often shaded by mature trees and close to water, while rural-road houses stand on open ground that takes full wind and sun. Freeze-thaw cycles and valley humidity are the main weather forces on paint.',
  landmarks: [
    'Blackstone River and Canal Heritage State Park (visitor center on Oak Street)',
    'Blackstone River and the Mumford River confluence',
    'Rivulet Mill Complex, North Uxbridge',
    'Wheelockville District',
    'Rogerson’s Village Historic District',
    'Ironstone Mill Housing',
    'Blackstone Canal Historic District',
  ],
  roads: ['Route 16 (Mendon Street)', 'Route 122', 'Route 146'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'uxbridge/interior-painting',
  title: 'Interior Painting in Uxbridge, MA: Walls and Woodwork',
  description:
    'Interior painting for Uxbridge, MA homes, from mill-village cottages to 1980s colonials, with lead-safe prep for pre-1978 walls, trim and doors.',
  h1: 'Interior Painting for Uxbridge, Massachusetts Homes',
  lede:
    'Rooms, ceilings and woodwork painted around what Uxbridge houses are made of: old plaster and layered trim in the villages, drywall in the newer subdivisions.',
  intro: [
    'Two very different kinds of houses share one zip code here. Along the Blackstone you find worker cottages, farmhouses and Victorians that have been repainted many times over a century or more. Out on the rural roads are colonials, capes and ranches from the 1970s onward. One set of figures puts about 31% of Uxbridge homes at 1939 or earlier and another 36% between 1970 and 1999, so the interior painting question starts with a plain one: which kind of house is this?',
    'An old house asks for patching, sanding and sometimes lead-safe containment before any color goes on. A newer house asks for good cutting-in, correct sheen and attention to builder-grade drywall. This page walks through both, so you know what a proper interior job involves before you request an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster Walls, Drywall Walls: Reading Your Uxbridge House',
      paragraphs: [
        'In a mill-village cottage or farmhouse, walls are often plaster over wood lath, patched and skim-coated over the decades. Hairline cracks are normal, and they return if the patch is not backed with mesh or setting compound. The sound approach is to tap for hollow spots, cut out loose plaster, repair, prime the patches so they do not flash through the finish, and only then paint.',
        'In a house from the 1970s through the 1990s, the walls are usually drywall with a spray or roll texture and one heavy coat of builder’s paint. Nail pops, seam ghosts and dull spots near light switches show through thin topcoats. A primer-sealer coat evens the surface before the finish goes on.',
        'Many Uxbridge homes have both: an original core with a later addition, so one room needs plaster repair and the next needs drywall finishing. Ask any painter whether the estimate treats those rooms differently.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Paint: What the EPA Rule Means in an Older Uxbridge House',
      intro:
        'With so much of the housing stock dating to before the mid-century, many interior paint jobs here involve woodwork and walls that may carry old lead paint. The federal rule below is why prep in those houses looks different.',
      permit: LEAD_RRP,
    },
    {
      kind: 'cards',
      heading: 'Trim and Doors: Where Century-Old Houses Show Their Age',
      intro: 'In village homes, the woodwork carries the most history and the most prep.',
      items: [
        { title: 'Built-up paint on casings', text: 'Decades of coats soften crisp profiles. Scraping loose edges and feathering them smooth keeps molding detail visible.' },
        { title: 'Doors that stick', text: 'Paint buildup on door edges and jambs makes doors bind, especially in humid summers. Prep should include easing edges before repainting.' },
        { title: 'Wide baseboards and chair rails', text: 'Older houses often have taller baseboards that need caulk at the wall line and careful sanding between coats.' },
        { title: 'Newel posts and spindles', text: 'Hands touch these daily. A durable enamel over a clean, scuffed surface lasts better than wall paint ever will.' },
        { title: 'Cracked window sash paint', text: 'Painted-shut sash is common in old houses. Painters free them gently so they open again.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Interior Room Gets Painted, Start to Finish',
      intro: 'The order matters more than the paint, and a good estimate describes it.',
      steps: [
        { title: 'Walk-through and scope', desc: 'Each room is checked for plaster cracks, water stains, peeling, and trim condition, and the finish list is agreed with you.' },
        { title: 'Protect the house', desc: 'Floors, furniture and fixtures are covered. In pre-1978 homes, work that disturbs paint calls for lead-safe practices.' },
        { title: 'Repair and prime', desc: 'Holes, cracks and stains are patched and spot-primed, with a stain-blocking primer over water marks.' },
        { title: 'Ceilings, then walls, then trim', desc: 'Painting from the top down keeps drips off finished surfaces.' },
        { title: 'Final walkthrough', desc: 'Touch-ups are done while the room is still set up, and tape is pulled before the paint fully cures.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Sheens for Rooms in Older and Newer Homes',
      intro: 'Sheen changes how much a wall shows its flaws.',
      columns: ['Surface', 'Common sheen', 'Why it works', 'Watch for'],
      rows: [
        ['Plaster walls with ripples', 'Flat or matte', 'Hides surface waves in raking light.', 'Scuffs easily in hallways.'],
        ['Drywall living areas', 'Eggshell', 'Wipeable without much glare.', 'Shows poor patching.'],
        ['Kitchens and baths', 'Satin', 'Handles steam and splashes.', 'Needs a clean, dry surface.'],
        ['Trim and doors', 'Semi-gloss', 'Hard film that survives hands and cleaning.', 'Needs light sanding before recoating.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request an Interior Estimate for an Uxbridge Home',
      items: [
        'Note roughly when the house was built, and whether any rooms are additions.',
        'List rooms with stains, cracks or peeling, and any ceiling that has had a leak.',
        'Decide whether trim and doors are included, since that is often half the labor.',
        'Ask how the painter handles pre-1978 paint and what lead-safe steps are used.',
        'Gather the colors or ask for samples painted on a large board.',
        'Plan furniture moves and pets for the days the work will be underway.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Uxbridge house is a former mill cottage. Will painting it differ from a newer home?',
      a: 'Usually yes. Older cottages tend to have plaster walls, thick layers of trim paint and small repairs from many owners, so prep takes more attention than in a drywall house from the 1980s.',
    },
    {
      q: 'Do I need to worry about lead paint in an older Uxbridge house?',
      a: 'If the house predates 1978, it may. EPA’s RRP rule requires lead-safe practices from paid contractors who disturb painted surfaces in those homes, so ask any painter how they comply.',
    },
    {
      q: 'Can plaster cracks be fixed before painting, or will they come back?',
      a: 'They can be repaired, and mesh or setting compound lowers the odds of return. Seasonal movement in old houses means a small hairline can still reappear.',
    },
    {
      q: 'How do I pick a sheen for a room with wavy walls?',
      a: 'Flat or matte hides waves best. Glossier paint highlights every ripple, so save higher sheens for trim, doors and kitchens.',
    },
    {
      q: 'Should the ceilings be painted when I repaint the walls?',
      a: 'Often it is worth it, because a fresh wall next to a yellowed ceiling looks off. Ceilings also take the least extra time to add.',
    },
    {
      q: 'What should I do about a damp basement stairwell or musty corner?',
      a: 'Fix the moisture source first. Paint over damp plaster peels again, so a painter may recommend addressing leaks or humidity before recoating.',
    },
  ],
  links: [
    { label: 'Exterior painting in Uxbridge', href: '/uxbridge/exterior-painting', note: 'Pair indoor work with the siding and trim outside.' },
    { label: 'Cabinet refinishing in Uxbridge', href: '/uxbridge/cabinet-refinishing', note: 'Kitchen cabinets are often done along with the walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on why pre-1978 houses need care.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'General prep and finish advice.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to start.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'uxbridge/exterior-painting',
  title: 'Exterior Painting in Uxbridge, MA: Siding and Trim',
  description:
    'Exterior painting for Uxbridge, MA: valley humidity near the Blackstone, freeze-thaw on clapboard and trim, and the season window for a lasting finish.',
  h1: 'Exterior House Painting in Uxbridge, Massachusetts',
  lede:
    'Siding, trim and porches painted for a town where river-valley dampness meets open, windy ground and a long freeze-thaw winter.',
  intro: [
    'Exterior paint in Uxbridge works under two different climates. In the villages along the Blackstone and Mumford rivers, houses sit low and often shaded, close to water, so mildew and slow drying are the usual enemies. On open rural roads the siding takes more sun and wind, so chalking, fading and cracked caulk show up sooner.',
    'The Blackstone River Valley is also one of the most historic mill landscapes in the state, with Wheelockville, Rogerson’s Village, Ironstone and North Uxbridge among the places where older houses still stand. Those homes carry layers of old paint that make preparation the center of the job. Here is what that looks like in practice.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Year of Weather on Uxbridge Paint',
      intro: 'Timing decides how long an exterior coat lasts.',
      items: [
        { title: 'Snowmelt weeks', text: 'Siding is wet after snowmelt. Good scheduling waits for it to dry and for nights to stay mild.' },
        { title: 'June dry spells', text: 'Warm, dry stretches are the best window for prep, priming and the first topcoat.' },
        { title: 'Late summer humidity', text: 'Valley humidity slows drying and can leave moisture in the film, so morning dew matters.' },
        { title: 'September clear days', text: 'Cool, clear days allow a second coat before nights drop low.' },
        { title: 'Deep-winter inspection weeks', text: 'Freeze-thaw opens cracks that let water in, so winter is for inspection, not painting.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Damp Valleys, Shaded North Walls and Mildew',
      paragraphs: [
        'The Blackstone corridor is low and moist, and mature trees shade many village houses. North-facing and tree-shaded walls stay damp longer, which feeds mildew and slows coating cure. A painter should wash those walls, treat visible growth, and let the surface fully dry before priming.',
        'Where houses sit close to the river or canal land, ground moisture can reach lower courses of siding, sills and porch posts. Those spots rot first. Replace soft wood before painting; paint on rot just seals in the problem.',
        'On the other side, rural lots with open yards see strong sun on south and west walls. Those faces lose gloss first, so they are the best clue to when the whole house is due.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Uxbridge and How Each Is Prepared',
      intro: 'Older and newer houses ask for different prep.',
      columns: ['Siding', 'Typical home', 'Prep focus', 'Common problem'],
      rows: [
        ['Wood clapboard', 'Village cottages and farmhouses', 'Scrape loose paint, sand edges, spot-prime bare wood.', 'Peeling at butt joints and lower courses.'],
        ['Wood shingles', 'Capes and older additions', 'Brush clean, prime, back-brush into gaps.', 'Water wicking into the grain.'],
        ['Vinyl', '1980s to 2000s colonials', 'Wash; paint only if a vinyl-safe color is used.', 'Warping from dark colors.'],
        ['Aluminum', 'Mid-century renovations', 'Remove chalk, prime for metal, paint.', 'Chalking that ruins adhesion.'],
        ['Composite trim', 'Newer builds', 'Light scuff, prime, paint.', 'Fine cracks at joints.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on Uxbridge Houses',
      items: [
        { title: 'Window sills and sash', text: 'Water pools on sills, and sash paint cracks as wood expands and contracts through the seasons.' },
        { title: 'Porch floors and posts', text: 'Horizontal surfaces take rain and snow. Use a porch enamel and seal end grain.' },
        { title: 'Gutter-line fascia', text: 'Overflowing gutters soak fascia boards; fix drainage before painting them.' },
        { title: 'Door thresholds', text: 'Constant wetting and foot traffic wear this strip fastest.' },
        { title: 'Foundation-adjacent siding', text: 'Splash-back from the ground keeps the bottom course damp and dirty.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Own House Before Requesting a Quote',
      items: [
        'Press a screwdriver tip into sills and lower boards; soft wood needs repair.',
        'Look for chalk by rubbing a dark cloth over a sunny wall.',
        'Check caulk lines around windows, doors and trim for gaps.',
        'Photograph the shaded north side, where mildew shows up first.',
        'Note any area where paint peels to bare wood versus peeling only on top.',
        'Ask how and when the house will be washed and dried before coating.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Washing to Final Coat on an Older Exterior',
      steps: [
        { title: 'Wash and treat', desc: 'Dirt, chalk and mildew are cleaned away and the house is left to dry fully.' },
        { title: 'Scrape and sand', desc: 'Loose paint comes off. Pre-1978 houses call for lead-safe handling, so ask how it is contained.' },
        { title: 'Repair wood', desc: 'Rotted trim is replaced or patched and gaps are caulked with an exterior-grade product.' },
        { title: 'Prime bare spots', desc: 'Bare wood and patches get an exterior primer before any topcoat.' },
        { title: 'Two finish coats', desc: 'Two coats of exterior paint, applied in suitable temperatures, give the film its thickness.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Uxbridge?',
      a: 'Generally late spring through early fall, once siding has dried and nights stay above the paint’s minimum temperature. Humid valley mornings are worth planning around.',
    },
    {
      q: 'How do I deal with mildew on my north wall near the river?',
      a: 'The wall should be washed with a mildew-killing solution and allowed to dry completely before priming. Trimming back overhanging branches can also help the wall dry.',
    },
    {
      q: 'Can my Uxbridge painter dry-scrape the old clapboards on a 1920s house?',
      a: 'It needs lead-safe practices. EPA requires paid contractors disturbing paint in pre-1978 housing to be certified, so ask about certification and containment.',
    },
    {
      q: 'Is repainting the vinyl on my 1990s Uxbridge colonial a good idea?',
      a: 'It can, but only with colors close in shade to the original and paint made for vinyl. Dark colors can cause warping.',
    },
    {
      q: 'Why does the paint on my south wall look worse than the rest of the house?',
      a: 'Sun exposure breaks down the film faster, causing fading and chalk. Open rural lots in Uxbridge feel this most on south and west walls.',
    },
    {
      q: 'How long will an exterior paint job last in Uxbridge?',
      a: 'It varies with prep, exposure and the paint used. Sun-baked and damp-shaded walls often age faster than the rest of the house.',
    },
  ],
  links: [
    { label: 'Interior painting in Uxbridge', href: '/uxbridge/interior-painting', note: 'Rooms, trim and plaster repair.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Paint types for freeze-thaw and humidity.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Read before scraping an older house.' },
    { label: 'Uxbridge painting overview', href: '/uxbridge', note: 'All four services in one place.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Submit the form for an on-site look.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'uxbridge/cabinet-refinishing',
  title: 'Cabinet Refinishing in Uxbridge, MA: Kitchens & Baths',
  description:
    'Cabinet refinishing for Uxbridge, MA kitchens: older village layouts, 1980s oak, and when refinishing makes more sense than replacing.',
  h1: 'Kitchen Cabinet Refinishing in Uxbridge, Massachusetts',
  lede:
    'Doors, drawer fronts and frames refinished for the kitchens Uxbridge actually has, from small village galleys to big 1980s open plans.',
  intro: [
    'Kitchens in Uxbridge reflect the town’s mixed age. A mill-village or farmhouse kitchen may be compact, with cabinets added in different decades and walls that are not square. A colonial or ranch built from the 1970s through the 1990s often has solid oak or maple-veneer cabinets in a roomier layout. Both can be refinished, but for different reasons and with different expectations.',
    'Refinishing means keeping the existing boxes and giving them a new, durable finish. It is faster and less disruptive than tearing out a kitchen, and often the right call when the layout works and the cabinets are structurally sound. The sections below explain how to judge your own.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'What Happens to a Cabinet Between Tired and Finished',
      steps: [
        { title: 'Remove doors and hardware', desc: 'Doors and drawer fronts are numbered so each returns to its opening.' },
        { title: 'Deep clean and degrease', desc: 'Cooking residue is the biggest cause of failed adhesion, so it is stripped first.' },
        { title: 'Sand and repair', desc: 'Surfaces are scuffed for grip and dents, gouges and open holes are filled.' },
        { title: 'Prime with a bonding coat', desc: 'A bonding primer holds to glossy factory finishes and stops tannin bleed from oak.' },
        { title: 'Topcoats and cure', desc: 'Thin coats with light sanding between give a smooth film, then a cure period before heavy use.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint the Boxes, Re-Skin the Frames or Start Over',
      intro: 'Which is right depends on condition and layout.',
      columns: ['Option', 'Best when', 'Trade-off', 'Disruption'],
      rows: [
        ['Refinish', 'Boxes are sound and layout works.', 'Cannot change shape or storage.', 'Low; kitchen stays mostly usable.'],
        ['Reface', 'Frames are good and you want new door styles.', 'Costs more than paint.', 'Moderate.'],
        ['Replace', 'Layout fails, boxes are water-damaged or sagging.', 'Highest cost and longest wait.', 'High; demolition and trades.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak Grain, Farmhouse Layouts and What Paint Can and Cannot Hide',
      paragraphs: [
        'Open-grain oak, common in 1980s and 1990s kitchens, keeps its texture under paint unless grain filler is applied. Some owners like the visible grain, others want a smooth modern face. Decide before the job starts, because grain filling adds a step.',
        'In older village homes, kitchens are often small and cabinets run floor to ceiling in odd spots. Refinishing keeps that storage and avoids the cost of rebuilding around uneven walls and old plumbing.',
        'Paint does not fix racked doors, delaminated veneer or sagging shelves. Those repairs come first, and if too many are needed, replacement may be the more honest answer.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Uxbridge Kitchen a Good Refinishing Candidate?',
      items: [
        'Open and close every door; hinges should hold and boxes should not wobble.',
        'Check under the sink for swollen or crumbling particleboard.',
        'Look at drawer boxes and slides; replace them if they no longer glide.',
        'Decide whether you will keep the layout for another ten years.',
        'Choose between smooth paint and visible wood grain.',
        'Confirm the plan for hardware: reuse, relocate or replace.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Finishes and Features Worth Knowing About',
      items: [
        { title: 'Satin and semi-gloss', text: 'These finishes wipe clean after cooking, which matters in busy family kitchens.' },
        { title: 'Two-tone looks', text: 'Dark lowers with lighter uppers are popular and hide scuffs near the floor.' },
        { title: 'Soft-close hardware', text: 'Hinge upgrades can be done during the same job when doors are already off.' },
        { title: 'Steamy-bath vanities', text: 'Moisture-resistant primers and finishes protect vanities in steamy bathrooms.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Project Around Household Life',
      items: [
        { title: 'Weeks before Uxbridge family gatherings', text: 'Doors are off for several days. Avoid dates when you need a full kitchen.' },
        { title: 'Muggy July kitchens', text: 'High humidity slows curing; ventilation and dehumidifying help.' },
        { title: 'Dry heated-house months', text: 'Dry indoor air cures finishes faster, but windows are harder to open for ventilation.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1980s oak cabinets in my Uxbridge house be painted a modern white?',
      a: 'Yes. Oak needs a bonding primer and, if you want a smooth look, grain filler. Without it, the grain texture shows through.',
    },
    {
      q: 'Do refinished cabinets in a busy Uxbridge family kitchen hold up to daily use?',
      a: 'Any finish can chip on corners and edges with hard use. Proper prep and a cured topcoat reduce it, but no cabinet finish is chip-proof.',
    },
    {
      q: 'How long is my kitchen out of service during refinishing?',
      a: 'Doors and drawer fronts are usually off for several days, while boxes stay in place. The painter can give a timeline for your kitchen after seeing it.',
    },
    {
      q: 'Should I repaint the kitchen walls before or after the cabinets are finished?',
      a: 'Usually the walls go first or are touched up after, since cabinet finishes are the most delicate. Agree on the order so the new finish is not scuffed.',
    },
    {
      q: 'My kitchen is in a farmhouse with uneven walls. Is replacing cabinets worth it?',
      a: 'Often not, because new cabinets must be fitted around out-of-square walls and floors. Refinishing keeps the fit that already works.',
    },
    {
      q: 'Does the vanity in our older bathroom need replacing or just a new finish?',
      a: 'Yes, with a moisture-tolerant primer and finish. Water-damaged particleboard should be replaced first.',
    },
  ],
  links: [
    { label: 'Interior painting in Uxbridge', href: '/uxbridge/interior-painting', note: 'Repaint walls and trim to match new cabinets.' },
    { label: 'Cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller look at the decision.' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'Understand sheen choices.' },
    { label: 'Uxbridge painting overview', href: '/uxbridge', note: 'See all services for the town.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos and kitchen details through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'uxbridge/commercial-painting',
  title: 'Commercial Painting in Uxbridge, MA for Local Businesses',
  description:
    'Commercial painting in Uxbridge, MA: village storefronts, converted mill space, offices and shops, scheduled around open hours and customers.',
  h1: 'Commercial Painting for Uxbridge, Massachusetts Businesses',
  lede:
    'Storefronts, offices and mill-style buildings repainted with a plan for staying open, protecting stock and keeping the building looking cared for.',
  intro: [
    'Uxbridge businesses sit in a range of buildings. Village storefronts along Route 16 and around Uxbridge Center, mill-era brick and timber space in North Uxbridge and along the river, and newer one-story plazas and offices out on the main roads each need a different approach. Few of them can close for a week.',
    'This page covers what commercial painting actually involves here: scheduling around customers, prepping brick and old wood, and picking coatings that suit the building. It is written for owners, property managers and landlords who need to understand the job before asking for a free estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around a Working Business',
      paragraphs: [
        'The first question is when the space can be used. A restaurant, retail shop or medical office has quiet hours; a warehouse or manufacturing floor may run shifts. A good plan divides the building into zones, paints one at a time and keeps entries and restrooms available.',
        'Odor and dust matter too. Low-odor coatings, sealed work zones and after-hours painting let customers keep coming. For occupied offices, painting at nights or weekends is common.',
        'Tell the contractor about alarms, sprinklers, security cameras and sensitive equipment so they can be protected and not painted over.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Common to the Blackstone Valley',
      items: [
        { title: 'Mill-era brick', text: 'Old brick needs cleaning and a breathable coating; sealing it too tight can trap moisture.' },
        { title: 'Timber-framed mill space', text: 'Exposed beams and wood floors need careful masking and dust control.' },
        { title: 'Route 16 shop fronts', text: 'Wood trim, signage areas and shop windows get constant weather and street grime.' },
        { title: 'Office and plaza units', text: 'Drywall interiors and metal doors need quick, clean turnaround.' },
        { title: 'Industrial and warehouse space', text: 'Concrete floors, steel and high ceilings call for specialty coatings and lifts.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Commercial Job Begins',
      items: [
        'Define the hours the space can be worked in and the zones that must stay open.',
        'Confirm who approves colors, especially for tenant buildings and landlord leases.',
        'Gather any lease or landlord rules about paint colors and sheens.',
        'Identify sensitive areas: server rooms, food prep, inventory and cash handling.',
        'Ask how floors, fixtures and merchandise will be protected.',
        'Agree on touch-up and walk-through after the main work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on an Occupied Commercial Space',
      steps: [
        { title: 'Survey and scope', desc: 'Surfaces, condition and access are documented so the scope is clear.' },
        { title: 'Phase the building', desc: 'Zones and times are agreed so operations continue.' },
        { title: 'Prep and protect', desc: 'Surfaces are cleaned, patched and primed; fixtures and floors are covered.' },
        { title: 'Coat in sequence', desc: 'Ceilings, walls, then trim and doors, with ventilation running.' },
        { title: 'Close-out', desc: 'Zones are cleaned, reopened and checked off against a punch list.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior and Exterior Coatings for Business Use',
      columns: ['Area', 'Coating focus', 'Why', 'Consideration'],
      rows: [
        ['Customer-facing walls', 'Washable satin or eggshell', 'Handles scuffs and cleaning.', 'Consistent color across zones.'],
        ['Kitchens and prep areas', 'Washable, moisture-tolerant', 'Steam and grease.', 'Check health-code requirements.'],
        ['Exterior trim and doors', 'Durable exterior enamel', 'Weather and heavy use.', 'Schedule for dry weather.'],
        ['Metal and steel', 'Rust-inhibiting primer plus topcoat', 'Prevents corrosion.', 'Needs thorough prep.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Calendar Choices for Uxbridge Storefronts and Plants',
      items: [
        { title: 'Retail slow stretches', text: 'Late winter and early spring tend to be quieter for shops, depending on your trade.' },
        { title: 'Dry-weather storefront painting', text: 'Warm, dry weeks suit storefront and trim painting.' },
        { title: 'Holiday periods', text: 'Avoid wrapping a project into your busiest weeks.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Landlords, Tenants and Who Pays for Repainting',
      paragraphs: [
        'Many Uxbridge commercial spaces are leased, and the lease usually settles who handles painting at move-in and move-out. Before asking for an estimate, read it for clauses on color, sheen and restoring walls, so the scope matches what you are actually responsible for.',
        'Property managers with several units can save effort by painting similar units together and keeping one approved color list. A shared list also prevents the mismatched patches that appear when each tenant picks their own white.',
        'Exterior work on a shared building needs the owner’s sign-off, and signage areas, awnings and railings should be listed in the scope so none are missed.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Uxbridge shop stay open while it is painted?',
      a: 'Often yes, with phased zones and low-odor products. The right plan depends on your layout and customer traffic.',
    },
    {
      q: 'What if my building is a converted mill with old brick?',
      a: 'Brick should be cleaned and checked for moisture. Breathable coatings are generally preferred over film-forming paints that can trap water.',
    },
    {
      q: 'Who decides the colors if I rent my space?',
      a: 'Check your lease first. Many landlords set rules for colors and finishes, so get written approval before work starts.',
    },
    {
      q: 'Can painting be done after hours?',
      a: 'Yes, nights and weekends are common for occupied buildings. Ask how noise, odor and security are handled.',
    },
    {
      q: 'How do I line up two commercial quotes for my Uxbridge building?',
      a: 'Compare scope, prep, number of coats and scheduling, not only totals. Vague scopes make quotes hard to compare.',
    },
  ],
  links: [
    { label: 'Exterior painting in Uxbridge', href: '/uxbridge/exterior-painting', note: 'Siding and trim for building exteriors.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning guidance for owners.' },
    { label: 'Worcester commercial painting', href: '/worcester/commercial-painting', note: 'For businesses with a second location in Worcester.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your building and hours in the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const uxbridgePages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const uxbridgeHub: LocalPage = {
  key: 'uxbridge',
  title: 'Painting Services in Uxbridge, MA',
  description:
    'Painting in Uxbridge, MA: interior, exterior, cabinet refinishing and commercial work shaped by Blackstone Valley mill villages and newer rural homes.',
  h1: 'Painters Serving Uxbridge, Massachusetts',
  lede:
    'A town where mill-village cottages and 1980s colonials sit a few miles apart needs painting plans that fit each house.',
  intro: [
    'Uxbridge is a Worcester County town in the Blackstone River Valley, with a zip code of 01569 and a landscape shaped by the river, the Mumford River and the old Blackstone Canal. Its National Register listings include the Rivulet Mill Complex, Wheelockville District, Rogerson’s Village and Ironstone Mill Housing, which tells you how much old building stock is still in use.',
    'Mass Painters Pro serves Massachusetts, and this page is the starting point for painting in Uxbridge. It explains how the town’s housing and weather affect paint, then points you to the page for each service.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town of Mill Villages and Open Back Roads',
      paragraphs: [
        'Uxbridge grew around its water. The Blackstone River powered mills, and the villages that formed around them, including Wheelockville and North Uxbridge, still hold worker cottages and mill buildings. Away from the river, homes are more spread out and mostly newer.',
        'Sources put the median build year anywhere from the late 1970s to the late 1980s, while one data set shows about 31% of homes dating to 1939 or earlier. In practical terms, painters here see both century-old wood and modern drywall within a short drive.',
        'Main routes through town include Route 16, Route 122 and Route 146, which also shape where commercial buildings cluster. The Blackstone River and Canal Heritage State Park, with its visitor center on Oak Street, is a reminder that much of the town’s character comes from the corridor itself, and that homes near it live with its moisture.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Four Local Angles',
      items: [
        { title: 'Behind old plaster', text: 'Plaster repair, trim prep and lead-safe handling. See interior painting.' },
        { title: 'Siding beside the river', text: 'Mildew, shaded walls and freeze-thaw. See exterior painting.' },
        { title: 'Kitchens with history', text: 'Refinish or replace in village and subdivision kitchens. See cabinet refinishing.' },
        { title: 'Working buildings', text: 'Occupied storefronts and mill-style space. See commercial painting.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Village Houses and Rural Houses Side by Side',
      columns: ['Question', 'Mill-village home', 'Rural-road home'],
      rows: [
        ['Typical age', 'Often before 1940.', 'Often 1970s onward.'],
        ['Walls', 'Plaster over lath, many patches.', 'Drywall with texture.'],
        ['Main weather risk', 'Valley damp and shade.', 'Sun, wind and freeze-thaw.'],
        ['Lead-safe rules', 'Very likely to apply.', 'Depends on year built.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why the Year Built Comes Up in Every Conversation',
      paragraphs: [
        'Lead-safe rules hinge on whether a building went up before 1978, so a good first answer to any estimate request is the construction date. In Uxbridge that date varies enormously from one street to the next, and a house with an old section and a newer addition can fall on both sides of the line.',
        'The interior painting page for the town covers the federal rule in detail. Here, the point is simply to have the year ready, along with any history of past repainting, because both shape how much prep a surface needs.',
        'Commercial owners should ask the same question about older storefronts and former mill space. A building that has housed several tenants over the decades usually carries many coats, and the scope should account for that.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting From Question to Estimate',
      steps: [
        { title: 'Describe the property', desc: 'Note the year built, rooms or surfaces, and any known damage.' },
        { title: 'Submit the online form', desc: 'The site is form and chat based, so you can send details at any hour.' },
        { title: 'Review the scope', desc: 'Check that prep, coats and timing are written down clearly.' },
        { title: 'Pick a window', desc: 'Interior work is flexible; exterior work needs the right weather.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Painter in Town',
      items: [
        'How will prep differ for plaster and drywall rooms?',
        'What lead-safe practices apply to a pre-1978 house?',
        'How is moisture on shaded or river-side walls handled?',
        'What happens if rot is found under old paint?',
        'How will furniture, floors and landscaping be protected?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are offered for Uxbridge properties?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting, each with its own page for Uxbridge.',
    },
    {
      q: 'Which villages in Uxbridge have the oldest houses?',
      a: 'The Wheelockville District, Rogerson’s Village and areas near the old mills in North Uxbridge are among the best-known historic areas, though old houses appear elsewhere too.',
    },
    {
      q: 'How do I ask for an estimate for my Uxbridge home?',
      a: 'Use the online form on the site. Include the address, year built and the work you want.',
    },
    {
      q: 'Is it worth repainting a house in one of the historic village areas?',
      a: 'Fresh paint protects old wood from water, which is the main threat to century-old siding and trim. Prep matters most, so ask how old paint is handled.',
    },
    {
      q: 'Does the Blackstone River affect exterior paint?',
      a: 'Houses in the low, damp river valley often stay wetter and shadier, which encourages mildew and slows drying.',
    },
    {
      q: 'Which should come first for an Uxbridge house, the outside or the inside?',
      a: 'Exterior work depends on weather, so it often goes first in season. Interior work can fill the colder months.',
    },
  ],
  links: [
    { label: 'Interior painting in Uxbridge', href: '/uxbridge/interior-painting', note: 'Rooms, trim and plaster.' },
    { label: 'Exterior painting in Uxbridge', href: '/uxbridge/exterior-painting', note: 'Siding and weather.' },
    { label: 'Cabinet refinishing in Uxbridge', href: '/uxbridge/cabinet-refinishing', note: 'Kitchens and vanities.' },
    { label: 'Commercial painting in Uxbridge', href: '/uxbridge/commercial-painting', note: 'Shops, offices and mill space.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the form.' },
  ],
};
