import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * RUTLAND, MA — research notes.
 *
 * Sources actually opened:
 *  - Wikipedia: Rutland, Massachusetts (ZIP 01543, 36.4 sq mi, town common about
 *    1,200 ft, highest town between the Berkshires and the Atlantic, about 13 miles
 *    northwest of Worcester, geographic center of Massachusetts with the Central Tree
 *    on Central Tree Road, five villages, Rufus Putnam House, Mass Central Rail Trail,
 *    2,392 housing units as of the 2008 figure, 9,049 people in 2020)
 *  - CMRPC Rutland community snapshot (hill town in the geographic center of the
 *    state, health-resort history from the 1880s, bedroom community, Rail Trail,
 *    Midstate Trail, Rutland State Park)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead)
 * The town website and mass.gov were not readable, and the Master Plan PDF was too
 * large to fetch, so no local board rule and no state lead-law statement is quoted.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained in lead-safe work practices.',
    'EPA states that this includes all firms, even sole proprietorships.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of it, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'Massachusetts appears on EPA’s list of states that run their own authorized program, so ask any painter how the state’s current certification applies to your house.',
  ],
};

const EPA_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA lead-safe work rule for older buildings',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, who the RRP rule covers',
  rules: [
    'Scraping, sanding or power-washing old paint on a house built before 1978 is work that disturbs paint, so the lead-safe rule is in play for a paid exterior job.',
    'Work in a pre-1978 building with lead-based paint can create dangerous lead dust, which is why EPA recommends that homeowners hire a lead-safe certified contractor.',
    'An owner painting a personal residence is generally outside the rule; a landlord with a pre-1978 rental is not.',
    'EPA lists Massachusetts among the states with an authorized program of its own.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA RRP program (Massachusetts runs its own)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program overview',
  rules: [
    'The federal cut-off year is 1978: paid work that disturbs paint in homes, childcare facilities and preschools built earlier falls under the rule.',
    'A one-person painting firm is covered exactly as a large company is.',
    'Landlords and property management companies must comply when they disturb paint in a pre-1978 rental.',
    'Massachusetts is one of the states EPA lists as running its own authorized program.',
  ],
};

export const rutlandProfile: CityProfile = {
  slug: 'rutland',
  county: 'Worcester County',
  zips: ['01543'],
  areas: ['New Boston', 'West Rutland', 'Muschopauge', 'North Rutland', 'Turkey Hill', 'The town common and Main Street'],
  housing:
    'Rutland is a hill town of about 9,000 people (9,049 in the 2020 census) that the regional planning commission calls essentially a bedroom community, with many residents commuting toward Boston and Springfield. A published 2008 count put the town at 2,392 housing units spread over 36.4 square miles, so lots are spread out and many houses stand on large parcels. The town was incorporated in 1713 and grew in the 1880s as a health-resort center for its clean air, and the Rufus Putnam House, now a bed and breakfast, still stands. A year-built breakdown was not available from the sources opened, so treat house age as something to check house by house: antique farmhouses, mid-century capes and ranches, and later colonials can all sit on one road.',
  ground:
    'Rutland sits on high ground. The town common is about 1,200 feet above sea level, and the town is described as the highest between the Berkshires and the Atlantic. Higher elevation means more wind, longer-lasting snow cover and more freeze-thaw cycling than the coastal side of the state, and about 1.1 to 1.2 of its 36.4 square miles is water. It is also the geographic center of Massachusetts, marked by the Central Tree on Central Tree Road.',
  landmarks: [
    'The Central Tree on Central Tree Road, marking the geographic center of Massachusetts',
    'Rutland State Park',
    'Mass Central Rail Trail',
    'Midstate Trail',
    'Rufus Putnam House (now a bed and breakfast)',
    'Rutland Center School, 278 Main Street',
    'Wood House, 232 Main Street (Historical Society)',
  ],
  roads: ['Main Street', 'Central Tree Road', 'Route 122A corridor'],
  permits: [EPA_RRP, EPA_EXTERIOR, EPA_HUB],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'rutland/interior-painting',
  title: 'Interior Painting in Rutland, MA | Mass Painters Pro',
  description:
    'Interior painting for Rutland MA homes: farmhouse plaster, mid-century rooms, lead-safe prep in pre-1978 houses, and a free estimate by online form.',
  h1: 'Interior Painting for Rutland, Massachusetts Homes',
  lede:
    'Rooms, trim, ceilings and stairwells painted with the age of your Rutland house in mind, from antique farmhouse walls to newer colonials.',
  intro: [
    'Rutland is a spread-out hill town, and its houses do not share one age. A 2008 count listed 2,392 housing units over 36.4 square miles, and the town traces its history back to incorporation in 1713, with a stretch in the 1880s as a health resort known for its air. That means a single road can hold a farmhouse with wavy plaster, a mid-century ranch and a newer colonial with drywall, and each wants a different interior approach.',
    'This page is about what happens inside those houses: how rooms get prepped, which surfaces cause trouble, and what an owner here should ask. The key detail is age. Before anyone sands a window sash or strips a door in a pre-1978 house, the question is whether old paint may contain lead. We explain how that works below, then walk through rooms, trim and the stairwell.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Rutland Walls',
      paragraphs: [
        'Antique houses in a town this old usually have plaster over lath, sometimes with decades of wallpaper glue and layered paint on top. Plaster hides hairline cracks that open and close with heating seasons. Good prep means scraping loose paint, setting cracks with patching compound and priming bare patches so the topcoat dries evenly instead of flashing.',
        'Mid-century capes and ranches often have drywall or plaster board with thick, glossy oil-based paint on trim and doors. Glossy old trim needs deglossing and the right primer, or new paint peels along edges in the first year. Newer colonials have fresh drywall, where joint compound and nail pops are the main prep issues.',
        'Because houses here sit high and take a lot of wind in winter, wood-burning stoves and dry heating air are common. Dry air shrinks trim and opens seams at corners, so caulk and flexible fillers matter in rooms next to the stove or the woodstove chimney.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting in Pre-1978 Rutland Houses',
      intro:
        'If your house is old enough to have lead in its paint history, the federal rule shapes how a paid contractor prepares surfaces. This is the part to settle before a color is chosen.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'From Bare Room to Final Coat',
      intro: 'The order a careful interior job follows, whether it is one bedroom or a whole farmhouse.',
      steps: [
        { title: 'Walk the rooms with you', desc: 'We note cracked plaster, stains, glossy trim and any wallpaper before talking about colors, because those details change the prep and the schedule.' },
        { title: 'Protect floors and furniture', desc: 'Furniture is moved to the center and covered, and floors are masked, especially important on old pine boards that show every drip.' },
        { title: 'Set up for dust control in older homes', desc: 'In pre-1978 houses, surfaces are handled with lead-safe methods: wet scraping, no open-flame stripping and cleanup with a HEPA vacuum.' },
        { title: 'Repair and prime', desc: 'Patches, caulk and spot primer go on first. Stain blockers handle water marks from old roof leaks.' },
        { title: 'Cut in and roll', desc: 'Ceilings first, then walls, then trim, with the edge lines cut by brush so corners stay sharp.' },
        { title: 'Final walk-through', desc: 'We check the work in daylight and lamp light, touch up what shows, and remove tape and covers.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms That Cause the Most Trouble',
      intro: 'In houses of this kind the same few spots keep coming up.',
      items: [
        { title: 'The kitchen near the stove', text: 'Grease and steam break down cheap paint. A scrubbable washable finish and a degreasing wash before priming make it last.' },
        { title: 'The entry and mudroom', text: 'Boots, winter coats and wet dogs hit lower walls hard. Semi-gloss on the bottom trim and a tougher wall finish stand up to it.' },
        { title: 'The stairwell', text: 'Tall walls, steep treads and an unforgiving angle. Scaffolding or planks set up safely beat a ladder balanced on a step.' },
        { title: 'Bedrooms under the roofline', text: 'Sloped ceilings in capes and farmhouses show every roller mark, so thinner coats and a flat ceiling paint help.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Older Rooms',
      intro: 'Sheen changes how plaster and trim look as much as color does.',
      columns: ['Surface', 'Sheen to consider', 'Why', 'Watch for'],
      rows: [
        ['Wavy plaster walls', 'Flat or matte', 'Low sheen hides ripples and repairs.', 'Harder to wipe clean.'],
        ['Kitchen and bath walls', 'Satin', 'Wipes clean and tolerates steam.', 'Shows roller laps if rushed.'],
        ['Window and door trim', 'Semi-gloss', 'Tough surface that handles hands and cleaning.', 'Old glossy trim needs prep first.'],
        ['Ceilings', 'Flat', 'Hides imperfections and glare.', 'Stains need blocking before the topcoat.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Painter for the Inside of an Old House',
      items: [
        'Do you know roughly what year your house, or the part you are painting, was built?',
        'If it predates 1978, how will the painter handle sanding and scraping safely?',
        'Is any wallpaper still on the walls, and will it be stripped or covered?',
        'Which rooms need cracks fixed rather than just painted over?',
        'Will the stove or chimney area need heat-resistant treatment on nearby trim?',
        'How will floors, stair runners and furniture be protected?',
        'Can the project be phased room by room if you live there?',
      ],
    },
  ],
  faqs: [
    { q: 'How do I find out if my Rutland house has lead paint?', a: 'Age is the first clue: houses built before 1978 may have it somewhere under later coats. A lab test or a certified inspector can confirm it for a specific surface. Until then, treat old glossy trim and window sashes as suspect and avoid dry sanding.' },
    { q: 'My Rutland farmhouse has cracked plaster. Can paint alone fix it?', a: 'No. Paint covers hairline cracks for a while, but they usually return with the next heating season unless they are cleaned out, filled and sometimes taped. Large loose areas may need a plaster repair person before any painter starts.' },
    { q: 'Should I paint the ceilings when I repaint the walls?', a: 'It is usually worth it, because new wall paint makes an old ceiling look dingy by comparison. Ceilings are also the easiest place to cover water stains before they become a bigger visual problem.' },
    { q: 'Can a painter work around a wood stove or fireplace?', a: 'Yes, with care. The painter should check clearances, use heat-resistant paint only where it is meant to be used, and keep paint and thinner away from any active heat source.' },
    { q: 'Can I stay in the house during interior painting?', a: 'Usually yes. Rooms can be done in sequence, windows opened for airflow, and low-odor products used. Pre-1978 houses with lead-safe prep may call for sealing off the work area and keeping children and pregnant family members away from it.' },
  ],
  links: [
    { label: 'Exterior painting in Rutland', href: '/rutland/exterior-painting', note: 'Siding and trim prep for a hill town’s winters.' },
    { label: 'Cabinet refinishing in Rutland', href: '/rutland/cabinet-refinishing', note: 'Kitchens in farmhouses and mid-century homes.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on why age matters before sanding.' },
    { label: 'Interior painting in Worcester', href: '/worcester/interior-painting', note: 'Nearby city with a very different housing mix.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'rutland/exterior-painting',
  title: 'Exterior Painting in Rutland, MA: Hill-Town Weather',
  description:
    'House painting outside in Rutland MA: wind and cold at 1,200 feet, clapboard and trim prep, lead-safe scraping for old homes, and when to schedule.',
  h1: 'Exterior House Painting in Rutland, MA',
  lede:
    'Siding, trim, doors and decks prepared and painted for a town that sits higher than almost anywhere between the Berkshires and the coast.',
  intro: [
    'Rutland’s common is about 1,200 feet above sea level, and the town is described as the highest between the Berkshires and the Atlantic. For a painter that is the main fact. Elevation brings stronger wind, snow that lingers on north walls and a lot of freeze-thaw cycling, all of which punish exterior paint harder than on a sheltered lot closer to Worcester, about 13 miles away.',
    'The other fact is size. Rutland covers 36.4 square miles with villages like New Boston, West Rutland, Muschopauge, North Rutland and Turkey Hill, so many properties are large, with long driveways and barns or outbuildings beside the house. An honest exterior plan here starts with exposure on each wall and ends with a schedule that respects how short the dry season can feel on a hill.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Wind and Altitude Do to Paint',
      intro: 'Four ways a high, open Rutland lot wears on a finish.',
      items: [
        { title: 'Wind-driven rain on the weather side', text: 'Whichever wall faces the prevailing storms takes rain into every open joint. That wall usually fails first, often around windows and butt joints.' },
        { title: 'Snow that sits against north walls', text: 'Shade plus snow keeps clapboards damp for weeks. Mildew shows up first on these walls, and paint over it fails if the mildew is not treated.' },
        { title: 'Freeze-thaw in trim and sills', text: 'Water enters a hairline crack, freezes and widens it. Sills, door bottoms and the ends of boards are where that shows.' },
        { title: 'Strong light at height', text: 'Thinner air at higher elevation gives more ultraviolet exposure on south and west faces, so those walls chalk and fade sooner.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Rutland House',
      intro:
        'Exterior prep is the most dust-producing stage of any paint job, so the lead rule matters most outside.',
      permit: EPA_EXTERIOR,
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Rutland Exterior',
      intro: 'A sound order of work, from first look to last coat.',
      steps: [
        { title: 'Read each wall separately', desc: 'We walk all four sides, noting which gets weather, which stays shaded and where water gets in. The scope is written wall by wall.' },
        { title: 'Wash and treat mildew', desc: 'Low-pressure washing and a mildew treatment on shaded sides, with time to dry before anything gets painted.' },
        { title: 'Scrape, sand and repair wood', desc: 'Failing paint comes off, soft or rotted boards are flagged for replacement and nail heads are set and filled.' },
        { title: 'Prime bare wood and patches', desc: 'Primer seals raw wood, especially board ends, which soak up water and are the first spots to fail.' },
        { title: 'Caulk the right joints only', desc: 'Joints that should move get flexible caulk. Seams that must drain, like the bottom of clapboards, are left open.' },
        { title: 'Two finish coats', desc: 'Coats go on within the temperature and dryness range the product allows, not just when the calendar says so.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Around Rutland and What They Ask For',
      columns: ['Siding', 'Typical prep', 'Common issue', 'Note'],
      rows: [
        ['Wood clapboard', 'Scrape, prime bare spots, caulk joints', 'Peeling at lower courses and board ends', 'Most common on older houses in town.'],
        ['Cedar shingles', 'Clean, check for cupped shingles, prime or stain', 'Cupping and mildew on shaded sides', 'Stain soaks in; paint forms a film.'],
        ['Vinyl', 'Wash, usually not painted', 'Fading and warping with dark colors', 'Painting is an option only with the right coating.'],
        ['T1-11 and plywood panel', 'Seal edges, prime, topcoat', 'Delamination at the bottom', 'Edges absorb water first.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year on a Hill',
      intro: 'Windows are real but narrower than near the coast.',
      items: [
        { title: 'Thaw and the April walk-around', text: 'Good for estimating and repairs, since winter damage shows clearly. Surfaces are often still too cold or wet for painting.' },
        { title: 'Dry weeks of high summer', text: 'The main window. Walls dry between storms and temperatures stay in the product range through most of the day.' },
        { title: 'September on the hill', text: 'Still a good time, with cool nights that need watching. Painting late in the day can trap dew in the film.' },
        { title: 'Dormant exterior season', text: 'Exterior painting generally waits. Planning, color choices and booking happen now for the next season.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Estimate in Rutland',
      items: [
        'Does the plan treat each wall by its exposure, or is it one scope for the whole house?',
        'How will the paint be removed on a house built before 1978?',
        'Who decides which boards are replaced and who does the carpentry?',
        'What is the minimum temperature for each product used?',
        'How will shrubs, gardens and the driveway be protected?',
        'Are barns, garages and sheds part of the quote or separate?',
        'What happens if rain interrupts the schedule?',
      ],
    },
  ],
  faqs: [
    { q: 'What is the best time of year to paint a house in Rutland?', a: 'Generally late spring through early fall, when daytime and overnight temperatures stay within what the paint label allows. On a high lot, shoulder seasons can be cold at night, so a painter should watch the forecast, not just the date.' },
    { q: 'Why does the paint on my north wall peel faster?', a: 'North walls stay damp, because they get little sun and hold snow and morning dew. Moisture pushes against the paint from behind and grows mildew in front. The wall needs cleaning, drying and a breathable system.' },
    { q: 'Do I need to replace rotted siding before painting?', a: 'Rotted boards should be replaced or repaired first, because paint will not hold on soft wood. Small areas can be patched with epoxy; larger sections should be replaced.' },
    { q: 'Is it worth painting an old barn or outbuilding on a Rutland property?', a: 'Often, if the structure is sound. Paint extends the life of the boards, but peeling, rough-sawn lumber takes more prep and more paint than a house wall, so quote it separately.' },
    { q: 'How does a painter handle a very tall wall or gable?', a: 'With extension ladders, scaffolding or lift equipment set up on firm ground. Slopes and soft soil on larger lots make setup a real part of the plan, not an afterthought.' },
  ],
  links: [
    { label: 'Interior painting in Rutland', href: '/rutland/interior-painting', note: 'What the inside of an older hill-town house needs.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product background for freeze-thaw and UV.' },
    { label: 'Lead paint in older homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What to know before scraping begins.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'Another Worcester County town with older housing.' },
    { label: 'Free estimate', href: '/contact', note: 'Send the address and a few photos through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'rutland/cabinet-refinishing',
  title: 'Cabinet Refinishing in Rutland, MA: Kitchens Redone',
  description:
    'Cabinet painting and refinishing for Rutland MA kitchens: farmhouse, ranch and colonial layouts, finish options, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Rutland, MA',
  lede:
    'Existing cabinet boxes and doors sprayed or brushed to a durable finish, so a Rutland kitchen changes without a gut renovation.',
  intro: [
    'In a town of large lots and houses that range from antique farmhouses to later colonials, kitchens range just as widely. One may have solid maple doors from decades ago, another a laminate or thermofoil box from a rental-era upgrade. Which finish works depends on what is under the existing surface, so the first step is identifying the material.',
    'Because Rutland is a bedroom community where many residents commute and cook at home in the evening and on weekends, cabinets here get daily hard use. Fingerprints around pulls, grease near the range and winter-wet hands at the sink all test a finish. This page explains how refinishing works, when it is the sensible choice and when replacing is the honest answer.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Keep the Boxes or Start Over?',
      intro: 'The decision is mostly about the condition of the boxes.',
      columns: ['Situation', 'Refinish', 'Replace', 'Our read'],
      rows: [
        ['Solid wood doors, sound boxes, dated color', 'Works well', 'More work than needed', 'Refinish.'],
        ['Layout is the problem', 'Does not change it', 'Allows new layout', 'Replace.'],
        ['Water-swollen particleboard at the sink', 'Cannot fix swelling', 'Removes the problem', 'Replace the damaged run, refinish the rest.'],
        ['Peeling thermofoil', 'Possible with the right bond coat', 'Clean slate', 'Depends on how much has lifted.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens in a Spread-Out Hill Town',
      paragraphs: [
        'Antique farmhouses in town often have kitchens that were added or rebuilt at some point, with cabinets that are decades newer than the house. Rooms are sometimes irregular, with sloped ceilings and cabinets built to fit around chimneys. Those custom fits are a reason to keep the boxes and change the finish.',
        'Mid-century ranches and capes frequently carry stained wood or painted wood cabinets with plain flat-panel or simple raised-panel doors. They are usually sturdy, and the door style takes a painted finish cleanly.',
        'Newer colonials may have builder-grade boxes with oak or maple veneer. Oak’s open grain shows through paint unless it is filled, which is a decision worth making before the color is chosen.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Where Your Doors Go During the Job',
      intro: 'Doors usually leave the house; boxes are done in place.',
      steps: [
        { title: 'Label and remove doors', desc: 'Every door and drawer front is numbered, hardware is bagged, and hinges are tagged to their openings so everything returns to its spot.' },
        { title: 'Degrease and sand', desc: 'Kitchen surfaces carry invisible grease. A strong cleaner and scuff sanding give the primer something to bite.' },
        { title: 'Fill and repair', desc: 'Old hardware holes, dents and open grain are filled and sanded flush where the style calls for it.' },
        { title: 'Prime with the right bonding coat', desc: 'Wood, laminate and thermofoil each want a specific primer, chosen after testing on a hidden spot.' },
        { title: 'Apply finish coats', desc: 'A hard-wearing cabinet enamel goes on in thin coats, with drying time between. Rushing is the main reason cabinet paint chips.' },
        { title: 'Reinstall and adjust', desc: 'Doors go back, hinges are adjusted for even gaps, and new pulls are fitted if you are changing them.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Problems We Warn Owners About',
      items: [
        { title: 'Visible oak grain', text: 'Fill the grain for a smooth look, or accept the texture as a feature. Both are valid; surprise is the problem.' },
        { title: 'Edges that chip first', text: 'Door edges and the cabinet frame near the dishwasher take the most wear. Thin coats and full cure time reduce chipping.' },
        { title: 'White that turns cream', text: 'Some oil-based finishes yellow over time. A modern waterborne enamel avoids most of that.' },
        { title: 'Humidity near the sink', text: 'The cabinet under the sink and the one beside the range see steam and splashes, so seal edges and inside faces well.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Decide These Before Booking Cabinet Work',
      items: [
        'Are the boxes solid wood, veneer, laminate or thermofoil?',
        'Do you want painted, stained or a two-tone look?',
        'Will hardware stay or change, and are the existing holes reusable?',
        'How long can the kitchen be without doors?',
        'Is the paint sprayed on site, or are doors finished off site?',
        'What is the cure time before you can load shelves with dishes?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work Around Rutland Life',
      items: [
        { title: 'January kitchen downtime', text: 'Often the easiest time to take a kitchen out of service, since it is indoor work and the ground is frozen anyway.' },
        { title: 'April airflow', text: 'Good, though opening windows for ventilation on damp days slows drying.' },
        { title: 'Humid July days', text: 'Warm, dry air helps finishes cure, but humid days can slow it. Plan around summer cookouts and visitors.' },
        { title: 'Pre-Thanksgiving deadline', text: 'Holidays are the pressure point. Aim to finish before the heaviest cooking weeks start.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can the cabinets in my Rutland farmhouse kitchen be painted?', a: 'Usually yes, if the boxes are solid and the doors are not badly damaged. A painter should test for finish type and check for water damage near the sink first.' },
    { q: 'How many years should a cabinet finish hold up in a busy Rutland kitchen?', a: 'It depends on prep, product and use. Careful cleaning, sanding and a proper bonding primer matter more than the brand on the label. Daily wear at edges will eventually show on any finish.' },
    { q: 'Will oak cabinets look smooth when painted?', a: 'Not unless the grain is filled first. Oak has an open grain that telegraphs through paint. Filling takes more steps but gives a smoother, more modern look.' },
    { q: 'Do I have to move out of the kitchen while it is being refinished?', a: 'You can usually stay in the house, though the kitchen will be limited while doors are off. A temporary prep area for dishes helps.' },
    { q: 'Is refinishing better than buying new doors only?', a: 'New doors on old boxes can work if the door style is the issue. Refinishing keeps the existing parts and often costs less than replacing, but it will not change door shape or layout.' },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at when each option makes sense.' },
    { label: 'Interior painting in Rutland', href: '/rutland/interior-painting', note: 'Repaint the walls and trim to match new cabinets.' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'Sheen choices for kitchens.' },
    { label: 'Cabinet refinishing in Shrewsbury', href: '/shrewsbury/cabinet-refinishing', note: 'A nearby town with newer kitchens.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'rutland/commercial-painting',
  title: 'Commercial Painting in Rutland, MA for Local Businesses',
  description:
    'Commercial painting for Rutland MA businesses: small shops, offices and institutional space, occupied-space scheduling, and a free estimate by online form.',
  h1: 'Commercial Painting in Rutland, Massachusetts',
  lede:
    'Painting for small shops, offices, service buildings and community spaces in a bedroom town, scheduled around the hours you are open.',
  intro: [
    'Rutland is largely residential. The regional planning commission describes it as a bedroom community, so commercial space tends to be small: a shop along Main Street, an office, a service garage, a church hall or a building tied to the town center. Painting these is less about large-scale logistics and more about doing neat work without closing for days.',
    'The practical questions are timing, odors, customer access and surface type. A business open to the public needs a plan for entrances, a quiet schedule and low-odor products where possible. This page explains how that planning works for a town the size of Rutland, and what to ask any contractor first.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scoping a Rutland Business Repaint',
      intro: 'Put these on paper before anyone gives a number.',
      items: [
        'Which areas are public-facing and which are back-of-house?',
        'What are your hours, and which days are the slowest?',
        'Is any space used by children, such as a daycare or tutoring room?',
        'What year was the building built, and has it been used as housing?',
        'Do you need work done in sections to keep a room usable?',
        'Who approves colors if you rent the space?',
        'Are there signs, fixtures or shelves that need moving?',
      ],
    },
    {
      kind: 'prose',
      heading: 'What a Small-Town Commercial Job Looks Like Here',
      paragraphs: [
        'Rutland businesses are mostly owner-run and mostly small, so the person approving the paint is often the person who also unlocks the door each morning. That changes the conversation. There is rarely a facilities department to coordinate with, which means the painter has to plan around deliveries, appointments and customers the owner already juggles.',
        'Many buildings here also serve double duty. A space may be a shop on weekdays and a meeting room on weekends, or an office attached to a house or a barn. Surfaces then vary within one building: plaster in one room, drywall in another, rough timber in a third. A written scope that names each area keeps the quote clear.',
        'Exterior commercial work follows the same hill-town rules as houses. Entrances take wind and snow, and a storefront facing the weather needs more prep than one under a porch roof. Because the town sits high, short dry windows matter, so book exterior work early in the season.'
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You See in a Small Hill Town',
      items: [
        { title: 'Old houses turned into offices', text: 'Old homes made into professional offices keep residential trim and plaster. They need residential-style prep with commercial scheduling.' },
        { title: 'Small retail along Main Street', text: 'Storefronts need clean entrances, quick turnaround and exterior touch-ups that fit the building’s character.' },
        { title: 'Service garages and shops', text: 'Walls take grease and impacts, so durable coatings and washable finishes matter more than color.' },
        { title: 'Halls and civic or church spaces', text: 'High ceilings and long walls mean access equipment, plus careful timing around services and events.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping a Rutland Shop Open Mid-Project',
      intro: 'A sequence built around keeping the doors unlocked for customers.',
      steps: [
        { title: 'Choose a zone plan', desc: 'The space is divided into areas finished one at a time, so a counter or reception area stays usable.' },
        { title: 'Shift to off-hours where possible', desc: 'Early mornings, evenings or closed days handle the loudest and smelliest steps, like sanding and priming.' },
        { title: 'Mask and protect fixtures', desc: 'Shelving, registers, flooring and displays are covered or moved, with a clear path for customers.' },
        { title: 'Use low-odor, quick-dry products', desc: 'Waterborne coatings reduce smell and let you reopen the area sooner.' },
        { title: 'Ventilate and clean daily', desc: 'Fans, open doors where safe and end-of-day cleanup mean you open to a tidy space every morning.' },
        { title: 'Walk the finished area', desc: 'You inspect each zone and approve it before the crew moves to the next.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'When an Older Commercial Building Has a Residential Past',
      intro:
        'A shop in an old house, or a room used for a daycare, can fall under the same lead-safe rules as a home. Ask the owner what the space has been used for.',
      permit: {
        authority: 'U.S. EPA RRP Program: rentals and child-occupied space',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov, RRP coverage',
        rules: [
          'The rule covers housing and child-occupied facilities, such as childcare centers and preschools, built before 1978.',
          'A landlord or property management company renting a pre-1978 home must comply when work disturbs paint.',
          'Property managers who do or offer this work themselves must become lead-safe certified firms.',
          'A purely commercial building with no residential or child-occupied use is not the target of the rule, so building history matters.',
        ],
      },
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Rutland Surface',
      columns: ['Surface', 'Suggested coating type', 'Why', 'Trade-off'],
      rows: [
        ['Office walls', 'Washable matte or eggshell', 'Hides flaws, resists scuffs.', 'Not as scrubbable as satin.'],
        ['Restrooms and kitchenettes', 'Satin or semi-gloss', 'Handles moisture and cleaning.', 'Shows wall flaws more.'],
        ['Metal doors and rails', 'Direct-to-metal enamel', 'Resists rust and wear.', 'Needs clean, dry metal.'],
        ['Warehouse or garage walls', 'Heavy-duty acrylic', 'Takes abuse and washes down.', 'Less decorative.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around the Rutland Calendar',
      items: [
        { title: 'Snowbound months', text: 'Interior work fits well. Entrances need extra floor protection from snow and salt.' },
        { title: 'Pre-summer refresh', text: 'Good time for refreshes before summer visitors and events.' },
        { title: 'July 4 week and storefronts', text: 'Exterior storefront work fits here, and the town’s July 4 celebration is worth avoiding for sign-front work.' },
        { title: 'Before the holiday rush', text: 'Finish exterior jobs before cold nights, and book interior work before the holiday rush.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can a business in Rutland stay open while it is being painted?', a: 'Often yes, with zone planning, low-odor coatings and work in off-hours. The most disruptive steps, like sanding and priming, can be pushed to evenings or closed days.' },
    { q: 'How do I get a commercial painting estimate for a small Rutland space?', a: 'Send the address, a rough square footage, the type of use and photos through the online estimate form. A site visit usually follows so the scope can be written accurately.' },
    { q: 'Do landlords or tenants decide the paint colors?', a: 'It depends on the lease. Many leases require landlord approval for colors and finishes, so check before ordering anything.' },
    { q: 'What if my commercial space was once a house?', a: 'If it was built before 1978, the building’s history may bring lead-safe rules into play, especially when it housed renters or children. Tell your painter the building’s past uses up front.' },
    { q: 'Can storefront exterior painting be done in cold months?', a: 'Rarely. Most exterior coatings have minimum temperatures. A painter should plan exterior touch-ups for the warmer window and do interior work in winter.' },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling background.' },
    { label: 'Exterior painting in Rutland', href: '/rutland/exterior-painting', note: 'Storefront and building exteriors in a hill-town climate.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'Larger-scale commercial space nearby.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space and your hours through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const rutlandPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const rutlandHub: LocalPage = {
  key: 'rutland',
  title: 'Painting Contractor in Rutland, MA | Mass Painters Pro',
  description:
    'Painting in Rutland MA: interior, exterior, cabinet refinishing and commercial work for homes and businesses in the state’s geographic center.',
  h1: 'Painting Services in Rutland, Massachusetts',
  lede:
    'Four services for a high, spread-out town at the center of the state: interior, exterior, cabinets and commercial painting.',
  intro: [
    'Rutland is the geographic center of Massachusetts, with the Central Tree on Central Tree Road marking the spot. It is also a high town. The common sits around 1,200 feet, and the town is described as the highest between the Berkshires and the Atlantic. About 9,000 people live across 36.4 square miles and five villages: New Boston, West Rutland, Muschopauge, North Rutland and Turkey Hill.',
    'That mix of altitude, space and age shapes painting here. Houses are widely spaced, many are old, and the weather is harsher than closer to Worcester. This page gives an overview of what painting involves in Rutland and points to the page for each service.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Jobs, Four Pages',
      intro: 'Pick the one that matches what you need.',
      items: [
        { title: 'Plaster, trim and stairwells', text: 'Plaster, trim, ceilings and lead-safe prep for older rooms. See the interior painting page for Rutland.' },
        { title: 'Clapboard, shingle and barn board', text: 'Wind, snow and freeze-thaw on a high lot, plus siding types and season windows. See exterior painting.' },
        { title: 'Farmhouse and ranch kitchens', text: 'Refinishing boxes and doors for farmhouse, ranch and colonial kitchens. See cabinet refinishing.' },
        { title: 'Business space', text: 'Occupied-space scheduling for small shops and offices. See commercial painting.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Elevation Is the First Thing to Understand',
      paragraphs: [
        'Painters near the coast worry about salt and humidity. In Rutland the worry is altitude. Wind is stronger, snow lingers on shaded walls and temperatures swing across freezing more often. A paint job that looks fine in July can start to fail by the second or third winter if the prep was thin.',
        'Because lots are large, there is also more to paint: long fronts, barns, garages and outbuildings. A good estimate here counts every structure and notes which ones take the harshest exposure.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule That Applies to Older Rutland Buildings',
      intro: 'If the building predates 1978, lead-safe practices are part of any paid paint job.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'When Each Kind of Work Fits the Year',
      items: [
        { title: 'Cold-season jobs', text: 'Interior painting and cabinet refinishing are the natural jobs. Exterior work waits.' },
        { title: 'Mud-season estimating', text: 'Estimates and repairs, while winter damage is still visible.' },
        { title: 'Best stretch for a full repaint', text: 'The main exterior window, with long dry spells between storms.' },
        { title: 'October before the hard frost', text: 'A second exterior window until nights turn cold, and a good time to book winter interior work.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Rutland Estimate Moving',
      steps: [
        { title: 'Describe the project', desc: 'Use the online form to say what you want painted, the approximate age of the building and any known problems.' },
        { title: 'Send photos', desc: 'Pictures of peeling areas, cracked plaster or the kitchen help narrow the scope before a visit.' },
        { title: 'Walk the property', desc: 'A site visit covers the details photos miss, like soft wood, shaded walls and access for equipment.' },
        { title: 'Review a written scope', desc: 'The scope should list prep, products, coats and what is not included, so you can compare it with other bids.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Putting the Villages on the Map',
      paragraphs: [
        'Rutland is divided into five villages, New Boston, West Rutland, Muschopauge, North Rutland and Turkey Hill, and the character of a job changes a little between them. Some roads hold older farmhouses on big parcels, others mix later houses with open land. Either way the same four services apply.',
        'The town also draws visitors to the Mass Central Rail Trail, the Midstate Trail and Rutland State Park, and it has a bed and breakfast in the historic Rufus Putnam House. Properties that host guests or sit beside public trails often want fresher exteriors and tidier entrances, which is worth mentioning when you ask for an estimate.',
        'Distance matters too. Worcester is about 13 miles away, so material delivery and crew travel are part of planning. A clear description of the property and access in your first message saves a trip.'
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Know Before Choosing a Painter in Rutland',
      items: [
        'Does the painter ask what year your building was built?',
        'Is the estimate written by wall or room, not just a total?',
        'How will prep differ on your shaded and weather-facing sides?',
        'What is the plan for lead-safe work if the building is old?',
        'Will the painter name the products and number of coats?',
        'How are barns, garages and outbuildings handled?',
      ],
    },
  ],
  faqs: [
    { q: 'What painting services are available in Rutland, MA?', a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with details specific to the town.' },
    { q: 'Is Rutland’s climate really harder on paint than nearby towns?', a: 'Its high elevation means stronger wind and more freeze-thaw cycling than lower sites near Worcester. That makes surface prep and timing matter more.' },
    { q: 'How do I request an estimate if I live in Muschopauge or North Rutland?', a: 'Use the online form on the site and include the address. Villages across Rutland are covered the same way, and a visit is arranged after the form.' },
    { q: 'Do I need to be home for an estimate visit?', a: 'For an interior or cabinet estimate, yes, since the painter needs to see the rooms. For an exterior-only estimate, access to the property is often enough.' },
    { q: 'Can one project combine inside and outside work?', a: 'Yes. Many owners schedule exterior work in the warm months and interior or cabinet work in winter, with one scope covering both.' },
  ],
  links: [
    { label: 'Interior painting in Rutland', href: '/rutland/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Rutland', href: '/rutland/exterior-painting', note: 'Wind, snow and siding.' },
    { label: 'Cabinet refinishing in Rutland', href: '/rutland/cabinet-refinishing', note: 'Kitchen updates.' },
    { label: 'Commercial painting in Rutland', href: '/rutland/commercial-painting', note: 'Business space.' },
    { label: 'Painting in Worcester', href: '/worcester', note: 'The nearest city, about 13 miles away.' },
  ],
};
