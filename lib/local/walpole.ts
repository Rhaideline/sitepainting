import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WALPOLE, MA — research sheet.
 *
 * Sources consulted: Wikipedia "Walpole, Massachusetts" (ZIP codes 02081, 02032
 * East Walpole, 02071 South Walpole; 21.0 sq mi total; 2020 population 26,384;
 * settled 1659, incorporated 1724; Neponset River mills; Bird Company complex in
 * East Walpole, closed 1980, housing on part of the site; Francis William Bird
 * Park, 89 acres, created 1925, designed by John Nolen; Walpole Town Forest;
 * MBTA Franklin/Foxboro Line station; Plimptonville station closed 2020; Route 27
 * and East Street; Lewis house run by the Walpole Historical Society) and the
 * EPA Renovation, Repair and Painting program page (opened). The town site and
 * the MHC survey refused or did not expose a local historic-district paint rule,
 * so none is listed. No housing-age statistics could be verified, so none are given.
 */

const EPA_INT: PermitFact = {
  authority: 'EPA Renovation, Repair and Painting Rule (interior work)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'EPA says anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, with workers trained in lead-safe work practices.',
    'The agency notes that approximately three-quarters of US homes built before 1978 still contain some lead-based paint, and that surfaces with friction, such as doors and window sills, shed the most chips and dust.',
    'In general the rule does not cover a homeowner working on their own pre-1978 home, but it does cover anyone who rents out all or part of the home, runs a childcare center there, or buys, renovates and sells for profit.',
    'EPA recommends that owners hire a lead-safe certified contractor, and it lists Massachusetts among the states authorized to run their own program.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'EPA Renovation, Repair and Painting Rule (exterior work)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'Any renovation, repair or painting project in a pre-1978 home that contains lead-based paint can, in EPA’s words, easily create dangerous lead dust, and that includes scraping siding, trim and porch parts outdoors.',
    'The agency says paint that is not maintained can deteriorate, peel, chip or crack, and that is when old lead paint becomes a hazard.',
    'Paid contractors must be certified; owners doing their own work are generally exempt unless the property is a rental, a home childcare, or a flip.',
    'Massachusetts is one of the states EPA has authorized to operate its own version of the rule, so confirm the state program’s details with a contractor you hire.',
  ],
};

export const walpoleProfile: CityProfile = {
  slug: 'walpole',
  county: 'Norfolk County',
  zips: ['02081 (Walpole)', '02032 (East Walpole)', '02071 (South Walpole)'],
  areas: ['Walpole Center', 'East Walpole', 'South Walpole', 'Plimptonville'],
  housing:
    'Walpole was settled in 1659, incorporated in 1724 and grew after the Revolutionary War, with mills multiplying along the Neponset River from about 1860. That leaves a mix of mill-era village houses in East Walpole and around the center, older farmhouses and a Lewis family house kept by the Walpole Historical Society, and newer subdivisions built as the town grew to more than 26,000 residents. Part of the old Bird Company mill site in East Walpole now holds housing. No reliable breakdown of homes by decade was found, so this sheet makes no claim about percentages.',
  ground:
    'The Neponset River runs through town and fed its mills; School Meadow Brook joins it near what is now the Walpole Town Forest. The town covers 21.0 square miles, of which about half a square mile is water. Homes close to river, brook and pond land see more damp air and shade, which shows up as mildew on north-facing siding and slow-drying trim.',
  landmarks: [
    'Francis William Bird Park, East Walpole (89 acres, created 1925, designed by John Nolen)',
    'Neponset River and the former Bird Company mill complex',
    'Walpole Town Forest',
    'Walpole Historical Society and the Lewis house',
    'Union Congregational Church (est. 1877)',
    'Norfolk County Agricultural High School',
  ],
  roads: ['Route 27', 'East Street', 'Main Street', 'North Street'],
  permits: [EPA_INT, EPA_EXT],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'walpole/interior-painting',
  title: 'Interior Painting in Walpole, MA | Mass Painters Pro',
  description:
    'Interior painting for Walpole, MA homes: mill-era village houses, older colonials and newer subdivisions, with lead-safe prep where the house calls for it.',
  h1: 'Interior Painting for Walpole, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted around how Walpole houses were really built, from East Walpole mill-village homes to later subdivision colonials.',
  intro: [
    'A Walpole house rarely has one story. The town was settled in 1659, took off after the Revolutionary War, and filled in around the Neponset River mills through the 1800s before spreading into newer streets. Painting the inside of one of these homes means reading what is under the current coat before choosing a brush: old oil trim, plaster that has been patched for decades, or drywall that went up in a hurry.',
    'This page is about the inside work only. It covers what to expect room by room, where lead-safe handling matters, how to compare finishes, and what to ask before a painter starts. If you want to see how the exterior side differs, that has its own page linked below.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Three Kinds of Walpole Interiors and What Each Needs',
      intro: 'The age of the house, more than its size, decides how the prep goes.',
      items: [
        {
          title: 'Mill-village and center houses',
          text: 'Homes in East Walpole and around Walpole Center date from the era when the Neponset mills drew workers into town. Expect layered paint on window casings, baseboards and stair parts, plaster walls with old cracks, and trim that has been painted many times and lost its crisp edges.',
        },
        {
          title: 'Older farmhouses and capes',
          text: 'Wide floorboards, uneven walls and out-of-square door frames are normal here. Painters often have to caulk gaps that a straight line would not hide, and decide whether a sagging ceiling plaster needs a skim coat or only a stain-blocking primer.',
        },
        {
          title: 'Newer subdivision colonials',
          text: 'Drywall interiors with builder-grade flat paint scuff easily. The usual job here is a refresh of two-story foyers, open kitchens and family rooms, with attention to cutting clean lines at tall ceilings and along stair rails.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Layers Before the First Coat',
      paragraphs: [
        'On older Walpole trim, the problem is seldom the top coat. It is the glossy oil layers below that never bonded well to anything sanded over them. A painter who rolls latex straight onto that surface will see it lift at the corners within a season. Scuff-sanding, cleaning off hand oils and kitchen grease, and choosing a bonding primer is what keeps a repaint from chipping at the first door slam.',
        'Plaster is the other variable. Hairline cracks that follow lath lines will come back if they are only filled with paint-thick patching. Fiberglass mesh tape or a flexible patching compound handles the movement. Ask your painter which method they use on the ceilings and why, because the answer tells you how they think about repairs.',
        'Houses near the river, brooks and ponds can carry more indoor humidity in summer. Bathrooms and basements without good ventilation grow mildew on paint no matter how it was applied, so a mildew-resistant bathroom paint and a working fan matter more than the color.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Walpole Homes',
      intro:
        'Many Walpole houses were built well before 1978. Federal law sets rules for paid painters who disturb paint in those homes.',
      permit: EPA_INT,
    },
    {
      kind: 'compare',
      heading: 'Sheens for Walpole Rooms, Compared',
      intro: 'The same color looks different in each sheen. These are general guidelines, not product claims.',
      columns: ['Sheen', 'Where it fits', 'Watch out for'],
      rows: [
        ['Flat or matte', 'Ceilings and low-traffic bedrooms', 'Marks easily; hard to scrub in hallways'],
        ['Eggshell or satin', 'Living rooms, kitchens and family rooms', 'Shows roller marks if the wall is badly patched'],
        ['Semi-gloss', 'Trim, doors and window casings, including old oil trim after priming', 'Highlights every dent and brush stroke, so prep must be thorough'],
        ['Mildew-resistant bathroom paint', 'Baths and laundry rooms', 'Still needs an exhaust fan to work properly'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Painted, From Furniture to Final Coat',
      steps: [
        { title: 'Walk the room together', desc: 'Point out dents, stains and cracks. A good estimate starts with a walkthrough and a list, not just square footage.' },
        { title: 'Protect and prep', desc: 'Furniture is moved or covered, floors are masked, outlets removed, and surfaces cleaned and sanded as the paint layers require.' },
        { title: 'Prime where needed', desc: 'Stains, bare patches and glossy oil trim get a primer matched to the problem before any color goes on.' },
        { title: 'Cut in, then roll', desc: 'Ceilings first, then walls, then trim, with the edges cut in before rolling so lap marks stay low.' },
        { title: 'Walk the finish', desc: 'You inspect in daylight and in lamp light, and touch-ups happen before the masking comes off.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before You Sign Off on an Interior Job',
      items: [
        'Was the house built before 1978, and if so how will lead-safe work practices be handled?',
        'Which rooms include ceilings and which include closets, and is trim priced separately?',
        'What patching method is used on cracked plaster?',
        'Who moves the furniture, and who is responsible for the walls behind it?',
        'How are fumes managed in a closed house during colder months?',
        'What is the plan for color samples on the actual wall before a full room is painted?',
      ],
    },
  ],
  faqs: [
    { q: 'My Walpole house is a mill-era home. Does the paint on the trim need special handling?', a: 'It can. Older trim often has many coats, including glossy oil layers that new latex does not grip. Painters usually scuff, clean and prime it, and in a pre-1978 house they also have to follow lead-safe rules.' },
    { q: 'Do I need a lead-certified painter for a bedroom repaint?', a: 'EPA’s rule applies to paid work that disturbs painted surfaces in homes built before 1978. If your house is older than that and you are hiring a contractor, ask to see their certification before work starts.' },
    { q: 'What causes the cracks that keep returning on my plaster ceilings?', a: 'Plaster moves with seasonal humidity and with the house. Patching with a flexible compound or mesh tape handles movement better than filler alone. A fresh coat of paint will not stop it on its own.' },
    { q: 'Can I paint my basement walls in a house near the Neponset River?', a: 'You can, but moisture comes first. If the wall is damp or has efflorescence, a dehumidifier and a masonry-appropriate primer are the usual starting point, because paint alone will peel off a wet surface.' },
    { q: 'How do I pick between satin and semi-gloss on old window casings?', a: 'Semi-gloss is common because it wipes clean, but it shows flaws. If the casings are worn or uneven, satin hides imperfections better. A test patch in the room’s own light settles it.' },
    { q: 'What should be done to protect floors in a house with original wide-plank boards?', a: 'Use breathable floor protection, tape rated for delicate surfaces, and avoid dragging furniture. Ask the painter how they will mask boards that already have gaps between them.' },
  ],
  links: [
    { label: 'exterior painting in Walpole', href: '/walpole/exterior-painting', note: 'The outside half of the same house, with the river-climate angle.' },
    { label: 'refinishing your Walpole kitchen cabinets', href: '/walpole/cabinet-refinishing', note: 'Often scheduled alongside an interior repaint.' },
    { label: 'lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading before you start sanding anything.' },
    { label: 'request a free estimate', href: '/contact', note: 'The online form is the way to reach us.' },
  ],
};

const exterior: LocalPage = {
  key: 'walpole/exterior-painting',
  title: 'Exterior House Painting in Walpole, MA',
  description:
    'Exterior painting in Walpole, MA: clapboard, shingle and trim work shaped by Neponset River damp, shade and freeze-thaw, with realistic season windows.',
  h1: 'Exterior House Painting in Walpole, Massachusetts',
  lede:
    'Siding, trim and porches prepared for river-valley damp, tree shade and New England freeze-thaw, then painted in the weather windows that actually hold.',
  intro: [
    'Walpole sits about 18 miles south of Boston, with the Neponset River running through the middle of town and School Meadow Brook feeding into it near the Town Forest. About half a square mile of the town is water. That matters on a ladder: houses near the river, brooks and ponds sit in damper air, and tree cover around them keeps north walls wet well after a rain.',
    'This page covers the outside of the house only: how moisture, shade and winter wear down paint here, what the prep needs to look like, and how to schedule around the calendar. For inside rooms, see the interior page linked at the bottom.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting Walpole Exteriors',
      intro: 'Paint needs dry surfaces and moderate temperatures. Here is how the year usually breaks down.',
      items: [
        { title: 'Once the siding has dried out', text: 'Siding has dried from winter and mildew has been washed off. Good conditions return, but pollen and sudden showers can interrupt, so schedules need slack.' },
        { title: 'Hot July sun on Walpole south walls', text: 'Long days help, but surfaces in direct sun can get hot enough to flash-dry paint. Painters often work around the house with the sun, starting in shade.' },
        { title: 'The September-to-October stretch', text: 'Cooler nights, lower humidity and stable days make this a favorite window. Dew is the thing to watch: wet morning siding delays the start.' },
        { title: 'When labels say too cold', text: 'Most exterior coatings have minimum temperature limits printed on the label. Winter is a time for estimates, color decisions and interior work.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Neponset River Damp Shortens a Paint Job’s Life',
      paragraphs: [
        'The Neponset powered the mills that built Walpole, and the valley it runs through is still a damp place. Houses in East Walpole and near brook corridors see slower drying after rain and more morning dew. Mildew and algae show up as gray or green streaks on shaded siding, usually on the north side first.',
        'When mildew is painted over rather than treated, it grows through the new film. The usual process is to wash with a cleaning solution suited to the surface, let the siding dry fully, and only then scrape and prime. Rushing that sequence is the most common reason a repaint looks worn after a couple of seasons.',
        'Freeze-thaw adds a second stress. Water gets behind failing caulk or a bare edge of clapboard, freezes, and pushes the paint film off. Fixing the entry points, such as window sills, butt joints and trim ends, matters as much as the paint itself.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint Outdoors: The Federal Lead Rule',
      intro: 'Exterior scraping on a pre-1978 Walpole house is regulated work when someone is paid to do it.',
      permit: EPA_EXT,
    },
    {
      kind: 'cards',
      heading: 'Siding Types You See Around Walpole and How They Fail',
      items: [
        { title: 'Wood clapboard', text: 'Common on older village and center houses. It fails at butt joints, lower courses near the ground and where gutters overflow. Boards that cup need to be re-nailed or replaced, not just painted.' },
        { title: 'Cedar shingles', text: 'Often used on capes and gables. They absorb stain and paint unevenly and can need a penetrating coating rather than a film. Spraying and back-brushing is the common method.' },
        { title: 'Vinyl and aluminum', text: 'Usually not painted, but trim, doors, shutters and soffits around them are. Painting vinyl itself is a separate decision with color limits worth discussing.' },
        { title: 'Composite and fiber-cement trim', text: 'Does not rot, but still needs a compatible primer and fully sealed cut ends.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Own House Before You Get an Estimate',
      items: [
        'Look at the bottom courses of siding for soft spots or dark stains.',
        'Check window sills and the joint where trim meets siding for open caulk.',
        'Note which wall stays shaded and wet; that one gets the extra washing.',
        'Count how many layers of old paint show on a chipped edge.',
        'Look at gutters and downspouts for overflow marks on the wall below.',
        'Confirm whether the house was built before 1978.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Pressure Wash to Final Caulk Line',
      steps: [
        { title: 'Wash and let dry', desc: 'Loose paint, dirt and mildew come off first, and siding dries before anything else happens.' },
        { title: 'Scrape, sand, repair', desc: 'Failed paint is removed to a sound edge; rotted boards and trim are replaced or consolidated.' },
        { title: 'Spot-prime bare wood', desc: 'Raw patches get primer so the finish coat does not flash or absorb unevenly.' },
        { title: 'Caulk the joints that move', desc: 'Flexible exterior caulk goes into joints that open and close with the seasons.' },
        { title: 'Two finish coats', desc: 'Two coats in the right weather give a film thickness that stands up to rain and snow.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Brush, Roller and Sprayer on Walpole Siding',
      columns: ['Method', 'Best for', 'Trade-off'],
      rows: [
        ['Brush', 'Trim, windows, door edges', 'Slower, but works paint into cracks'],
        ['Roller', 'Flat siding and smooth boards', 'Needs care to avoid lap marks'],
        ['Sprayer with back-brushing', 'Shingles and rough textures', 'Needs masking, and wind limits when it can be done'],
      ],
    },
  ],
  faqs: [
    { q: 'How often does a house near the Neponset River need repainting?', a: 'There is no single answer. Shade, wetness, exposure and prep quality all matter. Walls that stay damp usually fade or mildew sooner than sunny ones, so judge by what you see on the north side.' },
    { q: 'Is there a paint color rule in Walpole Center?', a: 'We could not confirm a local historic-district paint rule for Walpole, so check with the town’s Historical Commission or building office if your house is old or in a village area before settling on a color change.' },
    { q: 'Can the mildew on my shaded siding be painted over?', a: 'It can be, but it will return through the new coat. Cleaning it off with a siding-safe wash and letting the wall dry first is the standard approach.' },
    { q: 'When is it too cold for exterior paint in Walpole?', a: 'The paint label sets the limit, and surface temperature matters as well as air temperature. In practice that means avoiding late fall mornings and winter, and checking the forecast for several days.' },
    { q: 'Is it worth swapping out soft trim boards before repainting?', a: 'Yes. Paint over soft wood fails quickly. Replacing the rotted section, priming all faces and sealing the ends is more durable than filler alone.' },
    { q: 'Does an older Walpole house automatically have lead paint?', a: 'Not automatically, but EPA says roughly three-quarters of US homes built before 1978 still contain some. Testing or assuming lead and working safely is the careful approach.' },
  ],
  links: [
    { label: 'interior painting in Walpole', href: '/walpole/interior-painting', note: 'The inside rooms and trim side of the same house.' },
    { label: 'best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Material choices for freeze-thaw and humidity.' },
    { label: 'exterior painting in Needham', href: '/needham/exterior-painting', note: 'A neighboring-region comparison page.' },
    { label: 'request a free estimate', href: '/contact', note: 'Use the online form to start.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'walpole/cabinet-refinishing',
  title: 'Cabinet Refinishing in Walpole, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Walpole, MA: how to judge if your doors and frames are worth refinishing, which finish fits, and what the process involves.',
  h1: 'Kitchen Cabinet Refinishing in Walpole, Massachusetts',
  lede:
    'A practical guide to refinishing instead of replacing, for Walpole kitchens built in several different decades.',
  intro: [
    'Kitchens in Walpole come from different periods. Mill-era village houses in East Walpole and near the center often have a small kitchen that was added to or reworked later. Newer subdivision homes have open plans with long runs of builder-grade cabinetry. The cabinet question is similar in both: is the box still sound, and is the finish the only thing that has failed?',
    'This page walks through that decision, the finishes that suit different cabinet materials, and what happens during the work. It also covers questions specific to older homes, where the paint on old cabinets may contain lead.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Deciding in Your Own Kitchen: Refinish, Reface or Replace',
      intro: 'Work through these in order. Most cabinets are settled by the first two.',
      steps: [
        { title: 'Check the boxes', desc: 'Open the doors and look inside. Solid, square frames with no swollen particleboard around the sink are good candidates for refinishing.' },
        { title: 'Check the doors', desc: 'Warped, cracked or water-damaged doors may need replacing even if the frames stay.' },
        { title: 'Check the layout', desc: 'If the work triangle is wrong or an appliance is moving, replacement may make more sense than a new finish.' },
        { title: 'Check the hardware', desc: 'Old hinges and pulls can be replaced as part of the job, but unusual drilled holes affect the options.' },
        { title: 'Decide on the finish', desc: 'Pick between painted, stained or glazed looks based on the wood or board underneath.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Cabinet Materials and How They Take a New Finish',
      columns: ['Material', 'Prep needed', 'Typical result'],
      rows: [
        ['Solid oak or maple', 'Degrease, sand, fill grain if a smooth look is wanted', 'Durable painted or stained finish; oak grain shows through paint unless filled'],
        ['Thermofoil or laminate', 'Special bonding primer; edges must be sound', 'Works only if the surface is not peeling'],
        ['MDF doors', 'Seal the edges carefully', 'Smooth paint finish, but water damage cannot be repaired by painting'],
        ['Older painted cabinets', 'Test for lead in pre-1978 homes, then scuff and prime', 'Often the easiest to renew if the existing paint is sound'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What the Old Finish on a Walpole Cabinet Is Hiding',
      paragraphs: [
        'Cabinets in older Walpole houses have often been painted several times, with the most grease collecting around the stove and near the handles. That film has to come off or be thoroughly de-glossed, or the new coat will peel in sheets. Kitchen cleaners that leave residue are a common culprit.',
        'In a house built before 1978, the old paint may contain lead. EPA says approximately three-quarters of US homes from that era still have some lead-based paint somewhere. Sanding cabinet doors is exactly the type of work that can put dust in the air, so ask whether the painter follows lead-safe practices.',
        'Kitchens near the Neponset corridor can also be humid in summer. Doors and frames near the dishwasher and sink expand and contract, so the finish should be a durable cabinet-grade coating rather than ordinary wall paint.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the Doors Come Off the Hinges',
      items: [
        'Empty the cabinets and decide where the contents will live.',
        'Label doors and drawers in a way that survives sanding.',
        'Decide whether to keep or replace hinges and pulls.',
        'Confirm whether the work happens on site or the doors go to a shop.',
        'Plan around ventilation, because finish fumes carry through a house.',
        'Decide on a sheen: satin hides fingerprints better than gloss.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Cabinet Problems in Walpole Homes',
      items: [
        { title: 'Yellowed or sticky doors', text: 'Often old finish plus grease. Needs degreasing and a bonding primer.' },
        { title: 'Lifting thermofoil edges', text: 'Typically cannot be fixed by painting over; replacement doors are usually the answer.' },
        { title: 'Swollen sink base', text: 'A sign of water damage in the box. Repair or replace the base before refinishing anything else.' },
        { title: 'Dated style with sound construction', text: 'The best case for refinishing: structure stays, appearance changes.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When in the Year to Schedule a Kitchen Refinish',
      items: [
        { title: 'Mild months with open windows', text: 'Windows can be opened for ventilation while coatings cure.' },
        { title: 'Humid weeks near the river', text: 'High humidity can slow curing, so a dehumidifier or air conditioning helps.' },
        { title: 'Closed-house cold season', text: 'The house stays closed, so choose low-odor finishes and plan for a temporary kitchen.' },
      ],
    },
  ],
  faqs: [
    { q: 'Will refinishing work on my 1990s Walpole oak cabinets?', a: 'Often yes. Solid oak takes paint or stain well when prepped properly. The grain will show through paint unless it is filled, so decide whether you want that texture.' },
    { q: 'Can I keep my kitchen usable while cabinets are being refinished?', a: 'Usually partly. Doors are often removed and finished separately, but the stretches without doors, and the cure time, mean planning for limited use.' },
    { q: 'How do I know if my old cabinets contain lead paint?', a: 'In a pre-1978 house, assume it may. Home test kits and lab tests exist. A contractor working in that kind of house for pay should follow lead-safe practices either way.' },
    { q: 'Is it worth refinishing cabinets that have water damage under the sink?', a: 'Not until the damage is repaired. Swollen particleboard will not hold paint, and the cause of the moisture needs fixing first.' },
    { q: 'What is the difference between refinishing and refacing?', a: 'Refinishing puts a new coating on existing doors and boxes. Refacing replaces doors and covers the frames with veneer. Which is better depends on how sound the doors are.' },
  ],
  links: [
    { label: 'kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer cost-neutral comparison of the two routes.' },
    { label: 'interior painting in Walpole', href: '/walpole/interior-painting', note: 'Walls and trim around the new cabinets.' },
    { label: 'cabinet refinishing in Wellesley', href: '/wellesley/cabinet-refinishing', note: 'See how another town’s kitchens differ.' },
    { label: 'request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'walpole/commercial-painting',
  title: 'Commercial Painting in Walpole, MA Businesses',
  description:
    'Commercial painting for Walpole, MA offices, shops, schools and light-industrial space, planned around open hours, tenants and neighboring uses.',
  h1: 'Commercial Painting for Walpole, Massachusetts Properties',
  lede:
    'Scheduling-first painting for Walpole storefronts, offices, institutions and industrial buildings that cannot simply close for a week.',
  intro: [
    'Business property in Walpole is not one thing. There is the downtown around Walpole Center and the commuter rail station, village business blocks in East Walpole, institutional buildings such as schools and churches, and former mill ground along the Neponset where industry once ran at scale. Each type has a different relationship with painters and with the people who use the building.',
    'This page is for property owners, tenants and managers. It explains how occupied-space painting is planned, what questions to put to a contractor, and how different building types change the work.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around People Instead of Emptying the Building',
      paragraphs: [
        'The first question on any commercial job is not the color. It is who is in the building and when. A retail shop near Walpole Center may need work done after closing and before opening. An office may prefer weekends. A school or church has its own calendar of events. The schedule is built around those windows.',
        'Phasing is the usual method. Instead of painting a whole floor at once, work moves zone by zone, with each zone cleared, masked, painted and returned to use before the next begins. That keeps the building open while limiting how much is disrupted at any time.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in Writing Before Work Begins',
      items: [
        'Which zones are painted when, and when each returns to use.',
        'Who covers or moves fixtures, displays and equipment.',
        'How odors are controlled in spaces shared with other tenants.',
        'Whether low-odor or fast-curing coatings are specified for sensitive spaces.',
        'How access, parking and loading are handled.',
        'Who signs off on each zone before masking comes off.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Walpole and How They Change the Job',
      items: [
        { title: 'Storefronts and downtown blocks', text: 'Visible from the street, so exterior trim, signage areas and doors carry the most weight. Interior work happens off-hours.' },
        { title: 'Quiet professional suites', text: 'Quiet work matters. Painters often work evenings, and cubicle or furniture moves are planned in advance.' },
        { title: 'Schools, churches and halls', text: 'Calendar-driven work, often during school breaks, with durable scrubbable coatings in corridors.' },
        { title: 'Light industrial and former mill space', text: 'High ceilings, masonry and metal need different prep and often equipment like lifts.' },
        { title: 'Mixed-use buildings', text: 'Apartments above shops can trigger the pre-1978 lead rule on residential parts.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'A Commercial Job From Site Walk to Closeout',
      steps: [
        { title: 'Walk the site during operating hours', desc: 'You see traffic patterns and busy times that a quiet walkthrough would miss.' },
        { title: 'Agree zones and hours', desc: 'The plan is written down by area, with start and end times.' },
        { title: 'Prep after hours', desc: 'Masking, patching and sanding are done when the fewest people are around.' },
        { title: 'Coat and cure', desc: 'Primers and finishes go on with attention to cure time before the zone is used.' },
        { title: 'Inspect and hand back', desc: 'A punch list is walked and closed zone by zone.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Walpole Commercial Surface',
      columns: ['Surface', 'Typical choice', 'Why'],
      rows: [
        ['Corridors and lobbies', 'Durable satin or eggshell', 'Takes scrubbing without showing wear'],
        ['Restrooms and kitchens', 'Moisture-resistant semi-gloss', 'Resists steam and cleaning chemicals'],
        ['Exterior masonry', 'Breathable masonry coating', 'Lets moisture out of the wall'],
        ['Metal doors and railings', 'Rust-inhibiting primer and enamel', 'Holds up to weather and hand traffic'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Timing for Walpole Commercial Properties',
      items: [
        { title: 'School-year spring for storefront exteriors', text: 'Exterior work starts as temperatures stabilize; schools are busy, so interior plans work around them.' },
        { title: 'Summer break for institutions', text: 'School breaks open up institutional buildings for interior work.' },
        { title: 'Pre-holiday fall push for retail', text: 'A second exterior window before cold weather, with retail concerned about holiday traffic.' },
        { title: 'Slow-season interior work in cold months', text: 'Interior work in slower retail seasons, with heating and ventilation to manage.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can my Walpole shop stay open while it is being painted?', a: 'Often it can, with work phased by area or done after hours. The right approach depends on the layout and how much of the space customers use.' },
    { q: 'How do I keep paint odors away from neighboring tenants?', a: 'Ask for low-odor products, local ventilation and a plan to seal off the work zone. Timing the work after neighbors leave also helps.' },
    { q: 'Does lead paint law apply to commercial buildings?', a: 'EPA’s rule applies to housing and child-occupied facilities built before 1978, not to every commercial building. A building with apartments or a daycare may be covered.' },
    { q: 'Who decides the schedule for a school or church repaint?', a: 'The building’s managers do, usually around breaks and events. A good plan gives dates by zone and a contingency for delays.' },
    { q: 'What should a commercial estimate include in writing?', a: 'Scope by area, surface prep, coatings, hours of work, and who handles furniture and fixtures. Get these before approving anything.' },
  ],
  links: [
    { label: 'commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Checklist-style advice for owners.' },
    { label: 'exterior painting in Walpole', href: '/walpole/exterior-painting', note: 'How weather affects storefront and building exteriors.' },
    { label: 'commercial painting in Needham', href: '/needham/commercial-painting', note: 'Another nearby business district.' },
    { label: 'request a free estimate', href: '/contact', note: 'Send details through the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const walpoleHub: LocalPage = {
  key: 'walpole',
  title: 'Painting Contractor in Walpole, MA | Mass Painters Pro',
  description:
    'Painting in Walpole, MA: interior, exterior, cabinet refinishing and commercial work, with notes on villages, river damp and older housing.',
  h1: 'Painting Services in Walpole, Massachusetts',
  lede:
    'What painting looks like across Walpole Center, East Walpole and South Walpole, with a guide to which service fits your situation.',
  intro: [
    'Walpole is a town of about 26,000 people in Norfolk County, roughly 18 miles south of downtown Boston. It has three ZIP codes, 02081, 02032 for East Walpole and 02071 for South Walpole, and a layout that includes a downtown, mill villages along the Neponset River, and newer streets that came with later growth.',
    'Painting needs differ across that map. This page gives the overview and points to the four service pages. Each service page covers its own angle in detail.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'How Walpole’s History Shows Up on Its Walls',
      paragraphs: [
        'Walpole was settled in 1659 and incorporated in 1724, and it grew after the Revolutionary War. By 1860 mills were rising along the Neponset River, producing cotton, lumber and paper. The largest was the Bird Company complex in East Walpole, which ceased operating at its site in 1980; a housing development now occupies much of the land.',
        'That history means painters here meet a wide range of buildings: village houses built for mill workers, older farmhouses, churches such as Union Congregational, and modern homes. Preparation and product choices vary just as widely.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Pick the Walpole Service That Matches Your Project',
      items: [
        { title: 'Walls, ceilings and trim inside', text: 'Rooms, ceilings and trim, including lead-safe handling for older homes. See the interior page for details.' },
        { title: 'Siding, porches and trim outdoors', text: 'Siding, trim and porches, with river damp and freeze-thaw in mind.' },
        { title: 'Walpole kitchen and bath cabinetry', text: 'Kitchen and bath cabinets where the structure is sound and the finish is tired.' },
        { title: 'Shops, offices and institutions', text: 'Shops, offices, institutions and industrial space with scheduling around operating hours.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Walpole Through the Painting Year',
      items: [
        { title: 'Thaw-season planning', text: 'Exterior planning begins once the siding has dried; interior projects continue.' },
        { title: 'High-season exterior weeks', text: 'Prime exterior time, with humidity near the river worth watching.' },
        { title: 'Cool, dry fall days', text: 'A strong exterior window with cool, dry days before frost.' },
        { title: 'Indoor winter projects', text: 'Interior and cabinet work, plus color choices for next season.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Green Spaces and Water That Shape Local Paint Wear',
      paragraphs: [
        'Francis William Bird Park, an 89-acre park in East Walpole created in 1925 and designed by John Nolen, and the Walpole Town Forest are part of what gives the town its tree cover. Trees shade siding and keep it damp, which is why mildew shows up on north walls near wooded lots.',
        'About half a square mile of the town’s 21 square miles is water, mostly along the Neponset River and its brooks. Homes close to those corridors are the ones where cleaning and drying before painting matter most.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Getting Around Town When Planning Work',
      paragraphs: [
        'Route 27 and East Street connect the center with the east side of town, and Main Street and North Street carry local traffic through the older parts. Walpole is also served by an MBTA Franklin/Foxboro Line station, which anchors the downtown business area. Knowing where a property sits helps with parking, ladder placement and delivery access.',
        'Public and institutional buildings add another layer. The town has four elementary schools, a newly finished middle school, and Norfolk County Agricultural High School. School buildings schedule major painting around vacations, which affects how early a contractor needs to be booked.',
        'If you are weighing several projects at once, many owners start inside during winter, then move to the exterior when the weather settles. Nothing here is a commitment; it is simply a way to sequence what you want done.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Walpole Property Types and Where to Start',
      columns: ['Property', 'Likely first service', 'Why'],
      rows: [
        ['Mill-era village house', 'Interior or exterior prep review', 'Layered paint and possible lead'],
        ['Newer subdivision home', 'Interior refresh or cabinets', 'Builder-grade finishes wear first'],
        ['Downtown storefront', 'Commercial', 'Visible, with off-hours work'],
        ['Home near river or brook', 'Exterior', 'Damp and mildew shorten finish life'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Four Things to Know Before You Request an Estimate in Walpole',
      items: [
        'When your house was built, since pre-1978 homes carry lead-safe rules for paid work.',
        'Which side of the house stays wet or shaded.',
        'Whether your property is near a local historic area; confirm any color rules with the town.',
        'Which rooms or surfaces are in scope, and what is not.',
      ],
    },
  ],
  faqs: [
    { q: 'Which part of Walpole do you work in?', a: 'The service pages are written for the whole town, including Walpole Center, East Walpole, South Walpole and Plimptonville. Use the online form to share your address and project.' },
    { q: 'Do I need a permit to paint my house in Walpole?', a: 'Painting generally does not need a building permit, but repairs that go with it can. Ask the town building office if your project includes structural or siding replacement.' },
    { q: 'What should I know about old paint in an East Walpole mill-era house?', a: 'Layers of old paint may include lead. EPA’s rule requires paid contractors to be certified for pre-1978 homes, so ask for proof before work starts.' },
    { q: 'Are there local rules about exterior color in Walpole?', a: 'We could not confirm a local paint rule. If your home is in an area the Historical Commission covers, check with them first.' },
    { q: 'How do I start a project in Walpole?', a: 'Fill out the estimate form on the site with a description and photos. A good request lists the rooms or surfaces and the age of the house.' },
  ],
  links: [
    { label: 'interior painting in Walpole', href: '/walpole/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'exterior painting in Walpole', href: '/walpole/exterior-painting', note: 'River damp and freeze-thaw.' },
    { label: 'cabinet refinishing in Walpole', href: '/walpole/cabinet-refinishing', note: 'Refinish or replace decisions.' },
    { label: 'commercial painting in Walpole', href: '/walpole/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'request a free estimate', href: '/contact', note: 'The online form starts the process.' },
  ],
};

export const walpolePages: LocalPage[] = [interior, exterior, cabinets, commercial];
