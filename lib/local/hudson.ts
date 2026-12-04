import type { CityProfile, LocalPage } from './types';

/*
 * HUDSON, MA.
 *
 * Sources actually read (search result summaries; the town and state pages
 * themselves refused automated fetches, so no PermitFact is recorded):
 *  - Wikipedia, "Hudson, Massachusetts" (Feltonville, incorporation 1866,
 *    shoe industry, Stratton shop, Assabet River)
 *  - Massachusetts Historical Commission town survey report for Hudson
 *    (diversified mid-19th century industry, late 19th / early 20th century
 *    neighborhoods near the center)
 *  - Wikipedia, "Hudson Armory" (1910, Park Street and Washington Street)
 *  - Town of Hudson Historical Commission listing (78 Main Street, 01749)
 *  - lib/data.ts: population 20,390, average home age 1950s-1960s
 */

export const hudsonProfile: CityProfile = {
  slug: 'hudson',
  county: 'Middlesex County',
  zips: ['01749'],
  areas: ['Downtown Hudson', 'Feltonville (the original village name)'],
  housing:
    'Hudson grew around Assabet River mills and shoe shops, and the state’s survey notes an unusually fine collection of late 19th and early 20th century residential neighborhoods close to the town center. Around that older core sit mid-century ranches, capes and colonials, and the town data on file puts the typical home age in the 1950s and 1960s. Former factory buildings along Main Street add a commercial and converted-loft layer.',
  ground:
    'The town sits on the Assabet River, whose waterpower built its first mills around 1700. Homes and buildings near the river and its mill ponds see more damp air and shade than hilltop lots, which shows up as mildew on north-facing siding and moisture in basements. Like the rest of eastern Massachusetts, exteriors go through hard freeze-thaw winters and hot, humid summers.',
  landmarks: [
    'Assabet River',
    'Main Street downtown with its three-story brick former factory buildings',
    'Hudson Armory (1910, Park Street and Washington Street)',
    'Washington Street, site of Daniel Stratton’s early shoe factory (1821)',
    'Former Digital Equipment Corporation / Intel plant site (closed 2015)',
  ],
  roads: ['Main Street', 'Washington Street', 'Route 62', 'Route 85', 'Interstate 495 (nearby)'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'hudson/interior-painting',
  title: 'Interior Painting in Hudson, MA: Old Mill-Town Homes',
  description:
    'Interior painting for Hudson, MA homes, from late-1800s shoe-town houses to 1950s capes: plaster repair, trim, lead-safe prep and what to ask first.',
  h1: 'Interior Painting for Hudson, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted with the age of your Hudson house in mind: plaster and woodwork in the old center, drywall and paneling in the post-war streets.',
  intro: [
    'Hudson was a shoe-making town from roughly 1850 until the last factory burned in 1968, and the houses that went up for factory workers and owners still make up a large part of the older neighborhoods near downtown. The Massachusetts Historical Commission’s survey of the town describes an unusually fine set of late 19th and early 20th century residential streets close to the center. Inside those houses the paint story is long: many coats, wood that has moved, and plaster that has been patched by three generations.',
    'Beyond that older core, much of Hudson was built later, and the town data we hold puts a typical home in the 1950s and 1960s. That means capes, ranches and small colonials with drywall or rock lath, hollow-core doors and narrow trim. An interior paint job in Hudson is rarely one job. It is a decision about how much preparation your particular house is asking for, and this page walks through how to judge that before you request an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Hudson Interior, Two Kinds of Prep',
      paragraphs: [
        'A house from the shoe-factory years usually has plaster over wood lath, tall baseboards, picture rails or wide casings, and doors that have been painted shut more than once. The surface problems are hairline cracks that return in the same place, patches that show through a new coat, and thick old paint that has lost the crisp edge of the molding. Good results come from scraping, feathering, skim patching and a bonding primer before any color goes on.',
        'A 1950s or 1960s house is a different animal. Walls are flatter and faster to paint, but they carry their own habits: ceilings textured by a previous owner, nail pops, paneling that someone painted over, and kitchens and baths where years of steam have left a film that new paint will not grip. Washing and a stain-blocking primer matter more than the topcoat choice.',
        'Telling these apart at the start keeps an estimate honest. Two rooms of the same size can need very different hours depending on which house they are in.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Hudson House Before You Ask for Quotes',
      intro: 'Ten minutes with a flashlight tells you more than a paint chip. Note these and mention them in the estimate form.',
      items: [
        'Which rooms have plaster and which have drywall? Knock lightly: plaster sounds dense, drywall sounds hollow.',
        'Where do cracks return after patching, and are they near stairs, door heads or window corners?',
        'Is any ceiling stained from a past leak, and has the source been fixed?',
        'Do the windows stick or leave paint chips on the sill when opened?',
        'Is any trim, door or radiator cover coated in many layers with a rough or alligatored surface?',
        'Were walls ever wallpapered, and was the glue washed off before painting?',
        'Does the basement or any first-floor room near the river side smell damp?',
        'Do you plan to move furniture out, or should the work be staged room by room?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Surface Problems Common in Older Hudson Houses',
      intro: 'These are patterns that show up in houses of this age and construction. Whether yours has them is something an on-site look settles.',
      items: [
        {
          title: 'Plaster that rings hollow',
          text: 'Where plaster has let go of the lath it feels springy. Loose areas get secured or cut out; painting over them only hides the problem for a season.',
        },
        {
          title: 'Trim with a century of paint',
          text: 'Casings and baseboards that have been painted many times lose their profile. Careful scraping, filling and sanding bring back the edge before priming.',
        },
        {
          title: 'Nicotine, smoke and kitchen film',
          text: 'Old residue bleeds through ordinary paint as yellow patches. It needs cleaning and a sealing primer, not an extra coat of color.',
        },
        {
          title: 'Shrinking joints and seasonal gaps',
          text: 'Old wood moves with humidity. A flexible caulk at casings and crown keeps hairline gaps from reopening with each season.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Occupied-House Paint Job Unfolds',
      intro: 'Most Hudson clients stay in the house during the work, so the order of operations matters.',
      steps: [
        {
          title: 'Walkthrough and surface notes',
          desc: 'Rooms are looked at together: plaster or drywall, trim condition, stains, and any room that cannot be emptied.',
        },
        {
          title: 'Protect floors and furniture',
          desc: 'Heavy pieces are grouped in the room center and covered; floors, stair treads and fixtures are masked before sanding starts.',
        },
        {
          title: 'Repair, then prime',
          desc: 'Cracks, nail pops and dents are filled and sanded; stains and bare patches are spot-primed, or the whole wall is primed where color is changing a lot.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top-down keeps drips off finished surfaces. Trim and doors come last so edges stay sharp.',
        },
        {
          title: 'Walkthrough and touch-up list',
          desc: 'Rooms are checked in daylight and again with lamps on, since sheen differences show under both.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Hudson Rooms',
      intro: 'Sheen decides how much a wall hides or shows. A general guide, not a brand recommendation.',
      columns: ['Where', 'Sheen to consider', 'Why'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and uneven plaster patches.'],
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Forgiving on walls that are not perfectly flat.'],
        ['Kitchens and baths', 'Satin', 'Wipes clean and handles steam better than flat.'],
        ['Trim, doors and casings', 'Semi-gloss or satin', 'Takes scuffs and cleaning; crisp against the wall color.'],
        ['Stair rails and radiator covers', 'Semi-gloss enamel', 'Hand contact and heat both demand a hard film.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead-Safe Habits for Pre-1978 Hudson Homes',
      paragraphs: [
        'Any house built before 1978 may have lead in its older paint layers, and that covers most of the older Hudson housing stock and a good share of the mid-century streets. Federal rules under the EPA’s Renovation, Repair and Painting program and Massachusetts lead law apply to disturbing paint in those homes, especially where children under six live or visit. We have not opened the specific town or state pages for this file, so confirm current requirements through mass.gov and epa.gov before work starts.',
        'In practice, lead-safe work means containing dust: plastic over floors, no dry sanding or open-flame stripping, HEPA vacuuming, and wet cleanup at the end. If a contractor says it is not an issue because the paint is old and covered, ask what they will do differently when they scrape a window sill.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Hudson house has plaster walls. Can they just be painted over?',
      a: 'Sound plaster can be painted after cleaning, patching and priming. Loose or hollow plaster should be fixed first, because paint will not hold it in place. A quick tap test along each wall shows which areas need attention.',
    },
    {
      q: 'How do I know if my house in Hudson has lead paint?',
      a: 'Homes built before 1978 may contain it, and testing by a certified professional or an approved test kit is the way to be sure. Stores sell kits, but a licensed inspector is the more reliable route. Treat unknown paint in an older house with lead-safe habits until you know.',
    },
    {
      q: 'Do I need to move out while the rooms are painted?',
      a: 'Usually not. Many people stay and keep one or two rooms free. Low-odor paints and open windows help, and people with respiratory sensitivities may prefer to be out of the house for sanding days.',
    },
    {
      q: 'Why does paint peel in my bathroom a year after I painted it?',
      a: 'Usually moisture and surface prep rather than the paint itself. A bath fan that vents outside, a cleaned and primed surface and a satin or semi-gloss finish all reduce peeling.',
    },
    {
      q: 'Is it worth painting the trim and doors along with the walls?',
      a: 'Fresh wall color next to tired trim tends to make the trim look worse. Painting both at once also costs less in setup than returning for trim later, and it is the time to fix gaps and dings.',
    },
  ],
  links: [
    {
      label: 'Refinishing kitchen cabinets in Hudson',
      href: '/hudson/cabinet-refinishing',
      note: 'The kitchen is where wall paint and cabinet color have to agree.',
    },
    {
      label: 'Exterior painting in Hudson',
      href: '/hudson/exterior-painting',
      note: 'Siding and trim for the same houses described here.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on why pre-1978 houses need extra care.',
    },
    {
      label: 'Interior painting in Marlborough',
      href: '/marlborough/interior-painting',
      note: 'The neighboring city Hudson was once part of, with a similar mix of older homes.',
    },
  ],
};

const exterior: LocalPage = {
  key: 'hudson/exterior-painting',
  title: 'Exterior Painting in Hudson, MA: River Damp and Frost',
  description:
    'Exterior house painting in Hudson, MA: Assabet River humidity, freeze-thaw, old clapboard and mid-century siding, plus the best season windows.',
  h1: 'Exterior House Painting in Hudson, MA',
  lede:
    'Siding, trim and porches prepared for river-valley damp, shaded north walls and hard New England winters.',
  intro: [
    'Hudson was built along the Assabet River, and that water shapes how a house ages. Homes and buildings near the river and its old mill sites sit in damper, shadier air than hilltop lots, and the north side of a house in those spots tends to grow mildew first and hold moisture longest. Add freeze-thaw winters and hot, humid summers, and exterior paint here is working harder than the label on the can assumes.',
    'The housing mix matters too. The older neighborhoods near downtown carry late 19th and early 20th century clapboard, porches and decorative trim, and the streets built afterward bring mid-century capes, ranches and colonials with a wider range of siding materials such as vinyl, aluminum and wood shingle. Each wants a different preparation. This page lays out what to look for on your own house and which questions give you a useful estimate.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What the Assabet Valley Does to Exterior Paint',
      intro: 'Observations that follow from the town’s geography and climate, not guarantees for any one house.',
      items: [
        {
          title: 'Green film on the damp side',
          text: 'Walls that rarely see sun stay damp after rain. Washing with a mildew-killing cleaner before priming matters more than the number of topcoats.',
        },
        {
          title: 'Lower courses lifting their paint',
          text: 'Splash-back and ground moisture lift paint in the lowest courses. Clearance from soil and mulch, and sealed butt joints, slow it down.',
        },
        {
          title: 'Freeze-thaw cracking at joints',
          text: 'Water enters hairline gaps at corner boards and window casings, freezes and widens them. Caulk and primed end grain close these paths.',
        },
        {
          title: 'Chalking on sunny south faces',
          text: 'Summer sun breaks down old binder and leaves powder on your hand. Chalk has to be washed off or the new coat will not bond.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Painting Window in Central Middlesex County',
      intro: 'Exterior coatings have temperature and dryness limits, so timing is part of the specification.',
      items: [
        {
          title: 'Hudson’s late-May prep window',
          text: 'Once nights stay above the paint’s minimum temperature and the wood has dried out from winter, prep and priming can start.',
        },
        {
          title: 'Hudson in a July heat wave',
          text: 'Long days help, but surfaces in direct sun can flash-dry. Work follows the shade around the house through the day.',
        },
        {
          title: 'Hudson in the weeks after Labor Day',
          text: 'Often the most comfortable window: lower humidity, steadier temperatures and enough daylight to finish a house before cold nights return.',
        },
        {
          title: 'Hudson’s cold months: plan, don’t paint',
          text: 'Cold and dew make exterior coating unreliable. This is the time to plan, pick colors and book spring.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Clapboard Near Downtown Versus Post-War Siding',
      paragraphs: [
        'Houses from the shoe-town decades often have wood clapboard that has been painted many times. The question is not whether to repaint but how deeply to prepare: scrape loose paint back to a sound edge, spot-prime bare wood, replace rot at sills and corners, and caulk and prime before finish coats. Skipping that sequence is the usual reason a repaint fails in three or four years.',
        'Mid-century homes tend to bring other materials. Wood shingle and board siding follow similar rules to clapboard. Aluminum and vinyl are different: aluminum can be cleaned and repainted with a suitable bonding primer, while vinyl needs paint colors of similar or lighter tone to avoid heat distortion, and many owners leave it alone.',
        'Trim is the weak link on every type. Window sills, door thresholds and porch rails take sun, water and foot traffic, and they are where peeling starts.',
      ],
    },
    {
      kind: 'steps',
      heading: 'A Sequence for Repainting a Hudson Exterior',
      steps: [
        {
          title: 'Inspect and mark repairs',
          desc: 'Walk the house with a probe or screwdriver, noting soft wood at sills, corner boards, porch posts and the base of the walls.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Mildew, dirt and chalk come off with a cleaner and a low-pressure rinse; the house then needs dry days before anything is applied.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose coating is removed to a sound edge. Rot is cut out and replaced or filled with the right repair material.',
        },
        {
          title: 'Spot prime, caulk, then full prime where needed',
          desc: 'Bare wood gets primer first, joints get a paintable flexible caulk, and any area with heavy failure is primed fully.',
        },
        {
          title: 'Two finish coats and a final look',
          desc: 'Finish coats go on within the product’s recoat window. A final walk in different light catches misses.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Seen in Hudson and How Each Is Painted',
      columns: ['Siding', 'Typical prep', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Scrape, spot-prime, replace rot, caulk, two coats', 'Rot at lower courses and window sills.'],
        ['Wood shingle', 'Wash, prime bare areas, brush or spray finish', 'Cupped shingles that hold water.'],
        ['Aluminum', 'Clean off chalk, bonding primer, finish coat', 'Dents and rust at cut edges.'],
        ['Vinyl', 'Wash only unless color change is planned', 'Dark colors can warp panels in sun.'],
        ['Brick and masonry trim', 'Clean, patch mortar, masonry primer if painting', 'Moisture trapped behind a non-breathing coating.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for Exterior Work in Hudson',
      items: [
        'Does the estimate state how loose paint, rot and mildew will be handled, or only the number of coats?',
        'Is the house built before 1978, and how will lead-safe practices be applied while scraping?',
        'Is your address in a local historic district? Ask the town before changing a color on a street near downtown.',
        'Which side of the house stays wet longest, and is anything there (gutters, shrubs) feeding the problem?',
        'Are gutters, downspouts and flashing sound, so new paint is not wetted by overflow?',
        'What happens if rain forces a delay mid-job?',
        'Who protects shrubs, walkways and windows?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house in Hudson need to be repainted outside?',
      a: 'There is no fixed number, since exposure and preparation matter more than years. A shaded, damp side may show wear sooner than a sunny one. Check for chalk, cracking and peeling every spring and plan work when you see them.',
    },
    {
      q: 'Is the Assabet River really a factor for my paint?',
      a: 'Houses close to the river and mill ponds get more damp air and shade, and moisture is paint’s main enemy. Mildew and peeling on the north and ground-level sides are the typical result, which is why washing and priming get attention.',
    },
    {
      q: 'Can I paint my house in Hudson in the fall?',
      a: 'Yes, early fall is often a good window if daytime temperatures hold above the paint’s stated minimum and dew dries off by mid-morning. Late-season cold, short days and damp mornings make results less reliable.',
    },
    {
      q: 'Do I need approval to repaint a house near downtown Hudson?',
      a: 'It depends on whether your property is in a local historic district. Hudson has a Historic District Commission, so contact the town before choosing new exterior colors if you live near the center.',
    },
    {
      q: 'Should I paint vinyl siding?',
      a: 'It can be done, but color matters because dark paint absorbs heat and can warp panels. Many owners just wash vinyl. Ask a painter whether a lighter shade and a vinyl-safe paint suit your house.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Hudson',
      href: '/hudson/interior-painting',
      note: 'Pair fresh siding with the plaster and trim work inside.',
    },
    {
      label: 'Commercial exteriors in Hudson',
      href: '/hudson/commercial-painting',
      note: 'Brick storefronts downtown follow different rules from houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Background on how coatings handle freeze-thaw.',
    },
    {
      label: 'Exterior painting in Marlborough',
      href: '/marlborough/exterior-painting',
      note: 'Neighboring city, similar river-valley moisture.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'hudson/cabinet-refinishing',
  title: 'Cabinet Refinishing in Hudson, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Hudson, MA: older wood cabinets, 1950s-60s kitchens, finish choices, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Hudson, MA',
  lede:
    'Refinishing wood and painted cabinets in Hudson kitchens, and how to tell whether your boxes are worth keeping.',
  intro: [
    'A kitchen in a Hudson house is often smaller than a modern one. Capes and ranches from the 1950s and 1960s tend to have compact, galley or L-shaped layouts, and the older homes near downtown have kitchens that were remodeled around existing walls. Replacing cabinets in those rooms usually means new layout questions, new counters and sometimes new walls. Refinishing keeps the layout and changes the look.',
    'That is only a good idea if the cabinets are worth keeping. Solid wood boxes from the mid-century era often are. Sagging particleboard and swollen laminate are not. Below is how to judge your own kitchen, what refinishing actually involves and what to ask a painter.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Keep the Boxes or Start Over: A Hudson Kitchen Test',
      columns: ['Condition', 'Refinish?', 'Reason'],
      rows: [
        ['Solid wood doors and frames, tight joints', 'Usually yes', 'Wood sands, fills and takes primer well.'],
        ['Plywood boxes with veneer doors', 'Often yes', 'Veneer needs care; peeling edges must be glued first.'],
        ['Swollen particleboard near the sink', 'Usually no', 'Water-damaged board will not hold fasteners or finish.'],
        ['Thermofoil or peeling laminate', 'Case by case', 'Needs a bonding primer; failure risk is higher.'],
        ['Layout you dislike', 'No', 'Paint cannot move the sink or add drawers.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Doors and Drawer Fronts',
      intro: 'Refinishing is mostly preparation, and the order is the reason it lasts.',
      steps: [
        {
          title: 'Label, remove and bag hardware',
          desc: 'Doors and drawer fronts are numbered so they return to the same opening, and hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Cooking residue builds up around the stove and handles. Finish will not bond to it, so cabinets are washed with a degreaser first.',
        },
        {
          title: 'Sand, fill and repair',
          desc: 'Old glossy finish is scuffed, dents and old hardware holes are filled, and loose veneer is reglued.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or stained surfaces holds the topcoat and blocks wood tannins from bleeding through light colors.',
        },
        {
          title: 'Spray or brush the finish, cure, reinstall',
          desc: 'Thin coats with light sanding between give a smooth film. Doors cure flat before they are rehung, and hinges are adjusted for even gaps.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Compact Mid-Century Kitchens Often Favor Refinishing',
      paragraphs: [
        'When a kitchen is small, the cabinets are a large part of what you see. New color on existing boxes changes the whole room at a fraction of the disruption of demolition, and you keep the working triangle you are already used to.',
        'Many mid-century kitchens also have better boxes than their finishes suggest. Dark stain, worn varnish or cracked enamel is a surface problem. Solid frames and plywood sides can often take a new finish for years, which is why we ask homeowners to look at the inside of a cabinet before deciding to rip it out.',
        'If you want a different layout, new drawers or added storage, that is a carpentry project. Refinishing can follow once those pieces are in.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices That Suit a Working Kitchen',
      items: [
        {
          title: 'Satin enamel in a neutral',
          text: 'The most forgiving choice in a busy kitchen; it hides fingerprints better than gloss and wipes clean.',
        },
        {
          title: 'Dark base, light uppers',
          text: 'Darker lowers, lighter uppers, can make a small room look taller and hide scuffs near the floor.',
        },
        {
          title: 'Stain-grade refresh',
          text: 'If the wood is attractive, re-staining or glazing keeps the grain visible instead of covering it.',
        },
        {
          title: 'New hardware on the same holes',
          text: 'Choose pulls that cover or match existing holes to avoid filling and re-drilling every door.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Cabinet Refinisher in Hudson',
      items: [
        'Will doors be removed and finished off site or in a controlled space, or painted in place?',
        'How will the surface be degreased and what primer is used?',
        'Are cabinet interiors and the inside edges of doors included?',
        'How long will the kitchen be out of use, and can I keep a sink and fridge?',
        'What cure time should I allow before loading shelves and hanging heavy doors?',
        'If the house is pre-1978, how will old paint be handled while sanding?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Hudson Weather',
      items: [
        {
          title: 'Assabet-valley humidity and fresh enamel',
          text: 'Slow drying in humid air can affect finish. Open windows and a dehumidifier help in a house without central air.',
        },
        {
          title: 'Heated-house curing',
          text: 'Heated houses are usually dry, which helps curing, though dust control matters because windows stay closed.',
        },
        {
          title: 'Cure days before guests arrive',
          text: 'Allow extra cure days so doors are hard before heavy use during gatherings.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is refinishing cabinets cheaper than replacing them in a Hudson home?',
      a: 'Generally it costs less because there is no demolition, counter work or layout change, but that depends on the kitchen. If boxes are damaged, replacement may make more sense. An on-site look tells you which applies.',
    },
    {
      q: 'Will the paint chip near the stove and handles?',
      a: 'Good preparation and a hard cabinet-grade finish reduce chipping, but high-touch spots wear first on any finish. Cleaning with mild soap rather than abrasives extends the life of the coat.',
    },
    {
      q: 'Can you paint over my old oak cabinets and hide the grain?',
      a: 'Oak has open grain that shows through paint unless it is filled first. Some people like the texture, others want a smooth look and ask for grain filler. Tell the painter which you prefer.',
    },
    {
      q: 'How long should I wait before using my kitchen again?',
      a: 'Light use can usually resume within days, but the finish keeps hardening for weeks. Follow the product’s cure guidance, be gentle with the doors and avoid taping anything to them.',
    },
    {
      q: 'Can cabinets in a small galley kitchen be painted a dark color?',
      a: 'Yes, though dark colors show dust and make a narrow room feel tighter. Good lighting helps, and many people pair dark lowers with lighter uppers to keep the room open.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper comparison before you decide.',
    },
    {
      label: 'Interior painting in Hudson',
      href: '/hudson/interior-painting',
      note: 'Walls and trim around the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Marlborough',
      href: '/marlborough/cabinet-refinishing',
      note: 'The neighboring city, with a similar mix of kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of your kitchen with the online form.',
    },
  ],
};

const commercial: LocalPage = {
  key: 'hudson/commercial-painting',
  title: 'Commercial Painting in Hudson, MA: Main Street & Beyond',
  description:
    'Commercial painting for Hudson, MA businesses: brick storefronts on Main Street, converted mill space, offices and shops, scheduled around operating hours.',
  h1: 'Commercial Painting for Hudson, MA Businesses',
  lede:
    'Storefronts, offices, restaurants and former factory space painted around your hours, with surfaces matched to the building type.',
  intro: [
    'Hudson’s downtown is built around Main Street, where three-story brick buildings from the shoe-factory era now hold restaurants, shops, offices and apartments. Further out, the town’s industrial past shows in former mill and factory buildings, and the closing of the semiconductor plant on the edge of town in 2015 reminded everyone how much of the local economy once sat in large industrial floors. A painting contractor working here deals with older masonry, tall ceilings and tenants who cannot close for a week.',
    'This page covers what a Hudson business owner or property manager should plan for: how painting fits around operating hours, what each building type needs, and what to ask before you approve a scope.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Inside Buildings That Were Built for Shoe Making',
      paragraphs: [
        'The late 19th century factories along Main Street have brick walls, wood floors, exposed beams and tall windows. Converted into shops and offices, they keep those features, and painting them is rarely like painting a modern drywall box. Brick needs to be cleaned and tested for moisture before any coating goes on. Beams and old ceilings collect decades of dust that must be vacuumed rather than blown around an occupied space.',
        'Walls behind drywall partitions that were added in later remodels are usually straightforward. The older masonry is where a sealer or breathable masonry paint becomes a question: trapping moisture behind a film that cannot breathe is a common cause of blistering on interior brick.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Working Around an Open Hudson Business',
      intro: 'Scheduling is half the job in an occupied space.',
      steps: [
        {
          title: 'Define zones and hours',
          desc: 'The space is divided into sections, such as dining room, back office and storage, and each is assigned a time slot.',
        },
        {
          title: 'Protect inventory and equipment',
          desc: 'Product, registers, kitchen equipment and electronics are moved or covered before any prep starts.',
        },
        {
          title: 'Prep after close, paint in low-odor products',
          desc: 'Sanding and patching happen in the quiet hours, and low-odor coatings let a space reopen sooner.',
        },
        {
          title: 'Cure, ventilate, reset',
          desc: 'Fans run and fixtures return after the finish is dry to the touch, so the next morning opens normally.',
        },
        {
          title: 'Walk the punch list with the manager',
          desc: 'Touch-ups are noted in daylight and under store lighting, then closed out before the final handoff.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Hudson Building Types and What Each Asks of a Painter',
      columns: ['Building', 'Typical surfaces', 'Main concern'],
      rows: [
        ['Main Street brick storefront', 'Brick, wood trim, metal doors, signboards', 'Masonry moisture and street-facing trim wear.'],
        ['Converted mill or loft office', 'Brick, beams, tall plaster or drywall', 'Access with lifts and dust control.'],
        ['Restaurant or café', 'Walls, ceilings, kitchen surfaces', 'Grease, steam and washable finishes.'],
        ['Professional office', 'Drywall, doors, trim', 'Quiet hours and low odor.'],
        ['Light industrial or warehouse', 'Block walls, steel, floors', 'Durable coatings and traffic lanes.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Details Property Managers Often Overlook',
      items: [
        {
          title: 'Tenant turnover paint',
          text: 'Between tenants, a unit can be repainted quickly if walls are cleaned and patched and one color is used throughout.',
        },
        {
          title: 'Parking lot and exterior bollards',
          text: 'Striping, railings and bollards are visible from the road and often get forgotten until a customer complains.',
        },
        {
          title: 'Storefront trim and door frames',
          text: 'Street-facing wood and metal take salt spray in winter and need compatible primers.',
        },
        {
          title: 'Common areas and stairwells',
          text: 'High-traffic corridors scuff first. Scrubbable finishes keep them presentable between full repaints.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Through the Hudson Year',
      items: [
        {
          title: 'Winter slowdown',
          text: 'Many restaurants and shops are quieter after the holidays, which suits interior repainting.',
        },
        {
          title: 'Spring prep for outdoor seating',
          text: 'Exterior work and patio areas come before the busy season.',
        },
        {
          title: 'Summer and fall events',
          text: 'Downtown events bring foot traffic, so storefront exterior work is scheduled around them.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in a Written Commercial Scope',
      items: [
        'Square footage or list of rooms, ceilings and trim included.',
        'Working hours and which areas stay open each day.',
        'Product type, sheen and VOC level for each area.',
        'Who moves furniture, signage and equipment.',
        'Daily cleanup and dust control expectations.',
        'Access equipment such as lifts for high ceilings.',
        'Whether the building owner, tenant or both must approve colors.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint my Main Street shop without closing?',
      a: 'Often yes, by working in sections or after hours and using low-odor products. The plan depends on layout and how much prep is needed, and it is agreed in advance with the manager.',
    },
    {
      q: 'What paint works for a restaurant kitchen in Hudson?',
      a: 'Washable, moisture-resistant finishes designed for kitchens, such as epoxy or high-quality satin enamel on walls and ceilings. The health inspector’s requirements should guide the choice.',
    },
    {
      q: 'Does old brick in a converted mill need special paint?',
      a: 'Brick should be clean and dry, and breathable masonry coatings are often preferred over film-forming paints that can trap moisture. A test patch helps before committing to a whole wall.',
    },
    {
      q: 'Do I need landlord approval to repaint my rented space?',
      a: 'Most leases require it, particularly for color changes and exteriors. Check your lease and ask the property manager before ordering paint.',
    },
    {
      q: 'How do I plan painting around a busy season?',
      a: 'Choose slower weeks for the most disruptive work and break the project into phases so part of the space stays usable. Discuss peak dates with your contractor at the start.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice before you request quotes.',
    },
    {
      label: 'Exterior painting in Hudson',
      href: '/hudson/exterior-painting',
      note: 'For storefront trim and building envelopes.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'The larger neighboring business district.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your space.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const hudsonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const hudsonHub: LocalPage = {
  key: 'hudson',
  title: 'Painters in Hudson, MA: Interior to Commercial',
  description:
    'Painting in Hudson, MA: what the old shoe-mill town, Assabet River damp and mixed housing mean for interior, exterior, cabinet and commercial jobs.',
  h1: 'Painting Contractor Serving Hudson, MA',
  lede:
    'A guide to painting in Hudson, a former Feltonville mill town on the Assabet River, with links to each service.',
  intro: [
    'Hudson was Feltonville, a village of Marlborough, until it was incorporated in 1866. Shoemaker Daniel Stratton reportedly opened his shop in 1816 and a small factory on Washington Street in 1821, and the town went on to host as many as 17 shoe factories. That history is still readable in the buildings: brick factories on Main Street, a castle-like armory from 1910 at Park and Washington Streets, and residential neighborhoods from the late 19th and early 20th centuries clustered close to the center.',
    'For anyone planning a paint project, that means Hudson is really several places. The old core has plaster, clapboard and trim with many layers. The streets built afterward have mid-century capes and ranches. Downtown has commercial brick. The river adds damp air to all of it. Mass Painters Pro offers four services in town, and the cards and sections below help you pick the right starting point.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Each Tied to a Different Part of Hudson',
      items: [
        {
          title: 'Interior painting for plaster and post-war walls',
          text: 'Older neighborhoods mean patching and trim restoration; mid-century homes mean washing, priming and drywall repair. See the interior painting page for the checklist.',
        },
        {
          title: 'Exterior painting along the river valley',
          text: 'Mildew on shaded walls, peeling in lower courses and freeze-thaw cracks are the recurring themes.',
        },
        {
          title: 'Cabinet refinishing in compact kitchens',
          text: 'Small mid-century kitchens often have wood boxes worth keeping, which the cabinet page helps you evaluate.',
        },
        {
          title: 'Commercial painting for Main Street and mill space',
          text: 'Brick storefronts, converted loft offices and restaurants each have their own prep and scheduling needs.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'From Shoe Town to Residential Town: What Changed on the Buildings',
      paragraphs: [
        'From about 1850 until the last shoe factory burned in 1968, Hudson’s economy ran on shoes, along with boxes and textiles, driven by the waterpower of the Assabet River. The state’s survey says many late 19th century mill buildings are still standing and in use. Later, a semiconductor plant opened by Digital Equipment Corporation in the 1980s became the town’s largest employer, until Intel closed it in 2015.',
        'Today the town is primarily residential, with a population around 20,000. The painting consequences are practical: much of the housing is old enough that lead-safe preparation is a question, many buildings are brick and need breathable treatment, and downtown properties may involve review if they sit within a local historic district.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting Started: From First Photos to a Written Scope',
      steps: [
        {
          title: 'Decide which service you need',
          desc: 'Use the four service pages to see which describes your project, or combine services if you are repainting a whole house.',
        },
        {
          title: 'Send the online request',
          desc: 'The free estimate form on the site takes your address, the type of work and a few photos or notes.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check that prep, products, coats, areas and schedule are listed rather than implied.',
        },
        {
          title: 'Confirm any local approvals',
          desc: 'For property near downtown, ask the town whether a historic district rule applies before ordering paint.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Hudson Homeowner Notes Before Painting Anything',
      items: [
        'Find your house’s approximate build year. Pre-1978 houses may have lead paint layers.',
        'Check whether your property is near downtown and ask the town about historic district rules.',
        'Note the damp or shaded sides of the house, especially near the river.',
        'Decide whether you want to keep or replace your kitchen cabinets.',
        'List rooms in order of priority if the budget is limited.',
        'Take photos of cracks, peeling and stains for the estimate request.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Hudson Calendar for Planning Paint Work',
      items: [
        {
          title: 'Hudson after the March thaw',
          text: 'Inspect exteriors after the thaw and book work as soon as nights warm up.',
        },
        {
          title: 'Hudson’s main exterior stretch',
          text: 'Prime time for exterior painting; interior projects also run well with windows open.',
        },
        {
          title: 'Hudson’s September exterior window',
          text: 'A strong second window for exteriors and a good time for the first interior rooms.',
        },
        {
          title: 'Indoor-work months',
          text: 'Best for interiors, cabinets and planning; commercial interiors benefit from quieter months.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Hudson Within the MetroWest Painting Region',
      paragraphs: [
        'Hudson sits near Marlborough, which it was once part of, and within reach of Sudbury, Framingham and Natick. Those towns share some of the same older housing and climate, but each has its own mix. If you own property in more than one, the service pages for neighboring towns describe how the conditions differ.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What services are available in Hudson, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has a dedicated page describing what the work involves in a town like Hudson.',
    },
    {
      q: 'How do I request an estimate for a Hudson property?',
      a: 'Use the free estimate form on the site. Include your address, the service, and a few photos or notes about the condition of the surfaces.',
    },
    {
      q: 'Why was Hudson once called Feltonville?',
      a: 'It was a village of Marlborough called Feltonville until it was incorporated as its own town in 1866, taking the name Hudson.',
    },
    {
      q: 'Are older Hudson homes likely to have lead paint?',
      a: 'Houses built before 1978 may, and Hudson has many from the late 1800s and early 1900s. Testing and lead-safe work practices are worth asking about for any painting that disturbs old coatings.',
    },
    {
      q: 'Can one project combine interior and exterior work?',
      a: 'Yes. Many homeowners schedule exterior work in the warm season and interiors in the colder months, or request both in one estimate so the color plan stays consistent.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Hudson',
      href: '/hudson/interior-painting',
      note: 'Plaster, trim and post-war walls.',
    },
    {
      label: 'Exterior painting in Hudson',
      href: '/hudson/exterior-painting',
      note: 'River-valley damp and siding types.',
    },
    {
      label: 'Cabinet refinishing in Hudson',
      href: '/hudson/cabinet-refinishing',
      note: 'Compact kitchens and finish choices.',
    },
    {
      label: 'Commercial painting in Hudson',
      href: '/hudson/commercial-painting',
      note: 'Main Street brick and converted mill space.',
    },
    {
      label: 'Painting in Marlborough',
      href: '/marlborough',
      note: 'The neighboring city Hudson grew out of.',
    },
  ],
};
