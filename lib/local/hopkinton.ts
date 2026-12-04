import type { CityProfile, LocalPage } from './types';

/*
 * HOPKINTON, MA.
 *
 * Facts used here come from the town's published history and geography
 * (Hopkinton Center and Woodville historic districts, Route 135 / Route 85,
 * Whitehall and Hopkinton Reservoirs, Echo Lake, North Pond, Hopkinton State
 * Park, climate normals). The official bylaw and mass.gov pages could not be
 * opened by the research tooling (HTTP 403), so no PermitFact is claimed:
 * pages tell homeowners to confirm district and lead-safe rules with the town
 * and the state instead of quoting rule text.
 */

export const hopkintonProfile: CityProfile = {
  slug: 'hopkinton',
  county: 'Middlesex County',
  zips: ['01748', '01784 (Woodville, P.O. boxes)'],
  areas: ['Hopkinton Center (the village around the Town Common)', 'Woodville', 'Echo Lake area', 'North Pond area', 'Hopkinton State Park area'],
  housing:
    'Hopkinton was settled and incorporated in 1715 and stayed agricultural until about 1840, when boot and shoe making arrived; by 1850 there were eleven shoe factories, and former factory-worker housing still stands in the town center. That gives the town an older core of village houses and farmhouses, a Woodville mill-village area, and, around them, a large amount of later suburban and recent construction. Published median build-year figures for the town disagree with each other, so the practical reading is a wide spread of eras rather than one typical house.',
  ground:
    'The town sits at roughly 410 feet of elevation in the southwest corner of Middlesex County, with about 1.6 of its 28.1 square miles in water. Precipitation runs about 51 inches a year, snowfall about 45 inches, and summers are hot and humid. Water drains in several directions: Echo Lake in the southeast is a headwater of the Charles River, North Pond in the southwest feeds the Mill River, and Whitehall Reservoir and Hopkinton Reservoir sit in the west and north.',
  landmarks: [
    'Hopkinton Town Common and the Hopkinton Center Historic District (23 properties)',
    'Woodville Historic District (established 2005, 97 properties)',
    'Whitehall Reservoir and Whitehall State Park',
    'Hopkinton Reservoir and Hopkinton State Park (northern Hopkinton, extending into Ashland)',
    'Echo Lake and North Pond',
    'Boston Marathon start (Hopkinton has hosted it since 1924)',
  ],
  roads: ['Route 135 (Main Street)', 'Route 85 (Cedar and Grove Streets)', 'Interstate 495', 'Massachusetts Turnpike (I-90)'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'hopkinton/interior-painting',
  title: 'Interior Painting in Hopkinton, MA | Mass Painters Pro',
  description:
    'Interior painting for Hopkinton, MA homes: village-era plaster and trim, mill-village rooms, and newer open layouts. Request a free estimate online.',
  h1: 'Interior Painting in Hopkinton, Massachusetts',
  lede:
    'Walls, ceilings and trim in a town where a Town Common farmhouse and a recent open-plan house can be a mile apart.',
  intro: [
    'Hopkinton does not have one kind of interior. The town was incorporated in 1715, farmed until about 1840, then filled with boot and shoe factories, eleven of them by 1850. The worker housing from that period is still part of the town center, and Woodville has its own mill-village past. Beyond those older streets sits a great deal of later suburban and recent construction. Painting inside these houses is a different job depending on which one you own.',
    'This page is about the rooms: what to expect on plaster, on wide older trim, on tall modern drywall walls, and how lead-safe preparation fits when a house predates 1978. Everything is written in general terms so you can use it to judge any estimate you collect. To start one, use the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Hopkinton Interior, Three Kinds of Prep',
      paragraphs: [
        'In an older center-village house, walls are often plaster over lath that has been patched, skim-coated and repainted many times. Hairline cracks follow door corners and ceiling lines. The sound approach is to cut out loose material, bridge cracks with the right tape or fill, prime the repairs so they do not flash through the finish, and only then paint. Skipping the primer on patches is the most common reason a freshly painted wall shows blotches in raking light.',
        'Mill-village and former worker houses tend to be modest in scale, with narrower rooms, steep stairs and several coats of old paint on trim. Here the work is slow because the surfaces are layered: sanding, scraping and filling come before any color goes on, and a paint estimate that treats the trim as a quick coat will leave you disappointed.',
        'In newer subdivision houses the surfaces are flat drywall, but the heights are the issue. Two-story foyers, stair halls and vaulted family rooms need staging or lifts, and the cost of access belongs in the estimate. Ask how tall ceilings are handled before you compare totals.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Every Hopkinton Interior Bidder',
      intro: 'Use the same list with each contractor so you are comparing like with like.',
      items: [
        'Which rooms, closets and ceilings are included, and are doors, casings and baseboards priced separately?',
        'How are cracked or patched plaster areas repaired and primed before the first coat?',
        'Is the house older than 1978, and if so, how will lead-safe work practices be handled?',
        'How many coats are planned, and is the sheen different for walls, ceilings and trim?',
        'How are floors, stairs and furniture protected, and who moves furniture?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices by Room in a Hopkinton Home',
      intro: 'Sheen changes how a wall looks under light and how it wipes clean.',
      columns: ['Room or surface', 'Common sheen', 'Why it suits', 'Watch for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides surface flaws and reflects little glare.', 'Water stains need stain-blocking primer first.'],
        ['Living and bedroom walls', 'Matte or eggshell', 'Soft look; eggshell wipes better than flat.', 'Hairline plaster repairs show more in higher sheens.'],
        ['Kitchens and baths', 'Satin', 'Handles steam and splashes.', 'Needs good ventilation after painting.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Takes scuffs and cleaning.', 'Gloss exaggerates uneven old surfaces; prep matters.'],
        ['Stair halls', 'Eggshell or satin', 'Hands and bags touch these walls every day.', 'Allow for lifts or staging on tall walls.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How Interior Work Typically Unfolds Room by Room',
      intro: 'A general sequence. A written estimate should show where your job differs.',
      steps: [
        { title: 'Walk-through and sample patches', desc: 'Surfaces are looked at in daylight and lamplight, problem walls are noted, and sample colors go on the wall before anyone commits to gallons.' },
        { title: 'Protect and prepare the space', desc: 'Floors, stair treads and furniture get covered. Switch plates and hardware come off rather than being painted around.' },
        { title: 'Repair, sand and prime', desc: 'Cracks, dents and nail pops are repaired. Patches and stained areas are spot-primed so the finish coats cure evenly.' },
        { title: 'Ceilings first, then walls', desc: 'Painting from the top down keeps drips off finished surfaces. Cutting in at corners is done before rolling the field.' },
        { title: 'Trim and doors last', desc: 'Casings, baseboards and doors are painted after the walls so edges can be cleaned up crisply.' },
        { title: 'Final walk-through', desc: 'You inspect each room with the crew lead in good light, touch-ups are made, and tape and coverings come off.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Lead-Safe Preparation in Hopkinton’s Older Houses',
      intro:
        'A town settled in 1715 with shoe-factory worker housing from the 1800s has plenty of homes that predate 1978, when lead paint was banned for residential use.',
      items: [
        { title: 'Why the year matters', text: 'Paid painting or repair that disturbs paint in a pre-1978 home falls under lead-safe renovation rules in Massachusetts. Confirm the current requirements on the state’s lead-safe renovation pages before you hire.' },
        { title: 'Dust is the real hazard', text: 'Dry sanding and scraping old paint creates fine dust. Containment, wet methods and HEPA cleanup exist to keep that dust out of the air and off floors where children play.' },
        { title: 'Ask for it in writing', text: 'A contractor working on a pre-1978 house should be able to explain how the work area is sealed and cleaned. Vague answers are a warning.' },
        { title: 'Plan around the household', text: 'If young children or someone pregnant lives in the house, mention it early so the schedule and room sequencing can account for it.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Trim, Doors and the Details That Age a Room',
      paragraphs: [
        'Older Hopkinton houses often have deep window casings, picture rails, paneled doors and chair rails. Paint builds up in the crisp profiles over decades until edges go soft. Stripping or heavy sanding of those profiles is slow, but a thin, well-adhered new coat over properly prepared trim is what restores sharp shadow lines.',
        'In newer houses the details are plain, but the quantity is large: builder-grade baseboards, hollow-core doors and wide archways. Spraying doors off their hinges in a controlled area, then rehanging them, often gives a smoother finish than brushing in place. Ask which approach is planned.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Painting Around Hopkinton Weather',
      intro: 'Humidity matters more indoors than people expect, and Hopkinton summers are hot and humid.',
      items: [
        { title: 'Closed-up winter rooms', text: 'Closed windows mean slower ventilation, so choose low-odor products and run fans carefully. Dry heated air helps paint cure but can also open plaster cracks.' },
        { title: 'Post-thaw ceiling stains', text: 'Good time to fix ceiling stains after leaks from the thaw, once the source is repaired.' },
        { title: 'Dehumidifier season for closed rooms', text: 'Humid days slow drying. Air conditioning or a dehumidifier keeps coats curing on schedule in closed rooms.' },
        { title: 'Open-window October', text: 'Often the easiest season for ventilation with windows open, and a common time to finish rooms before the holidays.' },
      ],
    },
  ],
  faqs: [
    { q: 'How should I prepare my Hopkinton house for interior painters?', a: 'Clear small items from shelves and walls, decide who moves large furniture, and make sure pets and children have somewhere else to be. Point out problem spots such as old leak stains or cracked plaster during the walk-through so repairs can be included.' },
    { q: 'Is my Hopkinton home old enough to need lead-safe work practices?', a: 'If it was built before 1978, assume lead paint may be present and ask the contractor how the work will be contained. The state’s lead-safe renovation guidance explains current requirements for paid work. Newer homes are generally outside that concern.' },
    { q: 'Can plaster walls in an older center-village house be painted without replastering?', a: 'Often yes, if the plaster is still bonded to the lath. Loose sections are cut out and repaired, cracks are filled, and spots are primed. Plaster that sounds hollow over large areas may need more extensive repair first.' },
    { q: 'What is the best way to deal with tall foyer and stair walls in a newer Hopkinton house?', a: 'Staging, ladders with leveling feet or a lift, depending on the height. These access tools are a real part of the work, so ask that they be listed in the estimate rather than being an afterthought.' },
    { q: 'How long before I can put furniture back after interior painting?', a: 'Walls are usually dry to the touch within hours, but paint keeps hardening for days. Keep heavy items off trim and avoid taping things to walls for the first week or so, especially in humid weather.' },
  ],
  links: [
    { label: 'Exterior painting in Hopkinton', href: '/hopkinton/exterior-painting', note: 'If you are doing the inside, the outside siding and trim may be next.' },
    { label: 'Cabinet refinishing in Hopkinton', href: '/hopkinton/cabinet-refinishing', note: 'Kitchens often get cabinet work along with the walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading for pre-1978 houses.' },
    { label: 'Interior painting in Framingham', href: '/framingham/interior-painting', note: 'The next town east along Route 135.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'hopkinton/exterior-painting',
  title: 'Exterior House Painting in Hopkinton, MA',
  description:
    'Exterior painting in Hopkinton, MA: siding and trim prep for humid summers, snowy winters, lake and reservoir dampness. Free estimate request online.',
  h1: 'Exterior House Painting in Hopkinton, MA',
  lede:
    'Siding, trim and doors prepared for about 51 inches of precipitation a year and a town full of water.',
  intro: [
    'A Hopkinton exterior takes weather from several directions. The town averages about 51 inches of precipitation and about 45 inches of snow a year, summers are hot and humid, and roughly 1.6 of the town’s 28.1 square miles are water. Echo Lake, North Pond, Whitehall Reservoir and Hopkinton Reservoir all sit within town lines, so many lots have damp air, shade and wet ground nearby.',
    'That climate decides how long paint lasts and what has to happen before it goes on. This page covers what moisture, freeze-thaw cycling and sun do to common siding types, when the painting season really runs, and what to ask a contractor who is bidding your house. To request an estimate, use the form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Hopkinton Weather Breaks Down a Paint Film',
      intro: 'The failures below show up again and again on New England exteriors, and Hopkinton’s climate invites every one of them.',
      items: [
        { title: 'Humid summers feed mildew', text: 'Shaded north walls, areas under trees and spots near water stay damp. Mildew grows on the film surface and has to be washed off before painting, not coated over.' },
        { title: 'Freeze-thaw opens joints', text: 'Water gets into open caulk lines and end grain, freezes and lifts paint. Peeling at window corners and trim ends is usually a water-entry problem.' },
        { title: 'Snow and ice at the lower courses', text: 'Snow piled against siding keeps the bottom boards wet. Clapboards near grade and porch skirts often fail first.' },
        { title: 'Southern exposure fades color', text: 'Dark colors on the sunny side chalk and fade faster. Door and trim finishes need extra care on exposed faces.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Common Around Hopkinton and What Each Needs',
      intro: 'A town with a mid-1800s village core and a lot of later and recent building has several siding types side by side.',
      columns: ['Siding', 'Typical setting', 'Prep priority', 'Notes'],
      rows: [
        ['Wood clapboard', 'Older center and mill-village houses', 'Scrape loose paint, sand, spot-prime bare wood, replace rot, re-caulk', 'Many layers of old paint; lead-safe practices apply on pre-1978 houses.'],
        ['Wood shingles', 'Capes and some farmhouse additions', 'Wash, allow to dry thoroughly, prime bare areas', 'Texture holds paint well but takes more material.'],
        ['Fiber-cement and hardboard', 'Later subdivision houses', 'Wash, spot-prime, caulk seams and butt joints', 'Edges and cut ends must stay sealed.'],
        ['Vinyl', 'Many remodeled houses', 'Usually left unpainted; trim and doors painted', 'Painting vinyl is limited by color choice and product type.'],
        ['Brick or stone accents', 'Foundations, chimneys, entries', 'Clean, check for failing mortar', 'Masonry paints need breathable products.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Exterior Painting Calendar for Hopkinton',
      intro: 'Paint needs dry surfaces and moderate temperatures, which narrows the working season.',
      items: [
        { title: 'May and early June washing window', text: 'Once the ground thaws and overnight lows stay mild, power washing and prep can begin. Allow siding to dry fully after wet weeks.' },
        { title: 'Early to mid summer', text: 'Prime time, with long days. Humid mornings mean surfaces may stay damp until late, so crews often start on sunny sides first.' },
        { title: 'September and early October finish window', text: 'Cooler, drier days often give excellent drying. Check product labels for minimum temperature and plan to finish before consistently cold nights.' },
        { title: 'Cold-season planning for exteriors', text: 'Not a painting season outdoors. Use it to get estimates, choose colors and book spring work.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Preparation That Decides Whether the Paint Lasts',
      intro: 'Most of an exterior job is preparation, which is why it varies so much between bids.',
      steps: [
        { title: 'Inspect for water entry', desc: 'Gutters, flashing, window sills and trim ends are checked before anything else, because paint cannot fix a leak.' },
        { title: 'Wash the surfaces', desc: 'Low-pressure washing removes mildew, chalk and dirt. Siding must dry completely before the next steps.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint comes off, bare wood is sanded and rotted boards or trim are replaced or repaired with suitable fillers.' },
        { title: 'Prime bare and repaired areas', desc: 'Spot priming gives topcoats something to grip. Stain-blocking primer is used where knots or tannins bleed.' },
        { title: 'Caulk and seal', desc: 'Joints that move are sealed with flexible exterior caulk; joints that must drain are left open.' },
        { title: 'Apply finish coats', desc: 'Two coats of exterior paint are typical on previously painted siding. Back-rolling and brushing push paint into texture.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Houses Near the Lakes, Ponds and Reservoirs',
      paragraphs: [
        'Parts of Hopkinton sit close to Echo Lake, North Pond or the Whitehall and Hopkinton Reservoirs. Properties near water often have heavy tree cover, damp shade and wet soil, all of which hold moisture against siding and slow drying after rain. The practical result is algae and mildew on lower and north-facing walls and moss on shaded roofs and decks.',
        'For these houses, plan on a thorough wash, trimming vegetation back from siding where possible, and choosing a mildew-resistant exterior product. Painting does not replace airflow: clearing shrubs a foot or two from the wall does more for paint life than an extra coat.',
        'Conservation areas and wetland buffers can limit some work near water. Painting itself is usually routine, but if washing runoff or staging could reach a resource area, ask the town’s conservation staff first.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign an Exterior Painting Contract',
      items: [
        'Does the estimate list each elevation, trim, doors, shutters, porch and garage separately?',
        'How will rotted wood be handled, and is carpentry priced per item or by allowance?',
        'Will pre-1978 paint be disturbed, and how will lead-safe practices be applied?',
        'How many coats, and what is the surface prep for each siding type?',
        'What is the plan for rain delays, and how are surfaces confirmed dry before painting?',
        'How will shrubs, gardens and driveway be protected?',
        'If your house is in the Hopkinton Center or Woodville historic districts, have you confirmed with the town what review applies to exterior changes?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Historic Districts: Hopkinton Center and Woodville',
      intro: 'The town has two historic districts, and the rules for each are the town’s to confirm.',
      items: [
        { title: 'Hopkinton Center', text: 'A 23-property district around the Town Common, East Main Street and the south side of Main Street, expanded in 2000 and 2001 to include Town Hall and Center School.' },
        { title: 'Woodville', text: 'Established in 2005 with 97 properties, retaining a village feel tied to 19th-century industry on Whitehall Brook and Lake Whitehall.' },
        { title: 'What to do', text: 'If your address is in or near either district, ask the Hopkinton Historic District Commission before choosing materials or colors, and get the answer in writing.' },
      ],
    },
  ],
  faqs: [
    { q: 'How often does a Hopkinton house need exterior repainting?', a: 'It depends on exposure, siding, color and prep quality. South and west faces and shaded damp faces tend to age first. Walk the house each spring and note peeling, chalking and open caulk; those signs matter more than a calendar.' },
    { q: 'What time of year is best for exterior painting in Hopkinton?', a: 'Late spring through early fall is the workable window, with the best conditions often falling in dry stretches of early summer and early fall. Humid days slow drying, so schedule flexibility helps.' },
    { q: 'Is mildew on my siding a reason to repaint?', a: 'Mildew is usually cleaned off first. If paint underneath is sound, washing may be enough for a season. If paint is peeling or chalky, it is time to prep and repaint, with a mildew-resistant finish.' },
    { q: 'Do I need approval to repaint a house in the Hopkinton Center district?', a: 'The town has historic district rules, and whether repainting needs review depends on the bylaw’s wording. Contact the Historic District Commission about your address before work starts.' },
    { q: 'Why is paint peeling at the bottom of my clapboards?', a: 'Splash-back, snow banks and soil contact keep lower courses wet. Fixing grade, gutters and plantings is part of the solution, along with sealing bottom edges and priming bare wood.' },
  ],
  links: [
    { label: 'Interior painting in Hopkinton', href: '/hopkinton/interior-painting', note: 'Pair outdoor work with indoor rooms.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product background for freeze-thaw and humidity.' },
    { label: 'Exterior painting in Marlborough', href: '/marlborough/exterior-painting', note: 'The neighboring town to the north.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to start.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'hopkinton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Hopkinton, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Hopkinton, MA: updating older oak and builder-grade boxes versus replacing them. Request a free estimate online.',
  h1: 'Kitchen Cabinet Refinishing in Hopkinton, MA',
  lede:
    'When the layout works but the doors look tired, refinishing can change a kitchen without a gut renovation.',
  intro: [
    'Hopkinton kitchens span a long timeline. A center-village house may still have a kitchen reworked from a much older layout, and mill-village homes tend to have compact rooms. Suburban houses from the later 1900s often have honey-oak or early-laminate boxes, and recent builds have painted or thermofoil doors that have started to peel or chip.',
    'Cabinet refinishing means cleaning, sanding or deglossing, priming and finishing the doors, drawer fronts and frames you already have. This page explains where it makes sense, where replacement is the better call, and how to judge a quote. Request an estimate with the online form.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for Tired Hopkinton Cabinets',
      intro: 'The right answer depends on the boxes, not the doors.',
      columns: ['Option', 'Best when', 'Limits', 'Disruption'],
      rows: [
        ['Refinish', 'Boxes are sound and the layout works', 'Does not change door style or layout', 'Lowest; kitchen mostly usable'],
        ['Reface', 'You want new door profiles on existing boxes', 'Boxes must be in good shape', 'Moderate'],
        ['Replace', 'Layout is wrong or boxes are damaged', 'Highest cost and longest timeline', 'Highest; kitchen out of service'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Problems That Come With Each Hopkinton House Age',
      intro: 'Different house ages leave different cabinet problems.',
      items: [
        { title: 'Older center-village kitchens', text: 'Cabinets may be a mix of built-ins and later additions, with many coats of paint. Careful stripping or sanding and a hard-wearing enamel are the usual path.' },
        { title: 'Later-century oak', text: 'Open-grain oak shows through paint unless filled. Grain filler gives a smooth modern finish.' },
        { title: 'Foil-wrapped and laminate doors', text: 'These need specific bonding primers; some peeling thermofoil is better replaced than painted.' },
        { title: 'Recent painted cabinets', text: 'Chipping at edges and around hardware is common; a recoat with proper prep can restore them.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Doors Off the Hinges to a Hardened Finish',
      intro: 'The process matters more than the paint can.',
      steps: [
        { title: 'Label, remove and bag hardware', desc: 'Doors and drawer fronts are numbered, hinges and pulls are bagged, and boxes are masked off.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen cabinets carry cooking grease that blocks adhesion. A strong degreaser is the real first step.' },
        { title: 'Sand, fill and repair', desc: 'Surfaces are scuffed, dents filled and open grain filled if a smooth finish is wanted.' },
        { title: 'Prime with a bonding primer', desc: 'The primer is chosen for the substrate: wood, laminate, thermofoil or previously finished surfaces.' },
        { title: 'Spray or brush the finish coats', desc: 'Sprayed doors, ideally off site or in a controlled space, give the smoothest result, with light sanding between coats.' },
        { title: 'Cure before heavy use', desc: 'Hardware goes back on gently and doors are handled lightly until the finish hardens.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Layouts: Small Older Kitchens and Larger Newer Ones',
      paragraphs: [
        'In smaller older kitchens, such as those in mill-village houses, replacing cabinets can mean reworking walls, plumbing and electrical that were fitted around the original room. Refinishing keeps that work out of the budget and lets you spend on counters, lighting or flooring instead.',
        'In larger newer kitchens with islands and tall uppers, the cabinets are usually solid but dated by color. Changing from honey oak to a painted finish is a major visual shift with minimal construction. Consider a different hardware size at the same time, since new pulls need new holes and the old holes must be filled.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Hardware, Hinges and the Small Parts That Decide the Look',
      paragraphs: [
        'New pulls and knobs change a kitchen as much as color does. If the new hardware has a different hole spacing than the old, the old holes must be filled and sanded flush before priming, or they will show through the finish. Decide on hardware before the doors are prepared, not after.',
        'Hinges deserve the same attention. Old exposed hinges can be cleaned and painted or replaced with soft-close hardware. Mismatched or sagging hinges make a freshly finished door look crooked no matter how good the paint is, so check alignment before finish coats go on.',
        'Interior shelves and drawer boxes are usually left alone, but the cabinet frames and the sides visible from the room are part of the job and should be listed in the estimate.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask a Cabinet Refinisher',
      items: [
        'Are doors sprayed, and where is the work done?',
        'What primer is used for my cabinet material?',
        'How are the boxes and frames finished, not just the doors?',
        'How long until doors are rehung and the finish is fully cured?',
        'Will old hardware holes be filled if I choose new pulls?',
        'What is the plan for the kitchen during the work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Factors for Kitchen Refinishing',
      items: [
        { title: 'Sticky-weather curing in Hopkinton', text: 'High humidity slows curing. Air conditioning helps coats dry on schedule.' },
        { title: 'Furnace-dry kitchen air', text: 'Dry air speeds cure but ventilation may be limited; plan low-odor products.' },
        { title: 'Finishing ahead of Thanksgiving cooking', text: 'Schedule early; the finish needs time to harden before heavy kitchen use.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can my honey-oak cabinets be painted so the grain does not show?', a: 'Yes, with grain filler applied before priming. Without filler, oak grain telegraphs through paint. Decide up front whether you want a smooth or a visibly grained result.' },
    { q: 'How long does refinished cabinet paint last?', a: 'It depends on prep, product and use. Properly cleaned, primed and finished cabinets can hold up for years, but high-touch areas near the stove and sink wear first.' },
    { q: 'Can peeling thermofoil in a Hopkinton kitchen be saved?', a: 'Sometimes. Sound laminate takes a bonding primer well. Thermofoil that is lifting or heat-damaged is difficult to paint and may be better replaced.' },
    { q: 'Should I choose refinishing or new cabinets for my Hopkinton kitchen?', a: 'If the layout works and the boxes are solid, refinishing is the lower-disruption choice. If you want a new layout or the boxes are damaged, replacement makes more sense.' },
    { q: 'Do I need to empty the cabinets for refinishing?', a: 'Doors and drawers are removed, so contents usually need to be cleared from drawers and shelves near the work. Plan a temporary place for dishes and cookware.' },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'Further reading on the decision.' },
    { label: 'Interior painting in Hopkinton', href: '/hopkinton/interior-painting', note: 'Match kitchen walls to the new cabinet color.' },
    { label: 'Cabinet refinishing in Natick', href: '/natick/cabinet-refinishing', note: 'A nearby town with similar kitchen questions.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'hopkinton/commercial-painting',
  title: 'Commercial Painting in Hopkinton, MA Businesses',
  description:
    'Commercial painting in Hopkinton, MA: storefronts on Main Street, offices near I-495, after-hours scheduling in occupied space. Request an estimate online.',
  h1: 'Commercial Painting in Hopkinton, Massachusetts',
  lede:
    'Storefronts, offices and shared buildings painted around the people who still have to use them.',
  intro: [
    'Business space in Hopkinton falls into a few groups. Main Street (Route 135) and the Cedar and Grove Street corner (Route 85) carry the village storefronts, many in buildings with a long past: Hopkinton Supply Company at 26 to 28 Main Street is on the National Register. Closer to Interstate 495 and the Massachusetts Turnpike, the town sits on a regional crossroads, and the larger office and corporate buildings there are a very different painting job.',
    'Whatever the building, the real challenge is working while it stays in use. This page covers how to scope a commercial painting job, how occupied-space scheduling works, what to ask about coatings in high-traffic areas, and what changes when the building is old. Request an estimate through the online form.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'What a Commercial Scope of Work Should Spell Out',
      intro: 'A clear scope prevents arguments later. Look for each of these in writing.',
      items: [
        'Square footage or room counts, with ceilings, walls, doors, frames and railings listed separately.',
        'Surfaces being painted: drywall, plaster, metal, masonry, wood, or previously coated surfaces.',
        'Coating system for each surface, including primers for metal and masonry.',
        'Work hours, and which areas are closed at what times.',
        'Odor control and ventilation plan for occupied areas.',
        'Protection for furniture, equipment, flooring and merchandise.',
        'Cleanup and touch-up schedule, and who signs off.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Hopkinton',
      intro: 'Each needs a different approach.',
      items: [
        { title: 'Main Street storefronts', text: 'Older masonry and wood-frame buildings with exterior trim, signage areas and interiors that were remodeled many times. Exterior work depends on weather and on whether the building is in a historic district.' },
        { title: 'Compact offices and practices', text: 'Short corridors, many doors and sensitive visitors. Low-odor products and quick room turnaround matter most.' },
        { title: 'Larger office buildings', text: 'High ceilings, long corridors and many identical suites. Efficiency comes from sequencing floors or wings.' },
        { title: 'Cafes and kitchens with customers', text: 'Washable, durable finishes, and strict cleanliness around food areas.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping a Hopkinton Business Open While It Gets Painted',
      intro: 'A general sequence that tenants and owners can ask to see.',
      steps: [
        { title: 'Walk the site with the person who runs it', desc: 'Peak hours, deliveries, quiet times and sensitive areas get identified first.' },
        { title: 'Divide the building into zones', desc: 'Work moves zone by zone so only part of the space is affected at a time.' },
        { title: 'Choose after-hours or off-peak windows', desc: 'Evenings, early mornings or weekends keep the business open during working hours.' },
        { title: 'Contain dust and odor', desc: 'Barriers, floor protection and ventilation keep neighboring areas usable.' },
        { title: 'Re-open each zone clean', desc: 'Each zone is cleaned and handed back before the next begins.' },
        { title: 'Final punch list', desc: 'The owner walks the job and any touch-ups are completed.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Coatings to Hopkinton Commercial Surfaces',
      columns: ['Surface', 'Common choice', 'Reason', 'Consideration'],
      rows: [
        ['Office walls', 'Low-odor acrylic, eggshell', 'Quick to occupy and washable', 'Check ventilation'],
        ['Corridors and lobbies', 'Scrubbable satin', 'Handles scuffs from carts and bags', 'Mask floors well'],
        ['Metal doors and frames', 'Bonding primer plus enamel', 'Resists chipping', 'Prep rust first'],
        ['Exterior trim and storefronts', 'Exterior acrylic with primer', 'Withstands humidity and freeze-thaw', 'Season dependent'],
        ['Kitchens and restrooms', 'Moisture-resistant satin or semi-gloss', 'Resists steam and cleaning', 'Check health requirements'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Older Commercial Buildings in the Village Center',
      paragraphs: [
        'Hopkinton’s center sits within a historic district of 23 properties around the Town Common, and Woodville has its own district of 97 properties. A business in either should confirm with the town what review applies to exterior color or materials before ordering paint.',
        'Older commercial buildings also tend to have layers of paint on trim and ceilings. If a building predates 1978, ask how lead-safe practices apply to the work, and confirm current state requirements. Tenants should be told when and where dust-generating prep will happen.',
        'Exterior work on a storefront is weather-dependent in a town with about 51 inches of precipitation a year, so build slack into any opening or event date.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Shared Buildings: Tenants, Landlords and Common Areas',
      paragraphs: [
        'In a multi-tenant building, the painting scope often splits between the landlord and each tenant. Lobbies, corridors, stairwells and exterior trim usually belong to the owner, while suite interiors belong to the tenant. Agree in writing who approves colors and who pays for each area, so work in one suite does not leave a mismatched hallway.',
        'Coordinate with every tenant before staging begins. A tenant who learns about a lift in the parking lot that morning will not be sympathetic. A notice to the whole building with dates, areas and contact details avoids most complaints.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around the Marathon and the Business Year',
      intro: 'Hopkinton has hosted the Boston Marathon start since 1924, which brings crowds and road closures to the center.',
      items: [
        { title: 'Marathon season', text: 'Spring around the race brings closures and heavy foot traffic near Main Street. Avoid scheduling scaffolding or deliveries on race weekend.' },
        { title: 'Warm months on Main Street', text: 'Good for exterior work; humid days can slow drying.' },
        { title: 'Autumn exteriors and year-end interiors', text: 'Often the best weather for exteriors, and a good time to finish interiors before year-end.' },
        { title: 'Winter holidays', text: 'Retail and restaurant owners may prefer to finish interiors before the holiday rush.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can a Hopkinton office be painted without closing for days?', a: 'Often yes, by working in zones and during evenings or weekends. The plan should be agreed in writing before work begins, with clear handover of each area.' },
    { q: 'What should a retail owner on Main Street plan for during exterior painting?', a: 'Scaffolding or lifts near the entrance, possible short entry closures and weather delays. Ask for the plan for customer access and signage.' },
    { q: 'How can a Hopkinton owner tell two commercial painting bids apart?', a: 'Make sure each lists the same surfaces, coats, hours and protection. A bid that is much lower often omits prep, a coat or after-hours labor.' },
    { q: 'Are low-odor paints enough for a medical or dental office?', a: 'They help, but ventilation, timing and containment matter too. Discuss the sensitivities of your patients or staff with the contractor in advance.' },
    { q: 'Does a business in a historic district need approval to repaint?', a: 'It depends on the town’s rules and on what is being changed. Ask the Hopkinton Historic District Commission before work starts and keep the answer in writing.' },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning guidance for owners.' },
    { label: 'Exterior painting in Hopkinton', href: '/hopkinton/exterior-painting', note: 'Weather and prep for exteriors.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'Nearby business districts near the same highways.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const hopkintonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const hopkintonHub: LocalPage = {
  key: 'hopkinton',
  title: 'Painters in Hopkinton, MA: Interior to Commercial',
  description:
    'Painting in Hopkinton, MA: what the town’s housing mix, lakes and Marathon-start center mean for interior, exterior, cabinet and commercial work.',
  h1: 'Painting Services in Hopkinton, MA',
  lede:
    'A town founded in 1715, filled with shoe factories by 1850 and still surrounded by water: this is what that means for paint.',
  intro: [
    'Hopkinton sits in the southwest corner of Middlesex County, 26 miles west of Boston. It has hosted the Boston Marathon start since 1924, but for a painting job the more useful facts are older ones: farming until about 1840, eleven boot and shoe factories by 1850, and a mill-village past in Woodville. Houses from those eras still stand next to a large amount of later and recent construction.',
    'Mass Painters Pro is a painting contractor serving Massachusetts. This page is an overview of how painting plays out in Hopkinton and links to each service in more detail. Estimates start with the online form.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Services, Applied to Hopkinton',
      items: [
        { title: 'Plaster rooms and painted trim', text: 'Plaster in older center houses, narrow rooms in mill-village homes and tall drywall walls in newer ones. Read the interior page.' },
        { title: 'Siding and weather exposure', text: 'About 51 inches of precipitation a year, humid summers and nearby lakes shape prep and timing. Read the exterior page.' },
        { title: 'Kitchen cabinet updates', text: 'A cheaper-disruption alternative to replacement when layouts work and boxes are sound. Read the cabinet page.' },
        { title: 'Main Street shops and corridor offices', text: 'Main Street storefronts and offices near the I-495 and Turnpike corridor, painted around occupied hours. Read the commercial page.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Where Hopkinton Houses Come From',
      paragraphs: [
        'The town was incorporated in 1715 and stayed agricultural until the 1840s, when boot and shoe making took over. By 1850 it had eleven factories; fires in 1882 and the industry’s move away ended that era, but former factory-worker housing remains in the center. Woodville, on Route 135 at the north end of Whitehall Reservoir, grew as a cotton cloth and shoe mill village.',
        'Published median build-year figures for the town disagree, so do not assume your house is typical. A farmhouse, a mill-village house and a recent subdivision home each need a different painting approach.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Weather in Town',
      intro: 'Roughly 45 inches of snow and 51 inches of precipitation fall in a typical year, with hot, humid summers.',
      items: [
        { title: 'Thaw-season estimates', text: 'Start estimates and book exterior work; interior stain repairs after thaw leaks.' },
        { title: 'Dry-stretch exterior booking', text: 'Exterior season, with attention to humidity and drying times.' },
        { title: 'Crisp-air drying days', text: 'Good drying weather outdoors and open windows indoors.' },
        { title: 'Indoor-project months', text: 'Interior projects, cabinets and planning for the next exterior season.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Water Everywhere: Why Lakes and Reservoirs Matter to Paint',
      paragraphs: [
        'About 1.6 of the town’s 28.1 square miles are water. Echo Lake in the southeast is a headwater of the Charles River, North Pond in the southwest feeds the Mill River, and Whitehall Reservoir and Hopkinton Reservoir sit in the west and north, with Hopkinton State Park in the north. Houses near any of them tend to have shade, damp air and wet ground, and that shows up first as mildew on siding.',
        'Indoors, the same humidity lengthens drying times in summer. Whether the project is a bedroom or a storefront, ask how moisture and drying time are handled.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Things Worth Checking Before Any Hopkinton Paint Project',
      items: [
        'Was the house built before 1978, and how will lead-safe practices be handled?',
        'Is the property in the Hopkinton Center or Woodville historic district?',
        'Is the lot near Echo Lake, North Pond or a reservoir, with damp shade on the siding?',
        'Is it a project where marathon-weekend closures could affect access?',
        'Does the written estimate list surfaces, coats and prep clearly?',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting Started With an Estimate',
      steps: [
        { title: 'Describe the project', desc: 'Tell us which rooms, surfaces or buildings are involved, and the age of the property.' },
        { title: 'Submit the online form', desc: 'The contact form is how estimates are requested.' },
        { title: 'Compare the scope', desc: 'Read the written scope carefully and compare it line by line with other bids.' },
        { title: 'Plan the timing', desc: 'Agree on season, access and any historic district or lead-safe requirements.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Hopkinton Property Needs Which Service First',
      columns: ['Property', 'Likely first service', 'Why'],
      rows: [
        ['Center-village farmhouse', 'Exterior painting', 'Old clapboard and trim need prep before moisture gets in.'],
        ['Mill-village house', 'Interior painting', 'Layered surfaces and compact rooms.'],
        ['Subdivision colonial', 'Cabinet refinishing', 'Dated finishes on solid boxes.'],
        ['Main Street storefront', 'Commercial painting', 'Occupied-space scheduling and exterior trim.'],
      ],
    },
  ],
  faqs: [
    { q: 'Which painting service do Hopkinton homeowners ask about first?', a: 'It varies by house. Older homes often need exterior work first to stop moisture, while newer homes more often start inside or with the kitchen.' },
    { q: 'Does the Marathon affect painting schedules in Hopkinton?', a: 'Road closures and crowds around the start can affect access near the center on race weekend. Plan scaffolding and deliveries for other dates.' },
    { q: 'How do I request an estimate for a Hopkinton project?', a: 'Use the online form on the site. Include the property type, age and the work you want.' },
    { q: 'Are Woodville and Hopkinton Center different for painting?', a: 'Both are historic districts, so ask the town about review before changing exterior colors or materials. Their buildings also differ in age and style.' },
    { q: 'Can one project combine interior, exterior and cabinets?', a: 'Yes. Combining them in one plan can simplify scheduling, though each part should be described separately in the estimate.' },
  ],
  links: [
    { label: 'Interior painting in Hopkinton', href: '/hopkinton/interior-painting', note: 'Rooms, plaster and lead-safe prep.' },
    { label: 'Exterior painting in Hopkinton', href: '/hopkinton/exterior-painting', note: 'Siding and weather.' },
    { label: 'Cabinet refinishing in Hopkinton', href: '/hopkinton/cabinet-refinishing', note: 'Kitchen updates.' },
    { label: 'Commercial painting in Hopkinton', href: '/hopkinton/commercial-painting', note: 'Business spaces.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form.' },
  ],
};
