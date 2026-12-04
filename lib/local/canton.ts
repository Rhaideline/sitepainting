import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * CANTON, MA — local content.
 *
 * Sources opened for this town:
 *  - Wikipedia, Canton, Massachusetts (ZIP 02021, Canton River and the pond chain,
 *    wetlands along Route 138 and I-95, Canton Corner Historic District, stations,
 *    landmarks, employers).
 *  - EPA Renovation, Repair and Painting program pages (contractors, firm
 *    certification, work practices) for the pre-1978 rule.
 * The town site and mass.gov refused automated access, so no local historic
 * district rule and no Massachusetts Lead Law statement is made here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program-contractors',
  sourceLabel: 'epa.gov: RRP program for contractors',
  rules: [
    'The federal rule covers paid work that disturbs paint in houses, apartments and child-occupied facilities built before 1978; buildings from 1978 or later are outside it.',
    'Anyone paid to do that work, sole proprietors included, has to work for an EPA-certified firm, and a certified renovator has to be assigned to the job.',
    'Minor maintenance that disturbs 6 square feet or less of paint per room indoors, or 20 square feet or less outdoors, is not covered. Window replacement and demolition of painted surfaces are covered whatever the area.',
    'Before work starts, the firm hands the owner or occupant EPA’s Renovate Right pamphlet and documents it. On site the work practices include containing the work area, banning open-flame burning and power tools without HEPA exhaust control, and a cleaning verification at the end.',
    'Massachusetts runs its own lead programs alongside this rule, so a contractor should be able to tell you which state requirements apply to your house.',
  ],
};

export const cantonProfile: CityProfile = {
  slug: 'canton',
  county: 'Norfolk County',
  zips: ['02021'],
  areas: ['Canton Corner', 'Canton Junction', 'Canton Center', 'Ponkapoag', 'Shawmut Industrial Park area'],
  housing:
    'Canton was settled in 1630 and incorporated in 1797, so the housing runs from a few houses nearly 300 years old in the Canton Corner Historic District to the colonials, ranches and contemporaries of the mid-to-late twentieth century that make up most of the neighborhoods, plus newer construction on infill lots. Anything built before 1978 may carry lead paint.',
  ground:
    'The town sits at the foot of Great Blue Hill. The Canton River runs through the middle of town through a chain of small ponds, including Bolivar and Forge Ponds, before it reaches the Neponset River, which marks the border with Norwood, Westwood and Dedham. Wetlands lie along Route 138 on the east side and along I-95 on the west, so many houses sit near damp ground, shade and standing humidity.',
  landmarks: [
    'Canton Corner Historic District and the David Tilden House',
    'Canton Viaduct (1835, still carrying mainline trains over the Neponset)',
    'Blue Hills Reservation and Great Blue Hill',
    'Paul Revere Heritage Site',
    'Eleanor Cabot Bradley Estate on Washington Street',
    'Prowse Farm',
    'Bolivar Pond and Forge Pond',
  ],
  roads: ['Route 138 (Washington Street)', 'I-95 / Route 128', 'I-93', 'Route 24 (eastern corner)'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'canton/interior-painting',
  title: 'Interior Painting in Canton, MA: Older & Newer Homes',
  description:
    'Interior painting for Canton MA homes, from antique rooms near Canton Corner to 1970s colonials. Lead-safe prep, trim and wall repair explained.',
  h1: 'Interior Painting for Canton, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted with the age of your Canton house in mind: plaster in the old center, drywall and paneling in the subdivisions.',
  intro: [
    'Canton does not have one kind of interior. Settled in 1630 and incorporated in 1797, the town still has houses near Canton Corner that are close to three centuries old, and it also has the colonials, ranches and contemporaries that filled in the streets around Canton Junction and Canton Center in the decades since. A painter who treats those rooms the same will get one of them wrong.',
    'This page is about what changes inside the house depending on which kind you own: how the surfaces get prepared, where lead paint becomes a question, which rooms in a Canton home tend to wear out first, and what to ask before anyone opens a can. To get a written estimate for your own rooms, use the free estimate form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Canton Interiors',
      paragraphs: [
        'In the oldest part of town, walls are often plaster over lath that has been painted so many times the profile of the trim has softened. Corners are rarely square, ceilings wave a little and the baseboards may be eight or ten inches tall. Good painting there is mostly preparation: scraping loose layers, patching hairline cracks that open and close with the seasons, and priming so that new paint grips old oil-based coats.',
        'In the neighborhoods built in the twentieth century, the common surface is drywall, with wood trim that was often finished in glossy oil paint. Those walls are flatter and faster to prepare, but they show their own problems: tape seams that ghost through, nail pops, and ceiling stains left by an old roof or a bathroom fan that never vented outdoors.',
        'Many Canton owners have both in one house, an original section with plaster and an addition or finished basement in drywall. Different surfaces take paint differently, so a good estimate lists them separately instead of quoting one square-foot figure for everything.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rooms and the Federal Lead-Safe Rule',
      intro:
        'Most of Canton was built before 1978, so this is the rule most likely to touch an interior job in town. This is the federal summary from the EPA page we opened.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How a Canton Room Gets Prepared Before Any Color Goes On',
      intro: 'The order matters more than the paint. This is the sequence a careful interior job follows.',
      steps: [
        {
          title: 'Walk the room with the light low',
          desc: 'Raking light from a window shows dents, roller marks and patches that flat daylight hides. Marking them before furniture is covered saves a second visit.',
        },
        {
          title: 'Decide whether the paint is a lead question',
          desc: 'For a house built before 1978, the project is treated as lead-safe unless testing shows otherwise. That changes how sanding, containment and cleanup are done.',
        },
        {
          title: 'Protect what stays in the house',
          desc: 'Floors, built-ins and furniture are covered, vents and outlets are masked, and doorways to rooms that are not being painted are sealed to hold dust.',
        },
        {
          title: 'Repair, then spot-prime',
          desc: 'Cracks are cut open and filled, nail pops reset, water stains sealed with a stain-blocking primer so they do not bleed back through the finish coat.',
        },
        {
          title: 'Prime where the surface changed',
          desc: 'Bare plaster, fresh joint compound and glossy old trim each need a primer suited to them. Skipping it is why new walls look patchy under one coat.',
        },
        {
          title: 'Finish coats, then a closing walk-through',
          desc: 'Ceilings first, then walls, then trim, with a last inspection in good light so touch-ups happen before the room is put back together.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms in a Canton House That Ask for Extra Attention',
      items: [
        {
          title: 'Basements near the damp ground',
          text: 'With wetlands along Route 138 and I-95 and a river and pond chain through the middle of town, some basements stay humid. Fix moisture first; paint over a wet wall peels no matter how good the product is.',
        },
        {
          title: 'Kitchens with decades of cooking film',
          text: 'Grease on walls and ceilings repels paint. It has to be degreased and rinsed, not just wiped, or the new coat lifts in a patchy pattern.',
        },
        {
          title: 'Bathrooms without an outdoor vent',
          text: 'A fan that exhausts into the attic feeds mildew on the ceiling. A mildew-resistant primer helps, but the vent is the real repair.',
        },
        {
          title: 'Stairwells and tall entry halls',
          text: 'Colonials and contemporaries often have two-story foyers. They need proper staging and a plan for the ceiling, which is why they cost more per room than a bedroom.',
        },
        {
          title: 'Wood trim with many layers of oil paint',
          text: 'Doors, window casings and baseboards usually carry thick built-up coats. They are sanded and scuffed to a sound edge so the new finish does not simply sit on top and chip.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Room in a Canton Home',
      intro:
        'Sheen is a practical decision, not only a taste one. Higher sheens clean better and show more flaws.',
      columns: ['Room or surface', 'Sheen that usually fits', 'Why', 'Watch for'],
      rows: [
        ['Living room and bedroom walls', 'Flat or matte', 'Hides roller marks and slight wall waves on older plaster.', 'Scuffs show up faster near doorways.'],
        ['Kitchen and bath walls', 'Satin or eggshell', 'Wipes clean after steam and splatter.', 'Poor prep telegraphs through a shinier finish.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Stands up to hands and frequent cleaning.', 'Brush marks are visible, so the coat has to be applied carefully.'],
        ['Ceilings', 'Flat', 'Light-diffusing and forgiving of imperfections.', 'Stains must be sealed first or they return.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire an Interior Painter in Canton',
      intro: 'Questions that tell you how a bidder actually works.',
      items: [
        'Was the house built before 1978, and how will the bidder handle lead-safe work if so?',
        'Does the estimate separate plaster, drywall and trim, or is there a single vague number?',
        'What repair work is included before priming, and what counts as extra?',
        'Who moves furniture, and how are floors and built-ins protected?',
        'Which rooms get primer, and what primer for which surface?',
        'How many coats are planned on walls, and is the ceiling included?',
        'What is the plan for rooms you still need to use during the job?',
        'Will you get a written scope that lists each room and surface?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Canton Year',
      items: [
        { title: 'Late winter', text: 'Heating season keeps rooms dry, which helps paint cure, though closed windows mean you plan for odor and ventilation.' },
        { title: 'April damp in basements', text: 'Humidity returns and basements start to sweat. Good time to find damp walls before painting them.' },
        { title: 'Humid July interiors', text: 'Open windows speed drying, but very humid days slow it. Painters watch the weather even indoors.' },
        { title: 'October booking rush', text: 'Popular for finishing before holidays. Booking earlier gives more choice of start dates.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Canton house probably have lead paint inside?',
      a: 'If it was built before 1978, it may. Many Canton homes were, so the safe assumption is that older layers could contain lead unless testing shows they do not. Painters who work on those houses follow lead-safe practices rather than dry sanding. Ask whoever bids how they plan to contain dust and clean up.',
    },
    {
      q: 'Is it better to paint over old plaster cracks or repair them first?',
      a: 'Repair first. Paint alone hides a crack for a few weeks. Widening it slightly, filling it, and priming the patch gives a result that lasts, though plaster on lath can still move with the seasons and a hairline may eventually return.',
    },
    {
      q: 'How do I deal with a damp Canton basement before painting it?',
      a: 'Find where the water comes from first: grading, gutters, a cracked wall or high humidity. Painting over an active leak makes the finish blister. Once the wall stays dry, a masonry primer and a suitable paint can follow.',
    },
    {
      q: 'Can I stay in the house while rooms are painted?',
      a: 'Usually, yes. Work is normally planned room by room, doors and vents are sealed, and low-odor products reduce smell. Plan around sleeping spaces and anyone sensitive to fumes, and ask about the order of rooms.',
    },
    {
      q: 'How many coats do my walls need if I am changing color?',
      a: 'It depends on the old and new color. Going from dark to light often means primer plus two finish coats, while a similar shade may need only one. A bidder should explain the plan per room instead of quoting a standard number.',
    },
  ],
  links: [
    { label: 'Exterior painting for Canton homes', href: '/canton/exterior-painting', note: 'The outside of the house, where damp ground and Route 138 weather matter.' },
    { label: 'Cabinet refinishing in Canton', href: '/canton/cabinet-refinishing', note: 'Kitchens often get cabinets done in the same visit as the walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading for pre-1978 houses.' },
    { label: 'Interior painting in Quincy', href: '/quincy/interior-painting', note: 'The next town east, with a denser mix of housing.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your rooms using the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'canton/exterior-painting',
  title: 'Exterior House Painting in Canton, MA: Damp & Shade',
  description:
    'Exterior painting in Canton MA: wetland humidity, Blue Hills weather, siding types and the paint seasons that work. What owners should ask first.',
  h1: 'Exterior House Painting in Canton, MA',
  lede:
    'Siding, trim and doors prepared and painted for a town with ponds, wetlands and a big hill at its back.',
  intro: [
    'Paint on the outside of a Canton house is fighting more than sunshine. The Canton River runs through the middle of town through a chain of small ponds, wetlands sit along Route 138 on the east and I-95 on the west, and Great Blue Hill rises at the edge of the Blue Hills Reservation. Houses near that water stay damp longer after rain, shaded north walls grow mildew, and winter freeze and thaw works on every gap in the paint film.',
    'The result is a pattern most owners recognize: peeling on the north side first, chalky color on the south, and trim that fails long before the siding does. This page explains what causes each pattern in Canton, what proper preparation looks like, and when in the year the work goes best. Owners who read it before collecting bids tend to ask better questions and compare scopes more fairly.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Exterior Paint Fails on a Canton House',
      intro: 'Look at your own house for these before collecting bids.',
      items: [
        { title: 'Mildew on the shaded north wall', text: 'Walls that never dry out near trees, ponds or wet ground grow a dark film. It has to be washed off, not painted over, or it grows through the new coat within a season or two.' },
        { title: 'Peeling at the bottom of clapboards', text: 'Splashback and ground moisture soak the lowest boards. Peeling there often points to a gutter or grading problem as much as a paint problem, and repainting without fixing the water repeats the failure.' },
        { title: 'Failed caulk at window and door trim', text: 'Gaps let water behind the paint. Recaulking before painting is far cheaper than repainting after the trim rots, and it is one of the cheapest ways to extend the life of a paint job.' },
        { title: 'Chalking on sun-facing walls', text: 'A powdery surface means the old binder is breaking down. It needs washing and a suitable primer so the new coat bonds instead of sitting on a layer of loose pigment.' },
        { title: 'Wood rot on sills and corner boards', text: 'Soft wood holds paint poorly. Rot is cut out and repaired before any coat is applied, because paint over punky wood only hides the problem for a winter.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Weather Around Canton and the Blue Hills',
      paragraphs: [
        'The Blue Hills Reservation sits at the northern edge of town and Great Blue Hill is its high point, so the landscape here is hilly, wooded and often shaded. Tree cover keeps siding wet after storms. Hilltop lots catch more wind-driven rain than a sheltered street in the valley, which is why two houses a mile apart can age very differently.',
        'Winter brings repeated freezing and thawing. Water that finds a hairline crack in paint or caulk expands as it freezes and widens the crack. That is why a gap too small to notice in October is the start of a peel by the following spring.',
        'None of this means exterior paint cannot last in Canton. It means preparation, drying time and moisture control carry more of the result here than the brand on the label. A modest house on a dry, sunny lot and a larger one beside the Canton River should not be given the same plan.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Canton Exterior',
      steps: [
        { title: 'Wash the siding and trim', desc: 'Dirt, mildew and chalk come off first. The house then needs time to dry fully, often a day or more depending on the weather and shade.' },
        { title: 'Scrape and sand to a sound edge', desc: 'Loose paint is removed back to firm paint. On a house built before 1978, this stage is done under lead-safe rules rather than dry scraping with open dust.' },
        { title: 'Repair the wood', desc: 'Rotted trim and boards are replaced or filled with exterior-grade repair products, then sanded flush so the repair does not telegraph through the finish.' },
        { title: 'Prime bare and repaired spots', desc: 'Bare wood and patches get primer. Skipping this step is the usual reason a repaint peels in patches within a couple of years.' },
        { title: 'Caulk the joints that do not move much', desc: 'Joints around trim, corner boards and penetrations are caulked with a flexible exterior product, while joints that must breathe, such as the bottom of clapboards, are left open.' },
        { title: 'Apply two finish coats', desc: 'Siding and trim receive finish coats in dry weather, with attention to the lowest boards, window sills and the door, which take the most abuse.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Canton and How Each Takes Paint',
      intro: 'Houses from different decades call for different preparation.',
      columns: ['Siding', 'Where you tend to see it', 'Preparation', 'Common issue'],
      rows: [
        ['Wood clapboard', 'Older houses and some colonials', 'Scrape, sand, spot prime, caulk', 'Peeling and rot at the bottom courses'],
        ['Wood shingle', 'Capes and older cottages', 'Clean carefully, prime bare wood', 'Mildew in shaded areas'],
        ['Aluminum or vinyl', 'Many mid-century and later houses', 'Wash; vinyl needs a paint made for it and a suitable color', 'Chalking and fading; vinyl can warp if painted dark'],
        ['T1-11 or plywood panel', 'Some contemporaries and additions', 'Seal edges well, prime', 'Edges swell when water gets in'],
        ['Fiber cement', 'Newer construction', 'Wash and prime cut edges', 'Fewer problems, but caulk at joints still fails'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Outdoor Painting Works Around Canton',
      intro: 'Most acrylic exterior coatings need dry weather and temperatures above the minimum printed on the label.',
      items: [
        { title: 'May, after the ground dries', text: 'Ground and walls dry out after winter. A strong start for prep, though pollen and rain can interrupt.' },
        { title: 'Midsummer sun against Canton south walls', text: 'The most reliable weather, with a catch: dark colors on sun-baked walls can dry too quickly, so painters follow the shade around the house.' },
        { title: 'September low humidity', text: 'Cooler, drier days and low humidity make for good adhesion. Daylight shortens, so jobs have fewer working hours.' },
        { title: 'January planning, not painting', text: 'Generally not for exterior painting. It is a good time to plan the job, choose colors and book a spring slot.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Painter Visiting Your Canton Property',
      items: [
        'Will the siding be washed, and how long will the house be left to dry before painting?',
        'How is rotted wood handled, and is replacement priced separately?',
        'Is the house older than 1978, and how will lead-safe practices be followed?',
        'Which primer goes on bare wood and which on previously painted surfaces?',
        'Which areas will be caulked, and with what product?',
        'How are shrubs, walkways and windows protected?',
        'What happens if rain interrupts the work?',
        'Will the written scope list siding, trim, doors, shutters and soffits?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the north side of my Canton house peel first?',
      a: 'Shade and moisture. North walls get less sun, so they stay wet longer after rain, particularly with trees or wet ground nearby. Peeling there often means moisture is getting behind the paint, so gutters, grading and caulk are worth checking along with the paint itself.',
    },
    {
      q: 'Can I paint vinyl siding on my Canton house?',
      a: 'Sometimes. It needs a paint made for vinyl, and the new color should not be much darker than the old one because dark colors absorb heat and can warp panels. Washing is the main preparation. Ask the painter about the specific product and color.',
    },
    {
      q: 'How long should I wait for the house to dry after a storm?',
      a: 'Wood needs to be dry on the surface and in the boards. After heavy rain that can mean a day or two, longer in shaded or damp spots. A painter can check with a moisture meter instead of guessing.',
    },
    {
      q: 'Is it worth repainting just the trim?',
      a: 'Often, yes. Trim fails first because windows, doors and sills catch water. Repainting trim and recaulking can extend the life of the siding paint, but if the siding is also peeling, doing both at once avoids paying for staging twice.',
    },
    {
      q: 'What does lead-safe exterior prep look like for an older Canton house?',
      a: 'Work areas are covered with plastic to catch chips, open-flame burning and power tools without dust control are not allowed, and debris is cleaned up thoroughly at the end. The federal EPA rule covers pre-1978 houses, so ask any bidder to explain their process.',
    },
  ],
  links: [
    { label: 'Interior painting for Canton homes', href: '/canton/interior-painting', note: 'Often scheduled along with exterior work.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product choices for freeze-thaw and humidity.' },
    { label: 'Exterior painting in Braintree', href: '/braintree/exterior-painting', note: 'Nearby town with a similar mix of older and newer housing.' },
    { label: 'The Canton painting overview', href: '/canton', note: 'All four services in one place.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'canton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Canton, MA: Refresh or Replace',
  description:
    'Kitchen cabinet refinishing in Canton MA for mid-century to 1990s kitchens. Prep, finishes, door styles and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Canton, MA',
  lede:
    'Refinished doors and frames for the oak, maple and painted kitchens that fill Canton’s colonials, ranches and contemporaries.',
  intro: [
    'Most kitchens in Canton were built when the house was, and a large share of the housing here dates from the middle of the twentieth century onward: colonials, ranches and contemporaries with solid wood or laminate cabinets that still work fine. The boxes are usually the strongest part of the kitchen. What has aged is the finish: yellowed varnish, worn edges near the stove and doors that no longer match the rest of the room.',
    'That makes refinishing a real option here, not just a cheaper replacement. It keeps your layout, which matters in a house where moving a wall or plumbing changes the budget a great deal. This page covers what separates a good cabinet refinish from a quick one, and when it is better to replace. It also explains the choices you will be asked to make, so the estimate conversation is easier.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What Each Means for a Canton Kitchen',
      intro: 'Three paths with different disruption and different results.',
      columns: ['Option', 'What happens', 'Best when', 'Limits'],
      rows: [
        ['Refinish', 'Existing doors and frames are cleaned, sanded, primed and painted or stained.', 'Boxes are solid and the layout works.', 'Cannot change door style or fix poor storage.'],
        ['Reface', 'Frames get new veneer and doors are replaced.', 'You want a new door style and keep the boxes.', 'Costs more and depends on the frames being sound.'],
        ['Replace', 'Cabinets are removed and new ones installed.', 'The layout needs to change or boxes are damaged.', 'Longest disruption, plus possible flooring and countertop work.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Cabinet Refinish From Doors Off to Doors Back On',
      steps: [
        { title: 'Number and remove doors and drawers', desc: 'Everything is labeled so each door goes back where it came from, and hinges and pulls are set aside.' },
        { title: 'Degrease every surface', desc: 'Kitchen cabinets collect cooking film, especially near the range and above the fridge. Paint will not stick to it, so it has to be cleaned with a real degreaser and rinsed.' },
        { title: 'Sand and repair', desc: 'Dents, old hardware holes and worn edges are filled and sanded. Glossy surfaces are scuffed so primer can bite.' },
        { title: 'Prime with a bonding primer', desc: 'On oak, the open grain is filled if you want a smooth finish, or left visible if you prefer the texture.' },
        { title: 'Spray or brush the finish coats', desc: 'Two coats of a cabinet-grade enamel are applied with light sanding between them, ideally off site or in a protected space.' },
        { title: 'Cure, rehang, adjust', desc: 'Doors rest before being rehung because enamel stays soft for days. Hinges and drawer fronts are adjusted so gaps are even.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Shows Up on Older Canton Kitchen Cabinets',
      items: [
        { title: 'Honey oak with heavy grain', text: 'Common in kitchens from the 1980s and 1990s. The grain shows through paint unless it is filled first, which is a choice to make before the job starts.' },
        { title: 'Laminate or thermofoil doors', text: 'These peel and cannot be reliably painted in the same way as wood. A bidder should say plainly whether they can be refinished.' },
        { title: 'Worn finish at the sink and range', text: 'Water and heat break down varnish first. Spot damage is repaired during prep so the new finish does not fail in the same places.' },
        { title: 'Painted cabinets with brush marks and chips', text: 'Often an old oil-based coat. They need to be sanded and primed properly before anything new goes on top.' },
        { title: 'Dated hardware and hinges', text: 'Changing pulls and hinges alters the look as much as the color. Matching hole spacing saves patching.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens Built Around the Layout You Already Have',
      paragraphs: [
        'Many Canton kitchens are galley or L-shaped with the sink under a window and the range on an interior wall. Those layouts work, and replacing cabinets in a house where plumbing and venting are already in a good spot means paying for demolition you do not need.',
        'Refinishing keeps everything where it is, so the main disruption is the doors being gone for several days. Plan for a temporary kitchen setup: a table with a hot plate or microwave, dishes moved to boxes, and a place to store the drawer contents.',
        'If the cabinets are separating from the wall, the boxes are sagging or water has damaged the base near the sink, replacing those pieces makes sense. A good painter will tell you that, even if it means a smaller job.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask a Cabinet Refinisher in Canton',
      items: [
        'What material are my doors: solid wood, veneer or laminate?',
        'Will doors be sprayed off site or brushed in my kitchen?',
        'What primer and what top coat will be used, and how long does it need to cure?',
        'How will the oak grain be handled if I want a smooth finish?',
        'Are hinges and pulls replaced or reused?',
        'How many days will the kitchen be out of use?',
        'How is the finish protected during the first weeks?',
        'Can you leave a sample door for me to see first?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Cabinets Around the Calendar',
      items: [
        { title: 'November kitchen deadlines', text: 'The busiest time. Fall bookings fill early, so ask for dates well ahead.' },
        { title: 'Cold months, sprayed doors', text: 'Closed windows limit ventilation, but cabinets can be sprayed in a controlled space. Humidity indoors is usually low.' },
        { title: 'Spring humidity and slow cure', text: 'Moisture rises and curing can slow. A dehumidifier in the work area helps.' },
        { title: 'Summer heat in a closed kitchen', text: 'Heat and humidity extend cure time. Good ventilation matters more than the season.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can honey oak cabinets from the 1990s be painted white?',
      a: 'Yes. The grain will show through unless it is filled during prep. Many owners like a bit of texture; others want a smooth look and choose to fill it. Decide that before the job so the finish matches what you expect.',
    },
    {
      q: 'How long do refinished cabinets stay looking good?',
      a: 'It depends on preparation, the coating used and how the kitchen is used. A cabinet-grade enamel on properly prepared wood holds up to normal use. Areas by the sink and stove wear first, and gentle cleaning helps.',
    },
    {
      q: 'Do I have to empty all my cabinets?',
      a: 'The doors and drawers come off, and the boxes need to be reachable. Most owners empty the cabinets they are comfortable leaving, but expect to move dishes and food for a few days regardless.',
    },
    {
      q: 'Can laminate cabinets be refinished?',
      a: 'It depends on the condition. Smooth, well-bonded laminate can take a bonding primer and enamel, while peeling or thermofoil doors often fail. A bidder should test an area and say plainly whether it will last.',
    },
    {
      q: 'Is refinishing worth it before selling a Canton house?',
      a: 'It can be, because kitchens strongly influence buyers. Fresh, clean cabinets are far less work than replacement and keep the layout. Ask a local agent how much buyers in your price range care about the kitchen.',
    },
  ],
  links: [
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the trade-offs.' },
    { label: 'Interior painting in Canton', href: '/canton/interior-painting', note: 'Walls and trim to match the new cabinet color.' },
    { label: 'Cabinet refinishing in Needham', href: '/needham/cabinet-refinishing', note: 'A nearby town with a different mix of kitchens.' },
    { label: 'Free estimate', href: '/contact', note: 'Send details of your kitchen through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'canton/commercial-painting',
  title: 'Commercial Painting in Canton, MA: Offices & Retail',
  description:
    'Commercial painting in Canton MA for offices, retail, medical and industrial buildings. After-hours scheduling, coatings and occupied-space planning.',
  h1: 'Commercial Painting in Canton, Massachusetts',
  lede:
    'Offices, storefronts, medical suites and light-industrial space painted around the schedule of the people who use them.',
  intro: [
    'Canton is an unusual mix: a New England town center near Canton Corner, a highway junction where I-95, I-93, Route 128 and Route 138 meet, and corporate and industrial space that employs thousands of people. The town hosts the headquarters of several well-known companies, plus the Shawmut Industrial Park, the Pappas Rehabilitation Hospital and the Canton campus of Massasoit Community College.',
    'For a business owner or property manager, that means painting jobs of several kinds: a retail storefront that cannot stay closed, an office floor where staff are working, a medical suite that needs clean finishes, a warehouse with high walls. This page describes how those jobs are planned so the building stays usable while the work is done.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Painting Job in a Building Still in Use',
      steps: [
        { title: 'Walk the space with the person who knows the schedule', desc: 'The facilities manager or owner explains peak hours, quiet hours, deliveries and rooms that cannot be shut.' },
        { title: 'Divide the building into zones', desc: 'Work moves zone to zone so only part of the space is affected at a time, with signs and barriers marking the area.' },
        { title: 'Choose coatings by room use', desc: 'Corridors, restrooms, break rooms and lobbies take wear differently, so they get different products.' },
        { title: 'Schedule noisy or smelly work off hours', desc: 'Priming, spraying and strong-odor coatings are placed after closing or on weekends where possible.' },
        { title: 'Protect equipment and flooring', desc: 'Desks, shelving, counters, displays and carpet are covered, and furniture is returned to the same spot.' },
        { title: 'Walk the finished zone before reopening', desc: 'Touch-ups happen before the area is handed back, with the owner checking edges, corners and trim.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Canton and What They Need',
      items: [
        { title: 'Office floors and corporate suites', text: 'Large flat walls, ceilings and conference rooms. Flat or matte wall finishes hide flaws, and accent walls are common for branding.' },
        { title: 'Shop fronts that must reopen on time', text: 'Exterior trim, signage areas and interior walls repainted quickly, often overnight, so the shop opens on time.' },
        { title: 'Medical and rehabilitation space', text: 'Surfaces that clean easily and low-odor coatings matter more than color. Wipeable finishes reach corridors and treatment rooms.' },
        { title: 'Light-industrial and warehouse buildings', text: 'High walls, steel, block and concrete floors. Lift access and coating type are the main cost drivers.' },
        { title: 'Schools and training buildings', text: 'Summer is the usual window, with durable finishes in hallways and gymnasiums that take daily abuse.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why the Highway Junction Shapes Commercial Schedules',
      paragraphs: [
        'Canton sits where I-95, I-93, Route 128 and Route 138 come together, and Route 24 touches the eastern corner. Employees, customers and delivery trucks arrive by highway, so traffic patterns drive when a building is busiest. A site with a morning rush and a heavy lunch hour needs painters off the floor at those times.',
        'Deliveries matter too. Loading docks, back corridors and stockrooms may need to remain clear. A painting schedule that ignores that can stall a business more than the paint ever will.',
        'Lobbies and entrances are another consideration. Visitors see them first, so many owners schedule lobby work for a weekend and leave less visible areas for weekday hours.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices for Commercial Surfaces',
      columns: ['Surface', 'Typical coating', 'Reason', 'Consideration'],
      rows: [
        ['Office walls', 'Low-VOC acrylic, flat or eggshell', 'Low odor, easy touch-ups', 'Keep color records for later repairs'],
        ['High-traffic corridors', 'Scrubbable semi-gloss or satin', 'Stands up to carts, bags and cleaning', 'Edges at corners wear first'],
        ['Restrooms and kitchens', 'Moisture-resistant finishes', 'Humidity and frequent washing', 'Ventilation matters'],
        ['Metal doors and rails', 'Direct-to-metal enamel', 'Resists rust and wear', 'Prep removes loose rust first'],
        ['Concrete floors', 'Epoxy or sealer systems', 'Dust control and chemical resistance', 'Needs a clean, dry slab'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager in Canton Should Have Ready',
      intro: 'A few items make estimates more accurate and the work smoother.',
      items: [
        'Floor plan or at least a room list with approximate square footage.',
        'Business hours, quiet hours and any days the building is closed.',
        'Existing color names or sample chips for touch-ups.',
        'Tenant or landlord approvals needed for color or work hours.',
        'Parking and loading dock access for the crew.',
        'Alarm, key and security arrangements for after-hours work.',
        'Any areas where odor or noise would be a problem.',
        'A contact person who can approve changes on site.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Season for a Commercial Project',
      items: [
        { title: 'Post-holiday retail lull', text: 'Interior work fits well when exterior is closed to painting. Retail may be quieter after the holidays.' },
        { title: 'Storefront trim in April', text: 'A good time for exterior storefront and trim repairs once temperatures settle.' },
        { title: 'Empty school buildings', text: 'Schools and training buildings are empty, and exterior work runs smoothly in dry weather.' },
        { title: 'Pre-holiday retail deadline', text: 'Retail owners usually want work done before the holiday rush, so book early.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Canton business stay open while the space is painted?',
      a: 'Often yes. Painting is planned in zones, noisy or odorous work happens after hours, and barriers keep customers away from active areas. Some jobs, such as spraying a whole floor, may require a closure, which a bidder should state up front.',
    },
    {
      q: 'Do landlords in Canton usually approve paint colors?',
      a: 'Many leases require landlord approval for colors or finishes, and some require returning the space to its original look at move-out. Check your lease before choosing a palette.',
    },
    {
      q: 'What finish works best for a busy office corridor?',
      a: 'A scrubbable satin or semi-gloss tolerates bags, carts and cleaning. Walls can use a flatter finish in less busy areas. Ask for a sample on the wall before deciding.',
    },
    {
      q: 'How is overnight painting handled for security?',
      a: 'The owner decides who holds keys and alarm codes, and it is usual to agree on an entry and exit process beforehand. A written plan with a named contact is better than informal arrangements.',
    },
    {
      q: 'Can painters work on a warehouse with high walls?',
      a: 'Yes, with lifts or scaffolding. Access equipment and the surface, such as block, steel or metal panels, often matter more to the price than the paint itself. Ask whether the bid includes lift rental.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'A broader planning guide.' },
    { label: 'Exterior painting in Canton', href: '/canton/exterior-painting', note: 'Storefront and building exteriors.' },
    { label: 'Commercial painting in Quincy', href: '/quincy/commercial-painting', note: 'The next town east, with a denser downtown.' },
    { label: 'Request an estimate', href: '/contact', note: 'Share your building type and hours through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const cantonHub: LocalPage = {
  key: 'canton',
  title: 'Painting Contractor in Canton, MA | Mass Painters Pro',
  description:
    'Painting in Canton MA: interior, exterior, cabinet refinishing and commercial work, with notes on local housing, damp ground and what to ask.',
  h1: 'Painting in Canton, Massachusetts',
  lede:
    'A guide to painting a house or business in Canton, from the old houses by Canton Corner to the corporate buildings at the highway junction.',
  intro: [
    'Canton has been a town since 1797, and you can still see that in the houses clustered near Canton Corner, where the David Tilden House is nearly 300 years old. Around Canton Junction, Canton Center and Ponkapoag the streets filled in with later colonials, ranches and contemporaries. Out near the highways are offices, retail and the Shawmut Industrial Park.',
    'That mix means paint here has to deal with different situations. This page is a starting point: what is particular about Canton, which service fits which problem, and where to read further. To get an estimate, use the free form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Between a River and a Hill',
      paragraphs: [
        'The Canton River runs through the middle of town through a chain of small ponds, including Bolivar and Forge Ponds, then joins the Neponset, which forms the border with Norwood, Westwood and Dedham. Wetlands sit along Route 138 and I-95. At the northern edge, Great Blue Hill rises above the Blue Hills Reservation.',
        'For painting, that means damp ground, shade and wind exposure on hillside lots. Houses near water or woods stay wet longer, and paint on them depends heavily on drying time and preparation.',
        'Commuters know the town for its rail and road links: Canton Junction and Canton Center stations on the MBTA, and the interchange where Route 138 meets the interstates. Those links bring in homeowners and businesses with very different painting needs.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Painting Service Fits Which Canton Problem',
      items: [
        { title: 'Peeling siding and trim', text: 'Exterior painting handles washing, repairs, priming and finish coats. It matters most on the north and shaded sides.' },
        { title: 'Tired walls and worn trim indoors', text: 'Interior painting covers plaster and drywall repair, priming and lead-safe work for older houses.' },
        { title: 'Kitchen that still works but looks dated', text: 'Cabinet refinishing keeps your layout and replaces only the finish.' },
        { title: 'Storefront, office or industrial space', text: 'Commercial painting is planned around business hours, deliveries and tenants.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Request to Finished Paint in Canton',
      steps: [
        { title: 'Send the form', desc: 'Describe the property, rooms or surfaces, and anything unusual such as dampness or older paint.' },
        { title: 'Get the scope in writing', desc: 'A good estimate lists surfaces, preparation, coats and exclusions instead of one lump number.' },
        { title: 'Settle color and finish', desc: 'Test samples on the wall in your own light before committing.' },
        { title: 'Prepare the property', desc: 'Furniture, plants and vehicles are moved, and areas are covered.' },
        { title: 'Work in a clear order', desc: 'Prep, prime, finish coats, then a walk-through with a punch list.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Old Center Houses and Later Neighborhoods Compared',
      columns: ['Question', 'Near Canton Corner', 'Later subdivisions'],
      rows: [
        ['Typical walls', 'Plaster over lath, uneven', 'Mostly drywall, flatter'],
        ['Lead paint likelihood', 'High, because the houses are old', 'Possible if built before 1978'],
        ['Trim', 'Thick layered paint', 'Often oil-based gloss'],
        ['Exterior', 'Wood clapboard or shingle', 'Mixed: wood, aluminum, vinyl'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead Paint, Old Houses and What Owners in Canton Should Expect',
      paragraphs: [
        'A town incorporated in 1797 has a long tail of old paint. Any Canton house built before 1978 may have lead in its older layers, and the federal EPA rule for paid work in those houses requires a certified firm, a certified renovator on the job, and lead-safe work practices when paint is disturbed beyond small repairs. It also requires that the owner receives the Renovate Right pamphlet before work begins.',
        'In practice that changes how a painter scrapes, sands and cleans, not whether the house can be painted. It is a fair question to put to every bidder, and an honest answer is specific: how the work area is covered, what tools are used, and how the site is cleaned at the end.',
        'The age of the house also decides what you find under the surface. Near Canton Corner expect plaster, layered oil paint and wood that has moved for generations. In the later neighborhoods around Canton Center and Ponkapoag expect drywall, newer trim and, on the outside, a mix of wood, aluminum and vinyl siding.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Three Kinds of Canton Property and Where to Begin',
      items: [
        { title: 'The house near Canton Corner', text: 'Start with an honest look at plaster, trim and exterior wood. Repairs usually come before color, and the historic district status means it is wise to check with the town before changing exterior colors or materials.' },
        { title: 'The colonial, ranch or contemporary in a later neighborhood', text: 'Often a good candidate for a full interior refresh, kitchen cabinet refinishing and an exterior wash, prep and repaint, scheduled in the order weather allows.' },
        { title: 'The business near the highway junction', text: 'Plan around opening hours, loading docks and tenants. Zone-by-zone scheduling and after-hours work keep the doors open.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Quick Checks Before Contacting Any Canton Painter',
      items: [
        'Know the age of the house and whether it was built before 1978.',
        'Note where paint peels, bubbles or stains and whether water is involved.',
        'Walk the property and list rooms or sides you want included.',
        'Decide whether cabinets, doors, garage or fences are part of the job.',
        'Get at least two written scopes and compare what each includes.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting in Canton',
      items: [
        { title: 'Canton in winter: indoors and planning', text: 'Indoor painting and planning. Choose colors and book spring.' },
        { title: 'Canton in spring: wash and prep', text: 'Washing and prep outside as the ground dries.' },
        { title: 'Canton in summer: main exterior window', text: 'Prime exterior season, with attention to shade and heat.' },
        { title: 'Canton in fall: second window and kitchens', text: 'A second window outdoors, plus kitchens before the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What should I know about hiring a painter in Canton, MA?',
      a: 'Ask for a written scope that names surfaces, preparation and coats, and ask how older houses are handled. Compare scopes instead of only totals.',
    },
    {
      q: 'Do Canton houses need repainting more often because of dampness?',
      a: 'Houses near ponds, brooks or wooded lots can need attention sooner on shaded sides. Good preparation and fixing moisture sources lengthen the life of paint.',
    },
    {
      q: 'Is Canton Corner subject to special rules for exterior paint?',
      a: 'Canton Corner is a historic district, but we have not confirmed what review rules apply to private owners there. Check with the town before changing colors or materials on a house in that area.',
    },
    {
      q: 'Which should I do first, inside or outside?',
      a: 'Outside work depends on weather, so many owners do it in the warm months and move inside in winter. If water is entering the house, fix the exterior problem first.',
    },
    {
      q: 'How do I start the process for a Canton painting estimate?',
      a: 'Use the free estimate form on the site, describe the property and what you want painted, and add anything unusual such as damp areas or older paint.',
    },
  ],
  links: [
    { label: 'Interior painting in Canton', href: '/canton/interior-painting', note: 'Plaster, drywall, trim and older-house prep.' },
    { label: 'Exterior painting in Canton', href: '/canton/exterior-painting', note: 'Siding and trim in a damp, shaded town.' },
    { label: 'Cabinet refinishing in Canton', href: '/canton/cabinet-refinishing', note: 'Refresh a kitchen without replacing it.' },
    { label: 'Commercial painting in Canton', href: '/canton/commercial-painting', note: 'Offices, retail and industrial buildings.' },
    { label: 'Free estimate', href: '/contact', note: 'Tell us about your property.' },
  ],
};

export const cantonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
