import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * ANDOVER, MA: local research sheet and pages.
 *
 * Sources opened for this file:
 *  - EPA Renovation, Repair and Painting (RRP) program page,
 *    epa.gov/lead/renovation-repair-and-painting-program (page updated Nov 2026)
 * Background read in search results (not used as permit claims):
 *  - Shawsheen Village planned 1906-1924 by the American Woolen Company
 *  - Ballardvale as the first planned mill village on the Shawsheen River,
 *    with a local historic district established in 1995
 * Town pages on andoverma.gov could not be opened, so no local-district
 * permit fact is stated; the pages tell owners to confirm their address.
 */

const RRP_RULE: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified in lead-safe work practices, and their workers to be trained.',
    'The requirement covers every firm doing that work, including sole proprietors.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent out any part of the house, run a childcare business in it or flip houses for profit.',
    'EPA recommends that homeowners hire a lead-safe certified contractor, and it lists Massachusetts among the states authorized to run their own version of the program, so confirm the state’s current requirements too.',
  ],
};

const HUB_RRP: PermitFact = {
  authority: 'EPA RRP Program (homeowner guidance)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'A painter who is paid to disturb paint in a house or child-occupied facility built before 1978 has to hold the EPA lead-safe certification, and that includes one-person firms.',
    'Landlords, childcare operators and house flippers are not exempt even when they do the work themselves.',
    'A homeowner painting their own pre-1978 house is generally outside the rule, though EPA still suggests hiring a certified firm.',
    'EPA lists Massachusetts among the states running an authorized program of its own, so state rules apply alongside the federal ones.',
  ],
};

export const andoverProfile: CityProfile = {
  slug: 'andover',
  county: 'Essex County',
  zips: ['01810'],
  areas: ['Andover Center (Main Street)', 'Shawsheen Village', 'Ballardvale', 'West Andover', 'Abbot Village (Dundee Park area)', 'Marland Village (Stevens Street)'],
  housing:
    'Andover mixes centuries of building in one town: antique houses near the center that date to the colonial and early federal periods, mill-village housing in Ballardvale and in Shawsheen Village (planned between 1906 and 1924 by the American Woolen Company), and a large body of mid-century and later colonials, Georgians, capes and contemporaries on the surrounding streets. Much of it was built before 1978, which puts lead-safe rules in play for a lot of repaint work.',
  ground:
    'The Shawsheen River runs through town and powered the mills that created the village centers, so older neighborhoods sit low and close to water while the outer streets sit higher. Exterior paint here faces a full New England cycle: humid summers, freeze-thaw springs and snow-and-salt winters.',
  landmarks: [
    'Phillips Academy',
    'Shawsheen River',
    'Shawsheen Village',
    'Ballardvale mill village',
    'Dundee Park',
    'Main Street downtown',
  ],
  roads: ['Route 28', 'Route 125', 'Route 133', 'Interstate 93', 'Interstate 495', 'Main Street'],
  permits: [RRP_RULE],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'andover/interior-painting',
  title: 'Interior Painting in Andover, MA: Old Homes, Clean Prep',
  description:
    'Interior painting for Andover MA homes: plaster walls, wide trim, lead-safe prep in pre-1978 houses and how to plan rooms, color and timing.',
  h1: 'Interior Painting for Andover Homes',
  lede:
    'Walls, ceilings and trim in everything from antique center-of-town houses to mill-village cottages and later suburban colonials.',
  intro: [
    'Andover does not have one kind of interior. Walk a few blocks from Main Street and you pass antique houses with plaster walls that have been skimmed and repainted many times. Head toward Ballardvale or Shawsheen Village and the rooms are smaller, with tall baseboards and door casings that the original mill-era builders took seriously. Out on the later streets, builders put up colonials, Georgians and contemporaries with drywall, flat ceilings and open plans.',
    'Each of those needs a different first hour on the job. Plaster needs to be sounded for loose areas and patched with the right compound. Layered trim needs sanding and a primer that will bond to old oil-based coats. And because a large share of Andover housing was built before 1978, the prep itself, not just the painting, is something you should ask about before you hire anyone.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading an Andover Room Before a Brush Touches It',
      paragraphs: [
        'The age of the house tells you most of what you need to know. In an antique home near the center, walls often show hairline map cracking where lath and plaster have moved with a century of seasons. Those cracks reopen if they are covered only with paint, so the sound approach is to cut them, fill them with setting compound or mesh them, then prime the patch so it does not flash through the finish coat.',
        'In mill-village houses, the issue is often layers. Several generations of paint build up on windows, casings and stair parts until profiles go soft and doors stick. Stripping every surface is not always necessary, but feathering edges, scraping loose coats and priming bare spots is what keeps the new coat from peeling in a year.',
        'Newer homes bring other problems: nail pops in drywall, tape seams that show in raking light from a big window, and builder-grade flat paint that marks if you wipe it. A washable finish in kitchens, baths and hallways makes a bigger practical difference than most color decisions.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Houses: What the EPA Lead-Safe Rule Means in Your Home',
      intro:
        'Because so much of Andover’s housing predates 1978, this is not a footnote. It decides how a painter has to work around you and your family.',
      permit: RRP_RULE,
    },
    {
      kind: 'cards',
      heading: 'Where Andover Interiors Usually Need Extra Attention',
      intro: 'Four spots we would look at first when walking through a house here.',
      items: [
        {
          title: 'Stair halls with tall walls',
          text: 'Center-hall colonials and Georgians often have two-story stair halls. They need scaffolding or a ladder platform, and the work is easy to underbid if nobody measures the height.',
        },
        {
          title: 'Built-in cabinets and window seats',
          text: 'Older Andover houses frequently have built-ins painted many times over. Hinges, latches and glass stops should come off or be masked, not painted shut.',
        },
        {
          title: 'Ceiling stains that keep coming back',
          text: 'A ceiling stain that returns after repainting usually means moisture is still arriving from a roof or pipe. Stain-blocking primer hides it; repair stops it. Ask which one is being proposed.',
        },
        {
          title: 'Radiator and pipe zones',
          text: 'Many older houses still have radiators. Painting behind them needs a long-handle roller or a removal plan, and the paint on the radiators themselves needs a heat-rated product.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Repair Method by Wall Type',
      intro: 'The same dent is fixed differently depending on what is underneath it.',
      columns: ['Surface', 'Typical Andover setting', 'Preferred repair', 'Watch for'],
      rows: [
        [
          'Plaster over lath',
          'Antique and early 20th-century houses',
          'Re-adhere or cut out loose sections, fill, mesh larger cracks, prime patches',
          'Bouncy areas that signal detached plaster behind the paint',
        ],
        [
          'Drywall',
          'Mid-century additions and later houses',
          'Set nail pops, skim seams, spot-prime',
          'Flat paint that flashes where patches were not primed',
        ],
        [
          'Wood trim with heavy buildup',
          'Mill-village and center-of-town houses',
          'Scrape, feather, sand and prime with a bonding primer',
          'Profiles that vanish under thick coats',
        ],
        [
          'Skim-coated old walls',
          'Houses refreshed in earlier renovations',
          'Test for adhesion, then prime before finish coats',
          'Peeling at corners where the skim coat was thin',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Room-by-Room Sequence That Keeps Your House Livable',
      intro: 'Interior work happens around people, pets and furniture. This is a sensible order for a whole-house project.',
      steps: [
        {
          title: 'Walkthrough with a list',
          desc: 'Every room is checked for cracks, stains, trim condition and sheen, and the list becomes the written scope you can compare between bidders.',
        },
        {
          title: 'Containment and protection',
          desc: 'Floors, stairs and furniture are covered, vents are masked and, in pre-1978 houses, lead-safe containment is set up before disturbing paint.',
        },
        {
          title: 'Repairs and priming',
          desc: 'Patching and spot-priming happen before any finish paint is opened, so the repairs cure and sand cleanly.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top to bottom means drips land on surfaces that are still to be painted, and trim gets its crisp final coat last.',
        },
        {
          title: 'Final walk and touch-up',
          desc: 'Rooms are checked in daylight and again with lamps on, which is when missed spots and uneven sheen show.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Painter Who Walks Your Andover House',
      items: [
        'Is the house older than 1978, and how will the crew handle sanding and scraping if so?',
        'Are you certified under the EPA lead-safe program, and can I see the certification?',
        'What is the plan for plaster cracks: fill and prime, or fill and cover?',
        'Which rooms get which sheen, and what is it based on?',
        'Will trim be brushed, sprayed and back-brushed, or rolled?',
        'How are floors, stair treads and furniture protected between days?',
        'What happens if repairs reveal more damage than expected, and who approves that change?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around the Andover Calendar',
      items: [
        {
          title: 'Heated-house weeks, late winter',
          text: 'Heating is on, which keeps humidity low and paint drying evenly, though you may be limited in opening windows for ventilation.',
        },
        {
          title: 'The booking rush of April',
          text: 'A busy time for bookings. Humidity climbs, so ask how drying times are handled in damp weeks.',
        },
        {
          title: 'Cracked-window weeks of midsummer',
          text: 'Open windows help odors clear, but high humidity can slow cure on trim. Plan breathing room between coats.',
        },
        {
          title: 'Pre-holiday October',
          text: 'Many owners prepare for the holidays. Booking earlier than October gives more choice of dates.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my 1950s Andover house need lead-safe painting practices?',
      a: 'Any home built before 1978 can contain lead paint, and EPA’s rule requires paid contractors who disturb painted surfaces in such homes to be certified in lead-safe work. A testing kit or lab test can confirm what is on your walls and trim, and a good painter will explain how they contain dust either way.',
    },
    {
      q: 'Can plaster walls in an old Andover house be painted without replacing them?',
      a: 'Usually, yes. Plaster that is firmly attached can be repaired and painted. Areas that sound hollow or move under pressure should be addressed first. The right call depends on how much of the wall is affected, which is why an in-person look matters.',
    },
    {
      q: 'How do I choose colors for a house near a historic area of town?',
      a: 'Interior colors are generally your own choice, since local historic review in Massachusetts is about exterior changes visible from a public way. Look at samples at different times of day, because small north-facing rooms in older houses read cooler than the chip suggests.',
    },
    {
      q: 'Should I paint my kitchen and bath walls with a different finish than the living room?',
      a: 'Often yes. Satin or a washable matte holds up better to steam and splatter than a flat finish, while living areas can use a softer sheen. Ceilings in baths typically do better with a moisture-resistant formula.',
    },
    {
      q: 'What should be moved out of the room before painters arrive in an Andover home?',
      a: 'Small items, wall hangings and breakables should go, and large furniture is usually pulled to the center and covered. Ask in advance who moves what, because heavy pieces like pianos and built-ins are often left in place.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Andover',
      href: '/andover/exterior-painting',
      note: 'The outside of the house, planned around siding, weather and season.',
    },
    {
      label: 'Cabinet refinishing in Andover',
      href: '/andover/cabinet-refinishing',
      note: 'When walls are fresh but the kitchen still looks dated.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a homeowner.',
    },
    {
      label: 'Start a free estimate request',
      href: '/contact',
      note: 'Describe the rooms and the age of the house in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'andover/exterior-painting',
  title: 'Exterior House Painting in Andover, MA: Weather & Siding',
  description:
    'Exterior painting in Andover MA: clapboard, shingle and trim prep for freeze-thaw, humidity and river-valley dampness, plus the best seasons to schedule.',
  h1: 'Exterior House Painting in Andover, Massachusetts',
  lede:
    'Siding, trim, doors and porches painted for a town where humidity, snow and salt all take a turn on the finish.',
  intro: [
    'Andover paint lives through a full run of New England weather. Humid summers feed mildew on shaded north walls. Spring freeze-thaw pushes moisture in and out of wood. Winter brings snow against foundations, plow spray near the roads, and salt that follows the traffic from Route 28, Route 125 and Interstate 93.',
    'The houses have their own demands. Antique clapboard near the center, shingled mill-village cottages in Ballardvale and Shawsheen Village, and later colonials with newer siding all age differently. A painter who treats them identically will give you a finish that fails first on the oldest surface. The prep decisions, more than the paint, are what you should be comparing in bids.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Choosing the Painting Window for an Andover Exterior',
      intro: 'Exterior paint wants dry surfaces and moderate temperatures. In this area that points to a few good stretches.',
      items: [
        {
          title: 'After the May dry-out',
          text: 'Once wood has dried out from the thaw, May and early June give long days and mild temperatures, but check that shaded walls are truly dry first.',
        },
        {
          title: 'June sun on south walls',
          text: 'Reliable weather, though direct sun on south walls can dry paint too quickly. Crews often follow the shade around the house.',
        },
        {
          title: 'The August-to-September stretch',
          text: 'Cooler mornings and lower humidity make this a favorite window, but nights below the product’s minimum temperature will end the season.',
        },
        {
          title: 'Snow months on the calendar',
          text: 'Not a time for exterior coatings. Use it to plan, choose colors and book the next opening.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding and Trim Types Found Around Andover',
      columns: ['Surface', 'Where you see it', 'Prep that matters', 'Typical failure'],
      rows: [
        [
          'Wood clapboard',
          'Antique and early 20th-century houses',
          'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints that move',
          'Peeling at lower courses where moisture wicks up',
        ],
        [
          'Cedar shingles',
          'Capes and cottages, including mill-village homes',
          'Clean, let dry, back-brush stain or paint into the texture',
          'Fading and mildew on shaded sides',
        ],
        [
          'Fiber cement or composite',
          'Newer additions and recent re-siding',
          'Wash, check factory finish, prime cut ends',
          'Chalking and edge cracks if caulk is missed',
        ],
        [
          'Vinyl or aluminum',
          'Mid-century houses that were re-sided',
          'Clean thoroughly; use a paint made for the material and a color not darker than the original',
          'Warping if dark colors absorb too much heat',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Weather Does to Paint on Andover Houses',
      items: [
        {
          title: 'Shaded north walls grow mildew',
          text: 'Trees and the dampness of older, lower neighborhoods near the Shawsheen keep some walls wet. Washing with the right cleaner before painting matters more than an extra coat.',
        },
        {
          title: 'Freeze-thaw breaks weak caulk',
          text: 'Gaps at trim, corners and window heads open and close with temperature. Old rigid caulk cracks and lets water behind the paint.',
        },
        {
          title: 'Salt spray at the roadside',
          text: 'Houses facing busier roads see winter spray on lower walls, garage doors and railings, which shortens life on metal parts without rust-inhibiting primer.',
        },
        {
          title: 'Sun on south and west sides',
          text: 'UV fades dark colors first and dries out wood, so these elevations often need attention a year or two ahead of the others.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Houses Near Phillips Academy and the Center: Older Wood, Careful Hands',
      paragraphs: [
        'Around the center of town, many houses carry paint that has been renewed many times. That heavy buildup is beautiful when it is sound, and trouble when it is not. Where it has alligatored or lifted in sheets, the old coats need to come off back to a stable layer. Because these houses are very likely older than 1978, any scraping or sanding falls under lead-safe work rules for paid painters.',
        'Details do the heavy lifting on this type of house: cornices, window hoods, corner boards and porch posts. Water gets into the end grain at these spots first. Priming exposed ends, sealing joints and keeping fine details sharp is what separates a repaint that lasts from one that is only fresh.',
        'If your property sits in a local historic district, exterior color or material changes visible from a public way may need approval before work. We could not open the town’s pages for this write-up, so confirm your address with the Andover town offices before settling on a new color.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Own House First: An Exterior Condition Checklist',
      items: [
        'Look at the lowest clapboards or shingles for peeling, soft wood or stains.',
        'Press a screwdriver into window sills and door thresholds to find rot.',
        'Check the caulk lines at corners, trim and where siding meets masonry.',
        'Note which side of the house gets least sun and shows mildew.',
        'Look under eaves and at gutter ends for water streaks.',
        'Look at the last time the house was painted and what color it was.',
        'Check whether bushes touch the siding and need cutting back before work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Proper Exterior Repaint Moves Around an Andover House',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Dirt, mildew and chalk go first. Paint will not hold on a dirty surface, and wet wood will trap moisture.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint is removed, rotted boards are cut out and replaced, and failed caulk is dug out. In pre-1978 homes this stage is done with lead-safe containment.',
        },
        {
          title: 'Spot-prime and seal',
          desc: 'Bare wood and patches get primer, and fresh caulk goes into moving joints.',
        },
        {
          title: 'Finish coats in dry weather',
          desc: 'Two coats on most surfaces, applied when temperature and humidity are within the label range, with attention to the sun’s path around the house.',
        },
        {
          title: 'Cleanup and walk-around',
          desc: 'Drop cloths, tape and debris go, and you walk the whole exterior with the crew lead to catch misses.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Bid: What Should Be Written Down',
      paragraphs: [
        'A good exterior proposal names the surfaces, the prep on each, the number of coats and the product line. It says who handles carpentry repairs and how replaced boards will be priced. It also states how the crew will protect shrubs, walks and windows.',
        'Vague bids like "prep and paint exterior" make it impossible to compare. Ask each painter to separate prep from painting, and to tell you what they will do if hidden rot appears behind a board.',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house in Andover?',
      a: 'Late spring through early fall, when it has been dry for a few days and overnight lows stay above the coating’s minimum. Late summer is popular because humidity often eases, but good dates fill up early.',
    },
    {
      q: 'Why does the paint on the north side of my Andover house peel first?',
      a: 'That side stays damp. Without sun to dry it, moisture works behind the paint, mildew grows and adhesion fails. Better washing, priming and sometimes a mildew-resistant finish help, and so can trimming back plants.',
    },
    {
      q: 'Can an exterior be painted if it still has old lead paint on it?',
      a: 'Yes, with the right work practices. Paid contractors working on pre-1978 houses must be certified in lead-safe methods, which means containing debris and cleaning thoroughly. Ask for proof of certification before hiring.',
    },
    {
      q: 'Is it worth replacing rotted trim before repainting?',
      a: 'In most cases yes. Painting over soft wood hides the problem for a season and then the paint fails over it. Replacing or repairing the board first gives the finish something solid to bond to.',
    },
    {
      q: 'Do I need approval to change my house color in Andover?',
      a: 'It depends on whether your property is in a local historic district. Most houses are not, but if yours is, ask the town office about review before you buy paint. Keeping the same color is usually treated differently than changing it, so ask about your case.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Andover',
      href: '/andover/interior-painting',
      note: 'Plan the inside while the exterior crew is booked.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product choice interacts with humidity and freeze-thaw.',
    },
    {
      label: 'Exterior painting in North Andover',
      href: '/north-andover/exterior-painting',
      note: 'The neighboring town, with its own housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share siding type and the age of the house in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'andover/cabinet-refinishing',
  title: 'Cabinet Refinishing in Andover, MA: Kitchens by Era',
  description:
    'Cabinet refinishing for Andover MA kitchens: when painting makes sense, how boxes and doors are prepped, and when to replace instead.',
  h1: 'Kitchen Cabinet Refinishing in Andover',
  lede:
    'Painting and refinishing existing cabinet boxes, doors and drawer fronts, in kitchens built across several eras.',
  intro: [
    'A kitchen in an Andover antique looks nothing like one in a 1960s cape or a later colonial. The first may have a few built-ins and a pantry. The second has narrow, builder-grade boxes with plain doors. The third often has oak raised-panel cabinets with a heavy honey finish. Each is a candidate for refinishing, and each wants a different plan.',
    'Refinishing keeps the cabinet boxes you already own. That matters in houses where the layout is working and where the original cabinetry is solid wood. The question is whether the boxes are sound, the doors fit and the finish is the only problem. If so, refinishing is worth pricing against replacement.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Andover Kitchens and What Each Needs',
      items: [
        {
          title: 'The antique with built-ins',
          text: 'Painted many times, sometimes with glass doors and beaded face frames. Refinishing here means careful stripping or sanding of layers and keeping the character intact.',
        },
        {
          title: 'The mid-century cape or ranch',
          text: 'Plain flat-panel doors, small boxes and metal hardware. These respond well to a smooth painted finish and new pulls, and boxes are often sturdier than they look.',
        },
        {
          title: 'The 1980s and 1990s oak kitchen',
          text: 'Heavy grain, orange-tinted clear coat and raised panels. Grain filling and bonding primer decide whether the paint looks smooth or textured.',
        },
        {
          title: 'The later kitchen with thermofoil or laminate',
          text: 'Peeling or swollen thermofoil usually cannot be refinished well. Replacing the doors and refinishing the boxes can be a middle path.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Prep Decides Whether a Painted Cabinet Lasts',
      paragraphs: [
        'Cabinet doors take hands, steam and splatter every day, and kitchens near a stove hold grease that blocks adhesion. The first job is a degreasing wash. After that comes sanding or scuff-abrading, repair of dings and a bonding primer made for slick or previously finished surfaces.',
        'Spraying generally gives a smoother finish than brushing, because it avoids brush marks on flat panels. It needs masking of the rest of the kitchen, ventilation and a place to lay doors flat while the finish cures. Ask where the work will be done, in your house or in a shop.',
        'Curing is a separate thing from drying. A cabinet may feel dry in a day, but the coating keeps hardening for days or weeks. Gentle use at first helps avoid dents and sticking at door edges.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint the Boxes, Swap the Doors, or Start Over?',
      intro: 'The right answer depends on layout, box condition and what bothers you about the kitchen.',
      columns: ['Option', 'Good when', 'Not great when', 'Disruption'],
      rows: [
        [
          'Paint or refinish existing',
          'Boxes are solid and layout works',
          'Boxes are water-damaged or doors are warped',
          'Doors are off for several days; the kitchen stays usable',
        ],
        [
          'New doors on old boxes',
          'Door style is the problem but boxes are good',
          'Boxes are out of square or too small',
          'A longer wait for custom doors',
        ],
        [
          'Full replacement',
          'You want a new layout or the boxes are failing',
          'Budget is limited and layout is fine',
          'Several weeks without a working kitchen',
        ],
        [
          'Leave as is, repaint walls',
          'Cabinets are in good shape and only the wall color is dated',
          'Finish is chipped or yellowed',
          'Minimal',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens Between Taking Off the Doors and Hanging Them Back',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Every door and drawer gets a number so it returns to its own opening. Hinges and pulls are bagged by position.',
        },
        {
          title: 'Degrease and sand',
          desc: 'Cabinet faces, boxes and the inside edges of openings are cleaned and abraded so the primer can grip.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, old hardware holes and open grain are filled and sanded flush. Oak grain is filled if a smooth look is the goal.',
        },
        {
          title: 'Prime and coat',
          desc: 'A bonding primer goes on, then multiple thin coats with light sanding between them for smoothness.',
        },
        {
          title: 'Cure, reinstall and adjust',
          desc: 'Doors go back after the finish is hard enough to handle, hinges are adjusted for even gaps, and soft-close hardware can be added.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Commit to Refinishing Your Cabinets',
      items: [
        'Are the cabinet boxes solid, with no soft or swollen particleboard near the sink?',
        'Do the doors close evenly, or are hinges and fronts already loose?',
        'Is the finish thermofoil or laminate, which usually cannot be repainted well?',
        'Do you want a different layout, or only a different look?',
        'Will new hardware fit existing holes, or will holes need filling?',
        'Who does the work, and where will the doors be sprayed?',
        'How will the finish be protected from use during the first weeks?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens in Houses That Predate 1978',
      paragraphs: [
        'Older Andover houses often have cabinets whose paint goes back decades. If the house was built before 1978, the layers on cabinets, trim and walls around them may contain lead. Sanding that paint creates dust, so a contractor working for pay in such a home needs lead-safe training and containment.',
        'This is one more reason to ask how sanding is done. Dust control is a normal part of cabinet work, and in an older kitchen it should be treated as a health matter, not just a cleanliness one.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak cabinets from the 1990s in an Andover colonial be painted smooth?',
      a: 'Yes, but oak has open grain that shows through paint unless it is filled first. Filling takes extra steps, and some owners choose to leave a bit of grain visible for a more textured look. Ask to see a sample door.',
    },
    {
      q: 'How long are my kitchen doors out of the house when cabinets are refinished?',
      a: 'It varies with the method and the number of coats, but doors are typically off for several days and the boxes are finished in place. Ask your painter for a day-by-day plan so you know when the kitchen is fully usable.',
    },
    {
      q: 'Do cabinet finishes chip at the door edges after a few months?',
      a: 'Any painted surface can chip at edges that get hit often. Prep, primer and a durable cabinet-grade topcoat reduce it, and careful use for the first weeks while the finish hardens helps a great deal.',
    },
    {
      q: 'Is it better to replace cabinets in an older Andover kitchen?',
      a: 'Not always. If boxes are solid wood and the layout works, refinishing keeps useful material out of the landfill and often fits the house better. Replace when boxes are damaged or when you want a different layout.',
    },
    {
      q: 'Can you change cabinet hardware at the same time as refinishing?',
      a: 'Usually, yes. New pulls and hinges are easiest to add before doors are rehung. If new hardware has different hole spacing, the old holes are filled and refinished first.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the two paths.',
    },
    {
      label: 'Interior painting in Andover',
      href: '/andover/interior-painting',
      note: 'Walls and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Lawrence',
      href: '/lawrence/cabinet-refinishing',
      note: 'Nearby, with a different housing stock of older multi-family buildings.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Tell us how many doors and drawers you have.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'andover/commercial-painting',
  title: 'Commercial Painting in Andover, MA: Offices & Retail',
  description:
    'Commercial painting for Andover MA businesses: Main Street storefronts, office parks and mill buildings, with scheduling around open hours and tenants.',
  h1: 'Commercial Painting for Andover Businesses',
  lede:
    'Storefronts, offices, medical suites and industrial space painted around your hours, your tenants and your customers.',
  intro: [
    'Business space in Andover is not one market. Main Street downtown is lined with older storefronts and upper-floor offices where entrances are narrow and sidewalks are shared. Along Route 28, Route 125 and Interstate 93 and Interstate 495 the stock changes to office buildings, light industrial and flex space with high ceilings. Near the Shawsheen, in places like Ballardvale and the Dundee Park area, there are older mill-era buildings repurposed for new tenants.',
    'Each of those needs a different schedule. A storefront cannot close for a week, so work happens before opening, after closing or in sections. An office building has tenants with different leases. A warehouse may need floor, steel and wall coatings at once. The right painter plans around how your space actually runs.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Main Street Storefronts: Painting Where People Walk',
      paragraphs: [
        'Downtown buildings meet the sidewalk and often share walls. Painting a front means scaffolding or lifts on public space, protection for pedestrians and a plan for deliveries. Ask who handles any approvals for equipment in the right of way and how the sidewalk stays passable.',
        'Storefront paint takes beating. Windowsills, door frames and signage areas see sun, rain and salt. Proper prep, with scraping, sanding, priming and sealing of joints, matters more than the color on the can. Metal trim needs rust treatment before coating.',
        'Interior retail work usually happens off-hours. Fixtures can be shifted and covered, and a low-odor product reduces the smell the next morning when customers walk in.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Staging a Paint Job in an Occupied Building',
      intro: 'The goal is for tenants and customers to barely notice the work.',
      steps: [
        {
          title: 'Map occupied and empty zones',
          desc: 'Each floor, suite and shared corridor is listed with its hours, so work goes where no one is.',
        },
        {
          title: 'Notify tenants and staff',
          desc: 'A written notice gives dates, areas and what to expect, including smells and wet-paint signs.',
        },
        {
          title: 'Work in small sections',
          desc: 'Painting a hallway in sections keeps a route open. Offices are painted one suite at a time.',
        },
        {
          title: 'Ventilate and clean nightly',
          desc: 'Equipment is stored, floors are swept and air is moved so the space is ready the next morning.',
        },
        {
          title: 'Sign off by area',
          desc: 'Each completed area is walked and accepted before the crew moves on, so punch-list items stay small.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Commercial Painter in Andover',
      items: [
        'What are the building’s occupied hours, and when can noise and fumes be tolerated?',
        'Who owns the exterior and common areas, the landlord or the tenant?',
        'Does your lease require landlord approval for colors or contractors?',
        'Will the product be low-odor, and is a faster-curing option available?',
        'Is there a need for special coatings, such as washable finishes in a kitchen or clinic?',
        'How will the crew keep exits, fire doors and accessibility routes clear?',
        'What is the plan for protecting inventory, equipment and records?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coatings Fit Which Andover Business Space',
      columns: ['Space', 'Surface', 'Coating considerations', 'Scheduling'],
      rows: [
        [
          'Main Street retail',
          'Plaster, drywall, wood trim',
          'Scuff-resistant finish for high-touch walls, easy touch-up color',
          'Nights and closed days',
        ],
        [
          'Office suites',
          'Drywall and painted doors',
          'Low-odor, quick-dry for tenant comfort',
          'Evenings and weekends, suite by suite',
        ],
        [
          'Medical or dental',
          'Smooth walls, cabinets, trim',
          'Washable finish that tolerates cleaners',
          'Closed hours or between patient days',
        ],
        [
          'Light industrial or flex',
          'Block, steel, concrete',
          'Primers for metal, durable wall systems, possible floor coatings',
          'Around shifts, with equipment moved aside',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Between Ballardvale and the Highway',
      items: [
        {
          title: 'Repurposed mill buildings',
          text: 'Brick, timber and tall windows. Painting often involves masonry, exposed ceilings and large wall areas that need lifts rather than ladders.',
        },
        {
          title: 'Mid-century storefront blocks',
          text: 'Simple facades with long fronts. Consistent color across tenants is a common request from landlords.',
        },
        {
          title: 'Office parks off the highway',
          text: 'Repeated suites, shared lobbies and entry doors that need to match. Stable color matching across years matters.',
        },
        {
          title: 'Schools, clinics and institutions',
          text: 'Phillips Academy and similar campuses have strong seasonal calendars. Work tends to cluster in summer when buildings are empty.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Business Owners in Andover',
      items: [
        {
          title: 'Quiet winter for interiors',
          text: 'Best for interior work in retail and offices when exteriors cannot be painted. Plan exterior projects now.',
        },
        {
          title: 'Spring exterior bookings',
          text: 'Exterior bookings begin as temperatures rise. Get on the schedule early.',
        },
        {
          title: 'Summer campus and school window',
          text: 'Good for schools and seasonal tenants, and for exterior work with long days.',
        },
        {
          title: 'Fall wrap-up before retail season',
          text: 'Wrap exterior work before the cold and prepare for holiday retail with fresh interiors.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a shop on Main Street in Andover stay open while it is repainted?',
      a: 'Often, with planning. Interior work can be done after closing or in sections so customers still shop. Exterior work needs sidewalk protection and clear signage. Ask your painter for a schedule that matches your hours.',
    },
    {
      q: 'Who pays for painting in a leased Andover commercial space?',
      a: 'It depends on the lease. Some leases make the tenant responsible for interior finishes and the landlord for the exterior. Read yours and confirm with the property manager before you schedule work.',
    },
    {
      q: 'Does a landlord need to approve a new color for my Andover business?',
      a: 'Many leases require it, particularly for storefronts and exterior doors. If the building sits in a local historic district there may be town review too. Ask about both before buying paint.',
    },
    {
      q: 'What kind of paint is used in an office with people working nearby?',
      a: 'Low-odor, low-VOC products are the usual choice in occupied offices. They reduce smell and let people return sooner, though ventilation still matters on the first day.',
    },
    {
      q: 'How is a large warehouse or flex space in Andover painted without halting operations?',
      a: 'In zones. Equipment and stock are moved to one side, a section is painted and cured, and then the process shifts. Ask for a map of zones with dates so your team knows where it can work.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning checklist that applies to most commercial jobs.',
    },
    {
      label: 'Exterior painting in Andover',
      href: '/andover/exterior-painting',
      note: 'Building facades and trim in the local climate.',
    },
    {
      label: 'Commercial painting in Methuen',
      href: '/methuen/commercial-painting',
      note: 'Next town to the north, with a different commercial mix.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe the building type and your operating hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const andoverPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const andoverHub: LocalPage = {
  key: 'andover',
  title: 'Painters in Andover, MA: Interior, Exterior & More',
  description:
    'Painting in Andover MA: interior, exterior, cabinet refinishing and commercial work, with notes on older homes, mill villages and downtown buildings.',
  h1: 'Painting in Andover, Massachusetts',
  lede:
    'A town guide to painting homes and businesses in Andover, from Main Street to Ballardvale and Shawsheen Village.',
  intro: [
    'Andover sits in Essex County with a single ZIP code, 01810, and a layout shaped by water. The Shawsheen River drew mills, and the mills created village centers: Ballardvale, Shawsheen Village, and others that grew along the river. Around them are the center of town, home to Phillips Academy, and a range of neighborhoods built through the 20th century.',
    'That history explains why painting here is not uniform. A house in the center, a cottage in a mill village and a later suburban colonial share a climate but not much else. This page lays out how the age of a building, its exposure and its use shape each kind of painting job, and points you to the page for the one you need.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Andovers, Three Painting Problems',
      paragraphs: [
        'The center of town has the oldest wood and the most layers of paint. Maintenance there is about repair, not just color: sound old paint is kept, failing paint is removed and details are protected.',
        'The mill villages were built as planned communities. Shawsheen Village was laid out between 1906 and 1924 for the American Woolen Company, and Ballardvale grew around the mills on the river. Houses there tend to be compact, with repeating forms, and neighbors often notice when colors clash.',
        'The later neighborhoods, built mostly in the mid-20th century and after, have the most variety in siding and the most open floor plans inside. Their issues are usually wear, fading and dated finishes rather than structural paint failure.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why the Shawsheen Still Matters to a Paint Job',
      paragraphs: [
        'The river is the reason Andover looks the way it does, and it still shapes the work. Homes and buildings in the older low-lying parts of town sit in damper air than those up on the ridges, and that shows up on shaded walls, cellar-level trim and porch floors long before it shows on the sunny side of a hill street.',
        'Traffic matters too. Route 28, Route 125, Route 133 and the two interstates carry winter salt into the neighborhoods nearby, and the roadside side of a house or storefront tends to age first. When you walk your property before asking for an estimate, note which side faces the street and which stays wet. Those two notes will tell an estimator more than any photo.',
        'Finally, think about who uses the space. A family home, a student rental near the school, a downtown shop and an office suite each wear paint differently, and the finish, sheen and schedule should follow the use rather than a default.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Pick the Page That Matches Your Project',
      items: [
        {
          title: 'Rooms, trim and plaster',
          text: 'Interior work in Andover begins with the house’s age. The interior page covers wall repair, lead-safe prep and room-by-room sequence.',
        },
        {
          title: 'Siding, shingles and weather',
          text: 'The exterior page covers seasons, mildew on shaded walls and what to compare in a bid.',
        },
        {
          title: 'Kitchen cabinet makeovers',
          text: 'The cabinet page compares refinishing, refacing and replacing for kitchens from different eras.',
        },
        {
          title: 'Storefronts and offices',
          text: 'The commercial page covers occupied-building staging, tenant coordination and coatings by space type.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule Worth Knowing Before Any Andover Repaint',
      intro:
        'Painting an older home is where the EPA lead-safe rule matters, whatever room or surface you are changing.',
      permit: HUB_RRP,
    },
    {
      kind: 'checklist',
      heading: 'A Short Pre-Project Checklist for Andover Owners',
      items: [
        'Find out the year the house was built; before 1978 changes the work practices.',
        'Check whether your address is in a local historic district before choosing exterior colors.',
        'Walk the property and write down every problem, inside and out.',
        'Decide whether the project is cosmetic or addresses damage.',
        'Gather two or three written scopes that separate prep from painting.',
        'Confirm who is responsible for repairs found during prep.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Andover Through the Year: What Gets Done When',
      items: [
        {
          title: 'Deep winter: indoors first',
          text: 'Interior projects, cabinet refinishing and planning for exterior work.',
        },
        {
          title: 'Thaw to early summer: exteriors open',
          text: 'Exterior calendars open, once wood has dried and nights warm up.',
        },
        {
          title: 'High summer: the long exterior days',
          text: 'Prime exterior season, plus school and seasonal commercial projects.',
        },
        {
          title: 'Late fall: last coats, then interiors',
          text: 'Last exterior jobs, then interiors before the holidays.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Question to Estimate: How to Start',
      steps: [
        {
          title: 'Describe the property',
          desc: 'The online form asks for the type of work, the building and what you want changed.',
        },
        {
          title: 'Share what you know',
          desc: 'The age of the house, siding type and any visible damage help the estimate fit your situation.',
        },
        {
          title: 'Review the scope',
          desc: 'Compare the written details of each proposal, not only the total.',
        },
        {
          title: 'Plan the dates',
          desc: 'Choose a season that fits the work, and ask what happens if weather moves the schedule.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What neighborhoods in Andover do you paint in?',
      a: 'Painting work is available throughout town, including the center, Shawsheen Village, Ballardvale, West Andover and the areas along the main routes. Describe your address in the form and the details will be confirmed.',
    },
    {
      q: 'Where do I start if I do not know what my Andover house needs?',
      a: 'Start with a list of what bothers you, inside and out, then request an estimate. A walkthrough will show which items are cosmetic and which are repairs that should come first.',
    },
    {
      q: 'Are Andover houses likely to have lead paint?',
      a: 'Many were built before 1978, and homes from that era can contain it. The only way to know is to test. Either way, paid contractors in pre-1978 homes are expected to follow lead-safe practices.',
    },
    {
      q: 'Can interior and exterior painting be combined into one project?',
      a: 'Yes. Many owners schedule exterior work in warm months and interiors in the off season. Ask for a combined scope so both are planned together and dates do not collide.',
    },
    {
      q: 'How is the estimate request made?',
      a: 'Through the online form on the site. Include the address area, the type of work and anything you already know about the building, and the details are followed up from there.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Andover',
      href: '/andover/interior-painting',
      note: 'Plaster, trim and lead-safe prep in older houses.',
    },
    {
      label: 'Exterior painting in Andover',
      href: '/andover/exterior-painting',
      note: 'Weather, siding and the best seasons.',
    },
    {
      label: 'Cabinet refinishing in Andover',
      href: '/andover/cabinet-refinishing',
      note: 'Kitchens by era and the refinish-or-replace question.',
    },
    {
      label: 'Commercial painting in Andover',
      href: '/andover/commercial-painting',
      note: 'Storefronts, offices and occupied-space scheduling.',
    },
    {
      label: 'Painting in North Andover',
      href: '/north-andover',
      note: 'The neighboring town.',
    },
  ],
};
