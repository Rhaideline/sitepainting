import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * FRANKLIN, MA.
 *
 * Sources opened or read for this file:
 *  - Wikipedia, Franklin, Massachusetts: ZIP 02038, settled 1660, incorporated 1778,
 *    Ray Memorial Library dedicated 1904 (home of the Franklin Public Library),
 *    Red Brick School (building 1833), far southwestern corner in the Blackstone watershed
 *  - National Register: Franklin Common Historic District (listed March 31, 2005,
 *    74 contributing buildings; around the Town Common, bounded by High Street,
 *    Union Street, Church Square and Main Street); Dean Junior College Historic
 *    District (listed 1975), just south of it, next to the commercial center
 *  - EPA Renovation, Repair and Painting Program: epa.gov/lead/renovation-repair-and-painting-program
 *    (opened)
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained in lead-safe work practices.',
    'EPA says this includes all firms, even sole proprietorships, and that a firm cannot advertise or perform covered renovation work in a pre-1978 home without firm certification.',
    'Before work starts, the firm has to give the owner or occupant EPA’s “Renovate Right” lead hazard pamphlet and document that it did.',
    'Work practices include containing the work area, no open-flame burning, no power sanding without HEPA exhaust control, and a cleanup followed by a verification step.',
  ],
};

export const franklinProfile: CityProfile = {
  slug: 'franklin',
  county: 'Norfolk County',
  zips: ['02038'],
  areas: ['Downtown Franklin', 'Franklin Town Common area', 'Dean College campus area', 'Forge Park'],
  housing:
    'Franklin was settled in 1660 and incorporated in 1778, so the town has a genuine old core: the Franklin Common Historic District around the Town Common holds 74 contributing buildings, and the Red Brick School dates to 1833. Around that core, the town’s own data points to a typical home age of the 1980s through the 2000s, with Colonials, Contemporaries, Cape Cods and newer construction. In practice that means three paint situations: pre-1978 houses near downtown with old oil-based layers, 1980s–1990s builder-grade Colonials, and recent builds with factory-primed trim and fiber-cement or vinyl siding.',
  ground:
    'Franklin sits in Norfolk County about midway between Boston and Providence. Its far southwestern corner drains toward the Blackstone River watershed. For a painter the practical effects are New England ones: damp shaded lots next to wetlands and wooded streets grow mildew on north walls, freeze-thaw cycles open hairline cracks at trim joints, and the exposed west and south faces of open subdivision lots take the most UV and weathering.',
  landmarks: [
    'Franklin Town Common and the Franklin Common Historic District (National Register, 2005)',
    'Ray Memorial Library (dedicated 1904), home of the Franklin Public Library',
    'Dean College and the Dean Junior College Historic District (National Register, 1975)',
    'Red Brick School (1833 building)',
    'Franklin/Dean College commuter rail station',
    'Forge Park/495 commuter rail station',
  ],
  roads: ['Interstate 495', 'Route 140', 'Route 1A', 'Union Street', 'Main Street', 'East Central Street'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'franklin/interior-painting',
  title: 'Interior Painting in Franklin, MA: Old Core, New Builds',
  description:
    'Interior painting in Franklin, MA: plaster and trim in homes near the Common, builder-grade Colonials, open-plan rooms and lead-safe prep before 1978.',
  h1: 'Interior Painting for Franklin Homes, From Downtown to the Subdivisions',
  lede:
    'Franklin houses range from 19th-century homes around the Common to Colonials from the 1980s and 2000s. Each needs a different kind of prep before paint goes on.',
  intro: [
    'Ask ten Franklin homeowners what they want painted and you will hear ten different problems. A house within walking distance of the Town Common may have plaster walls, thick trim and layers of old paint going back decades. A Colonial from the 1980s or 1990s usually has drywall, flat builder-grade paint and trim that has been touched up too many times. A recent build has big open rooms where the question is less about repair and more about color, sheen and where a wall should stop.',
    'Franklin was settled in 1660 and incorporated in 1778, and the Franklin Common Historic District alone holds 74 contributing buildings. The town’s own data lists a typical home age of the 1980s to 2000s. That mix is what shapes interior work here, and it is why one quote template does not fit every address in town.',
    'This page is about how interior painting actually goes in a Franklin house: what to look at before you pick colors, what the prep stage should include, and what to ask anyone who comes to estimate. When you are ready, you can request a free estimate through the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Franklin Interiors, Three Kinds of Prep',
      paragraphs: [
        'Older homes near downtown and the Common tend to have plaster over lath. Plaster that has been painted many times hides hairline cracks until a coat of fresh paint highlights them. The fix is not more paint. It is opening the crack, bridging it with the right patching material, priming the patch so it does not flash through, and only then painting. Skip that and the crack is back by the following winter, when the heating season dries the house out.',
        'Houses from the 1980s and 1990s, the bulk of what the town data describes, are mostly drywall. Their typical issues are nail pops, visible tape seams, paint that has gone chalky, and trim that was painted in a hurry with a different sheen than the walls. These jobs are mostly about surface correction: spot-priming, sanding the glossy trim so new paint bonds, and caulking gaps at baseboards and casings.',
        'Newer construction brings its own surprises. Tall two-story foyers, long stair walls and vaulted family rooms mean scaffolding or tall ladders, and that changes how a job is scheduled. Big white walls also show every roller lap and every patch, so the finish you pick and how it is applied matter more than in a small room.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Franklin Room Goes Through Before the Color Coat',
      intro: 'Whatever the age of the house, a durable interior job follows roughly the same order. These are the stages worth asking about.',
      steps: [
        {
          title: 'Walk-through and moisture check',
          desc: 'Look for stains on ceilings under bathrooms and roof valleys, and for peeling near windows. Paint over an active leak and it will fail; find the source first.',
        },
        {
          title: 'Furniture, floors and fixtures protected',
          desc: 'Floors, stair treads, built-ins and light fixtures get covered or masked. In an occupied home this is the difference between a tidy job and a week of dust.',
        },
        {
          title: 'Scrape, patch and sand',
          desc: 'Loose paint is removed, cracks and nail pops are filled, and glossy surfaces are scuffed. In a home built before 1978 this stage follows lead-safe work practices.',
        },
        {
          title: 'Spot prime, then caulk',
          desc: 'Patches and bare spots get primer so they dry at the same sheen as the rest. Caulk goes where trim meets wall, not where wood meets wood that needs to move.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top-down keeps drips off finished surfaces. Trim and doors come last, with a brush finish on profiles and a smooth roller on flat doors.',
        },
        {
          title: 'Final walk with a flashlight',
          desc: 'Side light across the wall shows missed spots and lap marks. Touch-ups happen before the tape is gone and the room is put back.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Franklin Homes: The Federal Lead-Safe Rule',
      intro:
        'If your house is older than 1978, which includes many homes close to the Common and downtown, the EPA rule below applies to anyone paid to disturb its paint. This is the official summary.',
      permit: { ...LEAD_RRP, rules: [LEAD_RRP.rules[0]] },
    },
    {
      kind: 'cards',
      heading: 'Franklin Interior Problems Worth Spotting Early',
      intro: 'These are the issues that most often change a quote or a color plan once someone looks closely.',
      items: [
        {
          title: 'Window sills that stick or flake',
          text: 'Painted shut sashes and friction surfaces in older homes are where the most paint dust is created. They deserve careful handling, not a quick sand.',
        },
        {
          title: 'Ceiling stains from ice dams',
          text: 'After a hard New England winter a faint brown ring on an upstairs ceiling is common. It needs a stain-blocking primer once the roof or insulation issue is fixed.',
        },
        {
          title: 'Mismatched sheens on trim',
          text: 'Trim touched up for years with leftover paint reads as patchy in daylight. A full repaint with consistent sheen fixes it better than another touch-up.',
        },
        {
          title: 'Dark walls that need two coats of primer',
          text: 'Deep reds and navies from a previous owner will bleed through a light color. Tinted primer saves a third finish coat.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Sheen to the Room You Actually Live In',
      intro: 'A quick guide to where each finish earns its place in a Franklin family home.',
      columns: ['Room', 'Finish that usually works', 'Why'],
      rows: [
        ['Open-plan living and dining', 'Matte or eggshell', 'Hides roller marks across big walls and wipes clean enough for everyday use.'],
        ['Kids’ rooms and hallways', 'Satin', 'Handles scuffs and crayon better than flat paint and is still soft to look at.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Steam and splatter need a surface that can be washed without burnishing.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Hard-wearing and easy to wipe, with a clear line against a flatter wall.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and hides small surface flaws.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Franklin Interior Painter',
      intro: 'Questions that tell you more than the price on the page.',
      items: [
        'Is the house built before 1978, and if so, will the work follow the EPA lead-safe rule?',
        'How will floors, stairs and furniture be protected in rooms we still use?',
        'What does the prep stage include: scraping, patching, priming, caulking?',
        'Will walls, ceilings and trim all be repainted, or only walls?',
        'How many coats are planned, and is a primer coat included over dark colors?',
        'Who finishes the touch-up walk-through, and when?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know if my Franklin house has lead paint inside?',
      a: 'Any home built before 1978 may. EPA notes lead-based paint was banned for homes that year. The only certain answer comes from testing by a qualified person, and painters working on older homes are required to follow lead-safe practices either way.',
    },
    {
      q: 'Can I paint over old oil-based trim in an older Franklin home?',
      a: 'Usually yes, once the surface is cleaned, scuffed and primed with a bonding primer. Painting latex directly over glossy oil trim without prep tends to peel at edges.',
    },
    {
      q: 'Should I repaint before listing my Franklin house for sale?',
      a: 'Neutral, consistent walls and clean trim photograph better and make rooms look larger. Fresh paint in the entry, kitchen and main bedroom gives the most visible change in listing photos.',
    },
    {
      q: 'What can I do about cracks that return in the plaster walls of an older home?',
      a: 'Seasonal movement reopens cracks that were only painted over. Cutting them open slightly, filling with flexible compound or tape, and priming before the finish coat holds much better.',
    },
    {
      q: 'Do I have to move out while the interior is painted?',
      a: 'Most families stay. Rooms are done in sequence, with ventilation and low-odor products as options. It helps to clear a room at a time and keep pets and young children away from active work areas.',
    },
  ],
  links: [
    { label: 'Exterior painting in Franklin', href: '/franklin/exterior-painting', note: 'Pairing inside and outside work in the same season.' },
    { label: 'Cabinet refinishing in Franklin', href: '/franklin/cabinet-refinishing', note: 'Refresh the kitchen while the house is already being prepped.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'A longer read on what pre-1978 paint means for a project.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the form to describe your rooms.' },
  ],
};

const exterior: LocalPage = {
  key: 'franklin/exterior-painting',
  title: 'Exterior Painting in Franklin, MA: Siding and Seasons',
  description:
    'Exterior house painting in Franklin, MA: wood, vinyl and fiber-cement siding, shaded and sunny exposures, freeze-thaw prep and the best paint windows.',
  h1: 'Exterior Painting Built Around Franklin’s Weather and Siding',
  lede:
    'Franklin houses face the same New England cycle of damp springs, hot summers and hard freezes. What peels first depends on siding type and which way a wall faces.',
  intro: [
    'Walk through Franklin and the exteriors tell you the age of the neighborhood. Clapboard houses with tall windows and decorative trim sit near the Town Common, where the National Register district covers 74 contributing buildings. Farther out, 1980s and 1990s Colonials wear stained cedar or vinyl, and newer houses mix fiber-cement boards with PVC trim.',
    'Paint fails differently on each of them. Wood clapboard cracks and cups where moisture gets behind it. Fiber-cement holds paint well but not if the caulk lines have opened. Trim, especially at window sills and the bottom of garage door casings, is where a lot of Franklin exteriors give up first.',
    'The notes below are about what actually decides a good exterior job in this town: reading the exposure of each wall, choosing prep that matches the siding, and knowing when the weather lets paint cure properly.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Franklin Painting Calendar, Month by Month',
      intro: 'Paint needs dry surfaces and a reasonable temperature to cure. These are general windows, and your own schedule should follow the forecast.',
      items: [
        { title: 'Spring dry-out, late April into May', text: 'Wood finally dries out after winter. A good time for washing and scraping, with painting starting once nights stop dropping near freezing.' },
        { title: 'Early summer sweet spot', text: 'Often the best balance of dry air and moderate heat. Book early, because everyone wants this window.' },
        { title: 'Midsummer heat, shade-chasing schedules', text: 'Hot walls dry paint too fast. Crews follow the shade around the house, working west and south faces in the morning.' },
        { title: 'Early fall, the second good window', text: 'Cooler, steady days and lower humidity suit paint very well. Leaves and early dew mean checking the morning surface moisture.' },
        { title: 'Dormant season: estimates and color picks', text: 'Exterior coatings are mostly off the table. This is the time for estimates, color decisions and interior projects.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'North Walls Grow Mildew, West Walls Burn',
      paragraphs: [
        'On a wooded Franklin lot, the north side of the house stays damp. Moss, green film and black mildew collect on siding and trim that never gets afternoon sun. Washing alone leaves spores in the grain, so it takes a cleaning solution and proper rinsing before any primer is applied.',
        'The opposite problem hits the west and south faces. Those walls take full sun, baking the paint film and chalking pigment away. Dark colors accelerate it. If a wall is already fading unevenly, choosing a lighter shade or a higher-quality finish can extend the time between repaints.',
        'Franklin’s far southwestern corner drains toward the Blackstone River watershed, and low spots near wetlands or ponds hold more humidity than hilltop streets do. If your yard is damp most of the year, expect to wash more often and make sure gutters and downspouts carry water away from the foundation.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Type by Siding Type: What Prep Franklin Houses Need',
      intro: 'The same gallon of paint behaves differently on each surface.',
      columns: ['Siding', 'Typical problem', 'Prep that matters', 'Repaint rhythm'],
      rows: [
        ['Wood clapboard', 'Peeling at lower courses, open joints, cupping', 'Scrape to sound paint, spot prime bare wood, back-prime replaced boards', 'Often shorter on south and west exposures'],
        ['Cedar shingles', 'Weathering, moss, uneven stain', 'Cleaning, drying time, stain or solid-color coating', 'Depends heavily on exposure and shade'],
        ['Vinyl siding', 'Chalking, faded color, mildew', 'Washing and compatible coating selection; avoid dark colors that warp panels', 'Rarely painted; only for fading'],
        ['Fiber-cement boards', 'Failing caulk at butt joints and corners', 'Replace failed caulk, prime cut edges, then paint', 'Long when caulk lines are kept up'],
        ['PVC and composite trim', 'Dirt, scuffing, mismatched color', 'Light sanding, bonding primer where needed, paint rated for the material', 'Long, but touch-ups show against newer boards'],
      ],
    },
    {
      kind: 'permit',
      heading: 'If Your Franklin House Predates 1978, Read This First',
      intro: 'Scraping and sanding exterior paint is exactly the work the federal lead-safe rule is written for, especially on older trim, porches and windows.',
      permit: { ...LEAD_RRP, rules: [LEAD_RRP.rules[3]] },
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Franklin Exterior Before Anyone Comes to Quote',
      intro: 'Ten minutes with a notepad gives you a better estimate conversation.',
      items: [
        'Press a screwdriver tip into the bottom of window sills and door casings; soft wood means rot, not just paint.',
        'Look for gutters that overflow and leave streaks on siding below.',
        'Note which sides stay green and damp and which sides are chalky.',
        'Check caulk at corners, window heads and where trim meets siding.',
        'Look at porches, steps and railings, which take weather from above and below.',
        'Take photos of every side so you can compare quotes on the same scope.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Repaint Typically Unfolds on a Franklin House',
      steps: [
        { title: 'Wash and let it dry', desc: 'Dirt, pollen and mildew come off first. A day or more of drying time before scraping is normal.' },
        { title: 'Repairs before paint', desc: 'Rotted trim, loose clapboard and failed caulk are replaced or repaired. Paint over rot only hides it for a season.' },
        { title: 'Scrape, sand and spot prime', desc: 'Loose film is removed and bare areas are primed. On older houses this follows lead-safe work practices.' },
        { title: 'Two finish coats on trim and siding', desc: 'Two coats of exterior-rated paint are usual for good coverage, with trim brushed and siding sprayed and back-brushed when the product allows.' },
        { title: 'Final inspection and cleanup', desc: 'Drop cloths, masking and paint chips are cleared, and the homeowner walks the house to approve the touch-ups.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Franklin house need exterior repainting?',
      a: 'It varies with siding, exposure and paint quality. Wood on sun-baked walls may need attention sooner than shaded fiber-cement. Fading, chalking or peeling at trim are the signs to watch.',
    },
    {
      q: 'Can exterior painting be done in October in Franklin?',
      a: 'Often yes, if daytime temperatures stay within the paint manufacturer’s range and surfaces are dry in the morning. Late-season dew and early frost can shorten the usable window.',
    },
    {
      q: 'Is it worth painting vinyl siding on a Franklin colonial?',
      a: 'Sometimes, when the color has faded unevenly. It needs a coating made for vinyl and a color no darker than the original, since dark paint absorbs heat and can warp panels.',
    },
    {
      q: 'What should I do about mildew on the north side of the house?',
      a: 'Clean with a mildew-killing solution and rinse thoroughly before priming. Trimming back shrubs and improving air flow slows its return.',
    },
    {
      q: 'Do I need permission to change my exterior color in Franklin?',
      a: 'For most homes, no. If your property sits inside the historic area around the Town Common or has an association, check with the town and any HOA before choosing colors.',
    },
  ],
  links: [
    { label: 'Interior painting in Franklin', href: '/franklin/interior-painting', note: 'Coordinate indoor and outdoor projects.' },
    { label: 'Franklin painting overview', href: '/franklin', note: 'All four services for the town in one place.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A deeper look at paint choices for freeze-thaw.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos of each side of the house.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'franklin/cabinet-refinishing',
  title: 'Cabinet Refinishing in Franklin, MA: Oak to Painted',
  description:
    'Cabinet refinishing in Franklin, MA for 1980s oak kitchens and 2000s builder cabinets: degreasing, priming, sprayed finishes and refinish vs replace.',
  h1: 'Kitchen Cabinet Refinishing for Franklin Homes',
  lede:
    'Many Franklin kitchens date from the 1980s through the 2000s. Solid boxes with tired finishes are good candidates to refinish rather than rip out.',
  intro: [
    'Franklin’s typical home age, in the town’s own data, runs from the 1980s to the 2000s. Kitchens from those decades often have honey oak or maple doors, cathedral panels, brass hinges and a finish worn thin around the handles and under the sink. The boxes are usually solid wood or plywood and have plenty of life left.',
    'That is the case for refinishing: keep the cabinet boxes, change the look. A well-done refinish replaces a yellowed varnish with a clean painted or stained surface and avoids the cost, mess and weeks without a kitchen that come with tearing everything out.',
    'It only works when the prep is serious. Kitchen cabinets collect cooking grease, hand oils and cleaning residue, and paint will not hold on those. The rest of this page explains how finishing is done, when refinishing is the wrong call, and what to ask first.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Franklin Kitchen Decision Table',
      intro: 'Three paths, three very different disruptions to the household.',
      columns: ['Option', 'Best when', 'What changes', 'Watch out for'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are sound and the layout works', 'Door and drawer fronts and frames get a new finish', 'Grease left on the wood, which causes peeling'],
        ['Reface', 'You want a new door style on solid boxes', 'New doors and veneers on frames', 'Cost approaches new cabinets in a larger kitchen'],
        ['Replace', 'Layout is wrong or boxes are damaged or swollen', 'Everything, including counters in many cases', 'Longest disruption and highest cost'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Franklin Kitchens From Each Era Usually Hide',
      intro: 'The age of the house tells you what to expect behind the doors.',
      items: [
        { title: '1980s oak with raised panels', text: 'Open grain and deep panel profiles need grain filler for a smooth painted look and a brush for the detail.' },
        { title: '1990s maple or thermofoil', text: 'Thermofoil peels and cannot be painted reliably. Check before planning a color change.' },
        { title: '2000s builder cabinets', text: 'Often MDF fronts with painted or laminate finishes. They take paint well if primed with a bonding primer.' },
        { title: 'Older kitchens near downtown', text: 'Sometimes custom or site-built cabinets with many layers of paint. They need careful testing before sanding in a pre-1978 home.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Greasy Doors to a Sprayed Finish, Stage by Stage',
      steps: [
        { title: 'Label and remove doors and hardware', desc: 'Every door and drawer is numbered so it returns to the same opening. Hinges and pulls are kept together.' },
        { title: 'Degrease twice', desc: 'A strong cleaner goes on first, then a rinse. This is the stage most failed paint jobs skip.' },
        { title: 'Sand, fill and caulk', desc: 'The surface is scuffed for adhesion, dents are filled and gaps at face frames are caulked.' },
        { title: 'Prime with a bonding primer', desc: 'Primer locks stains and tannins and gives the topcoat something to hold on to.' },
        { title: 'Spray the topcoats', desc: 'A hard-wearing cabinet enamel is applied in thin coats with drying time between them for a smooth, durable film.' },
        { title: 'Cure, reinstall and adjust', desc: 'Doors are rehung after the finish has set enough to handle. Hinges are adjusted so reveals line up.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Through It: Where Franklin Families Cook During Cabinet Work',
      paragraphs: [
        'Plan for the kitchen to be partly out of service for several days. Doors typically leave the house for finishing or are sprayed in a protected area, while the frames are finished in place with masking around counters and floors. Keep the microwave, a coffee maker and a few dishes in another room.',
        'Cure time matters as much as the work. A cabinet finish can feel dry long before it is hard, and early use leaves marks. Ask how long to wait before loading shelves, using the dishwasher near freshly finished frames and cleaning with household products.',
        'Hardware is a cheap upgrade that changes the whole kitchen. If your 1990s house has pulls drilled in a spot that does not match modern handles, plan for filling old holes, or choose pulls that cover the old pattern.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Before You Commit to Refinishing',
      items: [
        'Are my doors solid wood, MDF, laminate or thermofoil?',
        'Will the doors be sprayed, and where, so dust stays off the finish?',
        'What cleaner and primer are used, and are they made for cabinets?',
        'How are the inside edges and the cabinet interiors handled?',
        'What is the cure time before normal use?',
        'If the house predates 1978, will old layers be tested and handled lead-safe?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Franklin Kitchens and the Lead-Safe Rule',
      intro: 'Sanding old paint on cabinets in a pre-1978 home falls under the federal rule when a contractor is paid to do it.',
      permit: { ...LEAD_RRP, rules: [LEAD_RRP.rules[1]] },
    },
  ],
  faqs: [
    {
      q: 'Can honey oak cabinets in a Franklin colonial really be painted white?',
      a: 'Yes. The open grain shows through unless it is filled, so decide if you want a smooth look or a visible grain texture. Either works with proper priming.',
    },
    {
      q: 'Will refinished cabinet doors chip like a typical wall paint?',
      a: 'Cabinet-grade enamels are formulated to be much harder than wall paint, but any finish can chip at edges that take hits. Good prep and cure time matter more than the brand.',
    },
    {
      q: 'Is it cheaper to refinish than to buy new cabinets?',
      a: 'Generally refinishing costs a fraction of replacement, particularly when the layout works. Replacement makes sense when boxes are damaged or the arrangement needs to change.',
    },
    {
      q: 'What about thermofoil cabinets from the 2000s?',
      a: 'Thermofoil is a plastic-like skin over MDF and often peels. It can sometimes be removed and refinished, but results vary, so it is worth testing a door first.',
    },
    {
      q: 'Can bathroom vanities be refinished at the same time?',
      a: 'Usually yes. They face humidity and splashes, so moisture-resistant primer and a durable enamel matter even more than in a kitchen.',
    },
  ],
  links: [
    { label: 'Painted cabinets or new ones: a full comparison', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'Read before choosing refinish or replace.' },
    { label: 'Interior painting in Franklin', href: '/franklin/interior-painting', note: 'Match wall color to the new cabinet finish.' },
    { label: 'Franklin painting overview', href: '/franklin', note: 'See the full list of services.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us about your cabinets and layout.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'franklin/commercial-painting',
  title: 'Commercial Painting in Franklin, MA: Work Around Hours',
  description:
    'Commercial painting in Franklin, MA for downtown storefronts, Forge Park offices and industrial space: after-hours phasing and durable coatings.',
  h1: 'Commercial Painting for Franklin Businesses and Buildings',
  lede:
    'Downtown storefronts, office suites near the highway and light-industrial space all need paint, and none of them can afford to close for it.',
  intro: [
    'Franklin’s commercial map is spread out. The downtown around Main Street and Union Street mixes storefronts, restaurants and service businesses with the Town Common and Dean College nearby. Along Route 140 and Route 1A, retail and professional offices sit in strip plazas and stand-alone buildings. Forge Park, by the commuter rail station, is the town’s industrial and office area, close to Interstate 495.',
    'A painting contractor in those places has to solve a scheduling problem before a coating problem. Customers still walk into the shop, staff still work in the suite, and a warehouse still ships. A good plan decides what gets painted when, who is told, and how the space is handed back.',
    'This page covers how commercial work is typically structured, which building types need which coatings, and what a property manager or owner in Franklin should settle in writing before anyone picks up a roller.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Working Franklin Business Without Stopping It',
      paragraphs: [
        'The first decision is when the space is empty. Restaurants and retail often paint at night or on their slowest day, while offices may take weekends. In a medical or professional suite, the work can be divided by room so only one area is out of service at a time.',
        'The second is air. Low-odor and low-VOC products are common choices where employees and customers share the space. Fans, air scrubbers and sealed-off work zones keep fumes and dust away from open areas.',
        'The third is hand-back. Furniture goes back only when the coating is dry enough to touch without leaving marks, and the contractor and manager walk the space together with a punch list. Agreeing on that walk in advance avoids disputes about what counts as finished.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Franklin Commercial Painting Actually Happens',
      intro: 'Different building types, different coatings.',
      items: [
        { title: 'Main Street and Union Street storefronts', text: 'Older masonry and wood-front buildings need exterior prep, sign-area masking and colors that suit a historic setting. Check any landlord rules.' },
        { title: 'Route 140 and Route 1A retail and offices', text: 'Plaza units want fast turnovers between tenants, with consistent colors across a shared facade.' },
        { title: 'Forge Park industrial and office space', text: 'Warehouses and light-industrial interiors need floor, wall and steel coatings that can handle forklifts and washdown.' },
        { title: 'Dining and food service', text: 'Walls near cooking take steam and grease. Washable, scrubbable coatings and quick turnaround are priorities.' },
        { title: 'Schools and campus buildings', text: 'Hallways and classrooms are best done during breaks, with durable finishes for heavy scuffing.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'A Commercial Job From Walk-Through to Reopening',
      steps: [
        { title: 'Site walk with the property manager', desc: 'Measure areas, note surface conditions and agree on working hours, access and parking.' },
        { title: 'Written scope and sequence', desc: 'The scope names every wall, ceiling, door and trim item, and which areas are done in which order.' },
        { title: 'Protect and phase', desc: 'Inventory, equipment and finished floors are covered. Areas are closed off while painting proceeds.' },
        { title: 'Prep to the coating spec', desc: 'Patching, cleaning, priming and any needed repairs are done before finish coats go on.' },
        { title: 'Apply coats in agreed windows', desc: 'Finish coats are timed around business hours, with drying time before reopening each area.' },
        { title: 'Punch list and reopening', desc: 'Touch-ups are completed on a joint walk before the space returns to normal use.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Franklin Commercial Surface',
      columns: ['Surface', 'Common pick', 'Why'],
      rows: [
        ['Office walls', 'Low-odor eggshell or matte', 'Cleans easily and keeps odor down in occupied space.'],
        ['Restaurant and kitchen walls', 'Washable satin or semi-gloss', 'Resists grease and frequent cleaning.'],
        ['Exterior storefront trim', 'Exterior acrylic with solid prep', 'Handles weather and sun without fast chalking.'],
        ['Warehouse floors', 'Epoxy or polyurethane floor coating', 'Stands up to traffic and can be cleaned.'],
        ['Metal doors and steel', 'Rust-inhibiting primer and enamel', 'Stops rust and tolerates impact and wear.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Franklin Property Manager Should Pin Down in Writing',
      items: [
        'Working hours, including nights, weekends and holiday blackout dates.',
        'Who notifies tenants or staff, and how far ahead.',
        'Areas being painted, and the coating and sheen for each.',
        'Protection for floors, inventory and fixtures during work.',
        'Odor and ventilation plan for occupied areas.',
        'Final walk-through and who signs off on completion.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Commercial and Mixed-Use Buildings: Lead-Safe Rules',
      intro: 'Some older Franklin buildings include residential units or childcare space, and the federal rule applies to those areas.',
      permit: { ...LEAD_RRP, rules: [LEAD_RRP.rules[2]] },
    },
  ],
  faqs: [
    {
      q: 'Can a Franklin business stay open while it is being painted?',
      a: 'Often yes. Work can be phased room by room or done after hours, depending on the space and the type of business. The plan should be settled before work begins.',
    },
    {
      q: 'What paint is best for a restaurant dining room?',
      a: 'A washable satin or similar finish handles cleaning and splatter well. Kitchen and prep areas usually need more durable, scrubbable coatings than the dining room.',
    },
    {
      q: 'How should I prepare my office before commercial painters arrive?',
      a: 'Clear desks and wall hangings, back up and cover electronics, and tell staff which areas will be closed. Painters typically move and cover large furniture.',
    },
    {
      q: 'Do commercial landlords in Franklin usually dictate paint colors?',
      a: 'Many leases specify approved colors or require landlord sign-off, especially for exterior and common areas. Check the lease before choosing.',
    },
    {
      q: 'Can warehouse floors in Forge Park be coated without shutting everything down?',
      a: 'Floors are often coated in sections so part of the space stays in use. Cure times are longer than for walls, so plan around when forklifts and pallets can return.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning guidance for owners and managers.' },
    { label: 'Exterior painting in Franklin', href: '/franklin/exterior-painting', note: 'Storefront and building exteriors.' },
    { label: 'Franklin painting overview', href: '/franklin', note: 'All Franklin services.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your building and schedule limits.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const franklinHub: LocalPage = {
  key: 'franklin',
  title: 'House Painters in Franklin, MA: Four Painting Services',
  description:
    'Painting in Franklin, MA, from homes near the Town Common to 1990s colonials and Forge Park businesses. Interior, exterior, cabinets and commercial.',
  h1: 'Painting in Franklin, Massachusetts: Match the Job to the Neighborhood',
  lede:
    'A town with a historic center, a college campus, two rail stations and decades of subdivisions has more than one kind of paint job.',
  intro: [
    'Franklin sits in Norfolk County and has been a town since 1778. Visitors know it for the Town Common and Dean College, while residents know it for commuting convenience along Interstate 495 and the Franklin rail line. Behind those postcard views are thousands of ordinary houses and storefronts that all need paint on their own schedules.',
    'Use this page as a starting map. It sorts Franklin painting into four services, explains which part of town tends to need which, and sends you to the detailed page for the one you care about. The online form is the way to ask for a free estimate.',
    'Franklin households also tend to plan around commutes, school calendars and weekend sports. That affects how a painting project is scheduled, which rooms are done first and when the house is quiet enough for fumes to clear. Raise those constraints early rather than after the estimate.',
    'Nothing here is a quote. It is a plain description of what the work involves and what to ask, so you arrive at the estimate conversation already knowing the questions.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Each Franklin Painting Service Fits',
      items: [
        { title: 'Rooms and trim indoors', text: 'Interior painting covers plaster walls in older houses, drywall in later ones and tall stair halls in new builds.' },
        { title: 'Siding, trim and porches outdoors', text: 'Exterior painting deals with clapboard, shingles, vinyl and fiber-cement under freeze-thaw and humidity.' },
        { title: 'Kitchens that still work', text: 'Cabinet refinishing suits solid boxes with worn oak or maple finishes, avoiding a full tear-out.' },
        { title: 'Storefronts, suites and loading docks', text: 'Commercial painting is planned around business hours, tenants and the building’s use.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Center, Newer Edges: Reading Franklin Street by Street',
      paragraphs: [
        'The older part of town gathers around the Common, Main Street and Union Street. Houses and buildings here have been repainted many times. That usually means careful scraping, more primer and a realistic look at trim before color ever comes up. Two National Register historic districts, one around the Common and one around Dean College, mark how much early building survives.',
        'Farther out, the town’s own housing data suggests a typical home built from the 1980s to the 2000s. Those houses are often Colonials and Contemporaries, and they come up for repaint, trim refresh and kitchen updates as their first finishes age.',
        'Commercial space is scattered: downtown storefronts, retail along Route 140 and Route 1A, and office and light-industrial buildings at Forge Park near the commuter rail stop.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Which Months Suit Which Franklin Painting Project',
      items: [
        { title: 'Deep winter for rooms and cabinets', text: 'Heated houses dry paint predictably, so interiors and cabinet work fit the coldest months.' },
        { title: 'Spring for prep', text: 'Siding dries out, gutters get checked and estimates for exterior work are collected.' },
        { title: 'Summer for shade-following crews', text: 'Exterior work moves around the house to stay out of direct sun on hot days.' },
        { title: 'Autumn for the second window', text: 'Drier air and steady temperatures make late September and early October good for finishing outside.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead Rule Behind Every Pre-1978 Franklin Estimate',
      intro: 'Houses and some commercial spaces older than 1978 may contain lead paint, so paid work on them has federal requirements.',
      permit: { ...LEAD_RRP, rules: ['EPA treats 1978 as the dividing line, so older Franklin buildings call for a lead-safe certified painter.'] },
    },
    {
      kind: 'checklist',
      heading: 'Before You Fill Out the Franklin Estimate Form',
      items: [
        'Roughly when was the building constructed, and is it older than 1978?',
        'Which rooms, sides of the house or commercial areas are involved?',
        'Do photos of the problem areas exist?',
        'Are there timing limits such as school breaks, move dates or business hours?',
        'Does an HOA, landlord or neighborhood rule affect color choices?',
        'What matters most: durability, appearance or speed?',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Franklin Painting Request Moves Forward',
      steps: [
        { title: 'Form submitted', desc: 'You describe the property and the work you have in mind.' },
        { title: 'Estimate visit', desc: 'Surfaces, access and prep needs are checked in person.' },
        { title: 'Scope in writing', desc: 'Areas, coats, materials and timing are put on paper before work begins.' },
        { title: 'Work and daily cleanup', desc: 'Painting follows the agreed order with protection and cleanup each day.' },
        { title: 'Sign-off walk', desc: 'You inspect the finished areas and any touch-ups are completed.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting can I request for a Franklin property?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own Franklin page with specifics.',
    },
    {
      q: 'Does painting near the Franklin Town Common need special approval?',
      a: 'National Register listing is mostly honorific. Check with the town and any association about local rules before choosing exterior colors.',
    },
    {
      q: 'What is the best season for exterior painting in Franklin?',
      a: 'Late spring through early fall, when surfaces are dry and temperatures are moderate. Interiors can be painted year-round.',
    },
    {
      q: 'How do I ask for a painting estimate in Franklin?',
      a: 'Use the online form and describe the building, the work you want and any timing limits.',
    },
    {
      q: 'Can I combine several painting services into one Franklin project?',
      a: 'Yes. Many owners pair exterior work in warm months with interior and cabinet work in winter to keep each job simple.',
    },
  ],
  links: [
    { label: 'Interior painting in Franklin', href: '/franklin/interior-painting', note: 'Plaster, drywall, trim and stair walls.' },
    { label: 'Exterior painting in Franklin', href: '/franklin/exterior-painting', note: 'Siding types and seasonal timing.' },
    { label: 'Cabinet refinishing in Franklin', href: '/franklin/cabinet-refinishing', note: 'Refinish or replace your kitchen cabinets.' },
    { label: 'Commercial painting in Franklin', href: '/franklin/commercial-painting', note: 'Downtown, retail and Forge Park.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};

export const franklinPages: LocalPage[] = [interior, exterior, cabinets, commercial];
