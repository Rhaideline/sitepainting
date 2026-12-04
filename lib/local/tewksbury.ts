import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * TEWKSBURY, MA.
 *
 * Sources: Wikipedia (Tewksbury, Massachusetts: geography, highways, Tewksbury Hospital,
 * Tew-Mac airport), the Town of Tewksbury Master Plan 2016 chapters as summarized in search
 * results (about 900 houses built before 1939, roughly 9% of stock; no local historic
 * districts; State Hospital on the National Register; Town Center, Andover Street and
 * Shawsheen Street hold clusters of historic buildings), and the EPA Renovation, Repair and
 * Painting page. The town site and mass.gov refused automated access, so no local permit
 * claim is made beyond the EPA page.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to disturb painted surfaces in a home built before 1978 must be certified, and EPA says that includes all firms, even sole proprietorships.',
    'Workers must be trained as certified renovators or be trained on the job by one.',
    'The rule generally does not cover homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of the home, run a childcare business there, or flip houses.',
    'Landlords and property managers must comply when they disturb paint in a pre-1978 rental.',
    'EPA lists Massachusetts as an authorized state that runs its own RRP program, so check state requirements as well as the federal rule.',
  ],
};

const HUB_LEAD: PermitFact = {
  authority: 'U.S. EPA lead-safe renovation requirements',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'A contractor paid to work on painted surfaces in a pre-1978 house, daycare or preschool needs EPA lead-safe certification, and that covers one-person firms too.',
    'An owner doing the work personally on a house they live in is generally outside the rule; renting the property out, running a childcare business in it or flipping it brings the rule back in.',
    'Because Massachusetts is on EPA’s list of states running their own program, confirm what the state requires on top of the federal text.',
  ],
};

export const tewksburyProfile: CityProfile = {
  slug: 'tewksbury',
  county: 'Middlesex County',
  zips: ['01876'],
  areas: ['Tewksbury Center', 'Andover Street corridor', 'Shawsheen Street area', 'Lee Street area', 'North Tewksbury toward the Merrimack'],
  housing:
    'Tewksbury was settled in 1637 and incorporated in 1734. The town master plan counts more than 900 houses built before 1939, about 9% of the housing stock, so the large majority of homes are newer. Historic building clusters sit around the Town Center, Andover Street and Shawsheen Street, and a 2021 survey found the Lee Street area eligible for the National Register at the local level.',
  ground:
    'The Merrimack River forms part of the northern boundary and the Shawsheen River runs through the southern end of town. The town covers about 21 square miles and sits in a humid continental climate with cold winters, freeze-thaw cycling and humid summers.',
  landmarks: [
    'Tewksbury State Hospital (National Register of Historic Places; over 900 acres of open space)',
    'Merrimack River',
    'Shawsheen River',
    'Former Tew-Mac Airport site, closed in 1997 and redeveloped with condominiums and a country club',
    'Tewksbury Memorial High School',
  ],
  roads: ['Interstate 93', 'Interstate 495', 'Route 38'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'tewksbury/interior-painting',
  title: 'Interior Painting in Tewksbury, MA | Mass Painters Pro',
  description:
    'Interior painting for Tewksbury homes: newer drywall houses, the older pre-1939 stock near the Center and lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting for Tewksbury, Massachusetts Homes',
  lede:
    'Walls, ceilings, trim and doors painted with the preparation your house’s age calls for, whether it dates to the 1800s or to a recent build.',
  intro: [
    'Tewksbury’s housing story is simple to state and easy to miss indoors. The town’s master plan counts a little over 900 houses built before 1939, about 9% of the stock. That means roughly nine in ten Tewksbury homes are newer, and for those the interior question is mostly about drywall, builder-grade paint and years of family wear. For the older ten percent, clustered around the Town Center, Andover Street and Shawsheen Street, the question is plaster, layered trim and lead.',
    'So the useful first step is not choosing a color. It is working out which kind of house you have. This page walks through how interior painting differs between those two groups, what a careful estimate should include, and what to ask before anyone opens a can. You can request a written estimate through the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Nine Newer Houses for Every Old One',
      paragraphs: [
        'Because most Tewksbury homes were built after 1939, the typical job is a drywall interior. Drywall has its own failure patterns: nail pops along ceilings, hairline cracks at door corners, tape seams that show through flat paint, and patched spots that “flash” a different sheen under raking light. None of these are dramatic, but each one decides whether a repaint looks fresh or looks like a cover-up.',
        'The fixes are routine when someone plans for them. Pops get reset and filled, seams get feathered, and patched areas are spot-primed so the finish coat dries evenly. A good estimator will point at these spots during the walkthrough instead of quoting a flat number per room.',
        'Newer houses also tend to have builder-grade paint in a flat finish on walls and ceilings and semi-gloss on trim. If your family has outgrown that, moving to a washable eggshell in the kitchen, hall and kids’ rooms is one of the most practical upgrades available.',
      ],
    },
    {
      kind: 'permit',
      heading: 'If Your House Was Built Before 1978: The Federal Lead-Safe Rule',
      intro:
        'The pre-1939 houses near the Center are an obvious case, but the cutoff is 1978, which reaches many more Tewksbury homes. This is what the EPA page says.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'What Older Tewksbury Interiors Tend to Hide',
      intro: 'The houses around the Town Center, Andover Street and Shawsheen Street are the minority, but they carry most of the surprises.',
      items: [
        {
          title: 'Plaster that has moved with the seasons',
          text: 'Hairline cracks follow the corners of windows and doors. They need cutting open, patching and a compatible primer; paint alone brings them back by next winter.',
        },
        {
          title: 'Trim with a century of coats',
          text: 'Window casings and baseboards with many layers lose their crisp edges. Sanding back ridges and filling chips restores the profile before new paint goes on.',
        },
        {
          title: 'Glossy enamel on doors and sashes',
          text: 'Old oil-based gloss does not accept new paint without scuff-sanding and the right primer. Skipping that step is why a repainted door peels at the edge within a season.',
        },
        {
          title: 'Lead in the oldest layers',
          text: 'Disturbing paint from before 1978 by sanding or scraping creates dust. Containment, wet methods and clean-up are part of the job, not extras.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Room to Finished Walls: The Sequence That Holds Up',
      intro: 'The order matters more than the brand of paint. Each step protects the one after it.',
      steps: [
        {
          title: 'Protect and clear',
          desc: 'Furniture is moved to the room’s center and covered, floors are masked, and plates, vent covers and hardware come off.',
        },
        {
          title: 'Read the surfaces',
          desc: 'Stains, peeling, chalking, cracks and glossy old finish are marked so each gets its own treatment.',
        },
        {
          title: 'Repair and sand',
          desc: 'Fill, feather and scuff-sand. In pre-1978 houses this is done with lead-safe controls.',
        },
        {
          title: 'Prime what needs it',
          desc: 'Stain blockers on water marks, bonding primer on gloss, and spot primer on patches.',
        },
        {
          title: 'Ceilings, walls, trim',
          desc: 'Top to bottom keeps drips off finished work, and trim last gives the cleanest line.',
        },
        {
          title: 'Walk it with a light',
          desc: 'Angled light shows missed spots and roller marks while it is still easy to fix.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Plaster Parlor or Drywall Family Room: What Changes',
      intro: 'Two common Tewksbury rooms, two different plans.',
      columns: ['Condition', 'Older plaster room', 'Newer drywall room'],
      rows: [
        ['Typical defect', 'Hairline cracks, flaking old coats', 'Nail pops, visible tape seams'],
        ['Preparation focus', 'Crack repair, sanding, lead-safe controls', 'Fill, feather, spot-prime'],
        ['Trim', 'Deep casings, many coats, profile to preserve', 'Simple casings, usually fewer coats'],
        ['Best finish', 'Matte or eggshell walls, satin or semi-gloss trim', 'Eggshell for traffic areas, flat for ceilings'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Estimator Walking Your Tewksbury House',
      intro: 'Ask these before you compare numbers.',
      items: [
        'Was the house built before 1978, and how will lead-safe practice be handled if so?',
        'Which spots will be patched, and how will patches be primed so they do not flash?',
        'Are doors, trim and ceilings included, or only walls?',
        'How many coats are planned, and over which surfaces?',
        'What sheen is proposed for each room, and why?',
        'How will furniture, floors and fixtures be protected?',
        'What does the written estimate list, and what is excluded?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is my Tewksbury house old enough for lead paint to matter?',
      a: 'Lead paint was banned for homes in 1978, so any house built before that can contain it. Tewksbury has about 900 houses from before 1939, but many from the following decades also qualify. If paint will be sanded or scraped, ask how the work is contained.',
    },
    {
      q: 'Do I need to move out while the interior is painted?',
      a: 'Usually not. Rooms are typically done one or two at a time, and fumes from modern low-odor paints fade within hours with windows open. Households with infants, asthma or older homes needing sanding sometimes choose to step out for a day.',
    },
    {
      q: 'Should I repaint plaster walls or skim them first?',
      a: 'It depends on the damage. Hairline cracks can be cut, filled and primed. Widespread flaking or loose sections may need a skim coat or repair first. An estimator should check by tapping and looking under angled light.',
    },
    {
      q: 'What sheen works best for a kitchen in a busy Tewksbury household?',
      a: 'Most people choose eggshell or satin for kitchens and hallways because they wipe clean. Flat hides imperfections but marks easily, so it is better kept for ceilings and low-traffic bedrooms.',
    },
    {
      q: 'How do I get an interior estimate for my Tewksbury home?',
      a: 'Fill in the free estimate form on the site with your rooms and house age. The details help the estimator plan the walkthrough around your actual surfaces.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Tewksbury',
      href: '/tewksbury/exterior-painting',
      note: 'The outside of the house deals with the Merrimack Valley weather.',
    },
    {
      label: 'Cabinet refinishing in Tewksbury',
      href: '/tewksbury/cabinet-refinishing',
      note: 'Kitchen cabinets often go with a repaint of the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A deeper read on what disturbing old paint means for a household.',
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
  key: 'tewksbury/exterior-painting',
  title: 'Exterior House Painting in Tewksbury, MA',
  description:
    'Exterior painting in Tewksbury MA: siding prep, freeze-thaw and humidity near the Merrimack and Shawsheen, and seasons that suit paint. Free estimate.',
  h1: 'Exterior House Painting in Tewksbury, Massachusetts',
  lede:
    'Siding, trim, doors and decks painted for a town squeezed between the Merrimack River to the north and the Shawsheen River to the south.',
  intro: [
    'Paint on the outside of a house has a harder life than paint inside, and Tewksbury’s setting adds to it. The Merrimack River forms part of the northern boundary, the Shawsheen River runs through the southern end of town, and the climate is humid continental: cold winters, repeated freeze-thaw cycles and warm, humid summers. Every one of those conditions shortens the life of a coating that was applied over poor preparation.',
    'This page is about what that means on the wall of a real house: which failures to look for, how siding type changes the plan, and when in the year the work actually goes well. It describes the kind of work involved and the questions worth asking. A written estimate comes through the form on the site.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When Paint Actually Cures Well Near the Merrimack',
      intro: 'Paint needs the right temperature and dry surfaces to cure, which narrows the window in a New England year.',
      items: [
        {
          title: 'Mud season and early spring',
          text: 'Surfaces are still wet from the thaw. This is the time to inspect: look for peeling, open caulk joints and soft wood, and book the work.',
        },
        {
          title: 'Late spring into early summer',
          text: 'Nights warm up and siding dries out. It is one of the best windows for scraping, priming and finish coats.',
        },
        {
          title: 'Late summer dew and storms',
          text: 'Warm and stable, though humidity and afternoon storms can interrupt. Morning dew has to burn off before paint goes on.',
        },
        {
          title: 'Fall',
          text: 'Cooler, drier days suit many jobs, but the schedule has to respect overnight lows. Most coatings need temperatures above a minimum on the can for cure.',
        },
        {
          title: 'Winter planning months',
          text: 'Not for exterior coatings. Use it to choose colors, plan repairs and get on a spring schedule.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'How Weather Breaks Down a Tewksbury Paint Job',
      items: [
        {
          title: 'Ice prying at window heads',
          text: 'Water enters a gap, freezes, expands and pries the paint film loose. Caulk and flashing failures show up first at window heads and trim corners.',
        },
        {
          title: 'Humidity and shade',
          text: 'North-facing walls and sides near trees stay damp longer. Mildew grows there and must be washed off before painting, not covered.',
        },
        {
          title: 'Sun on south and west walls',
          text: 'UV chalks the surface and fades dark colors. A chalky wall needs cleaning so the new coat can bond.',
        },
        {
          title: 'Water behind the paint',
          text: 'Leaking gutters, missing drip edges and wet soil against the foundation push moisture into siding and cause blistering from behind.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types on Tewksbury Houses and How Each Is Prepared',
      intro: 'The wall material changes the prep and the paint, so this is the first thing an estimator should identify.',
      columns: ['Siding', 'Typical prep', 'Watch for'],
      rows: [
        ['Painted wood clapboard or shingle', 'Scrape loose paint, sand edges, prime bare wood, caulk joints', 'Soft or rotted boards, which need repair before paint'],
        ['Vinyl', 'Wash, then paint only with an appropriate color and coating', 'Heat warping with very dark colors'],
        ['Fiber cement', 'Clean, prime cut edges, caulk joints', 'Edge swelling where it was cut and left unsealed'],
        ['Brick or masonry trim areas', 'Wash, repair mortar, use breathable coatings', 'Trapping moisture behind a non-breathable coat'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What an Exterior Repaint Involves From Wash to Final Coat',
      steps: [
        {
          title: 'Inspect all four sides',
          desc: 'Walk the whole house in daylight and note peeling, soft wood, mildew, failed caulk and bare spots before scheduling.',
        },
        {
          title: 'Wash the surface',
          desc: 'Dirt, mildew and chalk are removed and the wall is allowed to dry fully.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint is removed, rotted trim is replaced or patched, and edges are feathered. Pre-1978 houses follow lead-safe practice.',
        },
        {
          title: 'Prime and caulk',
          desc: 'Bare wood and stained spots get primer, and open joints are sealed with flexible exterior caulk.',
        },
        {
          title: 'Apply finish coats',
          desc: 'Two coats over repaired areas is typical, applied in dry weather and within the temperature range on the label.',
        },
        {
          title: 'Check the details',
          desc: 'Doors, window sills, rails and trim edges are inspected for runs and missed spots before the job closes.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Older Streets, Newer Streets: Reading Your Tewksbury House',
      paragraphs: [
        'The master plan identifies clusters of historic buildings near the Town Center, Andover Street and Shawsheen Street, and it counts about 900 houses from before 1939. Those wood-sided homes are where soft trim, many layers of old paint and lead-safe requirements show up most often. If you own one, expect more time in preparation than in painting.',
        'Most of the town, though, is newer housing. There the problems are different: caulk that has dried out, south walls that have chalked, builder-grade trim that was never primed on the back, and gutters that overflow onto the siding. A repaint is often as much about moisture management as about color.',
        'The master plan states that Tewksbury has not adopted local historic districts, so ordinary exterior color choices are generally a private decision. Confirm with the town before work on any listed property, such as buildings at the State Hospital.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign an Exterior Painting Estimate',
      items: [
        'Does it name the siding type and the prep for each wall?',
        'How will rotted trim be handled, repaired or replaced?',
        'Is the house pre-1978, and how is lead-safe work handled?',
        'What primer and how many finish coats are planned?',
        'How is weather handled, including rain delays?',
        'Are gutters, shutters, doors and the foundation line included?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Tewksbury house need exterior repainting?',
      a: 'It varies with siding, sun exposure and how well the prior job was prepared. Walls that face south or west often show chalk and fade first. Look for peeling, cracked caulk and bare wood rather than counting years.',
    },
    {
      q: 'Can exterior painting happen in the fall around Tewksbury?',
      a: 'Often, within limits. Days need to be dry, with surfaces free of dew and temperatures above the minimum on the paint label for the whole drying period. Early fall usually works better than November.',
    },
    {
      q: 'Is mildew on my siding something paint will cover?',
      a: 'No. Mildew keeps growing under paint and shows through. It should be washed off and the wall allowed to dry before priming. Persistent damp spots point to a drainage or shade issue.',
    },
    {
      q: 'Do I need town approval to change my exterior color in Tewksbury?',
      a: 'The town master plan states it has not adopted local historic districts, so color choice is generally up to the owner. Condominium associations and listed properties can have their own rules, so check yours.',
    },
    {
      q: 'Why does paint blister on one wall of my house only?',
      a: 'Blisters on a single wall usually mean moisture is reaching it from behind or beneath: a leaking gutter, a failed flashing detail or sprinkler spray. Fix the water source or the new paint will fail the same way.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Tewksbury',
      href: '/tewksbury/interior-painting',
      note: 'Pair the outside with the rooms inside that need attention.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Paint types explained for cold, damp climates.',
    },
    {
      label: 'Exterior painting in Framingham',
      href: '/framingham/exterior-painting',
      note: 'A neighboring-region comparison of housing and exposure.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your siding and the sides that worry you.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'tewksbury/cabinet-refinishing',
  title: 'Kitchen Cabinet Refinishing in Tewksbury, MA',
  description:
    'Cabinet refinishing for Tewksbury kitchens: degreasing, sanding, bonding primer and durable finishes on wood and laminate boxes. Free estimate online.',
  h1: 'Kitchen Cabinet Refinishing in Tewksbury, MA',
  lede:
    'Refinish the boxes, doors and drawer fronts you already have, and decide honestly whether your kitchen layout is worth keeping.',
  intro: [
    'In a town where roughly nine out of ten houses were built after 1939, most Tewksbury kitchens were fitted with factory-made cabinets, not site-built ones. That is good news for refinishing. Solid face frames and plywood or thick particleboard boxes in decent shape take a new finish well, and a kitchen that is laid out sensibly rarely needs gutting to feel new.',
    'The harder question is whether to refinish or replace. This page sets out how the decision usually goes, what the work involves from degreasing to curing, and what to ask before a crew removes a single door. Estimates start with the form on the site.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Decision Table for Your Kitchen',
      intro: 'Match your situation to the column that fits best.',
      columns: ['If this describes your kitchen', 'Refinishing usually fits', 'Replacement usually fits'],
      rows: [
        ['Layout', 'Works well and traffic flows', 'Appliances, island or pantry need moving'],
        ['Boxes', 'Solid, square, doors hang straight', 'Swollen, sagging or water-damaged'],
        ['Look', 'Only the color or finish is tired', 'You want different door styles or more storage'],
        ['Disruption', 'You want the kitchen usable within days', 'You are ready for a longer remodel'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Cabinet Finish Sequence From Greasy Doors to Cured Coat',
      steps: [
        {
          title: 'Label and remove',
          desc: 'Doors, drawer fronts and hardware come off and are numbered so everything returns to its original spot.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Kitchen grease is the enemy of adhesion. Surfaces are cleaned with a degreaser until water no longer beads.',
        },
        {
          title: 'Repair and sand',
          desc: 'Dents and old hinge holes are filled, and glossy factory finishes are sanded for grip.',
        },
        {
          title: 'Bonding primer',
          desc: 'A primer made to stick to slick or previously finished surfaces is applied, with stain blocker on knots and tannin-bleeding woods.',
        },
        {
          title: 'Finish coats',
          desc: 'Two coats of a hard cabinet-grade finish, lightly sanded between coats, give a smooth surface.',
        },
        {
          title: 'Cure and rehang',
          desc: 'Finish needs time to harden before heavy use. Doors are reinstalled and hinges adjusted so reveals are even.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Tewksbury Kitchens Typically Reveal Once Doors Come Off',
      items: [
        {
          title: 'Grease film near the range',
          text: 'The doors beside and above the stove carry the heaviest film and often show finish breakdown first.',
        },
        {
          title: 'Worn edges at pulls',
          text: 'Years of hands at the same spots wear through the finish and sometimes to bare wood.',
        },
        {
          title: 'Sink-base swelling',
          text: 'Chronic dampness under the sink swells particleboard. Minor swelling can be repaired; severe damage means replacing that box.',
        },
        {
          title: 'Dated door profiles',
          text: 'Raised panels and arches from earlier decades can be kept, or doors can be swapped for flat ones while reusing the boxes.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing a Color and Sheen That Lasts in a Working Kitchen',
      paragraphs: [
        'A kitchen finish is judged by touch and wipe-down, not by the swatch. Satin and semi-gloss clean easily and resist handprints, while a matte finish shows oil. Very dark colors show dust and fingerprints, and very white finishes show every scuff, so think about who cooks and how often.',
        'Wood grain is another decision. Open-grained oak keeps its pattern through paint unless a grain filler is used, which gives a smooth modern look but adds steps. Many homeowners like the texture and leave it.',
        'Hardware is the cheapest part of the change. New pulls and hinges can alter the look as much as the color, but old holes need filling if you change the pull size.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Anyone Takes Your Cabinet Doors Off',
      items: [
        'What cleaning and degreasing is done before sanding?',
        'Which primer and finish will be used, and are they made for cabinets?',
        'Will doors be sprayed off site, or finished in place?',
        'How long until the finish is hard enough for normal use?',
        'How are labeled doors and hinges tracked so they go back correctly?',
        'What happens if a box shows water damage once cleaned?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When in the Year to Schedule Cabinet Work',
      items: [
        {
          title: 'Dry heated winter air',
          text: 'Closed windows mean heated, dry air that suits curing, though ventilation is more limited indoors.',
        },
        {
          title: 'Spring thaw humidity',
          text: 'Humidity rises with thaws. Good ventilation helps finish dry evenly.',
        },
        {
          title: 'Muggy July and August curing',
          text: 'High humidity slows hardening of some finishes. Airflow and air conditioning help.',
        },
        {
          title: 'Before a holiday',
          text: 'Allow extra cure days so the kitchen is ready for a heavy-use event rather than rushed.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can laminate or thermofoil cabinets in my Tewksbury house be refinished?',
      a: 'Often yes, with the right bonding primer, but peeling thermofoil is a problem. If the surface is lifting, it usually has to be removed or the doors replaced. An estimator should test an inconspicuous spot.',
    },
    {
      q: 'How long should I wait before loading shelves after refinishing?',
      a: 'Finish dries to the touch quickly but hardens over days or weeks. Ask for the cure guidance for the product used and go gently with heavy dishes at first.',
    },
    {
      q: 'Is refinishing cabinets cheaper than replacing them?',
      a: 'In general terms, refinishing keeps the existing boxes and avoids demolition, so it tends to cost less than a full replacement. The actual comparison depends on the size of the kitchen and the condition of the boxes.',
    },
    {
      q: 'Can I change my cabinet color completely, from dark wood to white?',
      a: 'Yes, with proper priming. Dark stained wood can bleed through white if unprimed. Expect extra coats compared to a similar-shade change.',
    },
    {
      q: 'What if my kitchen has water damage under the sink?',
      a: 'Minor swelling can be sanded and filled, but badly swollen particleboard should be replaced. Fix the leak first, then refinish, or the damage returns.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Tewksbury',
      href: '/tewksbury/interior-painting',
      note: 'Walls and trim around the kitchen benefit from the same attention.',
    },
    {
      label: 'Painting cabinets or replacing them',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'The longer comparison with costs and trade-offs in plain terms.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'See how another Massachusetts town’s housing shapes the job.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about your layout and the condition of the boxes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'tewksbury/commercial-painting',
  title: 'Commercial Painting in Tewksbury, MA for Businesses',
  description:
    'Commercial painting in Tewksbury MA: Route 38 storefronts, offices and industrial space, with scheduling around operating hours. Request a free estimate.',
  h1: 'Commercial Painting in Tewksbury, Massachusetts',
  lede:
    'Offices, storefronts, medical suites and warehouses painted around the way your business actually runs.',
  intro: [
    'Tewksbury sits about 19 miles north-northwest of Boston along Interstate 93 and Interstate 495, with Route 38 running through town. Businesses along those roads range from storefronts and professional offices to light industrial buildings, and each has a different relationship to its paint. A retail front is repainted for the customer’s first impression; a warehouse for wear and safety markings.',
    'What they share is that nobody can afford to close for a week. This page describes how commercial painting differs from residential work, how occupied-space scheduling usually works, and what to ask before agreeing to a scope. Estimates start with the form on the site.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around an Open Tewksbury Business',
      intro: 'A realistic plan treats your hours as the constraint.',
      steps: [
        {
          title: 'Walk the space at a normal busy time',
          desc: 'Seeing traffic, deliveries and customer paths shows where work can and cannot happen.',
        },
        {
          title: 'Divide into zones',
          desc: 'Break the building into areas that can close for a shift or a weekend while the rest stays open.',
        },
        {
          title: 'Choose low-odor materials where people are present',
          desc: 'Offices, clinics and food-related spaces benefit from low-odor coatings and good ventilation.',
        },
        {
          title: 'Work after hours or in phases',
          desc: 'Evenings, weekends or phased days keep the business running, with start and finish times agreed in advance.',
        },
        {
          title: 'Restore and sign off',
          desc: 'Furniture, signage and fixtures are returned and you walk the area before it reopens.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types and What Each Needs From a Coating',
      columns: ['Building type', 'Main concern', 'Typical approach'],
      rows: [
        ['Storefront or retail strip', 'Curb appeal and sign-band color', 'Wash, repair, repaint trim and doors; exterior-rated coatings'],
        ['Professional or medical office', 'Low odor and a quiet schedule', 'Phased after-hours work, scrubbable finishes'],
        ['Light industrial or warehouse', 'Durability and safety', 'Durable coatings, floor markings, prepared metal doors'],
        ['Multi-tenant property', 'Coordinating several occupants', 'Common areas first, tenant spaces by arrangement'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Commercial Paint Fails First',
      items: [
        {
          title: 'Entrances and door frames',
          text: 'Hands, carts and weather wear the finish quickest where people enter. Metal frames rust through chipped paint.',
        },
        {
          title: 'Corridor walls at cart height',
          text: 'Scuffs from carts and furniture damage standard paint. Tougher finishes or protective rails help.',
        },
        {
          title: 'Restroom and kitchenette walls',
          text: 'Moisture and cleaning chemicals break down ordinary coatings; mildew-resistant finishes last longer.',
        },
        {
          title: 'Loading and service areas',
          text: 'Impact, oil and traffic call for a more durable system and clear safety markings.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Redevelopment, Corridors and the Mix of Tewksbury Properties',
      paragraphs: [
        'Tewksbury’s commercial map is not one downtown. It stretches along corridors such as Route 38 and near the interstates, with business uses mixed among housing. The former Tew-Mac Airport site closed in 1997 and was replaced with condominiums and a country club, a reminder that property uses in town shift over time and that older buildings are often repainted when ownership or tenants change.',
        'For owners, that points to a practical approach: plan paint as part of lease turnover and property upkeep instead of waiting for visible failure. A tenant turnover is the cheapest time to paint an empty space.',
        'Property managers should also ask about common-area scheduling and notice to tenants, since coordinating several occupants is as much of the job as the paint itself.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Timing for Business Painting in the Merrimack Valley',
      items: [
        {
          title: 'Exterior work window',
          text: 'Late spring through early fall suits storefront exteriors, as paint needs dry weather and moderate temperatures.',
        },
        {
          title: 'Interior work in winter',
          text: 'Slower months for many businesses can suit interior repainting with heated, ventilated spaces.',
        },
        {
          title: 'Retail holidays',
          text: 'Avoid scheduling work immediately before peak selling periods, when disruptions cost most.',
        },
        {
          title: 'Lease turnover',
          text: 'Empty units can be painted fastest. Coordinate with move-out and move-in dates.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle in Writing Before a Commercial Job Starts',
      items: [
        'Working hours, access and which areas are off limits.',
        'Coatings by area: exterior, corridor, restroom, warehouse.',
        'Odor, ventilation and notice to tenants or staff.',
        'How furniture, stock, signage and equipment are protected.',
        'Cleanup, trash removal and final walkthrough.',
        'Who is the single point of contact on site.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Tewksbury business stay open while it is painted?',
      a: 'Often yes. Work is divided into zones and scheduled after hours or in phases. Low-odor coatings and clear access paths keep customers and staff comfortable.',
    },
    {
      q: 'What paint should a warehouse or light industrial space use?',
      a: 'Durable commercial-grade coatings suit areas with impact and traffic, and metal doors and frames need rust-aware prep. Floor markings follow separate products. The right choice depends on use.',
    },
    {
      q: 'Does a landlord or tenant normally pay for repainting at turnover?',
      a: 'That depends on the lease. Many leases address condition at move-out. Check your lease language and agree scope in writing before scheduling.',
    },
    {
      q: 'How do I plan exterior work on a storefront along a busy road?',
      a: 'Schedule for dry, moderate weather, keep entrances usable and plan around deliveries. Ask how the entrance and sidewalk are protected while work is happening.',
    },
    {
      q: 'What do I include when requesting a commercial estimate?',
      a: 'Describe the building type, the areas and rough size, your hours, and any deadline. Photos help. Use the free estimate form on the site.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Tewksbury',
      href: '/tewksbury/exterior-painting',
      note: 'Many commercial buildings also need façade work.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling advice in more depth.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'Another Massachusetts business corridor for comparison.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building, hours and timing.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const tewksburyPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const tewksburyHub: LocalPage = {
  key: 'tewksbury',
  title: 'Painters in Tewksbury, MA | Mass Painters Pro',
  description:
    'Painting in Tewksbury MA: interior, exterior, cabinet refinishing and commercial work, shaped by housing age and river-valley weather. Free estimate.',
  h1: 'Painting Services in Tewksbury, Massachusetts',
  lede:
    'A guide to painting a house or business in a Middlesex County town settled in 1637, with the Merrimack to the north and the Shawsheen to the south.',
  intro: [
    'Tewksbury is a town of about 21 square miles in Middlesex County, roughly 19 miles north-northwest of Boston, with its ZIP code 01876. It was settled in 1637 and incorporated in 1734, which makes it old, yet the town master plan counts only about 900 houses built before 1939. Most of the housing is newer, and that shapes what painting looks like here.',
    'This page is the starting point. It explains how housing age, river-valley weather and the town’s mix of homes and businesses affect each type of painting, and it points to the page for each service. Estimates are requested through the free form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services Matched to Tewksbury Properties',
      intro: 'Pick the one that matches your project and read the full page.',
      items: [
        {
          title: 'Walls, ceilings and woodwork inside',
          text: 'Drywall rooms in newer homes and plaster and trim in the older ones. See /tewksbury/interior-painting.',
        },
        {
          title: 'Siding and trim outdoors',
          text: 'Siding, trim and doors under freeze-thaw and humid summers. See /tewksbury/exterior-painting.',
        },
        {
          title: 'Kitchen cabinets renewed',
          text: 'A way to renew a kitchen without gutting it. See /tewksbury/cabinet-refinishing.',
        },
        {
          title: 'Business buildings',
          text: 'Offices, retail and industrial space along local corridors. See /tewksbury/commercial-painting.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Rivers, Corridors and the Shape of the Town',
      paragraphs: [
        'The Merrimack River forms part of Tewksbury’s northern boundary and the Shawsheen River runs through the southern end. The Shawsheen area is described as one of the oldest sections of town. Interstate 93, Interstate 495 and Route 38 tie Tewksbury to Lowell, Andover, Wilmington, Billerica and Boston.',
        'Large public land also marks the town. Tewksbury State Hospital, a state-owned facility on the National Register of Historic Places, sits on more than 900 acres of open space. For most homeowners, that open land is context, but it explains why the town’s residential areas are spread out.',
        'The climate is humid continental. Winters are cold with repeated freezing and thawing, summers are warm and humid, and that cycle is what exterior paint has to survive.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Old Center or Newer Subdivision: How Painting Differs',
      columns: ['Area', 'What you usually find', 'What the work emphasizes'],
      rows: [
        ['Town Center, Andover Street, Shawsheen Street', 'Clusters of historic buildings, wood siding, older trim', 'Careful prep, repair of soft wood, lead-safe practice'],
        ['Lee Street area', 'Surveyed in 2021 and found eligible for the National Register locally', 'Respect for original details; confirm any restrictions'],
        ['Newer neighborhoods', 'Most of the housing stock, drywall and builder-grade finishes', 'Caulk, priming and moisture management'],
        ['Business corridors', 'Storefronts, offices and industrial space', 'Phased scheduling and durable coatings'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules Behind Every Pre-1978 Painting Job',
      intro: 'Whichever service you choose, house age sets this rule. The EPA page below is the source.',
      permit: HUB_LEAD,
    },
    {
      kind: 'steps',
      heading: 'Getting From Question to Estimate in Tewksbury',
      steps: [
        {
          title: 'Note your house age and siding',
          desc: 'Age decides lead-safe handling, and siding decides exterior prep.',
        },
        {
          title: 'List the rooms or walls',
          desc: 'Name the areas, the problems and any deadline.',
        },
        {
          title: 'Submit the form',
          desc: 'The free estimate form on the site collects the details in one place.',
        },
        {
          title: 'Compare written scopes',
          desc: 'Look at prep, primer, coats and exclusions rather than one number.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Painter Working in Tewksbury',
      items: [
        'Was the house built before 1978, and how is lead-safe work handled?',
        'What will be repaired before painting, and how?',
        'Which primer and how many coats are planned for each surface?',
        'How is weather or occupancy handled in the schedule?',
        'What is included and excluded in the written estimate?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What ZIP code covers painting jobs in Tewksbury, MA?',
      a: 'Tewksbury uses ZIP code 01876. Include the street and house age when you request an estimate so the visit is planned properly.',
    },
    {
      q: 'Which painting service should I start with in an older Tewksbury house?',
      a: 'Start with whichever problem is causing damage, usually exterior moisture failures. Interior work is typically scheduled around it, and cabinets can follow.',
    },
    {
      q: 'Does Tewksbury have a local historic district that limits paint colors?',
      a: 'The town master plan states Tewksbury has not adopted local historic districts. Condo associations and listed properties can have their own rules, so check before choosing colors.',
    },
    {
      q: 'Is a pre-1939 Tewksbury home the only kind that might have lead paint?',
      a: 'No. The federal ban took effect in 1978, so any home built before then can contain it, which includes many homes beyond the roughly 900 older ones.',
    },
    {
      q: 'Do you handle both homes and businesses in Tewksbury?',
      a: 'Yes. The site covers interior, exterior, cabinet refinishing and commercial painting across Massachusetts, and each service has its own Tewksbury page.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Tewksbury',
      href: '/tewksbury/interior-painting',
      note: 'Rooms, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Tewksbury',
      href: '/tewksbury/exterior-painting',
      note: 'Siding, trim and weather.',
    },
    {
      label: 'Cabinet refinishing in Tewksbury',
      href: '/tewksbury/cabinet-refinishing',
      note: 'Kitchen renewal without a remodel.',
    },
    {
      label: 'Commercial painting in Tewksbury',
      href: '/tewksbury/commercial-painting',
      note: 'Phased work for businesses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The form is the way to start.',
    },
  ],
};
