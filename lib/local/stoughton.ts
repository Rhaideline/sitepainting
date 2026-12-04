import type { CityProfile, LocalPage } from './types';

/*
 * STOUGHTON, MA.
 * Research notes: Stoughton reconnaissance survey town report (Massachusetts
 * Historical Commission, sec.state.ma.us); housing-age and housing-type shares
 * from NeighborhoodScout (third-party estimate); Ames Long Pond on the
 * Stoughton/Easton line (mass.gov Ames Long Pond document). No permit facts
 * are listed because no official local rule on exterior color was opened.
 */

export const stoughtonProfile: CityProfile = {
  slug: 'stoughton',
  county: 'Norfolk County',
  zips: ['02072'],
  areas: ['Town Center', 'Stoughton Northwest', 'Bird Street area', 'Highland Street / Ames Long Pond area'],
  housing:
    'Single-family detached homes make up roughly two thirds of Stoughton’s housing units. An estimated 38% of all housing dates from the 1940s through the 1960s, about 17% predates 1939, and the Town Center adds small homes and apartment buildings in a denser pattern.',
  ground:
    'Stoughton sits in Norfolk County south of Boston. Ponds, brooks and conservation land such as Ames Long Pond and the Bird Street Conservation Area keep humidity higher near the water, and the town gets the full New England freeze-thaw cycle.',
  landmarks: [
    'Ames Long Pond (Stoughton/Easton line, Highland Street)',
    'Bird Street Conservation Area',
    'Swan Tavern, a former tollhouse at Turnpike and Central Streets (built 1807-1811)',
    'Halloran Park',
    'Stoughton commuter rail station',
  ],
  roads: ['Route 138 (Washington Street)', 'Central Street', 'Turnpike Street', 'Park Street', 'Plain Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'stoughton/interior-painting',
  title: 'Interior Painting in Stoughton, MA | Mass Painters Pro',
  description:
    'Interior painting for Stoughton, MA homes: mid-century capes and ranches, prewar trim, lead-safe prep and room-by-room planning. Request a free estimate.',
  h1: 'Interior Painting for Stoughton Homes, Room by Room',
  lede:
    'From postwar ranches to prewar houses near the Town Center, here is how interior painting actually plays out in Stoughton and what to settle before work starts.',
  intro: [
    'Walk through a handful of Stoughton streets and you will pass three different generations of house. An estimated 17% of the town’s housing dates from before 1939, close to 38% went up between the 1940s and the 1960s, and single-family homes account for about two thirds of all units. Each era leaves a different set of walls behind it: horsehair plaster on the oldest, rock lath and skim coats on the middle group, and drywall that has been patched and repainted several times on the rest.',
    'That mix is the real subject of interior painting here. A flat white ceiling in a 1955 ranch and the trim in a prewar house near the Town Center are not the same job, even if the square footage matches. This page explains how we think about the surfaces you are likely to have, what a careful interior project involves, and the questions worth asking any painter before you sign off on a scope.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Eras of Wall Under One Stoughton Roofline',
      paragraphs: [
        'Prewar houses often have plaster that has been painted ten or more times. Layers build up, edges of old brush marks telegraph through, and hairline cracks follow the lath. These walls rarely need replacement; they need cracks opened and filled, loose sections re-secured, and a primer that locks everything down before color goes on.',
        'The 1940s to 1960s group, the largest block of Stoughton housing, tends to be capes and ranches with smaller rooms, plaster or early gypsum board, and a lot of painted wood trim and doors. Ceilings in these houses are often textured or have had decades of kitchen and bathroom moisture. Spot-priming stains before the finish coat matters more than which sheen you pick.',
        'Newer drywall homes and the apartment buildings around the Town Center bring a different issue: nail pops, taped joints that flash under a glossy finish, and rental turnovers where speed and consistency matter.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Containing Old Paint Dust in a Stoughton Cape or Ranch',
      intro:
        'Most of the capes, ranches and prewar houses in town were built before lead paint was banned for homes, so assume old coats may contain it until a test says otherwise.',
      steps: [
        {
          title: 'Ask how the home’s age shapes the plan',
          desc: 'Any house built before 1978 triggers federal and Massachusetts lead-safe renovation rules for paid work. The question to put to a contractor is how they contain dust, not whether they will.',
        },
        {
          title: 'Contain before sanding',
          desc: 'Plastic sheeting, sealed vents and taped floors keep dust inside the work area. Dry sanding of unknown old paint is the practice to rule out.',
        },
        {
          title: 'Wet scrape and HEPA clean',
          desc: 'Loose paint is scraped while damp, edges are feathered, and rooms are cleaned with a HEPA vacuum plus wet wiping rather than a broom.',
        },
        {
          title: 'Encapsulate sound surfaces',
          desc: 'Intact old paint is often better primed and sealed than stripped. Our blog guide on lead paint in older Massachusetts homes explains the trade-offs.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Room-by-Room Trouble Spots in Postwar Stoughton Houses',
      intro: 'Small footprints make every room do double duty, so wear patterns concentrate.',
      items: [
        {
          title: 'Kitchens off a side entry',
          text: 'Grease film on walls and ceilings blocks new paint. Degreasing comes first, then a stain-blocking primer on the ceiling above the range.',
        },
        {
          title: 'Bathrooms with one small window',
          text: 'Peeling paint above the tub usually means moisture, not a bad paint job. Fan performance and a bathroom-rated finish decide how long a repaint lasts.',
        },
        {
          title: 'Finished basements and rec rooms',
          text: 'Cinder block or paneled walls near ponds and brooks can sweat in summer. Masonry primers and dry walls matter more here than color.',
        },
        {
          title: 'Stairwells and hallways',
          text: 'Narrow halls take scuffs from every pass. Washable, harder-wearing finishes pay off on the lower third of the wall.',
        },
        {
          title: 'Bedrooms with sloped cape ceilings',
          text: 'Half-story cape bedrooms have knee walls and angled ceilings that need careful cut-in and a single consistent sheen.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Stoughton Rooms That Get Real Use',
      intro: 'A general rule of thumb: the more hands touch a surface, the more sheen it can handle.',
      columns: ['Surface', 'Typical finish', 'Why'],
      rows: [
        ['Living room and bedroom walls', 'Matte or eggshell', 'Hides plaster waves and patched repairs best.'],
        ['Kitchen and bath walls', 'Satin', 'Wipes clean and resists moisture without looking glossy.'],
        ['Trim, doors, casings', 'Semi-gloss or satin enamel', 'Handles scuffs; levels out brush marks on older wood.'],
        ['Ceilings', 'Flat', 'Hides roller lap marks and imperfections.'],
        ['Rental apartment walls', 'Eggshell or satin', 'Touch-ups blend and scrub resistance helps between tenants.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign: Questions for Any Stoughton Interior Estimate',
      items: [
        'Does the written scope list how cracks, nail pops and holes will be repaired, not just “prep”?',
        'If the house was built before 1978, how will dust be contained?',
        'Which rooms, closets, trim and ceilings are included, and which are not?',
        'How many coats are planned, and is a stain-blocking primer included for water-marked ceilings?',
        'How will furniture be moved and floors protected in a small cape or ranch?',
        'What sheen is planned for each surface?',
        'What touch-up and clean-up happens at the end?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Indoor Work Around Stoughton’s Calendar',
      intro: 'Interior painting is not as weather-bound as exterior, but humidity and heating still matter.',
      items: [
        { title: 'Indoors: Winter', text: 'Closed windows mean slower ventilation, so choose low-odor products and keep heat steady for proper drying.' },
        { title: 'Indoors: Spring', text: 'Damp basements and bath walls show moisture; wait for dry spells before sealing masonry.' },
        { title: 'Indoors: Summer', text: 'Humidity near ponds can stretch dry times; run fans or dehumidifiers during recoating.' },
        { title: 'Indoors: Fall', text: 'A popular window before holidays, so booking earlier avoids the rush.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Why do my Stoughton plaster walls crack again after painting?',
      a: 'Old plaster moves with seasonal humidity. Cracks reopen if they were only painted over. Widening, filling with flexible compound, taping where needed and priming gives the repair a better chance of lasting.',
    },
    {
      q: 'Does a house built in the 1950s need lead-safe steps?',
      a: 'Lead paint was common in homes built before 1978, so a 1950s cape or ranch falls inside that range. Paid work in such homes is covered by renovation rules, and a contractor should explain their containment steps.',
    },
    {
      q: 'Can I paint over wallpaper in an older Stoughton house?',
      a: 'Sometimes, if the paper is tight and sealed, but seams often show through. Removing paper and priming the wall tends to give a smoother result, especially over plaster.',
    },
    {
      q: 'How do I deal with musty basement walls before painting?',
      a: 'Find and address the moisture source first. Then use a masonry-appropriate primer and a finish rated for damp spaces; paint alone will not stop active moisture.',
    },
    {
      q: 'Should I repaint trim at the same time as the walls?',
      a: 'It is usually more efficient and gives a matched look. Trim in older houses often needs more prep than walls, so ask that it be listed separately in the estimate.',
    },
  ],
  links: [
    { label: 'Exterior painting in Stoughton', href: '/stoughton/exterior-painting', note: 'Pair indoor work with a plan for siding and trim.' },
    { label: 'Kitchen cabinet refinishing in Stoughton', href: '/stoughton/cabinet-refinishing', note: 'Often scheduled alongside kitchen wall repainting.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background for pre-1978 houses.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

const exterior: LocalPage = {
  key: 'stoughton/exterior-painting',
  title: 'Exterior Painting in Stoughton, MA | Siding & Trim',
  description:
    'Exterior house painting in Stoughton, MA: freeze-thaw, pond-side humidity, wood and vinyl siding, and the best season windows. Request a free estimate.',
  h1: 'Exterior Painting in Stoughton: Built for Freeze-Thaw and Damp Summers',
  lede:
    'What the weather, the age of the siding and the shade on your lot mean for an exterior repaint in Stoughton, Massachusetts.',
  intro: [
    'Stoughton lies in Norfolk County, south of Boston, and its houses take the whole New England year: hot damp summers, wet springs, and winters that cycle across freezing again and again. That cycle is what splits caulk, opens paint at butt joints, and lets water into wood. Add the ponds, brooks and wooded conservation land around Ames Long Pond, the Bird Street Conservation Area and the neighborhoods nearby, and plenty of north-facing walls stay damp long after the sun has dried the street.',
    'Because single-family homes are roughly two thirds of the town’s housing and a large share dates from the 1940s through the 1960s, the typical Stoughton exterior is wood clapboard or shingle that has been painted several times, or older siding covered by later vinyl or aluminum. Each of those needs a different approach, and a good exterior estimate spells out which one applies to your house.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When a Stoughton Exterior Can Actually Be Painted',
      intro: 'Paint cures properly only inside a temperature and moisture range, which narrows the calendar here.',
      items: [
        { title: 'Outside: Late spring', text: 'Once nights stay warm and the wood has dried from March and April rain, scraping and priming can start.' },
        { title: 'Outside: Summer', text: 'The main window. Avoid painting a wall in direct midday sun and watch for humid mornings with heavy dew.' },
        { title: 'Outside: Early fall', text: 'Cooler, drier air often gives the best finish, but daytime and night temperatures need to stay above the product’s minimum.' },
        { title: 'Outside: Winter', text: 'Generally not an exterior painting season; interior work or planning and color choices fit better.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Siding on a Postwar Stoughton House',
      paragraphs: [
        'Painted wood clapboard shows its condition fast: peeling at the lower courses, hairline splits at nail heads, and gray bare wood on south walls. Where the paint is sound, scraping loose areas, spot-priming and two finish coats is often enough. Where it has failed in sheets, the real work is removing the failing film down to a firm edge.',
        'Wood shingles on capes drink paint or stain unevenly, and the grain direction makes brushing slower than on clapboard. Vinyl and aluminum siding can be painted in some cases, but color change and product choice matter, and fading is usually cosmetic.',
        'Trim, soffits and fascia take the worst of it because water runs down and sits on them. Many repaints in town are really trim and window repairs with the walls coming along.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Moisture Gets In Around Pond and Brook Neighborhoods',
      items: [
        { title: 'North walls under trees', text: 'Shade keeps algae and mildew alive. Washing and a mildew-resistant coating help; trimming branches helps more.' },
        { title: 'Sills and corner boards at the water line', text: 'Horizontal surfaces collect water and rot first. Check with a screwdriver before painting.' },
        { title: 'Foundation line', text: 'Splashback and soil contact darken the lowest courses; keep a clear gap between soil and siding.' },
        { title: 'Gutter overflow zones', text: 'Streaks below clogged gutters are a sign of repeated wetting and early paint failure.' },
        { title: 'Porch and deck rails', text: 'Horizontal rails and steps need primer on end grain and often a finish designed for foot traffic.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job from Wash to Final Walkthrough',
      steps: [
        { title: 'Wash and let dry', desc: 'Dirt and mildew come off first. Dry weather days after washing matter before any coating goes on.' },
        { title: 'Scrape, sand and repair', desc: 'Failing paint is removed; loose caulk is cut out; rotted trim is flagged for carpentry rather than painted over. On pre-1978 houses, lead-safe methods apply.' },
        { title: 'Prime bare wood and patches', desc: 'Primer seals bare areas and gives the finish something to hold.' },
        { title: 'Caulk the right joints', desc: 'Gaps at trim and windows get flexible exterior caulk; joints that must drain stay open.' },
        { title: 'Two finish coats', desc: 'Applied in suitable weather and allowed to dry between coats.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint Strategies for the Three Siding Types Around Town',
      columns: ['Siding', 'Common issue', 'Practical approach'],
      rows: [
        ['Wood clapboard', 'Peeling, split joints, rot at the base', 'Scrape to sound edge, prime, repair, two coats.'],
        ['Wood shingle', 'Uneven absorption, fading', 'Prime or stain consistently; expect slower application.'],
        ['Vinyl or aluminum', 'Chalking and fading', 'Wash first; ask about paint compatible with the siding.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Preparation Decides Whether Paint Lasts Past Year Three',
      paragraphs: [
        'On a freeze-thaw house, the coating is only as good as what it sticks to. Paint applied over chalky, damp or loose surfaces will fail at those spots first, usually within a couple of seasons, and the failure looks like a bad paint job even though the cause was the surface.',
        'Ask any painter how much of the quote is labor on prep and how much is the finish itself. In older Stoughton neighborhoods, where several coats of lead-era paint may sit on the wood, a thorough, careful scrape with containment is worth more than an extra finish coat.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Pre-Estimate Walk-Around Checklist for Stoughton Homeowners',
      items: [
        'Note which walls stay damp or shaded the longest.',
        'Poke trim and sills with a screwdriver to find soft spots.',
        'Look for peeling at the bottom courses and around windows.',
        'Check gutters and downspouts before paint goes on.',
        'Ask whether repairs are separate line items.',
        'Ask how the crew handles lead-safe work on a house built before 1978.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should a Stoughton house be repainted outside?',
      a: 'It depends on exposure, siding and the previous prep. Sun-facing and shaded sides age differently, so look at condition rather than a fixed number of years.',
    },
    {
      q: 'Is it worth painting vinyl siding that has faded?',
      a: 'It can be, but the product and color must suit the siding, and darker colors may cause heat problems. Ask any painter about compatibility before agreeing.',
    },
    {
      q: 'What causes the green film on my north wall?',
      a: 'Usually algae or mildew in shaded, damp spots. It is washed off before painting and may return unless light and airflow improve.',
    },
    {
      q: 'Do I need to remove old paint down to bare wood?',
      a: 'Not always. Sound paint can stay; failing paint should be removed to a firm edge. Complete stripping is for widespread failure.',
    },
    {
      q: 'Can painting happen if rain is in the forecast?',
      a: 'Fresh paint needs time to dry before rain. Painters often watch the forecast and shift sides or days; ask how delays are handled.',
    },
  ],
  links: [
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product notes for freeze-thaw.' },
    { label: 'Interior painting in Stoughton', href: '/stoughton/interior-painting', note: 'Plan indoor and outdoor work together.' },
    { label: 'Exterior painting in Quincy', href: '/quincy/exterior-painting', note: 'A coastal-leaning neighbor with different salt exposure.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos of the siding and trim.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'stoughton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Stoughton, MA Kitchens',
  description:
    'Cabinet refinishing for Stoughton, MA kitchens: older cape and ranch layouts, wood and laminate doors, refinish versus replace. Request a free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Stoughton, Massachusetts',
  lede:
    'Smaller postwar kitchens often have solid cabinet boxes worth keeping. Here is how refinishing compares with replacing them.',
  intro: [
    'A large share of Stoughton homes were built between the 1940s and 1960s, and their kitchens tend to be compact: a galley or an L-shape, one window over the sink, cabinets that were built to last. The boxes in many of those kitchens are solid wood or sturdy plywood even when the doors look tired from grease, steam and decades of touching the same handles.',
    'That is why refinishing is a serious option here. If the layout works and the cabinets are structurally sound, a new finish changes the room far more cheaply, and with less disruption, than gutting it. This page walks through how to judge your cabinets, what the work involves, and where replacement is the better answer.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Stoughton Kitchen Decision Table',
      columns: ['Option', 'Good when', 'Watch out for'],
      rows: [
        ['Refinish (paint or spray)', 'Boxes are solid, layout works, doors are intact', 'Prep decides the result; worn surfaces need repair first.'],
        ['Reface', 'You want new door styles on the same boxes', 'Boxes still show; new doors add cost.'],
        ['Replace', 'Layout is wrong, boxes are swollen or broken', 'Longer disruption and often wall and floor repairs.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Small Cape and Ranch Kitchens Give You to Work With',
      paragraphs: [
        'In compact kitchens every cabinet counts. Many postwar layouts have a corner cabinet, a stove wall with a cabinet either side, and an upper run that stops short of the ceiling. If the arrangement fits how you cook, refinishing keeps that storage and avoids rebuilding counters and flooring around new boxes.',
        'Older doors are frequently flat-panel or simple raised-panel, which refinish cleanly. Thicker solid-wood doors hold paint well when degreased and sanded; thin veneer or laminate faces need a bonding primer and a more cautious plan.',
        'The condition of hinges and pulls also matters. Replacing worn hardware at the same time often changes the feel of the kitchen as much as the color does.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Doors Off to Doors Back On',
      steps: [
        { title: 'Label and remove', desc: 'Doors, drawer fronts and hardware are numbered so everything returns to its place.' },
        { title: 'Degrease heavily', desc: 'Kitchen grease is the main reason new finishes fail, so surfaces are cleaned thoroughly before sanding.' },
        { title: 'Repair and fill', desc: 'Dents, old hardware holes and open grain are filled and sanded smooth.' },
        { title: 'Prime for adhesion', desc: 'A bonding primer suits glossy or laminate surfaces; stain-blocking primers help on tannin-heavy wood.' },
        { title: 'Finish coats', desc: 'A durable cabinet-grade coating is applied in thin coats and allowed to cure before doors are rehung.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Options Worth Asking About',
      items: [
        { title: 'Painted solid color', text: 'Hides worn wood and works with both traditional and modern kitchens.' },
        { title: 'Stain refresh', text: 'Keeps visible grain; needs sound wood and often a lighter-to-darker color move.' },
        { title: 'Two-tone', text: 'Different color on uppers and lowers, helpful in small rooms to add depth.' },
        { title: 'Sheen level', text: 'Satin hides fingerprints better than gloss in busy kitchens.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'When Replacing Stoughton Cabinets Is the Smarter Move',
      paragraphs: [
        'Refinishing is not always the answer. Cabinets that have swollen from a leak under the sink, boxes pulling away from the wall, or a layout that wastes the corner of a small kitchen are better candidates for replacement or a redesign. Painting over structural problems only hides them for a short time.',
        'A useful test is to imagine the kitchen you want. If it uses the same footprint and the same number of cabinets, refinishing usually gets you most of the way. If you want an island, a wider walkway or a different stove location, you are into remodeling, and new cabinets will probably be part of that plan.',
        'Hardware, lighting and a new backsplash also change how cabinets read. Sometimes those smaller updates, paired with refinishing, are enough to make an older Stoughton kitchen feel new without touching the plumbing or flooring.',
        'Whatever you choose, ask for the plan in writing: which doors and drawer fronts are included, what finish is used, and how the work is staged so you are not without a kitchen longer than necessary.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Judging Your Cabinets Before Anyone Quotes',
      items: [
        'Press on box sides near the sink for softness or swelling.',
        'Open each door and drawer; check that hinges and glides hold.',
        'Note which surfaces are laminate, veneer or solid wood.',
        'Decide whether you are keeping the countertops, since those drive color choice.',
        'Ask how long the kitchen will be without doors.',
        'Ask what finish is used and how long it takes to cure.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project in Stoughton',
      items: [
        { title: 'Kitchen: Before holidays', text: 'Kitchens are busiest in November and December; book ahead if you want finished doors by then.' },
        { title: 'Kitchen: Humid summers', text: 'Coatings can cure more slowly; ventilation and dehumidifiers help.' },
        { title: 'Kitchen: Dry winter air', text: 'Heating season gives steady conditions for curing but call for ventilation.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will refinishing hide the grain on my old oak cabinets?',
      a: 'Painted finishes can still show grain unless a filler is used. Ask the painter whether grain filling is part of the plan.',
    },
    {
      q: 'How do I know if my cabinets are worth refinishing?',
      a: 'Solid boxes, working hinges and a layout you like are the key signs. Water damage and sagging are signs to consider replacement.',
    },
    {
      q: 'Can laminate cabinet doors be painted?',
      a: 'Often yes, with a bonding primer, though edges and wear points need extra care. Results depend on the surface condition.',
    },
    {
      q: 'Do I have to move out of my kitchen during refinishing?',
      a: 'Usually not, but the kitchen is limited while doors are off and curing. Ask how the project handles dishes, food and pets.',
    },
    {
      q: 'Is it worth refinishing cabinets if I plan to sell?',
      a: 'It can refresh a dated kitchen without a full remodel. Talk to a local real estate agent about what buyers in your price range expect.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A deeper look at the choice.' },
    { label: 'Interior painting in Stoughton', href: '/stoughton/interior-painting', note: 'Match walls to the new cabinet color.' },
    { label: 'Cabinet refinishing in Braintree', href: '/braintree/cabinet-refinishing', note: 'See how a nearby town approaches it.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share kitchen photos.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'stoughton/commercial-painting',
  title: 'Commercial Painting in Stoughton, MA Businesses',
  description:
    'Commercial painting in Stoughton, MA: occupied storefronts, offices, apartment buildings and after-hours scheduling. Request a free estimate online.',
  h1: 'Commercial Painting for Stoughton Businesses and Buildings',
  lede:
    'How to plan painting for shops, offices and apartment buildings in Stoughton without shutting your doors.',
  intro: [
    'Stoughton’s commercial life runs along its main roads, Route 138 and Washington Street among them, and through a Town Center that mixes storefronts, offices and apartment buildings. The town has a manufacturing past and a growing retail presence, and the commuter rail station brings foot traffic that a business wants to keep. Painting any of these buildings means working around people who are still using them.',
    'That changes how a commercial job is planned. The paint itself is the easy part; the schedule, the access, the protection of stock and equipment, and the order of rooms or floors are what decide whether the project disrupts your week. This page sets out what to ask and what a sensible plan looks like.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Business That Never Fully Closes',
      paragraphs: [
        'Retail, medical, food and service tenants cannot always shut for days. Common solutions are after-hours or weekend work, working in sections so part of the space stays open, and staging so a high-traffic area is done first and returned quickly.',
        'Odor and dust matter to customers. Low-odor finishes, sealed work zones and daily cleanup keep a shop presentable. Wet paint signage and clear taped paths protect visitors.',
        'Ask any contractor to describe, in writing, which areas are worked when, how access is controlled, and what happens if a day is lost to weather or a delivery.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Will Find Around Town',
      items: [
        { title: 'Small storefronts near the Town Center', text: 'Older masonry or wood fronts need exterior prep, signage-friendly color planning and often a quick weekend turnaround.' },
        { title: 'Retail along main roads', text: 'Larger frontage means lifts or scaffolding, traffic and parking management and tight scheduling.' },
        { title: 'Stoughton offices and professional suites', text: 'Corridors, conference rooms and lobbies are best done after hours with furniture moved in stages.' },
        { title: 'Multi-unit apartment blocks', text: 'Common halls, stairwells and unit turnovers need consistent color and scrub-resistant finishes.' },
        { title: 'Stoughton light-industrial and warehouse bays', text: 'Floors, walls and safety striping call for specific coatings and clear coordination with operations.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Phasing an Occupied-Building Repaint',
      steps: [
        { title: 'Walk the building with the manager', desc: 'Identify busy hours, restricted areas and delivery times before any schedule is drawn.' },
        { title: 'Agree a zone map', desc: 'Divide the space into sections that can be closed briefly and returned to use.' },
        { title: 'Protect and prep', desc: 'Cover fixtures, stock and equipment; repair walls and ceilings before coating.' },
        { title: 'Paint in order of impact', desc: 'High-visibility or high-traffic areas go first when possible.' },
        { title: 'Inspect and punch list', desc: 'A final walk with the owner catches touch-ups before the crew leaves.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish Fits Which Commercial Surface',
      columns: ['Surface', 'Suggested type', 'Reason'],
      rows: [
        ['Retail walls', 'Washable eggshell or satin', 'Handles scuffs and cleaning.'],
        ['Restrooms and kitchens', 'Moisture-resistant satin', 'Withstands steam and cleaning chemicals.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides imperfections.'],
        ['Stairwells and corridors', 'Scrub-resistant finishes', 'Heavy traffic needs durable films.'],
        ['Exterior metal and doors', 'Direct-to-metal enamel', 'Resists rust in damp weather.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Tenants, Landlords and Who Decides the Color',
      paragraphs: [
        'On leased space, the lease usually decides who pays for painting and who approves colors. Before a painter is called, confirm what the landlord expects, whether brand colors are permitted and whether a sign or facade change needs written approval.',
        'In multi-tenant buildings around town, coordinate with neighbors too. Shared hallways, entries and parking areas affect everyone, and a short notice to other tenants avoids complaints about odors, ladders or blocked doors.',
        'Keep a record of the product, color name and sheen used on every wall. When a corner is scuffed two years from now, that record makes a touch-up match rather than an obvious patch.',
        'Finally, ask for a simple written change policy. Commercial jobs often grow once walls are opened up or stained ceilings are found, and a clear process for approving extras keeps the project on track.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Get in Writing from a Commercial Painter',
      items: [
        'Working hours and any after-hours or weekend plan.',
        'How areas are sectioned and protected.',
        'Product type and finish for each surface.',
        'How lead-safe rules apply if the building predates 1978.',
        'Clean-up and daily reset procedures.',
        'What happens if the schedule slips.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Exterior Commercial Work and the New England Calendar',
      items: [
        { title: 'Business: Spring', text: 'Good time to plan exterior and storefront repairs after winter damage is visible.' },
        { title: 'Business: Summer', text: 'Longest working days; heat and humidity affect curing so timing within the day matters.' },
        { title: 'Business: Fall', text: 'Often ideal temperatures for exterior coatings before cold sets in.' },
        { title: 'Business: Winter', text: 'Interior work shifts indoors; exterior coating stops when temperatures fall below product limits.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Stoughton store stay open while it is being painted?',
      a: 'Often yes, through sectioned work and after-hours schedules. The plan depends on the layout and how customers move through the space.',
    },
    {
      q: 'How do landlords handle painting between apartment tenants?',
      a: 'Many use a consistent color and a durable finish so units can be touched up quickly. Ask the painter to document the colors used.',
    },
    {
      q: 'Do lead-safe renovation rules reach a Stoughton office or shop?',
      a: 'Lead-safe rules focus on housing and child-occupied spaces built before 1978, so it depends on the use of the building. Ask the contractor to explain how it applies.',
    },
    {
      q: 'What should I know about painting a storefront facade?',
      a: 'Check with the landlord about color and sign restrictions, and confirm whether any town sign or facade rules affect the plan.',
    },
    {
      q: 'How do I compare commercial painting estimates?',
      a: 'Compare scope, surfaces, number of coats, protection and schedule rather than the total alone. Differences in prep are often the real difference.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning guidance.' },
    { label: 'Exterior painting in Stoughton', href: '/stoughton/exterior-painting', note: 'Outdoor details for building fronts.' },
    { label: 'Commercial painting in Needham', href: '/needham/commercial-painting', note: 'See how another nearby town looks at business spaces.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us about your space and hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const stoughtonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const stoughtonHub: LocalPage = {
  key: 'stoughton',
  title: 'Painting Services in Stoughton, MA | Mass Painters Pro',
  description:
    'Interior, exterior, cabinet and commercial painting in Stoughton, MA. See what each involves for local homes and buildings and request a free estimate.',
  h1: 'Painting in Stoughton, Massachusetts',
  lede:
    'A local overview of painting for Stoughton homes and businesses, with a guide to the four services.',
  intro: [
    'Stoughton is a Norfolk County town south of Boston where roughly two thirds of housing units are single-family homes, about 38% of the housing stock dates from the 1940s through the 1960s, and another 17% is prewar. Around them sit a Town Center with storefronts and apartment buildings, ponds and conservation land near Ames Long Pond and Bird Street, and busy roads such as Route 138.',
    'That mix means painting here is rarely one-size-fits-all. An older house calls for careful prep and lead-safe habits, a shaded lot needs mildew control, a compact kitchen may benefit from refinished cabinets, and a shop on a main road needs work scheduled around customers. The sections below show where each of our four services fits.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Matched to Stoughton Buildings',
      items: [
        { title: 'Rooms: interior painting', text: 'Walls, ceilings and trim in capes, ranches and prewar houses, with plaster repair and lead-safe prep where needed.' },
        { title: 'Siding: exterior painting', text: 'Wood, shingle and sided homes facing damp summers and freeze-thaw winters.' },
        { title: 'Kitchens: cabinet refinishing', text: 'Updating solid but dated kitchen cabinets in compact postwar layouts.' },
        { title: 'Storefronts: commercial painting', text: 'Storefronts, offices and apartment buildings, scheduled around occupants.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why the Age of a Stoughton House Sets the Scope',
      paragraphs: [
        'The older the house, the more layers of paint it carries and the more important it is to know what is under them. Prewar and mid-century homes were painted before lead paint was banned for homes in 1978, so careful containment and cleaning are part of any responsible plan.',
        'Plaster walls, wood trim and original windows also behave differently from newer drywall. Cracks, moisture stains and failing caulk are common starting points, and a good estimate lists how each will be handled.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Starting a Painting Project in Stoughton: A Short List',
      items: [
        'Decide whether the main need is interior, exterior, cabinets or a commercial space.',
        'Note the year your building was built.',
        'Take photos of problem areas such as peeling paint or water stains.',
        'Think about timing: seasons affect exterior work most.',
        'Use the online form to request a free estimate.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Town',
      items: [
        { title: 'Town: Spring', text: 'Assess winter damage and plan exterior work.' },
        { title: 'Town: Summer', text: 'Prime season for exterior painting; watch humidity.' },
        { title: 'Town: Fall', text: 'Good exterior weather before cold, and a popular time for interior projects.' },
        { title: 'Town: Winter', text: 'Best for interior and cabinet work while exteriors wait.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Property Type to the Right Starting Point',
      columns: ['Property', 'Common first need', 'Best page to read'],
      rows: [
        ['Postwar cape or ranch', 'Interior refresh and lead-safe prep', 'Interior painting'],
        ['Prewar house near the Town Center', 'Exterior scraping and trim repair', 'Exterior painting'],
        ['Compact galley kitchen', 'Cabinet doors and finish', 'Cabinet refinishing'],
        ['Shop, office or apartment building', 'Phased work around occupants', 'Commercial painting'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Questions Worth Asking Any Painter Working in Town',
      paragraphs: [
        'A short list goes a long way. Ask what is included in prep, how many coats are planned, which surfaces are painted and which are not, and how the crew will protect floors, furniture and landscaping. For houses built before 1978, add one more: how will lead-safe practices be followed.',
        'Also ask how changes are handled once work begins. Hidden rot, water damage or plaster failure are common discoveries in older houses, and a clear process for pricing them avoids surprises.',
        'Ask for the scope in writing, with colors, sheens and surfaces named. A written scope is the easiest way to compare two estimates fairly, and it gives both sides something to check at the final walkthrough.',
        'Finally, ask how long each phase is expected to take in general terms and what could change it. Weather, hidden damage and your own color decisions all move a schedule, so a good plan names them up front.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Estimate Request Works',
      steps: [
        { title: 'Describe the project', desc: 'Fill out the online form with your address, building type and the work you have in mind.' },
        { title: 'Share details', desc: 'Photos and a rough description of surfaces help a painter understand the scope.' },
        { title: 'Review the written scope', desc: 'Check prep, coats, surfaces included and schedule before agreeing.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Nearby Towns We Also Cover',
      paragraphs: [
        'Stoughton sits near Quincy, Braintree and Weymouth on the South Shore side and within reach of Needham, Wellesley and Brookline to the north and west. If you own property in more than one town, the same approach applies, though building styles differ.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro offer in Stoughton?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page on this site.',
    },
    {
      q: 'How do I ask for a Stoughton painting estimate?',
      a: 'Use the free estimate form on the website and describe the work. The chat feature is also available for questions.',
    },
    {
      q: 'Is lead paint a concern for Stoughton homes?',
      a: 'It can be for houses built before 1978, which includes a large share of local housing. Ask any contractor how they handle it.',
    },
    {
      q: 'What time of year is best for painting in Stoughton?',
      a: 'Exterior work suits late spring through early fall, while interior projects can happen any time of year.',
    },
    {
      q: 'Do you paint apartment buildings and shops in Stoughton?',
      a: 'Commercial painting is one of our services, including occupied-space scheduling. See the commercial page for details.',
    },
  ],
  links: [
    { label: 'Interior painting in Stoughton', href: '/stoughton/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'Exterior painting in Stoughton', href: '/stoughton/exterior-painting', note: 'Siding, trim and weather.' },
    { label: 'Cabinet refinishing in Stoughton', href: '/stoughton/cabinet-refinishing', note: 'Kitchens.' },
    { label: 'Commercial painting in Stoughton', href: '/stoughton/commercial-painting', note: 'Businesses and buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form.' },
  ],
};
