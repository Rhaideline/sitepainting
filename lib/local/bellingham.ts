import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BELLINGHAM, MA.
 *
 * Sources actually opened for this town:
 *  - Wikipedia, Bellingham, Massachusetts (settled 1713, incorporated 1719,
 *    19.0 sq mi, villages Caryville and Chestnut Hill, I-495 Exit 46 at
 *    Hartford Avenue / Route 126, Route 140, man-made industrial ponds,
 *    Forge Park/495 station, Rhode Island border)
 *  - EPA Renovation, Repair and Painting Program page (opened, updated Nov 2026)
 * Not verified (left out): housing-age percentages, local historic districts,
 * town-specific painting rules. The town site and mass.gov did not load.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The RRP Rule requires that anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 be certified and trained in lead-safe work practices.',
    'Certification applies to all firms, even sole proprietorships, and training must come from an EPA-accredited or state-authorized provider.',
    'The rule generally does not cover an owner working on their own home, but it does apply if you rent out all or part of the property, run a childcare center in it, or flip houses for profit.',
    'A landlord or property manager has to comply when work disturbs paint in a pre-1978 rental, and EPA recommends that homeowners hire a lead-safe certified contractor.',
    'EPA lists Massachusetts among the states it has authorized to run their own RRP program, so confirm current state requirements as well.',
  ],
};

export const bellinghamProfile: CityProfile = {
  slug: 'bellingham',
  county: 'Norfolk County',
  zips: ['02019'],
  areas: ['Caryville', 'Chestnut Hill', 'the northern I-495 corridor', 'the Hartford Avenue and Route 126 spine', 'the Route 140 and Mendon Street area', 'southern residential neighborhoods toward Woonsocket, Rhode Island'],
  housing:
    'Bellingham was settled in 1713 and incorporated in 1719, so a handful of very old farmhouses and mill-village houses sit among a much larger body of suburban housing built as the town grew along I-495. The town’s own profile in the local data points to ranches, colonials, capes and contemporaries mostly from the 1970s through the 1990s, with newer subdivisions and condominium-style housing added since.',
  ground:
    'Bellingham covers 19 square miles at roughly 290 feet of elevation, with a lot of low, wet ground. During the Industrial Revolution several man-made ponds were built to power industry on land that had been swamp, so moisture is a regular fact of life for basements, shaded north walls and trim close to the ground. Winters bring repeated freeze-thaw, and the Rhode Island border keeps the climate in the damp, variable southern New England pattern.',
  landmarks: [
    'Caryville, a former mill village in the northeast corner of town that extends into Franklin',
    'Chestnut Hill village',
    'The Town Common on Mendon Street (Route 140)',
    'Union Cemetery on Mechanic Street and Oak Hill Cemetery on Hartford Avenue',
    'Forge Park/495 commuter rail station on the Franklin line, about two miles away',
  ],
  roads: ['I-495 (Exit 46 at Hartford Avenue)', 'Route 126 (Hartford Avenue and South Main Street)', 'Route 140 (Mechanic Street and Mendon Street)'],
  permits: [RRP],
};

/* ───────────────────────── INTERIOR ───────────────────────── */

const interior: LocalPage = {
  key: 'bellingham/interior-painting',
  title: 'Interior Painting in Bellingham, MA | Mass Painters Pro',
  description:
    'Interior painting for Bellingham, MA homes: ranches, capes and colonials, trim and ceiling prep, and lead-safe rules for pre-1978 houses. Free estimate.',
  h1: 'Interior Painting for Bellingham Homes',
  lede:
    'Walls, ceilings and trim in the ranches, capes and colonials that fill a town that grew up along I-495, with careful prep where the house is older.',
  intro: [
    'Most interior painting questions in Bellingham start with the age of the house. The town was settled in 1713 and incorporated in 1719, but the bulk of what homeowners live in today is suburban housing from the decades when I-495 pulled families out of Boston: ranches, split-entry homes, capes and colonials, many of them from the 1970s through the 1990s. A smaller group of older farmhouses and former mill-village homes in places like Caryville shows its age in plaster, wide trim and many layers of old paint.',
    'That mix matters because the right prep for a 1985 colonial is not the right prep for a pre-1978 cape. This page explains what interior painting involves in Bellingham, what to ask about older paint, and how to scope rooms so a free estimate compares like with like.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Bellingham House by Its Walls',
      paragraphs: [
        'Walk through a typical Bellingham ranch and you can usually date it by the surfaces. Builder-grade flat paint on drywall with knockdown or light texture on the ceiling points to a house that has been repainted once or twice and has plenty of life left. Plaster walls, a cracked ceiling and trim that has been painted so often the profile looks soft point to an older home where surface repair is most of the job.',
        'In the capes and colonials built during the town’s growth years, the repeating problems are small and predictable: nail pops where lumber dried, hairline cracks above doors, ceiling stains under a bathroom, and trim with caulk lines that have split open. A painter who patches these properly before the first coat will give you a smoother result than one who simply rolls over them.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Federal Lead-Safe Rules for Pre-1978 Bellingham Homes',
      intro:
        'If your house or rental predates 1978, the painter you hire has to meet a federal standard before sanding or scraping. This is the official EPA language, so you can check it yourself.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Order of Work',
      intro: 'A sequence that keeps dust, drips and dry times from fighting each other.',
      steps: [
        {
          title: 'Furniture, floors and fixtures protected first',
          desc: 'Rooms are cleared or grouped to the middle, floors covered with drop cloths and heavy paper, and outlets and fixtures masked so the finish coats are the only wet thing in the room.',
        },
        {
          title: 'Surface repair before any color',
          desc: 'Nail pops, dings, cracks and failed caulk get fixed, sanded and spot-primed. This is the stage that decides how the finished walls look in raking light from a window.',
        },
        {
          title: 'Ceilings before walls',
          desc: 'Ceilings go first so any roller spatter lands on a surface that is about to be painted anyway.',
        },
        {
          title: 'Trim, doors and casings',
          desc: 'Enamel trim is sanded for adhesion, cleaned and painted with a durable finish. Doors are best painted flat or hung level so runs do not form.',
        },
        {
          title: 'Walls, two coats',
          desc: 'Walls get a full second coat unless the old color is very close. Cutting in around trim happens each time, not just once.',
        },
        {
          title: 'Walk-through and touch-ups',
          desc: 'You look at the room with the lights on and off, and small misses are corrected before the protection comes down.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Spots That Cause Trouble in Southern New England Interiors',
      intro:
        'Bellingham sits in damp, low country with a long heating season. These are the areas where interior paint fails earliest.',
      items: [
        {
          title: 'Basement and finished-lower-level walls',
          text: 'Walls near the foundation can hold moisture. Paint over a damp wall blisters, so the source has to be identified before a coat goes on.',
        },
        {
          title: 'Bathroom ceilings in older capes',
          text: 'Small bathrooms with weak fans grow mildew spots. These are cleaned and sealed with a stain-blocking primer before repainting.',
        },
        {
          title: 'Window sills on the north side',
          text: 'Condensation runs onto the sill in winter, lifting paint. Sanding to sound material and using a moisture-tolerant enamel helps.',
        },
        {
          title: 'Stair rails and handrails',
          text: 'High-touch surfaces wear fastest. A harder enamel on rails and balusters keeps hand oils from softening the finish.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Anyone Opens a Can',
      intro: 'Decisions that are cheap to make now and expensive in the middle of the job.',
      items: [
        'Was the house built before 1978, and has any paint been tested or assumed to contain lead?',
        'Which rooms are included, and does the scope say ceilings, closets and trim by name?',
        'Who is doing the patching, and how many coats of paint are in the quote?',
        'Is the finish sheen specified for walls, trim and ceilings separately?',
        'Do you want colors sampled on the wall first, in morning and evening light?',
        'Where will furniture go and how many rooms can be out of use at once?',
        'What happens to pets and children during the dry time and while rooms are being sanded?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Sheen for Real Family Rooms',
      intro: 'The same color looks different in each sheen, and each sheen hides or shows different flaws.',
      columns: ['Surface', 'Sheen that usually fits', 'Why', 'Watch out for'],
      rows: [
        ['Living room and bedroom walls', 'Matte or eggshell', 'Hides small wall flaws and gives a soft, even look.', 'Marks from hands near doorways.'],
        ['Kitchen and bath walls', 'Satin', 'Wipes clean after cooking splashes and steam.', 'Shows roller texture and patch edges.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Hard enough to take bumps and cleaning.', 'Highlights sanding scratches.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides slight waviness.', 'Stains if a leak was never fixed.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'My Bellingham house was built in the 1960s. Do I need to worry about lead paint before repainting inside?',
      a: 'Possibly. Homes built before 1978 may have lead paint under newer layers. Federal rules require anyone paid to disturb painted surfaces in a pre-1978 home to be certified in lead-safe work practices. Ask any painter about that certification and how they contain dust before they touch a wall.',
    },
    {
      q: 'How do I get my ranch painted with minimal disruption when everyone is home?',
      a: 'Work can usually be staged one or two rooms at a time so the rest of the house stays usable. Bedrooms are typically done while the family sleeps elsewhere in the house, and the kitchen is planned around meals. Ask for the room order in writing.',
    },
    {
      q: 'Is it better to paint ceilings the same color as the walls in a low-ceiling cape?',
      a: 'It is a matter of taste. A slightly lighter version of the wall color on the ceiling can make a low room feel taller, while the same color softens the edges and can make the room feel cozy. Test both in a corner before deciding.',
    },
    {
      q: 'What should I check before repainting a damp basement wall in a Bellingham home?',
      a: 'Look for the source first: gutter and downspout discharge near the foundation, grading, window wells and condensation. Paint is not a waterproofing system, so a wall that is still wet will blister again whatever you put on it.',
    },
    {
      q: 'Can old plaster walls in a village-center home be repainted without replacing them?',
      a: 'Often yes. Cracks are cut open, filled and taped, loose sections reattached or patched, then the wall is primed. Heavy cracking, bulging or crumbling plaster may need repair by a plasterer first, so an on-site look matters.',
    },
  ],
  links: [
    { label: 'Exterior painting in Bellingham', href: '/bellingham/exterior-painting', note: 'Matching outside color to the rooms you just finished.' },
    { label: 'Cabinet refinishing in Bellingham', href: '/bellingham/cabinet-refinishing', note: 'A natural add-on to a kitchen repaint.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on what pre-1978 paint means for your project.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send room details through the online form.' },
  ],
};

/* ───────────────────────── EXTERIOR ───────────────────────── */

const exterior: LocalPage = {
  key: 'bellingham/exterior-painting',
  title: 'Exterior House Painting in Bellingham, MA',
  description:
    'Exterior painting in Bellingham, MA: low wet ground, freeze-thaw cycles, vinyl and wood siding, and the season window. Request a free estimate online.',
  h1: 'Exterior Painting Built for Bellingham Weather',
  lede:
    'Siding, trim, doors and decks on homes that sit on damp ground near old mill ponds and see the full range of New England freeze and thaw.',
  intro: [
    'Bellingham spreads across 19 square miles of low country in the southwest corner of Norfolk County. Much of it was swamp before mill owners dammed streams in the Industrial Revolution, and the ponds they created are still part of the landscape. For a house, that means moisture comes from several directions: wet ground, shaded north walls, morning dew, and winter ice. Exterior paint here is less about color than about managing water.',
    'The town also sits right on the Rhode Island line, so the weather is typical southern New England: hot, humid summers and winters that cycle across freezing many times. This page explains how that affects exterior paint, which siding types need which approach, and when work can happen.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Southwest Norfolk County',
      intro: 'Exterior coatings are fussy about temperature and moisture, so timing is part of the quality of the job.',
      items: [
        { title: 'Late April once the yard drains', text: 'Ground and siding have dried from winter, and daytime temperatures usually hold above the minimum most coatings need. Early work starts with washing and inspection.' },
        { title: 'June and early July', text: 'The most dependable stretch for full repaints. Mornings can still carry dew, so painters often start on the sunny side and move around the house.' },
        { title: 'Late July and August', text: 'Heat and humidity can make coatings dry too fast or stay tacky in humid air. Shaded sides are painted in the afternoon and sunny ones in the morning.' },
        { title: 'September into mid-October', text: 'Crisp, dry air is excellent for finish coats. Watch overnight lows, since cold nights slow curing and dew can sit on surfaces.' },
        { title: 'Deep winter near the mill ponds', text: 'Not a painting season. Winter is for planning, color samples and scheduling the next spring.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Wet Ground Shows Up on Your Siding',
      paragraphs: [
        'Low, wet land puts moisture in the air near the ground, and the first thing that shows it is the bottom course of siding. Boards and trim within a foot of the soil stay damp longer, grow mildew and lose paint first. In many Bellingham yards the north side of the house, which gets the least sun, is the worst.',
        'Because of this, a repaint should start with an honest look at the bottom edge of the siding, the corner boards, the window sills and the door thresholds. Soft wood that is only painted over will keep rotting under the coating. Sound repairs, fresh primer on bare wood and caulk in the right places are what let the new paint last.',
        'Gutters matter too. In a damp area, a gutter that overflows onto a wall or a downspout that empties at the foundation creates a stripe of failing paint right below it. Fixing that is cheaper than repainting it every few years.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Common to Bellingham Houses',
      intro: 'Which approach fits depends on what is on the wall, and many houses here have more than one material.',
      columns: ['Siding', 'Typical prep', 'Coating notes', 'Common local issue'],
      rows: [
        ['Painted wood clapboard', 'Wash, scrape loose paint, sand edges, spot-prime bare wood', 'Acrylic latex over a bonding primer, brushed or back-rolled', 'Peeling on shaded, damp lower courses'],
        ['Cedar shingles', 'Pressure wash gently, let dry fully', 'Penetrating stain or heavy-bodied coating', 'Mildew on the north side'],
        ['Vinyl siding', 'Wash with a mild cleaner, no heavy sanding', 'Special vinyl-safe paint in colors no darker than the original', 'Fading and chalky surface'],
        ['Aluminum siding', 'Remove chalk by washing, prime bare patches', 'Acrylic coating designed for metal', 'Chalking and dents'],
        ['Brick or masonry trim', 'Brush off efflorescence, repair joints', 'Breathable masonry coating or leave natural', 'Salt staining near driveways'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens at the House, Day to Day',
      steps: [
        { title: 'Walk the exterior and mark problems', desc: 'Every rotten board, cracked window glazing and loose clapboard gets marked before anyone sets a ladder, so the repair list is agreed first.' },
        { title: 'Wash, then let it dry', desc: 'Pressure washing removes mildew and chalk, but wood and masonry need a dry day or more before coating.' },
        { title: 'Scrape, sand and feather', desc: 'Loose paint comes off and edges are sanded so they do not telegraph through the new coat.' },
        { title: 'Repair and prime', desc: 'Wood patches, filler and exterior-grade caulk go in, and every bare spot is spot-primed.' },
        { title: 'Two finish coats', desc: 'A full second coat on siding and trim builds film thickness, which is what holds up to snow and sun.' },
        { title: 'Final walk-around', desc: 'Lines, hardware and landscaping are checked, and touch-ups are done before equipment leaves.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots Along Roads Like Hartford Avenue and Mendon Street',
      intro: 'Homes close to busy routes and open fields see a different set of exterior problems.',
      items: [
        { title: 'Road grime and winter spray', text: 'Houses near main roads collect dirt and salt spray low on the siding. Washing and a good primer are more important than usual.' },
        { title: 'Heat on south and west walls', text: 'Open lots and big front yards expose walls to strong sun, which chalks and fades color first.' },
        { title: 'Garage and front doors in Bellingham', text: 'These take the hardest wear. Metal and fiberglass doors need the right coating, and wood doors need a sealed bottom edge.' },
        { title: 'Decks and porches', text: 'Horizontal surfaces hold water and wear faster than siding. Many need stain rather than paint for easier future maintenance.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Estimate',
      items: [
        'Does it list the siding type and how many coats go on each surface?',
        'Are rot repairs and caulking itemized or just assumed?',
        'Is the washing and drying step described?',
        'What happens if rain or low temperatures push the schedule back?',
        'Is the house built before 1978, and how is lead-safe work handled?',
        'How will landscaping, windows and cars be protected?',
        'Who chooses the exact paint, and is the finish specified for exterior use?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How long does exterior paint typically last on a Bellingham house with a damp north side?',
      a: 'It varies with prep and exposure. Sunny, dry walls hold paint noticeably longer than shaded, damp ones, so it is common for the north side to need touch-ups first. Good prep and caulking extend the time between repaints.',
    },
    {
      q: 'Can vinyl siding on my Bellingham split-level actually be painted?',
      a: 'Yes, with a vinyl-safe paint, and generally in a color no darker than the existing siding because dark colors absorb heat and can warp panels. Ask about that specifically if you plan a big color change.',
    },
    {
      q: 'What is the best month to repaint outside in southwest Norfolk County?',
      a: 'Late spring and early fall are the most dependable, when days are mild and dry. Midsummer humidity and early-morning dew can complicate things. Your painter should explain how they handle both.',
    },
    {
      q: 'Why is paint peeling at the bottom of my siding but nowhere else?',
      a: 'Usually moisture from the ground, splash from rain or a leaking gutter. The source has to be addressed along with the paint, or the new coat will fail in the same place.',
    },
    {
      q: 'Do I need to remove the old paint completely before repainting my older home?',
      a: 'Only loose and failing paint needs to come off. Sound paint is sanded and primed. In a pre-1978 home, scraping and sanding are covered by federal lead-safe rules, so ask how the crew contains debris.',
    },
  ],
  links: [
    { label: 'Interior painting in Bellingham', href: '/bellingham/interior-painting', note: 'Coordinate inside and outside color schemes.' },
    { label: 'Commercial painting in Bellingham', href: '/bellingham/commercial-painting', note: 'For storefronts and buildings near I-495.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Paint types explained for freeze-thaw climates.' },
    { label: 'Exterior painting in Quincy', href: '/quincy/exterior-painting', note: 'A coastal comparison where salt air is the main factor.' },
  ],
};

/* ───────────────────────── CABINETS ───────────────────────── */

const cabinets: LocalPage = {
  key: 'bellingham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Bellingham, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Bellingham, MA: oak and laminate cabinets from 70s to 90s homes, finish options, refinish vs replace. Free estimate request.',
  h1: 'Cabinet Refinishing for Bellingham Kitchens',
  lede:
    'Refresh the cabinet boxes and doors you already have, from honey-oak ranches to builder-grade colonials, without tearing out the kitchen.',
  intro: [
    'A large share of Bellingham kitchens come from the decades when the town expanded along I-495. The pattern is easy to recognize: raised-panel oak doors with a golden finish, builder-grade laminate or thermofoil boxes, and a layout that has been the same for thirty or forty years. The cabinet boxes in many of these kitchens are perfectly sound. What looks dated is the finish.',
    'Refinishing keeps the structure and replaces the surface. That can change the whole feel of the room at a fraction of what new cabinets cost in general terms, but it is not right for every kitchen. This page explains what refinishing involves, which cabinets take it well, and how to decide between refinishing and replacing.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for a Tired Bellingham Kitchen',
      intro: 'The right choice depends on the condition of the boxes and what you want to change.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish (paint or stain)', 'Color and surface of doors, frames and drawer fronts', 'Boxes are solid and the layout works', 'Does not change door style or layout'],
        ['Reface', 'New door fronts and veneer on frames', 'You want a new door profile', 'Costs more and still keeps the old layout'],
        ['Replace', 'Everything, including layout', 'Boxes are damaged, water-swollen or the layout fails', 'Longest disruption and highest spend'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Honey Oak, Thermofoil and Other Cabinets We See in Suburban Norfolk County',
      paragraphs: [
        'Solid and veneer oak is the most common refinishing candidate in homes from the 1970s to the 1990s. Oak has a deep, open grain that shows through paint unless it is filled, so the question is whether you want a smooth painted look or are happy to see grain. Grain filler gives a smoother finish but adds a step.',
        'Laminate and thermofoil cabinets are different. They are plastic-based surfaces that need special bonding primers, and thermofoil that is already peeling near the stove should usually be replaced rather than painted. A painter should tell you honestly which you have before quoting.',
        'Maple and birch cabinets from newer homes take paint easily and often need less prep. Painted wood doors and frames from older farmhouse kitchens may have decades of oil and grease built up that must be cleaned off completely before anything sticks.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Cleaning to Cure: How a Kitchen Is Refinished',
      steps: [
        { title: 'Label and remove doors and hardware', desc: 'Every door and drawer is numbered so it returns to its original opening, and hinges and pulls are removed and bagged.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen cabinets collect cooking residue. A strong degreaser removes it, since paint will not bond to a greasy surface.' },
        { title: 'Sand and fill', desc: 'Surfaces are scuffed for adhesion, and dents, old hardware holes and, if requested, wood grain are filled.' },
        { title: 'Prime with a bonding primer', desc: 'The primer is chosen for the cabinet material, whether wood, laminate or thermofoil.' },
        { title: 'Spray or brush finish coats', desc: 'Sprayed coats usually give the smoothest result, with light sanding between coats.' },
        { title: 'Cure, reinstall and adjust', desc: 'Doors are rehung after the coating has hardened enough to handle, and hinges are adjusted so reveals are even.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Kitchens Wear Out First',
      intro: 'These spots tell you whether a cabinet can be refinished or has a deeper problem.',
      items: [
        { title: 'Under the sink', text: 'Swollen particleboard or soft floor panels mean water damage. That is a repair, not a paint job.' },
        { title: 'Around the stove and range hood', text: 'Heat and grease break down finish early here. Clean thoroughly and expect a more durable topcoat.' },
        { title: 'Edges of drawer fronts', text: 'Hands and wear remove finish from edges first. Edges need sanding and sealing so the new paint does not chip.' },
        { title: 'Door corners on raised panels', text: 'Paint cracks at joints as wood moves with humidity. A flexible primer and careful caulking reduce this.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Project Around the Year',
      items: [
        { title: 'Humid summer', text: 'High humidity slows curing. Good air movement and patience between coats help.' },
        { title: 'Dry winter', text: 'Heated houses are dry, which helps coatings cure, but the kitchen may be your busiest room during the holidays.' },
        { title: 'Before a sale or refinance', text: 'Fresh cabinets can improve how a kitchen reads in photographs. Plan the timeline so it finishes before listing.' },
        { title: 'Windows-open weeks near Bellingham Common', text: 'Open windows for ventilation without extreme heat or cold.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before You Pick a Refinisher',
      items: [
        'Will the doors be sprayed in a controlled setup or painted on site, and how are floors and counters protected?',
        'What primer is used for my cabinet material, and how is grain handled?',
        'How many days will the kitchen be out of use?',
        'Are hinges and hardware replaced, and is that included?',
        'What topcoat is used, and how do I care for it during the first weeks?',
        'If a box is damaged, what will you tell me before painting over it?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing the oak cabinets in my 1980s Bellingham colonial?',
      a: 'If the boxes are solid and you like the layout, usually yes. Oak refinishes well, and the main choices are whether to fill the grain and whether to change hardware. Replace instead when boxes are water-damaged or the layout does not work.',
    },
    {
      q: 'Can thermofoil kitchen cabinets be painted at all?',
      a: 'Sometimes, with the right bonding primer, but thermofoil that is already lifting or peeling is a poor candidate. Ask the refinisher to test an inconspicuous area and be honest about the risk.',
    },
    {
      q: 'How long should I stay out of the kitchen after the doors are finished?',
      a: 'Coatings feel dry quickly but take longer to fully harden. Avoid heavy cleaning and keep sticky items off the surfaces for a couple of weeks if the product requires it. Ask for the manufacturer cure guidance.',
    },
    {
      q: 'Will painted cabinets chip in a house with kids?',
      a: 'Any painted surface can chip with hard use, especially at edges. A catalyzed or cabinet-grade topcoat and good prep reduce chipping a lot, and touch-up is easy compared with replacing doors.',
    },
    {
      q: 'Do I need to replace cabinet hardware when I refinish?',
      a: 'No, but it is the cheapest way to change the look. If you keep old pulls, they are cleaned and reused. New hinges also help doors close evenly after refinishing.',
    },
  ],
  links: [
    { label: 'Interior painting in Bellingham', href: '/bellingham/interior-painting', note: 'Walls and trim to match new cabinet color.' },
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A deeper look at cost and tradeoffs.' },
    { label: 'Paint finishes and textures', href: '/blog/paint-finishes-textures-guide', note: 'Sheen choices for cabinet topcoats.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Include photos of your doors and drawers.' },
  ],
};

/* ───────────────────────── COMMERCIAL ───────────────────────── */

const commercial: LocalPage = {
  key: 'bellingham/commercial-painting',
  title: 'Commercial Painting in Bellingham, MA Businesses',
  description:
    'Commercial painting in Bellingham, MA: offices, retail and industrial space near I-495 and Hartford Ave, scheduling around occupied space. Free estimate.',
  h1: 'Commercial Painting Along the Bellingham I-495 Corridor',
  lede:
    'Offices, retail units, light industrial buildings and multifamily common areas, scheduled so your business keeps running.',
  intro: [
    'The northern part of Bellingham is part of the economic growth along I-495, and the town has only one interstate exit, Exit 46 at Hartford Avenue (Route 126). That single interchange funnels commerce onto a short stretch of road, which shapes what commercial painting looks like here: storefronts and offices in the same area, steady customer traffic, and a need to keep the doors open while work happens.',
    'South of the corridor, the town turns suburban and the commercial side becomes small: neighborhood shops, service businesses, churches and municipal buildings. This page covers how commercial painting is planned in a town like this, what to ask for, and how to schedule around tenants and customers.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning Around a Business That Cannot Close',
      intro: 'The schedule is as important as the paint.',
      steps: [
        { title: 'Walkthrough with whoever runs the space', desc: 'We look at the building with the owner or manager to learn busy hours, delivery times and areas that must stay open.' },
        { title: 'Break the building into zones', desc: 'Work is divided into sections so only part of a floor or one suite is affected at a time.' },
        { title: 'Choose low-odor products where staff stay', desc: 'Offices and shops often need low-VOC coatings so work can happen near people.' },
        { title: 'Work in off-hours when needed', desc: 'Evenings and weekends keep customers and staff out of the work area.' },
        { title: 'Protect inventory and equipment', desc: 'Shelving, counters, computers and merchandise are covered or moved before surfaces are prepped.' },
        { title: 'Final inspection with a punch list', desc: 'Together with the manager, we look at every room and fix anything missed before sign-off.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Hartford Avenue and Route 140',
      intro: 'Different buildings call for different coatings and schedules.',
      items: [
        { title: 'Retail and strip-style units', text: 'Storefronts need fast turnaround, durable trim paint and clean lines at the sign band and entry.' },
        { title: 'Office suites near Exit 46', text: 'Quiet work, low odor and weekend scheduling matter more than speed.' },
        { title: 'Cinder-block bays off Route 126', text: 'Large walls, high ceilings and concrete block need equipment such as lifts and airless sprayers.' },
        { title: 'Churches, civic and school buildings', text: 'Schedules revolve around services, school terms and community events.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Bellingham Surface',
      columns: ['Surface', 'Typical coating', 'Why', 'Consideration'],
      rows: [
        ['Interior drywall in offices', 'Low-VOC acrylic, eggshell', 'Low odor, easy touch-up', 'Match old color for patches'],
        ['Concrete block walls', 'Block filler and elastomeric or epoxy coat', 'Fills pores, resists moisture', 'Needs time to dry'],
        ['Metal doors and frames', 'Rust-inhibitive primer and enamel', 'Stops rust and stands up to traffic', 'Prep rust properly'],
        ['Exterior trim and fascia', 'Exterior acrylic enamel', 'Handles weather and UV', 'Lift work may be needed'],
        ['Floors in warehouse or service areas', 'Epoxy or urethane floor coating', 'Resists wear and chemicals', 'Cure time before use'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a Commuter Corridor Changes the Schedule',
      paragraphs: [
        'Bellingham businesses near I-495 depend on traffic that arrives in waves: commuters in the morning and evening, shoppers on weekends, deliveries mid-morning. That pattern decides when a crew should be on site. Interior work that makes noise or smell fits best before opening, after closing, or on slow days.',
        'The nearby Forge Park/495 commuter rail station, about two miles away on the Franklin line, also means many local employees commute out of town. Offices with remote or hybrid schedules sometimes have quiet midweek days that work well for painting, and an owner who knows their own rhythm can often give a more useful window than a calendar.',
        'Exterior commercial work follows the same weather limits as homes, so storefront repainting is usually planned for the milder months and finished before the busiest retail season.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Businesses Here Usually Schedule Work',
      items: [
        { title: 'Slow-season weeks after the holidays', text: 'Slow retail months are common for interior repaints of stores and offices.' },
        { title: 'Pre-summer storefront touch-up', text: 'Exterior work opens up, and many owners refresh storefronts before summer.' },
        { title: 'Midsummer interior-only stretch', text: 'Heat and humidity affect exterior coatings, so interior work is often chosen then.' },
        { title: 'September to October', text: 'Strong window for exterior touch-ups before winter.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Details to Put in a Commercial Painting Scope',
      items: [
        'Square footage or room list, including ceilings, doors and frames.',
        'Working hours and who has building access after hours.',
        'Product requirements such as low-VOC, scrubbable or fire-rated coatings.',
        'Who handles furniture and inventory moves.',
        'Protection plan for floors, fixtures and equipment.',
        'Cleanup and waste disposal.',
        'How change requests and extras are approved.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Bellingham retail shop be painted without closing for days?',
      a: 'Often yes. Work can be split into zones and done in the evenings or on slow days, so part of the store stays open. The approach depends on layout and the products being used.',
    },
    {
      q: 'What paint is appropriate for a medical or professional office suite?',
      a: 'Low-odor, low-VOC washable coatings are common in professional offices. Ask about product data sheets, since some spaces have specific requirements from landlords or regulators.',
    },
    {
      q: 'How should I prepare a warehouse in the Hartford Avenue area for a repaint?',
      a: 'Clear walls and floor edges where possible, identify racking that cannot move, and tell the painter about forklifts and traffic. Concrete block usually needs filler and good drying time.',
    },
    {
      q: 'Who is responsible for lead-safe work in a commercial building?',
      a: 'The EPA rule covers pre-1978 homes and child-occupied facilities like daycares and preschools. A standard office or retail space is not automatically covered, but if children are regularly in the space, ask about it.',
    },
    {
      q: 'Can you repaint the common areas of a multifamily building while tenants live there?',
      a: 'Usually yes, with advance notice to residents, low-odor products and a plan for keeping hallways and stairs safe. Wet-paint signage and a clear schedule are standard.',
    },
  ],
  links: [
    { label: 'Exterior painting in Bellingham', href: '/bellingham/exterior-painting', note: 'Storefront and building exterior details.' },
    { label: 'Interior painting in Bellingham', href: '/bellingham/interior-painting', note: 'Interior methods that also apply to offices.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling advice.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your space and hours.' },
  ],
};

/* ───────────────────────── HUB ───────────────────────── */

export const bellinghamPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const bellinghamHub: LocalPage = {
  key: 'bellingham',
  title: 'Painting Contractor in Bellingham, MA',
  description:
    'Interior, exterior, cabinet and commercial painting in Bellingham, MA, from Caryville to Hartford Avenue. See what each involves, then request an estimate.',
  h1: 'Painting in Bellingham, Massachusetts',
  lede:
    'One town, four kinds of painting work: inside the house, outside it, on the kitchen cabinets, and for the businesses along I-495.',
  intro: [
    'Bellingham sits in the southwest corner of Norfolk County, right against the Rhode Island line, and covers about 19 square miles. It was settled in 1713 and incorporated in 1719, and it includes villages such as Caryville, a former mill village in the northeast corner that stretches into Franklin, and Chestnut Hill. The northern part of town is tied to the growth along I-495, while the south is mostly suburban.',
    'That layout shapes what painting looks like. Houses range from a few old farmhouses to many suburban homes from the late twentieth century, and the businesses cluster around the one town exit on I-495 at Hartford Avenue. Below is a guide to each service, with links to the page for each.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'How Bellingham’s Layout Shapes Painting Work',
      paragraphs: [
        'Towns that grow along a highway tend to have a split personality. Near Exit 46 and Hartford Avenue, commercial buildings, offices and shops need painting that fits around customers and tenants. Farther south, the streets are mostly houses, with yards, garages and decks that all take weather.',
        'The old mill ponds, built in the Industrial Revolution on land that used to be swamp, left a lot of damp ground. That moisture is behind many of the peeling boards, musty basements and mildew spots homeowners ask about.',
        'Rather than one generic service description, the pages below explain each kind of work in terms of these local conditions.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, in Bellingham Terms',
      items: [
        { title: 'Inside: walls, trim and ceilings', text: 'Walls, ceilings and trim in ranches, capes and colonials, with lead-safe rules for older homes. See interior painting.' },
        { title: 'Siding, trim and doors in damp country', text: 'Siding, trim and doors prepared for damp ground and freeze-thaw weather. See exterior painting.' },
        { title: 'Oak and laminate kitchens', text: 'Refinishing oak and laminate cabinets common in homes from the 1970s through the 1990s. See cabinet refinishing.' },
        { title: 'Hartford Avenue offices and shops', text: 'Offices, retail and light industrial space scheduled around operating hours. See commercial painting.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Follows Your Bellingham Estimate Form',
      intro: 'What to expect after you use the form on this site.',
      steps: [
        { title: 'Send the details', desc: 'Fill out the online estimate form with your address, the type of work and a few photos if you have them.' },
        { title: 'Walk the property', desc: 'The scope is based on what is actually on your walls, siding or cabinets, not on a guess.' },
        { title: 'Review a written scope', desc: 'It should list surfaces, prep, coats and what is not included.' },
        { title: 'Choose colors and timing', desc: 'Pick colors with sample patches and agree on a schedule that fits the season.' },
        { title: 'Work and walk-through', desc: 'Painting happens in a set order, and you inspect the result together before sign-off.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Bellingham Painting Year',
      items: [
        { title: 'January, February and the planning lull', text: 'Interior work, cabinet projects and planning for outside jobs.' },
        { title: 'Once Bellingham yards dry out', text: 'Exterior washing and inspection begin once the ground dries.' },
        { title: 'June through August on the Rhode Island line', text: 'Prime exterior season, with attention to humidity and dew.' },
        { title: 'Crisp September and October', text: 'A strong second window outside before cold nights return.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Quick Questions Every Bellingham Owner Should Ask',
      items: [
        'When was the building built, and could it have lead paint?',
        'Is there a moisture problem that needs fixing before painting?',
        'What does the quote say about prep, coats and repairs?',
        'How will the work be scheduled around my family or business?',
        'What can I expect for cleanup and final inspection?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching a Bellingham Problem to the Right Crew',
      columns: ['Problem', 'Likely service', 'First step'],
      rows: [
        ['Dated, scuffed rooms', 'Interior painting', 'Decide rooms, trim and ceilings'],
        ['Peeling siding on the north wall', 'Exterior painting', 'Look for moisture sources'],
        ['Worn oak cabinets', 'Cabinet refinishing', 'Check boxes for water damage'],
        ['Tired storefront or office', 'Commercial painting', 'List hours and access'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What parts of Bellingham do you paint in?',
      a: 'Work can be requested anywhere in town, including the villages of Caryville and Chestnut Hill, the Hartford Avenue corridor and the neighborhoods toward the Rhode Island line. Mention your street when you send the estimate form.',
    },
    {
      q: 'Is a free estimate really free, and how do I ask for one?',
      a: 'The online form on this site is how requests are made. It asks about the type of work and your property, so the scope can be discussed before you commit to anything.',
    },
    {
      q: 'Which should I paint first, the inside or the outside of my Bellingham house?',
      a: 'Weather decides. Exterior work depends on spring through fall conditions, so many owners schedule it in the warm months and do interiors in winter. If peeling paint is exposing wood, outside takes priority.',
    },
    {
      q: 'Does my older Bellingham farmhouse need special handling?',
      a: 'If it was built before 1978, lead-safe practices apply when a paid painter disturbs painted surfaces. Old plaster and wide trim also need extra prep, so mention the age of the house.',
    },
    {
      q: 'Can I combine services, like cabinets and interior painting, in one project?',
      a: 'Yes, and it often makes sense since colors, scheduling and protection can be coordinated. Describe everything in the estimate form so the scope can include it.',
    },
  ],
  links: [
    { label: 'Interior painting in Bellingham', href: '/bellingham/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'Exterior painting in Bellingham', href: '/bellingham/exterior-painting', note: 'Siding and weather.' },
    { label: 'Cabinet refinishing in Bellingham', href: '/bellingham/cabinet-refinishing', note: 'Kitchen updates.' },
    { label: 'Commercial painting in Bellingham', href: '/bellingham/commercial-painting', note: 'Business properties.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};
