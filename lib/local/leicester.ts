import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LEICESTER, MA.
 *
 * Sources actually opened:
 *  - epa.gov/lead/renovation-repair-and-painting-program (RRP rule; page lists
 *    Massachusetts among the states authorized to run their own RRP program).
 * Search-result facts only (not opened): villages Leicester Center, Cherry
 * Valley, Rochdale (Greenville now counted as part of Rochdale); mill housing
 * still standing in Rochdale; textile industry ended in 1991; Kettle Brook
 * reservoir system supplies Worcester. The MHC survey PDF, the town site and the
 * Blackstone Heritage Corridor page refused automated access, so no local
 * historic district rule is claimed anywhere below.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP program',
  rules: [
    'The RRP rule requires that anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, with employees trained in lead-safe work practices.',
    'It applies to all firms, including sole proprietorships.',
    'It generally does not cover homeowners working on their own pre-1978 home, but it does apply if part of the home is rented out or used as a childcare business.',
    'EPA recommends that homeowners hire a lead-safe certified contractor, and it lists Massachusetts among the states authorized to run their own version of the program.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP program',
  rules: [
    'EPA says about three-quarters of homes built in the United States before 1978 still contain some lead-based paint.',
    'Scraping or sanding an old exterior counts as work that disturbs painted surfaces, so paid exterior prep on a pre-1978 house falls under the rule.',
    'The rule applies to paid contractors of every size, including one-person firms.',
    'Massachusetts is on EPA’s list of states running their own authorized program, so ask any bidder which certification they hold.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'U.S. EPA lead-safe program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP program',
  rules: [
    'EPA states that the 1978 federal ban ended the sale of lead-based paint for homes, childcare facilities and preschools.',
    'Anyone who gets paid to disturb painted surfaces in a building from before that year has to be certified, so owners of older village houses should ask for proof.',
    'An owner doing their own work on the home they live in is generally outside the rule.',
  ],
};

const RRP_RENTAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP program',
  rules: [
    'Property management companies that do this kind of work must become lead-safe certified firms.',
    'The rule applies to homes built before 1978 that a homeowner rents out in whole or in part, so a landlord repainting an older apartment is not covered by the owner-occupant exception.',
    'Renovations in child-occupied facilities built before 1978 must be done only by lead-safe certified firms.',
  ],
};

export const leicesterProfile: CityProfile = {
  slug: 'leicester',
  county: 'Worcester County',
  zips: ['01524 (Leicester)', '01611 (Cherry Valley)', '01542 (Rochdale)'],
  areas: ['Leicester Center', 'Cherry Valley', 'Rochdale', 'Greenville (now counted with Rochdale)'],
  housing:
    'Leicester is a mill-village town. Cherry Valley and Rochdale grew around textile mills, and the mill housing built for workers still stands in Rochdale, so there are tight, older, multi-story houses beside the ranches, capes and colonials that make up most of the later housing. The town’s listed typical age is the 1960s to 1980s, with farmhouses scattered through the rural parts. A large share of the housing therefore predates 1978.',
  ground:
    'The Kettle Brook reservoir system in town supplies water to Worcester, and two lost villages, Mannville and Lakeside, were cleared to build it. Houses near reservoirs, brooks and mill ponds see more damp and shade, while hilltop and open farm lots take the wind and sun. Exact drainage varies lot to lot, so inspect each property.',
  landmarks: ['Leicester Town Common (Leicester Center)', 'Kettle Brook reservoirs', 'Cherry Valley and Rochdale mill buildings'],
  roads: ['Route 9 (Main Street)', 'Route 56'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'leicester/interior-painting',
  title: 'Interior Painting in Leicester, MA: Older Homes',
  description:
    'Interior painting for Leicester MA homes, from Rochdale mill houses to 1970s ranches: lead-safe prep, trim repair and room-by-room planning.',
  h1: 'Interior Painting for Leicester, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim in mill-village houses, farmhouses and ranches, with prep sized to what is actually under the old paint.',
  intro: [
    'Inside a Leicester house, the paint tells you which Leicester you live in. In Rochdale and Cherry Valley the houses grew up around textile mills, and many are older, narrow, multi-story homes with layers of enamel on the trim. Out on the rural roads you find farmhouses, and across the rest of town the capes, ranches and colonials that typical 1960s to 1980s building left behind.',
    'Those eras share one fact: a large share of Leicester housing was built before 1978. That makes the first question for any interior job not the color but what the existing paint is made of, and how the prep will be done around your family. The sections below are written for that reality.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Leicester Interior, Three Kinds of Prep',
      paragraphs: [
        'A mill-village house in Rochdale usually means plaster or old lath walls, tall narrow rooms, steep stairs and trim that has been repainted many times. The work there is less about rolling a wall and more about stabilizing surfaces: filling hairline plaster cracks, spot-priming stained patches and feathering edges where thick old enamel has chipped.',
        'A farmhouse brings uneven walls, wide-board floors you want protected and additions from different decades, each with different wall material. A ranch or cape from the 1960s through the 1980s is more regular: drywall, hollow-core doors, builder-grade trim, and often a popcorn or textured ceiling that deserves a decision before painting begins.',
        'A good estimate walks the whole house first and names what each room needs, instead of quoting one number per square foot of floor.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rooms: What the EPA Rule Says About Paid Painters',
      intro:
        'If your Leicester house predates 1978, the federal lead rule affects who should be sanding and scraping inside it. This is the official statement, from the page we opened.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'A Room Walked Through, From Furniture to Final Coat',
      intro: 'The order matters more than the brand of anything.',
      steps: [
        {
          title: 'Decide what stays and what is covered',
          desc: 'Furniture is moved to the room center and sheeted, floors get protection that does not slip, and vents and outlets are masked before a single scuff.',
        },
        {
          title: 'Test the surfaces you will disturb',
          desc: 'In an older house, ask how the painter handles chipping layers before sanding starts. Containment and wet methods keep dust inside the work area rather than in the next room.',
        },
        {
          title: 'Repair, then prime where repairs show',
          desc: 'Cracks, nail pops, water stains and bare spots get filled, sanded smooth and spot-primed so they do not flash through the finish coat.',
        },
        {
          title: 'Cut in and roll in a sequence',
          desc: 'Ceilings first, then walls, then trim, so drips land on surfaces not yet finished.',
        },
        {
          title: 'Second coat and walk-through',
          desc: 'A second coat evens out sheen. Look at it with daylight and with the lamps you really use, then list touch-ups before tape is pulled and furniture returns.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trim Problems Common in Older Leicester Houses',
      intro: 'Trim is where a mill-village or farmhouse interior shows its age first.',
      items: [
        {
          title: 'Thick enamel that chips at the edge',
          text: 'Many coats of old paint build up a ridge. Sanding it down to a smooth transition is slow, and it is also the step that creates dust in a pre-1978 home.',
        },
        {
          title: 'Doors that stick from paint buildup',
          text: 'Painted-over hinges and a swollen edge keep a door from closing. The fix is stripping the buildup at the edge, not another coat on top.',
        },
        {
          title: 'Window sashes painted shut',
          text: 'Old double-hung windows get sealed by paint at the stops. Freeing them carefully protects the glass and the sash cords.',
        },
        {
          title: 'Wide baseboards with caulk gaps',
          text: 'Older floors move, and the gap along tall base trim reopens each winter. Flexible caulk, not filler, goes in before the finish coat.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Ceiling and Wall Finishes by Room',
      intro: 'Sheen choices that tend to suit these homes. Treat it as a starting conversation, not a rule.',
      columns: ['Room', 'Walls', 'Ceiling', 'Trim and doors'],
      rows: [
        ['Kitchen', 'Satin or eggshell that wipes clean', 'Flat, stain-blocking in a cooking zone', 'Semi-gloss'],
        ['Bathroom', 'Satin with mildew resistance', 'Moisture-rated flat', 'Semi-gloss, well caulked'],
        ['Living room', 'Matte or eggshell to soften wall flaws', 'Flat', 'Satin for a quieter look'],
        ['Bedroom', 'Matte for a calm look', 'Flat', 'Satin or semi-gloss'],
        ['Stairwell and hall', 'Scrubbable eggshell for hand marks', 'Flat', 'Semi-gloss on rails and risers'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Indoors Around Central Massachusetts Weather',
      intro: 'Interiors are the one job you can schedule against the calendar, though the weather still plays a part.',
      items: [
        {
          title: 'Heated rooms in a Worcester County winter',
          text: 'Heated rooms are dry, so coats cure quickly, but opening windows for ventilation is harder. Plan fan use and short airing breaks.',
        },
        {
          title: 'Damp April and May in basements and baths',
          text: 'Damp weather slows drying in basements and bathrooms. Be patient with recoat times.',
        },
        {
          title: 'Open windows and humid July afternoons',
          text: 'Windows open helps fumes leave. Humid days can leave a tacky finish on trim, so watch the forecast.',
        },
        {
          title: 'Autumn bookings ahead of Thanksgiving guests',
          text: 'A popular window before the holidays. Book early if you want a finished house before guests arrive.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Say Yes to an Interior Painting Estimate in Leicester',
      items: [
        'Was the house built before 1978, and has the bidder said how it handles lead-safe work?',
        'Does the estimate list repairs by room, or only a total?',
        'Who moves furniture and who protects the floors?',
        'How many coats are included on walls, ceilings and trim?',
        'What happens to chipped trim and sticking windows?',
        'How are textured ceilings handled?',
        'Which rooms can stay in use while others are painted?',
        'What is the plan for touch-ups after the final walk-through?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Rochdale house is older. Do I have to worry about lead paint during interior painting?',
      a: 'Any house built before 1978 can have lead-based paint, and EPA says about three-quarters of those homes still do. Work that disturbs painted surfaces, such as sanding trim, needs lead-safe practices when a paid contractor does it. Ask the bidder directly how they handle it before you sign.',
    },
    {
      q: 'Can plaster walls in an older Leicester home be painted without replastering?',
      a: 'Usually yes. Hairline cracks are filled, loose areas secured or cut out and patched, and the wall is primed. Deep or widening cracks may point to movement or moisture, and those are worth understanding before any finish goes on.',
    },
    {
      q: 'Is it better to paint trim before or after the walls?',
      a: 'It depends on the finish. Many painters do ceilings, then walls, then trim, because cutting in trim edges is easy against a finished wall. Others do trim first when it needs heavy repair. Ask which sequence the bidder plans and why.',
    },
    {
      q: 'How do I keep dust out of the rest of the house during prep?',
      a: 'Ask about plastic barriers at doorways, floor protection, wet sanding or sanding with vacuum attachments, and end-of-day cleanup. In older houses, containment is the difference between a dusty week and a contained one.',
    },
    {
      q: 'Should I repaint the ceiling when I change the wall color?',
      a: 'Not always, but a fresh wall next to an old yellowed ceiling often looks wrong. Compare a sample of the ceiling against a white sheet of paper in daylight before deciding.',
    },
    {
      q: 'What can I do about a stain on the ceiling from an old leak?',
      a: 'Fix the leak first and let the area dry fully. Then use a stain-blocking primer before the finish coat, otherwise the mark comes back through.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Leicester',
      href: '/leicester/exterior-painting',
      note: 'Siding, trim and exposure for the outside of the same houses.',
    },
    {
      label: 'Cabinet refinishing in Leicester',
      href: '/leicester/cabinet-refinishing',
      note: 'Kitchens from the 1960s through the 1980s and what to do with their cabinets.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read for pre-1978 houses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'leicester/exterior-painting',
  title: 'Exterior House Painting in Leicester, MA',
  description:
    'Exterior painting in Leicester MA: scraping and priming old siding, farmhouse and mill-house trim, and picking a season window in Central Mass.',
  h1: 'Exterior Painting in Leicester, MA: Siding, Trim and Weather',
  lede:
    'How to repaint a farmhouse, a Cherry Valley mill house or a 1970s colonial so the finish holds up through a Worcester County winter.',
  intro: [
    'Exterior paint in Leicester has a lot to fight. Winters in this part of Worcester County mean repeated freezing and thawing, summers bring humid stretches, and many properties are rural, with long runs of siding in open sun or under dense trees. Houses near brooks, the Kettle Brook reservoirs or old mill ponds tend to stay damp and shaded, which is where mildew and peeling show up first.',
    'The other thing to know is age. With mill housing in Rochdale and Cherry Valley, farmhouses on the back roads and a big band of 1960s to 1980s construction, a large share of Leicester homes were built before 1978. Scraping an old exterior is exactly the work the federal lead rule is about, so the prep conversation matters as much as the paint.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on Leicester Houses',
      intro: 'These are the spots worth checking from the ground before you ask anyone to bid.',
      items: [
        {
          title: 'North walls and tree-shaded siding',
          text: 'Sun never dries them fully. Look for green film, dark streaks and paint lifting at the lower courses.',
        },
        {
          title: 'Sills and trim ends that hold water',
          text: 'Water sits on flat surfaces and wicks into end grain. Soft wood here needs repair or replacement before painting, not a thicker coat.',
        },
        {
          title: 'Fascia peeling below overflowing gutters',
          text: 'Overflow runs down the face and peels the paint below the gutter line.',
        },
        {
          title: 'Porches and steps',
          text: 'Horizontal surfaces take sun, rain and foot traffic. They need a floor-rated coating and ventilated framing.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping an Old Exterior: What the Federal Rule Covers',
      intro:
        'Most exterior prep on an older Leicester home means disturbing old paint. This is what EPA states on the page we opened.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'seasons',
      heading: 'Reading the Season Window for an Outdoor Job in Central Mass',
      intro: 'There is no single best month, but each season has a catch.',
      items: [
        {
          title: 'Late May start after the thaw',
          text: 'Once nights stay above the temperature on the paint label and the siding has dried out from the thaw, this is a strong start. Rain delays are normal.',
        },
        {
          title: 'Hot July sun on south and west walls',
          text: 'Long days help, but paint applied in direct hot sun can dry too fast. Crews often follow the shade around the house.',
        },
        {
          title: 'Leaf-turning weeks before the first hard frost',
          text: 'Cooler, lower humidity and steadier days make this a favorite. Book before the weather turns.',
        },
        {
          title: 'December through March',
          text: 'Exterior painting is generally off the table. Use the time for planning, color samples and booking.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Town and How They Take Paint',
      intro: 'What the surface is changes the prep.',
      columns: ['Siding', 'Typical house', 'Prep emphasis', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Farmhouses, mill houses, older capes', 'Scrape loose paint, sand edges, prime bare wood, caulk joints', 'Rot at lower courses'],
        ['Wood shingle', 'Capes and some colonials', 'Wash, spot-prime, work along the grain', 'Curling and split shingles'],
        ['Aluminum or vinyl', 'Re-sided ranches and colonials', 'Clean thoroughly; paint only when the product is rated for it', 'Fading and chalking'],
        ['T1-11 and plywood panels', '1970s and 1980s homes', 'Seal edges, repair delaminated spots', 'Water entering at panel bottoms'],
        ['Brick or masonry trim', 'Foundations, chimneys, steps', 'Mostly cleaning and sealing, not paint', 'Efflorescence'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Pressure Wash to Final Caulk Line on a Leicester House',
      steps: [
        {
          title: 'Walk the house and mark the wood that is soft',
          desc: 'Probe sills, corners and lower boards with a screwdriver. Rotted spots are marked for repair or replacement.',
        },
        {
          title: 'Wash gently and let it dry',
          desc: 'Low-pressure washing with a mildew cleaner removes dirt and growth. Painting before the wood dries traps moisture.',
        },
        {
          title: 'Scrape and sand, with containment where needed',
          desc: 'Loose paint goes. On a pre-1978 home, ask how debris is caught and cleaned up so it does not end up in the soil.',
        },
        {
          title: 'Prime bare wood and repairs',
          desc: 'Primer seals the wood so the topcoat does not soak in unevenly.',
        },
        {
          title: 'Caulk, then two finish coats',
          desc: 'Joints get flexible exterior caulk. Two coats of exterior paint, with attention to edges and end grain, finish the job.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Farmhouses, Mill Houses and Subdivision Colonials Age Differently',
      paragraphs: [
        'A farmhouse often has decades of paint, additions with different siding, and trim that has seen a lot of weather. The goal there is to stop moisture entry and bring a mismatched facade together, not to chase perfect smoothness.',
        'Houses built around the mills in Rochdale and Cherry Valley tend to sit close to the street and to each other. Scaffolding, ladders and drop cloths need a plan on a tight lot, as do neighbors’ cars and plantings.',
        'Newer colonials and capes are more regular, and the biggest wins are usually trim, shutters, doors and a careful caulk job. A fresh front door and trim on a sound house can change how the whole facade reads.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Anyone Bidding on Your Leicester Exterior',
      items: [
        'How will rotted wood be handled: repaired, replaced, or painted over?',
        'What lead-safe certification does the firm hold if the house predates 1978?',
        'What is the washing and drying plan before painting?',
        'How many coats, and is primer included on bare wood?',
        'How is the lawn, landscaping and driveway protected?',
        'What happens when rain interrupts a day?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should a house in Leicester be repainted outside?',
      a: 'It depends on exposure, siding and the last job’s prep. Shaded north walls fail sooner than sunny ones. Instead of a number of years, look for chalking, peeling, open caulk and soft trim, and plan work before bare wood is exposed.',
    },
    {
      q: 'Can I paint right after power washing?',
      a: 'Only once the surface is fully dry. Wood can hold moisture for a day or more depending on weather, and paint applied too early can blister or peel.',
    },
    {
      q: 'Is vinyl siding on my 1980s Leicester ranch paintable?',
      a: 'Sometimes. It needs proper cleaning and a paint formulated for vinyl, in a color not much darker than the original since dark colors can warp it. Ask the painter about the product and the color limit.',
    },
    {
      q: 'Do I need to be home while exterior work is done?',
      a: 'Not usually, but you should be reachable for decisions on rotted wood and color. Keep pets inside and move vehicles and outdoor furniture away from the house.',
    },
    {
      q: 'What causes paint to bubble on the south side of the house?',
      a: 'Blistering often comes from moisture trapped behind paint, or from painting in hot direct sun. A painter should test for moisture and adjust the schedule to the shade.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Leicester',
      href: '/leicester/interior-painting',
      note: 'The inside of the same older houses, with the same lead-safe questions.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product choice interacts with freeze-thaw cycles.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'The neighboring city, with denser triple-deckers and a different mix of siding.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Share photos and the age of your house through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'leicester/cabinet-refinishing',
  title: 'Kitchen Cabinet Refinishing in Leicester, MA',
  description:
    'Cabinet refinishing for Leicester MA kitchens: 1960s to 1980s oak and birch boxes, what prep and finish involve, and when replacing makes more sense.',
  h1: 'Cabinet Refinishing for Leicester Kitchens',
  lede:
    'A look at the kitchens common in town, from dark-stained oak to painted farmhouse cabinets, and how a refinish compares to replacing them.',
  intro: [
    'Many Leicester kitchens were built in the same decades that shaped most of the town’s housing, the 1960s through the 1980s. That usually means solid wood or veneered door frames, stained in a medium or dark tone, with a sturdy box behind them. The boxes were often built better than the finish on them has held up, which is why refinishing is such a common request.',
    'Older farmhouses and mill-village homes add a different version: layered painted cabinets, sometimes built in place, with drawer fronts that no longer close flat. Each situation calls for a different plan, and this page explains how to tell which one you have.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Three Options Differ',
      intro: 'The choice mostly depends on the condition of the boxes and what you want to change.',
      columns: ['Option', 'What changes', 'Keeps', 'Best when'],
      rows: [
        ['Refinish', 'Color and finish on existing doors and frames', 'All existing layout and hardware holes', 'Boxes are sound, layout works, you just want a new look'],
        ['Paint-grade swap of doors only',  'Doors only, frames repainted', 'Existing boxes and layout', 'Doors are fine in size but the frame needs a refresh'],
        ['Reface', 'New door fronts, veneered frames', 'Cabinet boxes', 'Doors are damaged beyond repair'],
        ['Replace', 'Everything', 'Nothing', 'Layout needs to change, or boxes are water-damaged'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Wear Looks Like on Cabinets From the 1970s and 1980s',
      items: [
        {
          title: 'Worn finish around pulls and the sink',
          text: 'Hands and water remove the clear coat first. The wood below turns dark and rough, which a good prep cleans and re-seals.',
        },
        {
          title: 'Grease film behind the stove',
          text: 'Years of cooking leave a film that paint will not stick to. Degreasing is the single most important prep step.',
        },
        {
          title: 'Open grain on oak',
          text: 'Oak has deep grain. A smooth painted look needs grain filler; leaving it shows the texture through the paint.',
        },
        {
          title: 'Sagging doors and loose hinges',
          text: 'Worn screw holes can be repaired so doors hang flat before they are painted.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens in Your Kitchen Over a Refinishing Job',
      intro: 'Where the work is done changes how disruptive it is.',
      steps: [
        {
          title: 'Number everything and remove the doors',
          desc: 'Doors, drawer fronts and hardware are labeled by location so they go back where they came from.',
        },
        {
          title: 'Degrease and scuff',
          desc: 'A strong cleaner removes the cooking film, then scuffing gives the primer something to grip.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dings, old hardware holes and open grain are filled and sanded flat.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'Stain-blocking, adhesion-focused primer keeps wood tannins from bleeding through light colors.',
        },
        {
          title: 'Spray or brush the finish in coats',
          desc: 'Thin coats with light sanding between give a harder, smoother result than one thick coat.',
        },
        {
          title: 'Cure before heavy use',
          desc: 'A finish that feels dry is not fully hard. Ask how long to go easy on the doors and drawers.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing a Color for a Smaller or Darker Leicester Kitchen',
      paragraphs: [
        'Kitchens in older Leicester homes are often smaller and closed off from the dining area, with limited natural light. White and soft off-whites reflect what light there is, and warm grays keep a white kitchen from feeling clinical. Deeper greens and blues on the lower cabinets with a lighter upper run make a small room read as designed rather than cramped.',
        'Look at samples on the cabinet itself, in morning and evening light. The same color changes with wall color, countertop tone and the bulbs in the fixture above.',
        'Sheen is the third decision. Satin or semi-gloss resists fingerprints and wipes clean near the stove, while a flat finish looks soft but marks easily. Most kitchens do best with a durable satin on doors and frames, and it is worth asking to see a sample door in the sheen proposed before the whole kitchen is sprayed.',
        'Hardware is the second decision. New pulls can hide old holes if they match the spacing; otherwise holes are filled and drilled fresh.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check These Before Deciding to Refinish Instead of Replace',
      items: [
        'Are the boxes solid and dry, with no swelling under the sink?',
        'Does the kitchen layout work for how you cook now?',
        'Are doors flat, or warped beyond easy repair?',
        'Do you want to keep existing hardware or change it?',
        'Is the cabinet material wood, laminate or thermofoil? Thermofoil often fails to hold paint.',
        'Can you live without the cabinet doors for a few days?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Does the Time of Year Matter for Cabinet Work?',
      intro: 'It matters less than outdoors, but not zero.',
      items: [
        {
          title: 'Closed-up kitchens in January',
          text: 'Closed windows make fume control harder, and cold rooms slow curing. Keep the house heated.',
        },
        {
          title: 'Shoulder-season cabinet jobs',
          text: 'Moderate temperatures and open windows are the easy conditions for solvent and waterborne finishes.',
        },
        {
          title: 'Sticky August cure times',
          text: 'High humidity can slow cure and leave surfaces tacky. Air conditioning helps.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can dark oak cabinets in a Leicester ranch really be painted white?',
      a: 'Yes, but oak’s open grain shows through unless it is filled. Whether to fill or keep a textured look is a style decision, and it should be agreed before work starts.',
    },
    {
      q: 'Do I need to remove the cabinet boxes to refinish them?',
      a: 'No. Doors and drawer fronts come off, and the frames are finished in place with protection around counters, floors and appliances.',
    },
    {
      q: 'How can I tell if my cabinets are thermofoil?',
      a: 'Thermofoil is a vinyl skin over fiberboard that may peel at the edges, often near the stove. If you can lift a corner, it is probably not a good candidate for paint.',
    },
    {
      q: 'How well do refinished kitchen cabinets resist chipping?',
      a: 'Any painted surface can chip at edges and around pulls. Proper prep, bonding primer and a hard topcoat reduce it, and the cure time after finishing matters.',
    },
    {
      q: 'Should I refinish cabinets before or after replacing countertops?',
      a: 'Usually after, because countertop work can scratch, chip and soil new cabinet finishes. If a backsplash is going in too, plan the order with the painter and installer.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader comparison of the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Leicester',
      href: '/leicester/interior-painting',
      note: 'Pairing a cabinet refinish with fresh kitchen walls and trim.',
    },
    {
      label: 'Cabinet refinishing in Grafton',
      href: '/grafton/cabinet-refinishing',
      note: 'A nearby town with a different mix of kitchen eras.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of your kitchen with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'leicester/commercial-painting',
  title: 'Commercial Painting in Leicester, MA',
  description:
    'Commercial painting in Leicester MA: storefronts on Route 9, former mill buildings, offices and rentals, with scheduling that keeps a business open.',
  h1: 'Commercial Painting for Leicester Businesses and Property Owners',
  lede:
    'Storefronts, offices, repurposed mill space and rental buildings, planned around opening hours, tenants and the building’s age.',
  intro: [
    'Business property in Leicester is a mix of road-facing storefronts along Route 9 and Route 56, small offices near the town center, and large older mill buildings in Cherry Valley and Rochdale, some of which have found new uses since the textile industry ended in 1991. A painting contractor sees a very different job in each.',
    'What they share is that the building cannot simply stop working. A shop wants to open on time, a tenant wants the hallway usable, and a landlord wants a result that lasts between turnovers. This page covers how a commercial job is usually planned.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Leicester',
      intro: 'Each calls for a different approach to access, surfaces and timing.',
      items: [
        {
          title: 'Route 9 and Route 56 storefronts',
          text: 'Street-facing signage, doors and trim take salt spray and sun. Exterior work depends on traffic, sidewalk access and weather.',
        },
        {
          title: 'Quiet offices and professional suites',
          text: 'Mostly drywall interiors where quiet, tidy work and an after-hours option matter most.',
        },
        {
          title: 'Converted and working mill buildings',
          text: 'Tall ceilings, brick, old timber and steel. These need lifts or scaffolding and a careful look at what coatings are already there.',
        },
        {
          title: 'Multi-unit and rental buildings',
          text: 'Hallways, stairwells and turnover units where the repaint must be quick and durable.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Job in a Building That Stays Open',
      steps: [
        {
          title: 'Walk the site with the person who knows the hours',
          desc: 'The owner or manager knows peak times, deliveries and which areas cannot close. The schedule is built from that, not from the painter’s convenience.',
        },
        {
          title: 'Split the building into zones',
          desc: 'Work is staged area by area so a restaurant dining room, a waiting area or a lobby is never out of service all at once.',
        },
        {
          title: 'Choose low-odor products where people stay',
          desc: 'Ask which products are planned for occupied space and how air is managed.',
        },
        {
          title: 'Work off-hours where it counts',
          desc: 'Evenings, overnight or weekend starts protect retail traffic. Ask whether that is included or priced separately.',
        },
        {
          title: 'Close out with a punch list',
          desc: 'Walk the finished zones with the manager and list touch-ups before the next zone starts.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Landlords and Older Rental Space: the Federal Lead Rule',
      intro:
        'If the building was built before 1978 and includes housing or a childcare space, paint prep is regulated work. This is what EPA states on the page we opened.',
      permit: RRP_RENTAL,
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Surface in a Commercial Building',
      columns: ['Surface', 'Common coating', 'Why', 'Consider'],
      rows: [
        ['Office drywall', 'Low-odor acrylic, eggshell', 'Quick return to use, washable', 'Touch-up supply in the same batch'],
        ['Hallways and stairwells', 'Scrubbable semi-gloss or satin', 'Hand marks and carts', 'Corner guards'],
        ['Metal doors and rails', 'Direct-to-metal enamel', 'Rust control and durability', 'Rust treatment first'],
        ['Exterior storefront trim', 'Exterior acrylic', 'Flexes with temperature swings', 'Winter salt on lower sections'],
        ['Warehouse or mill floors', 'Epoxy or floor-rated coating', 'Forklift and foot traffic', 'Concrete moisture and prep'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Mill Buildings Are Their Own Category',
      paragraphs: [
        'Cherry Valley and Rochdale grew around textile mills, and some of those buildings and the housing beside them remain. A mill space has features a standard office does not: brick walls that may be painted or raw, wide plank or concrete floors, exposed timber and steel, and ceilings high enough to need a lift. Before anyone quotes, ask for a walk-through that includes the ceiling, any peeling areas and the condition of the brick.',
        'Surfaces that were coated decades ago can hide surprises. Ask how an unknown old coating will be tested and what the plan is if prep turns up something that changes the scope. A clear change-order process in writing protects both sides.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around the Retail Year and the Weather',
      items: [
        {
          title: 'Storefront exteriors, May to October',
          text: 'Late spring through early fall is the realistic window for storefront exteriors in Central Mass.',
        },
        {
          title: 'Interiors during slow winter weeks',
          text: 'Winter is a common time for interiors, when many businesses see slower periods.',
        },
        {
          title: 'Your own busiest weeks',
          text: 'Most retail owners avoid the weeks before major holidays. Plan ahead around the busy weeks of your own trade.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in Writing Before a Commercial Painting Job Begins',
      items: [
        'Working hours and any after-hours requirements.',
        'Which areas will be unavailable and when.',
        'Products planned for occupied spaces and their odor level.',
        'Who protects fixtures, inventory and equipment.',
        'Access for ladders, lifts and scaffolding.',
        'How waste, rags and used containers will be handled.',
        'Touch-up procedure after final inspection.',
        'Who signs off each zone, and what happens if a finished area is damaged by other trades.',
        'Where paint and materials are stored overnight so they stay out of customer and tenant areas.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Leicester shop stay open while it is being painted?',
      a: 'Often yes, with zoned work, low-odor products and off-hours work for the busiest areas. Some jobs, like floors, need a closure, so ask what the plan is for each area.',
    },
    {
      q: 'Who is responsible for lead paint rules in a pre-1978 rental building?',
      a: 'EPA says the RRP rule covers paid work in homes and childcare facilities built before 1978, and that property management companies doing this work must be lead-safe certified. A landlord should ask any bidder about certification.',
    },
    {
      q: 'Can a former mill space be painted like a regular office?',
      a: 'It needs different prep. Brick, old timber and steel carry earlier coatings, and tall ceilings call for lifts or scaffolding. A site walk is essential before pricing.',
    },
    {
      q: 'How do I keep my business signage looking good after repainting trim?',
      a: 'Ask the painter to mask, remove or protect signs and lights before work and to repaint trim edges carefully around them.',
    },
    {
      q: 'What should a landlord do about repainting between tenants?',
      a: 'Keep a consistent neutral color so touch-ups match, and photograph the unit before and after. A scrubbable finish saves repainting costs between turnovers.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General advice for scheduling and choosing coatings.',
    },
    {
      label: 'Exterior painting in Leicester',
      href: '/leicester/exterior-painting',
      note: 'How weather and siding affect the outside of a building.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The larger business market next door.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'leicester',
  title: 'Painters in Leicester, MA: Interior to Commercial',
  description:
    'Painting in Leicester MA across Leicester Center, Cherry Valley and Rochdale: interior, exterior, cabinet refinishing and commercial work explained.',
  h1: 'Painting in Leicester, Massachusetts',
  lede:
    'A town guide to painting in Leicester, from mill-village houses and farmhouses to Route 9 storefronts, with links to each service.',
  intro: [
    'Leicester sits in Worcester County and is made up of several villages: Leicester Center, Cherry Valley and Rochdale, with Greenville now counted as part of Rochdale. Its history is tied to textile mills, and mill buildings and worker housing are still part of the landscape. Two former villages, Mannville and Lakeside, were cleared to build the Kettle Brook reservoirs that supply Worcester.',
    'That history shapes painting here. Older houses mean careful prep, rural lots mean a lot of exterior to cover, and a mix of storefronts and mill buildings means commercial work is rarely identical. Mass Painters Pro offers four services in town; this page helps you pick the right one and know what to ask.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Town Built in Villages',
      paragraphs: [
        'Most Leicester addresses fall into one of three types. Mill-village homes in Cherry Valley and Rochdale tend to be older and close together. Farmhouses and rural properties sit on larger lots with long runs of siding. The rest are the capes, ranches and colonials from the 1960s through the 1980s.',
        'Villages also change how a job runs day to day. On a narrow Cherry Valley or Rochdale street, parking for a crew and a ladder plan matter. On a rural road, long driveways and open yards make access easy but put more siding in the weather. In Leicester Center, a house near the Town Common may have neighbors close enough that noise and hours deserve a conversation.',
        'Each type has its own typical painting questions: lead-safe prep on older homes, weather exposure on rural properties, and kitchen and trim updates on mid-century interiors. The four service pages below take those questions one at a time.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Choose the Service That Matches Your Leicester Project',
      items: [
        {
          title: 'Walls, ceilings and stairwells',
          text: 'For walls, ceilings, stairwells and woodwork. See interior painting for older-home prep.',
        },
        {
          title: 'Clapboard, shingles and porch floors',
          text: 'For weathered paint outdoors. See exterior painting for seasons and siding types.',
        },
        {
          title: 'Dated or worn kitchens',
          text: 'For good boxes with tired finishes. See cabinet refinishing for refinish versus replace.',
        },
        {
          title: 'Shops, offices and rentals',
          text: 'For occupied space and older building types. See commercial painting for scheduling.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule Applies to Much of Leicester’s Older Housing',
      intro: 'Because so many local homes predate 1978, this one is worth knowing before you hire.',
      permit: RRP_HUB,
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting in Leicester',
      items: [
        {
          title: 'April and May planning',
          text: 'Start planning exteriors as the ground dries and book interior work for damp weeks.',
        },
        {
          title: 'June through August outdoors',
          text: 'Prime outdoor time, with attention to heat and humidity.',
        },
        {
          title: 'Autumn before the first freeze',
          text: 'A strong exterior window and the busiest booking time before winter.',
        },
        {
          title: 'Indoor and commercial work in winter',
          text: 'Interior projects, cabinets and commercial work in slower seasons.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Sets Leicester Jobs Apart From Big-City Ones',
      paragraphs: [
        'A small town changes the logistics more than the paint. Lots run larger, jobs often sit on rural roads, and the same household may want an exterior, a kitchen and a hallway done in one season. The useful step is sequencing: outdoor work in good weather, indoor work and cabinets when the weather turns.',
        'It also means the building itself is the best guide. Tell us how old it is, what has been painted before and what bothers you most, and the estimate can be written around that instead of a generic scope.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Painting Project Started in Town',
      steps: [
        {
          title: 'Describe the property',
          desc: 'Use the online form to share the address area, house age, rooms or surfaces and photos.',
        },
        {
          title: 'Talk through the scope',
          desc: 'Cover what needs repair, what stays, and the finish you want.',
        },
        {
          title: 'Review the written estimate',
          desc: 'Compare scope, prep, coats and lead-safe handling line by line.',
        },
        {
          title: 'Schedule around your life',
          desc: 'Work with the season and your household or business hours.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions That Apply to Any Painting Job in Leicester',
      items: [
        'How old is the building, and how will prep be handled if it predates 1978?',
        'Which surfaces need repair first?',
        'What is included in the number: prep, primer, coats and cleanup?',
        'How is the property protected during work?',
        'What does the finish need to withstand: kids, weather, customers?',
        'Does the estimate name each surface, so a farmhouse porch and a front hall are not priced as one lump?',
        'Who is your point of contact on site, and how are changes agreed in writing?',
        'What happens to furniture, landscaping and neighbors’ access while work is underway?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What villages does a Leicester painting project usually cover?',
      a: 'Leicester Center, Cherry Valley and Rochdale are the main villages, and Greenville is now counted with Rochdale. Tell us the part of town in the form so access and house age can be considered.',
    },
    {
      q: 'Are older Rochdale and Cherry Valley houses harder to paint?',
      a: 'They often take more prep, since layers of old paint, plaster and tight lots add work. The painting itself is the easy part; the preparation is where an older house costs time.',
    },
    {
      q: 'Does Mass Painters Pro serve businesses in Leicester too?',
      a: 'Yes. Commercial painting is one of the four services, covering storefronts, offices and larger buildings, with scheduling planned around operating hours.',
    },
    {
      q: 'How do I request an estimate for a Leicester property?',
      a: 'Use the online form on the contact page. Describe the property, the services you want and send photos if you can.',
    },
    {
      q: 'Which service should I start with if I want my whole house refreshed?',
      a: 'Many owners begin with the exterior in good weather and move indoors in winter. List everything in the form so the work can be sequenced sensibly.',
    },
  ],
  links: [
    { label: 'Interior painting in Leicester', href: '/leicester/interior-painting', note: 'Walls, trim and lead-safe prep indoors.' },
    { label: 'Exterior painting in Leicester', href: '/leicester/exterior-painting', note: 'Siding, trim and weather.' },
    { label: 'Cabinet refinishing in Leicester', href: '/leicester/cabinet-refinishing', note: 'Kitchen refinishing choices.' },
    { label: 'Commercial painting in Leicester', href: '/leicester/commercial-painting', note: 'Storefronts and mill buildings.' },
    { label: 'Painting in Worcester', href: '/worcester', note: 'The city next door.' },
  ],
};

export const leicesterPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const leicesterHub: LocalPage = hub;
