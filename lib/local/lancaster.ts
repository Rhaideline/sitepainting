import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LANCASTER, MA. Research notes:
 *  - Worcester County; settled 1643 as Nashaway, incorporated 1653; 28.2 sq mi;
 *    ZIPs 01523 and 01561 (South Lancaster); 8,441 residents (2020); 2,788 housing
 *    units, 81.5% owner-occupied (Wikipedia, from Census data).
 *  - Center Village District, NRHP 1977: Main Street (Route 70) on a ridge east
 *    and north of a bend in the Nashua River; First Church of Christ (Bulfinch,
 *    1816), Town Hall (1908), Thayer Memorial Library (1868), Center School (1904);
 *    nearly all wood frame, 1.5 to 2.5 stories, mostly 19th century.
 *  - North Village Historic District, NRHP 1977: North Main Street (Route 117),
 *    22 buildings, clapboard, mostly built before 1860 (Federal and Greek Revival).
 *  - Access: I-190 Exit 17; Route 2 Exits 103 and 105.
 *  - EPA RRP page opened (epa.gov). The mass.gov lead page returned 403, so no
 *    Massachusetts Lead Law claims are made. No local historic district rule was found.
 */

const EPA_BASE = {
  authority: 'U.S. Environmental Protection Agency (RRP Rule)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'The RRP Rule requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified and trained in lead-safe work practices.',
    'The requirement covers all firms, including sole proprietorships.',
    'EPA says the rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply to rentals, home-based childcare and flipped houses.',
    'EPA lists Massachusetts among the states that run their own authorized RRP program, so confirm the state firm-certification requirements as well.',
  ],
};

const EPA_RRP: PermitFact = { ...EPA_BASE, rules: [EPA_BASE.rules[0], EPA_BASE.rules[2]] };
const EPA_RRP_FIRMS: PermitFact = { ...EPA_BASE, rules: [EPA_BASE.rules[1], EPA_BASE.rules[3]] };
const EPA_RRP_CARE: PermitFact = {
  ...EPA_BASE,
  rules: ['EPA says renovation of child-occupied facilities built before 1978 must be done only by lead-safe certified renovation firms.', EPA_BASE.rules[2]],
};

export const lancasterProfile: CityProfile = {
  slug: 'lancaster',
  county: 'Worcester County',
  zips: ['01523', '01561 (South Lancaster)'],
  areas: ['Lancaster Center', 'North Village', 'South Lancaster'],
  housing:
    'Lancaster has about 2,788 housing units and roughly 81.5% are owner-occupied. The village cores hold old wood-frame houses: the Center Village District along Main Street is mostly 19th-century clapboard, with a few from the 1700s, and the North Village on North Main Street is 22 buildings, most built before 1860 in Federal and Greek Revival styles. Beyond the villages the town is 28 square miles, so newer single-family houses sit on larger lots.',
  ground:
    'The town center sits on a north-south ridge above a bend in the Nashua River, and the river forms the edge of the historic district on two sides. Homes on the ridge are exposed to wind, while homes near the river and its low ground stay damp longer after rain and fog. About 1.8% of the town’s area is water. Tree cover is heavy in a town this size.',
  landmarks: [
    'First Church of Christ, designed by Charles Bulfinch (completed 1816)',
    'Thayer Memorial Library (opened 1868)',
    'Lancaster Town Hall (1908) and Center School (1904)',
    'Center Village District and North Village Historic District (both National Register, 1977)',
    'Nashua River',
    'Former Atlantic Union College campus, South Lancaster',
  ],
  roads: ['Route 70 (Main Street)', 'Route 117', 'Route 2 (Exits 103 and 105)', 'I-190 (Exit 17)', 'Lunenburg Road', 'Shirley Road'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'lancaster/interior-painting',
  title: 'Interior Painting in Lancaster, MA: Old Plaster to New',
  description:
    'Interior painting for Lancaster, MA homes: Center Village plaster and trim, North Village farmhouses and newer builds. Lead-safe prep, free estimate.',
  h1: 'Interior Painting for Lancaster, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted to fit what is actually behind the paint, from clapboard houses on Main Street to newer homes out toward Route 2.',
  intro: [
    'A Lancaster interior can be older than the state building code, or much newer, and often both within a few miles. The Center Village District on Main Street is mostly nineteenth-century wood-frame houses, a few from the 1700s, and North Village up on Route 117 is a cluster of 22 buildings, most built before 1860. Inside houses like those, the walls may be plaster over lath, the trim may carry a century of paint, and the floors are rarely level.',
    'Outside the villages the town spreads across 28 square miles, with roughly four in five homes owner-occupied. Those owners live with their rooms year round, which shapes how interior painting should be planned: room by room, with furniture, kids and pets in mind. This page covers what to expect from the walls, what to ask, and what lead-safe prep means in an older Lancaster house.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Plaster and Lath Tell You in a Main Street House',
      paragraphs: [
        'Houses along Main Street near the common were mostly built in wood frame at one and a half to two and a half stories. Walls of that age are often plaster over wood lath, sometimes patched with drywall after a leak or a rewiring job. Plaster is hard and cold to the touch, and it develops hairline cracks as the frame moves with the seasons. Those cracks reopen if they are only painted over.',
        'Good prep treats each crack on its merits. Hairline cracks get filled with a flexible compound, loose or hollow-sounding plaster is re-secured or cut out, and a bonding primer goes on any chalky or bare area before color. A skim coat helps where the surface has been patched many times. Ask the estimator to tap the walls with you and show you what they find, because the number of patched areas drives how long prep takes.',
        'Ceilings in older houses are often lower and may have stains from long-gone roof problems. Stain-blocking primer handles the mark, but the leak has to be found and fixed first.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Lancaster Interiors',
      intro:
        'Almost every house in the two historic districts predates 1978, and so do many around them. That brings federal lead rules into a simple repaint.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Done, From Furniture to Final Coat',
      intro: 'The order matters more than the brand, and it is the same whether the room is a Federal parlor or a family room.',
      steps: [
        { title: 'Walk-through with a flashlight', desc: 'Raking light across walls shows dents, pops and patches that are invisible overhead. Mark them before anything is moved.' },
        { title: 'Protect and contain', desc: 'Floors, stair treads and built-ins get covered, and in older homes sanding and scraping are contained rather than left to drift through the house.' },
        { title: 'Repair', desc: 'Cracks, nail pops and failed caulk lines are repaired and sanded smooth, then dust is removed so primer can bond.' },
        { title: 'Spot prime, then prime where needed', desc: 'Bare plaster, stains and fresh patches get the right primer. A full prime coat is worth it when changing from dark to light.' },
        { title: 'Ceilings, walls, then trim', desc: 'Working top to bottom keeps drips off finished surfaces; trim goes last so crisp lines are not nicked.' },
        { title: 'Final look in daylight and lamplight', desc: 'Check each room at the times you actually use it, and touch up before the drop cloths leave.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Where Each Wall Type Shows Up Around Lancaster',
      intro: 'The wall decides the prep, so identify it before comparing quotes.',
      columns: ['Surface', 'Typical setting', 'Common problem', 'Sensible prep'],
      rows: [
        ['Plaster on lath', 'Center Village and North Village houses, older farmhouses', 'Hairline cracks that reopen, loose patches', 'Re-secure loose areas, flexible filler, bonding primer'],
        ['Drywall', 'Newer homes and renovated additions', 'Visible seams, nail pops, rough finish near light', 'Skim problem seams, set pops, prime before paint'],
        ['Wood paneling or beadboard', 'Mudrooms, dens, old porches turned living space', 'Glossy old finish, grooves that collect dust', 'Degloss, fill gaps if wanted, use a bonding primer'],
        ['Mixed old and new', 'Houses with additions on a 19th-century core', 'Two textures that never match', 'Skim or texture-match so the seam does not telegraph'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Any Lancaster Painting Estimate',
      items: [
        'Does the quote name which rooms get walls, ceilings, trim, doors and closets?',
        'If the house was built before 1978, how will lead-safe practices be handled and who is responsible?',
        'What is the plan for plaster cracks: filler type, and how many coats of primer?',
        'How are floors, stairs and furniture protected, and who moves the furniture?',
        'Are old water stains tracked to a source before they are covered?',
        'Which finish is proposed for each area: flat for ceilings, washable for hallways, semi-gloss for trim?',
        'Is the paint low-odor for bedrooms, nurseries or home offices?',
        'Will you see sample patches before the whole room is committed?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Surprises in Older Lancaster Rooms',
      items: [
        { title: 'Out-of-square corners', text: 'Houses framed in the 1800s settle. Cutting a straight line along a bowed wall takes patience, and a little caulk where trim meets wall hides the gap.' },
        { title: 'Layered trim paint', text: 'Decades of coats blur crisp moldings. Careful stripping or sanding of loose layers brings the profile back before repainting.' },
        { title: 'Winter dryness cracks', text: 'Heating season dries plaster and wood. Painting in a stable, heated house keeps cracks from reopening so fast.' },
        { title: 'Grease haze near the stove', text: 'Kitchens and rooms near wood stoves carry a film that makes paint peel. Cleaning and priming those walls is not optional.' },
      ],
    },
  ],
  faqs: [
    { q: 'Do I need lead-safe work to repaint a house on Main Street in Lancaster Center?', a: 'If it was built before 1978, and most houses in the older villages were, a paid contractor must follow EPA lead-safe rules when paint is disturbed. Ask how it will be handled before signing.' },
    { q: 'Can plaster walls in an old Lancaster house be painted without skim coating?', a: 'Often yes, if cracks are filled and loose areas fixed. A skim coat is for walls that were patched many times or have a rough texture you dislike.' },
    { q: 'How long should an interior room be left before moving furniture back?', a: 'Paint is usually dry to the touch within hours, but cures for days. Ask your painter for the cure guidance on the specific product used.' },
    { q: 'Is it worth painting trim when I only want the walls refreshed?', a: 'Fresh walls beside tired trim make the trim look worse. Many owners add trim and doors at the same visit, and an estimate can price both ways.' },
    { q: 'What is a good time of year for interior painting in Lancaster?', a: 'Interiors can be painted any month. Winter is common because windows stay closed and the house is dry, though ventilation still matters for odor.' },
    { q: 'How do I pick a finish for a family room with kids and pets?', a: 'A washable matte or eggshell resists scuffs while hiding wall flaws. Higher gloss shows more imperfections, so save it for trim and doors.' },
  ],
  links: [
    { label: 'Lancaster exterior painting', href: '/lancaster/exterior-painting', note: 'Siding, trim and weather exposure outside the same house.' },
    { label: 'Lancaster kitchen cabinet refinishing', href: '/lancaster/cabinet-refinishing', note: 'Pair cabinets with a kitchen repaint.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More on what pre-1978 paint means for a project.' },
    { label: 'Interior painting in Clinton-side Worcester', href: '/worcester/interior-painting', note: 'See how the city to the south approaches interiors.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send room details through the form.' },
  ],
};

const exterior: LocalPage = {
  key: 'lancaster/exterior-painting',
  title: 'Exterior House Painting in Lancaster, MA | Mass Painters Pro',
  description:
    'Exterior painting in Lancaster, MA: clapboard prep, river-valley dampness, ridge wind and freeze-thaw. Plan your season and request a free estimate online.',
  h1: 'Exterior Painting in Lancaster, Massachusetts',
  lede:
    'Clapboard, trim and porches painted with the Nashua River valley, ridge wind and New England winters in mind.',
  intro: [
    'Lancaster houses live outdoors in two different climates. The town center sits on a north-south ridge above a bend in the Nashua River, so Main Street houses catch wind on open sides, while homes near the river and low ground stay damp after rain and fog. Roughly 1.8% of the town’s 28 square miles is water, and the rest is heavily wooded, which means shade, moss and slow drying on many north walls.',
    'The older houses add a second layer. The Center Village District is almost entirely wood frame, mostly nineteenth century, and North Village is 22 buildings with clapboard, most built before 1860. Exterior painting there is mostly paint-failure repair: scraping, repairing rot, priming bare wood and keeping water out of joints. This page lays out what to look for and what to ask.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Lancaster Painting Year, Month by Month',
      intro: 'Paint needs dry surfaces and mild temperatures to cure, and the window is narrower than most owners expect.',
      items: [
        { title: 'Thaw weeks, March to April', text: 'Wood is still wet from snowmelt. Work starts once clapboard has dried and nights stay above the product’s minimum temperature.' },
        { title: 'June, the open window', text: 'The best window opens: dry spells, long days and wood that has had time to dry out. Booking early matters.' },
        { title: 'August dew and river fog', text: 'Morning dew and humidity near the river can slow drying, so painters start later on shaded sides.' },
        { title: 'Crisp September stretch', text: 'Cool, dry weeks are good for finish coats. The window closes once nights approach the product’s lower limit.' },
        { title: 'Lancaster winter: estimates and planning', text: 'Exterior painting waits. This is the season for inspections, estimates and scheduling spring work.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Ridge Wind and River Damp Fail Paint Differently',
      paragraphs: [
        'On the Main Street ridge, wind-driven rain pushes water into open joints and behind loose paint on west- and north-facing walls. Failure shows up as peeling at the bottom edges of clapboards and around windows, where water enters and cannot leave.',
        'Down near the Nashua River and on low ground, the problem is time. Moisture lingers, shade keeps surfaces cool, and mildew and algae grow on north sides. Those homes need a wash before painting, and paint that resists mildew helps, but the first fix is trimming back shrubs and branches that hold moisture against siding.',
        'Both conditions point the same way: prep matters more than the number of coats. A well-prepped single system of primer and two topcoats will outlast a rushed one.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Find in Lancaster and How to Treat Them',
      columns: ['Siding', 'Where you see it', 'Typical failure', 'Right approach'],
      rows: [
        ['Wood clapboard', 'Center Village and North Village houses', 'Peeling, open joints, rot at the bottom courses', 'Scrape and sand, replace rot, prime bare wood, caulk joints'],
        ['Wood shingles', 'Older cottages and additions', 'Mildew, curling, uneven absorption', 'Wash, repair, use a primer that evens out porosity'],
        ['Vinyl', 'Newer subdivisions', 'Fading, chalk, can warp under dark paint', 'Clean and use paint suited to vinyl, avoiding very dark colors'],
        ['Fiber cement or composite', 'Recent builds and renovations', 'Edge swelling, caulk failure', 'Re-seal cut edges and recaulk before topcoat'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk the Perimeter Before You Ask for Bids',
      intro: 'Ten minutes outside gives you the details an estimator will want to talk through.',
      items: [
        'Press a screwdriver tip into the bottom clapboard and sill. Soft wood needs repair, not paint.',
        'Look for peeling that goes down to bare wood versus surface chalk.',
        'Check the north and shaded sides for green or black growth.',
        'Note failing caulk around windows, doors and corner boards.',
        'Look at gutters: overflowing gutters stain and rot the wall beneath.',
        'Find any porch ceilings, railings or steps that need their own coating system.',
        'Ask whether the house predates 1978 and, if so, how lead-safe practices will be handled.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Quietly Decide How Long a Paint Job Lasts',
      items: [
        { title: 'Corner boards and window sills', text: 'Horizontal surfaces collect water and fail first. Priming all cut ends and sealing joints stretches the life of the entire wall.' },
        { title: 'Paint on porches', text: 'Decks and steps need a coating built for foot traffic and constant water, not wall paint.' },
        { title: 'Dark colors on south walls', text: 'Dark colors absorb heat and can stress older wood and vinyl; a lighter shade often outlasts a dark one.' },
        { title: 'Hinged parts: shutters, doors, gates', text: 'Remove and paint hardware separately where possible so the finish is not cracked by opening and closing.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Wash, Dry, Scrape, Prime, Caulk: The Lancaster Sequence',
      steps: [
        { title: 'Gentle wash', desc: 'Low-pressure washing removes mildew and loose chalk without driving water behind the siding.' },
        { title: 'Dry time', desc: 'Painters wait until wood is actually dry, not just dry on the surface, before scraping and priming.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint comes off down to a sound edge, rotten boards are replaced, and cracks are filled.' },
        { title: 'Prime bare wood', desc: 'Primer is spot-applied to bare areas or over the whole wall where the old coating is thin or chalky.' },
        { title: 'Caulk and topcoats', desc: 'Joints get a flexible exterior caulk, then two finish coats are applied with a brush or sprayed and back-brushed.' },
      ],
    },
  ],
  faqs: [
    { q: 'When can exterior painting start in Lancaster after a snowy winter?', a: 'Once siding has dried through and overnight lows stay above the minimum on the paint label, usually late spring. Rushing onto damp wood leads to early peeling.' },
    { q: 'Does living near the Nashua River change how I should paint?', a: 'It can. Damp, shaded siding grows mildew faster, so washing, trimming vegetation and choosing mildew-resistant paint all help more than adding extra coats.' },
    { q: 'Is it better to scrape or strip old clapboard paint in a Center Village house?', a: 'Most houses only need loose paint removed to a sound edge. Full stripping is for thick, failing layers, and lead-safe methods apply to pre-1978 paint.' },
    { q: 'How do I tell rot from surface damage on trim?', a: 'Probe with a screwdriver. If it sinks in, the wood needs patching or replacement before painting; paint only protects sound material.' },
    { q: 'Can I paint a vinyl-sided house in Lancaster?', a: 'Often yes, with proper cleaning and paint made for vinyl, but dark colors can warp it. Ask for a recommendation for your siding.' },
    { q: 'Should I paint all four sides at once?', a: 'It gives an even look and finish age. Some owners phase a project across seasons by starting with the worst-weathered sides, which is a reasonable plan.' },
  ],
  links: [
    { label: 'Lancaster interior painting', href: '/lancaster/interior-painting', note: 'Match inside colors to the outside.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product types for freeze-thaw and humidity.' },
    { label: 'Exterior painting in Westborough', href: '/westborough/exterior-painting', note: 'A nearby town with a similar housing mix.' },
    { label: 'Lancaster painting overview', href: '/lancaster', note: 'All four services for Lancaster in one place.' },
    { label: 'Ask for an exterior estimate', href: '/contact', note: 'Share siding type and house age in the form.' },
  ],
};

const cabinets: LocalPage = {
  key: 'lancaster/cabinet-refinishing',
  title: 'Cabinet Refinishing in Lancaster, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Lancaster, MA: older village kitchens, newer builds, finish choices and when to replace instead. Free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Lancaster, Massachusetts',
  lede:
    'Sprayed or brushed cabinet finishes for Lancaster kitchens, with honest guidance on when refinishing beats replacing.',
  intro: [
    'Kitchens in Lancaster span a wide age range. In the Center Village and North Village districts the houses are mostly nineteenth century wood frame, and their kitchens have been rebuilt, extended or reworked over time. Cabinets there may be a mix of original built-ins, mid-century boxes and recent additions. Out in newer subdivisions, the cabinets are more likely uniform factory boxes with doors that have dulled but are structurally fine.',
    'With about four in five Lancaster homes owner-occupied, many people choose to improve the kitchen they already have. Refinishing keeps the cabinet boxes and gives them a new finish. It is not a fit for every kitchen, and this page explains where it works, where it does not, and what to ask.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Lancaster Kitchen Decision Table',
      intro: 'Match the option to the cabinets you actually have, not the finish you want.',
      columns: ['Option', 'Best when', 'Watch for', 'Disruption'],
      rows: [
        ['Refinish (paint or finish existing doors and boxes)', 'Solid wood or sturdy boxes, layout works, only the look is tired', 'Swollen or water-damaged boxes will not hide under paint', 'Doors leave for finishing; kitchen stays usable much of the time'],
        ['Reface (new doors, veneer on frames)', 'Frames are sound but door style is dated', 'Costs more than refinishing, and veneer edges need care', 'Moderate'],
        ['Replace (new cabinets)', 'Layout is wrong, boxes are failing, you want more storage', 'Longer lead times and possible plumbing and electric changes', 'High; kitchen is out of use'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Kitchen in a Main Street Farmhouse',
      paragraphs: [
        'A kitchen in a house like those along Main Street often has been added to over decades. You may find a run of old painted cabinets next to a newer wall of stock boxes, with several door styles and three or four different paint generations. Refinishing can unify them, but the old pieces need the most prep: the existing paint has to be degreased, deglossed and primed, and doors that have warped may need to be replaced.',
        'Layout matters too. Narrow galley layouts, low ceilings and cabinets that stop short of the ceiling are common in older houses. Refinishing does not change those, so be clear on whether the frustration is the finish or the floor plan. If it is the plan, no paint will fix it.',
        'In newer homes, the question is usually wear. Doors around the stove, sink and trash pull-out take the most abuse, and the finish there fails first.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Cabinet Condition Test Before You Book',
      intro: 'Do this at your own counter. It takes about fifteen minutes.',
      items: [
        'Open every door and drawer. Doors that hang crooked or drawers that stick may need hardware work first.',
        'Press the cabinet bottoms under the sink. Soft, swollen or stained particleboard cannot be saved.',
        'Look inside for peeling laminate or thermofoil lifting at the edges.',
        'Run a hand over door fronts near the stove to feel for greasy buildup.',
        'Check whether doors are solid wood, veneer, MDF or thermofoil, because each takes a different primer.',
        'Decide which hardware you will keep, change or fill.',
        'Measure the counter-to-ceiling gap if you want crown or soffit changes.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Doors Off, Finish On: Workflow in a Working Kitchen',
      steps: [
        { title: 'Label and remove', desc: 'Doors, drawer fronts and hinges are numbered so everything goes back where it started.' },
        { title: 'Degrease and sand', desc: 'Kitchen grease is the main reason cabinet paint peels, so cleaning comes before sanding.' },
        { title: 'Repair and prime', desc: 'Dents and open grain are filled, then a bonding primer suited to the material goes on.' },
        { title: 'Spray or brush finish coats', desc: 'Sprayed finishes lay flat and smooth; brushed finishes can look good on traditional painted cabinets when coats are leveled.' },
        { title: 'Cure and reinstall', desc: 'Doors are rehung only after the finish is hard enough to handle, and new hardware is set.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices and What Each Does to a Kitchen',
      items: [
        { title: 'Satin painted finish', text: 'Easy to wipe, hides small flaws and suits the farmhouse look common in older Lancaster homes.' },
        { title: 'Semi-gloss', text: 'Highly washable but shows every dent and brush mark, so it needs more prep.' },
        { title: 'Restaining real wood', text: 'Real wood doors can be restained to keep the grain; the cost is that prior finishes must be fully removed.' },
        { title: 'Painted uppers with a darker island', text: 'Painted uppers with darker base cabinets or an island add contrast without changing the layout.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead and Old Finishes on Pre-1978 Cabinets',
      paragraphs: [
        'Cabinets in a house built before 1978 may carry old lead-based paint, especially built-in pieces and pantry doors. Sanding is the step that creates dust. EPA’s renovation rule applies to paid work that disturbs painted surfaces in those homes, so ask how dust is contained and whether the contractor is certified before anyone sands.',
        'If you plan to refinish old built-ins yourself, treat the dust seriously: wet methods and cleanup that does not spread residue are the baseline.',
      ],
    },
  ],
  faqs: [
    { q: 'Will refinished cabinets in a Lancaster farmhouse look like new?', a: 'They can look much newer if the boxes are sound. Old cabinets with warped doors or water damage may need partial replacement to look right.' },
    { q: 'Will peeling thermofoil doors take a new finish in Lancaster kitchens?', a: 'Sometimes, with the right bonding primer, but peeling thermofoil usually has to be removed first. Ask whether the product is rated for your material.' },
    { q: 'How long does a cabinet job take compared with replacing?', a: 'Refinishing is generally shorter than a replacement, but the finish needs cure time. Expect your estimator to explain the sequence for your kitchen.' },
    { q: 'Do I have to empty all the cabinets?', a: 'You need to empty the ones being worked on. Boxes can be masked and finished in place while doors are done elsewhere.' },
    { q: 'Is it worth refinishing builder-grade cabinets in a newer Lancaster home?', a: 'If the boxes are solid and the layout works, yes. If you hate the layout or storage, putting money into new cabinets may be wiser.' },
    { q: 'Should I change the hardware at the same time?', a: 'It is easier before the finish goes on, since old holes can be filled. Changing the pull size means filling and redrilling.' },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A broader look at the decision.' },
    { label: 'Interior painting in Lancaster', href: '/lancaster/interior-painting', note: 'Walls and trim in the same kitchen.' },
    { label: 'Cabinet refinishing in Shrewsbury', href: '/shrewsbury/cabinet-refinishing', note: 'A nearby town with newer kitchens.' },
    { label: 'Request a cabinet estimate', href: '/contact', note: 'Include photos of doors and the sink base.' },
  ],
};

const commercial: LocalPage = {
  key: 'lancaster/commercial-painting',
  title: 'Commercial Painting in Lancaster, MA for Local Businesses',
  description:
    'Commercial painting in Lancaster, MA: Route 2 and I-190 access, civic and village buildings, occupied-space scheduling. Request a free estimate online.',
  h1: 'Commercial Painting in Lancaster, Massachusetts',
  lede:
    'Painting for offices, shops, institutions and small industrial buildings, scheduled around people who are still using the space.',
  intro: [
    'Lancaster is a town of 28 square miles with Route 2 and I-190 cutting through it: I-190 Exit 17 and Route 2 Exits 103 and 105 bring traffic to the town’s edges, while Main Street, Route 70 and Route 117 carry local business through the villages. Commercial painting here covers a broad mix: public buildings and churches in the village center, institutional campuses such as the former Atlantic Union College site in South Lancaster, small offices, shops and light industrial spaces.',
    'What separates commercial from residential work is not the paint. It is the schedule. A business has customers, staff, deliveries and sometimes inspections, and the painter has to fit around them. This page covers building types, scheduling and the questions a property manager or owner should ask.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types That Show Up in Lancaster',
      items: [
        { title: 'Town hall, library and church repainting', text: 'The Center Village District has a town hall from 1908, a library from 1868, a school from 1904 and a Bulfinch-designed church. Older public buildings often need careful surface repair and color decisions.' },
        { title: 'Campus and institutional buildings', text: 'South Lancaster’s former college campus and school buildings have many rooms, corridors and stairwells to repaint in sequence.' },
        { title: 'Main Street houses turned into offices', text: 'Main Street and Route 117 businesses are often in converted houses or small commercial buildings with mixed finishes.' },
        { title: 'Open-span shops and storage bays', text: 'Large open walls, high ceilings and equipment need masking, lifts and drying plans.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Working Around Open Doors and Business Hours',
      intro: 'A plan matters more than speed when people are still using the building.',
      steps: [
        { title: 'Site walk with the decision-maker', desc: 'Define scope, access, parking and which areas must stay open.' },
        { title: 'Phase by zone', desc: 'Break the building into areas so each can be closed, painted and reopened in turn.' },
        { title: 'After-hours or weekend windows', desc: 'High-traffic areas are often best done evenings or weekends; low-odor products reduce disruption.' },
        { title: 'Daily cleanup and sign-off', desc: 'Wet paint signs, protected floors and a quick walk-through at the end of each shift.' },
        { title: 'Final punch list', desc: 'Touch-ups are listed and fixed before the job is closed out.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior and Exterior Scope by Property Type',
      columns: ['Property type', 'Interior priorities', 'Exterior priorities', 'Scheduling concern'],
      rows: [
        ['Office or professional suite', 'Walls, ceilings, doors, accent walls', 'Entry door, trim, signage backdrop', 'Staff and client meetings'],
        ['Retail or service shop', 'Fast-drying finishes, durable corners', 'Storefront, facade, trim', 'Customer flow and seasonal sales'],
        ['Institutional or school', 'Corridors, classrooms, stairwells', 'Windows, doors, trim', 'School calendar and breaks'],
        ['Light industrial', 'Floors, walls, safety lines', 'Metal siding, doors, loading areas', 'Production shifts and deliveries'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Property Manager’s List Before a Commercial Bid',
      items: [
        'Square footage, wall height and ceiling type for each area to paint.',
        'Whether the building predates 1978, and any records of past lead testing.',
        'Hours the building can be accessed and what must stay open.',
        'Whether certificates of insurance or access badges are required by the owner.',
        'Color and finish specifications, or brand standards from a franchisor.',
        'Who signs off on completed zones.',
        'Whether low-odor or fast-cure products are needed for sensitive areas.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Older Public and Village Buildings With Care',
      paragraphs: [
        'Buildings in the Center Village District are mostly wood frame and nineteenth century. Exterior wood on a church or town building takes more weather on exposed walls, so surface repair and good priming matter more than top coats. If a building is on or within the National Register district, check with the owner or town about any color or material expectations before work begins; the district listing by itself is an honor, but a local board or lender may add rules.',
        'Paint on older buildings often has lead in lower layers. Where work disturbs painted surfaces in child-occupied facilities built before 1978, EPA requires a lead-safe certified firm.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Federal Lead Rule for Schools, Childcare and Rentals',
      intro: 'Commercial and institutional painting in older buildings can trigger EPA’s Renovation, Repair and Painting Rule.',
      permit: EPA_RRP_CARE,
    },
  ],
  faqs: [
    { q: 'Can a Lancaster business stay open while it is being painted?', a: 'Often yes, with phasing, after-hours work and low-odor products. The right approach depends on how customers move through the space.' },
    { q: 'What information do painters need to price a commercial space?', a: 'Square footage, ceiling height, current finishes, access hours and any brand or color specifications. Photos and a site visit fill in the rest.' },
    { q: 'Does a church or school building need special lead precautions?', a: 'If it is a child-occupied facility built before 1978, EPA requires a lead-safe certified firm for work that disturbs paint.' },
    { q: 'Who handles lifts or scaffolding for high walls?', a: 'It should be named in the estimate. Ask whether access equipment is included and who is responsible for safety.' },
    { q: 'How are landlords and tenants split on painting costs in commercial leases?', a: 'That depends on the lease. Check restoration and repainting clauses before ordering work, and keep written approval of colors.' },
    { q: 'Can exterior work on a storefront be done in winter?', a: 'Mostly no. Exterior coatings need dry, mild conditions, so winter is for interior jobs and planning spring exterior work.' },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling advice.' },
    { label: 'Lancaster exterior painting', href: '/lancaster/exterior-painting', note: 'Storefront and facade considerations.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'Larger-scale commercial work nearby.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Describe the property and schedule limits.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const lancasterPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const lancasterHub: LocalPage = {
  key: 'lancaster',
  title: 'Painting Contractor in Lancaster, MA | Mass Painters Pro',
  description:
    'Painting in Lancaster, MA: interior, exterior, cabinet refinishing and commercial work for Center Village, North Village, South Lancaster and beyond.',
  h1: 'Painting Services in Lancaster, Massachusetts',
  lede:
    'Four painting services for a river town of old village houses, newer homes and local institutions.',
  intro: [
    'Lancaster is the oldest town in Worcester County, settled in 1643 and incorporated in 1653 as Lancaster on the Nashua. Its housing reflects that. The Center Village District along Main Street was listed on the National Register in 1977 and is mostly wood frame, 19th century, with a few earlier houses, while North Village on Route 117 holds 22 buildings, most built before 1860. Around them are newer houses spread through 28 square miles of woods, fields and river valley.',
    'That variety is what a Lancaster painting project has to answer to. Here is how the four services map onto the town, with links to the page that goes deep on each.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built Along a River Bend and a Ridge',
      paragraphs: [
        'The town center sits on a north-south ridge above a bend in the Nashua River, and the river forms the edge of the historic district on two sides. South Lancaster is a separate village with its own ZIP, 01561, while the rest of the town uses 01523. Neighbors include Clinton, Bolton, Harvard, Shirley, Lunenburg, Leominster and Sterling.',
        'Houses and buildings in this setting face more than one kind of weather: wind on the ridge, damp near the river, shade under heavy tree cover. Paint choices and timing change with where a building stands.',
        'Roughly 81.5% of the town’s homes are owner-occupied, which makes painting a decision most residents make for a house they plan to keep. The 2,788 housing units are spread widely, so travel distance and access, from a Main Street driveway to a long lane off Lunenburg Road or Shirley Road, are part of planning a job.',
        'The town also reaches the highway system twice: I-190 at Exit 17 and Route 2 at Exits 103 and 105. That helps with deliveries and scheduling, and it is why Lancaster work often links to nearby towns such as Worcester or Westborough in how it is planned.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Lancaster Service Fits Which Project',
      items: [
        { title: 'Rooms and trim, Lancaster houses', text: 'Plaster walls, layered trim and lead-safe prep in older houses, plus fresh drywall rooms in newer ones. See the interior page.' },
        { title: 'Siding and trim, Lancaster houses', text: 'Clapboard prep, ridge wind, river damp and the short season window. See the exterior page.' },
        { title: 'Cabinet boxes in village and newer kitchens', text: 'Older village kitchens and builder-grade cabinets in newer homes. See the cabinet page.' },
        { title: 'Lancaster shops, offices and campus buildings', text: 'Civic buildings, school and campus spaces, small offices and shops. See the commercial page.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Each Kind of Painting Fits the Lancaster Calendar',
      items: [
        { title: 'Frozen-ground months in Lancaster', text: 'Interior rooms, cabinets and commercial interiors move forward while exteriors wait.' },
        { title: 'Lancaster siding dries out, April on', text: 'Exterior estimates begin as siding dries; inside work continues.' },
        { title: 'High season', text: 'Peak exterior season, including shaded, damp sides that dry slowly.' },
        { title: 'Last window before the Lancaster frost', text: 'A final exterior window, then a switch back to interior projects.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule That Applies to Many Lancaster Houses',
      intro: 'With so many houses predating 1978, the EPA lead rule is the one rule worth knowing before you hire anyone.',
      permit: EPA_RRP_FIRMS,
    },
    {
      kind: 'checklist',
      heading: 'Getting Ready to Ask for a Lancaster Estimate',
      items: [
        'Know the approximate year your house was built and whether it was ever added onto.',
        'Photograph the rooms, siding or cabinets you want painted.',
        'Decide whether you want the whole house or one area first.',
        'List any known problems such as peeling, stains, soft wood or cracks.',
        'Note when you would like work to start and any dates to avoid.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From the Online Form to a Finished Wall',
      steps: [
        { title: 'Send the form', desc: 'Describe the property, the services you want and your timing.' },
        { title: 'Estimate visit', desc: 'A walk-through confirms surfaces, prep needs and access.' },
        { title: 'Written scope', desc: 'Review what is included, from prep to number of coats.' },
        { title: 'Schedule and prepare', desc: 'Dates are set around weather and your calendar, and the property is protected.' },
        { title: 'Final walk-through', desc: 'You inspect the work and note any touch-ups before it is complete.' },
      ],
    },
  ],
  faqs: [
    { q: 'What does painting cost in Lancaster, MA?', a: 'It depends on the size, surfaces and prep, so a written estimate after a visit is the only reliable number. Online ranges rarely match an older house.' },
    { q: 'Do Lancaster painters work in South Lancaster as well as Lancaster Center?', a: 'The service area covers the whole town, including South Lancaster with ZIP 01561 and the rest of Lancaster under 01523.' },
    { q: 'How do I start a painting project in Lancaster?', a: 'Use the free estimate form on this site, describe the project and attach photos if you can. The next step is a visit to confirm scope.' },
    { q: 'Are there rules about house colors in the Lancaster historic districts?', a: 'The National Register listing alone does not set color rules for private owners. Check with the town or your lender for any local limits before choosing.' },
    { q: 'Is it practical to schedule rooms and siding under one Lancaster contract?', a: 'Yes. Combining them can simplify scheduling, though exterior work still depends on the weather window.' },
    { q: 'Which painting job should I do first on an older Lancaster house?', a: 'Fix water and rot issues first, then do the exterior in season, with interior work scheduled around it.' },
  ],
  links: [
    { label: 'Interior painting in Lancaster', href: '/lancaster/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Lancaster', href: '/lancaster/exterior-painting', note: 'Siding, weather and seasons.' },
    { label: 'Cabinet refinishing in Lancaster', href: '/lancaster/cabinet-refinishing', note: 'Refinish or replace.' },
    { label: 'Commercial painting in Lancaster', href: '/lancaster/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form.' },
  ],
};
