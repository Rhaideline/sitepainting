import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SHERBORN, MA: research notes.
 *
 * Sources actually opened:
 *  - The Trustees, Rocky Narrows page: thetrustees.org/place/rocky-narrows/
 *    (274 acres, South Main Street / Route 27, 01770, next to Sherborn Town Forest)
 *  - EPA Renovation, Repair and Painting Program page:
 *    epa.gov/lead/renovation-repair-and-painting-program
 * Seen only in search summaries (not opened, so no permit box is built on them):
 *  - Sherborn Center Local Historic District (1983) and the Edwards Plain-Dowse's Corner
 *    National Register district; settlement 1652, incorporation 1674; country estates
 *    along the Charles River c. 1900-1930.
 * The town and state sites refused connections during research, so local historic
 * district rules are described only as "check with the town".
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The federal government banned lead-based paint in homes, childcare facilities and preschools in 1978, so any home built before then may have it under later coats.',
    'EPA says any renovation, repair or painting project in a pre-1978 home that has lead-based paint can easily create dangerous lead dust.',
    'The RRP Rule requires anyone paid to disturb painted surfaces in pre-1978 homes and child-occupied facilities to be certified in lead-safe work practices, including sole proprietors.',
    'In general the rule does not cover homeowners working on their own pre-1978 home, but it does apply if you rent out part of the house, run a childcare business in it, or flip it.',
    'EPA lists Massachusetts among the states authorized to operate their own RRP program, so confirm the state-level details when you hire.',
  ],
};

export const sherbornProfile: CityProfile = {
  slug: 'sherborn',
  county: 'Middlesex County',
  zips: ['01770'],
  areas: ['Sherborn Center', 'Dowse’s Corner', 'Edwards Plain', 'Farm Pond area', 'South Main Street corridor along the Charles River'],
  housing:
    'Sherborn is a small, semi-rural town about 18 miles southwest of Boston and mostly single-family. It was settled in 1652 and incorporated in 1674, so the town still holds genuine antique farmhouses and center-village houses. Between roughly 1900 and 1930 country estates were built along the Charles River in the eastern and southern parts of town, and the bulk of today’s housing is colonial and contemporary houses from the 1960s through the 1990s on large lots.',
  ground:
    'The Charles River runs along the town’s southern and eastern edge, with wetland and river-valley land beside it, and Farm Pond sits near the center. Much of the town is wooded, with big lots, mature trees and a lot of conservation land, which means shade, damp and falling debris on many houses.',
  landmarks: [
    'Rocky Narrows Reservation (274 acres, The Trustees), the “Gates of the Charles”',
    'Sherborn Town Forest, next to Rocky Narrows',
    'The Charles River',
    'Farm Pond',
    'Sherborn Center Local Historic District',
    'Edwards Plain-Dowse’s Corner National Register district',
  ],
  roads: ['Route 16', 'Route 27 (South Main Street)', 'Snow Street', 'Forest Street'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'sherborn/interior-painting',
  title: 'Interior Painting in Sherborn, MA: Old Houses & Estates',
  description:
    'Interior painting for Sherborn MA homes, from 1650s-era farmhouses to 1980s colonials. Lead-safe prep, trim and plaster notes, and a free estimate form.',
  h1: 'Interior Painting for Sherborn Homes, Antique to Contemporary',
  lede:
    'Rooms, trim, stairwells and ceilings painted with the age of your Sherborn house in mind, including lead-safe prep where the walls date from before 1978.',
  intro: [
    'Few Massachusetts towns of Sherborn’s size hold such a wide spread of ages on one road. Settlement began in 1652 and the town was incorporated in 1674, so around Sherborn Center and Dowse’s Corner you can find houses whose rooms have been repapered, replastered and repainted for generations. A few miles away, a 1985 colonial on a wooded acre has flat drywall, builder-grade trim and a very different set of needs.',
    'That mix is why an interior painting quote in Sherborn should start with the house, not the square footage. Old plaster behaves differently from drywall, wide pine boards behave differently from stock casing, and anything built before 1978 carries a lead question that a responsible painter raises before sanding rather than after. This page walks through what that looks like room by room and what to ask before you hire.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Walls: Plaster, Drywall and Everything Between',
      paragraphs: [
        'In an antique Sherborn house the walls are often not one material. A front parlor may keep original plaster over lath, the kitchen added in a later century may be drywall, and a long-ago ell may have been skim-coated over older boards. Each surface takes primer differently. Plaster with hairline cracks needs those cracks opened, filled and tape-reinforced if the paint is to stay flat, while a newer drywall room mostly needs seams and nail pops checked.',
        'Houses from the 1960s through the 1990s, which make up much of the town, are usually simpler: drywall, hollow-core doors and painted trim that has seen several coats. The common problem there is not structure but sheen. Years of flat builder paint scuff under fingerprints, and glossy trim paint yellows next to a bright wall. Knowing what is already on the surface decides which primer is needed and whether a deglosser comes first.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Rules That Matter for a Pre-1978 Sherborn Interior',
      intro:
        'With a settlement date in the 1600s, a good share of Sherborn’s housing predates the 1978 lead paint ban. These are the points from EPA’s own page that apply to a painter working in your rooms.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Order on a Typical Sherborn Job',
      intro: 'The sequence below keeps dust away from finished work and keeps you out of rooms as little as possible.',
      steps: [
        {
          title: 'Walk-through with a moisture eye',
          desc: 'We note stains near chimneys, bathrooms and window heads first. A ceiling stain on a house with trees overhanging the roof may be a roof or flashing issue, and painting over it only hides it for a season.',
        },
        {
          title: 'Protect floors, wide boards and built-ins',
          desc: 'Wide pine or old oak floors get rosin paper or breathable coverings, not plastic that traps moisture. Built-in cupboards and mantels are masked and sealed shut.',
        },
        {
          title: 'Repair before primer',
          desc: 'Cracks, nail holes, loose paint edges and failed caulk are fixed first. On pre-1978 surfaces the repair step follows lead-safe containment rather than dry sanding.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Bare plaster patches, stain blockers over water marks, and bonding primer over old glossy trim each get their own product. One universal primer rarely does all three jobs.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top down keeps drips off finished surfaces. Trim goes last so that doors, casings and baseboards get the crispest lines against dry wall paint.',
        },
        {
          title: 'Final walk with a light',
          desc: 'We check touch-ups with you in the room, under the lighting you actually live with, before tape and coverings come off.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Sherborn’s Houses Ask of the Trim and Woodwork',
      intro: 'Woodwork is where age shows most, and where a rushed job is easiest to spot.',
      items: [
        {
          title: 'Many layers on old casings',
          text: 'Window and door casings in older houses can hold a century of coats. Loose sections are scraped back under containment, edges feathered and the profile kept sharp rather than filled with paint.',
        },
        {
          title: 'Wide baseboards and raised-panel doors',
          text: 'Paneled doors take time: panels, then rails, then stiles, in that order, so the finish reads as one surface. Brush marks show on glossy doors, so sheen choice matters.',
        },
        {
          title: 'Hand rails and spindles on staircases',
          text: 'Hand rails see the most hand oil and wear. They get cleaned, scuff-sanded and recoated with a durable enamel rather than wall paint.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes by Room in a Wooded, Damp-Prone Town',
      intro: 'Sherborn’s river valley, trees and big lots mean more humidity in basements, baths and shaded rooms. Sheen is a practical choice as much as a visual one.',
      columns: ['Room', 'Typical sheen', 'Why it fits', 'Watch for'],
      rows: [
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and resists steam.', 'Mildew near vents and shower walls; fix the fan before repainting.'],
        ['Living and dining rooms', 'Matte or eggshell', 'Hides small wall flaws, especially on old plaster.', 'Touch-ups can flash; repaint a whole wall instead of spots.'],
        ['Trim and doors', 'Satin to semi-gloss', 'Takes knocks and cleaning.', 'Yellowing of oil-based coats beside white walls.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Antique House Gets Painted',
      intro: 'Use these whether you talk to us or anyone else.',
      items: [
        'Was the house built before 1978, and how will the painter keep lead dust contained while preparing surfaces?',
        'Will old plaster cracks be opened and filled, or just covered with thick paint?',
        'Which rooms will be primed with stain blocker, and why?',
        'How will wide-plank floors and built-ins be protected?',
        'Is trim being scraped and sanded, or only repainted over loose coats?',
        'Which sheen goes on which room, and can I see a sample on my own wall?',
        'What is the plan for furniture, closets and the rooms I need to keep using?',
        'Who checks the finished work with me before the job is called complete?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know if my Sherborn house has lead paint?',
      a: 'Any house built before 1978 may. EPA notes that lead-based paint was banned for homes in 1978 and that painting or renovating a pre-1978 home can create dangerous lead dust. A test kit or a lab test of a paint chip gives you a real answer, and you can ask a painter how they contain dust whatever the result.',
    },
    {
      q: 'Can a painter just paint over the old plaster in my antique Sherborn home?',
      a: 'Only if the surface is sound. Loose plaster, wide cracks and crumbling skim coats need repair first. Painting over them tends to show the same cracks within a season or two.',
    },
    {
      q: 'Are interior changes in a Sherborn Center historic house reviewed by the town?',
      a: 'Interior work is generally outside the scope of local historic district review, which looks at exterior features visible from public ways, but it is sensible to confirm with the town for your specific address if you plan any structural or exterior-facing change at the same time.',
    },
    {
      q: 'What sheen should I use on old woodwork?',
      a: 'Satin or semi-gloss is the usual choice because it cleans easily and reflects less light than high gloss, which exaggerates dents and brush marks in older wood. A sample on a hidden section of your own trim tells you more than a chip.',
    },
    {
      q: 'My Sherborn basement smells musty. Should I paint it?',
      a: 'Not first. Painting over damp walls traps the problem and peels. Address the source, whether that is grading, gutters or a missing dehumidifier, then use a mildew-resistant primer on clean, dry surfaces.',
    },
  ],
  links: [
    { label: 'Exterior painting in Sherborn', href: '/sherborn/exterior-painting', note: 'Interior and exterior work often get sequenced together on older houses.' },
    { label: 'Cabinet refinishing in Sherborn', href: '/sherborn/cabinet-refinishing', note: 'A kitchen refresh can match the rooms you are repainting.' },
    { label: 'Guide to interior painting in Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'Prep, products and timing across the state.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More background on why age matters.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the form to describe your house and rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'sherborn/exterior-painting',
  title: 'Exterior House Painting in Sherborn, MA: Shade & Damp',
  description:
    'Exterior painting for Sherborn MA houses under big trees near the Charles River. Mildew, clapboard and shingle prep, season windows and what to ask.',
  h1: 'Exterior Painting for Sherborn Houses Under the Trees',
  lede:
    'Clapboard, shingle and trim work planned around wooded lots, river-valley humidity and a New England freeze-thaw cycle.',
  intro: [
    'Drive down South Main Street or any of the side roads and a pattern shows up: houses set back on large lots, tucked under oaks and maples, with woods behind them. That is lovely, and it is hard on paint. Shade keeps siding wet longer after rain and dew, falling leaves and pollen collect on horizontal trim, and branches rub or drop debris on roofs and gutters.',
    'The Charles River runs along the south and east of town, and Farm Pond sits near the center, so humidity in low, sheltered spots is higher than on an open hilltop. Add the freeze and thaw of a Massachusetts winter and the result is predictable: north sides go green first, south sides chalk and crack first, and trim that touches the ground or a deck fails first. A good exterior job here is mostly an exercise in finding why paint failed last time.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Wooded Sherborn Lot',
      intro: 'Walk around your house in daylight and compare each side. The four patterns below explain most of what you will find.',
      items: [
        {
          title: 'The green north wall',
          text: 'Algae and mildew grow where sun rarely reaches. Painting over them without cleaning only gives the growth a new place to live. The wall needs washing, a mildew-killing step, then paint that is designed to resist it.',
        },
        {
          title: 'The sun-cooked south side',
          text: 'Afternoon sun dries out the paint film, which then chalks, loses flexibility and cracks along wood grain. This side usually needs the most scraping and priming.',
        },
        {
          title: 'Bottom courses and corner boards',
          text: 'Wood close to the ground wicks moisture and takes splash from rain and shoveled snow. Peeling here often means a drainage or grade issue, not a paint issue.',
        },
        {
          title: 'Sills and thresholds that hold water',
          text: 'Horizontal surfaces hold water. Open joints and failed caulk let it into the wood. Fixing the joint is cheaper than replacing the sill later.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding on Sherborn Houses and How Each Takes Paint',
      intro: 'Antique, estate-era and later houses carry different cladding. Each wants a different method.',
      columns: ['Siding', 'Where you see it', 'Prep it needs', 'Common problem'],
      rows: [
        ['Wood clapboard', 'Antique and center-village houses, many colonials', 'Scrape loose paint, spot-prime bare wood, replace split boards, caulk joints.', 'Layers of old paint cracking in alligator patterns.'],
        ['Cedar shingles', 'Estate-era and many later houses', 'Wash, let dry, prime or stain depending on whether they were painted or left natural.', 'Mildew and curling where trees shade the roof edge.'],
        ['Vinyl or aluminum', 'Updated older houses', 'Wash; painting is possible with the right product, but color is limited by heat absorption.', 'Warping if dark colors absorb too much sun.'],
        ['Fiber cement or composite', 'Newer additions and some 1990s houses', 'Clean and prime cut edges.', 'Seams and cut ends absorbing water.'],
        ['Brick and stone accents', 'Chimneys, foundations, some older walls', 'Typically left alone; masonry paint only if already painted.', 'Peeling where moisture is trapped behind the coating.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Sherborn Exterior',
      steps: [
        {
          title: 'Inspect with a screwdriver and a ladder',
          desc: 'Soft wood probes easily. We mark rot, loose boards and open joints, and flag what a carpenter should fix before paint.',
        },
        {
          title: 'Wash and treat for growth',
          desc: 'Siding is washed at moderate pressure, with a mildew treatment on shaded walls. Then it must dry fully, which can take days in a damp week.',
        },
        {
          title: 'Scrape and sand by hand and tool',
          desc: 'Loose paint comes off, and edges are feathered. On houses built before 1978 this step follows lead-safe practices, the same EPA rules that apply to any painted surface in an older home.',
        },
        {
          title: 'Spot-prime and caulk',
          desc: 'Bare wood gets primer within the same day. Joints that move get flexible exterior caulk, and joints that should drain are left open.',
        },
        {
          title: 'Two finish coats in the right weather',
          desc: 'Paint is applied when surface and air temperatures are inside the product’s range and no rain is expected for the cure period.',
        },
        {
          title: 'Trim, doors and detail last',
          desc: 'Fine work goes on after the main field so that lap marks and drips do not undo it.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for a Damp, Wooded Town',
      intro: 'The window is shorter than most people think, and it moves with the weather, not the date.',
      items: [
        { title: 'Late April washdown window', text: 'Ground is thawing and leaves are not yet full, so light reaches the siding. Expect wet mornings. Good for washing and repairs.' },
        { title: 'June, when mornings dry out', text: 'Often the most reliable stretch. Warm, long days, but pollen and humidity vary. Painting is workable if surfaces are dry by mid-morning.' },
        { title: 'Midsummer on the hot south wall', text: 'Hot south walls can dry paint too fast. Work follows the shade around the house, and afternoon thunderstorms interrupt.' },
        { title: 'Early autumn before leaf drop', text: 'Cooler nights and lower humidity. Leaf drop starts, which is a nuisance for wet paint, so finish upper trim early.' },
        { title: 'Planning months, December through March', text: 'Exterior paint is usually not an option. Winter is for scheduling, color decisions and interior projects.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Color Choices and the Historic Centers',
      paragraphs: [
        'Sherborn has a local historic district around Sherborn Center, established in 1983, and a National Register district that includes Edwards Plain and Dowse’s Corner. The town describes the local district as one where exterior features visible from a public way are reviewed by an appointed Historic District Commission, with interior work not reviewed and many changes exempt. We did not open the current rules, so we cannot tell you whether repainting in an existing color is exempt for your address. Ask the town before choosing a new color or changing materials if your house is near the center.',
        'Outside those districts the standard is simpler: pick colors that suit the house and the street. A deep, muted body color against crisp white trim reads right on a colonial, while earthy tones suit shingle houses against the woods. Look at sample boards on the side of the house you see most, at morning, noon and dusk, before you commit.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before an Exterior Bid Is Signed',
      items: [
        'Will rotted boards and sills be replaced, or painted over?',
        'How will shaded walls be washed and treated for growth?',
        'How many coats are included on siding, and are trim and doors separate?',
        'Does the plan include caulking, and with what type for which joints?',
        'How are shrubs, gutters and air conditioners protected?',
        'What is the weather policy if rain interrupts a cure?',
        'Is the house in or near a historic district where color or material changes may need approval?',
        'For a pre-1978 house, how is lead-safe containment handled?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does my Sherborn house turn green on one side every year?',
      a: 'Shade and moisture. Where sun rarely reaches and trees keep air damp, algae and mildew grow on the paint film. Washing, a mildew treatment and a paint made to resist growth help, and so does trimming back branches to let light and air in.',
    },
    {
      q: 'When is the best time to paint a house in Sherborn?',
      a: 'Usually late spring to early fall, once nights stay warm enough for the product and surfaces are dry. Exact dates depend on the weather that year, not the calendar, so a flexible schedule works better than a fixed date.',
    },
    {
      q: 'Do I need approval to repaint a house near Sherborn Center?',
      a: 'It depends on whether your property sits in the local historic district and on what changes. The town reviews exterior features visible from public ways in that district. Check with the town before starting, especially if you want a new color.',
    },
    {
      q: 'Should I repaint or replace the siding on an older house?',
      a: 'If the wood is mostly sound, repaint after repairs. If boards are soft through large areas, replacing sections first makes the paint last. A probe test on the worst walls tells you which side of the line you are on.',
    },
    {
      q: 'Can cedar shingles be painted, or should they be stained?',
      a: 'Both are done. Stain keeps the grain and weathers gradually, paint gives a solid color and covers more flaws. A house that has been painted before generally stays painted, because stripping old coats from shingles is hard.',
    },
  ],
  links: [
    { label: 'Interior painting in Sherborn', href: '/sherborn/interior-painting', note: 'Old plaster, trim and lead-safe prep inside the same house.' },
    { label: 'Commercial painting in Sherborn', href: '/sherborn/commercial-painting', note: 'For churches, offices and other non-residential buildings.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product notes for freeze-thaw and humidity.' },
    { label: 'Exterior painting in Natick', href: '/natick/exterior-painting', note: 'The neighboring town to the east, with a denser mix of houses.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the siding and the shade on each side.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'sherborn/cabinet-refinishing',
  title: 'Cabinet Refinishing in Sherborn, MA: Refinish or Replace?',
  description:
    'Cabinet refinishing for Sherborn MA kitchens, from antique farmhouse cupboards to 1980s oak. Refinish vs replace, finishes, and a free estimate form.',
  h1: 'Cabinet Refinishing for Sherborn Kitchens',
  lede:
    'A practical look at refinishing oak boxes from the 1980s, painted cupboards in older houses and built-ins in estate-era homes.',
  intro: [
    'Sherborn kitchens come in more shapes than most towns. A house settled in the 1600s may have a kitchen that was moved, rebuilt and extended several times, while a 1980s colonial on a wooded lot probably still has its original raised-panel oak with honey-colored varnish. Both kinds of kitchen face the same question: is it worth keeping the cabinet boxes and changing their finish, or does the room need a full replacement?',
    'Refinishing is the smaller step, and it makes sense far more often than people expect. The boxes in older houses are frequently solid wood or good plywood, built tighter than many modern flat-pack units. What fails is the surface: worn varnish around the sink, grease film near the range and tired color. This page explains how to judge which route fits your kitchen and what a thorough refinish involves.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Routes for an Old Sherborn Kitchen',
      intro: 'The right answer depends on the boxes, the layout and how long you will stay in the house.',
      columns: ['Route', 'Best when', 'What changes', 'Limit'],
      rows: [
        ['Refinish in place', 'Boxes are sound and the layout works', 'Doors, drawer fronts and frames are cleaned, prepped, primed and sprayed or brushed in a new color.', 'Layout and door style stay as they are.'],
        ['Refacing', 'Boxes are sound but door style is dated', 'New doors and drawer fronts on the existing boxes, then finished.', 'Costs more than refinishing; boxes still show.'],
        ['Full replacement', 'Layout is wrong or boxes are damaged', 'New cabinets, possibly new countertops and plumbing moves.', 'Highest cost and longest disruption.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Types We See Around Sherborn',
      items: [
        { title: 'Antique-house kitchens', text: 'Painted wood cupboards, often with inset doors and older hardware. Layers of paint may need careful removal on edges, and original hinges can be kept if they work.' },
        { title: '1980s raised-panel oak', text: 'Warm varnish over open-grain oak. Grain shows through paint unless it is filled, so we discuss texture before the color.' },
        { title: 'Estate-era built-ins', text: 'Butler’s pantries and glass-front cabinets in larger older houses. These often deserve preserving and refinishing rather than tearing out.' },
        { title: '1990s thermofoil or laminate', text: 'Peeling edges are a sign the surface is failing. These need a different primer and, sometimes, new doors.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'The Finishing Sequence for a Kitchen Set',
      steps: [
        { title: 'Number and remove doors', desc: 'Doors, drawers and hardware come off and are labeled by location. Boxes stay in place and are masked.' },
        { title: 'Degrease thoroughly', desc: 'Kitchens carry a film of cooking oil, especially above the range. If it stays, paint will not hold.' },
        { title: 'Repair and fill', desc: 'Dings, old hardware holes and open grain are filled and sanded flat.' },
        { title: 'Bonding primer', desc: 'A primer designed for slick or stained surfaces goes on all parts, with a stain-blocking step over tannin-heavy oak.' },
        { title: 'Finish coats', desc: 'Two coats of a cabinet-grade enamel, sanded lightly between coats. Spraying gives the smoothest result; brushing and rolling is possible with the right product.' },
        { title: 'Cure before reinstall', desc: 'Doors rest flat while the film hardens. Rehanging too early leaves prints in the finish.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Commit to Refinishing Sherborn Cabinets',
      items: [
        'Are the boxes solid, with no swollen bottoms near the sink?',
        'Does the layout work, with the dishwasher, range and sink where you want them?',
        'Do you want the grain visible, or a smooth painted look?',
        'Are your hinges and drawer slides in working order, or due for replacement?',
        'Will the countertop be changing soon, and in what order?',
        'Which room will serve as a kitchen while doors are off?',
        'Is the finish a catalyzed or water-based enamel, and how long should it cure before heavy use?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Old Cabinet Boxes Are Often Worth Keeping',
      paragraphs: [
        'In a house with real age, cabinets are part of how the kitchen sits in the building. Replacing them can mean disturbing plaster, flooring and plumbing that were never designed for modern standard sizes. Refinishing keeps that fit and avoids the cascade of hidden repairs.',
        'In a newer house the argument is different: boxes are plentiful and consistent, and a good refinish turns an outdated finish into a current one without touching the layout. Where the structure is sound, spending on better countertops or lighting often delivers more than new boxes.',
        'We are honest about the exceptions. Swollen particleboard, failed laminate and collapsed shelves do not take a coating well. If that is what your kitchen has, replacement or partial replacement is the sounder choice.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around the Sherborn Year',
      items: [
        { title: 'Shut-window winter kitchens', text: 'Windows stay shut, so ventilation is limited. Low-odor products and fans make this workable, and it is a quiet season for scheduling.' },
        { title: 'Slow cure in the spring thaw damp', text: 'Humidity rises with the thaw. Finishes cure more slowly in damp weather, so allow for longer rest times.' },
        { title: 'Summer cure with the windows open', text: 'Open windows help with ventilation, but high humidity can slow cure. Early-day starts avoid the worst heat.' },
        { title: 'Pre-holiday dry fall', text: 'Dry air and moderate temperatures are friendly to coatings, and the kitchen is ready before holiday cooking.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1980s oak cabinets in a Sherborn colonial be painted smooth?',
      a: 'They can be painted, but oak has an open grain that shows through unless filled. A grain filler step gives a smoother look, while skipping it gives a textured, more traditional painted look. Decide which you prefer before color samples.',
    },
    {
      q: 'Will refinishing my Sherborn kitchen cabinets cost less than new ones?',
      a: 'Generally it is a smaller project than replacement, because the boxes, layout and countertops stay. The exact difference depends on the kitchen, so compare written estimates for both routes rather than assuming.',
    },
    {
      q: 'How well does a refinished finish hold up around a busy sink and range?',
      a: 'It depends on prep, product and use. A well-prepared surface with a cabinet-grade enamel wears well, but high-touch areas near the sink and range may show wear first. Gentle cleaners help.',
    },
    {
      q: 'What should I do with the hardware on my old farmhouse cabinets?',
      a: 'Keep it if it works and suits the house. Old hinges and latches can be cleaned and reused, and new pulls can fill old holes if sizes match. Mismatched holes can be filled and redrilled.',
    },
    {
      q: 'Can cabinets with peeling thermofoil be refinished?',
      a: 'Sometimes. If the peeling is limited, the film can be removed and the underlying surface primed. If the substrate is swollen or damaged, new doors are usually the better route.',
    },
  ],
  links: [
    { label: 'Interior painting in Sherborn', href: '/sherborn/interior-painting', note: 'Wall and trim color to go with the new cabinet finish.' },
    { label: 'Sherborn painting overview', href: '/sherborn', note: 'All four services, and how Sherborn’s houses shape them.' },
    { label: 'Cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller look at the trade-offs.' },
    { label: 'Cabinet refinishing in Framingham', href: '/framingham/cabinet-refinishing', note: 'The larger neighbor to the north, with different housing mix.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share kitchen photos and the door count.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'sherborn/commercial-painting',
  title: 'Commercial Painting in Sherborn, MA: Small-Town Spaces',
  description:
    'Commercial painting in Sherborn MA for offices, civic spaces, churches and farm-stand style retail. Occupied-space scheduling and prep. Free estimate form.',
  h1: 'Commercial Painting for Sherborn Businesses and Institutions',
  lede:
    'Offices, civic and institutional buildings, and small shops in a town where the business footprint is modest and the buildings are often old.',
  intro: [
    'Sherborn is a small, semi-rural town, and its commercial landscape matches. There is no sprawling retail strip. Instead, work tends to be in small offices, civic and institutional buildings, churches, service businesses and the occasional converted house or barn. Many of those buildings are old, many are near the center and the river, and almost all of them stay in use while painting happens.',
    'That shapes commercial painting here. Schedules have to respect church services, town meetings and office hours. Older buildings bring lead questions and delicate plaster. Exterior work near the historic center may involve review. This page covers what a business or institution manager in Sherborn should know and ask.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scoping a Painting Project for a Small Building',
      intro: 'A clear scope prevents surprises. Gather these before asking for a bid.',
      items: [
        'The approximate age of the building, and whether any part dates before 1978.',
        'Which spaces can be closed, and for how long.',
        'Whether the building is in or near a local historic district.',
        'The surfaces involved: plaster, drywall, wood, masonry, metal.',
        'Who must be informed: tenants, staff, congregation, board.',
        'The finish expectations for public areas versus back rooms.',
        'Any access limits: stairs, ladders, parking, delivery hours.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Town and What Each Needs',
      items: [
        { title: 'Churches and meeting houses', text: 'High ceilings, plaster and tall windows. Scaffolding or lifts are common, and work often needs to fit between services and events.' },
        { title: 'Town offices, libraries and school rooms', text: 'Town offices, libraries and school spaces have fixed hours and accessibility needs. Quiet, low-odor work and clear signage matter.' },
        { title: 'Small offices and converted houses', text: 'Old residential structures serving as offices have residential-style trim and plaster, with commercial wear in halls and entries.' },
        { title: 'Barns, farm stands and shops', text: 'Rough wood and masonry, outdoor exposure and seasonal business cycles. Coatings must suit the surface and be done around peak season.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting Around People: How an Occupied Job Is Sequenced',
      steps: [
        { title: 'Agree on zones', desc: 'The building is divided into areas that can be closed in turn. Each zone gets a start and finish time, and everyone is told.' },
        { title: 'After-hours or weekend prep', desc: 'Dusty work like sanding and masking is done when the building is empty where possible.' },
        { title: 'Low-odor products in shared air', desc: 'Where ventilation is limited, product choice and fans keep smells down.' },
        { title: 'Daily close-out', desc: 'Tools and coverings are cleared each day. Wet paint signs and barriers mark what to avoid.' },
        { title: 'Walk-through with the manager', desc: 'A punch list is made and cleared before the last coverings are lifted.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Suits Which Sherborn Building Surface',
      columns: ['Surface', 'Typical coating', 'Why', 'Watch for'],
      rows: [
        ['Office and meeting-room walls', 'Washable matte or eggshell', 'Handles cleaning without glare.', 'Corners and chair-rail height take scuffs.'],
        ['Corridors and entries', 'Scrubbable satin', 'High traffic needs wipe-clean surfaces.', 'Door edges and switch plates.'],
        ['Exterior wood trim', 'Exterior acrylic enamel', 'Flexes with weather.', 'Shade-side mildew.'],
        ['Metal railings and doors', 'Rust-inhibitive primer plus enamel', 'Prevents bleeding rust.', 'Missed pits leave rust spots.'],
        ['Masonry', 'Breathable masonry coating', 'Lets moisture escape.', 'Trapped moisture causes peeling.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Older Buildings Near the Center: What Changes the Plan',
      paragraphs: [
        'The town describes a local historic district around Sherborn Center, set up in 1983, where exterior features visible from public ways are reviewed by a Historic District Commission. A separate National Register district covers Edwards Plain and Dowse’s Corner. We could not open the current rules, so confirm your building’s status and what applies to repainting versus changes before ordering materials. A written confirmation from the town is worth getting for a board or committee record.',
        'Interior surfaces of old civic or church buildings can be fragile. Original plaster, painted woodwork and decorative details need gentle prep. Lead questions apply to any pre-1978 building, so ask your painter about containment and whether the building has been tested.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around a Small Town’s Calendar',
      items: [
        { title: 'Quiet-summer church and school windows', text: 'Churches and school spaces are often quieter, which makes summer a natural window for interior work and for exterior work on the same buildings.' },
        { title: 'Return of meetings and school terms', text: 'Dry weather suits exterior wood and metal, but town meetings and school terms return, so interior work shifts to evenings.' },
        { title: 'Exterior pause, interior holiday work', text: 'Exterior work stops. Interiors are workable around holidays and events if ventilation is planned.' },
        { title: 'Spring outdoor-event prep', text: 'Prep for outdoor season and events. Exterior work resumes when it is dry and warm enough.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Sherborn business paint while staying open?',
      a: 'Often yes, with zoning of the space, low-odor products and a schedule that puts noisy or dusty work after hours. It takes more planning than an empty building, so raise it at the first conversation.',
    },
    {
      q: 'What should a church or civic committee ask a painter before approving a bid?',
      a: 'Ask about containment for pre-1978 surfaces, protection of historic finishes, scaffolding or lift plans and a written scope with what is excluded. Bring the building’s history to the table.',
    },
    {
      q: 'Does repainting a building near Sherborn Center need approval?',
      a: 'It can, if the property is in the local historic district and the work changes exterior features visible from a public way. Confirm with the town for your address, ideally in writing, before work begins.',
    },
    {
      q: 'How do we pick finishes for a small office in an old house?',
      a: 'Match the use. Entry halls and corridors need scrubbable finishes, offices can use calmer matte walls, and old trim needs durable enamel. A sample in the actual light helps.',
    },
    {
      q: 'What makes painting a barn or shop different from an office?',
      a: 'Surfaces are rough, exposure is higher and the business may have a seasonal calendar. Prep is heavier, products differ, and the schedule has to avoid the busy season.',
    },
  ],
  links: [
    { label: 'Exterior painting in Sherborn', href: '/sherborn/exterior-painting', note: 'Siding, trim and weather notes for building exteriors.' },
    { label: 'Commercial painting tips for Massachusetts', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning guidance for business owners.' },
    { label: 'Commercial painting in Framingham', href: '/framingham/commercial-painting', note: 'The nearest larger commercial center.' },
    { label: 'Commercial painting in Sudbury', href: '/sudbury/commercial-painting', note: 'Another neighbor with village-center buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the building and its hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const sherbornHub: LocalPage = {
  key: 'sherborn',
  title: 'Painters in Sherborn, MA: Interior, Exterior & More',
  description:
    'Painting in Sherborn MA: antique farmhouses, estate-era homes and wooded colonials. Interior, exterior, cabinet and commercial work, with local notes.',
  h1: 'Painting in Sherborn, Massachusetts',
  lede:
    'A town of old roads, big lots and river-valley woods, and how those things shape the painting your house or building needs.',
  intro: [
    'Sherborn sits about 18 miles southwest of Boston in Middlesex County, with ZIP code 01770. Settlement dates to 1652, the town was incorporated in 1674, and the Charles River defines its southern and eastern edge. Rocky Narrows, a 274-acre Trustees reservation on South Main Street (Route 27), is the best-known piece of the landscape, and Sherborn Town Forest sits beside it.',
    'For painting, that means a town where old and new houses stand side by side, where tree cover keeps many walls damp, and where a few buildings sit inside historic districts. This page is the starting point: a read on what is distinctive here and where to go for each of our four services.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built in Layers: Why Sherborn Houses Differ',
      paragraphs: [
        'Antique farmhouses and center-village houses go back to the earliest settlement. Between about 1900 and 1930, country estates were built along the Charles River in the eastern and southern parts of town. Much of the housing today is colonial and contemporary houses from the 1960s through the 1990s, on large wooded lots.',
        'Each layer has its own painting needs. Antique houses ask about plaster, old trim and lead. Estate-era houses bring large surfaces and detailed exteriors. Later houses are simpler to prepare, but their trim and finishes are often tired after thirty or forty years.',
        'Geography adds a second layer. Route 16 and Route 27 carry most traffic through town, but much of Sherborn is quiet side roads, woodland and conservation land, including Rocky Narrows and the town forest. That tree cover is the single biggest influence on exteriors here: it shades siding, holds moisture and drops leaves and needles onto trim and gutters. When you plan work, think about which walls never dry out as much as which colors you like.',
        'Because the town is small, many projects here are one-off jobs on unusual houses rather than repeats of one plan. A fair estimate starts with photos and a few honest answers about the age, the surfaces and what has failed before.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Seen Through Sherborn',
      intro: 'Each page below goes deep on one service and one angle of the town.',
      items: [
        { title: 'Rooms and woodwork', text: 'Plaster, drywall and wide-board trim in houses of every age, with lead-safe prep for pre-1978 homes. See /sherborn/interior-painting.' },
        { title: 'Shade and weather on siding', text: 'Shade, damp and freeze-thaw on clapboard and shingle houses under mature trees. See /sherborn/exterior-painting.' },
        { title: 'Kitchen cabinet decisions', text: 'Refinish or replace decisions for antique cupboards and 1980s oak kitchens. See /sherborn/cabinet-refinishing.' },
        { title: 'Occupied small buildings', text: 'Churches, civic buildings and small offices that stay in use during work. See /sherborn/commercial-painting.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Hub Path: Form to Final Walk-Through',
      steps: [
        { title: 'Send the form', desc: 'Use the online estimate form to describe your house, the rooms or sides you have in mind and anything you are unsure of.' },
        { title: 'Describe the age and surfaces', desc: 'The year built and the surfaces involved tell us whether lead-safe steps, plaster repair or rot repair belong in the scope.' },
        { title: 'Review the written scope', desc: 'A good scope lists prep, products, coats and exclusions so you can compare it with other bids.' },
        { title: 'Agree on a schedule', desc: 'Weather, school terms, events and your own routine all affect when work should happen.' },
        { title: 'Walk the finished job', desc: 'Check touch-ups together, in daylight, before sign-off.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Project by House Age in Sherborn',
      columns: ['House age', 'Likely first project', 'Key concern', 'Related page'],
      rows: [
        ['Antique, before 1900', 'Exterior scrape and repaint, or plaster-room refresh', 'Old paint layers, lead, historic review near the center', '/sherborn/exterior-painting'],
        ['Estate-era, 1900 to 1930', 'Large exterior and trim detail', 'Scale, access and woodwork', '/sherborn/exterior-painting'],
        ['1960s to 1990s colonial', 'Interior refresh or kitchen cabinets', 'Tired finishes, yellowed trim, dated oak', '/sherborn/cabinet-refinishing'],
        ['Institutional or business', 'Occupied-space interior plan', 'Scheduling and ventilation', '/sherborn/commercial-painting'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Local Details Worth Checking Before Any Job',
      items: [
        'Is your house in or near the Sherborn Center local historic district, or the Edwards Plain and Dowse’s Corner area? Ask the town.',
        'Was it built before 1978? If so, ask how lead dust will be controlled.',
        'Which sides of the house stay damp because of trees or the river valley?',
        'Are there gutters or grading issues that wet the siding?',
        'Do you want the same color or a change?',
        'Which rooms must stay usable during interior work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting in a Wooded River Town',
      items: [
        { title: 'Spring inspection and repair', text: 'Inspection and repair season. Wet mornings and pollen mean exterior painting starts late in the season.' },
        { title: 'Summer follows the shade', text: 'The main exterior window, following the shade around the house.' },
        { title: 'Fall trim before leaf drop', text: 'Cooler, drier days for finishing trim before leaves fall.' },
        { title: 'Winter interiors and planning', text: 'Interior projects, cabinet work and planning for spring.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What makes painting in Sherborn different from nearby towns?',
      a: 'A mix of antique, estate-era and later houses on large wooded lots. Tree cover keeps many walls damp, and some properties sit in historic districts. Each affects prep, products and approvals.',
    },
    {
      q: 'Where in Sherborn are the historic districts?',
      a: 'The town has a local historic district around Sherborn Center, established in 1983, and a National Register district covering Edwards Plain and Dowse’s Corner. Confirm your address with the town.',
    },
    {
      q: 'Do you serve all of Sherborn, including the river side of town?',
      a: 'Mass Painters Pro serves Massachusetts, and Sherborn is part of that area. Use the estimate form to share your address and project.',
    },
    {
      q: 'How do I start a painting project in Sherborn?',
      a: 'Fill in the online estimate form with your address, house age and what you want painted. Photos and notes about problem areas help you compare scopes.',
    },
    {
      q: 'Is it better to do the exterior or interior first?',
      a: 'If water is getting in, fix and paint the exterior first, because moisture undoes interior work. Otherwise start with whichever bothers you most.',
    },
  ],
  links: [
    { label: 'Interior painting in Sherborn', href: '/sherborn/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Sherborn', href: '/sherborn/exterior-painting', note: 'Shade, damp and siding.' },
    { label: 'Cabinet refinishing in Sherborn', href: '/sherborn/cabinet-refinishing', note: 'Refinish versus replace.' },
    { label: 'Commercial painting in Sherborn', href: '/sherborn/commercial-painting', note: 'Occupied buildings and old civic spaces.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to start.' },
  ],
};

export const sherbornPages: LocalPage[] = [interior, exterior, cabinets, commercial];
