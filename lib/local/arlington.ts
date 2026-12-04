import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * ARLINGTON, MA.
 *
 * Sources: Wikipedia "Arlington, Massachusetts" (ZIP split, neighborhoods,
 * water bodies, acreage, elevation range, Route 2, housing mix);
 * Point2Homes / NeighborhoodScout published estimates for housing age;
 * Arlington 2015 Master Plan land-use note on East Arlington worker housing;
 * EPA Renovation, Repair and Painting Program page (opened).
 * The town and mass.gov sites refused automated fetches, so no town-board
 * rule is stated as fact here.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA says anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and that this includes sole proprietorships.',
    'EPA notes that about three-quarters of United States homes built before 1978 still contain some lead-based paint.',
    'The rule requires renovations of child-occupied facilities in buildings built before 1978 to be done only by lead-safe certified renovation firms.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home; it does apply to landlords and property managers of rented housing.',
    'EPA lists Massachusetts among the states authorized to run their own program, so confirm the state-level details before hiring.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'U.S. EPA RRP Program (overview page)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program overview',
  rules: [
    'For homes, childcare facilities and preschools built before 1978, EPA requires certification of whoever is paid to disturb painted surfaces, sole proprietors included.',
    'Landlords and property managers of rented pre-1978 housing must comply, while a homeowner doing the work on a home they live in generally is not covered.',
    'EPA lists Massachusetts among states running their own authorized programs, so the state office is the place to confirm specifics.',
  ],
};

export const arlingtonProfile: CityProfile = {
  slug: 'arlington',
  county: 'Middlesex County',
  zips: ['02474', '02476'],
  areas: [
    'Arlington Center',
    'Arlington Heights',
    'East Arlington',
    'Jason Heights',
    'Morningside',
    'Turkey Hill',
    'Poets’ Corner',
    'Kelwyn Manor',
    'Brattle Square',
    'Little Scotland',
    'Arlmont Village',
    'North Union',
  ],
  housing:
    'Published estimates put the median Arlington home at about 1945, with roughly 46% built before 1939. The mix includes smaller single-family houses, two-family and three-family houses, and the town’s 2015 Master Plan describes a dense band of late 19th and early 20th century worker housing, mostly two-family, along the street grid in East Arlington.',
  ground:
    'Arlington is 5.5 square miles with Spy Pond, the Arlington Reservoir, Mill Brook and Hills Pond inside its borders, and it touches the Mystic Lakes, Mystic River and Alewife Brook. Elevation runs from about 4 feet along Alewife Brook to about 377 feet near Park Avenue and Eastern Avenue, so homes range from low, damp ground near the water to exposed hilltop lots.',
  landmarks: [
    'Spy Pond',
    'Arlington Reservoir',
    'Mystic Lakes',
    'Minuteman Bikeway',
    'Jason Russell House',
    'Robbins Farm Park',
    'Old Schwamb Mill',
    'Cyrus Dallin Art Museum',
  ],
  roads: ['Massachusetts Avenue', 'Broadway', 'Medford Street', 'Route 2 (southern border with Belmont)'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'arlington/interior-painting',
  title: 'Interior Painting in Arlington, MA: Older Homes',
  description:
    'Interior painting for Arlington, MA homes: plaster walls, two- and three-family layouts, wood trim and lead-safe prep in pre-1978 houses.',
  h1: 'Interior Painting for Arlington Homes',
  lede:
    'Plaster walls, stacked flats, narrow stairwells and decades of oil-based trim: how interior painting actually goes in Arlington’s older housing.',
  intro: [
    'Arlington is an old, dense town. Published estimates put the median home at about 1945, and close to half of the houses went up before 1939. That means a lot of interior painting here is not a blank drywall job. It is plaster over lath, window and door casings that have been painted a dozen times, radiators and pipe chases that have to be worked around, and wall surfaces that move a little with every season.',
    'The town also has an unusual number of two-family and three-family houses, especially around East Arlington, where the 2015 Master Plan describes a band of worker housing from the late 19th and early 20th centuries. Painting inside a stacked flat brings its own questions: a shared stair hall, an upstairs tenant, and an owner who may be living on one floor while the other is empty. This page covers what a homeowner or landlord in Arlington should know before asking for an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Plaster and Lath Ask of the Painter',
      paragraphs: [
        'Most pre-war Arlington houses still have original plaster in at least some rooms. Plaster is hard and cold to the touch, and it takes paint well when it is sound. The trouble spots are hairline cracks that follow the lath, ceilings that sag slightly where the keys behind the plaster let go, and patches from old wiring jobs that were done in a different material than the wall around them.',
        'A careful painter does not just roll over those. Cracks are opened slightly, filled with a flexible compound, taped where they reopen every winter, and spot-primed so the repair does not flash through the finish coat. Ceilings with active flaking get scraped back to a sound edge. If a ceiling is actually coming loose, that is a plasterer’s job before it is a painter’s job, and an honest estimate says so.',
        'Wall texture matters too. Skim-coated walls, original plaster and newer drywall additions can all sit in the same room after a kitchen or bathroom update. Sanding and priming each of them differently is what makes the room look like one wall instead of three.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Arlington Homes and the Federal Lead-Safe Rule',
      intro:
        'With so many Arlington houses built long before 1978, the federal lead-safe painting rule affects a large share of interior jobs. Here is what the EPA page says.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'Painting a Two-Family From Front Hall to Back Porch',
      intro: 'A stacked flat is a different job from a single-family house. This is the order that keeps it livable.',
      steps: [
        {
          title: 'Agree which floor is in play',
          desc: 'Owner-occupied lower unit, vacant upper unit, or both occupied: the answer sets the schedule and which rooms get furniture moved.',
        },
        {
          title: 'Protect the shared stair hall first',
          desc: 'Runners, rosin paper on treads and corner guards on the banister go down before any other work, because everyone passes through that space.',
        },
        {
          title: 'Do the empty unit end to end',
          desc: 'If one floor is vacant, painting it in one sweep is far easier than room-by-room around a household.',
        },
        {
          title: 'Occupied rooms in a rolling order',
          desc: 'Move through one bedroom or one living area at a time so a family still has somewhere to sleep and eat.',
        },
        {
          title: 'Trim and doors last',
          desc: 'Casings, baseboards and doors are finished after walls so the final edge lines are not marked by ladders or drop cloths.',
        },
        {
          title: 'Walk each unit with the owner',
          desc: 'A written touch-up list for each floor, checked in daylight, closes the job properly.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Arlington Rooms That Need Extra Thought',
      items: [
        {
          title: 'Stairwells and tight landings',
          text: 'Many Arlington two-families have steep, narrow stairs with a high wall alongside. Scaffold planks or an extension ladder on the stairs is a safety decision, not a detail.',
        },
        {
          title: 'Kitchens with radiators',
          text: 'Radiators and old pipe runs sit tight to the wall. Painting behind them means turning off heat first, using a long-handled roller, and leaving a heat-resistant finish on the pipes.',
        },
        {
          title: 'Bathrooms with painted plaster',
          text: 'A small bathroom with no fan and an old plaster ceiling sheds paint in sheets. The fix is better ventilation plus a bath-rated primer and finish.',
        },
        {
          title: 'Finished attics and half-stories',
          text: 'Cape and bungalow attics have sloped ceilings, knee walls and cramped dormers. Planning the sequence on paper saves a lot of ladder shuffling.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Wall and Trim Finishes for a 1940s Arlington Colonial',
      intro: 'Sheen choice is one of the few decisions that visibly changes how an old house reads.',
      columns: ['Surface', 'Finish worth considering', 'Why it suits older rooms'],
      rows: [
        ['Plaster walls in living areas', 'Matte or eggshell', 'Low sheen hides the slight waves that plaster naturally has.'],
        ['Ceilings', 'Flat', 'Flat finish scatters light and minimizes visible patch marks.'],
        ['Window and door casings', 'Satin or semi-gloss', 'Wood trim takes hand contact and cleaning; a harder sheen wipes easily.'],
        ['Kitchen and bath walls', 'Satin', 'Handles steam and splatter while staying calmer than semi-gloss on uneven walls.'],
        ['Stair risers and banisters', 'Semi-gloss or a durable enamel', 'Constant hands and shoes need a hard film that can be washed.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Before an Arlington Interior Project',
      items: [
        'Was my house built before 1978, and how will lead-safe preparation be handled?',
        'How will you treat cracks that reopen along the lath each winter?',
        'What are you doing about the radiator and pipe areas?',
        'In a two- or three-family, how are shared halls protected and who coordinates with the other floor?',
        'Which rooms get primer, and what kind, over old oil-based paint?',
        'How are door and window casings prepared so they do not stick after repainting?',
        'What does cleanup look like at the end of each day?',
        'Who is on site each day and who do I reach with questions?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Arlington house from the 1930s probably have lead paint inside?',
      a: 'It is possible. EPA states that about three-quarters of United States homes built before 1978 still contain some lead-based paint, and many Arlington houses predate that. The only way to know for your rooms is a test. If your house is old, treat sanding and scraping as a lead-safe job and ask any painter how they handle it.',
    },
    {
      q: 'Can plaster cracks be painted over in Arlington’s older houses?',
      a: 'Small hairline cracks can be filled with a flexible compound and primed before painting. Cracks that keep reopening usually mean seasonal movement, and may need tape or mesh embedded in the filler. A ceiling that sags or flakes in sheets is a plaster repair question first.',
    },
    {
      q: 'I own a two-family in East Arlington. Can only one floor be painted?',
      a: 'Yes. Many owners paint the vacant floor between tenants or the owner’s own floor first. The shared hall and stairs are worth discussing so their colors do not clash with either unit.',
    },
    {
      q: 'Is it normal for old trim to stick after repainting?',
      a: 'Layers of old paint build up in the gaps around doors and windows. Good preparation includes sanding or scraping those edges and not painting windows shut. A sash or door that sticks right after painting usually means the build-up was ignored.',
    },
    {
      q: 'What should I do about radiator and pipe paint in an old Arlington kitchen?',
      a: 'Turn the heat off and let the radiator cool, clean off dust and grease, prime bare metal and use a finish labeled for heated surfaces. Skipping this step is why radiator paint yellows and peels.',
    },
    {
      q: 'Does paint choice matter if I rent out part of my Arlington house?',
      a: 'It helps to use scrubbable satin on walls and a harder finish on trim, since rental units see more wear. Also keep the color simple so touch-ups between tenants are easy to match.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Arlington houses',
      href: '/arlington/exterior-painting',
      note: 'Siding, trim and the weather side of the same older homes.',
    },
    {
      label: 'Cabinet refinishing in Arlington',
      href: '/arlington/cabinet-refinishing',
      note: 'For the kitchen that is solid but dated.',
    },
    {
      label: 'Painting lead-safe in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on pre-1978 houses and what to ask.',
    },
    {
      label: 'Interior painting in Cambridge',
      href: '/cambridge/interior-painting',
      note: 'Next door, with a similar mix of old multi-family housing.',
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
  key: 'arlington/exterior-painting',
  title: 'Exterior Painting in Arlington, MA: Hills & Ponds',
  description:
    'Exterior house painting in Arlington, MA: clapboard, shingles and trim on homes from pond-level lots to hilltop slopes. Prep, seasons and questions.',
  h1: 'Exterior Painting Across Arlington’s Hills and Ponds',
  lede:
    'From low lots beside Alewife Brook to exposed slopes near Park Avenue, here is what the weather does to paint on Arlington houses.',
  intro: [
    'Arlington is only 5.5 square miles, but the ground moves a lot. Elevation runs from about 4 feet above sea level along Alewife Brook to about 377 feet near Park Avenue and Eastern Avenue. Spy Pond, the Arlington Reservoir, Mill Brook and Hills Pond sit inside the town, and it borders the Mystic Lakes and the Mystic River. A house at one end of that range sees very different weather on its walls than a house at the other.',
    'Add the housing stock. With a median home age near 1945 and roughly 46% built before 1939 by published estimates, much of Arlington is wood clapboard and shingle that has carried many coats. Exterior painting here is mostly a preparation question: how much old paint has to come off, what is hidden behind it, and how soon the new coat will be asked to survive its first winter.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Weather Does to Paint on Different Arlington Lots',
      intro: 'Same town, four exposures, four different failure patterns.',
      items: [
        {
          title: 'Low lots near Alewife Brook and the Mystic',
          text: 'Cool, damp air lingers in low ground. North-facing walls and shaded foundations stay wet longer, so mildew and green algae come back sooner and peeling starts at the bottom courses.',
        },
        {
          title: 'Houses around Spy Pond',
          text: 'Open water means more wind and bright reflected light. South and west walls fade and chalk first; shade-side trim grows mildew.',
        },
        {
          title: 'Hilltop and slope lots',
          text: 'Exposed to wind-driven rain and strong sun. Window sills, porch caps and corner boards take the most punishment and need extra caulk and primer.',
        },
        {
          title: 'Tight lots on the East Arlington grid',
          text: 'Houses stand close together, so the side walls dry slowly and a ladder or scaffold may have to be set on a neighbor’s side with permission.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Arlington Exteriors',
      intro: 'General timing based on how paint cures, not a promise for any one job.',
      items: [
        {
          title: 'Early spring',
          text: 'Walls are often still wet from melting snow. Good time to inspect and plan, less good for finish coats until surfaces dry and nights stay above the minimums on the can.',
        },
        {
          title: 'Late spring and early summer',
          text: 'Stable days and mild nights. Prep scraping, wood repair and priming all go well, and finish coats cure without rushing.',
        },
        {
          title: 'August on dark walls',
          text: 'Warm and dry, but direct sun on dark walls can make paint dry too fast. Crews often follow the shade around the house.',
        },
        {
          title: 'September and October windows',
          text: 'Cooler and often the most comfortable weather for finish coats. Watch for dew and leaf fall on wet paint.',
        },
        {
          title: 'After Thanksgiving',
          text: 'Cold and damp limit exterior painting. Better used for choosing colors and scheduling.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Scraping Through a Century of Paint',
      paragraphs: [
        'On an Arlington house built in the 1920s or 1930s, the clapboards have probably been painted six, eight, even ten times. Early layers are often oil-based and may contain lead. When these layers crack and curl, the new paint fails along with them unless they are removed back to a firm edge.',
        'The usual sequence is scrape the loose paint, feather the edges by sanding, spot-prime bare wood, caulk the joints that move, and then prime again over the whole spot before the finish coats. Dry-sanding or open flame on old paint is a hazard for lead dust and should be avoided in favor of wet scraping, controlled sanding and plastic sheeting on the ground.',
        'It is also worth checking what is under the paint. Soft wood at the bottom of corner boards, sills and porch posts is common and should be replaced or consolidated before it is painted. Painting rot only hides it for a season.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Arlington',
      columns: ['Siding', 'Where you see it', 'What the painter watches for'],
      rows: [
        ['Wood clapboard', 'Colonials, capes and stacked two-families', 'Loose paint on the lower courses, open butt joints, nail pops.'],
        ['Wood shingle', 'Bungalows and some larger early 20th century houses', 'Moss on shaded faces, curling edges, heavy build-up between shingles.'],
        ['Vinyl or aluminum siding', 'Many renovated two- and three-families', 'Usually not painted; trim, soffits and porch parts are.'],
        ['Brick or masonry bases', 'Porch piers and foundations', 'Efflorescence and flaking paint where moisture rises.'],
        ['Composite trim boards', 'Replacement trim after rot repair', 'Needs the right primer to bond; avoid dark colors in full sun.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Stages of a Single Arlington Exterior Job',
      steps: [
        {
          title: 'Walk the house in daylight',
          desc: 'Start from the ground, then check upper stories, gable ends, porch ceilings and the north wall where problems hide.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Remove mildew, dirt and chalk. Paint will not hold on a dirty or damp wall.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Remove failed paint, replace rotted boards and set loose nails.',
        },
        {
          title: 'Prime and caulk',
          desc: 'Bare wood and repairs get primer; moving joints get flexible exterior caulk after priming.',
        },
        {
          title: 'Two finish coats',
          desc: 'Applied in the right temperature window and following the shade, with attention to edges and drip lines.',
        },
        {
          title: 'Final walk-around',
          desc: 'Check for missed spots, drips, and paint on windows, glass and the neighbors’ side.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Before Painting an Arlington House Outside',
      items: [
        'How will old, possibly lead-containing paint be removed and contained?',
        'What is the plan for soft wood at sills and the bottom of corner boards?',
        'Do you prime all bare wood, and which primer goes under which finish?',
        'How do you handle the side of my house that is tight against the neighbor’s?',
        'Which sides get done first, and how do you follow the sun?',
        'Are gutters, trim and porch ceilings part of this estimate?',
        'How is landscaping protected?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint the outside of a house in Arlington?',
      a: 'In general, late spring through early fall, when surfaces are dry and nights stay mild. Dew, cold nights and damp walls are the main reasons exterior paint fails early, so timing matters more than the calendar date.',
    },
    {
      q: 'Why does the north side of my Arlington house peel first?',
      a: 'North walls get little sun, so they stay damp longer. Moisture pushes on paint from behind, and mildew thrives. Better ventilation, trimmed shrubs, and thorough drying before painting help.',
    },
    {
      q: 'Is an older Arlington house likely to have lead in its exterior paint?',
      a: 'Quite possibly if it was built before 1978. Paint contractors working on pre-1978 homes for pay must be certified under the EPA rule. Ask for how debris is contained and cleaned up.',
    },
    {
      q: 'My house is close to my neighbor’s. Who sets up the ladder or scaffold?',
      a: 'If access is needed on the neighbor’s side, the neighbor’s permission is needed too. It is courteous to tell them in advance and to protect their plants and cars from overspray.',
    },
    {
      q: 'Should I paint my vinyl-sided Arlington two-family?',
      a: 'Vinyl is generally not painted, though trim, soffits, doors and porch parts are. If it is faded rather than damaged, cleaning is often the first step.',
    },
    {
      q: 'Do I need to remove ivy or shrubs before the painters come?',
      a: 'Vines trap moisture and make clean prep impossible. Trimming plants back from the walls helps paint last and lets the crew reach every board.',
    },
  ],
  links: [
    {
      label: 'Interior painting for older Arlington houses',
      href: '/arlington/interior-painting',
      note: 'Plaster, trim and stacked-flat rooms inside.',
    },
    {
      label: 'Arlington painting services overview',
      href: '/arlington',
      note: 'All four services, with local context.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle freeze, thaw and humidity.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Dense lots next door with similar siding.',
    },
    {
      label: 'Ask for an estimate',
      href: '/contact',
      note: 'Share photos and addresses through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'arlington/cabinet-refinishing',
  title: 'Cabinet Refinishing in Arlington, MA Kitchens',
  description:
    'Cabinet refinishing for Arlington, MA kitchens: 1920s built-ins, 1950s steel and wood, two-family kitchens, finishes and refinish-vs-replace advice.',
  h1: 'Cabinet Refinishing for Arlington Kitchens',
  lede:
    'Small kitchens, original built-ins and rental-unit wear: when refinishing the cabinets you have beats replacing them.',
  intro: [
    'Kitchens in Arlington are rarely large. A median home age near 1945 and a mix of single-family houses, two-family and three-family units mean many kitchens are compact rooms with a lot of cabinetry packed into a small footprint. Replacing all of it can cost more in disruption than in materials: new boxes mean new layout decisions, plumbing and electrical changes, and often drywall repair.',
    'Refinishing keeps the boxes you have and changes what you see and touch. For a kitchen where the cabinets are sound but the finish is worn, yellowed, or simply the wrong color, it is often the practical choice. This page walks through Arlington kitchen eras, how a refinish is done, and the judgment call between refinishing and replacing.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Kitchen Eras You Find in Arlington and How They Refinish',
      columns: ['Kitchen era', 'Typical cabinets', 'Refinish outlook'],
      rows: [
        [
          '1920s–1930s',
          'Built-in wood cabinets, glass uppers, beadboard backs',
          'Often excellent candidates: solid wood and good joinery. Old finishes may contain lead, so prep matters.',
        ],
        [
          '1940s–1950s',
          'Painted wood or stamped steel base cabinets, simple slab doors',
          'Wood refinishes well. Steel needs rust treatment and a bonding primer.',
        ],
        [
          '1960s–1970s',
          'Plywood or particleboard boxes with veneer or laminate doors',
          'Refinishing laminate is possible with the right primer; peeling veneer or swollen particleboard is a replace case.',
        ],
        [
          '1980s–1990s',
          'Oak face-frame boxes, raised-panel doors',
          'Good candidates. Oak grain needs a filler step if a smooth painted look is wanted.',
        ],
        [
          'Recent flips',
          'Thin stock cabinets, thermofoil doors',
          'Thermofoil peels; those doors are usually replaced rather than refinished.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Gets Refinished, Door by Door',
      intro: 'Most of the work happens before any color goes on.',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Every door and drawer front is numbered with its position so they go back where they came from.',
        },
        {
          title: 'Degrease like you mean it',
          desc: 'Kitchen cabinets collect cooking film, especially near the range and over the sink. Paint will not stick to it.',
        },
        {
          title: 'Sand and fill',
          desc: 'Scuffing for adhesion, filling dings, and for oak, filling the grain if a smooth painted look is wanted.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'This is what holds the new coat on old varnish, laminate or metal.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Sprayed cabinet enamel gives the smoothest result; brushed and rolled finishes also work with the right product and technique.',
        },
        {
          title: 'Cure before rehanging',
          desc: 'Fresh cabinet paint is soft for days. Doors are rehung gently and the kitchen should be used lightly at first.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'The Small-Kitchen Problem in Arlington Houses',
      paragraphs: [
        'In a two-family or a Cape, the kitchen often doubles as the dining room and the hallway. With little counter space, cabinets get opened constantly. Door edges, knobs and the lower rails take the most wear, and those are where refinishing fails first if the primer or the topcoat is weak.',
        'Because rooms are small, a bold color affects the whole space. A dark lower cabinet can look rich in a large kitchen and heavy in a narrow one. Samples painted on a spare door, viewed morning and evening, are cheaper than regret.',
        'Also think about what stays. Countertops, backsplash and flooring in a refinished kitchen are unchanged, so choose a cabinet color that works with them rather than fighting them.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Signs That Replacing Beats Refinishing',
      items: [
        {
          title: 'Swollen or crumbling boxes',
          text: 'Particleboard that has absorbed water under the sink will not hold paint or hinges.',
        },
        {
          title: 'A layout that does not work',
          text: 'If you need the sink moved or a dishwasher added, new cabinets may fit the plan better than new paint.',
        },
        {
          title: 'Peeling thermofoil',
          text: 'The vinyl skin cannot be reliably painted over once it starts lifting.',
        },
        {
          title: 'Doors that will not stay hung',
          text: 'If screw holes are stripped through the face frame, repair or replacement of the structure comes first.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Book Cabinet Work in an Arlington Kitchen',
      items: [
        'Are the cabinet boxes solid and level, with no water damage?',
        'Is the house pre-1978, and has old finish been considered for lead?',
        'Who removes doors and drawers, and where are they stored during the work?',
        'Will the finish be sprayed on site, or are doors taken to a shop?',
        'Which primer is used over my current surface?',
        'How long until I can use the kitchen normally?',
        'Are hinges and pulls being replaced or reused?',
        'How are floors and counters protected?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Cabinet Work Through the Arlington Year',
      items: [
        {
          title: 'Heated-house months for curing',
          text: 'Indoor work suits the cold season; keep the kitchen warm so enamel hardens evenly.',
        },
        {
          title: 'Thaw-season dampness',
          text: 'Humidity rises with the thaw; paint dries slower on very damp days.',
        },
        {
          title: 'Open-window July',
          text: 'Windows open help with ventilation, but high humidity can slow curing.',
        },
        {
          title: 'Kitchen weeks before Thanksgiving',
          text: 'A good moment before the busy kitchen weeks: dry air and moderate temperatures.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the original 1920s kitchen cabinets in my Arlington house be refinished?',
      a: 'Often yes. Solid wood with good joinery is an ideal candidate. Old finishes may contain lead, so sanding should be controlled, and any glass doors need protecting.',
    },
    {
      q: 'Can painted steel kitchen cabinets from the 1950s be refinished?',
      a: 'They can, after rust is treated and a metal-bonding primer goes on. Dents are filled and sanded, and the finish should be a hard cabinet enamel.',
    },
    {
      q: 'Is it better to refinish or replace cabinets in a small kitchen?',
      a: 'If the boxes are solid and the layout works, refinishing avoids demolition, new plumbing work and wall repair. If the layout is the problem, replacement may make more sense. See the longer comparison in our blog.',
    },
    {
      q: 'How long does fresh cabinet paint need before normal use?',
      a: 'It hardens over days to weeks depending on the product and conditions. Use gentle hands at first and avoid hanging heavy items or scrubbing.',
    },
    {
      q: 'Will refinished cabinets in my rental unit hold up to tenants?',
      a: 'A durable cabinet enamel over a proper bonding primer handles regular use. Rentals see more wear, so choosing a washable finish and keeping a small touch-up supply is wise.',
    },
  ],
  links: [
    {
      label: 'Refinish or replace: the full comparison',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'Decision factors and trade-offs in more detail.',
    },
    {
      label: 'Interior painting in Arlington',
      href: '/arlington/interior-painting',
      note: 'Walls and trim to go with refinished cabinets.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'A neighboring city with similar compact kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of your kitchen through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'arlington/commercial-painting',
  title: 'Commercial Painting in Arlington, MA Storefronts',
  description:
    'Commercial painting in Arlington, MA: Mass Ave storefronts, offices, restaurants and multi-family common areas, scheduled around open hours.',
  h1: 'Commercial Painting for Arlington Businesses',
  lede:
    'Storefronts, restaurants, offices and apartment common areas, painted around the way your Arlington business actually operates.',
  intro: [
    'Arlington’s commercial life runs along a few corridors. Massachusetts Avenue carries shops, restaurants and offices through the center and the Heights, Broadway and Medford Street serve East Arlington, and the Minuteman Bikeway runs through the center of town and keeps foot traffic close to many doors. Most buildings are small and many are old, with apartments above shops.',
    'Painting those spaces is mainly a scheduling and access problem. A restaurant cannot close for a week, a clinic has patients arriving, and a mixed-use building has tenants upstairs. This page covers how commercial painting is planned in Arlington, and what a property or business owner should settle before work starts.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Settling the Plan for an Occupied Arlington Space',
      intro: 'Decisions that are easier made before the first drop cloth goes down.',
      items: [
        'Which hours is the space actually closed, and can work happen then?',
        'Which areas can be closed off for a day or two, and which must stay open?',
        'Where do customers and deliveries enter during the work?',
        'Is there a landlord or condo association that must approve color and finish?',
        'Are there upper-floor residents who need notice of noise or fumes?',
        'What is the plan for furniture, shelving and inventory?',
        'Who holds the keys and alarm codes?',
        'What finish suits the use: scrubbable, low-odor, or high-traffic?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Along Mass Ave, Broadway and Medford Street',
      items: [
        {
          title: 'Ground-floor retail with apartments above',
          text: 'Painting the storefront means scheduling around both retail hours and the residents above. Shared entry doors and stairwells need protection.',
        },
        {
          title: 'Dining rooms with greasy kitchens next door',
          text: 'Walls near kitchens take grease and steam. Washable, durable finishes and careful cleaning prep matter more than color.',
        },
        {
          title: 'Quiet suites with appointment calendars',
          text: 'Low-odor products and quiet scheduling suit these tenants. Reception areas are often done first or last, depending on appointments.',
        },
        {
          title: 'Apartment buildings and condo common areas',
          text: 'Halls, stairwells and lobbies see constant use. Work is typically sequenced floor by floor so residents always have a way in.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Phasing a Commercial Job Without Closing the Doors',
      steps: [
        {
          title: 'Walk the space at its busiest and quietest',
          desc: 'Seeing both tells you where the real constraints are.',
        },
        {
          title: 'Split the space into zones',
          desc: 'Sales floor, back room, restrooms, entry. Each zone gets its own start and finish time.',
        },
        {
          title: 'Prep after hours',
          desc: 'Masking, patching and sanding are done when customers are not around; sanding dust is contained and cleaned.',
        },
        {
          title: 'Paint in the quietest window',
          desc: 'Evenings, overnight or early mornings, depending on what the business allows.',
        },
        {
          title: 'Ventilate and cure',
          desc: 'Low-odor products and fans help; zones are reopened once paint is dry to the touch and the smell is gone.',
        },
        {
          title: 'Reset and sign off',
          desc: 'Furniture goes back, touch-ups are done and the owner or manager signs off zone by zone.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Use in an Arlington Business',
      columns: ['Space', 'Finish type', 'Reason'],
      rows: [
        ['Restaurant dining room', 'Washable eggshell or satin', 'Stands up to cleaning without glare.'],
        ['Kitchen and prep areas', 'Semi-gloss or specialty enamel', 'Repeated washing and steam.'],
        ['Office and reception', 'Low-VOC matte or eggshell', 'Quiet look and little odor.'],
        ['Hallways and stairwells', 'Scuff-resistant satin', 'High contact and scuffs.'],
        ['Exterior storefront trim', 'Exterior-grade enamel', 'Weather and daily contact.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting the Face Your Customers See First',
      paragraphs: [
        'On a busy Arlington street, the storefront is the sign. Fading, peeling trim and a tired door say more about a business than the logo does. Prep is the same discipline as on a house: scrape what is loose, prime bare spots, caulk the joints, and apply exterior-grade paint.',
        'Because storefronts are often in shared buildings, ask the landlord about color rules, sign placement and any historic or design requirements before choosing. Having that answer in writing avoids repainting.',
        'Timing helps too. Exterior work is easiest in the mild months, and the work can be sequenced so one side is open while the other is being finished.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around the Arlington Business Year',
      items: [
        {
          title: 'Slow retail weeks after New Year',
          text: 'Interior projects fit the quiet months for many shops, and a closed day costs less.',
        },
        {
          title: 'Storefront refresh in April and May',
          text: 'Exterior work resumes as weather settles, which suits fronts, doors and signage trim.',
        },
        {
          title: 'Long-daylight evenings in June',
          text: 'Longer days help evening work; patios and outdoor seating make some areas harder to close.',
        },
        {
          title: 'Before holiday trade builds',
          text: 'Restaurants and retail get busy as holidays approach, so plan interior work early in the fall.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Arlington restaurant be painted without closing?',
      a: 'Often yes, in phases. Closed hours, zones and low-odor finishes make it workable. A full-day closure for the kitchen area is sometimes simpler than weeks of nights.',
    },
    {
      q: 'Who approves paint colors for a storefront on Mass Ave?',
      a: 'The building owner’s lease usually governs. Some properties also have design or historic requirements. Ask the landlord first and get it in writing.',
    },
    {
      q: 'What about residents above my shop during painting?',
      a: 'Let them know the dates, noise and smell in advance, protect shared stairs and doors, and use low-odor products where possible.',
    },
    {
      q: 'Is there a difference between commercial and residential paint?',
      a: 'Commercial work often uses more durable, washable finishes and is scheduled around operations. The prep discipline is the same.',
    },
    {
      q: 'Can an apartment building common area be painted floor by floor?',
      a: 'Yes. Sequencing by floor keeps at least one route open and lets residents plan around each stretch.',
    },
  ],
  links: [
    {
      label: 'Planning commercial paint in Massachusetts',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for business owners.',
    },
    {
      label: 'Arlington painting services',
      href: '/arlington',
      note: 'The other three services and local context.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'Next-door city with a similar mix of small storefronts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const arlingtonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const arlingtonHub: LocalPage = {
  key: 'arlington',
  title: 'Painting Contractor in Arlington, MA',
  description:
    'Painting in Arlington, MA: interior, exterior, cabinet refinishing and commercial work for Heights, Center and East Arlington homes and businesses.',
  h1: 'Painting in Arlington, Massachusetts',
  lede:
    'A town of old houses, small kitchens and busy avenues, and what that means for the paint on your walls, cabinets and storefront.',
  intro: [
    'Arlington is a compact town of 5.5 square miles, and the 2020 census counted 46,308 people. It is split by two ZIP codes: 02474 covers East Arlington and most of the town north of the Minuteman Bikeway, and 02476 covers Arlington Heights and most of the town south of the bikeway and west of Spy Pond. The town includes Arlington Center, Jason Heights, Morningside, Turkey Hill, Poets’ Corner and other named neighborhoods.',
    'What shapes painting here is mostly age and density. Published estimates put the median home around 1945, with roughly 46% built before 1939, and the town has a mix of smaller single-family houses and two- and three-family homes. This page maps the four painting services to what an Arlington property owner is likely to need.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Matched to Arlington Properties',
      items: [
        {
          title: 'Inside the old house',
          text: 'Plaster walls, radiators, steep stairs and stacked flats. See the interior page for how those are handled.',
        },
        {
          title: 'Outside, by exposure',
          text: 'Clapboard and shingle on houses from pond-level lots to hilltops, and how exposure changes the prep.',
        },
        {
          title: 'Compact kitchens',
          text: 'Compact kitchens from the 1920s to now, and when refinishing makes sense.',
        },
        {
          title: 'Shops and common halls',
          text: 'Mass Ave, Broadway and Medford Street storefronts, offices and apartment common areas.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Water, Elevation and Why Arlington Houses Age Differently',
      paragraphs: [
        'The town has Spy Pond, the Arlington Reservoir, Mill Brook and Hills Pond inside its borders and touches the Mystic Lakes, the Mystic River and Alewife Brook. Land runs from about 4 feet above sea level along Alewife Brook to about 377 feet near Park Avenue and Eastern Avenue.',
        'That range matters to paint. Houses in low, damp areas fight mildew and moisture; hilltop houses get wind-driven rain and strong sun. A paint plan that ignores where the house sits is a generic plan.',
        'Route 2 forms the southern border with Belmont, and Massachusetts Avenue and Broadway are the main avenues; traffic grime and road salt collect on buildings near them.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule Every Pre-1978 Arlington Owner Should Know',
      intro: 'A large share of Arlington housing predates 1978. The EPA page below explains what that means for paid painting work.',
      permit: RRP_HUB,
    },
    {
      kind: 'steps',
      heading: 'From Form to Finished Walls in an Arlington Project',
      steps: [
        {
          title: 'Send the estimate form',
          desc: 'Describe the rooms or surfaces, the age of the house and any photos you have.',
        },
        {
          title: 'Site visit and scope',
          desc: 'Walls, ceilings, trim and any damage are looked at together, and the scope is written down.',
        },
        {
          title: 'Agree on colors and finishes',
          desc: 'Samples on the wall in daylight and evening light before you decide.',
        },
        {
          title: 'Prep and protect',
          desc: 'Furniture, floors and shared areas are covered; old paint is handled with the age of the house in mind.',
        },
        {
          title: 'Paint and inspect',
          desc: 'Coats are applied in order and the work is walked with you before it is called finished.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Arlington Owners Should Settle First',
      items: [
        'When was my building built, and could the old paint contain lead?',
        'Is this a single-family, two-family or multi-family property, and who occupies each unit?',
        'Does my block or building have design rules from a landlord or association?',
        'Which area is the real priority: the outside, the kitchen, the common hall?',
        'What time of year suits this job?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Season for Painting in Arlington',
      items: [
        {
          title: 'When the snowbanks are gone',
          text: 'Inspect, plan and start exterior prep once walls are dry. Booking early in this stretch tends to help.',
        },
        {
          title: 'Mid-summer exterior stretch',
          text: 'The usual peak for exterior finish coats, while interior work benefits from open windows.',
        },
        {
          title: 'Leaf season',
          text: 'Comfortable weather for finishing exterior paint and starting interiors before the holidays.',
        },
        {
          title: 'Deep winter indoors',
          text: 'Interior painting, cabinet work and planning for spring all fit here.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which ZIP codes does Arlington, MA cover?',
      a: 'Arlington uses 02474 and 02476. The first covers East Arlington and most of the town north of the Minuteman Bikeway; the second covers Arlington Heights and most of the town south of the bikeway and west of Spy Pond.',
    },
    {
      q: 'Is a painter needed for a rental two-family in Arlington?',
      a: 'Many owners hire out the work, especially for exterior and common areas. If the building predates 1978, paid painting that disturbs painted surfaces falls under the EPA rule for certified firms.',
    },
    {
      q: 'What do I need to tell a painter about my Arlington house?',
      a: 'The age, which rooms or sides, the siding type, any known damage and how the building is occupied. Photos help.',
    },
    {
      q: 'How do I request an estimate for Arlington painting?',
      a: 'Use the online form on the site. The site works through the form and chat.',
    },
    {
      q: 'Does painting differ in East Arlington and the Heights?',
      a: 'Often. East Arlington has denser lots and a lot of two-family housing, so access and neighbors matter; the Heights has more varied terrain and slope.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Arlington',
      href: '/arlington/interior-painting',
      note: 'Plaster, trim and stacked flats.',
    },
    {
      label: 'Exterior painting in Arlington',
      href: '/arlington/exterior-painting',
      note: 'Hills, ponds and old siding.',
    },
    {
      label: 'Cabinet refinishing in Arlington',
      href: '/arlington/cabinet-refinishing',
      note: 'Small kitchens through the decades.',
    },
    {
      label: 'Commercial painting in Arlington',
      href: '/arlington/commercial-painting',
      note: 'Mass Ave and neighborhood storefronts.',
    },
    {
      label: 'Painting in Cambridge',
      href: '/cambridge',
      note: 'The neighboring city to the east.',
    },
  ],
};
