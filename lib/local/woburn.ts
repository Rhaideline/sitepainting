import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WOBURN, MA.
 *
 * Sources opened for this file:
 *  - en.wikipedia.org Woburn, Massachusetts (ZIP codes 01801 and 01888, settlement near Horn Pond
 *    in 1640, city charter 1888, tanneries from 1668 and the Cummingsville tannery of 1823,
 *    Middlesex Canal 1803, Route 128 opened 1951, Route 93 built through town 1963,
 *    Anderson Regional Transportation Center, Count Rumford birthplace, Baldwin House)
 *  - epa.gov Renovation, Repair and Painting program page (RRP rule, Massachusetts authorized program)
 *  - lib/data.ts city entry (home ages and styles)
 * Not opened: the city website and the Massachusetts lead pages. No local historic-district rule
 * and no state lead statute is therefore stated as fact.
 */

const RRP_EXT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program',
  rules: [
    'EPA states that anyone paid to disturb paint in housing built before 1978 has to be certified in lead-safe work practices, and that sole proprietors are included.',
    'Scraping and power-washing loose paint off clapboards of a pre-1978 house is paid paint disturbance, so it lands inside that requirement.',
    'The page says about three-quarters of American homes built before 1978 still carry some lead-based paint.',
    'EPA says the rule generally does not reach owners working on their own pre-1978 home, but it does reach anyone who rents out part of the house, runs childcare in it, or buys, renovates and resells homes for profit.',
    'Massachusetts appears on EPA’s list of states that run their own authorized version of the program.',
  ],
};

const RRP_COM: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program',
  rules: [
    'EPA says renovation in childcare facilities and preschools built before 1978 may only be done by lead-safe certified firms.',
    'The same page makes landlords responsible for following the rule when work disturbs paint in rented pre-1978 housing.',
    'A mixed building, such as shops under apartments built before 1978, therefore needs the question asked before any scraping starts.',
    'Certification is tied to the firm and its trained workers, so a tenant or property manager can ask a bidder for proof before work begins.',
  ],
};

export const woburnProfile: CityProfile = {
  slug: 'woburn',
  county: 'Middlesex County',
  zips: ['01801', '01888'],
  areas: ['Horn Pond area', 'Cummingsville', 'Anderson Regional Transportation Center area'],
  housing:
    'The city data for Woburn puts the typical home in the 1960s to 1980s and lists Colonials, Ranches, Split-Levels and multi-family buildings as the common styles. Older fabric exists too: Woburn was settled in 1640 and became a city in 1888, and landmarks such as the 1790 House, the Baldwin House beside a stretch of the Middlesex Canal and the 1860 First Congregational Church show that painted wood from several centuries sits next to postwar subdivisions. The Wikipedia summary counts 17,540 housing units in 2020.',
  ground:
    'Woburn was founded beside Horn Pond, the headwater source for the Mystic River, and the Aberjona River also runs through the city. Low ground near the pond and river is damp for much of the year, while the Route 128 and Route 93 corridors are largely paved and built up. For paint, that means humid pockets near water, heavy road grime along the highways and ordinary New England freeze-thaw everywhere.',
  landmarks: [
    'Horn Pond',
    'Aberjona River',
    'Middlesex Canal (Baldwin House stretch)',
    'Count Rumford birthplace (Benjamin Thompson House)',
    '1790 House',
    'First Congregational Church (1860)',
    'Woburn Public Library (former Winn Memorial Library)',
    'Anderson Regional Transportation Center',
  ],
  roads: ['Route 128', 'Route 93'],
  permits: [RRP_EXT, RRP_COM],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'woburn/interior-painting',
  title: 'Interior Painting in Woburn, MA: Capes to Condos',
  description:
    'Interior painting for Woburn homes: 1960s to 1980s colonials, ranches and split-levels, trim and ceilings, and lead-safe prep in older houses.',
  h1: 'Interior House Painting in Woburn, Massachusetts',
  lede:
    'Walls, ceilings and trim in the ranches, split-levels and colonials that fill most of Woburn, with extra care in the older houses.',
  intro: [
    'Ask five Woburn homeowners what their house looks like inside and you will hear the same handful of answers. A ranch with a long hallway and three bedrooms off it. A split-level where the half-flight of stairs shows every scuff. A colonial with a formal living room nobody uses and a family room everybody does. The city’s own profile lists those styles, plus multi-family buildings, with most homes dating to the 1960s through the 1980s.',
    'That mix shapes an interior paint job more than any color chart. A 1970s hallway wall that has been touched up for decades behaves differently from a plaster wall in a house that was standing when Woburn became a city in 1888. This page explains how those differences change prep, order of work and the questions worth asking a painter before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Woburn House Before Choosing a Color',
      paragraphs: [
        'The first thing to settle is what the walls are made of. Postwar Woburn construction is mostly drywall over wood studs, which takes paint easily but shows every patch if the joint compound was sanded poorly. Older houses, including the ones that sit near the Horn Pond end of town and around the historic buildings, often have plaster, sometimes with a skim coat over it, sometimes with fine cracks that have been painted over for fifty years.',
        'Plaster and drywall want different primers and different patience. Hairline plaster cracks reopen if they are only filled and painted; they usually need a flexible patch system and sometimes mesh. Drywall mostly needs flat, feathered patches and a sealing primer so the repair does not flash through a glossier finish.',
        'Light matters just as much. Many ranches and splits in town have a living room facing one direction and a kitchen facing another, so one color can read warm at breakfast and gray by supper. Painting a large sample patch on two walls and looking at it morning and evening is cheap insurance.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Room Problems That Show Up in Woburn Layouts',
      intro: 'Four spots that give painters in this housing mix the most trouble.',
      items: [
        {
          title: 'The split-level stair wall',
          text: 'The wall that runs up the half-flight collects hands, bags and furniture corners. It is tall, awkward to reach and hard to touch up invisibly, so it deserves a washable finish and proper scaffolding rather than a ladder stretched at an angle.',
        },
        {
          title: 'Ranch hallways with six doors',
          text: 'A single hall can have a half dozen door casings, a linen closet and a return vent. That is a lot of trim to mask, sand and cut in. The wall itself is the quick part.',
        },
        {
          title: 'Bathrooms with a fan that never worked',
          text: 'Mildew spots on a bathroom ceiling are a ventilation signal. Paint can hide them only for a season. A mildew-resistant primer helps, and the fan duct is the real repair.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Prep When the House Predates 1978',
      intro:
        'Because so much of Woburn’s housing dates before the late 1970s, this is not a footnote. EPA’s page was read for this section.',
      permit: {
        authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov, RRP program',
        rules: [
          'EPA says paid work that disturbs paint in homes built before 1978 has to be done by someone certified in lead-safe practices.',
          'Sanding a door casing or scraping a window sash inside an older Woburn home counts as disturbing paint.',
          'EPA reports that roughly three-quarters of American houses built before 1978 still contain some lead-based paint, so an old coat under a new one is common.',
          'An owner painting their own home is generally outside the rule, but renting out a unit or running childcare in the house changes that.',
          'Massachusetts runs its own authorized program, so ask any bidder how their lead-safe credentials apply here.',
        ],
      },
    },
    {
      kind: 'steps',
      heading: 'Order of Work for a Typical Woburn Interior',
      intro: 'The sequence matters because each step protects the next.',
      steps: [
        {
          title: 'Walk the rooms and mark every flaw',
          desc: 'Use tape or sticky notes on nail pops, cracks, water stains and dents so the repair list is agreed before work begins.',
        },
        {
          title: 'Move, cover and mask',
          desc: 'Furniture goes to the room center under plastic, floors get a real drop cloth, and outlets and hardware are covered or removed.',
        },
        {
          title: 'Repair and spot-prime',
          desc: 'Patches are sanded flush, stains are sealed with a stain-blocking primer and bare spots are primed so they do not soak up finish unevenly.',
        },
        {
          title: 'Ceilings before walls',
          desc: 'Ceilings go first so drips and roller spatter land on surfaces that are about to be painted anyway.',
        },
        {
          title: 'Walls in two coats',
          desc: 'Cut-in edges and roll the field while the edge is still wet, then add a second coat once the first has fully dried.',
        },
        {
          title: 'Trim, doors and final lookover',
          desc: 'Trim and doors are last, with a walk-through in daylight and again under lamps to catch holidays and drips.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Room in a Woburn Home',
      intro: 'Sheen affects how forgiving a wall looks and how well it washes.',
      columns: ['Room', 'Common finish', 'Why it fits', 'Watch out for'],
      rows: [
        [
          'Living and dining rooms',
          'Matte or eggshell',
          'Hides small wall flaws and gives a soft look in lamp light.',
          'Matte marks easily near light switches and chair backs.',
        ],
        [
          'Hallways and stairwells',
          'Satin',
          'Wipes clean after hands and bags have touched it.',
          'Satin shows roller marks and patch edges more than eggshell does.',
        ],
        [
          'Kitchens and baths',
          'Satin or semi-gloss',
          'Moisture and cooking splatter wipe off.',
          'Gloss highlights every wall flaw, so prep has to be better.',
        ],
        [
          'Trim, doors and casings',
          'Semi-gloss or satin enamel',
          'Hard, cleanable surface that stands out crisply from the walls.',
          'Old oil enamel needs scuff-sanding and a bonding primer before latex.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Your Woburn Painter Starts',
      intro: 'A short list that prevents most mid-job surprises.',
      items: [
        'Which rooms are included, and are closets, ceilings and trim in or out?',
        'What is the repair plan for cracks, nail pops and water stains?',
        'Was the house built before 1978, and how will lead-safe practices apply?',
        'Which sheen goes in each room, and have you seen a sample on your own wall?',
        'Who moves the furniture, and what is the plan for rooms that stay in use?',
        'How many coats are planned, and what primer goes under them?',
        'How will the crew protect floors on stairs and in entry hallways?',
        'What is the cleanup plan, and when is the final walk-through?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know if the walls in my Woburn house are plaster or drywall?',
      a: 'Knock on a wall and push a thumbtack into a closet wall. Drywall sounds hollow and takes a pin easily; plaster sounds solid and resists. Homes from the 1960s onward are mostly drywall, while older houses often have plaster. The difference changes how cracks are patched and which primer goes on first.',
    },
    {
      q: 'Is it worth painting the inside of a Woburn ranch or split-level in stages?',
      a: 'Often, yes. Work can follow a plan: bedrooms first, then the main living areas, with the stair wall done when a scaffold can be set up. Staging keeps part of the house usable and lets you judge colors in daylight before committing the next rooms.',
    },
    {
      q: 'Do I need lead-safe work in my Woburn home?',
      a: 'If the house was built before 1978 and you are hiring someone to disturb paint, EPA says that person must be certified in lead-safe work practices. Owners working on their own home are generally outside the rule. Ask the bidder to explain how they contain dust, clean up and handle old trim.',
    },
    {
      q: 'Why does the paint on my basement wall keep bubbling?',
      a: 'Bubbling usually means moisture is moving through the wall. Paint over it holds only until the water pushes through again. Find the source first: a gutter dumping at the foundation, a crack, high humidity or a missing dehumidifier. Then prep and prime with a product made for masonry.',
    },
    {
      q: 'Can old oil-based trim be painted with latex?',
      a: 'Yes, with preparation. Clean off grease, scuff the gloss with sanding and apply a bonding primer. Skipping that sequence tends to give you a finish that peels in sheets at the edges of doors and casings.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Woburn',
      href: '/woburn/exterior-painting',
      note: 'The outside of a Woburn house faces different weather and different prep.',
    },
    {
      label: 'Cabinet refinishing in Woburn',
      href: '/woburn/cabinet-refinishing',
      note: 'Kitchen cabinets are often the natural next project after the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on pre-1978 paint and what it means during a repaint.',
    },
    {
      label: 'Interior painting in Framingham',
      href: '/framingham/interior-painting',
      note: 'A neighboring metro-west city with its own housing mix.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'woburn/exterior-painting',
  title: 'Exterior Painting in Woburn MA: Siding, Trim, Weather',
  description:
    'Exterior house painting in Woburn: clapboard and vinyl-era prep, pond and highway grime, freeze-thaw, and the weather windows for a lasting finish.',
  h1: 'Exterior Painting for Woburn Houses',
  lede:
    'Washing, scraping, priming and painting siding and trim on Woburn homes, planned around humidity near Horn Pond and New England winters.',
  intro: [
    'An exterior paint job in Woburn starts with a simple question: what has the house been through? Some sit near Horn Pond or the Aberjona River, where damp air lingers on north walls. Others stand a block from Route 128 or Route 93, where road film settles on everything. All of them face the same freeze and thaw that lifts paint from wood every March.',
    'Woburn was settled in 1640 and became a city in 1888, so painted wood exteriors here range from antique frames to postwar capes, colonials and split-levels. Each has its own weak spots. This page covers what to look at on your house, how to judge a bid and when the weather lets paint actually cure.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Painting Windows in the Woburn Calendar',
      intro: 'Outdoor paint needs dry surfaces and mild temperatures, and this region only gives a few good stretches.',
      items: [
        {
          title: 'Late April and May',
          text: 'Wood is drying out from the thaw, and nights are still cool. Good for washing, scraping and repairs, with painting starting once surfaces test dry.',
        },
        {
          title: 'Midsummer, with humid mornings',
          text: 'The most dependable run. Watch for humid mornings that leave dew on siding, and avoid painting a wall in full afternoon sun, which dries the film too fast.',
        },
        {
          title: 'Early fall before the short days',
          text: 'Cooler, stable days are friendly to paint, but short days mean less drying time. Check overnight lows against the can’s limits.',
        },
        {
          title: 'Deep winter, planning only',
          text: 'Poor for exterior coatings. Use these months to plan, pick colors and book spring work, and for any repairs that do not need paint.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Pond Air and Highway Grime Do to Paint',
      paragraphs: [
        'Wood siding near Horn Pond, the Aberjona River and other low ground stays damp longer after rain, especially on shaded north and east walls. That damp is where mildew starts, and mildew left under a new coat comes back through it. A proper job washes the wall with a cleaner suited to mildew, rinses well and lets the siding dry fully before anything is applied.',
        'Closer to the Route 128 and Route 93 corridors, the problem is film: road grime, soot and salt spray that deposit a gray layer on lower courses of siding. Paint will not grip a dirty surface, so washing matters as much there as scraping does. Gutter and downspout overflow adds streaks and wet spots that show up as peeling right below the eaves.',
        'Neither problem is exotic. Both are reasons to see the house in person, look at the north wall and the lower courses and describe what is found rather than quoting from a photo.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Seen on Woburn Homes and Their Paint Needs',
      columns: ['Siding', 'Typical prep', 'Paint expectations', 'Common trouble'],
      rows: [
        [
          'Wood clapboard',
          'Wash, scrape loose paint, spot-prime bare wood, caulk joints',
          'Traditional repaint cycle; fresh primer on repairs extends it.',
          'Peeling at butt joints and under window sills where water sits.',
        ],
        [
          'Cedar shingles',
          'Wash, check for rot, stain or paint after it dries',
          'Rough texture absorbs more material than smooth siding.',
          'Mildew on shaded sides and curled shingles near gutters.',
        ],
        [
          'Aluminum or vinyl siding',
          'Wash and rinse, test small area before painting vinyl',
          'Color must suit vinyl’s heat tolerance; dark colors can warp it.',
          'Chalking and faded color rather than peeling.',
        ],
        [
          'Brick or masonry trim',
          'Clean, repoint where needed, use breathable masonry coating only if painting',
          'Usually left unpainted; sealing brick can trap moisture.',
          'Efflorescence and spalling when water gets in.',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping a Pre-1978 Woburn House: What the Rule Says',
      intro:
        'Exterior prep is where old paint gets broken up and dropped into the soil, so the federal rule matters here. The EPA page was opened for these points.',
      permit: RRP_EXT,
    },
    {
      kind: 'cards',
      heading: 'Where Woburn Paint Fails First',
      items: [
        {
          title: 'Window sills and lower sash',
          text: 'Water sits on horizontal surfaces and works under the paint. Fresh primer, sealed joints and a slight slope on the sill do more than extra coats.',
        },
        {
          title: 'Fascia and soffits under clogged gutters',
          text: 'Overflow runs over the trim and soaks it. Cleaning or fixing the gutter is part of making the paint last.',
        },
        {
          title: 'Garage doors and exposed south faces',
          text: 'Afternoon sun cooks the finish and fades it unevenly. These surfaces usually fail by chalking before they peel.',
        },
        {
          title: 'Porch rails, steps and decks',
          text: 'Foot traffic, snow shoveling and standing water wear paint here. Use coatings meant for floors and horizontal wood.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Woburn Exterior',
      steps: [
        {
          title: 'Inspect and list repairs',
          desc: 'Walk the whole house, probe suspect wood with a screwdriver and note rot, failed caulk and bare siding.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Clean off mildew and grime, then leave the house to dry for a day or more, longer in shaded areas.',
        },
        {
          title: 'Scrape, sand and make repairs',
          desc: 'Remove loose paint, replace damaged boards and trim, then fill, caulk and prime.',
        },
        {
          title: 'Prime the bare spots',
          desc: 'Spot-prime raw wood and repairs so the finish coat dries evenly and holds.',
        },
        {
          title: 'Apply finish coats',
          desc: 'Paint trim and siding in sequence, working in the shade where possible and respecting the coating’s temperature range.',
        },
        {
          title: 'Check the details',
          desc: 'Walk the house in the afternoon light, touch up misses and clean up the grounds.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Painter in Woburn',
      items: [
        'Will the wall be washed and left to dry before painting?',
        'How will rot and failed trim be handled, and who makes those repairs?',
        'Is the house older than 1978, and how will paint chips be contained and cleaned up?',
        'Which primer goes on bare wood, and which finish coat goes over it?',
        'How are landscaping, windows and cars protected from drips and overspray?',
        'What is the plan if a stretch of rain interrupts the schedule?',
        'Will gutters and downspouts near the trim be checked before paint goes on?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best month to paint a house exterior in Woburn?',
      a: 'Most outdoor work is planned for late spring through early fall, when surfaces are dry and temperatures sit within the paint’s working range. Early summer is usually the most reliable, though humid mornings and sudden showers still affect the schedule.',
    },
    {
      q: 'How do I deal with mildew on the north side of my Woburn house?',
      a: 'Wash it with a cleaner made for mildew, rinse and let the siding dry fully. Painting over green or black spots hides them briefly. If shade and damp are constant, trimming back shrubs and fixing gutters will help.',
    },
    {
      q: 'Is repainting vinyl siding on a Woburn house a good idea?',
      a: 'It can, but color choice matters. Dark colors absorb heat and can warp vinyl. Use paints made for it, stay near the original color or lighter, and test a small spot first.',
    },
    {
      q: 'My paint peels right under the gutters. Why?',
      a: 'Overflowing or leaking gutters wet the trim again and again. Repainting without fixing the water source ends up in the same place. Clean, repair or re-pitch the gutter first.',
    },
    {
      q: 'Does a house near Route 128 need extra washing before painting?',
      a: 'Road film and soot do build up on siding near busy highways. Paint grips poorly to a grimy surface, so a thorough wash and rinse before scraping is worth the time.',
    },
    {
      q: 'Is it safe to scrape paint on a Woburn house built in the 1950s?',
      a: 'Treat it as possibly containing lead until tested. EPA says paid work disturbing paint in pre-1978 homes must be done by someone certified in lead-safe practices. Ask for containment, plastic sheeting and cleanup details.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Woburn',
      href: '/woburn/interior-painting',
      note: 'Inside work on the same houses, with different prep and finish choices.',
    },
    {
      label: 'Woburn painting overview',
      href: '/woburn',
      note: 'All four services in one place for Woburn.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A broader look at coatings and how they handle freeze, thaw and sun.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Dense urban housing, with different siding and access issues.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'woburn/cabinet-refinishing',
  title: 'Cabinet Refinishing in Woburn, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Woburn: 1960s to 1980s layouts, oak and laminate doors, prep and finishes, and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Woburn, MA',
  lede:
    'Sanding, priming and spraying or brushing a durable new finish on the cabinets in Woburn’s ranches, split-levels and colonials.',
  intro: [
    'Many Woburn kitchens were built when a home’s typical age was somewhere between the 1960s and the 1980s, which matches the city’s listed profile of Colonials, Ranches and Split-Levels. Their cabinets tend to share a type: solid doors with oak or maple faces, maybe a cherry stain from the eighties, plus some painted birch and the occasional laminate. The boxes are often still solid even when the finish is worn and orange.',
    'That is the case for refinishing. When the cabinet frames are square and the layout works, a new finish can change a kitchen without tearing out counters or floors. This page walks through when that works, how the job is done and where it stops being the right call.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Woburn Kitchen Decision',
      intro: 'Three paths with different effects on the layout and the disruption in your home.',
      columns: ['Option', 'What changes', 'What stays', 'Best when'],
      rows: [
        [
          'Refinish',
          'Color and finish on doors, drawer fronts and frames',
          'Layout, boxes, hinges and counters',
          'Cabinets are sound and you like the layout.',
        ],
        [
          'Reface',
          'New door and drawer fronts, veneer on frames',
          'Boxes and layout',
          'Doors are damaged but the frame is good and you want a new style.',
        ],
        [
          'Replace',
          'Everything, including layout',
          'Almost nothing',
          'Boxes are failing, the layout does not work or you want new storage.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Woburn’s 1960s to 1980s Cabinets Are Made Of',
      paragraphs: [
        'Postwar kitchens usually used plywood or particleboard boxes with solid wood or veneered faces. Oak was the favorite in the seventies and eighties, and its open grain is the main thing a painter has to deal with. Left alone, the grain telegraphs through paint as a visible texture. Filling it gives a smooth, modern look; skipping the fill gives a lightly textured, traditional finish.',
        'Some cabinets in older Woburn houses are painted wood from decades earlier, with many coats on them. Those need to be stripped back or sanded smooth and checked for chips. In a house that predates 1978, that sanding is the point where lead-safe practices apply, so ask how a contractor contains dust and cleans up.',
        'Laminate and thermofoil doors are different. They can be painted with the right bonding primer, but any lifting edge or peeling vinyl should be repaired first, and in some cases replacing those doors is a better use of money than coating them.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinet Doors Get Refinished',
      intro: 'The finish is only as good as the steps under it.',
      steps: [
        {
          title: 'Label and remove doors and drawers',
          desc: 'Every piece is numbered, hardware is bagged by location, and the doors go to a workspace so spraying and drying are under control.',
        },
        {
          title: 'Degrease first',
          desc: 'Kitchen cabinets carry decades of cooking film. If it stays on, paint will not hold, so a heavy cleaner comes before any sanding.',
        },
        {
          title: 'Sand and repair',
          desc: 'Scuff the old finish, fill dings and fix loose joints. Fill the grain on oak if you want a smooth look.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A bonding primer gives the finish something to grip on slick, stained or old surfaces.',
        },
        {
          title: 'Apply finish coats',
          desc: 'Thin coats, with sanding between, give a harder and smoother result than a thick coat applied in one pass.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Let the finish harden before doors go back on. Then align hinges, install bumpers and check every door and drawer.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Woburn Kitchen Layouts and What They Mean for the Job',
      items: [
        {
          title: 'Galley kitchens in ranches',
          text: 'Narrow room and a lot of cabinet face in a small space. Masking is tight and fumes need good ventilation, but a lighter color can open the room.',
        },
        {
          title: 'L-shaped split-level kitchens',
          text: 'Often open to a dining area, which means cabinet color has to work with the adjacent room and with sightlines from the stair landing.',
        },
        {
          title: 'Large colonial kitchens with islands',
          text: 'More doors, more drawer fronts and more finish choices. Island sides and end panels need the same care because they face the room.',
        },
        {
          title: 'Rental kitchens in multi-family buildings',
          text: 'Several units in one building may share one design. Refinishing a set at once keeps color matched across floors.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Old Finish Dust: Lead Rules for Cabinet Work',
      intro: 'Sanding is where cabinet work stirs up dust, so the pre-1978 rule is relevant. The EPA page was opened for this summary.',
      permit: {
        authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov, RRP program',
        rules: [
          'EPA says paid work that disturbs paint in housing built before 1978 requires certification in lead-safe practices.',
          'Sanding down a painted cabinet frame in a pre-1978 kitchen counts as disturbing paint.',
          'Where a unit is rented, EPA places the duty to comply on the landlord.',
          'An owner refinishing their own cabinets is generally outside the rule, though household dust still deserves careful cleanup.',
        ],
      },
    },
    {
      kind: 'checklist',
      heading: 'Before You Hand Over the Kitchen',
      items: [
        'What are the cabinets made of, and does the finish plan match that material?',
        'Will the oak grain be filled, or left visible?',
        'How are fumes and dust handled in a house you still live in?',
        'Where will doors dry and cure, and for how long?',
        'Are hinges and pulls being reused, replaced or upgraded?',
        'What cleanup protects countertops, appliances and the floor?',
        'How will touch-ups be handled after the doors go back on?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak kitchen cabinets from the 1980s be painted smooth?',
      a: 'They can. Oak’s grain is deep, so a grain filler is needed before primer if you want a smooth surface. Without it, paint will show some texture. Either result can look good, but it is worth deciding before work starts.',
    },
    {
      q: 'How long should I stay out of my kitchen after cabinets are refinished?',
      a: 'Fumes fade within days with ventilation, but the finish takes longer to fully harden than to feel dry. Treat doors gently for a couple of weeks and ask the painter about the cure time for the specific coating.',
    },
    {
      q: 'Will refinished cabinet doors chip over time?',
      a: 'Any finish can chip at edges and around pulls, especially in busy kitchens. Good prep, a bonding primer and a hard cabinet-grade topcoat reduce that risk. Soft-close bumpers also reduce impact.',
    },
    {
      q: 'Is it possible to change the cabinet color from dark to white?',
      a: 'Yes, with proper primer and extra coats. Dark stains can bleed through lighter paint, so stain-blocking primer matters. White also shows dings and grease more readily than mid-tones.',
    },
    {
      q: 'Are laminate cabinets worth refinishing?',
      a: 'Sometimes. Intact laminate takes paint with the right bonding primer. If edges are peeling or swollen, repair or replacement of the doors may be better value than coating a failing surface.',
    },
    {
      q: 'When does replacement make more sense than refinishing?',
      a: 'Replacement fits when boxes are water-damaged or sagging, drawers do not work, or the layout limits how you use the kitchen. A new finish improves looks, not function.',
    },
  ],
  links: [
    {
      label: 'Refinishing or replacing kitchen cabinets',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader comparison of the cost and effort tradeoffs.',
    },
    {
      label: 'Interior painting in Woburn',
      href: '/woburn/interior-painting',
      note: 'Walls and trim around the kitchen get coordinated with cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'Another metro-west town with similar mid-century kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your cabinets and kitchen.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'woburn/commercial-painting',
  title: 'Commercial Painting in Woburn, MA: Offices & Retail',
  description:
    'Commercial painting in Woburn: offices, retail and multi-tenant buildings near Route 128 and Route 93, after-hours scheduling and occupied-space planning.',
  h1: 'Commercial Painting for Woburn Businesses',
  lede:
    'Offices, storefronts and multi-tenant buildings repainted around the Route 128 and Route 93 corridors with minimal disruption to the people inside.',
  intro: [
    'Woburn grew as a place where roads meet. Route 128 opened in 1951 and Route 93 was built through the city in 1963, and a good part of the city’s commercial life has gathered around those corridors and the Anderson Regional Transportation Center. That means a lot of buildings are used all day by tenants, customers and staff who cannot simply leave for a week.',
    'Painting a business here is mostly a scheduling problem with a coating problem inside it. This page covers the building types you are likely to own or lease, how to phase work around occupants and what to ask before signing a proposal.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Phasing a Repaint Around an Occupied Woburn Building',
      intro: 'The order of work is the plan.',
      steps: [
        {
          title: 'Walk the site with the property manager',
          desc: 'Mark tenant spaces, shared corridors, loading areas and hours when each is free. Note anything sensitive: server rooms, labs or stock.',
        },
        {
          title: 'Choose zones, not whole floors',
          desc: 'Splitting a building into zones keeps part of it open. Each zone gets prepped, painted and released in a few days.',
        },
        {
          title: 'Move work to off-hours where required',
          desc: 'Evenings and weekends suit offices and retail. Notices go out in advance so staff and customers know what to expect.',
        },
        {
          title: 'Protect, paint and ventilate',
          desc: 'Floors, counters and equipment are covered. Low-odor coatings and fans help the space reopen quickly.',
        },
        {
          title: 'Hand each zone back clean',
          desc: 'Walk the finished area with the manager, touch up, clear debris and reopen before moving on.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Woburn and What They Ask of Paint',
      items: [
        {
          title: 'Office and tech suites near the highways',
          text: 'Drywall, glass and acoustic ceilings dominate. Walls take the abuse; ceilings are usually left alone. Work typically happens after hours with minimal odor.',
        },
        {
          title: 'Retail and restaurant storefronts',
          text: 'Entry areas take heavy wear and need washable finishes. Exterior trim and signage bands face weather and road film.',
        },
        {
          title: 'Warehouse bays and rolling doors',
          text: 'Large wall areas, rolling doors and concrete floors call for coatings made for abrasion and cleanability, plus lift or scaffold access.',
        },
        {
          title: 'Mixed buildings with apartments above',
          text: 'Common stairs, hallways and entries serve both residents and businesses, which brings scheduling and lead-safety questions together.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices for Woburn Commercial Interiors',
      columns: ['Area', 'Typical coating', 'Reason', 'Consideration'],
      rows: [
        [
          'Offices and conference rooms',
          'Low-odor eggshell or matte',
          'Reopens fast, hides drywall flaws.',
          'Lighter sheens show scuffs in corridors.',
        ],
        [
          'Corridors and lobbies',
          'Scrubbable satin',
          'Takes cart and bag contact.',
          'Plan touch-ups with leftover paint kept in labeled cans.',
        ],
        [
          'Restrooms and kitchens',
          'Moisture-resistant semi-gloss',
          'Resists humidity and wipe-downs.',
          'Surface prep matters more than the coating.',
        ],
        [
          'Warehouse walls and floors',
          'Industrial enamel or epoxy',
          'Handles abrasion and cleaning.',
          'Cure time and slip resistance should be planned with operations.',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Commercial and Mixed Buildings: Lead Rule Check',
      intro:
        'Older Woburn buildings with childcare or apartments need one more check before scraping. The EPA page was opened for this.',
      permit: RRP_COM,
    },
    {
      kind: 'prose',
      heading: 'Weather and Road Film on Woburn Exteriors',
      paragraphs: [
        'Commercial exteriors near the highways collect grime faster than houses on side streets. Pressure washing before any coating is not optional: paint does not bond to a surface covered in road film, and salt residue from winter plows shows up under new paint as blistering. Metal doors, railings and bollards need rust treatment and a primer made for metal before finish.',
        'Weather also drives scheduling. Exterior coatings want dry surfaces and mild temperatures, which in this region mean late spring through early fall. Work on signage bands, trim and entries should be planned so it does not run into a rainy week, and parking-lot work should be staged to leave access open for customers.',
        'For a landlord, the useful question is the cycle. Entries, trim and metal wear out faster than main wall surfaces. Painting them on a shorter rotation keeps the property looking cared for without repainting the whole building.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in a Commercial Painting Proposal',
      items: [
        'Exact areas, floors and surfaces included, with a room schedule.',
        'Working hours, and who notifies tenants and staff.',
        'Coating types by area, including low-odor choices for occupied space.',
        'Access equipment: lifts, scaffolds and who arranges permits for them.',
        'Protection for floors, furniture, equipment and sensitive rooms.',
        'Lead-safe plan for buildings built before 1978.',
        'Cleanup, waste handling and final walk-through steps.',
        'Touch-up plan and paint records for the property file.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Woburn office be painted while employees are working?',
      a: 'Often, using zones and after-hours work. Quiet, low-odor coatings and clear notices help. Some areas, such as server rooms or reception, may need to be handled at night or on a weekend.',
    },
    {
      q: 'What should a tenant in a Woburn multi-tenant building ask the landlord before painting?',
      a: 'Check your lease for restoration and approval terms, ask which colors and finishes are allowed and confirm who is responsible for paint in shared and in-suite areas. Get approvals in writing before work starts.',
    },
    {
      q: 'Why do exterior paint jobs near Route 128 fail faster?',
      a: 'Road film, soot and winter salt build up on surfaces and weaken the bond when coatings are applied over them. Thorough washing and the right primer on metal reduce the problem.',
    },
    {
      q: 'Do commercial warehouse floors need special coatings?',
      a: 'Usually. Concrete floors under forklifts and carts need coatings made for abrasion. Moisture in the slab also matters, so a moisture test is a reasonable step before choosing a system.',
    },
    {
      q: 'Does the lead rule apply to a storefront with apartments above it?',
      a: 'If the building was built before 1978 and the apartments are rented, EPA says landlords must follow lead-safe rules when work disturbs paint. Ask the painter how they are certified and how they will contain dust.',
    },
    {
      q: 'How often should a retail storefront be repainted?',
      a: 'Entries and trim wear faster than walls. Many owners refresh those areas more often than the full facade. Check for peeling, chalking and rust each spring after the winter salt season.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and coating choices at a broader level.',
    },
    {
      label: 'Exterior painting in Woburn',
      href: '/woburn/exterior-painting',
      note: 'Weather and prep issues apply to storefronts as well as houses.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'Another commercial corridor city west of Woburn.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building and schedule in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const woburnPages: LocalPage[] = [interior, exterior, cabinets, commercial];

/* ────────────────────────────────────────────────────────────────────────── */

export const woburnHub: LocalPage = {
  key: 'woburn',
  title: 'Painters in Woburn, MA: Homes and Businesses',
  description:
    'House and business painting in Woburn, Massachusetts. See what each service involves in a city of Horn Pond, Route 128 and mixed housing eras.',
  h1: 'Painting Services in Woburn, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting, explained for a city that mixes colonial-era roots, postwar neighborhoods and busy highway corridors.',
  intro: [
    'Woburn was settled in 1640 near Horn Pond and incorporated as a city in 1888. Since then it has been a tannery town, a canal stop and a rail and highway crossroads, and the buildings reflect it. You can find an 1860 church, a house tied to Count Rumford’s birthplace and a stretch of the Middlesex Canal near the Baldwin House, all within a city that is mostly made of mid-century homes.',
    'That is the setting for any painting decision here. The right approach for a split-level off a side street is not the one for a storefront near Route 128 or a pre-war multi-family. Below is a map of the four services we offer in Woburn and what is different about each in this city.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Services, Seen Through Woburn',
      items: [
        {
          title: 'Interior work in ranches, splits and colonials',
          text: 'The city profile lists those styles, mostly from the 1960s to the 1980s. Interior jobs turn on wall type, trim and lead-safe prep in older houses.',
        },
        {
          title: 'Exterior work with pond damp and road film',
          text: 'Houses near Horn Pond and the Aberjona River stay wet, and those near the highways collect grime. Washing and drying set the schedule.',
        },
        {
          title: 'Cabinet refinishing for aging kitchens',
          text: 'Oak and painted birch boxes from past decades are often sound. Refinishing changes the look without a gutted kitchen.',
        },
        {
          title: 'Commercial painting around the corridors',
          text: 'Offices, shops and multi-tenant buildings need phased, after-hours plans so businesses stay open.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A City Built on Water, Rail and Road',
      paragraphs: [
        'Horn Pond sits at the origin of the city, and the Aberjona River runs through it. Low, damp ground near water behaves differently from high, dry lots, and that shows up in paint as mildew on north walls, bubbling in basements and slow drying times in spring.',
        'The Middlesex Canal opened in 1803, the Boston and Lowell Railroad reached the city in 1835 and Route 128 followed in 1951, with Route 93 coming through in 1963. Each layer of transport brought new construction, so a single street can hold buildings from several eras. Painters who treat them all the same tend to run into trouble with old finishes.',
        'Today the Anderson Regional Transportation Center anchors a commuter and intercity hub, and businesses gather along the highway corridors. For a property owner, the practical takeaway is that Woburn’s buildings are used hard, which makes washable finishes and good scheduling more important than the color name.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule Worth Knowing in Woburn',
      intro: 'Because so many local buildings are older, the pre-1978 lead rule comes up often. The EPA page below was opened for this section.',
      permit: {
        authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov, RRP program',
        rules: [
          'The trigger is the year the building was built: before 1978.',
          'Paid work that disturbs paint there is meant for a certified lead-safe firm and trained workers.',
          'Owners working on their own homes are generally exempt, with exceptions for rentals and childcare.',
          'Massachusetts operates its own authorized program under EPA oversight.',
        ],
      },
    },
    {
      kind: 'steps',
      heading: 'How to Start a Woburn Painting Project',
      steps: [
        {
          title: 'Decide what is wrong, not just what you want',
          desc: 'Peeling, stains, dated color or wear. The problem determines the prep, which determines the schedule.',
        },
        {
          title: 'Find your house’s age',
          desc: 'Build year drives lead-safe planning and the likely wall and trim material.',
        },
        {
          title: 'Pick a service page and read the details',
          desc: 'Each of the four service pages covers prep, materials and questions for that kind of job.',
        },
        {
          title: 'Send the online form',
          desc: 'Describe the rooms or building, the age and your timing. A free estimate request goes through the form on this site.',
        },
        {
          title: 'Compare scope, not only numbers',
          desc: 'Check that each proposal covers the same prep, coats and cleanup before comparing.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Woburn Property Notes to Gather Before You Ask',
      items: [
        'Approximate year built and any past additions.',
        'Siding type outside and wall type inside, if you know them.',
        'Spots with damp, mildew, peeling or stains.',
        'Whether part of the building is rented or used for childcare.',
        'Preferred timing and any tenant or business hours to respect.',
        'Photos of problem areas, taken in daylight.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Woburn Property Needs Which Page',
      columns: ['Property', 'Start with', 'Why'],
      rows: [
        ['Mid-century ranch or split-level', 'Interior painting', 'Hallways, stair walls and trim shape the work.'],
        ['House near Horn Pond or the river', 'Exterior painting', 'Damp and mildew are the main wear factors.'],
        ['Dated oak kitchen', 'Cabinet refinishing', 'Sound boxes can take a new finish.'],
        ['Office, shop or warehouse', 'Commercial painting', 'Occupied-space phasing is the main concern.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of buildings do painters in Woburn work on most?',
      a: 'The city profile lists Colonials, Ranches, Split-Levels and multi-family buildings among common styles, with a typical age of the 1960s to 1980s. Commercial work centers on offices, shops and light industrial space near the main corridors.',
    },
    {
      q: 'Why is paint more of a problem near Horn Pond?',
      a: 'Damp air lingers near water and in low ground. Shaded siding stays wet longer, which feeds mildew and slows drying. Good prep and dry-weather scheduling matter more there.',
    },
    {
      q: 'Does lead paint matter for a Woburn house built in the 1960s?',
      a: 'Yes, for any home built before 1978. EPA says paid work disturbing paint in such homes must use certified lead-safe practices, and about three-quarters of those homes still contain some lead-based paint.',
    },
    {
      q: 'How do I ask for an estimate for a Woburn property?',
      a: 'Use the online form on the site. Include the address area, building type, rooms or exterior surfaces and your timing.',
    },
    {
      q: 'Can one painter handle both inside and outside work?',
      a: 'Many property owners combine services to reduce scheduling. Ask whether the proposal covers each scope separately so you can compare and phase the work.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Woburn',
      href: '/woburn/interior-painting',
      note: 'Rooms, walls and trim in the city’s typical houses.',
    },
    {
      label: 'Exterior painting in Woburn',
      href: '/woburn/exterior-painting',
      note: 'Siding, trim and weather windows.',
    },
    {
      label: 'Cabinet refinishing in Woburn',
      href: '/woburn/cabinet-refinishing',
      note: 'Kitchen cabinets from the 1960s to the 1980s.',
    },
    {
      label: 'Commercial painting in Woburn',
      href: '/woburn/commercial-painting',
      note: 'Offices, retail and warehouse space.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send the online form to start.',
    },
  ],
};
