import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BOXBOROUGH, MA.
 *
 * Sources opened for this file:
 *  - Boxborough, Massachusetts (Wikipedia): settled 1680, incorporated 1783 from parts of
 *    Harvard, Littleton and Stow, 10.4 sq mi, ZIP 01719, population table (3,126 in 1980,
 *    4,868 in 2000, 5,506 in 2020), farming history, Beaver Valley Preserve esker, Flerra
 *    Meadows, Liberty Fields, Steele Farm, Silas Wetherbee House (1770, Hill Road),
 *    Boxborough Museum (575 Middle Road), Old North Cemetery, Fifer's Day, Harvest Fair
 *  - EPA Lead Renovation, Repair and Painting Program page (RRP rule, Massachusetts
 *    among the states authorized to run its own program)
 * The town website could not be reached while researching, so no local bylaw is cited.
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'In 1978 the federal government banned the sale of lead-based paint for use in homes, childcare facilities and preschools.',
    'EPA says approximately three-quarters of the homes in the United States built before 1978 still contain some lead-based paint.',
    'The RRP rule requires anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with trained employees. EPA notes this includes all firms, even sole proprietorships.',
    'Massachusetts is on EPA’s list of states authorized to operate their own program, so a Boxborough owner should ask a painter which Massachusetts requirements apply as well.',
  ],
};

const LEAD_HUB: PermitFact = {
  authority: 'EPA, Lead Renovation, Repair and Painting Program',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'Anyone paid to disturb paint in a pre-1978 home must be certified under EPA’s RRP rule, and their employees must be trained.',
    'A house built in the farming era of the 1700s and 1800s, which Boxborough has, falls squarely inside that pre-1978 category.',
    'The practical question for an owner is not whether the paint is old but whether the planned work will scrape, sand or cut it.',
  ],
};

export const boxboroughProfile: CityProfile = {
  slug: 'boxborough',
  county: 'Middlesex County',
  zips: ['01719'],
  areas: ['Flagg Hill', 'Hill Road', 'Middle Road', 'Steele Farm area', 'Flerra Meadows and Liberty Fields'],
  housing:
    'Boxborough was settled in 1680 and became a town in 1783, carved from parts of Harvard, Littleton and Stow. Its early reputation was farming, and a few houses from that era survive, such as the Silas Wetherbee House on Hill Road, established in 1770. The population then grew from 3,126 in 1980 to 4,868 in 2000 and 5,506 in 2020, so a large share of the homes dates from the late twentieth century, with a minority of much older farmhouses mixed in.',
  ground:
    'A small town of 10.4 square miles at about 335 feet of elevation, bordered by Littleton, Acton, Stow and Harvard. It holds fourteen conservation or municipal tracts, including Beaver Valley Preserve with a glacial esker over a mile long, and a lot of tree cover. Wooded lots mean shade, leaf litter and slow-drying north walls on many houses.',
  landmarks: [
    'Boxborough Museum, 575 Middle Road',
    'Silas Wetherbee House (1770), Hill Road',
    'Old North Cemetery',
    'Beaver Valley Preserve esker',
    'Flerra Meadows',
    'Liberty Fields',
    'Steele Farm',
    'Blanchard Memorial School',
  ],
  roads: ['Hill Road', 'Middle Road'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'boxborough/interior-painting',
  title: 'Interior Painting in Boxborough, MA',
  description:
    'Interior painting for Boxborough, MA homes: farmhouse plaster and trim, late-century drywall rooms, and lead-safe prep where the house predates 1978.',
  h1: 'Interior Painting in Boxborough, Massachusetts',
  lede:
    'Rooms, ceilings and trim in a town where 1700s farmhouses sit among homes built during the 1980s and 1990s growth years.',
  intro: [
    'Boxborough has two very different kinds of interior. Settled in 1680 and incorporated in 1783, it kept a farming economy for a long time, and a handful of houses from that period are still lived in, including the Silas Wetherbee House on Hill Road, established in 1770. Their walls are often plaster over lath, with wide casings, uneven floors and many layers of old paint.',
    'The rest of the town grew quickly. The population was 3,126 in 1980 and 4,868 by 2000, which is roughly a 56 percent jump in twenty years. Most homes from that stretch have drywall, standard door and window trim and open living areas. A painter should approach those rooms very differently from a farmhouse, and the questions below help you tell which one you have.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Walls Behind Boxborough Front Doors',
      paragraphs: [
        'Plaster over lath, found in the oldest houses, moves with the seasons. Hairline cracks open along door heads and corners every winter when the heating dries the house out. A good job reads each crack, opens it, fills it with a flexible compound and primes before color goes on. Skipping that step means the same lines return by February.',
        'Drywall rooms from the late-century building years have their own habits. Taped seams can telegraph through a flat finish, nail pops show up on ceilings, and builder-grade paint was often a single thin coat that now looks chalky. Spot priming those areas matters more than the choice of topcoat.',
        'Many owners also live in a hybrid: a farmhouse with a 1980s addition, where plaster and drywall meet at a doorway. Those junctions are where cracks like to start, so we look at them first.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work Rules if Your Boxborough House Predates 1978',
      intro:
        'This applies mostly to the farmhouse and mid-century end of town, but any house built before 1978 is covered. Here is what the EPA page says.',
      permit: LEAD_RRP,
    },
    {
      kind: 'cards',
      heading: 'What Wooded Lots Do to Interior Paint',
      intro: 'Boxborough’s tree cover and conservation land are a reason people live here, and they affect rooms too.',
      items: [
        {
          title: 'Shaded rooms read darker than the chip',
          text: 'North-facing rooms under tall trees lose light in the afternoon. A color that looked soft in the store can go muddy. Test a quart on two walls and look at it at morning, noon and evening.',
        },
        {
          title: 'Mudroom wear from trail days',
          text: 'With Beaver Valley Preserve, Steele Farm and other trails nearby, entries take mud, wet coats and dog traffic. Use a washable finish on the lower walls and a hard-wearing trim enamel.',
        },
        {
          title: 'Winter dryness',
          text: 'Closed-up houses and wood stoves dry out plaster and wood trim, and joints open. Flexible caulk at casings handles that movement better than hard filler.',
        },
        {
          title: 'Basement and bulkhead moisture',
          text: 'Below-grade walls in a town with a lot of ground water can sweat in summer. Paint will not cure that, so find the source before painting.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Painted, From Furniture to Walkthrough',
      steps: [
        {
          title: 'Walk the house and mark the problems',
          desc: 'Cracks, stains, peeling patches and old caulk lines get flagged with tape so nothing is missed once the room is covered.',
        },
        {
          title: 'Protect floors and move furniture to the center',
          desc: 'Wood floors in older houses are often original and soft, so heavy drop cloths and taped edges keep them safe.',
        },
        {
          title: 'Repair and spot prime',
          desc: 'Fill, sand within the lead-safe limits that apply to your house, and prime stains and bare patches so they do not flash through the finish.',
        },
        {
          title: 'Cut in and roll in a set order',
          desc: 'Ceilings first, then walls, then trim. Working top down keeps drips from landing on finished work.',
        },
        {
          title: 'Two coats, then a light-raking inspection',
          desc: 'Look along the wall with a side light before the tape comes off. That is when missed spots show.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Room Type in a Boxborough House',
      columns: ['Room', 'Finish that usually fits', 'Why'],
      rows: [
        ['Farmhouse plaster living room', 'Matte or eggshell', 'Low sheen hides the waviness that old plaster has.'],
        ['Late-century family room', 'Eggshell', 'Forgives roller marks and wipes clean after daily use.'],
        ['Mudroom and back hall', 'Satin or semi-gloss lower wall', 'Takes scrubbing after wet-boot season.'],
        ['Bathrooms and laundry', 'Satin with mildew resistance', 'Steam sits longer in a tightly sealed house.'],
        ['Trim and doors', 'Semi-gloss enamel', 'Stands up to hands and cleaning, and shows crisp edges on wide old casings.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick a Painter for a Boxborough Interior',
      items: [
        'Was the house built before 1978, and has the painter said how they handle lead-safe work?',
        'Will cracked plaster be repaired or just painted over?',
        'Is trim included, and are doors and window sashes included in the scope?',
        'Which rooms will be unusable, and which can stay in use?',
        'Who moves furniture and protects the floors?',
        'How many coats are planned on dark-to-light color changes?',
        'What is the plan for ceilings with stains from past roof or pipe leaks?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Boxborough home need lead-safe painting practices?',
      a: 'If the house was built before 1978, yes, the EPA’s RRP rule applies to anyone paid to disturb painted surfaces in it. That covers many farmhouses and older capes in town. Ask a painter whether they are certified and how they contain dust before work starts.',
    },
    {
      q: 'Why do cracks keep returning in my old plaster walls?',
      a: 'Plaster and the lath behind it move as humidity changes, and the heating season dries a house out. A rigid filler cracks again. Cutting the crack open, using a flexible compound and priming is the better route, though a very active crack can still reappear.',
    },
    {
      q: 'Should I paint trim before or after the walls?',
      a: 'Painters work in different orders. Many do ceilings, walls, then trim, or trim first and walls last for a crisper line. What matters is that the order is planned and that caulk is dry before the final coat.',
    },
    {
      q: 'Can colors look different in a house surrounded by woods?',
      a: 'Yes. Tree cover filters daylight and tints it green and cool. Sample on two walls of the same room and look at them at several times of day before choosing.',
    },
    {
      q: 'Do I need to move out while the house is painted?',
      a: 'Usually not. Low-odor paint, open windows and working room by room are common ways to stay. Households with infants, asthma or lead-era surfaces being disturbed should discuss containment first.',
    },
    {
      q: 'How do I deal with mudroom walls that always look scuffed?',
      a: 'Use a harder, scrubbable finish, such as satin, on the lower walls and add a bench or hooks to move contact away from the paint. A scuff-resistant enamel on baseboards helps too.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Boxborough',
      href: '/boxborough/exterior-painting',
      note: 'The outside of the same houses, with siding and season timing.',
    },
    {
      label: 'Boxborough cabinet refinishing',
      href: '/boxborough/cabinet-refinishing',
      note: 'Kitchens often get done alongside the rooms around them.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'More detail on what the pre-1978 rules mean for an owner.',
    },
    {
      label: 'Interior painting in Acton-adjacent Sudbury',
      href: '/sudbury/interior-painting',
      note: 'A nearby town with its own mix of older and newer houses.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'boxborough/exterior-painting',
  title: 'Exterior House Painting in Boxborough, MA',
  description:
    'Exterior painting in Boxborough, MA: shaded wooded lots, moisture on siding, freeze-thaw prep, and the spring-to-fall windows that suit New England paint.',
  h1: 'Exterior House Painting in Boxborough',
  lede:
    'Siding, trim and doors painted for a heavily wooded town of conservation land, with the moisture and shade that come with it.',
  intro: [
    'Drive the roads of Boxborough and the first thing you notice is trees. The town covers 10.4 square miles, holds fourteen conservation or municipal tracts, and sits next to Littleton, Acton, Stow and Harvard. That greenery is the main reason exterior paint behaves here the way it does: shade holds moisture on siding, leaves collect on rooflines and sills, and north walls may take half a day to dry after rain.',
    'Add the usual New England freeze-thaw cycle and the job becomes about preparation. Paint is a thin film. How long it lasts depends on what is under it, how dry the wood is when it goes on, and whether water has a way in behind it.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Wooded Boxborough Lot',
      intro: 'These are the spots to inspect before getting any estimate.',
      items: [
        {
          title: 'Green film on the shaded wall',
          text: 'Algae, mildew and slow drying show up first here. Washing and a mildew-resistant coating make more difference than extra coats.',
        },
        {
          title: 'Sills that hold rain',
          text: 'Horizontal surfaces hold water. Soft wood, open joints and cracked caulk let water in and paint lifts from the inside out.',
        },
        {
          title: 'Boards that sit near mulch',
          text: 'Splash-back from the ground and mulch banked against clapboards keeps the lowest boards damp all season.',
        },
        {
          title: 'Rooflines and gutters',
          text: 'Needles and leaves clog gutters, overflow runs down the fascia and the paint below peels in streaks.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Painting Weeks on the Boxborough Calendar',
      intro: 'Most coatings need dry surfaces and temperatures above the minimum printed on the can, usually in the 40s or 50s.',
      items: [
        {
          title: 'Post-melt, pre-leaf weeks',
          text: 'After the wood has dried out from snowmelt and before leaf-out brings more humidity under the trees. Good for repairs and priming.',
        },
        {
          title: 'Humid July mornings',
          text: 'Long days but humid mornings. Painting the sunny sides in the afternoon and shaded sides later avoids dew and blistering.',
        },
        {
          title: 'September dry spells',
          text: 'Often the best air for finishing. Watch for cool nights where dew keeps siding wet until late morning.',
        },
        {
          title: 'Cold months outside',
          text: 'Not the time for exterior coatings. Use it to plan, order materials and choose colors for spring.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Good Surface Prep Looks Like Outside',
      steps: [
        {
          title: 'Wash the whole house',
          desc: 'Low-pressure washing and a cleaner remove mildew, chalk and dirt. High pressure can drive water behind clapboards.',
        },
        {
          title: 'Let the wood dry',
          desc: 'Siding that is damp underneath traps moisture. Waiting a few dry days is part of the job.',
        },
        {
          title: 'Scrape, sand and spot repair',
          desc: 'Loose paint comes off, rot is replaced or consolidated, and bare spots are sanded smooth. On a pre-1978 house this stage needs lead-safe containment.',
        },
        {
          title: 'Prime bare wood and stains',
          desc: 'Spot priming on bare wood, knots and repaired areas keeps tannin and moisture from bleeding through.',
        },
        {
          title: 'Caulk and paint in two coats',
          desc: 'Flexible exterior caulk at joints, then two finish coats so the film is thick enough to last.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Meet Around Boxborough',
      columns: ['Siding', 'Where it appears', 'Paint consideration'],
      rows: [
        ['Wood clapboard', 'Farmhouses and traditional capes', 'Needs the most prep and re-painting more often, but repairs well.'],
        ['Cedar shingle', 'Colonials and contemporaries on wooded lots', 'Absorbs a lot of paint or stain, and moisture stays in shade.'],
        ['T1-11 and plywood panels', 'Some homes from the 1970s and 1980s', 'Edges swell with water, so seal bottom edges and joints.'],
        ['Vinyl', 'Many newer houses', 'Usually only trim, doors and decks need painting.'],
        ['Fiber cement', 'Newer renovations', 'Holds paint well when primed and installed properly.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the Painters Arrive at a Boxborough Property',
      items: [
        'Cut back branches and shrubs that touch the siding so they do not scratch wet paint and so air can move.',
        'Pull mulch away from the foundation line by a few inches.',
        'Clean gutters and test where the downspouts discharge.',
        'Mark any rot you already know about so it is repaired and not painted over.',
        'Decide on window and door colors in daylight on the actual wall.',
        'Ask how the crew will protect plantings and the paths used by pets or kids.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Older Boxborough Houses and the Question of Lead',
      paragraphs: [
        'The town’s farming history means some exteriors carry paint from many generations. According to the EPA, anyone paid to disturb paint on a home built before 1978 has to be certified under the RRP rule and use lead-safe work practices. Scraping an old clapboard house is exactly the kind of work that rule covers.',
        'The EPA page also says Massachusetts runs its own authorized program. For an owner, the simple step is to ask the painter, in writing, how they will contain chips and clean up the ground and plantings below the work. Our blog covers the topic in more detail.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house in a wooded town like Boxborough need repainting outside?',
      a: 'There is no fixed number. Shaded sides, wood clapboard and poor drainage shorten the interval, while sunny walls with good prep last longer. Inspect each side every spring for peeling, chalking and open joints.',
    },
    {
      q: 'Is it safe to paint my house if it was built before 1978?',
      a: 'It can be done safely when the work follows lead-safe practices. EPA’s rule requires certified firms for paid work on pre-1978 homes, so ask for proof of certification before you sign.',
    },
    {
      q: 'Why is there green growth on the north side of my siding?',
      a: 'Shade and trapped moisture let algae and mildew grow. Cleaning with a mildew treatment and trimming vegetation back lets the wall dry faster. A mildew-resistant paint helps slow the return.',
    },
    {
      q: 'Can paint be applied over damp-looking siding in the morning?',
      a: 'It should not be. Moisture trapped under paint leads to blistering and peeling. Painters often wait until dew burns off, and in shade that can be late morning.',
    },
    {
      q: 'Should I paint cedar shingles or let them weather?',
      a: 'Both are common. Weathered shingles need little maintenance, but painted or stained ones add color and a layer of protection. The choice is mostly about appearance and the maintenance you accept.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Boxborough',
      href: '/boxborough/interior-painting',
      note: 'Plaster, drywall and trim inside the same houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types compare in freeze-thaw conditions.',
    },
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'A nearby town with comparable wooded lots.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of the problem sides with the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'boxborough/cabinet-refinishing',
  title: 'Cabinet Refinishing in Boxborough, MA',
  description:
    'Cabinet refinishing in Boxborough, MA: when refinishing beats replacing in late-century kitchens, plus prep, finishes and questions to ask.',
  h1: 'Kitchen Cabinet Refinishing in Boxborough',
  lede:
    'Painted and refinished cabinet doors, frames and drawer fronts for the kitchens that came with Boxborough’s growth years.',
  intro: [
    'A large part of Boxborough grew between 1980 and 2000, when the town’s population went from 3,126 to 4,868. Kitchens from that period tend to share a recipe: solid but dated wood or thermofoil doors, simple box frames, and layouts that still work well. The cabinets are often sound. The finish, the color and the hardware are what feel tired.',
    'That makes refinishing a real option in town, not just a budget shortcut. A farmhouse kitchen is another case: custom or mismatched cabinets installed over decades, sometimes with old paint layers, where the goal is a clean, consistent look without losing the character.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Routes for a Tired Boxborough Kitchen',
      columns: ['Option', 'What happens', 'Makes sense when'],
      rows: [
        ['Refinish', 'Existing doors and frames are cleaned, sanded, primed and sprayed or brushed in a new finish.', 'Boxes are solid and the layout works.'],
        ['Reface', 'New doors and veneer on frames, usually with a new finish.', 'You want a different door style but not a new layout.'],
        ['Replace', 'Cabinets removed and new ones installed.', 'Boxes are water-damaged, layout is wrong or you need more storage.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Boxborough Kitchen a Good Candidate?',
      intro: 'Walk around the kitchen with this list before you decide.',
      items: [
        'Doors close squarely and drawers slide without sagging.',
        'No swollen particleboard near the sink or dishwasher.',
        'The layout works for how you cook and move.',
        'Doors are real wood, MDF or a smooth painted surface, not peeling thermofoil.',
        'You are fine with the current door profile, or willing to keep it.',
        'Hinges and pulls can be reused or replaced with the same hole pattern.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Doors and Frames, in Order',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Every door and drawer is numbered so it returns to the same opening, and hinges and pulls are bagged by position.',
        },
        {
          title: 'Degrease heavily',
          desc: 'Cooking residue on cabinets near the range prevents adhesion. Without strong degreasing, paint peels in sheets.',
        },
        {
          title: 'Sand, repair and fill',
          desc: 'Dents, old hardware holes and open grain are filled and smoothed so the finish looks flat and even.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or previously finished surfaces gives the topcoat something to hold.',
        },
        {
          title: 'Apply the topcoat in thin layers',
          desc: 'Thin coats with light sanding between them create a hard, smooth surface, and doors are dried flat before reinstalling.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Hinges are tuned so doors sit evenly and the reveals between them look consistent.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Types We Expect in Boxborough',
      items: [
        {
          title: 'Late-century oak or maple kitchens',
          text: 'Solid frames with raised panel doors. Often the best candidates, and grain filler can give them a smooth painted look if you want to lose the oak pattern.',
        },
        {
          title: 'Peeling foil on 1990s doors',
          text: 'Peeling edges are the usual problem. Sometimes the doors can be refinished after repairs, but often replacing only the doors is the cleaner solution.',
        },
        {
          title: 'Old-house kitchens built in stages',
          text: 'Cabinets added at different times can differ in style and color. A single painted finish unifies them without replacing everything.',
        },
        {
          title: 'Bath vanities and built-ins',
          text: 'Humidity makes finish choice important. A moisture-tolerant coating and sealed edges matter more than color.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing a Finish That Fits Daily Boxborough Life',
      paragraphs: [
        'A kitchen in a family-oriented town takes real use: backpacks, snacks, muddy boots coming in from the back door and constant handling of the same few doors. Sheen affects how that wear looks. Satin hides fingerprints better than gloss, and very flat finishes mark when wiped.',
        'Color deserves a quiet test. Cabinets are large surfaces, and under wooded-lot light a warm white can lean yellow or a gray can turn blue. Painting a sample door and standing it in the room for a few days is a small step that avoids a lot of regret.',
        'Finally, hardware. If you are changing pulls, decide before painting so any old holes are filled in the same pass.',
        'Also think about the inside of the boxes and the toe kicks. Doors get all the attention, but a freshly finished door beside a worn frame edge looks unfinished, so ask whether frames, end panels and the underside of the upper cabinets are in the scope.',
        'Islands and peninsulas deserve a separate question. The sides facing the room take the most kicks and scuffs, and many owners choose a different, darker color there than on the wall cabinets. That choice is easier to make on paper than after the first coat is dry.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Through the Year',
      items: [
        {
          title: 'Screen-door weather in Boxborough',
          text: 'Open windows help drying and ventilation, though high humidity can slow curing.',
        },
        {
          title: 'Weeks ahead of Thanksgiving baking',
          text: 'Comfortable temperatures and moderate humidity, good before holiday cooking.',
        },
        {
          title: 'Closed-house season',
          text: 'Closed houses mean less ventilation, so low-odor products matter. Keep the kitchen warm so the finish cures properly.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my 1990s Boxborough kitchen cabinets be painted instead of replaced?',
      a: 'In many cases yes. If the boxes are solid and the layout works, refinishing resets the look for a fraction of the disruption of replacement. A contractor should inspect for swelling, loose frames and peeling surfaces first.',
    },
    {
      q: 'Will cabinet paint chip or peel over time?',
      a: 'Any finish can chip with heavy use, but proper degreasing, sanding and a bonding primer reduce the risk a lot. Most failures start with skipped prep.',
    },
    {
      q: 'Do the boxes need to be cleared out before refinishing starts?',
      a: 'The doors and drawer fronts come off, and drawers often need to be emptied. Frames are usually finished in place, so items in the boxes should be cleared to protect them from dust.',
    },
    {
      q: 'Can oak grain be hidden when painting?',
      a: 'Yes, with grain filler before priming. Without it, the texture of oak shows through the paint, which some people like and others do not.',
    },
    {
      q: 'Is the smell a problem while the cabinets cure?',
      a: 'Low-odor waterborne finishes reduce it. Ventilation helps, and families with young children or breathing issues should ask about product choice before work starts.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the trade-offs.',
    },
    {
      label: 'Interior painting in Boxborough',
      href: '/boxborough/interior-painting',
      note: 'Walls and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Marlborough',
      href: '/marlborough/cabinet-refinishing',
      note: 'A neighboring city with a different mix of housing.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Photos of your kitchen help with the first conversation.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'boxborough/commercial-painting',
  title: 'Commercial Painting in Boxborough, MA',
  description:
    'Commercial painting in Boxborough, MA for offices, shops, schools and community buildings: after-hours scheduling, durable coatings and clear scopes.',
  h1: 'Commercial Painting for Boxborough Businesses',
  lede:
    'Interior and exterior painting for offices, retail spaces and public buildings in a small, mostly residential town.',
  intro: [
    'Boxborough is a town of 5,506 people spread across 10.4 square miles, and its commercial and public buildings sit among woods, farmland and conservation tracts. Commercial painting here is rarely a large downtown storefront job. It is more often an office suite, a small shop, a clinic, a community building or a place of worship, where the space has to stay usable.',
    'Public and civic buildings add another set of needs. The town has a museum on Middle Road, a school campus and recreation fields at places like Flerra Meadows and Liberty Fields. Whatever the building, the scope, the schedule and the surface preparation need to be spelled out in advance.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Commercial Painting Estimate',
      items: [
        'Square footage of walls, ceilings and trim, and the ceiling height.',
        'Which areas must stay open during business hours.',
        'Whether work must happen at night, on weekends or between tenants.',
        'Existing wall condition: wallpaper, vinyl, patches, stains.',
        'Whether a landlord, board or committee must approve colors.',
        'Who is responsible for moving furniture, equipment and wall hangings.',
        'Access: loading area, stairs, elevator and parking for the crew.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Boxborough and What Each Needs',
      items: [
        {
          title: 'Single-tenant office suites',
          text: 'Flat finishes on large walls, accent colors for branding, and strict control of dust and odor while neighbors work next door.',
        },
        {
          title: 'Small retail and service shops',
          text: 'Fast turnaround matters more than anything. Work often has to fit between closing and opening.',
        },
        {
          title: 'Civic and community buildings',
          text: 'Hallways and rooms with heavy public use need washable finishes. Committee approval of colors can drive the schedule.',
        },
        {
          title: 'Worship spaces and halls with tall walls',
          text: 'High ceilings and tall walls may need lifts or scaffolding, and events set the calendar.',
        },
        {
          title: 'Clinics and professional practices',
          text: 'Cleanable coatings, low-odor products and careful planning around patients and privacy.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Space That Stays in Use',
      intro: 'A typical plan for keeping an occupied building running.',
      steps: [
        {
          title: 'Walk the building with the person who runs it',
          desc: 'Learn the busy hours, the sensitive areas and any equipment that cannot be covered or moved.',
        },
        {
          title: 'Break the building into zones',
          desc: 'A phased plan by hallway, suite or floor lets part of the building keep working.',
        },
        {
          title: 'Prep after hours where possible',
          desc: 'Sanding and patching create the most dust, so they are scheduled when the space is empty.',
        },
        {
          title: 'Use low-odor products near occupied areas',
          desc: 'Waterborne coatings and ventilation limit disruption to neighbors and visitors.',
        },
        {
          title: 'Walk the finished zone and sign it off',
          desc: 'Each zone is inspected and touched up before the crew moves on.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings Compared for Commercial Surfaces',
      columns: ['Surface', 'Typical coating', 'Reason'],
      rows: [
        ['Office walls', 'Flat or eggshell acrylic', 'Easy to touch up and good at hiding wall flaws.'],
        ['Corridors and entries', 'Satin or scrubbable finish', 'Takes carts, bags and daily contact.'],
        ['Restrooms', 'Semi-gloss or moisture-resistant', 'Resists humidity and cleaning.'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Handles heavy use and chips less.'],
        ['Exterior trim and entries', 'Exterior acrylic enamel', 'Withstands rain, snow and sun.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Exterior Work on Commercial Buildings in a Wooded Town',
      paragraphs: [
        'Commercial exteriors here share the same conditions as homes: freeze-thaw cycles, shade under trees and long periods of damp weather. A building near wooded land may need cleaning for mildew before any coating, and entrances and railings take the most punishment.',
        'Scheduling matters too. Exterior painting needs dry weather and moderate temperatures, usually late spring through early fall, so owners who want it done before busy seasons should plan early. Winter is for planning and approvals.',
        'For a building used by the public, safety is part of the scope: wet-paint signs, walkways kept clear and clean ladder and lift setup.',
        'Ask for sections of the work to be priced separately. Entry doors, railings and signage boards wear faster than the main walls, and an owner with a tight budget may prefer to renew those every few years and repaint the large surfaces on a longer cycle.',
        'Finally, document the colors. A small business that repaints every several years loses time hunting for the formula. Keep the color names, sheen and coating type for each area in one file so touch-ups match.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Matching Commercial Work to the Calendar',
      items: [
        {
          title: 'School break weeks',
          text: 'Summer and vacation weeks give the largest open windows for school and civic buildings.',
        },
        {
          title: 'Slow season for shops',
          text: 'Many retailers have quiet weeks after the holidays that suit interior repainting.',
        },
        {
          title: 'Gap between leases',
          text: 'The best moment for any office suite is the gap between leases.',
        },
        {
          title: 'Weather window for exteriors',
          text: 'Late spring through early fall for coatings that need dry, mild days.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Boxborough office be painted without closing?',
      a: 'Often yes. Phasing by zone, working after hours for sanding and using low-odor coatings let a business stay open. The plan should be agreed in writing beforehand.',
    },
    {
      q: 'Who decides colors for a town or community building?',
      a: 'That depends on the owner or governing board. Committees may need to approve colors, which can take weeks, so raise it early in planning.',
    },
    {
      q: 'What should a commercial painting proposal include?',
      a: 'Areas covered, surface prep, products and number of coats, schedule and access, cleanup and what is excluded. Vague scopes are the main source of disputes later.',
    },
    {
      q: 'Is lead a concern in commercial buildings?',
      a: 'The EPA RRP rule covers homes, childcare facilities and preschools built before 1978. A childcare space in an older building falls under it, so mention any such use up front.',
    },
    {
      q: 'How do I keep paint odor away from tenants?',
      a: 'Choose low-odor waterborne coatings, ventilate the work zone and schedule smelly steps for off-hours. Tell neighbors the plan ahead of time.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scope advice for owners.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A larger commercial center nearby.',
    },
    {
      label: 'Exterior painting in Boxborough',
      href: '/boxborough/exterior-painting',
      note: 'Building exteriors in wooded, damp conditions.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe the building and schedule.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const boxboroughPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const boxboroughHub: LocalPage = {
  key: 'boxborough',
  title: 'Painting Contractor in Boxborough, MA | Mass Painters Pro',
  description:
    'Painting in Boxborough, MA: interior, exterior, cabinet refinishing and commercial work, with notes on its farmhouses, wooded lots and growth-era homes.',
  h1: 'Painting Services in Boxborough, Massachusetts',
  lede:
    'A guide to painting a house or building in this small Middlesex County town, with links to each service.',
  intro: [
    'Boxborough sits in Middlesex County with Littleton to the north, Acton to the east, Stow to the south and Harvard to the west. Settled in 1680 and incorporated in 1783, it was carved out of parts of Harvard, Littleton and Stow. For a long time its identity was farming, and the annual Harvest Fair in September still celebrates that legacy.',
    'That mix of history and recent growth is what shapes painting here. A handful of old farmhouses stand next to the many homes built as the population rose from 3,126 in 1980 to 5,506 in 2020. This page explains how that plays out and points to the four services we offer in town.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Small Town With a Long Farming Memory',
      paragraphs: [
        'The Wikipedia entry for Boxborough describes land settled by farmers in the early 1700s that became one of the most productive agricultural areas in the county. Places like the Silas Wetherbee House on Hill Road, established in 1770, and Old North Cemetery with graves from the 1700s are reminders of that.',
        'For a homeowner this matters in practical ways. An old house means old layers of paint, plaster walls and carpentry that has moved over centuries. A newer house means drywall, standard trim and finishes that have aged unevenly.',
        'The land itself adds to the picture. The town is about 10.4 square miles with fourteen conservation or municipal tracts, among them Beaver Valley Preserve with its glacial esker, Steele Farm and the fields at Flerra Meadows and Liberty Fields. Houses tucked among that tree cover see shade and moisture that change how both paint and color behave.',
        'Families also shape the work. Blanchard Memorial School and the regional schools bring a steady stream of backpacks, bikes and muddy shoes through entries and mudrooms, so durable lower-wall finishes and washable trim come up often in estimates for homes here.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Painting Services Available in Boxborough',
      items: [
        {
          title: 'Rooms, plaster and trim inside',
          text: 'Walls, ceilings and trim, from cracked farmhouse plaster to builder-grade drywall. See the interior page for the details.',
        },
        {
          title: 'Siding and trim on wooded lots',
          text: 'Siding, trim and doors on shaded, wooded lots where moisture decides how long paint lasts.',
        },
        {
          title: 'Kitchens that are sound but dated',
          text: 'New finishes for kitchens that are sound but dated, an alternative to full replacement.',
        },
        {
          title: 'Offices, shops and civic rooms',
          text: 'Offices, shops and community buildings, scheduled around the people who use them.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule Every Owner of an Older House Should Know',
      intro: 'The EPA page below is the one official source we confirmed for this town.',
      permit: LEAD_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Getting the Most From a Boxborough Painting Estimate',
      items: [
        'Share the year the house was built, if you know it.',
        'Note which sides of the house stay shaded or damp.',
        'Photograph peeling, cracked or stained spots.',
        'Decide which rooms are in scope and which are not.',
        'Say whether children, pets or breathing issues affect the plan.',
        'Ask how dust and chips will be contained.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Reading the Year in a Town of Woods and Fields',
      items: [
        {
          title: 'Fifer’s Day in June',
          text: 'The town’s June celebration at Flerra Meadows is a handy marker: exterior painting is well underway by then.',
        },
        {
          title: 'Harvest Fair in September',
          text: 'Early fall is a strong time to finish exteriors before the cold nights arrive.',
        },
        {
          title: 'Cold-season projects',
          text: 'Interior projects fit this season, as do cabinets and planning for spring work.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Boxborough Job Moves From Form to Walkthrough',
      steps: [
        {
          title: 'Send the online form',
          desc: 'Describe the property, the rooms or sides involved and any concerns.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check what is included, what is not and how surfaces will be prepared.',
        },
        {
          title: 'Choose colors and finishes',
          desc: 'Test samples in the real light of your house, which varies a lot under tree cover.',
        },
        {
          title: 'Walk the finished work',
          desc: 'Inspect together in good light and note any touch-ups.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available for homes in Boxborough?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with details about how the work fits the town.',
    },
    {
      q: 'Are old houses in Boxborough harder to paint?',
      a: 'They usually need more preparation: plaster repair, multiple old paint layers and lead-safe practices if built before 1978. The result can be excellent, but the prep takes time.',
    },
    {
      q: 'How do I request a painting estimate in Boxborough?',
      a: 'Use the free estimate form on the site. Include photos and a short description of what you want painted.',
    },
    {
      q: 'Is the best time to paint different in a wooded town?',
      a: 'Yes. Shade and damp air keep siding wet longer, so many owners aim for dry stretches in late spring or early fall and avoid humid mornings.',
    },
    {
      q: 'Do the same services apply to businesses in town?',
      a: 'Yes, commercial painting covers offices, shops and community buildings, with scheduling designed to keep the space in use.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Boxborough',
      href: '/boxborough/interior-painting',
      note: 'Rooms, plaster, drywall and trim.',
    },
    {
      label: 'Exterior painting in Boxborough',
      href: '/boxborough/exterior-painting',
      note: 'Siding and trim on wooded lots.',
    },
    {
      label: 'Cabinet refinishing in Boxborough',
      href: '/boxborough/cabinet-refinishing',
      note: 'Kitchen and bath cabinets.',
    },
    {
      label: 'Commercial painting in Boxborough',
      href: '/boxborough/commercial-painting',
      note: 'Offices, shops and community buildings.',
    },
    {
      label: 'Free estimate request',
      href: '/contact',
      note: 'The form is the way to reach us.',
    },
  ],
};
