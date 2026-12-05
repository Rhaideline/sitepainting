import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * NORFOLK, MA — research notes.
 *
 * Sources actually opened for this file:
 *  - Wikipedia: Norfolk, Massachusetts (ZIP 02056, 15.2 sq mi, upper valley of
 *    the Charles River, City Mills, Highland Lake, Pondville, Stony Brook
 *    cotton mills after 1812, split from Wrentham in 1870, commuter rail
 *    station at 9 Rockwood Road, Grange Hall 1863, 1925 hospital and state
 *    prison, closed Norfolk Airpark now Leland Wild conservation land)
 *  - Norfolk town historical timeline and 2004 Community Development Plan
 *    (search summary: many homes built before 1940 in areas like Pondville)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead)
 * The 2017 open space plan was too large to fetch and the town site and
 * mass.gov were not opened, so no local commission rule or state lead-law
 * statement is quoted here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA’s RRP Rule says anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained in lead-safe work practices.',
    'EPA states this applies to all firms, including sole proprietorships.',
    'In general the rule does not cover homeowners working on their own pre-1978 homes, but it does apply if you rent all or part of the home, run a childcare business in it, or buy, renovate and sell homes for profit.',
    'Massachusetts is on EPA’s list of states authorized to run their own RRP program, so the state’s own firm-certification steps are the ones to ask a contractor about.',
    'EPA recommends that homeowners hire a lead-safe certified contractor for pre-1978 work.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA lead-safe renovation program (Massachusetts is state-authorized)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program overview',
  rules: [
    'On EPA’s program page, the age line is 1978: work that disturbs paint in homes, childcare facilities and preschools built before then falls under the rule.',
    'A contractor paid for that kind of job must hold certification, and EPA says even a one-person firm is included.',
    'A homeowner working on a personal pre-1978 residence is generally outside the rule, with exceptions for landlords, home daycares and house flippers.',
    'EPA names Massachusetts among the states running their own version, which is why it is sensible to ask any painter about the state’s current certification.',
  ],
};

export const norfolkProfile: CityProfile = {
  slug: 'norfolk',
  county: 'Norfolk County',
  zips: ['02056'],
  areas: [
    'Norfolk center (commuter rail station at Rockwood Road)',
    'Pondville',
    'City Mills',
    'Highland Lake and Mann Pond',
    'Stony Brook',
    'Warelands',
    'The Seekonk Street and Main Street stretches',
  ],
  housing:
    'Norfolk began as North Wrentham, broke away from Wrentham in 1870, and grew in layers. The oldest layer is farmhouses and mill-village houses at City Mills, Stony Brook and Pondville. A second layer arrived after 1925, when a state hospital and prison opened in town and brought rapid growth; the town’s 2004 community development plan notes that many homes in areas such as Pondville went up before 1940. The remaining stock is mostly mid-century and later single-family houses, plus scattered housing along roads such as Main Street and Seekonk Street. The 2000 census counted 2,861 housing units; the 2020 population was 11,662.',
  ground:
    'Norfolk sits on an upper valley of the Charles River, about 213 feet above sea level, with roughly 2.3% of its 15.2 square miles in water. Highland Lake, Mann Pond and the Stony Brook valley mean many lots have damp air, shade and wet ground close by. Houses near water stay damp longer after rain and grow mildew on north faces faster than houses on open, breezy lots.',
  landmarks: [
    'Stony Brook Wildlife Sanctuary (Mass Audubon), site of early cotton mills',
    'Highland Lake and Mann Pond',
    'Norfolk Grange Hall (built 1863)',
    'Pondville Cemetery on Everett Street (National Register, 2014)',
    'Warelands',
    'Leland Wild conservation land, on the former Norfolk Airpark',
    'Norfolk MBTA commuter rail station, 9 Rockwood Road',
  ],
  roads: ['Main Street', 'Seekonk Street', 'Rockwood Road', 'Sharon Avenue', 'Pondville Street', 'Clark Street', 'Everett Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'norfolk/interior-painting',
  title: 'Interior Painting in Norfolk, MA: Mill Villages to Now',
  description:
    'Interior painting for Norfolk, MA homes: Pondville and City Mills older houses, post-1925 growth, plaster repair and lead-safe prep before 1978.',
  h1: 'Interior Painting for Norfolk Homes, Village by Village',
  lede:
    'Walls, ceilings and trim painted around what Norfolk houses are actually made of: old farmhouse plaster, 1930s village frames and later drywall rooms.',
  intro: [
    'Norfolk has been a town only since 1870, when North Wrentham split away and took the name, but the rooms inside its houses span far more than 150 years. Farmhouses and mill-village houses around City Mills, Stony Brook and Pondville sit in the same town as houses built after the state hospital and prison opened in 1925 brought a burst of growth, and as the mid-century and later single-family homes that fill most other streets. A painter who treats all of them the same will skip the prep that matters.',
    'This page is about the inside of the house only. It covers how a Norfolk home’s age changes the surface work, which rooms tend to fail first, what lead-safe practice means in a pre-1978 house, and the questions worth asking before furniture is moved. When you want pricing, request a free estimate through the form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Generations of Walls Inside Norfolk Houses',
      paragraphs: [
        'The oldest rooms are in the farmhouses and mill-village houses that grew up where the early mills stood. Think City Mills, which dates to the 1680s, and Stony Brook, where cotton mills began after 1812. Walls here are often plaster over lath, sometimes wallpapered over once or twice, with deep window returns and trim that has collected a century of paint coats. The ceilings may have sagged slightly and the cracks may follow the same lines every winter.',
        'The second generation is the village housing from the era after 1925. The town’s own 2004 planning document notes that many homes in places like Pondville were built before 1940. Those houses tend to mix plaster with early gypsum board, narrow casings and built-in cabinetry that is still the best-looking feature in the room.',
        'The third generation is everything newer: drywall walls, flat or knockdown ceilings, hollow-core doors and stock trim. These rooms need less repair and more attention to sheen, because builder paint is often a single flat coat that scuffs the first time a chair back touches it.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Prep Order for a Norfolk Room With Old Paint',
      intro: 'The sequence matters more than the paint itself, especially in a house that was built before 1978.',
      steps: [
        {
          title: 'Find out what is on the wall',
          desc: 'Before sanding anything in a pre-1978 room, ask whether lead-safe practice applies and how dust will be contained. Peeling trim and old window sashes are the usual hot spots.',
        },
        {
          title: 'Test the plaster, not just the paint',
          desc: 'Tap along cracks and ceilings. Loose plaster that sounds hollow needs re-securing before it gets patched, or the patch simply cracks again.',
        },
        {
          title: 'Open, fill and reinforce cracks',
          desc: 'Hairline cracks are opened slightly, filled, taped where the crack is moving, and feathered out so the repair does not telegraph through a low-sheen finish.',
        },
        {
          title: 'Scuff, spot-prime, then prime the whole surface',
          desc: 'Patches and bare plaster get a sealing primer. Stain spots from old leaks are blocked, not just painted over.',
        },
        {
          title: 'Trim and doors before walls on stained rooms',
          desc: 'Woodwork takes the longest to dry and cure, so it goes first in rooms where it has been stripped or heavily sanded.',
        },
        {
          title: 'Two finish coats, then a walk-through with the light on',
          desc: 'Checking the wall with a work light held low shows roller marks and thin spots that room lighting hides.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Painting Before 1978',
      intro:
        'Given how many Norfolk houses date to the farmhouse and early 1900s eras, this is the one regulation that most often applies to interior work.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Rooms That Show Trouble First in a Norfolk House',
      items: [
        {
          title: 'Kitchen walls near the range',
          text: 'Cooking residue builds up on flat paint. A scrubbable, washable finish and a degreasing wash before priming prevent the paint from peeling off in sheets.',
        },
        {
          title: 'Bathroom ceilings in small baths',
          text: 'Older village houses often have a single window and no real fan. Mildew spots on the ceiling return unless moisture is dealt with and a mildew-resistant coating is used.',
        },
        {
          title: 'Basement-level rooms near wet ground',
          text: 'Houses close to Highland Lake, Mann Pond or Stony Brook can have damp lower levels. Paint will not hold on a wall that is actively wicking water, so the moisture source comes first.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Norfolk Year',
      items: [
        {
          title: 'Plaster-repair weeks in February and March',
          text: 'Dry, heated air makes quick drying easy and plaster cracks show their worst, which is a useful time to schedule repair-heavy rooms.',
        },
        {
          title: 'Thaw-season dampness in lake-side rooms',
          text: 'Damp thaw weather near the lake and brook valleys slows drying. Keep windows cracked and give coats extra time.',
        },
        {
          title: 'Humid July wall drying',
          text: 'Open windows help ventilation but humid days slow cure. Plan around the forecast, not the calendar.',
        },
        {
          title: 'October repaints ahead of Norfolk gatherings',
          text: 'A common time to repaint a few rooms before guests arrive. Book early enough that drying and furniture return are not rushed.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Interior Job in Norfolk',
      items: [
        'Is my house older than 1978, and how will lead-safe work be handled in the rooms being painted?',
        'How will you test and repair loose plaster rather than just covering it?',
        'What primer goes over stains, bare plaster and previously glossy trim?',
        'How are floors, stairs and furniture protected, and is furniture moved by the crew?',
        'What sheen do you suggest for each room, and why?',
        'How many finish coats are included, and what is checked before the job is called complete?',
        'How will dust and odor be handled in a house where people stay home during the work?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Norfolk house was built before 1940. Do I need to worry about lead paint inside?',
      a: 'It is worth taking seriously. Houses of that age commonly have lead-based paint under later coats, especially on trim, windows and doors. EPA’s rule requires paid work that disturbs painted surfaces in pre-1978 homes to follow lead-safe practices, so ask any painter how they handle containment, cleanup and certification.',
    },
    {
      q: 'Can plaster cracks in an old Norfolk farmhouse be fixed for good?',
      a: 'Hairline cracks can be repaired well, but cracks that sit on a moving joint or a loose section of plaster may return. Reinforcing with tape or mesh and fixing loose plaster first greatly reduces repeat cracking, though an old house keeps moving seasonally.',
    },
    {
      q: 'Does painting every room at once make sense, or should I do it in stages?',
      a: 'Staging works well in older homes. Kitchens, baths and entries wear first, so many owners start there and move through bedrooms later. Painting everything at once is cheaper per room in mobilization, but staging spreads the disruption.',
    },
    {
      q: 'Why does paint peel in the basement room near the lake side of my house?',
      a: 'Usually moisture moving through the wall or slab. Paint cannot fix that, and a coating over a wet wall peels. The first step is finding where the water enters, such as grading, gutters or a crack, and drying the surface.',
    },
    {
      q: 'Is it safe to stay in the house while the rooms are painted?',
      a: 'Usually, with planning. Low-odor, low-VOC products and open windows help, and sanding dust in an older house should be contained. Many people move bedrooms or children out for the first day or two if sensitivities are a concern.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Norfolk houses',
      href: '/norfolk/exterior-painting',
      note: 'The weather side of the same house, with siding and exposure notes for the Charles River valley.',
    },
    {
      label: 'Cabinet refinishing in Norfolk',
      href: '/norfolk/cabinet-refinishing',
      note: 'For kitchens that need new doors and drawer fronts rather than new wall color.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what pre-1978 paint means before any scraping or sanding starts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start an estimate request.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'norfolk/exterior-painting',
  title: 'Exterior House Painting in Norfolk, MA: Valley Damp',
  description:
    'Exterior painting for Norfolk, MA: damp Charles River valley lots, shaded north walls, clapboard and trim prep, and which months suit outdoor coatings.',
  h1: 'Exterior Painting Built for Norfolk’s Lakes, Brooks and Shade',
  lede:
    'Siding, trim and doors painted with the damp, tree-covered, water-adjacent lots of a Charles River valley town in mind.',
  intro: [
    'Norfolk sits on an upper valley of the Charles River, about 213 feet above sea level, with Highland Lake, Mann Pond and the Stony Brook valley close to many streets. That setting shapes exterior paint more than most owners expect. A house that backs onto wet ground or sits under old trees stays damp long after a rain, and the damp is what lifts paint, grows mildew and swells wood.',
    'This page covers the outside of the house only: what wears first, how siding age changes the prep, which weeks of the year give coatings a fair chance, and what to ask before a crew puts up ladders. Inside work has its own page, and the form on this site is where you ask for a free estimate.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Norfolk Exteriors Give Out First',
      intro: 'These are the spots worth walking around the house to check before you call anyone.',
      items: [
        {
          title: 'North-face shade on valley lots',
          text: 'Trees and wet ground keep this side from drying. Green film, dark streaks and soft clapboard bottoms show up here years before the sunny sides need anything.',
        },
        {
          title: 'Bottom clapboards in the splash zone',
          text: 'Splash-back from roofs and soil keeps the bottom boards wet. Paint here fails by blistering from behind, so the cause is moisture, not the coating.',
        },
        {
          title: 'Norfolk sills and corner boards holding water',
          text: 'Horizontal surfaces catch water and end-grain wicks it. Open joints and cracked caulk let water in behind the paint line.',
        },
        {
          title: 'Porch floors, steps and rails',
          text: 'Foot traffic plus damp air wears these quickly. Older porches often have layers of paint holding moisture in.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Near Highland Lake, Mann Pond and Stony Brook',
      paragraphs: [
        'Water covers only a little over 2% of Norfolk’s 15.2 square miles, but where it sits matters. Around Highland Lake and Mann Pond, and in the Stony Brook valley where cotton mills once ran, cool still air and shade hold humidity close to walls. Mildew is not a color problem there; it is a sign that the surface stays wet enough to feed growth.',
        'Washing before painting is therefore not optional on these lots. A house with green or black growth needs it removed, not covered, and primer over the washed surface has to be allowed to dry fully. Rushing a coat onto a damp board is the most common way a good paint job fails within two years.',
        'Trees are part of the same equation. Branches touching siding scrape paint and keep walls shaded and wet. Trimming back a few feet of growth often does more for a north wall than an upgraded coating.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Meet on Norfolk Streets',
      columns: ['Siding', 'Typical house', 'What prep looks like'],
      rows: [
        ['Wood clapboard', 'Farmhouses and early mill-village houses', 'Scrape loose paint, replace soft boards, spot-prime bare wood, caulk joints that move, prime again before finish coats.'],
        ['Wood shingles', 'Capes and village houses with shingle gables', 'Wash, let dry thoroughly, prime bare shingles, brush or spray with attention to edges.'],
        ['Vinyl or aluminum', 'Many mid-century and later houses', 'Usually cleaned rather than painted; paint is possible only with the right product and color limits.'],
        ['Fiber cement or composite trim', 'Newer houses and replaced trim', 'Cleaned, sanded lightly, primed per the maker’s instructions.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job From Wash to Last Coat',
      steps: [
        {
          title: 'Inspect and mark repairs',
          desc: 'Walk the house and probe sills, corner boards and lower courses with a screwdriver. Soft wood is marked for replacement instead of filler.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Cleaning removes mildew, chalk and dirt. In shaded spots the drying time is longer, so the schedule has to leave room for it.',
        },
        {
          title: 'Scrape and sand with containment',
          desc: 'If the house predates 1978, loose paint is handled under lead-safe practice with ground protection and cleanup.',
        },
        {
          title: 'Repair, caulk and prime',
          desc: 'Rotted trim is replaced, joints are caulked with flexible exterior sealant and bare wood gets primer the same day if possible.',
        },
        {
          title: 'Apply finish coats in the right weather',
          desc: 'Two coats on surfaces that are dry, shaded from hot sun and expected to stay above the product’s minimum temperature overnight.',
        },
        {
          title: 'Final walk and touch-ups',
          desc: 'Checking in daylight from the street and up close catches misses and drips before the crew leaves.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Weather Windows for Painting Outside in Norfolk',
      items: [
        {
          title: 'May dry-out after the thaw',
          text: 'Walls dry out after the thaw. Wait for lasting dry days and for shaded sides to feel dry to the touch, not just to look it.',
        },
        {
          title: 'June dew on shaded sides',
          text: 'Long days help, but cool mornings near the water can leave dew. Start later on shaded sides.',
        },
        {
          title: 'The steadier stretch, August into September',
          text: 'Often the steadiest stretch. Humidity eases and nights are not yet cold enough to slow curing.',
        },
        {
          title: 'Freeze-line months',
          text: 'Most exterior coatings need minimum temperatures above freezing for application and cure. Winter is better for planning, color choice and booking.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire an Exterior Painter in Norfolk',
      items: [
        'Will you replace soft wood or just fill it, and who pays for hidden rot found mid-job?',
        'How do you handle lead-safe practice on a house built before 1978?',
        'What is your wash and drying plan for the shaded sides near my trees or water?',
        'What primer and finish system do you propose, and what does it do on weathered wood?',
        'Which joints get caulked, and with what sealant?',
        'What weather conditions pause the job?',
        'How are shrubs, windows and the driveway protected?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does my Norfolk house get green streaks on the north side every year?',
      a: 'That side stays shaded and damp, so algae and mildew thrive. Washing with a suitable cleaner, trimming back trees, and letting boards dry before coating all help. Painting over growth without cleaning it usually brings it right back.',
    },
    {
      q: 'Can I paint vinyl siding on my house?',
      a: 'Sometimes, but it is not always advisable. Vinyl expands and contracts, and dark colors can cause warping. If it is a color change you want, ask a painter about vinyl-safe products and the maker’s color limits first.',
    },
    {
      q: 'How long should an exterior paint job last on a wooded lot?',
      a: 'There is no honest single number. Sun exposure, moisture, prep quality and the siding all matter. Shaded, damp sides wear faster than sunny ones, and good prep extends life more than the choice of can.',
    },
    {
      q: 'My lower clapboards are blistering. Is that a paint problem?',
      a: 'Often it is a moisture problem. Splash-back, soil contact or a missing drip edge can keep boards wet. Fixing grading, gutters or ground contact is part of making the new paint last.',
    },
    {
      q: 'Is exterior painting safe with lead on an older Norfolk farmhouse?',
      a: 'It can be, when done with lead-safe practice. EPA’s rule covers paid work on pre-1978 homes, including containment and cleanup. Ask your painter how the work is set up before scraping starts.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Norfolk',
      href: '/norfolk/interior-painting',
      note: 'The indoor side of an older Norfolk home, including plaster and trim.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'General guidance on coatings and conditions across Massachusetts.',
    },
    {
      label: 'Painting in nearby Weymouth',
      href: '/weymouth/exterior-painting',
      note: 'Closer to salt air, so the exposure questions are different.',
    },
    {
      label: 'Ask for an estimate',
      href: '/contact',
      note: 'Use the form to describe your siding and shade conditions.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'norfolk/cabinet-refinishing',
  title: 'Cabinet Refinishing in Norfolk, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Norfolk, MA: older village kitchens, post-war layouts, finish choices and how to decide between refinishing and replacing.',
  h1: 'Cabinet Refinishing for Norfolk Kitchens and Baths',
  lede:
    'Doors, drawer fronts and frames refinished for kitchens that sit in houses ranging from village farmhouses to later single-family homes.',
  intro: [
    'Kitchens in Norfolk reflect how unevenly the town grew. A village house near Pondville may still have built-in cabinets from before 1940, painted many times. A mid-century house may have flat-front wood or laminate boxes. A newer one often has thermofoil or stock oak doors that have simply gone out of style. Each of those is a different refinishing problem.',
    'This page looks at kitchens and bathrooms only: what the existing cabinet is made of, whether the layout is worth keeping, how finish choices differ, and when replacing is the better answer. The form on this site is where you can request a free estimate.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What Fits Which Kitchen',
      intro: 'The right path depends on box condition, layout and what you dislike about the room.',
      columns: ['Option', 'Good when', 'Watch out for'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid, layout works, doors are real wood or MDF', 'Surface prep decides the result; thermofoil and laminate need special adhesion steps.'],
        ['Reface', 'You want different door styles and keep the boxes', 'More cost than paint and the box faces still have to be covered.'],
        ['Replace', 'Layout fails, boxes are water damaged or too small', 'Higher cost, longer disruption and countertops often have to come out.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Identifying Your Norfolk Cabinet Boxes and Doors',
      paragraphs: [
        'In older Norfolk village houses the cabinets are sometimes site-built from solid wood, with inset doors and thick frames. These refinish beautifully if the joints are sound, but they may carry many paint coats, possibly including lead-based paint if the house predates 1978. That affects how they are sanded or stripped.',
        'Mid-century houses commonly have plain slab or shaker-like doors on plywood or particleboard boxes. These take paint well after degreasing and sanding, though water-swollen particleboard near the sink may need replacing.',
        'Newer kitchens often have oak doors with open grain or thermofoil wrap. Oak grain can be filled for a smooth painted look or left visible with a stain. Thermofoil that is peeling usually cannot be saved and doors may need to be replaced while the boxes are refinished.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Removed Door to Cured Finish',
      steps: [
        {
          title: 'Number and remove doors and hardware',
          desc: 'Every door and drawer is labeled so it goes back in the same opening, with hinges and pulls stored in bags.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen grease is the main reason refinished cabinets fail. Surfaces near the range and sink get extra attention.',
        },
        {
          title: 'Repair dents, open seams and old holes',
          desc: 'Wood filler or epoxy fills hardware holes if you are changing pulls, and loose face frames are re-glued.',
        },
        {
          title: 'Sand and prime with a bonding primer',
          desc: 'Slick factory finishes need scuffing and a primer meant to grip them, or paint can peel off at the edges.',
        },
        {
          title: 'Spray or brush the finish',
          desc: 'A sprayed finish gives a smooth, even film. Brushed work is possible but shows strokes on flat doors.',
        },
        {
          title: 'Cure before reinstalling',
          desc: 'A finish may feel dry in a day but remain soft. Waiting before rehanging and loading shelves protects the surface.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices and What They Mean in a Norfolk Home',
      items: [
        {
          title: 'Painted white or off-white',
          text: 'Classic in farmhouse-style and village kitchens. It shows chips at edges, so the quality of primer and hardness of the topcoat matter.',
        },
        {
          title: 'Painted color on lower cabinets',
          text: 'A two-tone approach hides daily scuffs at toe level and keeps upper cabinets light.',
        },
        {
          title: 'Stained natural wood',
          text: 'Works when the wood is attractive and in good shape. Old stain may need stripping before a color change.',
        },
        {
          title: 'Glaze or distressed finishes',
          text: 'These add labor and suit older houses, though they can look dated if overdone.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Deciding Whether Your Kitchen Is Worth Refinishing',
      items: [
        'Are the cabinet boxes square, solid and free of water damage under the sink?',
        'Does the layout work for how you cook, or is the real problem the arrangement?',
        'Are the doors solid wood, MDF, laminate or thermofoil?',
        'Do you plan to change pulls, which means filling old holes?',
        'Is the house older than 1978, so old paint layers may contain lead?',
        'Are countertops staying, and would replacing cabinets mean replacing them too?',
        'How long can you be without doors and drawers during the work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Humidity and Timing for Cabinet Work',
      items: [
        {
          title: 'Heated-house winter cure',
          text: 'Heated, dry air helps finishes cure and is a comfortable time to be without doors, though shop work needs controlled conditions.',
        },
        {
          title: 'Slow July curing in humid kitchens',
          text: 'High humidity slows curing and can leave a finish tacky. Good ventilation or air conditioning in the work area helps.',
        },
        {
          title: 'Booking ahead of a Norfolk family gathering',
          text: 'Allow for cure time. A kitchen needed for a gathering should be booked well ahead.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can old built-in cabinets in a Norfolk farmhouse be refinished?',
      a: 'Often yes, and they are worth saving when solid. They are prepped carefully because many coats of old paint may be present, and lead-safe practice applies if the house was built before 1978.',
    },
    {
      q: 'Will refinished cabinet paint chip?',
      a: 'Any painted surface can chip at edges and corners. Proper cleaning, bonding primer and a durable topcoat reduce it, and gentle use during the first weeks of cure matters as well.',
    },
    {
      q: 'Can you refinish thermofoil cabinets?',
      a: 'Thermofoil is difficult. If it is intact and well bonded, special primers can work. If it is peeling or bubbled, replacing the doors usually makes more sense.',
    },
    {
      q: 'Is it better to paint my oak cabinets or stain them?',
      a: 'It depends on taste and condition. Painting hides the strong grain only if the grain is filled; staining keeps the wood look but may need stripping of old finish before a new color.',
    },
    {
      q: 'How do I decide between refinishing and a new kitchen?',
      a: 'If the layout works and the boxes are sound, refinishing changes the look at a fraction of the disruption. If the layout, boxes or water damage are the problem, new cabinets are the honest answer.',
    },
  ],
  links: [
    {
      label: 'Painting versus replacing kitchen cabinets',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader comparison of cost, disruption and results.',
    },
    {
      label: 'Interior painting in Norfolk',
      href: '/norfolk/interior-painting',
      note: 'Walls and trim to go with refinished cabinets.',
    },
    {
      label: 'Cabinet refinishing in Needham',
      href: '/needham/cabinet-refinishing',
      note: 'A nearby town with a different mix of kitchen ages.',
    },
    {
      label: 'Request an estimate',
      href: '/contact',
      note: 'Describe your cabinets and attach photos through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'norfolk/commercial-painting',
  title: 'Commercial Painting in Norfolk, MA: Small-Town Spaces',
  description:
    'Commercial painting in Norfolk, MA: shops, offices and civic buildings near the town center and commuter rail, with scheduling around occupied space.',
  h1: 'Commercial Painting Around Norfolk’s Town Center',
  lede:
    'Offices, shops, clubs and institutional rooms painted on schedules that keep the doors open for the people who use them.',
  intro: [
    'Norfolk’s commercial life is compact. The commuter rail station at 9 Rockwood Road marks a town center where small businesses, civic buildings and community halls sit within a short distance, and older structures such as the 1863 Grange Hall show that many of the buildings people use are well over a century old. That blend of old and new sets the terms for commercial painting here.',
    'This page covers business and institutional painting: how occupied-space scheduling works, what changes between an old hall and a newer office suite, which surfaces need tougher coatings, and what to ask a contractor. Request a free estimate with the form on this site.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Keeping a Town-Center Shop Open While It Is Painted',
      intro: 'The job is as much about sequencing as about paint.',
      steps: [
        {
          title: 'Walk the space at its busiest hour',
          desc: 'Seeing foot traffic, deliveries and noise levels shapes which areas get painted first and when.',
        },
        {
          title: 'Choose work windows',
          desc: 'Evenings, weekends or closed days are common for retail, while offices may phase by department.',
        },
        {
          title: 'Protect and isolate',
          desc: 'Plastic barriers, floor covering and sealed returns keep dust and odor away from open areas.',
        },
        {
          title: 'Paint in sections',
          desc: 'Finish one zone before opening it again. Smaller phases reduce disruption and make touch-ups easier.',
        },
        {
          title: 'Ventilate and verify',
          desc: 'Low-odor products and fans help, and a morning check confirms areas are dry before staff or customers return.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types and What They Demand From a Coating',
      columns: ['Building', 'Typical surfaces', 'Coating concern'],
      rows: [
        ['Older hall or club', 'Plaster, wood wainscot, tall ceilings', 'Lift or scaffold access, careful repair, and lead-safe practice if built before 1978 and used by children.'],
        ['Small retail or storefront', 'Drywall, trim, display walls', 'Short work windows, durable finishes and quick turnaround.'],
        ['Office suite', 'Drywall, doors, frames', 'Phasing by room, low odor and scuff-resistant paint.'],
        ['Warehouse or shop', 'Block, metal, concrete floors', 'Surface prep, rust treatment and heavy-duty coatings.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Buildings, Active Use: Painting Halls and Community Rooms',
      paragraphs: [
        'Norfolk has community buildings that are older than anyone currently on their boards. A building with decades of paint on plaster or wood needs repair before color, and if it was built before 1978 and is used by children, federal lead-safe rules for pre-1978 child-occupied facilities come into play.',
        'Tall rooms and stage areas often require lifts or scaffolding, which affects both schedule and access. Planning around event calendars, such as meetings, rentals and seasonal gatherings, is part of the job and should be settled before work starts.',
        'The goal in these spaces is usually to refresh without erasing character. Matching existing trim colors and keeping woodwork intact is typically more valuable than a complete color overhaul.',
      ],
    },
    {
      kind: 'cards',
      heading: 'High-Wear Surfaces in Commercial Interiors',
      items: [
        {
          title: 'Corridors and entry walls',
          text: 'Carts, bags and hands scuff these walls first. A scrubbable finish and a hard-wearing wall protector can extend repaint intervals.',
        },
        {
          title: 'Restroom partitions and walls',
          text: 'Moisture and cleaning chemicals break down ordinary paint. Washable finishes designed for humid spaces are the usual choice.',
        },
        {
          title: 'Door frames and handrails',
          text: 'Metal frames and rails chip with use. A bonding primer and durable enamel are the usual combination.',
        },
        {
          title: 'Exterior entries and signage areas',
          text: 'Weather exposure and salt tracked in from lots call for a tougher exterior-grade finish.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With a Contractor for a Norfolk Commercial Job',
      items: [
        'What hours can work happen, and who is the contact during those hours?',
        'How will dust, odor and access be controlled for open areas?',
        'Is the building older than 1978 and used by children, which affects lead-safe rules?',
        'What coating suits each surface, and how often should it be repainted?',
        'Who moves furniture, shelving or stock?',
        'How are keys, alarms and security handled?',
        'What is the cleanup and final inspection process?',
        'Who signs off that a finished area is dry and ready to reopen, and when?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Commercial Work Through the Year',
      items: [
        {
          title: 'Quiet-season interior windows',
          text: 'Some businesses are quieter, which makes interior work easier to schedule, with heat available for curing.',
        },
        {
          title: 'April entries and storefront trim',
          text: 'Good for entries and exterior elements once temperatures hold above the product minimum.',
        },
        {
          title: 'Long-day exterior work on halls and shops',
          text: 'Long days suit exterior work on shops and halls, with attention to heat on sun-facing walls.',
        },
        {
          title: 'September repaints before the program year',
          text: 'Many organizations repaint before holiday events or the start of a program year.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint our Norfolk shop after hours so we do not lose business?',
      a: 'After-hours and weekend phasing is a normal way to handle occupied spaces. The schedule should be agreed in advance, with clear arrival and finish times and a plan for opening on time.',
    },
    {
      q: 'Does a community hall in Norfolk need lead-safe work?',
      a: 'If it was built before 1978 and children use it as a child-occupied facility, EPA’s rule can apply. Check with your contractor and your board before any sanding or scraping.',
    },
    {
      q: 'What paint should we use in a busy corridor?',
      a: 'A scrubbable, scuff-resistant finish in satin or eggshell is common. Pair it with protective rails or bumpers where carts or equipment hit walls.',
    },
    {
      q: 'How do we keep odor down while staff are in the building?',
      a: 'Low-odor, low-VOC products, ventilation and sectioned work help. Painting sensitive areas when they are empty is the safest approach.',
    },
    {
      q: 'Do you handle both interior and exterior for a small commercial building?',
      a: 'Mass Painters Pro offers commercial painting as one of its services, and an estimate can cover interior, exterior or both depending on what you describe in the form.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for business owners.',
    },
    {
      label: 'Interior painting in Norfolk',
      href: '/norfolk/interior-painting',
      note: 'For owners who also want their house painted.',
    },
    {
      label: 'Commercial painting in Quincy',
      href: '/quincy/commercial-painting',
      note: 'A larger commercial market nearby.',
    },
    {
      label: 'Request an estimate',
      href: '/contact',
      note: 'Describe your building and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const norfolkHub: LocalPage = {
  key: 'norfolk',
  title: 'Painters in Norfolk, MA: Interior, Exterior & More',
  description:
    'Painting in Norfolk, MA: how mill villages, post-1925 growth and valley dampness shape interior, exterior, cabinet and commercial work.',
  h1: 'Painting in Norfolk, Massachusetts',
  lede:
    'A guide to what painting involves in a Charles River valley town that grew from North Wrentham mill villages into a commuter suburb.',
  intro: [
    'Norfolk became its own town in 1870, after splitting from Wrentham, and many of its streets still follow the lines of older villages: City Mills, Pondville, Stony Brook, and the Highland Lake and Mann Pond areas. The state hospital and prison that opened in 1925 pulled in new residents, and later decades added mid-century and newer houses. The result is a town where the age of a house varies widely, and so does the right way to paint it.',
    'Mass Painters Pro serves Massachusetts with four services: interior painting, exterior painting, cabinet refinishing and commercial painting. This page explains what to know in Norfolk and points you to the page for each service. A free estimate is requested through the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built in Layers, and Why Paint Follows',
      paragraphs: [
        'Norfolk’s housing is not one era. Farmhouses and mill-village houses sit near City Mills and Stony Brook, village frames from before 1940 fill parts of Pondville, and later single-family houses spread along roads such as Main Street and Seekonk Street. Each layer has its own wall surfaces, siding and trim.',
        'The town’s setting adds another variable. Sitting on an upper valley of the Charles River, with Highland Lake, Mann Pond and the Stony Brook valley nearby, many lots are shaded and damp, which shapes how exterior paint ages and how long a job can last.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services and Where Each Fits in Norfolk',
      items: [
        {
          title: 'What happens indoors in Norfolk',
          text: 'Plaster repair in older houses, drywall rooms in newer ones and lead-safe prep before 1978. The interior page walks through rooms, sheens and the questions to ask about dust and furniture.',
        },
        {
          title: 'What happens outdoors in Norfolk',
          text: 'Washing, scraping and priming for damp, shaded valley lots, with weather windows that suit the season. The exterior page covers siding types and why north faces near water fail first.',
        },
        {
          title: 'Cabinets in village and newer kitchens',
          text: 'Kitchens from farmhouse built-ins to later stock cabinets, and how to decide between refinishing and replacing.',
        },
        {
          title: 'Business and hall painting',
          text: 'Shops, offices and community halls near the town center, scheduled around open hours. The commercial page covers phasing, odor control and older halls with tall plaster rooms.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Norfolk Painting Project Started',
      steps: [
        {
          title: 'Decide the scope',
          desc: 'List the rooms, sides of the house or cabinets you care about most and what you dislike about each.',
        },
        {
          title: 'Note the house age',
          desc: 'A date before 1978 changes how scraping and sanding are handled and is worth stating up front.',
        },
        {
          title: 'Send the form',
          desc: 'Use the online estimate form on the site, with photos if possible.',
        },
        {
          title: 'Compare scopes, not only totals',
          desc: 'Ask what prep, primer and coats each estimate covers.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Federal Rule That Often Applies to Norfolk Homes',
      intro: 'Given the number of older houses in town, it is useful to know what EPA expects.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Painting Through a Norfolk Year',
      items: [
        {
          title: 'Indoor work while the ground is frozen',
          text: 'Interior work and planning. Dry heated rooms suit plaster repair and cabinets.',
        },
        {
          title: 'Waiting out wet ground',
          text: 'Wait for wet ground to dry before exterior work, especially near ponds and brooks.',
        },
        {
          title: 'The main exterior stretch',
          text: 'The main exterior season, with humidity as the thing to watch.',
        },
        {
          title: 'Settled autumn weather',
          text: 'Steady weather for exteriors and a popular time to refresh rooms.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Quick Check Before You Request an Estimate in Norfolk',
      items: [
        'Do you know roughly when your house was built, and whether it sits in a former mill village or on a later street?',
        'Are there damp or shaded walls, or ground that stays wet near the house?',
        'Do you have photos of peeling, cracking or stained areas?',
        'Are you thinking of changing colors, or only refreshing the existing ones?',
        'Is your timing flexible enough to allow for weather?',
        'For a business, what hours can painting happen?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What makes painting in Norfolk different from a nearby town?',
      a: 'A very mixed housing stock and a damp valley setting. You can have a farmhouse and a newer house on the same street, and shaded lots near the lake and brook stay wet longer than open ones.',
    },
    {
      q: 'Where in Norfolk are the oldest houses?',
      a: 'The oldest settlement areas include City Mills, Stony Brook and Pondville. Many other streets have later housing, so the age of any one house is worth confirming rather than assuming.',
    },
    {
      q: 'How do I request an estimate for a Norfolk property?',
      a: 'Use the online form on the site. Describe what you want painted, mention the age of the house if you know it, and add photos if you can.',
    },
    {
      q: 'Does Mass Painters Pro paint both homes and businesses in Norfolk?',
      a: 'The company offers interior painting, exterior painting, cabinet refinishing and commercial painting across Massachusetts, and you can describe either a home or a business in the form.',
    },
    {
      q: 'Is it better to paint the inside or outside of an older Norfolk house first?',
      a: 'It depends on what is failing. If the exterior is letting water in, that comes first because it can damage the inside. If the outside is sound, many people start with the rooms they use most.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Norfolk',
      href: '/norfolk/interior-painting',
      note: 'Plaster, trim and lead-safe prep for local houses.',
    },
    {
      label: 'Exterior painting in Norfolk',
      href: '/norfolk/exterior-painting',
      note: 'Damp, shaded valley lots and siding types.',
    },
    {
      label: 'Cabinet refinishing in Norfolk',
      href: '/norfolk/cabinet-refinishing',
      note: 'Refinish or replace, by kitchen age and layout.',
    },
    {
      label: 'Commercial painting in Norfolk',
      href: '/norfolk/commercial-painting',
      note: 'Shops, offices and halls near the center.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Online form only.',
    },
  ],
};

export const norfolkPages: LocalPage[] = [interior, exterior, cabinets, commercial];
