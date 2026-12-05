import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WEBSTER, MA — local content.
 *
 * Sources actually read for this file:
 *  - Wikipedia, Webster, Massachusetts (ZIP 01570, boundaries, Webster Lake,
 *    Indian Ranch, Bartlett High School, MAPFRE, Goya, St. Joseph Basilica)
 *  - National Park Service / NRIS: Main Street Historic District (listed 1982,
 *    1- to 3-story late 19th / early 20th century commercial buildings at
 *    175-299 Main Street) and Webster Municipal Buildings Historic District (2012)
 *  - Webster historic preservation plan and master plan summaries (webster-ma.gov):
 *    East, South and North Village mill complexes, Slater-era worker housing
 *  - MassDOT / Route 12 and Route 16 references (Route 12 meets Route 16 and
 *    Route 193 near the Connecticut line; I-395 Exit 2 and 3 on Route 16)
 *  - EPA Renovation, Repair and Painting program page (epa.gov), opened directly
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA states that anyone paid to perform work that disturbs paint in housing and child-occupied facilities built before 1978 must be certified in lead-safe work practices.',
    'The rule applies to every firm, including sole proprietors, and it covers rental housing: a landlord or property management company has to follow it when work disturbs paint.',
    'EPA says the rule does not generally apply to homeowners working on their own pre-1978 home, and it recommends that homeowners hire a lead-safe certified contractor.',
    'EPA lists Massachusetts among the states authorized to run their own program, so confirm the state-level requirements for your job before work starts.',
  ],
};

export const websterProfile: CityProfile = {
  slug: 'webster',
  county: 'Worcester County',
  zips: ['01570'],
  areas: ['Downtown Webster (Main Street)', 'East Village', 'South Village', 'North Village', 'Webster Lake shoreline'],
  housing:
    'Webster grew around Samuel Slater’s textile mills after the town was incorporated in 1832. The three mill villages (East, South and North) still hold rows of 19th and early 20th century worker housing, and the town’s own planning documents describe the residential neighborhoods around the mills as having kept their historic character. Newer ranches, capes and colonials fill the outer roads, and many lake lots are older cottages that have been winterized over the years.',
  ground:
    'The town sits at roughly 460 feet of elevation and about 14% of its area is water. Webster Lake (Lake Chaubunagungamaug) is the largest natural lake in Massachusetts, so lakefront and low lots deal with constant moisture, wind off open water and reflected summer sun, on top of ordinary New England freeze-thaw.',
  landmarks: [
    'Webster Lake (Lake Chaubunagungamaug)',
    'Indian Ranch',
    'Main Street Historic District (National Register, 1982)',
    'Webster Municipal Buildings Historic District (National Register, 2012)',
    'Cranston Print Works clock tower',
    'St. Joseph Basilica',
    'Bartlett High School',
  ],
  roads: ['Route 12 (Samuel Slater Memorial Highway)', 'Route 16 (East Main Street)', 'Route 193', 'I-395', 'Main Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'webster/interior-painting',
  title: 'Interior Painting in Webster, MA: Old Mill Homes',
  description:
    'Interior painting for Webster, MA homes: plaster walls, worn trim and lead-safe prep in pre-1978 mill-village houses. Request a free estimate online.',
  h1: 'Interior Painting for Webster, Massachusetts Homes',
  lede:
    'Room-by-room repainting for mill-village houses, lakeside cottages and newer ranches, with prep sized to the age of the walls.',
  intro: [
    'Walk through enough Webster houses and you notice that the walls tell you which part of town you are in. The three mill villages, East, South and North, still hold worker housing from the 19th and early 20th centuries, built when Samuel Slater’s company was growing the town. Those rooms often have plaster over lath, tall baseboards, several coats of old paint on the trim and ceilings that have been patched more than once. A newer ranch off one of the outer roads is a different job: drywall, flat doors and fewer surfaces to prepare.',
    'This page is about the inside of the house. It covers how painters approach plaster and drywall, why paint age matters under federal rules, what to expect when lake humidity gets into a room, and how to compare quotes. If you want the outside instead, the exterior page for Webster covers siding and trim in the weather.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Drywall and the Walls Webster Houses Actually Have',
      paragraphs: [
        'Plaster over lath is common in the older villages. It is hard and sound when it is in good shape, and it cracks in a pattern that tells you something: hairline map cracks usually mean old shrinkage, while a crack running from a window corner means the house has moved. Painters who treat both the same end up with cracks showing through again by the next winter. A proper repair opens the crack, bridges it with mesh or tape, skim coats it flush and primes the patch so it does not flash through the finish.',
        'Drywall rooms in the newer parts of town have their own habits. Nail pops from seasonal movement, taped seams that ridge under a gloss paint and rough textured ceilings all show up. A flat or matte finish hides most of it. A satin on a wall with imperfect seams does the opposite.',
        'Many Webster homes mix both. A 1900s two-family that was updated in the 1970s may have plaster in the front rooms, paneling over one wall and drywall in the kitchen addition. Ask any painter who walks the house to name the surface in each room before giving a number.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Paint in a Webster House: What the Federal Rule Says',
      intro:
        'Most mill-village houses were built long before 1978, which is the cutoff that matters. This is the rule a paid painter has to follow when sanding or scraping old paint.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'The Order a Careful Painter Works Through in an Older Webster Room',
      intro: 'Same sequence in every room, because skipping a step shows up in the finish.',
      steps: [
        {
          title: 'Test, then protect',
          desc: 'Old paint is treated as lead-bearing until a test says otherwise. Floors and furniture are covered, doorways are sealed with plastic and dry sanding is avoided in pre-1978 rooms.',
        },
        {
          title: 'Strip what is loose, not what is sound',
          desc: 'Peeling and alligatored paint comes off; tight old paint is scuffed and kept. Stripping down to bare wood everywhere adds cost and dust without improving the result.',
        },
        {
          title: 'Repair cracks, holes and failed caulk',
          desc: 'Plaster cracks are opened and bridged, nail holes filled, gaps between trim and wall caulked. This is the work that decides how the room looks in good raking light.',
        },
        {
          title: 'Spot-prime stains and bare spots',
          desc: 'Water marks, smoke stains and patched plaster get a stain-blocking primer first, so they do not bleed through two coats of finish.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working from the top down keeps drips off finished surfaces. Trim goes last so the sharpest lines are the final ones laid down.',
        },
        {
          title: 'Walk the room with the light on',
          desc: 'A last pass with a work light held low across the wall reveals missed spots while the painter is still on site.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Moisture Problems Specific to Lake and Low-Lying Webster Rooms',
      intro: 'Webster Lake covers a big share of the town, and water in the air and ground follows the shoreline.',
      items: [
        {
          title: 'Mildew in lakeside bathrooms',
          text: 'A bathroom with a weak fan and a window facing the water grows mildew on the ceiling every summer. Cleaning, a mildew-resistant primer and a fan that really vents outdoors matter more than the topcoat.',
        },
        {
          title: 'Basement walls that sweat',
          text: 'Cinder block and poured walls near the water table feel damp in July. Painting over that traps moisture and the paint blisters, so the source is handled before the walls are coated.',
        },
        {
          title: 'Seasonal cottages turned year-round',
          text: 'Older cottages were built for summer, and walls that now see winter heat and summer humidity swing more than they were designed for. Expect paint at the exterior corners to move first.',
        },
        {
          title: 'Window sills with recurring condensation',
          text: 'Sills under old single-pane glass stay wet through winter, and the paint lifts off wood that never fully dries. Fixing the glass or adding storm windows keeps the repaint in place.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Webster Rooms, by Surface',
      intro: 'A finish has to match the wall underneath it as well as the room’s use.',
      columns: ['Surface', 'Finish that usually works', 'Why', 'Watch for'],
      rows: [
        [
          'Original plaster in a mill-village parlor',
          'Matte or eggshell',
          'Soft sheen hides the slight waviness of hand-troweled plaster.',
          'Satin or semi-gloss will exaggerate every ripple.',
        ],
        [
          'Kitchen and bathroom walls',
          'Satin',
          'Wipes clean and tolerates steam better than flat.',
          'Poor ventilation defeats any finish; fix the fan first.',
        ],
        [
          'Wood trim and doors',
          'Semi-gloss or satin enamel',
          'Handles hands, scuffs and repeated cleaning.',
          'Gloss on rough trim highlights every dent; sand and fill first.',
        ],
        [
          'Ceilings with old stains',
          'Flat, after stain-blocking primer',
          'Flat does not glare under lamps and covers patches well.',
          'Skipping the primer lets brown rings return.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before a Painter Starts in Your Webster Home',
      intro: 'Questions worth putting in writing before the first drop cloth goes down.',
      items: [
        'Was the house built before 1978, and how will the painter handle lead-safe prep in rooms that will be sanded or scraped?',
        'Which rooms are plaster, which are drywall, and how will each be repaired?',
        'Are any rooms damp, stained or mildewed, and what is the plan for the cause rather than just the color?',
        'How many coats are quoted on walls, and is primer a separate line?',
        'Are trim, doors, closets and ceilings included, or only walls?',
        'Who moves and covers furniture, and what happens with rugs and floors?',
        'How does the painter handle a two-family where one unit stays occupied?',
        'What is the plan if hidden damage appears when old wallpaper or paneling comes off?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Should I worry about lead paint when repainting a house in Webster?',
      a: 'If the house was built before 1978, yes, and in the mill villages that describes a large share of homes. EPA’s rule says paid work that disturbs paint in pre-1978 housing must be done by a certified firm using lead-safe practices. Ask any painter how they will contain dust before they start.',
    },
    {
      q: 'Is it normal for plaster walls in an old Webster mill house to crack again after painting?',
      a: 'Hairline cracks can return if the repair only covered them with paint. Opening the crack, bridging it with mesh or tape and skim coating it greatly lowers the chance. A crack that keeps growing may point to structural movement and deserves a separate look.',
    },
    {
      q: 'Can interior paint hold up in a lakeside bathroom?',
      a: 'It can, if the moisture source is handled. A fan that vents outside, cleaning of existing mildew and a mildew-resistant primer and finish give paint a fair chance. Without ventilation, any finish will eventually spot.',
    },
    {
      q: 'Do I need to remove old wallpaper before painting in a Webster house?',
      a: 'Usually yes. Painting over wallpaper risks seams lifting and bubbles, and old paste can bleed. Several layers are common in older houses, and removal can reveal plaster repairs that need to be done before priming.',
    },
    {
      q: 'What can I do while a two-family home stays occupied during repainting?',
      a: 'Plan the work room by room or floor by floor, agree on access, and keep dust containment in place between work hours. Tell both households what the schedule is and which rooms will be unavailable on which days.',
    },
    {
      q: 'How do I know if my walls need primer before the first coat?',
      a: 'Bare plaster, fresh joint compound, stains and glossy old paint all need primer or a bonding coat. If the walls are clean, sound and the same sheen throughout, a premium paint may cover with fewer steps. A painter who inspects before quoting can say which applies.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Webster homes',
      href: '/webster/exterior-painting',
      note: 'The siding, trim and lake-weather side of the same house.',
    },
    {
      label: 'Cabinet refinishing in Webster',
      href: '/webster/cabinet-refinishing',
      note: 'If the kitchen is next on the list, refinishing can fit the same project.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'A larger city nearby, with a different mix of housing.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms and start the conversation.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'webster/exterior-painting',
  title: 'Exterior Painting in Webster, MA: Lake Weather',
  description:
    'Exterior house painting in Webster, MA: Webster Lake humidity, freeze-thaw, clapboard and vinyl, and the best months. Free estimate online.',
  h1: 'Exterior House Painting in Webster, Massachusetts',
  lede:
    'Siding, trim and porches painted for the damp air off Webster Lake, the freeze-thaw of Worcester County and the age of the house in front of you.',
  intro: [
    'Webster has an unusual amount of water for a town this size. Roughly 14% of its area is water, and Webster Lake, officially Lake Chaubunagungamaug, is the largest natural lake in Massachusetts. For a house within sight of the shore, that means damp mornings, wind coming across open water and sun reflecting off the surface onto south-facing walls in summer. For a house in one of the mill villages, it means the older problem: wood that has been repainted many times and holds moisture in its seams.',
    'An exterior repaint here is mostly about preparation and timing. Paint is the last and cheapest layer. What decides how long it lasts is whether rotted boards were replaced, whether old coatings were scraped back to sound edges and whether the weather on application days was dry enough for the paint to cure. This page walks through how that plays out in Webster, and it leaves the indoor side to the interior page.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Webster Lake Humidity Does to a Painted Wall',
      intro: 'Four patterns that turn up on houses near the water and in the low parts of town.',
      items: [
        {
          title: 'Mildew on the shaded north side',
          text: 'Walls that rarely dry out grow dark mildew in a single season. It is washed off with a cleaning solution before paint, because painting over it just gives it a fresh surface to grow on.',
        },
        {
          title: 'Blistering on morning-wet siding',
          text: 'Paint applied over boards that still hold moisture bubbles within a year. A moisture check before painting and a dry stretch of days help avoid it.',
        },
        {
          title: 'Chalking on sun-baked lakefront walls',
          text: 'South and west faces with open water in front take reflected glare, and the binder in the paint slowly breaks down into a powdery film. Washing and a quality exterior coat restore it.',
        },
        {
          title: 'Peeling on deck rails and dock-side posts',
          text: 'Horizontal surfaces collect water and ice. End grain and the tops of posts need primer and sealed joints, or they fail first.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Webster Painting Calendar, Month by Month',
      intro: 'Paint cures when it is dry and above a minimum temperature. Central Massachusetts gives a limited window.',
      items: [
        {
          title: 'Late April to May: wait out the wet ground',
          text: 'Washing, scraping and carpentry can start once the ground dries. Painting begins when nights stay above the temperature on the can and siding is dry in the morning.',
        },
        {
          title: 'June: the best weeks for lake houses',
          text: 'Dry air, long days and not yet the midsummer humidity. Booking for early summer tends to fill first.',
        },
        {
          title: 'July and August: watch dew and heat',
          text: 'Work follows the sun around the house so paint is not applied onto hot, direct-sun walls, and heavy morning dew near the water can delay a start.',
        },
        {
          title: 'September to mid-October: a second good window',
          text: 'Cooler, drier air suits curing. The limit is falling overnight temperatures and shorter drying time in the evening.',
        },
        {
          title: 'November to March: inspection and planning',
          text: 'Not a painting season outdoors. A good time to book estimates and decide on colors for spring.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Webster Siding Types and What Each One Needs',
      columns: ['Siding', 'Where it is common', 'Prep that matters', 'Typical risk'],
      rows: [
        [
          'Wood clapboard',
          'Mill-village houses and older lake cottages',
          'Scrape loose paint, replace rotted boards, sand to feather edges, prime bare wood.',
          'Moisture trapped by caulk in the wrong place, and lead in old coatings.',
        ],
        [
          'Wood shingle',
          'Older cottages and some capes',
          'Brush off dirt, treat mildew, prime bare spots, brush paint into the texture.',
          'Curling shingles take paint poorly.',
        ],
        [
          'Aluminum or vinyl over old wood',
          'Many 20th century conversions',
          'Clean with a mild solution; vinyl can be painted only in suitable colors.',
          'Dark colors on vinyl can warp it in direct sun.',
        ],
        [
          'Fiber cement and engineered wood',
          'Newer homes and additions',
          'Clean, spot prime cut edges, apply two coats of exterior paint.',
          'Unsealed cut edges absorb water.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting a Mill-Village House Without Making the Wood Worse',
      paragraphs: [
        'East, South and North Village grew up around the Slater mills, and many of the houses there are old enough to carry several generations of lead-bearing paint. Federal rules say that paid work disturbing paint in housing built before 1978 has to follow lead-safe practices, which means plastic ground cover, wet scraping, no open-flame or high-heat removal and a clean-up the dust cannot hide from. It adds time. It is also what keeps paint chips out of the yard and out of a child’s reach.',
        'The second issue is carpentry. A house that has been painted five times often has window sills, corner boards and porch skirting with soft spots that paint only hides. A screwdriver pressed into the wood reveals them in seconds. Those boards get cut out and replaced or patched with a proper wood filler before primer.',
        'The last issue is the paint itself. Thick old layers crack across the grain, and new paint over them follows the cracks within a year or two. Scraping back to firm edges and sanding the transitions makes the difference between a repaint that looks flat for a decade and one that looks mottled in two seasons.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Wash to Final Caulk on a Webster Exterior',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Soft washing removes dirt and mildew. Siding needs a full dry day or more before anything else is applied.',
        },
        {
          title: 'Inspect and mark repairs',
          desc: 'Soft wood, split trim and open joints get marked with tape so they are fixed and not painted over.',
        },
        {
          title: 'Scrape, sand and contain',
          desc: 'Loose paint comes off using lead-safe methods where the house predates 1978, with ground covers collecting debris.',
        },
        {
          title: 'Prime bare spots and repair',
          desc: 'Replaced wood and bare patches are primed the same day, because raw wood drinks moisture quickly.',
        },
        {
          title: 'Caulk selectively',
          desc: 'Gaps at trim and joints are sealed, but the bottom edge of clapboards is left open so moisture can escape.',
        },
        {
          title: 'Finish coats in the right order',
          desc: 'Siding first, then trim, then doors and railings. Two coats of exterior paint is the usual standard on repaints.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking an Exterior Painter in Webster',
      items: [
        'Is the house in a mill village or near the lake, and how does the quote account for humidity and shade?',
        'Was the house built before 1978, and how will lead-safe work practices be followed?',
        'Which boards and trim pieces are being replaced, and who does the carpentry?',
        'How will mildew be treated before painting?',
        'How many coats are quoted on siding and on trim?',
        'What temperature and dryness conditions will delay the work?',
        'How are plants, a dock-side deck or a lakefront patio protected?',
        'What gets painted that is not siding: gutters, shutters, soffits, porch floors?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint the outside of a house in Webster, MA?',
      a: 'Late spring into early summer and early fall tend to give the most reliable dry, mild days in central Massachusetts. Near Webster Lake, morning dew can push the start time later, so a flexible schedule helps.',
    },
    {
      q: 'Does living on Webster Lake change how often I should repaint?',
      a: 'Damp air, shade and reflected sun can age paint faster on some walls than others, so the north and shaded sides may need attention before the sunny ones. A yearly walk-around catches small failures before they spread.',
    },
    {
      q: 'Can vinyl siding on my Webster house be painted?',
      a: 'Often yes, with a cleaning and a paint formulated for vinyl, but dark colors can absorb heat and distort the panels. A color close to the original is the safer choice.',
    },
    {
      q: 'Why did the paint on my lakeside deck rails peel so quickly?',
      a: 'Horizontal surfaces and end grain hold water, then freeze. Without primer on bare wood and sealed joints, paint lifts. Repainting after proper sanding and priming gives it a better chance.',
    },
    {
      q: 'Do I need to cover my plants and dock area when the house is painted?',
      a: 'It is a reasonable thing to ask. Drop cloths, plant covers and masking of nearby surfaces are standard, and anything over the water needs extra care. Raise it when you request the estimate.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Webster',
      href: '/webster/interior-painting',
      note: 'Plaster, trim and moisture-prone rooms inside the same house.',
    },
    {
      label: 'Commercial painting in Webster',
      href: '/webster/commercial-painting',
      note: 'For storefronts and buildings along Main Street.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How climate affects the products worth considering.',
    },
    {
      label: 'Exterior painting in Grafton',
      href: '/grafton/exterior-painting',
      note: 'A nearby Worcester County town with its own housing mix.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'webster/cabinet-refinishing',
  title: 'Cabinet Refinishing in Webster, MA: Kitchens Redone',
  description:
    'Kitchen cabinet refinishing in Webster, MA: old mill-house kitchens, lake cottage galleys and 1970s oak. Refinish versus replace, explained. Free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Webster, Massachusetts',
  lede:
    'Refinishing for the kitchens Webster actually has: compact mill-village rooms, lake cottage galleys and dated oak boxes that are still solid.',
  intro: [
    'Kitchens in Webster come in a few recognizable types. In the mill villages, worker housing from the 19th and early 20th centuries has been remodeled many times, so the cabinets are often a patchwork of eras squeezed into a small room. Around Webster Lake, older cottages that went year-round tend to have galley kitchens with a short run of cabinets and a window over the sink. Farther out, ranches and colonials usually hold stock oak or maple boxes from a later remodel, solid but tired.',
    'In most of those rooms the cabinet boxes are still the best part of the kitchen. They are wood or good plywood, they are square, and they fit the space. What has failed is the finish: yellowed varnish, worn edges by the stove and doors that have taken years of steam and grease. Refinishing addresses exactly that. This page explains how it works, when it makes sense and when replacing is the honest answer.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Webster Kitchen Decision Table',
      intro: 'The cabinet condition decides the answer more than taste does.',
      columns: ['What you have', 'Usually refinish if', 'Usually replace if', 'Why it matters'],
      rows: [
        [
          'Solid oak or maple boxes from a past remodel',
          'Frames are square and doors close properly.',
          'Water has swollen the sink base or boxes have separated.',
          'Sound boxes outlast most new budget cabinetry.',
        ],
        [
          'Laminate or thermofoil doors',
          'The surface is intact and only dull.',
          'The surface is peeling or bubbling off the core.',
          'Peeling thermofoil is difficult to refinish durably.',
        ],
        [
          'Old painted cabinets in a mill house',
          'Paint is cracked but the wood below is sound.',
          'Layers of paint hide warped, split doors.',
          'Stripping and repairing costs a lot of time when the wood is poor.',
        ],
        [
          'Layout that no longer works',
          'The layout is fine and finish is the complaint.',
          'You need to move the sink, stove or add an island.',
          'Refinishing changes color and surface, not the plan.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'Inside a Cabinet Refinishing Job in a Small Webster Kitchen',
      intro: 'Small rooms are common in this town, so protecting the space matters.',
      steps: [
        {
          title: 'Number and remove doors and hardware',
          desc: 'Doors and drawer fronts are labeled so they return to the same openings, and hinges and pulls are bagged by location.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Decades of cooking leave an invisible film that prevents adhesion. A strong cleaner is used on frames and doors before any sanding.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dings, old hardware holes and open grain are filled, and surfaces are sanded to give the primer something to grip.',
        },
        {
          title: 'Mask and contain the room',
          desc: 'Counters, appliances, floors and doorways are covered, and the work area is sealed from the rest of the house so dust does not travel.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or stained surfaces blocks tannin bleed from oak and gives the topcoat a firm base.',
        },
        {
          title: 'Apply finish coats and cure',
          desc: 'Thin coats with light sanding between them give a smoother result than one heavy coat. Doors are laid flat or hung for even curing, and need time before heavy use.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak Grain, Tannin and the Finish Question',
      paragraphs: [
        'Open-grain oak is the most common cabinet wood in homes of the last few decades, and it behaves in specific ways under paint. The grain is deep. If you want a smooth modern look, a grain filler goes on before primer; if you want the grain to show through, a lighter touch is used. Neither is wrong, but they look very different, so decide before work begins.',
        'Oak also contains tannins that can bleed through light paint as a yellow-brown stain, especially around the sink where moisture is present. A stain-blocking primer addresses it. A painter who skips straight to color is the reason a white cabinet looks fine for a month and then blotchy.',
        'Maple and birch are tighter-grained and take paint more smoothly. Older painted cabinets in mill-village kitchens may be pine or fir with knots, and knots need a shellac-type sealer or they weep through the paint.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Webster Kitchen Problems Refinishing Can and Cannot Fix',
      items: [
        {
          title: 'Yellowed, sticky varnish on the door fronts',
          text: 'A fixable surface problem. Deglossing and a proper primer and coating turn a dated finish into a durable new one.',
        },
        {
          title: 'Worn edges near the stove and sink',
          text: 'Wear can be filled and re-coated, but a doorframe that has absorbed water repeatedly may be too damaged to look right.',
        },
        {
          title: 'Cabinet doors that hang crooked',
          text: 'Hinges can often be adjusted or replaced as part of the job. Warped doors are a different matter and may need new fronts.',
        },
        {
          title: 'A cramped galley with no room to work',
          text: 'Refinishing does not add space. If the problem is the plan, consider whether a new layout is the real project.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Choosing a Refinisher for Your Webster Kitchen',
      items: [
        'Is the work sprayed, brushed and rolled, or a mix, and what finish quality should you expect?',
        'How are oak grain and tannin bleed handled?',
        'What coating system is used, and how long before the doors can take regular use?',
        'Are hinges, pulls and soft-close hardware replaced, reused or added?',
        'Where will the doors be finished, and how is the kitchen protected?',
        'Does the quote cover the inside of cabinets and drawer boxes or only the faces?',
        'Is a kitchen in a two-family home or a rented unit still usable during the job?',
        'What happens if a door turns out to be too damaged to refinish?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Webster Weather and Life',
      items: [
        {
          title: 'Humid July and August near the lake',
          text: 'High humidity slows coating cure and can cloud some finishes. Running air conditioning and dehumidifiers during the job helps.',
        },
        {
          title: 'Dry winter air indoors',
          text: 'Heated houses are dry, which helps curing. Ventilation matters, though, and windows may not be an option on cold days.',
        },
        {
          title: 'Before holiday gatherings',
          text: 'Allow time after the job for the finish to harden before heavy use. Scheduling in early autumn avoids the rush.',
        },
        {
          title: 'During a summer rental season',
          text: 'If you rent a lakeside house, plan the work between guests so the finish is not disturbed while it cures.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is cabinet refinishing worth it in an older Webster house?',
      a: 'If the boxes are sturdy and the layout works, usually yes. It leaves the structure in place and changes the color and surface. If the boxes are water-damaged or the room needs a new plan, replacement may be more sensible.',
    },
    {
      q: 'Will refinished cabinets chip where my hands and the dishwasher meet them?',
      a: 'Any coating can chip with hard impact, but a well-prepared surface with a bonding primer and a durable topcoat holds up well. Edges and the area around the dishwasher get the most wear, so ask how those areas are handled.',
    },
    {
      q: 'Can you change oak cabinets to white without showing the grain?',
      a: 'It is possible with a grain filler step before primer. Without it, the grain shows through the paint. Decide which look you want before work starts.',
    },
    {
      q: 'How long should I stay out of the kitchen after the doors go back on?',
      a: 'Coatings feel dry before they are fully hard. Ask the refinisher for the specific product’s cure guidance, and treat the doors gently for the first couple of weeks.',
    },
    {
      q: 'Can painted cabinets in a mill-village kitchen with many old coats be refinished?',
      a: 'Often, if the wood is sound. Thick layers may need to be stripped or sanded back, and pre-1978 coatings call for lead-safe handling. A painter should inspect before quoting.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Webster',
      href: '/webster/interior-painting',
      note: 'Walls, ceilings and trim around a refinished kitchen.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at when each option makes sense.',
    },
    {
      label: 'Webster painting overview',
      href: '/webster',
      note: 'All four services for the town in one place.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'The same service in a larger nearby city.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'webster/commercial-painting',
  title: 'Commercial Painting in Webster, MA: Main Street & More',
  description:
    'Commercial painting in Webster, MA: Main Street storefronts, offices, shops and industrial space, scheduled around open hours. Request a free estimate.',
  h1: 'Commercial Painting for Webster, Massachusetts Businesses',
  lede:
    'Storefronts, offices, restaurants and work buildings painted around the hours your doors are open.',
  intro: [
    'Webster’s commercial life is spread across a few different settings. Downtown, the Main Street Historic District, listed on the National Register in 1982, holds one- to three-story commercial buildings from the late 19th and early 20th centuries at roughly 175 to 299 Main Street. Along Route 12 and Route 16, closer to I-395, are shopping plazas and larger buildings that serve traffic coming off the highway. The town is also home to employers such as MAPFRE Insurance and the Massachusetts division of Goya Foods, along with schools, churches and lakeside businesses that depend on summer visitors.',
    'Each of those asks a painter something different. A storefront on Main Street needs a sound exterior that looks good from the sidewalk and holds up to street salt. An office needs quiet work and minimal disruption. A restaurant or shop near the lake needs to be finished before the season starts. This page covers how those jobs are planned and what a business owner should settle before work begins.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Before You Book a Painter for a Webster Business',
      intro: 'Decisions that are easier to make early than in the middle of the job.',
      items: [
        'Which hours is the space open, and can work happen before opening, after closing or on closed days?',
        'Which areas must stay usable: entrance, restrooms, a kitchen, a loading door?',
        'Will the building be vacant, occupied by staff, or open to customers during work?',
        'Does the lease say who is responsible for exterior paint, and does the landlord need to approve colors?',
        'Is the building older than 1978, and does any area have old paint that will be disturbed?',
        'Are signs, awnings and lights being removed, covered or repainted?',
        'What is the target date: a grand opening, a lease start, a seasonal opening?',
        'Who signs off on the finished work, and how are touch-ups handled?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Main Street Storefronts: Brick, Wood and Trim at Street Level',
      paragraphs: [
        'The buildings in the Main Street Historic District date to the late 19th and early 20th centuries and show a mix of Victorian and revival detailing. National Register listing is an honor at the federal level and does not on its own set rules for what a private owner paints. Local rules are a separate question, so a building owner should check with the town before changing colors or materials on a storefront.',
        'The work itself is usually about trim, cornices, window frames, doors and sign bands, where wood and metal take the most weather. Brick may need cleaning rather than paint. Painting brick that was never painted is a decision that is hard to undo, and moisture trapped behind a coating can damage the masonry, so a careful painter asks before covering it.',
        'Street-level work also means pedestrians. Scaffolding, lifts and wet-paint signs have to leave a clear path, and the plan should include daily clean-up so the sidewalk is ready for customers every morning.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Scheduling Options for Occupied Webster Spaces',
      intro: 'There is a trade-off between speed, disruption and cost.',
      columns: ['Approach', 'Works for', 'Advantage', 'Trade-off'],
      rows: [
        [
          'Evenings and overnight',
          'Restaurants, retail, offices with daytime staff',
          'Business hours are untouched.',
          'Fumes and curing time need ventilation planning before opening.',
        ],
        [
          'Weekend blocks',
          'Offices, medical or professional suites',
          'Large areas can be done in a continuous push.',
          'Needs access arrangements and sometimes building management approval.',
        ],
        [
          'Phased by area',
          'Occupied warehouses, schools, multi-tenant buildings',
          'Operations continue in the rest of the space.',
          'Takes more calendar days, and equipment moves several times.',
        ],
        [
          'Full closure',
          'Seasonal businesses, vacant units before a new tenant',
          'Fastest and simplest.',
          'No revenue during the closure, so it is worth timing carefully.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types in Webster and What Each Asks of the Paint',
      items: [
        {
          title: 'Older downtown commercial blocks',
          text: 'Wood trim and metal cornices take the weather. Prep is heavy, and old paint layers may require lead-safe handling.',
        },
        {
          title: 'Plaza storefronts near the highway',
          text: 'Large flat surfaces, signage bands and parking-lot dust. Uniform color and clean lines matter more than detail work.',
        },
        {
          title: 'Offices and corporate space',
          text: 'Drywall, accent walls and corridors. Low-odor products and quiet scheduling matter most.',
        },
        {
          title: 'Lakeside restaurants and seasonal venues',
          text: 'Humidity, mildew and an opening date that cannot move. Washing and mildew-resistant coatings come first.',
        },
        {
          title: 'Churches, schools and public halls',
          text: 'High ceilings, large rooms and fixed calendars around services, classes and events. Lifts and careful scheduling are common.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Older Webster Commercial Buildings',
      intro:
        'Many downtown buildings predate 1978. The federal rule below applies to paid work in pre-1978 housing and child-occupied facilities, which can include a daycare or preschool space in a commercial building.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How a Commercial Repaint Gets Planned From Walkthrough to Reopening',
      steps: [
        {
          title: 'Walk the space with the manager',
          desc: 'Measure, note surfaces and problem areas, and ask what has to stay running during the work.',
        },
        {
          title: 'Write the scope by area',
          desc: 'Lobby, offices, restrooms, exterior and signs are listed separately so the proposal can be compared line by line.',
        },
        {
          title: 'Agree the schedule and access',
          desc: 'Dates, hours, key handling, parking for the crew and who to contact if something comes up.',
        },
        {
          title: 'Protect and prepare',
          desc: 'Floors, counters, equipment and displays are covered. Surfaces are cleaned, patched and primed where needed.',
        },
        {
          title: 'Paint in the agreed order',
          desc: 'Areas are completed one at a time so spaces return to use as soon as they are ready.',
        },
        {
          title: 'Walk the finish and close out',
          desc: 'The manager reviews the work, a short list of touch-ups is made and cleaned up, and the space is handed back.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a painter work around my Webster store’s hours?',
      a: 'It is common to schedule evenings, early mornings or closed days. Say what your hours are when you ask for an estimate, because that affects how the job is planned.',
    },
    {
      q: 'Does a National Register listing limit what I can paint on my Main Street building?',
      a: 'National Register listing is a federal recognition and does not by itself restrict private owners. Local rules and any lease terms are separate, so confirm with the town and your landlord before changing a storefront.',
    },
    {
      q: 'Should I paint the brick on my downtown Webster storefront?',
      a: 'Think carefully. Paint on previously unpainted brick is hard to reverse, and trapped moisture can harm masonry. Cleaning or repointing may be a better first step, and a painter can advise after looking at the wall.',
    },
    {
      q: 'How do I keep customers safe during exterior painting on Main Street?',
      a: 'The plan should include a clear walkway, signs, barriers where lifts are used and daily clean-up. Ask how the crew will manage the entrance during business hours.',
    },
    {
      q: 'Who decides colors for a leased commercial unit in Webster?',
      a: 'It depends on the lease. Many landlords set exterior colors or require approval, so check before you order paint or sign a proposal.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Webster',
      href: '/webster/exterior-painting',
      note: 'Siding and trim methods that also apply to older commercial blocks.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling advice for business owners.',
    },
    {
      label: 'Webster painting overview',
      href: '/webster',
      note: 'Residential and commercial services in one place.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'Larger commercial buildings in the nearest big city.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space, hours and timeline on the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const websterPages: LocalPage[] = [interior, exterior, cabinets, commercial];

const hub: LocalPage = {
  key: 'webster',
  title: 'Painting Contractor in Webster, MA | Mass Painters Pro',
  description:
    'Painting in Webster, MA: interior, exterior, cabinet refinishing and commercial work, shaped by mill villages, Webster Lake and Main Street. Free estimate.',
  h1: 'Painting Services in Webster, Massachusetts',
  lede:
    'One town, four kinds of painting work: what each involves in a place built around mills and a large lake.',
  intro: [
    'Webster sits in the southern corner of Worcester County, right against the Connecticut line, with ZIP code 01570. The town was incorporated in 1832 and grew around the textile mills that Samuel Slater’s company built, and that history still shapes what a painter finds when walking through a front door or up to a clapboard wall. Add Webster Lake, the largest natural lake in the state, and you get a town where moisture, age and seasonal use all affect how paint behaves.',
    'Mass Painters Pro serves Massachusetts and takes estimate requests for Webster through the online form. This page is the starting point: a short map of the town as a painting market, a look at how each of the four services applies here, and a few questions to settle before you pick anyone.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading Webster Through Its Buildings',
      paragraphs: [
        'The town is easiest to understand as a set of distinct pockets. Downtown follows Main Street, where the National Register listed Main Street Historic District holds late 19th and early 20th century commercial blocks. East Village, South Village and North Village each grew up beside a mill complex, and the worker housing around them is mostly old, compact and repainted many times. The lake shoreline has its own character, with cottages that were once summer places and now serve year-round households.',
        'Outside those pockets, the town fills out with ranches, capes and colonials along roads such as Route 16 and Route 193, with Route 12 and I-395 carrying most through traffic. Each pocket points to a different painting problem, which is why a single flat approach rarely suits the whole town.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, Matched to Webster Property Types',
      intro: 'Each card links to the page that goes deep on that service.',
      items: [
        {
          title: 'Interior painting for plaster and drywall rooms',
          text: 'Mill-village houses often have plaster, tall trim and old paint layers. The interior page covers repairs, finishes and lead-safe prep. See /webster/interior-painting.',
        },
        {
          title: 'Exterior painting for lake air and freeze-thaw',
          text: 'Damp shade, reflected sun and old clapboard shape the work. The exterior page covers siding types and the dry-weather window. See /webster/exterior-painting.',
        },
        {
          title: 'Cabinet refinishing for small, older kitchens',
          text: 'Galley kitchens and tired oak boxes are common. The cabinet page covers refinish versus replace. See /webster/cabinet-refinishing.',
        },
        {
          title: 'Commercial painting for Main Street and the highway plazas',
          text: 'Storefronts, offices and seasonal lake businesses each need their own schedule. See /webster/commercial-painting.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Webster Projects Tend to Fit the Calendar',
      intro: 'The same town, but each job type has a different best window.',
      items: [
        {
          title: 'Webster spring thaw: indoors first',
          text: 'Interior work and estimates make sense while the ground and siding dry out. Exterior carpentry and washing can start late in the season.',
        },
        {
          title: 'Early summer for Webster Lake exteriors',
          text: 'The most requested time for lake house exteriors, before humidity builds. Lakeside businesses also aim to finish before visitors arrive.',
        },
        {
          title: 'Late summer to early fall',
          text: 'A second exterior window with cooler nights and drier air, as long as overnight temperatures stay up.',
        },
        {
          title: 'Webster winter: the indoor season',
          text: 'Indoor season: rooms, trim and cabinets can be done while the outside waits, and heated houses are dry enough to help coatings cure.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Webster Property Types and the First Question for Each',
      columns: ['Property', 'Common in', 'First question to ask', 'Related service'],
      rows: [
        [
          'Mill-village worker house',
          'East, South and North Village',
          'Was it built before 1978, and how will old paint be handled?',
          'Interior and exterior',
        ],
        [
          'Lake cottage turned year-round',
          'Webster Lake shoreline',
          'How is moisture handled on walls, sills and decks?',
          'Exterior and interior',
        ],
        [
          'Ranch or colonial on an outer road',
          'Residential streets off Route 16 and Route 193',
          'Are the cabinets sound enough to refinish?',
          'Cabinet refinishing and interior',
        ],
        [
          'Storefront or office',
          'Main Street and plazas near I-395',
          'When can the work happen without closing the doors?',
          'Commercial',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting Started With a Webster Estimate Request',
      steps: [
        {
          title: 'Describe the property',
          desc: 'Say whether it is a house, cottage, two-family or business, roughly when it was built and which areas you want painted.',
        },
        {
          title: 'Mention anything unusual',
          desc: 'Water stains, peeling, a lakefront exposure or an occupied unit all change how a job is planned.',
        },
        {
          title: 'Share the timing you need',
          desc: 'Seasonal openings, lease dates or family events set the calendar, so tell us early.',
        },
        {
          title: 'Compare scopes, not just totals',
          desc: 'Ask each painter to list repairs, coats and prep so proposals can be laid side by side.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Settling Before You Hire Anyone in Webster',
      items: [
        'What is being repaired, and what is only being covered?',
        'How are lead-safe practices handled if the building predates 1978?',
        'Who protects floors, landscaping and, near the lake, docks and decks?',
        'What conditions will pause an exterior job?',
        'How are occupied rooms or units kept usable?',
        'What does the written scope say about coats, primer and trim?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro offer in Webster, MA?',
      a: 'Four services: interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Webster with details on how the work applies to local buildings.',
    },
    {
      q: 'How do I ask for an estimate on a Webster property?',
      a: 'Use the online form on the contact page. Describe the property, the rooms or surfaces involved and your preferred timing, and the request goes from there.',
    },
    {
      q: 'Is Webster a good place for a painted exterior given the lake?',
      a: 'Yes, with planning. Damp air and shade can speed up mildew and peeling, so washing, drying time and primer on bare wood matter more near the water than they do inland.',
    },
    {
      q: 'Do the mill-village houses in Webster need special handling for old paint?',
      a: 'If a house predates 1978, paid work that disturbs paint falls under the federal lead-safe rule. Ask any painter how they will contain dust and clean up.',
    },
    {
      q: 'Can one painter handle the house inside and out, and the kitchen too?',
      a: 'Often a single project can combine services, and it can save repeated setup. Mention every part you are considering when you request the estimate so the scope is planned together.',
    },
    {
      q: 'Do Webster business owners need to close during painting?',
      a: 'Not always. Evening, weekend and phased schedules are common ways to keep a space running, depending on the building and the work.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Webster',
      href: '/webster/interior-painting',
      note: 'Plaster, trim and room-by-room prep.',
    },
    {
      label: 'Exterior painting in Webster',
      href: '/webster/exterior-painting',
      note: 'Siding, lake humidity and season windows.',
    },
    {
      label: 'Cabinet refinishing in Webster',
      href: '/webster/cabinet-refinishing',
      note: 'Refinish or replace in older kitchens.',
    },
    {
      label: 'Commercial painting in Webster',
      href: '/webster/commercial-painting',
      note: 'Storefronts, offices and seasonal venues.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

export const websterHub: LocalPage = hub;
