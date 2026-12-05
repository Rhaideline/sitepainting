import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WESTON, MA.
 *
 * Sources opened for this town:
 *  - Wikipedia "Weston, Massachusetts" (area 17.3 sq mi, 1.85% water, elevation 180 ft, ZIP 02493,
 *    more than half of housing built 1950-1979, postwar houses replaced by larger ones, 2,000+ acres of
 *    preserved land, one Local Historic District and ten National Register districts, named districts,
 *    reservoirs and aqueducts, Golden Ball Tavern, Case Estates, Regis College).
 *  - Wikipedia "Silver Hill Historic District (Weston, Massachusetts)" and the NPS nomination index
 *    (Queen Anne and Colonial Revival houses, mostly built by about 1920, Weston Land Company 1905).
 *  - SAH Archipedia essay on Weston (Colonial Revival look of Weston Center, early 1900s).
 *  - EPA Renovation, Repair and Painting program page (epa.gov/lead/renovation-repair-and-painting-program),
 *    opened in full: pre-1978 rule, sole proprietors, homeowner exemption, Massachusetts authorized.
 *  - Not verified, so not used as fact: which district is the single Local Historic District and whether
 *    its commission reviews paint color. The town site could not be opened.
 */

const LEAD_SAFE: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'Anyone paid to disturb painted surfaces in a home built before 1978 must be certified in lead-safe work practices, and EPA says that includes sole proprietorships.',
    'The rule covers homes, child care facilities and preschools built before 1978, the year the federal government banned lead-based paint for those uses.',
    'It does not apply to homeowners working on their own pre-1978 house, but it does apply if you rent all or part of the home or buy, renovate and sell houses for profit.',
    'Massachusetts is on EPA’s list of states authorized to run their own program, so the state handles certification locally.',
  ],
};

const LEAD_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'Scraping, sanding or power-washing old paint on the outside of a house built before 1978 is work the EPA rule is written for, because it throws chips and dust onto the ground and the plantings.',
    'A paid firm doing that work must be certified, and EPA states that even one-person firms are included.',
    'A homeowner doing the work on their own pre-1978 house is outside the rule, yet EPA still recommends hiring a certified, lead-safe contractor.',
    'Rental units and flipped houses are covered even when an owner does the work personally.',
  ],
};

export const westonProfile: CityProfile = {
  slug: 'weston',
  county: 'Middlesex County',
  zips: ['02493'],
  areas: ['Weston Center', 'Silver Hill', 'Kendal Green', 'Glen Road', 'Case’s Corner', 'Boston Post Road corridor'],
  housing:
    'More than half of Weston’s housing stock went up between 1950 and 1979, mostly single-family houses on large, increasingly expensive lots. Older pockets sit beside them: Silver Hill, laid out by the Weston Land Company in 1905, is mostly Queen Anne and Colonial Revival houses built by about 1920, and the town center took on its Colonial Revival look in the early 1900s. Many postwar houses have since been replaced by much larger ones.',
  ground:
    'Weston covers 17.3 square miles, only about 1.85 percent of it water, at roughly 180 feet of elevation. More than 2,000 acres (18 percent of the town) is preserved land with about 90 miles of trails, so many properties back onto woods, wetlands and tree canopy. Stony Brook, the Weston Reservoir and the Norumbega Reservoir shape the water side of town. For paint that means shade, leaf litter, damp north walls and full freeze-thaw cycles.',
  landmarks: [
    'Weston Center and Weston Town Hall (1917)',
    'First Parish Church (1888)',
    'Golden Ball Tavern museum',
    'Case Estates',
    'Weston Reservoir and Norumbega Reservoir',
    'Stony Brook',
    'Regis College',
    'Silver Hill Historic District',
    'Weston Art and Innovation Center',
  ],
  roads: ['Route 20 (Boston Post Road)', 'Route 30 (South Avenue)', 'Route 117 (North Avenue)', 'Route 128 / I-95', 'Massachusetts Turnpike (I-90)'],
  permits: [LEAD_SAFE],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'weston/interior-painting',
  title: 'Interior Painting in Weston, MA: Rooms, Trim, Lead',
  description:
    'Interior painting for Weston, MA homes, from 1905 Silver Hill Queen Annes to 1960s colonials: trim, tall rooms and lead-safe prep. Request an estimate.',
  h1: 'Interior Painting for Weston, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted with the age of your Weston house in mind: plaster and millwork in the old districts, big open rooms in the postwar colonials.',
  intro: [
    'Weston houses do not share one interior. Wikipedia’s summary of the town says more than half the housing stock was built between 1950 and 1979, so a large share of the rooms you would be painting are 1950s to 1970s colonials, capes and ranches with drywall, wide hallways and builder-grade trim. Next to them are the older pockets: Silver Hill was laid out by the Weston Land Company in 1905 and its houses are mostly Queen Anne and Colonial Revival, built by about 1920, with plaster walls, deep casings and staircases that have been repainted many times.',
    'A third group is newer and bigger. The same source notes that many postwar houses in town have been replaced by much larger ones, and those homes bring tall foyers, double-height family rooms and long stairwells where the real cost of an interior job is scaffolding and access, not paint. This page walks through what each of those situations asks of a painter, and what to ask before you sign.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Weston Rooms, Three Kinds of Prep',
      paragraphs: [
        'In a 1905 to 1920 house near Silver Hill, the walls are usually plaster over lath. Plaster develops hairline cracks at door corners and where the house has moved, and years of oil-based paint can leave trim that looks soft and rounded because the detail is buried under coats. Good prep there means scraping loose paint, patching with materials that bond to plaster, and sanding the millwork flat before any primer goes on.',
        'In a 1950s to 1970s house, which is where most of Weston’s interiors sit, the walls are drywall and the trim is simpler. The common issues are nicotine or kitchen-grease film on ceilings, flat builder paint that marks when it is touched, and hollow-core doors with heavy brush marks. The fix is cleaning, a stain-blocking primer where needed, and a finish with enough durability for the family rooms.',
        'In a new or rebuilt large house, the walls are fresh drywall with a lot of surface area. The questions turn to sheen consistency under big windows, how to cut in a ceiling line twenty feet up, and how to protect hardwood floors and built-ins while lifts and planks move through the house.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work in Pre-1978 Weston Houses',
      intro:
        'Every Weston house that predates 1978 may carry lead paint under later coats, which matters most on window sashes, door casings and stair parts that get rubbed and slammed.',
      permit: LEAD_SAFE,
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick Colors for a Weston House',
      intro: 'A short list that saves repainting a room twice.',
      items: [
        'Look at the room at 9 a.m. and 5 p.m.; Weston’s wooded lots filter light, so a color can read a full shade darker than the chip.',
        'Paint a sample board at least two feet square and tape it to two different walls.',
        'Decide trim color and sheen before wall color; old millwork in Silver Hill-era houses often looks best a shade off white rather than stark white.',
        'Check ceiling height; a ceiling over ten feet usually needs staging, which belongs in the written scope.',
        'Ask which rooms must stay usable, such as a kitchen or the only bathroom, and plan the order around them.',
        'Note any water stains and find the source first; paint over a live leak returns within a season.',
        'Keep one extra labeled gallon of each color for touch-ups after the move-in.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Weston Room Type',
      intro: 'The same color in the wrong sheen looks different and wears differently.',
      columns: ['Space', 'Typical sheen', 'Why it suits', 'Watch for'],
      rows: [
        ['Large family room with tall windows', 'Matte or eggshell walls', 'Hides drywall flaws that raking light would reveal', 'Scuffs near the furniture line; choose a washable matte'],
        ['Plaster dining room with chair rail', 'Eggshell walls, satin trim', 'Lets old plaster ripples recede while the woodwork reads crisp', 'Trim that has never been sanded; gloss shows every flaw'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and tolerates steam', 'Poor ventilation; mildew shows up on the ceiling first'],
        ['Ceilings', 'Flat', 'Reduces glare and hides roller marks', 'Cheap flat that flashes; apply in even, wet passes'],
        ['Stairs, doors and window casings', 'Semi-gloss or satin enamel', 'Handles hands and shoes', 'Cure time; do not close doors tight for several days'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Occupied Weston Interior Job Is Sequenced',
      intro: 'Most homeowners here stay in the house, so the order of rooms matters.',
      steps: [
        { title: 'Walk the house and write the scope', desc: 'Every room, ceiling, closet and piece of trim is listed with the surface condition, so nothing is assumed later.' },
        { title: 'Protect before anything is opened', desc: 'Floors, stair treads, built-ins and furniture are covered or moved to the room’s center, with dust barriers at doorways.' },
        { title: 'Repair and prime in one pass', desc: 'Cracks, nail pops and failed caulk are fixed, spot-primed and sanded so the finish coats go on a uniform surface.' },
        { title: 'Ceilings first, then walls, then trim', desc: 'Working top to bottom keeps drips off finished surfaces; doors and casings go last so they do not get brushed against.' },
        { title: 'Walk-through with a light', desc: 'A raking flashlight along walls shows holidays and lap marks that are invisible in room light, and they are fixed before the crew leaves.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems We Look For in Weston Walls and Woodwork',
      items: [
        { title: 'Stair rails painted shut', text: 'Handrails and balusters in older houses hold many coats; the sticky feel comes from paint that never fully cured under a later layer.' },
        { title: 'Window sill paint failure', text: 'Condensation on old single-glazed or poorly sealed windows blisters sills first, and sills are exactly where lead dust forms in older homes.' },
        { title: 'Ceiling stains below bathrooms', text: 'A ring under an upstairs bath is a plumbing or ventilation problem, and it should be traced before it is primed over.' },
        { title: 'Mismatched sheens after a rebuild', text: 'Additions painted at different times in large houses show a visible seam where old and new walls meet.' },
        { title: 'Damp lower levels under wooded ground', text: 'Lower levels near wooded, shaded ground can show efflorescence or peeling; the moisture source decides the coating.' },
      ],
    },
  ],
  faqs: [
    { q: 'Does my Weston house from the 1960s need lead-safe prep?', a: 'Any house built before 1978 may have lead-based paint somewhere under newer coats. EPA’s rule says a paid firm disturbing painted surfaces in those homes must be certified in lead-safe practices. A homeowner doing the work personally is generally outside the rule, though EPA still recommends hiring a certified contractor.' },
    { q: 'Can plaster walls in an older Silver Hill-style house be painted without replastering?', a: 'Often yes. Hairline cracks and small holes can be patched and primed, and the result looks sound. Large areas of loose plaster, where it has separated from the lath, usually need repair before painting rather than a thicker coat over them.' },
    { q: 'How do I choose a white for trim in a house with wooded, shaded rooms?', a: 'Shaded rooms pull cool, so a stark white can look gray. Try warmer or slightly off-white samples on the actual casing and look at them in morning and evening light before deciding.' },
    { q: 'What should be in the scope for a two-story foyer?', a: 'The scope should name how the high walls and ceiling are reached, how the floor and stair are protected under the equipment, and whether the light fixture is removed or masked. Those three details explain most price gaps.' },
    { q: 'Can we live in the house while the rooms are painted?', a: 'Usually, with planning. Rooms are done in sequence, one bathroom and the kitchen stay usable where possible, and low-odor products help. Say which spaces you cannot lose when you request the estimate.' },
    { q: 'How soon can I put furniture back against freshly painted walls?', a: 'Paint is dry to the touch long before it is fully cured. Light furniture can usually return within a day or so, but pushing heavy pieces against walls or closing doors tight on fresh trim can mark the finish. Ask the painter about the specific products.' },
  ],
  links: [
    { label: 'Exterior painting for Weston houses', href: '/weston/exterior-painting', note: 'What the outside of the same house needs, from siding to shaded north walls.' },
    { label: 'Cabinet refinishing in Weston', href: '/weston/cabinet-refinishing', note: 'Kitchens often get refinished at the same time as the walls around them.' },
    { label: 'Interior painting in Natick', href: '/natick/interior-painting', note: 'The next town south, with a different mix of older capes and condos.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'A plain-language guide to what pre-1978 paint means for a project.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the form to describe the rooms and ceiling heights.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'weston/exterior-painting',
  title: 'Exterior House Painting in Weston, MA | Shade & Trees',
  description:
    'Exterior painting in Weston, MA: wooded lots, shaded north walls, cedar and clapboard, and the weather windows that matter. Request a free estimate.',
  h1: 'Exterior Painting for Weston Homes on Wooded Lots',
  lede:
    'Siding, trim and doors prepared for a town where trees, preserved woodland and old clapboard decide how paint ages.',
  intro: [
    'Weston is unusually green. The town’s own summary figures put more than 2,000 acres, about 18 percent of the land, in preserved open space, with roughly 90 miles of trails, and 37 roads carry scenic road status. Even away from the trails, many lots are deeply wooded, and that shapes what happens to exterior paint. Shade keeps a wall damp, leaf litter holds moisture against the foundation line, and north-facing clapboard in a wooded yard can stay green with mildew long after a south wall has dried.',
    'Elevation is about 180 feet and only roughly 1.85 percent of the town is water, so this is not a coastal salt-spray exterior. The enemies are moisture, shade and the freeze-thaw cycle that opens every failed joint. The sections below treat each one, and the age of siding you are likely to be looking at in this town.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Shade and Canopy Do to Weston Siding',
      intro: 'These show up on walls facing the woods first.',
      items: [
        { title: 'Mildew on north and woods-side walls', text: 'Shaded siding dries slowly, so mildew colonizes it. Washing with the right cleaner before painting matters more here than on a sunny street.' },
        { title: 'Lowest boards peeling first', text: 'Splash-back, leaf piles and shrubs touching the wall keep the lowest boards wet, and paint lets go there first.' },
        { title: 'Failed caulk at trim joints', text: 'Joints between boards, corners and window casings open as wood swells and shrinks, letting water in behind the paint film.' },
        { title: 'Algae streaks under the gutter line', text: 'Overflowing or clogged gutters, common under oak and maple, leave dark vertical streaks that come back if the gutter is not fixed.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Dust Outdoors on a Pre-1978 Weston House',
      intro: 'Old exterior paint is where lead concentrates, and the ground around a wooded lot is where the chips end up.',
      permit: LEAD_EXTERIOR,
    },
    {
      kind: 'prose',
      heading: 'Reading the Age of Your Weston Exterior',
      paragraphs: [
        'Weston’s exterior stock splits across three eras. Silver Hill was laid out in 1905 and its houses are mostly Queen Anne and Colonial Revival built by about 1920, which means original wood clapboard or shingle with decorative trim, porches and many layers of paint. Those houses are scrape-and-prime jobs, and the older the paint the more the surface preparation matters.',
        'More than half of the town’s housing went up between 1950 and 1979, and these colonials, capes and ranches carry wood or early composite siding, sometimes with aluminum or vinyl added later. Each substrate takes a different primer, and painted aluminum behaves differently from painted wood.',
        'Finally there are the large replacement houses. Fiber-cement and engineered wood siding are common on new builds, and these arrive factory-primed. The job there is usually a first full coat and caulk review rather than heavy repair.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Meet in Weston and How They Take Paint',
      columns: ['Siding', 'Common on', 'Preparation', 'Typical issue'],
      rows: [
        ['Original wood clapboard', 'Houses from the early 1900s', 'Scrape, sand edges, spot-prime bare wood, caulk', 'Layered paint that cracks in alligator patterns'],
        ['Wood shingle', 'Colonial Revival and older capes', 'Wash, scrape loose paint, back-prime where exposed', 'Water wicking up from the bottom edge'],
        ['Fiber cement or engineered wood', 'Newer and rebuilt houses', 'Clean, check caulk joints and nail heads', 'Cut edges left unsealed'],
        ['Aluminum or vinyl over old wood', 'Postwar houses resided later', 'Clean; special primer for painted aluminum', 'Chalking and fading, not peeling'],
        ['Trim, porches and decks', 'All eras', 'Replace rot, prime, two finish coats', 'End grain that soaks up water'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Exterior Work Fits the Weston Calendar',
      intro: 'Paint needs dry surfaces and suitable temperatures, and wooded lots stay damp longer.',
      items: [
        { title: 'Late spring, once clapboard has dried', text: 'Once the wood has dried out from winter and before the humidity of midsummer; shaded walls may need extra drying time.' },
        { title: 'Midsummer dew and south-wall heat', text: 'The most flexible season, but dew in the morning and heat on south walls both shorten the working window each day.' },
        { title: 'September before the leaf drop', text: 'Often the best conditions: cool, dry mornings and no new leaf fall. Plan to finish before overnight lows drop under the product’s stated minimum.' },
        { title: 'Winter is for exterior planning', text: 'Exteriors are generally paused; this is the time for planning, color decisions and booking the next season.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work for a Weston Exterior Repaint',
      steps: [
        { title: 'Inspect with a probe and a camera', desc: 'Soft spots, open joints and rot are marked before anything is washed, so the scope lists repairs honestly.' },
        { title: 'Wash and let it dry', desc: 'A gentle wash removes mildew and chalk, followed by time to dry; forcing water behind boards defeats the purpose.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint is removed, rotten sections replaced, and bare wood spot-primed, with ground protection for chips.' },
        { title: 'Caulk what should move, fill what should not', desc: 'Flexible exterior caulk at joints that open and close; wood filler at holes that do not.' },
        { title: 'Prime and apply two finish coats', desc: 'Coverage is checked at corners, bottoms of boards and window sills, the places where a first failure starts.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Pre-Estimate Walk Around Your Weston Property',
      items: [
        'Cut back shrubs so they sit at least a foot clear of the siding.',
        'Note which wall faces the woods and which dries first after rain.',
        'Check that downspouts discharge away from the foundation.',
        'Photograph any peeling area at the bottom courses and around windows.',
        'Ask whether your house was built before 1978 and mention it on the request form.',
        'Decide whether shutters, doors and the porch floor are part of the project.',
      ],
    },
  ],
  faqs: [
    { q: 'Why does my north wall turn green every year in Weston?', a: 'Shade and tree cover keep it damp, which is exactly what mildew wants. Washing it before painting, trimming plantings back and clearing gutters reduces the problem; mildew-resistant finishes slow it but do not stop it entirely.' },
    { q: 'Is it safe to scrape the paint on my 1950s Weston house myself?', a: 'EPA’s rule exempts homeowners working on their own home, but a house built before 1978 may contain lead-based paint. Chips and dust fall on the soil around the house, so protective sheeting, wet scraping and careful cleanup are important, and EPA recommends hiring a certified contractor.' },
    { q: 'Can Silver Hill-era clapboard be repainted or does it need to be replaced?', a: 'Sound old-growth clapboard usually can be repainted after scraping and priming. Individual boards with rot are replaced, and a house is rarely resided entirely just because the paint has failed.' },
    { q: 'How often should a wooded Weston house be repainted?', a: 'There is no single number, since it depends on sun, siding and the quality of the last prep. Sunny south walls fail before shaded ones in some houses and the opposite in others, so the condition of the paint matters more than the calendar.' },
    { q: 'Do I need approval to change my exterior color in Weston?', a: 'Weston has one Local Historic District among its several National Register districts. National Register listing alone does not usually restrict private paint color, but local district rules can, and the rules differ by address, so check with the town before changing the color on a house in a historic area.' },
  ],
  links: [
    { label: 'Interior painting in Weston', href: '/weston/interior-painting', note: 'Same house, inside: plaster, trim and lead-safe prep.' },
    { label: 'Weston painting overview', href: '/weston', note: 'All four services and how they fit this town.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A general guide to products and conditions.' },
    { label: 'Exterior painting in Sudbury', href: '/sudbury/exterior-painting', note: 'Neighboring wooded town with similar tree and moisture issues.' },
    { label: 'Ask for an exterior estimate', href: '/contact', note: 'Describe the siding type and the problem walls.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'weston/cabinet-refinishing',
  title: 'Cabinet Refinishing in Weston, MA: Kitchen Eras',
  description:
    'Kitchen and bath cabinet refinishing for Weston, MA homes: 1960s oak, custom millwork, large islands and what to refinish rather than replace.',
  h1: 'Cabinet Refinishing for Weston Kitchens',
  lede:
    'A look at refinishing versus replacing, matched to the kitchens Weston actually has: postwar wood boxes, older built-ins and big custom rooms.',
  intro: [
    'Cabinet refinishing makes the most sense where the boxes are sound and the finish is tired, and Weston has plenty of that. With more than half of the town’s housing built between 1950 and 1979, a large number of kitchens still hold solid wood or plywood cabinets from that era, often with good joinery under worn varnish, grease film and outdated door styles. Those are the kitchens where replacing everything may be unnecessary.',
    'The picture changes in the other direction too. Many postwar houses in town have been replaced by much larger homes, and those kitchens have long runs, tall uppers, islands and paneled appliance fronts. They are rarely candidates for replacement after only a few years, but they are candidates for a color change or a repair of a failed finish. Below is how to decide, and what the work involves.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Weston Kitchen Comparison',
      intro: 'The honest answer depends on the box, not the door.',
      columns: ['Situation', 'Refinishing fits when', 'Replacement fits when', 'Deciding factor'],
      rows: [
        ['1960s to 1970s solid wood kitchen', 'Boxes are square and drawers slide', 'Layout no longer works for the family', 'Layout, not finish'],
        ['Plastic laminate or thermofoil doors', 'Doors are intact and flat', 'Thermofoil is peeling off in sheets', 'Whether the substrate is paintable'],
        ['Custom kitchen from the 1990s or 2000s', 'Finish is worn at handles and sink', 'Water has swollen the boxes', 'Water damage'],
        ['Older built-in pantry or butler’s cabinet', 'Original wood is sound', 'Rot or insect damage', 'Condition of the wood'],
        ['Bathroom vanities', 'Top and base are dry', 'Base has absorbed water', 'Moisture at the sink base'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Weston Cabinet Refinish Sequence',
      intro: 'A typical sequence, adjusted for the size of the kitchen.',
      steps: [
        { title: 'Doors and drawers are numbered and removed', desc: 'Hinges and pulls are labeled by location so every door returns to its own opening.' },
        { title: 'Degrease before any sanding', desc: 'Kitchen cabinets hold a film of cooking oil, and sanding without cleaning drives it into the wood and causes adhesion failures.' },
        { title: 'Repair and fill', desc: 'Old hardware holes, dings and open grain on oak are filled or sealed depending on the look you want.' },
        { title: 'Bonding primer, then smooth sanding', desc: 'A primer designed for slick or stained wood goes on first, and is sanded to a uniform surface.' },
        { title: 'Finish coats with cure time', desc: 'Thin, even coats of a durable cabinet finish, with days between hard use and the last coat.' },
        { title: 'Reinstall, adjust, check', desc: 'Doors are rehung, hinges adjusted for even reveals, and soft-close hardware can be added if you choose.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Problems Typical of Weston Housing Eras',
      items: [
        { title: 'Open-grain oak that telegraphs through paint', text: 'Oak from the postwar decades shows grain through paint unless a grain filler is used. Decide before the job whether you want the grain visible.' },
        { title: 'Worn finish around the sink and stove', text: 'The sink base and the door beside the range are first to fail, from steam, splashes and hand contact.' },
        { title: 'Yellowed clear finish on maple', text: 'Old oil-based varnish ambers over decades and can make a repainted white look unevenly warm without a proper primer.' },
        { title: 'Paneled appliance fronts on large kitchens', text: 'In larger custom kitchens, panel-ready refrigerator and dishwasher fronts must match the cabinets exactly, so they are finished with the same product.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Color and Light in Wooded Weston Kitchens',
      paragraphs: [
        'Many Weston houses sit among mature trees, and that shapes kitchen light. A room that faces woods can read cool and dim on overcast days, which affects the choice between a crisp white, a warm off-white and a deeper color such as green or navy.',
        'Test the color on a door that stays on the cabinet, and look at it at several times of day. Under under-cabinet lighting, a color can change again, so check it with the lights on as well. Sheen matters too: a satin finish is easier to wipe than flat, and high-gloss exaggerates every door-face imperfection.',
        'In houses that have kept their old pantry or built-in hutch, matching the finish of the rest of the room is often better than a bold change in one corner.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Cabinet Refinisher in Weston',
      items: [
        'Will the doors be sprayed or brushed, and where is the work done?',
        'What primer is used on my existing finish, laminate or thermofoil?',
        'How many coats, and how long until the kitchen is in normal use?',
        'Are the boxes inside the kitchen painted, or only the faces?',
        'How will dust and overspray be contained in the rest of the house?',
        'Are hinges and pulls replaced or cleaned and reused?',
        'What is the plan for touch-up if a chip appears?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Weston Kitchen Refinish Through the Year',
      items: [
        { title: 'Booking ahead of hosting season', text: 'Many families want the kitchen back before hosting season, so booking early in the fall matters.' },
        { title: 'Closed-window months need ventilation planning', text: 'Closed windows limit ventilation, so product choice and ventilation planning matter more.' },
        { title: 'Open-window spring kitchens', text: 'Open windows help drying, and humidity is still moderate.' },
        { title: 'Humid weeks slow the cure', text: 'High humidity slows curing, so cure time may need extending.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can I refinish the thermofoil cabinets in my Weston kitchen?', a: 'It depends on condition. Thermofoil that is bonded flat can sometimes be primed with a special bonding primer. Where it is peeling or bubbled, the usual fix is replacing the doors, then finishing the new ones to match.' },
    { q: 'If I paint my old oak cabinets, will the grain still be visible?', a: 'Yes, unless a grain filler is applied before priming. Some homeowners like the texture, others do not, so decide which look you want before the work starts.' },
    { q: 'How long will my kitchen be out of use during refinishing?', a: 'It varies with the number of doors, the method and the cure time of the product, so it is best to ask for the schedule in writing and plan a temporary setup for meals.' },
    { q: 'Does refinishing help if I plan to sell a Weston house?', a: 'A fresh, even cabinet finish can make a dated kitchen look cared for without a full remodel, but whether it pays back depends on the rest of the house and the market, so no return is guaranteed.' },
    { q: 'Should cabinet refinishing and wall painting be done together?', a: 'Often yes, since colors need to be chosen together and the work can be sequenced so walls are painted before the cabinet doors are rehung.' },
  ],
  links: [
    { label: 'Interior painting in Weston', href: '/weston/interior-painting', note: 'Walls and trim around the kitchen, painted in the same visit.' },
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A general guide to the trade-offs.' },
    { label: 'Cabinet refinishing in Framingham', href: '/framingham/cabinet-refinishing', note: 'The neighboring town with many 1950s to 1970s kitchens.' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'How sheen choices change look and wear.' },
    { label: 'Request a cabinet estimate', href: '/contact', note: 'Tell us how many doors and drawers and what finish they have now.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'weston/commercial-painting',
  title: 'Commercial Painting in Weston, MA: Offices & Civic',
  description:
    'Commercial painting in Weston, MA for offices, churches, schools and shop frontages: occupied-space scheduling, low-odor products and clean handoffs.',
  h1: 'Commercial Painting for Weston Buildings',
  lede:
    'Painting for Weston’s offices, civic and institutional buildings and small storefronts, planned around the people who use them.',
  intro: [
    'Weston is a residential town, so commercial painting here looks different from a downtown or an industrial park. The buildings are institutional and civic: Weston Town Hall dates to 1917, First Parish Church to 1888, and the Golden Ball Tavern is now a museum. Regis College is in town, and the Weston Art and Innovation Center occupies the old library. Along the Boston Post Road and in Weston Center there are offices and small shop frontages.',
    'What these buildings share is that they are occupied and visible. The people who use them include residents, students, worshippers and visitors, so painting has to fit around meetings, services and school terms. This page covers how that scheduling works, how coatings are chosen for different building uses, and what to put in writing before a commercial job.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Painting Job Around an Occupied Weston Building',
      intro: 'Occupied-space work is mostly a scheduling problem.',
      steps: [
        { title: 'Map who uses which space and when', desc: 'A calendar of meetings, services, classes and deliveries shows the quiet windows for each room.' },
        { title: 'Choose the work phases', desc: 'Large buildings are painted in sections so a corridor or a hall can reopen while the next is closed.' },
        { title: 'Set up containment and signage', desc: 'Wet paint signs, floor protection and dust barriers keep visitors safe and spaces clean.' },
        { title: 'Work in low-use hours when needed', desc: 'Evenings, weekends or school breaks may be used for noisy or odorous steps, agreed in advance.' },
        { title: 'Inspect and hand back by area', desc: 'Each area is walked with the building contact before it is released back to use.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find in Weston and What Each Needs',
      items: [
        { title: 'Municipal and civic buildings', text: 'Corridors, meeting rooms and offices with heavy traffic need durable washable finishes, and public spaces need to reopen on time.' },
        { title: 'Churches and meeting halls', text: 'High ceilings, large plaster surfaces and decorative trim call for staging and careful scheduling around services.' },
        { title: 'College and school spaces', text: 'Dorms, classrooms and hallways are best painted during breaks, and low-odor products are important when students return.' },
        { title: 'Small offices and storefronts', text: 'Compact spaces where a weekend repaint, with minimal disruption, is often the target.' },
        { title: 'Historic or museum-like buildings', text: 'Older structures need careful preparation and, in a historic setting, early checks on approvals.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Commercial Space in Weston',
      columns: ['Space', 'Suitable coating', 'Reason', 'Consideration'],
      rows: [
        ['Offices and meeting rooms', 'Low-VOC eggshell', 'Low odor and a wipeable finish', 'Return-to-use time'],
        ['Corridors and stairwells', 'Scuff-resistant semi-gloss or satin', 'Handles carts, bags and hands', 'Wall corners need protection'],
        ['Restrooms and kitchens', 'Moisture-resistant satin or semi-gloss', 'Tolerates steam and cleaning', 'Ventilation during work'],
        ['Exterior doors and trim', 'Exterior enamel', 'Handles weather and traffic', 'Surface prep on old paint'],
        ['High sanctuary or hall ceilings', 'Flat ceiling paint', 'Hides lighting flaws', 'Staging and access'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Visibility on Route 20 and in Weston Center',
      paragraphs: [
        'Weston Center has a Colonial Revival look that took shape in the early 1900s, and the Boston Post Road, now Route 20, has been a through-road for centuries. A building on either is seen by many people each day, and a worn front door or peeling trim is noticed.',
        'For a small business or institution, exterior touch-ups, door refinishing and trim painting often have more visual impact than a full repaint, and they can usually be done during short windows. Before changing colors on a building in a historic area, check with the town about any review.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around Classes, Services and Public Hours',
      paragraphs: [
        'A town hall, a library-turned-arts-center or a campus building runs on a posted schedule, and the painting plan should start from it. Ask the building manager for the calendar of events, exam weeks, holiday services and anything else that closes a space, and mark the quiet stretches.',
        'Small jobs, such as repainting an entrance vestibule or a set of exterior doors, can be done in a single closed day with a detour sign. Larger jobs are split by wing or floor, and the plan should say what reopens when. Get that sequence in writing so staff can tell visitors where to go.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in Writing Before a Weston Commercial Job',
      items: [
        'The exact areas to be painted and the areas excluded.',
        'Work hours, and which hours are off limits.',
        'Products and sheens by area, including odor level.',
        'Protection for floors, furniture, equipment and records.',
        'Who communicates with building staff, and how changes are approved.',
        'Cleanup standards and the walk-through process.',
        'The plan for areas that cannot close, such as an entrance.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Time of Year for Weston Facilities',
      items: [
        { title: 'Summer school breaks', text: 'The natural window for classrooms and campus spaces.' },
        { title: 'Between church seasons', text: 'Quieter weeks between major holidays are used for sanctuary and hall work.' },
        { title: 'Spring and fall for exteriors', text: 'Moderate temperatures help coatings cure well on doors and trim.' },
        { title: 'Winter for interior projects', text: 'Offices can often be done in winter, with attention to ventilation.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can a Weston office stay open during painting?', a: 'In many cases yes, if the work is done in phases, with low-odor products and clear communication. Some rooms may need to close for a day or two.' },
    { q: 'How do you handle painting a church or hall with a very high ceiling?', a: 'High ceilings need staging or lifts, protection for floors and fixtures, and scheduling around services. The access method is a main cost driver and should be written into the estimate.' },
    { q: 'What finish works for a busy town building corridor?', a: 'A scuff-resistant satin or semi-gloss is common because it can be wiped down. Walls at corners and cart height may take extra protection.' },
    { q: 'Do I need permission to repaint a building in a Weston historic area?', a: 'Weston has one Local Historic District, plus several National Register districts, which on their own do not usually control paint. Whether your building falls under local review is something to confirm with the town before work.' },
    { q: 'Can the work be done on weekends or after hours?', a: 'Often, depending on the building and the scope. Say what hours are available when you request the estimate so the plan fits.' },
  ],
  links: [
    { label: 'Commercial painting in Framingham', href: '/framingham/commercial-painting', note: 'A larger commercial center nearby, with retail and office space.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General guidance on scope and scheduling.' },
    { label: 'Exterior painting in Weston', href: '/weston/exterior-painting', note: 'Doors, trim and siding on the outside of a building.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'Office and industrial buildings along the Route 495 side.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const westonHub: LocalPage = {
  key: 'weston',
  title: 'Painters in Weston, MA: Interior, Exterior, Cabinets',
  description:
    'Painting in Weston, MA: interior, exterior, cabinet refinishing and commercial, shaped by the town’s woods, old districts and 1950s-70s homes.',
  h1: 'Painting Services in Weston, Massachusetts',
  lede:
    'One town, four kinds of painting work, and what each one asks of a house or building in Weston.',
  intro: [
    'Weston is 17.3 square miles with a ZIP code of 02493, and much of it is woods, reservoir edge and preserved land. Its buildings span a range: Colonial Revival and Queen Anne houses in Silver Hill, a Colonial Revival town center, and a postwar housing stock in which more than half of the homes were built between 1950 and 1979. That spread explains why painting here is not one job.',
    'Mass Painters Pro serves Weston with four services. This page explains which one fits which situation, with links to the full page on each, and points out what is particular to this town.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Which Weston Painting Service Fits Your Situation',
      items: [
        { title: 'Rooms that need refreshing', text: 'Plaster in older houses or drywall in postwar ones: see interior painting for prep and sequencing.' },
        { title: 'Siding and trim under trees', text: 'Shade, mildew and failing caulk: see exterior painting for the wooded-lot approach.' },
        { title: 'Tired kitchen cabinets', text: 'Sound boxes with a worn finish: see cabinet refinishing.' },
        { title: 'Offices, halls and civic spaces', text: 'Occupied buildings that need phased work: see commercial painting.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Makes Painting in Weston Different',
      paragraphs: [
        'The town’s own overview counts more than 2,000 acres of preserved land, about 18 percent of the total, and 37 scenic roads. Lots tend to be wooded and large, which means shade on the siding, leaf litter at the foundation and a lot of surface area.',
        'The age range matters just as much. Silver Hill dates from 1905, with houses mostly built by about 1920, while many postwar houses have been replaced by much larger ones. A painter who treats them identically will get one of them wrong.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Request to Finished Weston Project',
      steps: [
        { title: 'Describe the job on the estimate form', desc: 'Say which rooms or walls, the house age if you know it, and any tight timing.' },
        { title: 'Walk-through and written scope', desc: 'Surfaces, repairs and products are listed so you can compare bids on the same basis.' },
        { title: 'Prep to the age of the house', desc: 'Pre-1978 houses get lead-safe practices; plaster and old clapboard get their own repairs.' },
        { title: 'Painting and protection', desc: 'Floors, landscaping and furniture are protected while work proceeds.' },
        { title: 'Final walk-through', desc: 'You inspect each area before it is signed off.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'The Lead Paint Rule for Older Weston Houses',
      intro: 'Because so much of Weston dates from before 1978, this rule affects many projects in town.',
      permit: {
        authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov — Lead RRP Program',
        rules: [
          'EPA requires firms paid to disturb painted surfaces in pre-1978 homes to be certified, including one-person firms.',
          'Housing built before 1978 is the target because that is when lead-based paint was banned for those uses.',
          'Owners working on their own homes are generally exempt, while landlords and flippers are not.',
          'Massachusetts runs its own authorized program.',
        ],
      },
    },
    {
      kind: 'prose',
      heading: 'Silver Hill, Weston Center and the Postwar Neighborhoods',
      paragraphs: [
        'Silver Hill is the town’s first major residential subdivision area, platted by the Weston Land Company in 1905 and listed as a National Register district. Its Queen Anne and Colonial Revival houses reward careful scraping and priming, because decades of paint sit on original clapboard and millwork. Weston Center took on its Colonial Revival look in the early 1900s, and its civic and church buildings are painted with that character in mind.',
        'Elsewhere the town grew after 1950, with large lots and single-family houses that were often enlarged or replaced. A repaint of a 1960s colonial and a repaint of a 2015 replacement house are different jobs, even on the same road, and the estimate should say which one it is.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request a Weston Painting Estimate',
      items: [
        'Know roughly when the house was built.',
        'Note whether trees shade the walls you want painted.',
        'Decide whether the kitchen cabinets are in or out of scope.',
        'Photograph problem areas.',
        'Think about when the house or building can be disrupted.',
        'Check whether you live in a historic district.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year in Weston',
      items: [
        { title: 'Spring starts exterior planning', text: 'Exterior planning begins once wood dries out; interior work continues.' },
        { title: 'July and August peak for school-break work', text: 'Exterior and school-break commercial projects peak.' },
        { title: 'Fall exterior window before cold', text: 'A strong window for exteriors before leaves and cold arrive.' },
        { title: 'Winter interiors and cabinet bookings', text: 'Interiors, cabinets and planning.' },
      ],
    },
  ],
  faqs: [
    { q: 'Which painting services are available in Weston?', a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting are all available. Each has its own page with details specific to Weston.' },
    { q: 'How do I get an estimate for a Weston project?', a: 'Use the free estimate form on the site, describe the work and include photos if you have them. The form is the way to request an estimate.' },
    { q: 'Does Weston have local rules about paint colors?', a: 'The town has one Local Historic District and several National Register districts. Whether a particular address is covered should be checked with the town before changing exterior colors.' },
    { q: 'Is a lot of Weston housing old enough to have lead paint?', a: 'More than half of the town’s housing was built between 1950 and 1979, so much of it predates 1978. Older houses are treated with lead-safe practices when painted surfaces are disturbed.' },
    { q: 'Do you paint both homes and institutions in Weston?', a: 'Yes. Houses are handled through the interior, exterior and cabinet services, and offices, halls and civic buildings through commercial painting.' },
  ],
  links: [
    { label: 'Interior painting in Weston', href: '/weston/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'Exterior painting in Weston', href: '/weston/exterior-painting', note: 'Siding under trees.' },
    { label: 'Cabinet refinishing in Weston', href: '/weston/cabinet-refinishing', note: 'Kitchen and bath cabinets.' },
    { label: 'Commercial painting in Weston', href: '/weston/commercial-painting', note: 'Offices and civic buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The form is the quickest start.' },
  ],
};

export const westonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
