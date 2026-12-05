import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * STOW, MA.
 *
 * Sources actually opened: EPA Renovation, Repair and Painting Program page
 * (epa.gov). Town-site facts below (Gleasondale village history, the
 * Gleasondale local historic district study committee, Lake Boon, Randall
 * Library 1894) come from search-result summaries of stow-ma.gov, mass.gov
 * and Wikipedia; the stow-ma.gov and mass.gov pages themselves refused
 * automated fetches, so no town permit rule is stated as a PermitFact.
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA states that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained.',
    'The same page says this covers all firms, including sole proprietorships, that disturb paint in pre-1978 housing and child-occupied facilities.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply to rental housing, a childcare business run in the home, and homes flipped for profit.',
    'EPA lists Massachusetts among the states authorized to run their own program, so ask any painter which certification covers the work on your house.',
  ],
};

export const stowProfile: CityProfile = {
  slug: 'stow',
  county: 'Middlesex County',
  zips: ['01775'],
  areas: ['Stow Center (Upper Village)', 'Lower Village', 'Gleasondale', 'Lake Boon', 'Pompositticut'],
  housing:
    'Stow mixes very old and recent housing. Gleasondale grew as a mill village: its name became official in 1898, and workers’ housing lined the road through the village alongside the owners’ larger houses, some of which still stand as private homes. A regional reconnaissance report also cites an 1830 workers’ cottage on Gleasondale Road. Around Stow Center and Lower Village there are farmhouses and Federal and Greek Revival houses, and the lake shore around Lake Boon holds small cottages that have been enlarged over time. Newer colonials and ranches fill the rest of town.',
  ground:
    'Stow sits in the Assabet River watershed. Lake Boon, a great pond that straddles the Hudson-Stow line, drains toward the Assabet River through Bailey’s Brook, and the Assabet River National Wildlife Refuge covers part of town. Wet ground, ponds and wooded lots mean shade, damp air and slow drying on many north-facing walls.',
  landmarks: [
    'Lake Boon (shared with Hudson)',
    'Randall Library, dedicated in 1894',
    'Assabet River National Wildlife Refuge',
    'Gleasondale mill village',
    'Lower Village Cemetery on Route 117/62',
  ],
  roads: ['Route 117', 'Route 62', 'Gleasondale Road'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'stow/interior-painting',
  title: 'Interior Painting in Stow, MA: Old Farmhouses to New',
  description:
    'Interior painting for Stow, MA homes: plaster in farmhouses, mill-village cottages and lake cottages, plus lead-safe prep for pre-1978 rooms.',
  h1: 'Interior Painting for Stow, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim in a town where a 1830 mill cottage and a new colonial can sit a few miles apart.',
  intro: [
    'Stow does not have one kind of interior. Around Stow Center and Lower Village there are farmhouses and early nineteenth-century houses with plaster walls, wide trim and floors that are no longer level. In Gleasondale, workers’ cottages and the larger houses once built for mill owners sit along the same road, and a regional reconnaissance report cites an 1830 workers’ cottage on Gleasondale Road. Out toward the newer subdivisions the rooms are drywall, flat and square.',
    'That spread decides how an interior paint job should be planned. A painter who treats a century-old plaster parlor like a new drywall bedroom will leave cracks showing through within a season. A painter who treats a new family room like an antique will overspend on prep. The sections below describe what each kind of room in Stow tends to need, and what to ask before you pick a color.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Walls You Meet Inside Stow Houses',
      paragraphs: [
        'The oldest rooms are plaster over lath, often with several generations of paint on top. Plaster moves with the seasons, so hairline cracks open along ceilings and door heads each winter when the heat is on, then close partly in humid summer. Good work here means opening and filling the cracks that are active, bridging them with fabric or mesh tape, and priming the patches so they do not flash through the finish coat.',
        'Mid-century and later rooms are usually gypsum board with taped seams. The common problems are nail pops, visible seams under glossy paint and ceilings that were rolled with cheap flat paint years ago and now shed chalk. Those need sanding, spot priming and a ceiling coat that matches the sheen you want on the wall.',
        'Lake cottages around Lake Boon add a third type: thin board walls, beadboard ceilings and add-on rooms where the old and new surfaces meet in a seam. Seasonal damp and closed-up winters leave mildew spotting that must be cleaned and sealed before any new color goes on.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems Specific to Older Stow Rooms',
      intro: 'These come from the age and setting of the houses, not from poor housekeeping.',
      items: [
        {
          title: 'Layers of old oil-based trim paint',
          text: 'Window and door casings in farmhouses often carry thick buildup that fills the profile of the molding. New paint over it looks soft and rounded. Light scraping and sanding restores the edges.',
        },
        {
          title: 'Mill-cottage plaster with patched patches',
          text: 'Small Gleasondale rooms have often been repaired many times with different materials. Mixed patches absorb paint differently and show as dull or shiny spots unless the whole wall is primed.',
        },
        {
          title: 'Mildew spotting near the water',
          text: 'Closets, bathroom ceilings and north corners near ponds and wet ground stay damp longer. Wipe-and-repaint hides the problem for a few months only if the source of moisture stays.',
        },
        {
          title: 'Smoke and woodstove haze',
          text: 'Wooded lots mean wood heat is common. Soot film bleeds through ordinary latex, so ceilings near stoves usually need a stain-blocking primer.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rooms in Stow and the Federal Lead-Safe Rule',
      intro:
        'Much of Stow’s housing predates 1978, and the rule below governs paid painters, not just a few special cases.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'Prepping a Stow Room Before Any Paint Is Opened',
      intro: 'The order matters more than the paint can.',
      steps: [
        {
          title: 'Walk the room with a flashlight',
          desc: 'Held low and sideways against the wall, a light shows dents, ridges and uneven patches that disappear under overhead light. Mark them before furniture is covered.',
        },
        {
          title: 'Decide the dust plan',
          desc: 'In a pre-1978 room, sanding and scraping follow lead-safe work practices: plastic sheeting, contained debris and wet methods. Newer rooms still need floors and vents covered.',
        },
        {
          title: 'Repair, then prime the repairs',
          desc: 'Cracks, holes and failed tape get fixed first. Spot primer goes over the fixes so the final coat soaks in evenly.',
        },
        {
          title: 'Cut in trim and ceilings first',
          desc: 'Ceilings, then crown, casings and baseboards, then walls. This keeps drips from landing on finished surfaces.',
        },
        {
          title: 'Two finish coats and a daylight check',
          desc: 'The second coat is judged in daylight and again with the lights on, because the two can read differently on wide plaster walls.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Stow Room Types',
      intro: 'A glossier sheen shows every flaw underneath, which matters in houses with uneven walls.',
      columns: ['Room', 'Typical sheen', 'Why it suits Stow houses'],
      rows: [
        ['Farmhouse plaster living room', 'Flat or matte', 'Hides waves and old repairs on walls that are not perfectly flat.'],
        ['Kitchen in a 1990s colonial', 'Eggshell or satin', 'Wipes clean after cooking splatter without making drywall seams glare.'],
        ['Lake cottage bathroom', 'Satin with mildew-resistant primer', 'Handles steam in a room that may sit closed and damp over winter.'],
        ['Trim and doors anywhere', 'Semi-gloss', 'Takes the scuffs; see the finishes guide for the differences.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask a Painter Before Your Stow Room Is Opened Up',
      items: [
        'Was the house built before 1978, and how will the painter handle lead-safe prep if so?',
        'Will old plaster cracks be filled and bridged, or only skimmed over?',
        'Is stain-blocking primer included for smoke, water marks and mildew spots?',
        'How will floors, stairs and furniture be protected in a farmhouse with narrow halls?',
        'Who moves the furniture, and who handles lights, outlets and switch plates?',
        'Which sheen is proposed for each room, and why?',
        'How many coats are planned on walls that are changing from dark to light?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around the Stow Year',
      items: [
        { title: 'Dry-heat months on plaster', text: 'Dry heat opens plaster cracks, so repair work is easier to judge now. Ventilation is limited, so low-odor products matter.' },
        { title: 'Thaw-season humidity', text: 'Humidity rises and lake cottages are reopened. Clean and treat mildew before painting.' },
        { title: 'July with the windows open in Stow', text: 'Windows open helps drying, though very humid days slow cure on ceilings and trim.' },
        { title: 'October, ahead of Stow holiday guests', text: 'A good window before the house closes up for winter and guests arrive for the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my 1850s Stow farmhouse need special paint for its plaster walls?',
      a: 'It needs special preparation more than special paint. Plaster should be sound and clean, active cracks filled and reinforced, and bare or patched areas primed. After that, good quality interior latex works on most plaster in general.',
    },
    {
      q: 'Is lead paint a worry when repainting a pre-1978 house in Stow?',
      a: 'It can be. Federal rules require lead-safe certification for paid work that disturbs paint in housing built before 1978, so ask whether the painter holds it. A simple test kit or lab test can tell you what is on your trim and walls.',
    },
    {
      q: 'How do I stop mildew from coming back in my lake cottage bathroom?',
      a: 'Clean it with a mildew-appropriate cleaner, let the surface dry, apply a mildew-resistant primer and paint, then fix the moisture source with a working fan or better airflow. Paint alone will not hold if the room stays damp.',
    },
    {
      q: 'Should I paint ceilings when I repaint walls in an older Stow home?',
      a: 'Often yes. Old ceilings yellow, carry smoke film or show patches, and a fresh wall color makes them look worse. Painting them in the same visit costs less than coming back.',
    },
    {
      q: 'Can painting be done while we live in the house?',
      a: 'Yes, room by room, if furniture is grouped and the painter confirms ventilation and the order of work. Bedrooms are usually done first so you can sleep in a finished room.',
    },
  ],
  links: [
    { label: 'Exterior painting in Stow', href: '/stow/exterior-painting', note: 'Siding, trim and the wooded-lot moisture that affects the outside walls.' },
    { label: 'Kitchen cabinet refinishing in Stow', href: '/stow/cabinet-refinishing', note: 'Often scheduled alongside kitchen walls.' },
    { label: 'Painting in Stow overview', href: '/stow', note: 'All four services in one place.' },
    { label: 'Interior painting in Hudson', href: '/hudson/interior-painting', note: 'Across Lake Boon, a neighboring town’s housing mix.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'Prep, primers and coats in general.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'stow/exterior-painting',
  title: 'Exterior Painting in Stow, MA: Wooded Lots & Lake Air',
  description:
    'Exterior house painting in Stow, MA: shade and damp on wooded lots, lake-shore cottages, old clapboard, and when the weather allows a lasting coat.',
  h1: 'House Exterior Painting in Stow, MA',
  lede:
    'Clapboard, shingles and trim on lots surrounded by trees, wetlands and the Assabet watershed, where the shady side of the house is the hard side.',
  intro: [
    'In Stow the weather on a house is shaped less by the town line than by the lot. Much of town is wooded, a good share of it is wet ground, and Lake Boon and the Assabet River National Wildlife Refuge bring open water and marsh within a short drive of many homes. Shade and slow drying are what we should plan around. A south wall facing the road may bake and chalk; the north wall under the maples stays damp and grows green.',
    'Add the age of the houses and exterior painting turns into a diagnosis job. Farmhouses near Stow Center and Lower Village often wear many layers of old paint on wood clapboard. Gleasondale’s mill-era houses are close together with limited ladder room. Newer colonials have fiber cement or vinyl trim details. Each needs a different path from washing to final coat.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Shade and Standing Water Do to Stow Paint Jobs',
      intro: 'Four patterns show up again and again on wooded lots.',
      items: [
        {
          title: 'Algae on shaded north clapboard',
          text: 'Algae and mildew feed on a wall that never sees sun. Painting over them without cleaning gives a coat that fails in patches. Washing with the right cleaner and letting the wall dry fully comes first.',
        },
        {
          title: 'Bottom clapboards that stay wet',
          text: 'Clapboard near the ground takes splashback and stays wet. Paint on the lowest boards and on trim touching soil or mulch goes first.',
        },
        {
          title: 'Needles, leaves and sap',
          text: 'Pine and oak drop debris into gutters and onto ledges, where it holds water against the trim. Sap spots bleed through if not spot-primed.',
        },
        {
          title: 'Window sills that never dry',
          text: 'Wood sills facing the woods stay damp after storms. Open joints and soft spots should be repaired before they are painted, not covered.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lake Boon Cottages and Their Exposure',
      paragraphs: [
        'Lake Boon straddles the Hudson-Stow line, and the houses along its shore sit close to water that stays damp year round. Many began as seasonal cottages and were enlarged and winterized over the years, which means the exterior can combine old cedar shingle, newer clapboard, boxed-in porches and different trim from different decades.',
        'That mix paints unevenly. Shingles drink stain and paint much faster than smooth clapboard, and flat additions often have different substrates under the same color. A careful estimate counts each material separately instead of treating the whole house as one surface, and plans primer for the thirsty parts.',
        'Near water, mildew pressure is higher and drying time is longer after a wash, so waiting an extra day before priming is normal rather than a delay.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Stow and How Each Takes Paint',
      columns: ['Siding', 'Where you see it', 'Paint behavior'],
      rows: [
        ['Wood clapboard, old growth', 'Farmhouses and Federal houses near Stow Center', 'Holds paint well when scraped and primed, but old oil layers need careful feathering.'],
        ['Cedar shingles', 'Lake cottages and some capes', 'Absorbs product heavily; stain or primer plus two coats is common.'],
        ['Fiber cement and engineered wood', 'Newer additions and newer homes', 'Stable surface; edges and cut ends must be sealed.'],
        ['Vinyl', 'Many 1980s to 2000s houses', 'Only special vinyl-safe colors; dark shades can warp it.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Wooded Stow Lot',
      steps: [
        { title: 'Wash and let it dry', desc: 'Low-pressure washing with a mildew treatment, then days of dry weather before anything is applied. Wet wood is the top cause of early peeling.' },
        { title: 'Scrape, sand and spot-prime', desc: 'Loose paint comes off. On pre-1978 houses, lead-safe practices apply, including ground protection and no open-flame or dry-sand removal.' },
        { title: 'Repair the wood', desc: 'Soft sills, split boards and open joints get repaired or replaced and primed on all faces, including ends.' },
        { title: 'Caulk where it moves, not where it breathes', desc: 'Seams around trim and windows are caulked; the bottom edge of clapboard is left open so walls can dry.' },
        { title: 'Two coats of exterior paint', desc: 'Applied in stable temperatures, working around the sun so each wall is painted in the shade it will be dry in.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Stow House Built Before 1978',
      intro: 'Exterior scraping is where lead dust gets into soil and onto lawns.',
      permit: {
        authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov, RRP Program page',
        rules: [
          'A paid crew that sands or scrapes paint on a house built before 1978 falls under the EPA rule, and the firm must hold lead-safe certification.',
          'An owner doing the same work on the home they live in is generally outside the rule, though the dust still travels.',
          'Landlords who repaint a pre-1978 rental are covered, so a Stow rental owner should ask for proof of certification.',
        ],
      },
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Painting Window in Stow',
      intro: 'Exterior paint has temperature and humidity limits that vary by product, so follow the label.',
      items: [
        { title: 'May, once walls dry', text: 'Walls are drying out from winter. Wait for a stretch of dry days before washing and priming.' },
        { title: 'Stow June dry spells', text: 'Often the best balance of dry days and moderate temperatures, though shaded walls still take longer to dry.' },
        { title: 'August heat on south walls', text: 'Warm and usually stable. Avoid painting sun-heated walls in the afternoon.' },
        { title: 'September dew mornings', text: 'Cooler nights bring dew; start late in the morning and stop early. See the New England paint article for temperature guidance.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Estimate in Stow',
      items: [
        'Does the estimate describe washing, scraping, priming and the number of finish coats?',
        'Which boards and sills will be replaced rather than painted over?',
        'How will shrubs, gardens and lawns near the foundation be protected?',
        'If the house predates 1978, how will paint chips be contained and cleaned up?',
        'Is there a plan for the shady north wall, and does it include a mildew treatment?',
        'Does the house sit in a wetland or lake buffer area, and has anything been checked with the town Conservation Commission for work near the water?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the paint on the north side of my Stow house fail first?',
      a: 'The north side gets little sun, so it stays damp. Moisture lifts paint from the back, and mildew grows on the surface. Cleaning, drying and a good primer matter more there than anywhere else on the house.',
    },
    {
      q: 'Can I paint my Lake Boon cottage shingles with ordinary house paint?',
      a: 'You can, but shingles take more product and need a good primer or a stain made for them. A painter should price shingles separately from smooth siding.',
    },
    {
      q: 'Do I need Conservation Commission approval to repaint a house near wetlands in Stow?',
      a: 'Repainting in place is generally maintenance, but anything that disturbs soil, adds structures or involves staging near wetlands can be different. Confirm with the Stow Conservation Commission before work if your lot touches wetlands or the lake.',
    },
    {
      q: 'How long should exterior paint last on a wooded lot?',
      a: 'It depends on prep, wall exposure and product. Shaded, damp walls tend to wear faster than sunny ones, so treat any specific number as an estimate, not a promise.',
    },
    {
      q: 'Should the whole house be painted at once?',
      a: 'Not always. Walls that are peeling can be done first, but matching an old color on a later visit is hard, so many owners do the full house.',
    },
  ],
  links: [
    { label: 'Interior painting in Stow', href: '/stow/interior-painting', note: 'Inside rooms in the same houses.' },
    { label: 'Commercial painting in Stow', href: '/stow/commercial-painting', note: 'Storefronts and offices in town.' },
    { label: 'Painting in Stow overview', href: '/stow', note: 'Start here for all services.' },
    { label: 'Exterior painting in Sudbury', href: '/sudbury/exterior-painting', note: 'Neighboring town with similar older clapboard houses.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product and temperature guidance.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'stow/cabinet-refinishing',
  title: 'Cabinet Refinishing in Stow, MA: Kitchens by Era',
  description:
    'Cabinet refinishing for Stow, MA kitchens: oak boxes from the 1990s, older farmhouse cabinets, and how to decide between refinishing and replacing.',
  h1: 'Kitchen Cabinet Refinishing in Stow, MA',
  lede:
    'A refinish changes the color and finish of the cabinets you already own, which can make sense when the boxes are sound and the layout works.',
  intro: [
    'Stow kitchens fall into a few recognizable groups. Farmhouse kitchens near Stow Center and Lower Village have often been remodeled in pieces over decades, with a run of old painted cabinets next to a newer section. Colonials and ranches from the later decades of the twentieth century tend to have stock oak or maple boxes with raised-panel doors. Lake cottages have small kitchens where every cabinet counts.',
    'Refinishing suits the middle group best: the boxes are solid wood or good plywood, the layout works, and the finish is what has aged. This page covers what makes a refinish last in a Stow kitchen, how to judge your cabinets honestly, and where replacing is the better answer.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Is Your Stow Kitchen a Refinishing Candidate?',
      intro: 'Go through these with the doors open and the lights on.',
      items: [
        'The cabinet boxes are firm when you push on them and the shelves do not sag.',
        'Hinges and drawer slides work, or can be replaced without changing the doors.',
        'The layout works for how you cook, including the landing space beside the stove.',
        'Door faces are flat enough for paint, or raised panels are intact.',
        'There is no swelling at the bottom of the sink base from past leaks.',
        'You are comfortable keeping the existing door style.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak Boxes From the Subdivision Years',
      paragraphs: [
        'A large share of Stow’s newer houses came with oak cabinets in a honey or orange stain. Oak has an open grain, and if you paint it without filling the grain, the texture shows through as a visible pattern under the finish. Some owners like that; many do not. A grain filler or a smoother door replacement addresses it.',
        'These cabinets also carry decades of cooking grease and hand oils near the stove and the pulls. That film must be removed with a degreaser before sanding, or the new coating can peel in those spots first.',
        'Because the boxes are usually sturdy, color change on this type is where refinishing makes the most sense.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Doors and Boxes',
      steps: [
        { title: 'Number, remove and label', desc: 'Doors and drawer fronts come off and are labeled so they go back where they started. Hardware is bagged by cabinet.' },
        { title: 'Degrease and sand', desc: 'Cabinet faces are cleaned, then scuffed so the primer bonds.' },
        { title: 'Fill and repair', desc: 'Dents, old hardware holes and open seams are filled and sanded flat.' },
        { title: 'Bonding primer', desc: 'A primer made for slick or stained wood goes on; it matters most on old finishes.' },
        { title: 'Finish coats with drying time between', desc: 'Thin coats with a hard cabinet-grade finish. Doors need time to cure before being hung and used.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace in a Stow Kitchen',
      columns: ['Option', 'Good fit when', 'Watch out for'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are sound and you only want a new color', 'The old door style stays; heavy grain can show.'],
        ['Reface', 'You want new door fronts and veneer over sound boxes', 'Depends on exact box sizes; more involved than paint.'],
        ['Replace', 'Boxes are damaged, layout is wrong or space must change', 'Longest disruption, and wall and floor repairs follow.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Differ in Farmhouse and Lake Cottage Kitchens',
      items: [
        { title: 'Painted cabinets already', text: 'Old paint may be oil-based or lead-bearing. In a house built before 1978, sanding it calls for lead-safe handling.' },
        { title: 'Walls that lean in old kitchens', text: 'Doors may not close flush because the walls lean. A refinish does not change that; adjusting hinges can help.' },
        { title: 'Small footprints', text: 'Few cabinets means the color choice carries the whole room. Test it in morning and evening light.' },
        { title: 'Seasonal humidity', text: 'Kitchens near water can see doors swell in summer; finish edges and backs as well as faces.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Refinishing a Stow Kitchen That Has Been Remodeled in Stages',
      paragraphs: [
        'Many older Stow kitchens were never redone all at once. A farmhouse might have painted cabinets on one wall from the 1950s, a run of stained boxes added in the 1980s and a newer island that matches neither. Refinishing is one of the few ways to pull those pieces together, because a single color and sheen can unify cabinets that were never designed as a set.',
        'The catch is that each section may need different prep. Old painted doors need a bond check, stained oak needs grain decisions, and laminate or thermofoil parts may not accept paint reliably at all. A good estimate lists each run of cabinets separately and says plainly which ones will not refinish well.',
        'Hardware and hinges deserve the same scrutiny. Mixed hole patterns from different decades are common, and choosing pulls that cover old holes saves filling and re-drilling.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Living Without Doors: Timing a Stow Cabinet Project',
      items: [
        { title: 'The week before guests arrive', text: 'Avoid scheduling a refinish right before hosting. Cure time matters.' },
        { title: 'Closed-window cabinet curing', text: 'Windows stay closed, so fumes linger. Choose low-odor finishes and plan airflow.' },
        { title: 'Sticky Assabet-valley summer days and curing', text: 'Humidity slows curing; a dehumidifier or air conditioning helps.' },
        { title: 'Doing walls in the same visit', text: 'Doing walls at the same time avoids touching up fresh doors later.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it possible to paint 1990s honey oak cabinets in Stow white?',
      a: 'Yes, but oak grain will show unless it is filled. Decide whether you want that texture before the work starts.',
    },
    {
      q: 'How long are my kitchen doors off during refinishing in Stow?',
      a: 'It varies by size and finish. Doors are usually off for days rather than hours, and the kitchen is usable but incomplete during that time.',
    },
    {
      q: 'Will refinished cabinets chip near the stove?',
      a: 'Any finish can chip at hard-use spots. Proper degreasing, bonding primer and a cabinet-grade topcoat reduce the risk, but they do not remove it.',
    },
    {
      q: 'Is it worth refinishing cabinets in an old farmhouse kitchen?',
      a: 'If the cabinets are solid wood and you like the layout, yes. If they are sagging or water-damaged, replacement may be wiser. The kitchen cabinet article compares both paths.',
    },
    {
      q: 'Should hardware be replaced when cabinets are refinished?',
      a: 'It is the cheapest time to do it. New pulls or hinges can be fitted while doors are off, but matching existing hole spacing keeps it simple.',
    },
  ],
  links: [
    { label: 'Interior painting in Stow', href: '/stow/interior-painting', note: 'Walls and trim that frame the kitchen.' },
    { label: 'Painting services in Stow', href: '/stow', note: 'All four services.' },
    { label: 'Cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A general comparison of both paths.' },
    { label: 'Cabinet refinishing in Sudbury', href: '/sudbury/cabinet-refinishing', note: 'A nearby town with larger colonials.' },
    { label: 'Request an estimate', href: '/contact', note: 'Use the form to describe your kitchen.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'stow/commercial-painting',
  title: 'Commercial Painting in Stow, MA for Small Businesses',
  description:
    'Commercial painting for Stow, MA businesses: shops and offices along Route 117 and Route 62, mill-village buildings, and after-hours scheduling.',
  h1: 'Commercial Painting in Stow, Massachusetts',
  lede:
    'Painting for offices, shops, restaurants and community buildings in a small town where most businesses stay open while the work happens.',
  intro: [
    'Stow is a small town, and its commercial buildings reflect that. Businesses cluster along Route 117 and Route 62, with others in older buildings near Stow Center, in the Gleasondale mill village and in converted houses. There are also civic and community buildings, such as the Randall Library, dedicated in 1894, where finishes have to last and the building stays in public use.',
    'Painting a business is different from painting a house, because the schedule is usually set by customers, not the painter. This page covers the building types in Stow, how occupied-space work is planned, and what a business owner should ask before agreeing to a schedule.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Stow',
      items: [
        { title: 'Old Stow houses turned into offices', text: 'Residential trim, small rooms and old plaster, but with commercial foot traffic. Durable washable finishes are worth the extra cost.' },
        { title: 'Roadside retail on Route 117 and Route 62', text: 'Larger signage walls, entry doors and exterior trim exposed to road salt spray and plow splash.' },
        { title: 'Mill-era buildings in Gleasondale', text: 'Older masonry and wood with deep prep needs. Reuse often means mixed substrates.' },
        { title: 'Civic and institutional buildings', text: 'Public spaces with high contact surfaces such as handrails and doors.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning Paint Around an Open Business',
      steps: [
        { title: 'Walk the space at business hours and at close', desc: 'Seeing the flow of customers shows which areas can be closed and when.' },
        { title: 'Pick the work blocks', desc: 'Early mornings, evenings, weekends or a closed day can fit different jobs.' },
        { title: 'Stage by zone', desc: 'Finish one area completely before starting the next, so only a part of the space is out of service.' },
        { title: 'Control smell and dust', desc: 'Low-odor products, sealed doorways and plastic barriers protect stock and customers.' },
        { title: 'Hand back clean each day', desc: 'Floors cleared, tools stored and wet paint signs placed before the doors open.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes for Commercial Surfaces in a Small Town',
      columns: ['Surface', 'Suggested type', 'Reason'],
      rows: [
        ['Waiting room or retail walls', 'Scrubbable matte or eggshell', 'Handles cleaning without a shiny glare.'],
        ['Restroom walls', 'Satin or semi-gloss', 'Moisture and frequent wipe-downs.'],
        ['Entry doors and rails', 'Durable enamel', 'Hands, weather and constant use.'],
        ['Exterior trim on roadside buildings', 'Exterior acrylic with primer', 'Salt spray and winter weather.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Stow Business Owner Should Settle Before Work Starts',
      items: [
        'Which hours can the painters have access, and who unlocks the building?',
        'Does the landlord need to approve colors, signage walls or exterior work?',
        'Which areas must stay open, and what barriers are needed?',
        'Are there products or odors that must be avoided because of food, patients or children?',
        'Is the building built before 1978, and does lead-safe work apply to the surfaces being disturbed?',
        'How will furniture, stock and equipment be moved and put back?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Mill Buildings and Old Brick: Matching Prep to the Substrate',
      paragraphs: [
        'Gleasondale grew around a mill, and buildings of that era combine brick, wood, plaster and later patches. A painter should identify each material before choosing a primer. Masonry needs breathable coatings so trapped moisture can escape, and bare wood needs sealing at the end grain.',
        'In older commercial buildings, previous coatings are also unknown. A small test patch shows whether a new coat will bond, and it costs less than redoing a wall.',
        'Windows, loading doors and metal railings in these buildings often need their own primer, and glazing putty or failed caulk should be renewed before painting so water does not get behind the new coat.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Roadside Frontage Along Route 117 and Route 62',
      paragraphs: [
        'Businesses on Route 117 and Route 62 face traffic spray in winter, with road salt and sand thrown against lower walls, doors and trim. Those low areas fail first on a roadside building, so the finish there should be a durable exterior product over a properly primed surface, and kick plates or lower trim sometimes deserve a harder coating than the rest of the facade.',
        'Entrances matter more than the rest. A faded door or peeling trim at the entry is the first thing customers see, and it is also the cheapest area to keep fresh with scheduled touch-ups instead of waiting for a full repaint.',
        'Ask any painter how the work will be staged around parking and deliveries, since cones, ladders and wet paint near a customer door need planning in a small lot.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing Months for Business Painting in Stow',
      items: [
        { title: 'Post-holiday lull for shops', text: 'Interior work often fits the quieter retail period of January and February.' },
        { title: 'April storefront touch-ups', text: 'Exteriors begin once the weather settles; interiors can continue on rainy days.' },
        { title: 'Summer tourist traffic', text: 'Long days allow exterior work, but busy seasonal trade may limit interior access.' },
        { title: 'November exterior last call', text: 'A final exterior window before winter, while preparing for the holiday season indoors.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Stow business be painted without closing?',
      a: 'Often yes. Work can be split into zones and done outside open hours, with barriers and low-odor products. Some areas may still need short closures.',
    },
    {
      q: 'Who approves colors if my Stow business rents its space?',
      a: 'Usually the landlord, and sometimes a lease clause covers exterior colors. Read the lease and get approval in writing before ordering paint.',
    },
    {
      q: 'Does painting an old mill building in Gleasondale need special prep?',
      a: 'Often. Brick, wood and plaster need different primers and moisture handling, so the substrates should be identified first.',
    },
    {
      q: 'Will fresh paint odor reach my Stow customers?',
      a: 'Choose low-odor products, seal off work zones, ventilate and schedule smelly steps for when the building is closed.',
    },
    {
      q: 'Is lead paint a concern in a commercial building in Stow?',
      a: 'The federal lead-safe rule covers housing and child-occupied facilities built before 1978, so it can apply to childcare spaces and apartments in buildings. For other buildings, ask the painter about dust control anyway.',
    },
  ],
  links: [
    { label: 'Exterior painting in Stow', href: '/stow/exterior-painting', note: 'Exterior surfaces and weather on Stow buildings.' },
    { label: 'Interior painting in Stow', href: '/stow/interior-painting', note: 'Interior surfaces in homes and offices.' },
    { label: 'Commercial painting tips for Massachusetts', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice.' },
    { label: 'Commercial painting in Hudson', href: '/hudson/commercial-painting', note: 'The larger business district next door.' },
    { label: 'Request an estimate', href: '/contact', note: 'Describe your building and hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'stow',
  title: 'House & Building Painters in Stow, MA | Mass Painters Pro',
  description:
    'Painting in Stow, MA: interior, exterior, cabinet refinishing and commercial work, shaped by farmhouses, Gleasondale cottages and the Lake Boon shore.',
  h1: 'Painting Services in Stow, Massachusetts',
  lede:
    'Four painting services for a town of old farmhouses, mill-village homes, lake cottages and small roadside businesses.',
  intro: [
    'Stow is in Middlesex County, in the Assabet River watershed, with Lake Boon shared with Hudson and the Assabet River National Wildlife Refuge covering part of town. Its housing runs from farmhouses in the Stow Center and Lower Village areas to mill-era homes in Gleasondale, cottages by the water and newer streets beyond, so one painting approach rarely fits every address.',
    'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting in Massachusetts. This page explains how those services fit Stow specifically and points to a page for each. You can request a free estimate with the online form.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Pick the Stow Page That Matches Your Project',
      items: [
        { title: 'Rooms inside an older house', text: 'Plaster, trim and lead-safe prep are covered on the interior painting page.' },
        { title: 'Stow clapboard, lake shingles and outside trim', text: 'Shade, damp and shingle versus clapboard are on the exterior page.' },
        { title: 'A dated kitchen', text: 'Era-by-era cabinet advice sits on the refinishing page.' },
        { title: 'A shop or office', text: 'Occupied-space planning is on the commercial page.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Painting in Stow Is Not One-Size-Fits-All',
      paragraphs: [
        'Even a modest town carries several housing types side by side. Gleasondale took its official name in 1898, and the workers’ rows and larger owners’ houses of that period remain in private use. Randall Library, dedicated in 1894, shows the civic side of the same era, and each of these buildings ages differently under paint.',
        'The land matters too. Wooded lots, wet ground and the lake mean shade and moisture on many houses, which affects exterior timing and interior mildew. A painting plan for Stow should start from the specific building and lot, not from a template. Two houses on the same road can need different washing, priming and timing because one sits in sun and the other under a canopy of oaks. Describe your own lot when you send the form and the scope can reflect it.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Stow Estimate Request Moves',
      steps: [
        { title: 'Send the form', desc: 'Describe the rooms, building and any known problems on the contact page.' },
        { title: 'Share age and materials', desc: 'Approximate build year and siding type help decide on prep and lead-safe handling.' },
        { title: 'Review the scope', desc: 'Compare what is included: prep, primer, number of coats and cleanup.' },
        { title: 'Choose timing', desc: 'Match the work to weather or business hours.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Older Buildings, Older Paint, and Who Does the Work',
      paragraphs: [
        'Plenty of Stow buildings were painted long before 1978, which matters for anyone disturbing the old coats. Each service page explains how that plays out inside rooms, on siding, in kitchens and in commercial spaces, and the interior page links the federal rule in full.',
        'When you request an estimate, mention the approximate build year. It changes the containment plan, the cleanup and sometimes the schedule, so a vague answer here leads to a vague quote.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Lake Boon, the Refuge and What Water Does to Paint',
      paragraphs: [
        'Water shapes Stow more than most MetroWest towns. Lake Boon sits on the Hudson line, the Assabet River National Wildlife Refuge covers a share of the town, and wooded wet ground is common. For painting, that means shaded walls that dry slowly, mildew on north faces, damp closets and bathrooms in cottages and a longer wait between washing and priming.',
        'It also means the town’s Conservation Commission may have a say when work near wetlands goes beyond simple repainting, such as staging, regrading or removing vegetation. Check with the town before work that touches the ground near water.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting Projects in Stow',
      items: [
        { title: 'Stow winter stretch for indoor work', text: 'Interiors, cabinets and planning.' },
        { title: 'April and May', text: 'Start exteriors once walls dry.' },
        { title: 'Stow midsummer, lake season and long days', text: 'Prime time for exteriors and lake cottages.' },
        { title: 'Stow autumn, before the first hard frost', text: 'Last exterior window and indoor work before the holidays.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire Any Painter in Stow',
      items: [
        'Ask about lead-safe certification if the building predates 1978.',
        'Get the scope in writing, including prep and number of coats.',
        'Ask how shade and moisture on your lot affect the plan.',
        'Confirm who moves furniture and protects floors.',
        'Check any lease or condominium rules on colors.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Stow, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting, all requested through the online estimate form.',
    },
    {
      q: 'How do I request a painting estimate in Stow?',
      a: 'Use the form on the contact page. Include the type of project, the age of the building and any problem areas.',
    },
    {
      q: 'Does an older Stow house need different preparation?',
      a: 'Usually yes. Plaster, old layered paint and possible lead all change the prep, so the build year matters.',
    },
    {
      q: 'Is the best time to paint outside in Stow summer?',
      a: 'Late spring through early fall are the common windows, but shaded walls dry slowly, so watch the forecast and label limits.',
    },
    {
      q: 'Do you serve towns near Stow?',
      a: 'Mass Painters Pro serves Massachusetts, including nearby towns such as Hudson and Sudbury; see their pages for local detail.',
    },
  ],
  links: [
    { label: 'Interior painting in Stow', href: '/stow/interior-painting', note: 'Rooms, plaster and trim.' },
    { label: 'Exterior painting in Stow', href: '/stow/exterior-painting', note: 'Siding, shade and weather.' },
    { label: 'Cabinet refinishing in Stow', href: '/stow/cabinet-refinishing', note: 'Kitchens by era.' },
    { label: 'Commercial painting in Stow', href: '/stow/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Free estimate form', href: '/contact', note: 'Tell us about your project.' },
  ],
};

export const stowPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const stowHub: LocalPage = hub;
