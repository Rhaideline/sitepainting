import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * MEDWAY, MA.
 *
 * Sources opened for this town:
 *  - medwayma.gov/historic-district-maps (lists the Medway Village Historic
 *    District and the Rabbit Hill district maps; no review rules on that page)
 *  - EPA Renovation, Repair and Painting program pages (epa.gov/lead)
 *  - Massachusetts Historical Commission / National Register material on
 *    Medway Village (mill villages on the Charles River, boot and shoe work)
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA’s RRP rule covers work that disturbs painted surfaces in homes, child care facilities and preschools built before 1978.',
    'Anyone paid to disturb paint in that housing must be certified, and the requirement reaches every firm, including sole proprietorships.',
    'The rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent the home, run child care in it, or renovate it for sale.',
    'Minor jobs that disturb six square feet or less of paint per room inside, or 20 square feet or less outside, are exempt, but window replacement is always covered.',
    'EPA lists Massachusetts among the states with an authorized state program, so confirm the state’s current requirements as well.',
  ],
};

const HISTORIC_MAPS: PermitFact = {
  authority: 'Town of Medway, historic district maps',
  sourceUrl: 'https://medwayma.gov/historic-district-maps',
  sourceLabel: 'medwayma.gov: historic district maps',
  rules: [
    'The town posts maps for the Medway Village Historic District and the Rabbit Hill historic district.',
    'The page does not state what the Historic District Commission reviews, so check the district bylaw before assuming paint color is or is not covered.',
  ],
};

export const medwayProfile: CityProfile = {
  slug: 'medway',
  county: 'Norfolk County',
  zips: ['02053'],
  areas: ['Medway Village', 'West Medway', 'Rabbit Hill'],
  housing:
    'Medway grew up as two mill villages on the Charles River, Medway Village (once called Factory Village) and West Medway, with cotton textile and boot and shoe work through the 19th century. Medway Village’s best-preserved 19th-century house types line Village Street, and 93% of the buildings in the National Register district are residential. Outside the old villages the town’s own profile data points to colonials, capes, ranches and newer construction from roughly the 1970s onward.',
  ground:
    'The Charles River runs along the southeast side of town and cuts through the old mill village, so river-valley humidity and shade matter on the houses nearest the water. Upland lots are exposed to the usual New England freeze-thaw and driving rain.',
  landmarks: ['Charles River', 'Medway Village Historic District', 'Rabbit Hill historic district', 'West Medway town center'],
  roads: ['Route 109', 'Village Street', 'Oakland Street'],
  permits: [LEAD_RRP, HISTORIC_MAPS],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'medway/interior-painting',
  title: 'Interior Painting in Medway, MA: Mill-Era to New Build',
  description:
    'Interior painting for Medway MA homes: pre-1978 mill-village houses, 1970s capes and newer colonials. Lead-safe prep, trim and ceilings explained.',
  h1: 'Interior Painting for Medway Homes, Old and New',
  lede:
    'Walls, ceilings and trim prepared for the house you actually have, from Village Street mill-era houses to a recent colonial off Route 109.',
  intro: [
    'Medway is really two housing stories. The old village along the Charles River grew around cotton mills and boot and shoe shops in the 1800s, and Village Street still holds the best-preserved houses of that era. Out in the rest of town you find capes, ranches and colonials from the later 20th century, plus newer construction. The paint on the walls of each one behaves differently, and a good interior job starts by figuring out which one you are standing in.',
    'This page is about what a Medway homeowner should expect from interior painting: how prep changes with the age of the house, where trim and ceilings cause the most trouble, and what to ask before anyone opens a can. You can request a free estimate with the form on this site once you know what you want covered.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Age of Your Medway House Before You Pick a Color',
      paragraphs: [
        'A house near Medway Village that dates to the mill years usually has plaster walls over wood lath, multiple coats of oil and latex on the woodwork, and floors and door frames that moved long ago. Plaster takes paint well when it is sound, but hairline cracks keep reopening in a house that is over a century old, and a thin patch skimmed over them will telegraph through a satin finish. Flat or matte hides those flaws better in a long hallway.',
        'A 1970s cape or ranch is a different canvas: drywall, hollow-core doors, builder-grade trim and often a textured ceiling. The work there is less about repairing the surface and more about fixing years of nicks, nail pops and yellowed trim enamel. Newer colonials have wide-open rooms and tall walls, where the real challenge is cutting clean lines at a two-story foyer and getting an even sheen across large flat areas.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Before Sanding Pre-1978 Paint in Medway',
      intro:
        'Many Medway houses were built before 1978. That is the line federal lead rules use, and it decides how a paid painter must prepare your rooms.',
      permit: LEAD_RRP,
    },
    {
      kind: 'cards',
      heading: 'Four Trouble Spots Inside Medway Houses',
      intro: 'The same handful of problems come up in houses across town, whatever the decade they were built.',
      items: [
        {
          title: 'Window casings and sills that have been painted shut',
          text: 'Layer on layer of paint glues sashes in place and leaves chipped, alligatored edges. These are the surfaces that need the most careful scraping and priming in an older house.',
        },
        {
          title: 'Stairwell walls and tall ceilings',
          text: 'Two-story entries in newer colonials mean scaffolding or extension gear, which changes how a crew plans the day more than the amount of paint does.',
        },
        {
          title: 'Kitchen and bath walls with a greasy or steamy film',
          text: 'Paint will not hold over cooking residue or soap film. Those walls get degreased and primed, then finished in a washable sheen.',
        },
        {
          title: 'Water stains from an old roof or pipe leak',
          text: 'A ring that returns through fresh paint means the source was never fixed or the stain was not sealed. A stain-blocking primer only works once the wall is dry.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen by Room in a Medway Home',
      intro: 'Sheen is a practical choice as much as a style one. This is how it usually breaks down.',
      columns: ['Room or surface', 'Sheen that tends to work', 'Why'],
      rows: [
        ['Living room and bedrooms', 'Matte or eggshell', 'Hides wall waves and patched spots, especially on old plaster.'],
        ['Kitchen and bathrooms', 'Satin', 'Wipes clean and tolerates steam better than flat paint.'],
        ['Trim, doors and window casings', 'Semi-gloss', 'Takes scuffs and cleaning, and shows crisp lines against walls.'],
        ['Ceilings', 'Flat', 'Reduces glare from lights and hides roller marks overhead.'],
        ['Hallways and stairs', 'Eggshell or satin', 'These get hands and backpacks, so scrubbability matters.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How Prep Works Room by Room',
      intro: 'The order matters, because each stage protects the one that follows.',
      steps: [
        { title: 'Walk the rooms and mark every defect', desc: 'Cracks, nail pops, stains and loose trim get circled before furniture is covered, so nothing is missed once dust settles.' },
        { title: 'Protect floors and move what can move', desc: 'Furniture is centered and covered, floors get drop cloths, and outlets and hardware are masked or removed.' },
        { title: 'Contain dust where old paint is involved', desc: 'In a pre-1978 home, plastic sheeting, wet methods and a HEPA vacuum replace dry sanding.' },
        { title: 'Repair, caulk and prime', desc: 'Holes are filled, gaps caulked, bare spots and stains spot-primed so the finish coat dries evenly.' },
        { title: 'Ceilings first, then walls, then trim', desc: 'Painting from the top down keeps drips off finished surfaces.' },
        { title: 'Walk-through and touch-ups', desc: 'You inspect in daylight and with lamps on, because some flaws only show at an angle.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With a Painter Before Work Starts',
      items: [
        'Was my house built before 1978, and how will the crew handle dust and cleanup if so?',
        'Which surfaces are included: walls only, or ceilings, trim, doors and closets as well?',
        'How many coats on each surface, and is primer part of the scope?',
        'Who moves and covers furniture, and what must I clear out in advance?',
        'How will you handle cracked plaster versus drywall repairs?',
        'What sheen is planned for each room and is it written into the estimate?',
        'How are paint colors recorded so that a future touch-up can match?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Medway Year',
      intro: 'Indoors you are less bound by weather, but the season still shapes how paint cures.',
      items: [
        { title: 'Closed-up January rooms', text: 'Heated, dry air helps paint cure, though windows stay shut, so ventilation planning and low-odor products matter.' },
        { title: 'Damp April near the Charles', text: 'Rising humidity near the river can slow drying in basements and bathrooms. Open windows on dry days.' },
        { title: 'Open-window July painting', text: 'Windows can stay open for airflow, but very humid days slow cure times for trim enamels.' },
        { title: 'The pre-holiday repaint rush', text: 'A common time to redo rooms before holidays. Plan ahead, since schedules fill quickly.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Medway house need lead-safe painting practices?',
      a: 'If it was built before 1978, EPA’s rule says paid contractors who disturb painted surfaces must be certified and use lead-safe practices. Ask any painter how they handle prep before you sign. Minor disturbances of six square feet or less per room are exempt under the federal rule.',
    },
    {
      q: 'How do I know if my walls are plaster or drywall?',
      a: 'Plaster is harder, colder to the touch and rings dull when you knock on it, while drywall sounds hollower. Houses from the mill-village years are more likely to have plaster. The difference changes how cracks are repaired.',
    },
    {
      q: 'Can old wood trim be painted over or should it be stripped?',
      a: 'Most trim can be scraped, sanded where safe, primed and repainted. Stripping is for thick, failing buildup or when crisp molding detail is buried. A painter should show you the condition before recommending either.',
    },
    {
      q: 'Why does paint peel in my Medway bathroom?',
      a: 'Usually moisture and a lack of ventilation, or paint applied over a dirty or glossy surface without priming. A working exhaust fan and the right primer matter as much as the topcoat.',
    },
    {
      q: 'How should I prepare a room before painters arrive?',
      a: 'Clear small items, take down wall art and curtains, and decide on colors early. The crew usually handles covering large furniture. Pets and children should be kept out of the work area.',
    },
  ],
  links: [
    { label: 'Exterior painting in Medway', href: '/medway/exterior-painting', note: 'The outside of the same house, including river-valley moisture and siding types.' },
    { label: 'Cabinet refinishing in Medway', href: '/medway/cabinet-refinishing', note: 'Pairs well with a kitchen repaint.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'General background on products and planning.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Plain-language read on what pre-1978 paint means for you.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'medway/exterior-painting',
  title: 'Exterior House Painting in Medway, MA: River & Frost',
  description:
    'Exterior painting in Medway MA: Charles River humidity, freeze-thaw, clapboard and vinyl siding, and which months suit paint on a New England house.',
  h1: 'Exterior House Painting in Medway, Massachusetts',
  lede:
    'Siding, trim and porches prepped for river-valley moisture and Norfolk County winters, whether the house sits on Village Street or a newer cul-de-sac.',
  intro: [
    'A coat of exterior paint in Medway has to survive a hard cycle: wet springs, humid summer afternoons, leaf-clogged gutters in the fall and a long freeze-thaw season. The houses closest to the Charles River, around Medway Village, also sit in a valley where shade and moisture linger. Those details decide whether a paint job lasts or starts to peel.',
    'The town’s housing is a mix: old village homes with wood clapboard and detailed trim, mid-century and later capes and colonials, and newer builds with composite or vinyl siding. This page covers how each of those is handled, when the weather lets painting work, and what to ask before you accept an estimate.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When Exterior Paint Actually Goes On in Medway',
      intro: 'Coating manufacturers set minimum temperatures and require dry surfaces, which narrows the usable window.',
      items: [
        { title: 'May: scrape and prime', text: 'Once the ground thaws and wood dries out, scraping and priming can begin. Early morning dew still delays starts.' },
        { title: 'June through August', text: 'The most dependable stretch, though very hot, direct sun on a south wall can dry paint too quickly. Crews often follow the shade around the house.' },
        { title: 'Cool, dry autumn weeks', text: 'Cooler, drier air makes for excellent conditions. Nights that dip toward the 40s are the practical cutoff for many products.' },
        { title: 'Frozen months: inspect and book', text: 'Not a painting season outside, but a good time to inspect, plan and book the next year’s schedule.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Siding Types You Will Find Around Medway and How Each Takes Paint',
      items: [
        { title: 'Village-era clapboard', text: 'Common on village-era houses. It needs scraping, spot priming of bare wood and caulking at joints, and it repays the care with decades of service when kept sealed.' },
        { title: 'Wood shingles', text: 'Absorbent and textured. They take a lot of material and need to be dry before coating.' },
        { title: 'Vinyl siding', text: 'Cannot be treated like wood, and dark colors can warp it from heat. It is often cleaned rather than painted.' },
        { title: 'Fiber cement and composite', text: 'Found on newer builds. Stable and paintable with the right primer, but cut edges must be sealed.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Near the Charles River and the Old Mill Village',
      paragraphs: [
        'The Charles River runs along the southeast edge of Medway and through the heart of the old mill village. Medway Village, once known as Factory Village, grew up along its falls, and the National Register historic district there takes in the river, the former railroad right of way and Oakland Street. The best-preserved 19th-century houses are on Village Street, which follows the river.',
        'Valley air near a river holds moisture, and shaded north walls stay damp. That is where mildew shows up first and where paint fails first. Cleaning mildew properly before priming, and making sure the gutters carry water away from the siding, does more for longevity than which brand sits in the bucket.',
        'The town posts maps for the Medway Village Historic District and a Rabbit Hill district on its website. If your house is in one of them, ask the town what, if anything, is reviewed for exterior changes before choosing a color. Rules in Massachusetts districts vary, and the town’s page does not spell out paint.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Scrape-and-Paint Versus Full Strip Versus Wash-Only',
      columns: ['Approach', 'Best when', 'Watch out for'],
      rows: [
        ['Wash and repaint', 'Existing paint is sound, with only light chalking', 'Skipping the wash traps dirt under the new coat.'],
        ['Scrape, sand, prime, repaint', 'Peeling in patches or at joints and trim', 'Pre-1978 paint requires lead-safe methods rather than dry sanding.'],
        ['Strip to bare wood', 'Heavy alligatoring or failure across most surfaces', 'Slow and costly, so it is worth confirming that it is really needed.'],
        ['Wood repair first', 'Soft spots at sills, corner boards and porch posts', 'Paint over rot hides it only briefly.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens on the Wall Before the First Coat of Color',
      steps: [
        { title: 'Inspect and probe for soft wood', desc: 'Sills, bottoms of corner boards and the base of porch posts get poked for rot before anything else.' },
        { title: 'Wash the house', desc: 'Dirt, chalk and mildew come off, and the wall dries completely.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint comes off, bad wood is replaced or filled, and glazing and joints are re-caulked.' },
        { title: 'Spot prime bare areas', desc: 'Primer seals raw wood so the finish does not flash or peel.' },
        { title: 'Two finish coats', desc: 'Applied in dry weather, with trim and doors often in a more durable sheen.' },
        { title: 'Final walk-around', desc: 'Touch-ups happen in daylight, with ladders still up.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Estimate in Medway',
      items: [
        'Is lead-safe preparation planned if my house is older than 1978?',
        'Which areas get scraped and primed, and which are only washed?',
        'Is wood repair included or priced separately if rot is found?',
        'How will shrubs, gutters, windows and walkways be protected?',
        'What happens if rain interrupts the schedule?',
        'Are trim, doors, shutters, fascia and soffits all in the scope?',
        'Can you show a sample of the sheen and color on my own siding?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the best time of year to paint a house in Medway?',
      a: 'Late spring through early fall, when surfaces are dry and nights stay mild. Summer works if the crew follows shade. Very early spring and late fall are riskier because of cold nights and dew.',
    },
    {
      q: 'Why does my north-facing siding keep growing mildew?',
      a: 'It stays shaded and damp longer, and homes in river valleys are especially prone. Washing, using mildew-resistant coatings and trimming back shrubs and branches helps, and so does fixing gutters that spill water down the wall.',
    },
    {
      q: 'Is it worth painting vinyl siding on a Medway house or just washing it?',
      a: 'It can be, with the right product and a lighter color than the original, since dark paint absorbs heat and can warp it. Many owners simply have it cleaned. Ask a painter to talk through the trade-offs for your siding.',
    },
    {
      q: 'Do I need approval to repaint a house in the Medway Village Historic District?',
      a: 'The town posts a district map but its page does not explain what the commission reviews. Contact the town’s historic district commission with your address before you choose a color, and get its answer in writing.',
    },
    {
      q: 'How do I tell whether peeling means the wood is damaged?',
      a: 'Probe the wood with a screwdriver. If it sinks in or feels spongy, it is rotting and needs repair before painting. Peeling over firm wood is usually an adhesion or moisture issue.',
    },
  ],
  links: [
    { label: 'Interior painting in Medway', href: '/medway/interior-painting', note: 'Inside the house, including lead-safe prep in older homes.' },
    { label: 'Commercial painting in Medway', href: '/medway/commercial-painting', note: 'Storefronts and offices facing the same weather.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Background on coatings for freeze-thaw climates.' },
    { label: 'Start a free estimate', href: '/contact', note: 'Use the form to describe your siding and what you want done.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'medway/cabinet-refinishing',
  title: 'Cabinet Refinishing in Medway, MA: Refinish or Replace',
  description:
    'Cabinet refinishing for Medway MA kitchens: oak boxes from the 1980s, cape and colonial layouts, finish options, and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Medway, MA',
  lede:
    'A practical look at refinishing cabinets in Medway kitchens, from dated oak in later 20th-century homes to older village kitchens with added cabinetry.',
  intro: [
    'Most kitchens people ask about in Medway fall into a few groups: oak or maple cabinets from the 1980s and 1990s in colonials and capes, painted cabinets in older village houses that have been repainted many times, and newer kitchens where the layout works but the style no longer does. Refinishing suits all three if the cabinet boxes are solid.',
    'Cabinets are the hardest-working painted surface in a house. They see grease, steam, hands and daily wiping. This page explains how refinishing works, where it beats replacement, and what a Medway homeowner should look at before deciding.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'What Refinishing Involves From Doors Off to Doors Back On',
      intro: 'A durable cabinet finish depends on the unseen prep stages.',
      steps: [
        { title: 'Label and remove doors, drawers and hardware', desc: 'Each piece is numbered so it returns to its original spot and hinge alignment survives.' },
        { title: 'Degrease every surface', desc: 'Cooking residue is the number one reason cabinet paint fails, especially around the range and the sink.' },
        { title: 'Sand and fill', desc: 'Deep oak grain can be filled for a smooth look or left for texture. Dings and old hinge holes are repaired.' },
        { title: 'Prime with a bonding primer', desc: 'This step locks paint onto glossy factory finishes and blocks tannin bleed from oak.' },
        { title: 'Spray or brush the finish coats', desc: 'Doors are usually finished off the cabinet for a flat, even surface, with the boxes done in place.' },
        { title: 'Cure, reassemble and adjust', desc: 'Hardware goes back after the coating has hardened enough, and doors are aligned.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Choosing for a Medway Kitchen',
      columns: ['Option', 'Good fit', 'Limits'],
      rows: [
        ['Refinish (paint or stain)', 'Solid boxes, layout you like, outdated color or worn finish', 'Does not change door style or the floor plan.'],
        ['Reface', 'Good boxes but you want new door styles', 'More involved than painting, with veneer on frames.'],
        ['Replace', 'Water-damaged boxes, a poor layout, or you are remodeling the whole room', 'Longer lead time and more disruption.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Medway Kitchen Types and What Refinishing Does for Each',
      items: [
        { title: '1980s and 1990s oak colonials', text: 'The grain is heavy and orange-toned. Paint needs grain filler for a smooth finish, and primer to stop tannin bleed.' },
        { title: 'Capes and ranches with compact kitchens', text: 'Smaller layouts feel brighter with light colors. Since the footprint is fixed, refinishing improves the room without a remodel.' },
        { title: 'Older village houses with mixed cabinetry', text: 'Old boxes may have been built or added over decades, with several coats of paint. Stripping or heavy sanding is common.' },
        { title: 'Newer builds with builder-grade cabinets', text: 'Often thermofoil or laminate, which needs special bonding primers. Not all of it can be painted, so a test patch matters.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Finishes That Hold Up to Kitchen Life',
      paragraphs: [
        'Cabinet paint is not wall paint. Cabinet-grade coatings such as hybrid alkyd-acrylic or catalyzed products cure harder and resist scuffs and moisture. Sheen matters too: satin hides fingerprints better than gloss while still wiping clean.',
        'Color choice interacts with light. Medway kitchens run from bright, open additions to smaller rooms with a single window. White and cream are classic, but deeper tones like navy or green disguise wear around the range. Sample on a door before committing.',
        'Keep in mind that even a good finish takes time to reach full hardness after it dries to the touch. Gentle use for the first couple of weeks is sensible advice for any cabinet job.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Where Medway Kitchens Wear Out First',
      paragraphs: [
        'In most kitchens the damage is concentrated in three places: the doors beside the range, where grease and heat break down finishes, the sink base, where splashes and slow leaks soften the bottom panels, and the drawer fronts people grab every day. Those spots tell you whether a fresh finish will last. If the wear is only on the surface, refinishing deals with it. If the wood underneath has swollen, it needs repair or replacement first.',
        'Medway’s older village houses add another wrinkle. Kitchens there were often remodeled in pieces, so you may find new boxes next to old ones, mismatched door heights and a layer of old paint on the frames. A painter should check each run separately rather than assuming the whole kitchen is the same.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check Your Cabinets Before You Decide',
      items: [
        'Press on the bottom of the sink base. Soft or swollen means water damage and probably replacement.',
        'Look at door edges and frames for peeling veneer or laminate.',
        'Open drawers: do they run smoothly, or do the guides need replacing?',
        'Note whether the hinges are the type you want to keep or upgrade.',
        'Decide if you want new hardware, and check whether holes line up.',
        'Think about what you can live without in the kitchen during the work.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Cabinet Work Around Medway Weather',
      items: [
        { title: 'Cold-weather shop spraying', text: 'Shop-spraying of doors is indoors, so cold does not stop work. Keep the kitchen warm enough for the coating to cure.' },
        { title: 'Humid-season curing', text: 'High humidity slows curing of some products. Dehumidifiers and ventilation help.' },
        { title: 'Booking ahead of Thanksgiving', text: 'Fall slots go quickly, so book early if you want the kitchen back for hosting.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will the heavy grain on my 1980s oak kitchen show through paint?',
      a: 'Yes, with grain filler applied before primer. Without it, the pattern telegraphs through the paint. Some owners like the texture and skip the filler.',
    },
    {
      q: 'How long should a Medway kitchen cabinet job take?',
      a: 'It depends on the number of doors and drawers and how much repair is needed. Ask for a written schedule that includes drying time between coats, and plan on the kitchen being partly unusable for a stretch.',
    },
    {
      q: 'Is refinishing cheaper than new cabinets?',
      a: 'Generally less expensive than replacement when the boxes are sound, but it depends on the cabinets and the finish. Compare itemized estimates from different contractors before deciding.',
    },
    {
      q: 'Do painted cabinet edges chip around the handles over time?',
      a: 'Any painted surface can chip at edges and around handles. Proper prep and a hard cabinet coating reduce it. Touch-ups with the original color are simple if you save a labeled sample.',
    },
    {
      q: 'Do I have to replace hardware when refinishing?',
      a: 'No, but new knobs and pulls are an inexpensive upgrade. Matching the old hole spacing avoids drilling new holes in freshly finished doors.',
    },
  ],
  links: [
    { label: 'Interior painting in Medway', href: '/medway/interior-painting', note: 'Walls and trim around the new cabinet color.' },
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer comparison of the two paths.' },
    { label: 'Cabinet refinishing in Wellesley', href: '/wellesley/cabinet-refinishing', note: 'A neighboring town with larger, older kitchens.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos and door counts through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'medway/commercial-painting',
  title: 'Commercial Painting in Medway, MA: Offices & Retail',
  description:
    'Commercial painting for Medway MA businesses: occupied offices, retail on the Route 109 corridor, after-hours scheduling and durable coatings.',
  h1: 'Commercial Painting for Medway Businesses',
  lede:
    'Painting for offices, shops and service businesses in Medway, planned around opening hours, customers and the building you actually occupy.',
  intro: [
    'Medway’s commercial buildings range from converted historic structures near the old mill villages to small plazas, offices and service businesses along main roads such as Route 109. A tenant with a storefront has different needs from an office with a conference room, and both differ from a light-industrial space with loading doors.',
    'The common thread is that the business keeps running. A paint job that closes the front door for a week costs more than the paint. This page covers scheduling, coatings and building types so that an owner or property manager can compare proposals sensibly.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting While the Doors Stay Open',
      paragraphs: [
        'Occupied-space painting is a scheduling problem first. Work in sections, so customers always have a clear path in, and so staff keep their desks. Low-odor, low-VOC coatings let a crew paint at the edges of the day without driving everyone out.',
        'For retail, evenings and early mornings are typical windows. For offices, weekends are common, though some tenants prefer mid-week afternoons when meetings are light. Whatever the plan, agree in writing on which areas are closed when, and who unlocks and locks up.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find in Medway and What They Demand',
      items: [
        { title: 'Older converted buildings near the villages', text: 'Plaster, wood trim and many layers of paint. Surfaces may need lead-safe handling if built before 1978, and exterior color choices near a historic district deserve a quick check with the town first.' },
        { title: 'Strip plazas and retail along main roads', text: 'Large, repetitive facades with signage. Painting is often done in sections, and storefront trim takes weather and cleaning.' },
        { title: 'Dental, medical and professional suites', text: 'Quiet, clean work matters. Hallways, waiting rooms and exam rooms need washable finishes, and schedules revolve around patient hours.' },
        { title: 'Block-wall workshops and storage bays', text: 'Block walls, metal doors, bollards and floor striping. Durable coatings matter more than fine finish.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Commercial Proposal Should Spell Out',
      items: [
        'Exact areas and surfaces: walls, ceilings, doors, frames, exterior trim.',
        'Working hours, and which spaces are closed at each time.',
        'Product type, sheen and the reason for each choice.',
        'Ventilation and odor plan for occupied spaces.',
        'Protection of fixtures, inventory, computers and flooring.',
        'Who handles furniture moves and shelving.',
        'Cleanup and the final inspection procedure.',
        'Whether the landlord must approve colors.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Exteriors on Medway Commercial Buildings',
      paragraphs: [
        'A storefront or office exterior takes sun, snow load, road salt spray and the freeze-thaw cycle that wears on every New England building. Trim, fascia, doors and railings fail first, usually where water sits. Scraping, spot priming and a proper exterior acrylic matter more than a quick coat of color, and the work should be timed for dry weather.',
        'Signage and entrances deserve attention too. A fresh door and trim color is often the cheapest way to make a business look cared for. If the building is leased, the landlord may control color and sign areas, so settle that before anything is ordered.',
        'Where a commercial building sits near the old mill villages, it is worth checking whether the town’s historic district maps include your address. The town posts the maps but its page does not describe what is reviewed, so ask before choosing an exterior color.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Walk-Through to Reopening Day',
      steps: [
        { title: 'Walk the space with the decision-maker', desc: 'Measure, note surface condition and ask about quirks like alarm zones and shared hallways.' },
        { title: 'Agree on a phased plan', desc: 'The schedule is broken into zones so only part of the business is affected at a time.' },
        { title: 'Mask and protect', desc: 'Fixtures, counters, signs and flooring are covered. Dust barriers go up where needed.' },
        { title: 'Prep and prime', desc: 'Patching, caulking and priming happen before color goes on, with the right primer for block, metal or drywall.' },
        { title: 'Apply the finish', desc: 'Washable finishes in high-touch areas, flat on ceilings.' },
        { title: 'Inspect and reopen', desc: 'Punch list is walked together before the space returns to use.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Medway Business Surface',
      columns: ['Surface', 'Typical coating', 'Reason'],
      rows: [
        ['Office walls', 'Low-VOC acrylic, eggshell', 'Low odor and a modest sheen that wipes down.'],
        ['Restrooms and kitchens', 'Satin or semi-gloss acrylic', 'Handles moisture and frequent cleaning.'],
        ['Metal doors and frames', 'Direct-to-metal or enamel', 'Resists scuffs and rust.'],
        ['Masonry block', 'Block filler plus masonry coating', 'Seals a porous surface before the finish.'],
        ['Exterior trim and storefront', 'Exterior acrylic', 'Holds up to sun, rain and freeze-thaw.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Business Painting Through the Year',
      items: [
        { title: 'Quiet-season interior refresh', text: 'A slower season for many shops makes interior work easier to schedule.' },
        { title: 'Thaw-time exterior planning', text: 'Good for exterior planning, once surfaces dry out.' },
        { title: 'Peak storefront weeks', text: 'Ideal for storefront and exterior work, though heat limits some products.' },
        { title: 'Year-end office refresh', text: 'Last good exterior window, and many offices refresh before year-end.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Medway business stay open during painting?',
      a: 'Often yes, by phasing the work and using low-odor coatings. Some tenants choose evenings or weekends. The plan should be agreed in writing before work begins.',
    },
    {
      q: 'Do I need landlord approval to repaint a leased space?',
      a: 'Leases commonly require it, particularly for exterior colors and signage areas. Check your lease and get approval in writing before ordering paint.',
    },
    {
      q: 'What finish is best for a high-traffic hallway?',
      a: 'Satin or eggshell acrylic is a common choice because it resists scuffing and can be wiped. Flat shows every mark in busy corridors.',
    },
    {
      q: 'Does painting a commercial building near a historic district need review?',
      a: 'Possibly. Medway’s town site posts district maps but does not describe what is reviewed, so ask the town before choosing an exterior color.',
    },
    {
      q: 'How do I compare commercial painting proposals?',
      a: 'Line up scope, surfaces, number of coats, product types, schedule and cleanup. A low number with a vague scope often leaves out prep.',
    },
  ],
  links: [
    { label: 'Exterior painting in Medway', href: '/medway/exterior-painting', note: 'Weather and siding notes for building exteriors.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'More on planning and scheduling.' },
    { label: 'Commercial painting in Needham', href: '/needham/commercial-painting', note: 'A nearby town with a busy downtown.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Describe the space and your operating hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'medway',
  title: 'Painting Contractor in Medway, MA | Mass Painters Pro',
  description:
    'Painting in Medway MA: interior, exterior, cabinet refinishing and commercial work, shaped by the mill villages, Charles River and later housing.',
  h1: 'Painting Services in Medway, Massachusetts',
  lede:
    'A town guide to painting in Medway, with links to interior, exterior, cabinet and commercial pages written for local houses and buildings.',
  intro: [
    'Medway sits in Norfolk County along the Charles River, and its painting needs follow its history. Medway Village, once called Factory Village, and West Medway grew around cotton mills and boot and shoe work. Village Street holds some of the best-preserved 19th-century houses, and the village is a National Register historic district. The rest of town filled in later with capes, ranches, colonials and newer homes.',
    'That spread of ages means two neighbors can need entirely different work. One has plaster walls and wood clapboard; the other has drywall and vinyl siding. Mass Painters Pro serves Massachusetts, and you can request a free estimate through the form on this site. Below is how each service applies in Medway.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Pages for Medway',
      items: [
        { title: 'Walls, lath and woodwork', text: 'Plaster and drywall, trim, ceilings and prep for pre-1978 paint. See the interior page for room-by-room advice.' },
        { title: 'Siding and river dampness', text: 'River-valley moisture, siding types and the months that allow paint to cure properly.' },
        { title: 'Oak kitchens and cape layouts', text: 'Oak kitchens from the later 20th century, compact cape layouts and when replacing is the better call.' },
        { title: 'Offices and storefronts', text: 'Occupied offices and storefronts, phased scheduling and coatings for different building types.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Medway Houses Do Not Paint Alike',
      paragraphs: [
        'The town was settled early, with West Medway forming a center by the mid-1700s, and the mill villages followed along the Charles River. Because of that, a Medway street can include a house that is well over a century old next to one built in the last few decades.',
        'Age drives almost every decision: whether prep must follow lead-safe practices, whether walls are plaster, how trim has been layered, and whether siding is wood or vinyl. A good estimate starts with those questions rather than a square-foot number.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Medway House Types at a Glance',
      columns: ['House type', 'Common surfaces', 'Main painting concern'],
      rows: [
        ['Mill-era village house', 'Plaster, wood clapboard, detailed trim', 'Old paint layers and moisture near the river.'],
        ['Mid to late 20th century cape or ranch', 'Drywall, wood or vinyl siding', 'Worn trim, dated finishes and dull exteriors.'],
        ['Colonial from the 1980s onward', 'Drywall, tall rooms, large exteriors', 'Height, access and a lot of surface area.'],
        ['Newer construction', 'Composite siding, builder-grade cabinets', 'Primers that bond and sealed cut edges.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'What the Town Posts About Its Historic Districts',
      intro: 'If your home is near the old villages, this is the official page to start from.',
      permit: HISTORIC_MAPS,
    },
    {
      kind: 'prose',
      heading: 'Moisture, Frost and the Charles River Valley',
      paragraphs: [
        'The Charles River runs along the southeast side of Medway and through the old mill village. Houses near the water sit in a damp, shaded valley, where mildew shows up on north walls and paint fails sooner than on a hilltop lot. Upland homes avoid some of that but take full wind, rain and frost.',
        'Whichever side of town you live on, the pattern is the same: water finds its way behind paint, freezes and lifts it. Gutters that work, caulk that is intact and wood that stays dry do more for a paint job than any single product choice. Interior work has its own moisture issues in bathrooms, kitchens and basements.',
        'Route 109 and the village streets also carry salt spray and road grime on winter days, which is worth remembering for exterior trim and for commercial storefronts facing the road.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Medway Homeowners',
      items: [
        { title: 'Booking in the cold months', text: 'Book interior work and request exterior estimates early.' },
        { title: 'Post-thaw exterior walk-around', text: 'Walk the exterior for peeling, rot and mildew once the snow is gone.' },
        { title: 'Main exterior season', text: 'The main window for exterior painting.' },
        { title: 'Back indoors for cabinets', text: 'Back inside for rooms and cabinets before the holidays.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Get a Painting Estimate Started in Medway',
      steps: [
        { title: 'Pick the service page that fits', desc: 'Read the page for the job you have in mind so you know the right questions.' },
        { title: 'Note your house’s age and surfaces', desc: 'Year built, siding and wall type shape the whole estimate.' },
        { title: 'Gather photos', desc: 'Pictures of trouble spots help clarify scope before anyone visits.' },
        { title: 'Use the form', desc: 'Submit a request for a free estimate with the form on the site.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Where in Medway are the historic districts?',
      a: 'The town posts maps for the Medway Village Historic District and a Rabbit Hill district on its website. Check the maps for your address and ask the town what, if anything, applies.',
    },
    {
      q: 'Which Medway painting service should I look at first?',
      a: 'Start with the page that matches your project. Exterior work is most weather-dependent, so it is worth planning earliest.',
    },
    {
      q: 'Does the age of my Medway home change how it is painted?',
      a: 'Yes. Homes built before 1978 may contain lead paint, which changes preparation. Older homes also tend to have plaster and more layers of paint.',
    },
    {
      q: 'Can I get painting done on one room instead of the whole house?',
      a: 'Many projects are limited to one room, cabinets or one side of a house. Describe what you want in the estimate form.',
    },
    {
      q: 'How do I request a free estimate?',
      a: 'Use the online form on this site. Include your address area in Medway, the type of work and any photos you have.',
    },
  ],
  links: [
    { label: 'Interior painting in Medway', href: '/medway/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'Exterior painting in Medway', href: '/medway/exterior-painting', note: 'Siding, moisture and season windows.' },
    { label: 'Cabinet refinishing in Medway', href: '/medway/cabinet-refinishing', note: 'Refinish or replace.' },
    { label: 'Commercial painting in Medway', href: '/medway/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Get a free estimate', href: '/contact', note: 'Online form, a few minutes to fill out.' },
  ],
};

export const medwayPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const medwayHub: LocalPage = hub;
