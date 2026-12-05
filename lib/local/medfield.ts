import type { CityProfile, LocalPage } from './types';

/*
 * MEDFIELD, MA — local content.
 *
 * Sources actually read (search results) for this file:
 *  - Wikipedia / Medfield Historical Society: settled 1649, incorporated 1651
 *  - Town of Medfield master plan housing summary: housing stock is mostly
 *    detached single-family homes, about 60% with 4+ bedrooms
 *  - NeighborhoodScout (approximate age bands): about 12.7% of homes built
 *    before 1940, about 37% from 1940-1969, about 37% from 1970-1999, about 16%
 *    since 2000
 *  - Town Code Chapter 150 "Historic Preservation" exists on ecode360 and
 *    requires a certificate before exterior architectural changes in the
 *    historic districts. The page itself returned 403 when opened, so no
 *    PermitFact is recorded and the prose only tells owners to ask the town.
 *  - Peak House proposed historic district (Medfield Historic District
 *    Commission study report title); Medfield Town Center Historic District
 *    (named neighborhood on Redfin); ZIP 02052 (town letterhead)
 */

export const medfieldProfile: CityProfile = {
  slug: 'medfield',
  county: 'Norfolk County',
  zips: ['02052'],
  areas: ['Medfield Town Center', 'Peak House area', 'Medfield State Hospital campus', 'West Street corridor'],
  housing:
    'Medfield was settled in 1649 and incorporated in 1651. The housing stock is mostly detached single-family homes, about 60% of them with four or more bedrooms. By approximate age bands, roughly 13% of homes predate 1940, about 37% went up between 1940 and 1969, about 37% between 1970 and 1999, and about 16% since 2000. That makes for antique farmhouses and capes near the center, a large mid-century layer, and many 1970s to 1990s colonials.',
  ground:
    'The town lies in Norfolk County on the Charles River watershed, so many lots sit near river meadows, brooks and wet ground. Shade from mature trees plus damp low ground feeds mildew on north-facing siding, and New England freeze-thaw cycles work on every exposed wood joint.',
  landmarks: [
    'Medfield Town Center Historic District',
    'Peak House area (proposed historic district)',
    'Medfield State Hospital campus (redevelopment site)',
    'Charles River',
  ],
  roads: ['Main Street', 'West Street', 'North Street', 'South Street'],
  permits: [],
};


/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'medfield/interior-painting',
  title: 'Interior Painting in Medfield, MA: Big Homes, Old Trim',
  description:
    'Interior painting for Medfield MA homes: four-bedroom colonials, antique farmhouse trim, lead-safe prep in pre-1978 houses. Free online estimate.',
  h1: 'Interior Painting for Medfield Homes, From Antique Capes to New Colonials',
  lede:
    'Medfield houses run large and run old. Interior work here means long stairwells, many rooms, and trim that may carry decades of paint.',
  intro: [
    'Look at what Medfield is made of and the scope of an interior job becomes clear. The town master plan describes a housing stock that is mostly detached single-family homes, with roughly 60 percent having four or more bedrooms. A four-bedroom colonial is not one paint job. It is a foyer, a stair hall, a family room, a kitchen, a primary suite, three more bedrooms and the trim that ties them together.',
    'The town was settled in 1649, so the range of ages is wide. Roughly one home in eight predates 1940, about a third went up between 1940 and 1969, and another third between 1970 and 1999. Each era asks for different prep: plaster and lead history in the oldest, thin drywall seams in the mid-century ranches, and builder-grade flat paint in the 1980s and 1990s houses that now want a refresh.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Large Floor Plans Change How an Interior Job Is Planned',
      paragraphs: [
        'On a house with eight or more rooms, the order of work matters more than the color. Ceilings go first, then walls, then trim and doors, so drips never land on finished surfaces. A tall center-hall colonial adds a stairwell that needs scaffolding or tall ladders, and that setup is worth sharing across the whole project instead of being rebuilt for every room.',
        'It also pays to divide a big house into zones. Many families stay in the house during the work, so finishing the bedroom wing first, then the public rooms, keeps a usable floor at every stage. Ask any painter how they would sequence your floor plan before you ask about color.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Each Medfield Build Era Hides Behind the Paint',
      intro: 'Surface condition follows the date on the deed. These are the patterns to expect.',
      items: [
        {
          title: 'Antique farmhouses and capes near the center',
          text: 'Plaster over lath, wide floorboards with gaps, doors planed to fit crooked frames. Hairline cracks are normal and need flexible patching, not stiff filler that cracks again by spring.',
        },
        {
          title: 'Capes and ranches from 1940 to 1969',
          text: 'Small rooms, many coats of oil-based trim paint, and plaster or early drywall. Heavy trim buildup often has to be scraped back before a new coat can sit flat.',
        },
        {
          title: '1970s to 1990s colonials',
          text: 'Drywall with visible seams, builder-white ceilings, and oak or pine trim stained long ago. Nail pops and tape edges show up under new satin or eggshell.',
        },
        {
          title: 'Houses built since 2000',
          text: 'Open plans with tall walls and big windows. Raking light shows every roller mark, so sheen choice and application technique matter more than heavy prep.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Pre-1978 Rooms: Lead-Safe Questions to Put in Writing',
      intro:
        'Paint made before 1978 may contain lead. Sanding and scraping are what release it, so ask these before the first scraper comes out.',
      items: [
        'Was the house built before 1978, and has the paint on the trim, doors and windows ever been tested?',
        'Will the painter contain dust with plastic sheeting and a HEPA vacuum rather than sweeping?',
        'Are young children, pregnant family members or pets in the rooms being worked on, and can they stay elsewhere?',
        'Will window sashes and door edges that rub be wet-scraped instead of dry-sanded?',
        'How will the painter handle disposal of scraped paint and used protective sheeting?',
        'What does the painter know about the state and federal lead-safe work rules for older homes? Our guide on lead paint in older Massachusetts homes explains the basics.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Prep Before Any Color Goes On',
      intro: 'The sequence that works for larger homes with many surfaces.',
      steps: [
        {
          title: 'Walk the house with a pencil',
          desc: 'Every nail pop, crack, stain and dented corner gets marked so nothing is missed once furniture is covered.',
        },
        {
          title: 'Move, cover, protect floors',
          desc: 'Heavy pieces go to the room center and are wrapped. Hardwood floors get rosin paper rather than thin plastic that slips.',
        },
        {
          title: 'Patch and sand with dust control',
          desc: 'Compound is feathered flat, then sanded with vacuum attachments so fine dust stays out of the heating ducts.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Patches, stains and bare wood get primer. A water stain under an upstairs bathroom needs a stain-blocking coat or it ghosts back through.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Top-down order, with trim last so edges stay crisp and cut-in lines can be cleaned up.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen Room by Room in a Medfield House',
      intro: 'Sheen decides how a room looks in daylight and how it wipes clean. The usual pairings:',
      columns: ['Room', 'Typical sheen', 'Reason'],
      rows: [
        ['Stair hall and foyer', 'Eggshell or satin', 'Scuffs from bags, hands and shoes need wiping, and a soft sheen hides wall waves.'],
        ['Family room and living room', 'Flat or matte on walls', 'Hides drywall seams and plaster waves, especially under raking window light.'],
        ['Kitchen and baths', 'Satin or semi-gloss', 'Steam and splatter call for a surface that scrubs without burnishing.'],
        ['Trim, doors and casings', 'Semi-gloss or satin', 'Hard-wearing edges that clean easily and give the crisp line against the wall.'],
        ['Ceilings', 'Flat', 'Hides roller marks and imperfections overhead.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Color Decisions in a Town of Many Windows',
      paragraphs: [
        'Medfield lots are often wooded, so rooms may get filtered light that shifts through the day. A gray that reads crisp at noon can turn muddy at four. Test two or three samples on each wall of the room, and look at them morning, afternoon and under lamps before committing.',
        'The same applies to white trim. Older farmhouse woodwork was often painted warm cream, while 1990s trim tends to be stark white. Putting a bright new white against warm old plaster can look cold, so bring the trim and wall tones into the same family.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do you paint a Medfield colonial with a two-story foyer?',
      a: 'It starts with access. A tall foyer needs scaffolding or an extension ladder platform set safely over stairs, and that setup is usually the biggest single logistics item. Once it is in place, the ceiling, walls and any open railing are done in one visit so the staging is built only once.',
    },
    {
      q: 'Is it safe to paint over old oil-based trim in an antique Medfield house?',
      a: 'Usually, after proper prep. Glossy oil trim needs to be cleaned, scuff-sanded and primed with a bonding primer before latex goes on. If the house predates 1978, treat the existing coats as possibly containing lead and ask the painter how they will contain dust.',
    },
    {
      q: 'Can I stay in my house while the interior is painted?',
      a: 'In most cases, yes. Splitting the job into zones lets you keep a bedroom wing or main floor in use. Ventilation matters, so ask what coatings are planned and whether low-odor options suit your rooms.',
    },
    {
      q: 'Why do my 1980s walls show seams after repainting?',
      a: 'Flat builder paint hides tape joints until new paint with a different sheen lights them up. A skim coat or an extra pass of compound on the seams before painting fixes the visible lines, and a flatter finish helps them disappear.',
    },
    {
      q: 'What is the best time of year for interior painting in Medfield?',
      a: 'Any season works indoors, but spring and fall let you open windows to help paint dry. Winter jobs need the heat on and steady so coatings cure properly, and humid summer weeks slow drying.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Medfield',
      href: '/medfield/cabinet-refinishing',
      note: 'The kitchen is often the room that decides the rest of the palette.',
    },
    {
      label: 'Exterior painting in Medfield',
      href: '/medfield/exterior-painting',
      note: 'Coordinate inside and outside colors if both are on your list.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What owners of pre-1978 houses should know before prep starts.',
    },
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'The nearby town with a comparable mix of older and newer homes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'medfield/exterior-painting',
  title: 'Exterior House Painting in Medfield, MA: Shade & Siding',
  description:
    'Exterior painting in Medfield MA: wooded-lot mildew, clapboard and shingle prep, season windows and what to ask first. Request a free online estimate.',
  h1: 'Exterior Painting in Medfield, MA: Wooded Lots, Wet Ground, New England Winters',
  lede:
    'Siding here fights shade, river-valley dampness and freeze-thaw. A paint job that lasts starts with what the house actually sits next to.',
  intro: [
    'Medfield sits in Norfolk County on the Charles River watershed, with brooks, wet meadows and tree cover across much of town. Those conditions decide how a painted exterior ages. A south-facing wall in open sun cooks the paint and fades the color. A north wall under maples never dries out after rain and grows mildew. Same house, same paint, two very different failure modes.',
    'The housing stock adds its own variety. Medfield was settled in 1649, and about one home in eight predates 1940, so there are real antique clapboard houses next to a large mid-century layer and plenty of 1970s to 1990s colonials. Before choosing a color, it is worth knowing which siding you have, what it is made of and how much of its old paint is still holding.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Ways Paint Fails on Medfield Houses',
      intro: 'These show up on walks around town, and each has a different fix.',
      items: [
        {
          title: 'Green film on the shaded side',
          text: 'Mildew and algae feed on moisture that does not dry. They are surface growth, so washing and a mildew-resistant coating address it, but pruning back branches is what keeps it from returning.',
        },
        {
          title: 'Peeling at butt joints and window sills',
          text: 'Water gets behind the paint at horizontal joints and sills, lifts it in sheets, and rots the wood below. Failed caulk and open end grain are the usual culprits.',
        },
        {
          title: 'Alligator cracking on old oil paint',
          text: 'Decades of layered coats shrink and crack into a scale pattern. This is common on antique clapboards and means the old coats must be removed or deeply sanded before new paint will hold.',
        },
        {
          title: 'Chalking and fade on the sunny side',
          text: 'Powdery residue on the south and west walls is binder breaking down. A good wash and a quality exterior coat restore it if the film below is sound.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How Charles River Watershed Dampness Reaches Your Siding',
      paragraphs: [
        'Low, wet ground raises humidity around a house, especially in spring and fall. Siding close to the soil stays damp longer, so the bottom courses of clapboard, trim boards at grade and porch skirting are the first areas to fail. Keep mulch, plantings and soil from touching the wood, and check that gutters are not spilling down the wall.',
        'Mature trees add shade, but they also add leaf litter on roofs and in gutters. Clogged gutters send water over the edge and down the siding, which wets the same stripe of paint every storm. A painter can note these patterns during an estimate, and fixing them before painting protects the new finish.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Medfield and How Each Is Painted',
      intro: 'Prep and coating choice depend on the material.',
      columns: ['Siding', 'Where you see it', 'Prep that matters', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Antique and cape houses near the center', 'Scrape loose paint, spot-prime bare wood, replace rot, caulk joints', 'Layered old oil paint and lead history in pre-1978 houses'],
        ['Cedar shingles', 'Capes, cottages and some newer designs', 'Wash, let dry fully, prime bare areas, brush or spray into the grooves', 'Moisture trapped behind coatings on untreated shingles'],
        ['Vinyl', 'Many mid-century and later homes', 'Usually not painted; wash. Color change needs a vinyl-safe coating', 'Dark colors can warp vinyl with heat'],
        ['Fiber cement', 'Newer construction and replacements', 'Wash, prime cut edges, use 100% acrylic', 'Unsealed cut ends absorbing moisture'],
        ['Aluminum', 'Some 1960s and 1970s homes', 'Remove chalk, prime bare metal, use a bonding primer', 'Poor adhesion if chalk is left in place'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing Your Painting Window in Medfield',
      intro: 'Exterior coatings need dry surfaces and moderate temperatures.',
      items: [
        {
          title: 'May and early June, once siding dries',
          text: 'Once nights stay above roughly 50 degrees and the siding has dried from spring rain, work can begin. It is a busy period, so estimates early in the season help.',
        },
        {
          title: 'July and August heat on sunny walls',
          text: 'Reliable weather, but surfaces in direct sun can get hot enough to dry paint too fast. Painters follow the shade around the house through the day.',
        },
        {
          title: 'September, the favored exterior month',
          text: 'Cooler, drier air and lower humidity make this a favored window. Finish before leaf fall and before overnight lows drop under the paint maker’s minimum.',
        },
        {
          title: 'December through March on the exterior',
          text: 'Exterior painting is generally not possible in freezing weather. Use these months for estimates, color choices and scheduling.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Walk-Around to Final Touch-Up',
      steps: [
        {
          title: 'Read the house from the lawn',
          desc: 'Walk the perimeter and note shade, drip lines, rot, caulk failures and what the siding is made of.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Low-pressure washing removes mildew, chalk and grime. Wood needs time to dry before primer.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off, rot is cut out, and nails are set. Pre-1978 houses need lead-safe containment during this step.',
        },
        {
          title: 'Prime, caulk, then coat',
          desc: 'Bare wood and repairs get primer, joints get flexible caulk, and two finish coats go on according to the coating maker’s directions.',
        },
        {
          title: 'Walk the finished house',
          desc: 'Check trim edges, window sills, shutters and doors in daylight, and touch up before the equipment leaves.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before You Sign an Exterior Quote',
      items: [
        'Does the quote say how much of the siding will be scraped, sanded or primed, and where?',
        'Is rotted wood repaired before painting, and how are those repairs priced?',
        'If the house predates 1978, how will lead-safe practices be followed?',
        'How many coats are included on siding and on trim?',
        'If the house is near the town center or the proposed Peak House district, has the town been asked whether any review applies? Medfield has a Historic Preservation chapter in its town code, so ask before changing exterior features.',
        'What weather will pause the work, and how is rescheduling handled?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the north side of my Medfield house keep turning green?',
      a: 'North walls and areas under trees get less sun, so rain and morning dew stay on the siding. Mildew and algae thrive in that. Washing, a mildew-resistant coating and trimming back branches or plantings together give the best result.',
    },
    {
      q: 'Do I need approval to repaint a house in the town center?',
      a: 'Medfield’s town code has a Historic Preservation chapter that covers exterior changes in its historic districts. Whether a plain repaint in the same color needs anything depends on the current wording, so contact the town before you start if your home is in or near a district.',
    },
    {
      q: 'Is it okay to repaint the vinyl siding on my Medfield house?',
      a: 'It can, but only with coatings made for vinyl, and usually in a color of similar or lighter tone. Dark colors absorb heat and can warp panels. Often washing is all the siding needs.',
    },
    {
      q: 'How long should exterior paint last on a New England house?',
      a: 'It varies with exposure, prep quality and the siding. Sunny walls fade first, and shaded walls trap moisture. Annual inspections of caulk and sills extend the life of any paint job.',
    },
    {
      q: 'Should I replace rotted trim before or after painting?',
      a: 'Before. Painting over soft wood only hides it for a short time. Rot is cut out, patched or replaced, primed, and then painted along with the rest.',
    },
  ],
  links: [
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How to pick coatings that handle freeze-thaw and damp.',
    },
    {
      label: 'Interior painting in Medfield',
      href: '/medfield/interior-painting',
      note: 'Plan inside rooms around the same color story.',
    },
    {
      label: 'Medfield painting overview',
      href: '/medfield',
      note: 'All four painting services for the town in one place.',
    },
    {
      label: 'Exterior painting in Wellesley',
      href: '/wellesley/exterior-painting',
      note: 'A nearby town with a similar mix of older homes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'medfield/cabinet-refinishing',
  title: 'Cabinet Refinishing in Medfield, MA: Kitchens That Fit',
  description:
    'Kitchen cabinet refinishing for Medfield MA homes: oak boxes from the 1980s, custom built-ins, refinish versus replace and how the process works.',
  h1: 'Kitchen Cabinet Refinishing for Medfield Homes',
  lede:
    'Large kitchens, solid boxes and tired finishes. For many Medfield houses, refinishing is the middle path between a repaint and a full remodel.',
  intro: [
    'Medfield kitchens tend to be generous. With about 60 percent of the town’s homes having four or more bedrooms, many kitchens carry long runs of cabinets, a pantry wall and an island that was added in some past renovation. When the layout still works but the doors have yellowed, chipped or gone out of style, replacing everything is a big step.',
    'Roughly a third of Medfield homes date from 1970 to 1999, and another third from 1940 to 1969. Those years produced solid wood and plywood cabinet boxes that are often in better shape than the finish on them. That is the case for refinishing: keep what is sound, change what you see.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Choosing for a Medfield Kitchen',
      intro: 'The right answer depends on the condition of the boxes, not the look of the doors.',
      columns: ['Option', 'Best when', 'What changes', 'Trade-off'],
      rows: [
        ['Refinish (clean, prep, prime, coat)', 'Boxes are solid and the layout works', 'Color and finish on doors, drawer fronts and frames', 'Hardware and door style stay the same unless swapped'],
        ['Refinish plus new doors', 'Doors are warped or the profile is dated', 'Door style and color', 'Needs accurate measuring and a longer lead time'],
        ['Replace', 'Layout is wrong or boxes are failing', 'Everything, including footprint', 'Highest cost and longest disruption'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What We Find in Medfield Kitchens by Decade',
      items: [
        {
          title: '1950s and 1960s metal-trim and early wood cabinets',
          text: 'Small boxes with many coats of enamel. Heavy buildup around hinges and edges is usual, and doors often need extra stripping so they close without sticking.',
        },
        {
          title: '1970s and 1980s oak with visible grain',
          text: 'Open grain telegraphs through paint unless it is filled. The choice between a filled, smooth painted look and one that keeps grain is made at the start.',
        },
        {
          title: '1990s raised-panel maple and cherry-stain doors',
          text: 'Sound and well built. Worn clear coat near the sink and stove is the main issue and usually can be refreshed without full stripping.',
        },
        {
          title: 'Custom built-ins and butler pantries',
          text: 'In larger Medfield houses, the cabinets may include glass-front uppers, wall ovens and desk nooks. They can be refinished in place if masking is planned around the glass and hardware.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinishing Project Unfolds, Day to Day',
      intro: 'A typical sequence, though specifics change with the kitchen.',
      steps: [
        {
          title: 'Number, remove and label',
          desc: 'Doors and drawer fronts are numbered to match their openings, hinges are bagged, and hardware is set aside.',
        },
        {
          title: 'Degrease and deep-clean',
          desc: 'Years of cooking oil build up around the stove and handles. Paint will not bond to grease, so cleaning is not skippable.',
        },
        {
          title: 'Sand, fill and prime',
          desc: 'Surfaces are scuffed, dents and open grain are filled where a smooth look is wanted, and a bonding primer goes on.',
        },
        {
          title: 'Spray or brush finish coats',
          desc: 'Cabinet-grade enamel is applied in thin coats with drying time between them, which gives the hardest finish.',
        },
        {
          title: 'Rehang, adjust and test',
          desc: 'Doors are rehung, hinges tuned so gaps are even, and soft-close or new pulls can be added.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Through the Work in a House That Gets Used Hard',
      paragraphs: [
        'A family kitchen in a large house rarely stops. Plan a temporary setup in another room with a kettle, microwave and cooler, and expect doors to be off for several days while coatings cure. Finishes harden over days, not hours, so gentle use is advisable at first.',
        'Because many Medfield kitchens open to a family room or dining room, ask about dust and fumes control. Plastic barriers and a window fan make a big difference, and you may want to ventilate the rest of the house during spray days.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Decide on Refinishing, Check These',
      items: [
        'Are the cabinet boxes solid, level and free of water damage under the sink?',
        'Do the drawers slide fully, and are they worth keeping?',
        'Is the kitchen layout working, or are you planning to move appliances?',
        'Is the finish cracked from heat near the range, and was it ever oil-based?',
        'Do you want painted cabinets or a stained look, and does the wood species allow it?',
        'Which hardware will be reused, and which will be replaced?',
        'For a house built before 1978, how will lead-safe handling be applied during sanding?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Cabinet Work Around a Medfield Year',
      items: [
        {
          title: 'September to early November starts',
          text: 'Many families want kitchens ready by Thanksgiving. Starting in early fall leaves room for curing time and for the unexpected.',
        },
        {
          title: 'Cold months with windows shut',
          text: 'You cannot open windows for ventilation, so spray work requires careful planning. Heat steady, avoid cold garages for curing doors.',
        },
        {
          title: 'April and May with windows cracked',
          text: 'Mild weather helps ventilation and doors can be sprayed and dried in a controlled space.',
        },
        {
          title: 'Dehumidifier weeks before the leaves turn',
          text: 'High humidity slows drying, so schedule around dry spells and use dehumidifiers where available.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1980s oak cabinets in a Medfield colonial be painted white?',
      a: 'Yes. The oak grain will show through unless it is filled, so decide whether you want a smooth look or a visible grain. Filling and priming add steps but give the smooth look many owners want.',
    },
    {
      q: 'How long are kitchen doors off the cabinets during refinishing?',
      a: 'Often several days to a couple of weeks, depending on the finish and the drying conditions. Ask for a timeline and for how the kitchen will function in the meantime.',
    },
    {
      q: 'Does refinishing hold up with a busy family?',
      a: 'A properly prepped and cured cabinet finish is durable, but it needs careful use for the first weeks. Heat, steam and grease are what wear it fastest.',
    },
    {
      q: 'Will refinishing cost less than a new Medfield kitchen?',
      a: 'In general, refinishing costs a fraction of replacement because boxes, layout and plumbing stay in place. Ask for itemized estimates for both options.',
    },
    {
      q: 'Can glass-front and built-in cabinets be refinished in place?',
      a: 'Often yes. Glass and hardware are masked or removed, and fixed built-ins are sprayed or brushed in place with careful protection of countertops and floors.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at when each route makes sense.',
    },
    {
      label: 'Interior painting in Medfield',
      href: '/medfield/interior-painting',
      note: 'Walls and trim in the rooms around the kitchen.',
    },
    {
      label: 'Cabinet refinishing in Needham',
      href: '/needham/cabinet-refinishing',
      note: 'Nearby town with a similar mix of housing eras.',
    },
    {
      label: 'Free estimate request',
      href: '/contact',
      note: 'Use the online form to describe your kitchen.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'medfield/commercial-painting',
  title: 'Commercial Painting in Medfield, MA: Town Center & More',
  description:
    'Commercial painting in Medfield MA: Main Street storefronts, offices, medical suites and redevelopment buildings. Occupied-space scheduling explained.',
  h1: 'Commercial Painting for Medfield Businesses and Properties',
  lede:
    'Storefronts, offices and larger redevelopment properties each need different scheduling. Here is how painting work fits around a working business.',
  intro: [
    'Medfield’s commercial life centers on its town center, a compact stretch of storefronts, offices and service businesses on older buildings. The area is a named historic district, so many of the buildings are decades or centuries old with wood facades, divided windows and layered paint.',
    'Elsewhere in town, the former Medfield State Hospital campus is a redevelopment site, and the town has also been working through housing plans such as the West Street poor farm property. Commercial and multi-unit work in Medfield therefore ranges from a single shop front to larger buildings with common corridors, stairwells and shared entrances.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting Around Open Doors: A Business-Hours Plan',
      intro: 'An occupied space needs sequencing that protects customers and staff.',
      steps: [
        {
          title: 'Survey the hours and traffic',
          desc: 'Learn peak times, deliveries and quiet windows. A salon, an office and a restaurant each have very different slow periods.',
        },
        {
          title: 'Zone the space',
          desc: 'Divide the premises so one area is closed at a time, with barriers and signs, while the rest keeps working.',
        },
        {
          title: 'Choose low-odor coatings',
          desc: 'Low-VOC products and ventilation reduce smell for people nearby, especially in medical or food settings.',
        },
        {
          title: 'Work after hours where needed',
          desc: 'Evenings and weekends handle the loud, messy steps such as sanding, priming and ceiling work.',
        },
        {
          title: 'Reopen on schedule',
          desc: 'Cure times are built in so the room is usable when the doors open again.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Medfield',
      items: [
        {
          title: 'Wood-front shops in the town center',
          text: 'Wood facades with multiple paint layers, awnings and trim details. Prep decides how long the new finish lasts, and color changes near a historic district deserve a quick check with the town.',
        },
        {
          title: 'Former homes now serving as offices',
          text: 'Converted houses and low-rise offices where walls, trim and ceilings need a quick, clean turnaround between tenants.',
        },
        {
          title: 'Exam rooms and treatment suites',
          text: 'Scrubbable finishes and low-odor products matter. Work is usually scheduled around patient hours.',
        },
        {
          title: 'Multi-unit and redevelopment buildings',
          text: 'Corridors, stairwells and unit turns on a repeatable schedule, with a single point of contact for the property manager.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes by Commercial Use',
      columns: ['Space', 'Suggested finish', 'Reason'],
      rows: [
        ['Retail floor', 'Eggshell or satin walls, semi-gloss trim', 'Handles customer contact and shows crisp color'],
        ['Restaurant or café', 'Scrubbable satin, moisture-resistant in kitchens', 'Grease and steam need frequent cleaning'],
        ['Office', 'Matte or eggshell walls', 'Low glare under lighting and easy touch-ups'],
        ['Corridors and stairwells', 'Washable satin or semi-gloss', 'Constant scuffs from carts, bags and hands'],
        ['Exterior storefront', 'Exterior acrylic with primer on bare wood', 'Weather and sun hit the facade all year'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Working in and Near a Historic Town Center',
      paragraphs: [
        'Medfield’s town code includes a Historic Preservation chapter that requires a certificate for exterior alterations in its historic districts. Whether a repaint in the same color counts is something to confirm with the town, not assume. If your storefront is in or beside the town center, ask early so signs, awnings or color changes do not stall.',
        'Property owners should also think about sequence with tenants. Exterior work on a shared building affects everyone, so notice, parking and entrance planning are part of the job, not an afterthought.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Redevelopment and Multi-Unit Buildings: Painting on a Schedule',
      paragraphs: [
        'Larger properties are painted in phases. A corridor or stairwell is a shared space, so signs, wet-paint barriers and clear start and finish dates keep tenants informed. Unit turns follow the same sequence each time, which makes costs predictable for the owner.',
        'On bigger buildings, color standards matter. A single approved palette across corridors, doors and trim keeps the property consistent from one phase to the next, and a labeled record of colors and sheens makes future touch-ups simple.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Information a Medfield Property Manager Should Gather First',
      items: [
        'The scope of walls, ceilings, trim, doors and exterior surfaces.',
        'Hours when areas can be closed and when noise is acceptable.',
        'Access details for loading, parking and stairs.',
        'Color specifications and any brand standards from a tenant or franchise.',
        'Sensitive areas, such as exam rooms, food prep or server closets.',
        'Required insurance paperwork from contractors, to be requested directly from them.',
        'Contact for approvals on both sides.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Projects Through the Year',
      items: [
        {
          title: 'February and March interior refreshes',
          text: 'Interior refreshes before the spring season, when many retail and professional spaces are quieter.',
        },
        {
          title: 'Warm-weather storefront work',
          text: 'Exterior storefront and common-area work, with weather windows.',
        },
        {
          title: 'Fall wrap-up for exteriors',
          text: 'Finish exterior jobs before cold nights and holiday traffic.',
        },
        {
          title: 'Retail rush in December',
          text: 'Retail stays busy, so heavy work goes after hours or waits until January.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Main Street shop stay open while it is painted?',
      a: 'Often yes, with zoning, low-odor coatings and after-hours steps. Ask the painter how customer access and entrances will be handled.',
    },
    {
      q: 'Does repainting a downtown Medfield storefront need town review?',
      a: 'Medfield has a Historic Preservation chapter in its town code for exterior changes in historic districts. Whether a same-color repaint is covered depends on the current text, so check with the town before starting.',
    },
    {
      q: 'How do you handle painting in a medical or dental office?',
      a: 'Scheduling around patient hours, low-odor and scrubbable finishes, and clear communication with the staff are the main points.',
    },
    {
      q: 'What is involved in painting apartment turns or common corridors?',
      a: 'A repeatable process: patch, prime, paint walls and trim, and clean up on a schedule that matches move-outs and move-ins.',
    },
    {
      q: 'Who decides on painting the exterior of a multi-tenant building in town?',
      a: 'Start with the property owner or manager, then coordinate with tenants about access, parking and timing. The online estimate form is the way to start a conversation with us.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and finishes in more detail.',
    },
    {
      label: 'Exterior painting in Medfield',
      href: '/medfield/exterior-painting',
      note: 'Siding, trim and weather for older buildings.',
    },
    {
      label: 'Commercial painting in Needham',
      href: '/needham/commercial-painting',
      note: 'A nearby commercial center with its own business district.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe the space.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'medfield',
  title: 'Painting Contractor in Medfield, MA: All Services',
  description:
    'Painters for Medfield MA: interior, exterior, cabinet refinishing and commercial painting, with notes on local housing, climate and next steps.',
  h1: 'Painting in Medfield, Massachusetts',
  lede:
    'A town founded in 1649 with homes from every era since. This page explains what painting means here and where to go next.',
  intro: [
    'Medfield was settled in 1649 and incorporated in 1651, and its houses show it. Roughly one in eight homes predates 1940, about a third were built from 1940 to 1969, about a third from 1970 to 1999, and the rest since 2000. Most are detached single-family houses, and many have four or more bedrooms.',
    'Mass Painters Pro serves Massachusetts with interior painting, exterior painting, cabinet refinishing and commercial painting. This page ties those together for Medfield and points to the one that fits your project. Requests for a free estimate go through the online form.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Medfield Angles',
      intro: 'Each service has its own Medfield page with the detail behind these summaries.',
      items: [
        {
          title: 'Rooms, stairs and trim',
          text: 'Big floor plans, stairwells and trim in houses from antique to modern. See the interior page for prep by era.',
        },
        {
          title: 'Siding and the damp lot',
          text: 'Siding, shade and river-valley dampness. See the exterior page for failure patterns and timing.',
        },
        {
          title: 'Large kitchens, solid boxes',
          text: 'Solid boxes in large kitchens, refinished instead of replaced when the layout works.',
        },
        {
          title: 'Main Street shops to State Hospital campus buildings',
          text: 'Town center storefronts, offices and redevelopment buildings, scheduled around occupants.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Medfield by Its Neighborhoods and Landmarks',
      paragraphs: [
        'The Medfield Town Center Historic District anchors the older part of town, and the Peak House area has been studied by the town as a proposed historic district. The former Medfield State Hospital campus is a redevelopment site, and the West Street corridor includes the former poor farm property under housing review.',
        'The Charles River watershed shapes the land with brooks and wet ground. That matters for painters because dampness and shade stress exterior finishes, while large interior floor plans shape interior schedules.',
      ],
    },
    {
      kind: 'prose',
      heading: 'What Medfield’s Mix of House Ages Means for a Painting Budget',
      paragraphs: [
        'A town where the stock splits almost evenly between mid-century and late-century houses, with a smaller group of antiques and a growing group of new builds, does not have a single painting problem. A 1950s cape may need plaster repair and careful trim scraping. A 1980s colonial may need seam work and a better sheen. A recent build may need nothing but a color change, and a good eye for raking light.',
        'Size matters just as much. With roughly 60 percent of homes having four or more bedrooms, a job that sounds like one room can quickly turn into a floor of the house. Ask any painter to break an estimate down by room or by wall, so you can see where the money goes and choose what to do first.',
        'Finally, look at the outside as a system. Shade, nearby brooks and the Charles River watershed keep many lots damp, and damp lots are hard on siding and trim. Fixing gutters, trimming branches and sealing joints often has more effect on how long a paint job lasts than the choice of paint.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Medfield Painting Project Started',
      steps: [
        {
          title: 'Decide what is in scope',
          desc: 'List rooms, exterior sides or commercial areas, and note any problems you have seen.',
        },
        {
          title: 'Request an estimate online',
          desc: 'Use the form on the contact page to describe the job and your preferred timing.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check prep, coats, repairs and cleanup so quotes can be compared fairly.',
        },
        {
          title: 'Plan around the house',
          desc: 'Pick a season, a sequence and a color story that fits your home.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Medfield Homeowner Pre-Project Checklist',
      items: [
        'Build year of the house, and whether it was built before 1978.',
        'Which exterior walls stay wet or shaded?',
        'Is the property near the town center or another historic area?',
        'Which rooms or cabinets are in the plan?',
        'Do you have a target month for the work?',
        'Photos of problem areas to share with the estimate request.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Medfield',
      items: [
        { title: 'April to May: estimates and winter repairs', text: 'Exterior estimates, repairs after winter and the start of the outdoor season.' },
        { title: 'June to August: dry-spell exteriors', text: 'Prime exterior time with dry spells, while interiors proceed anytime.' },
        { title: 'September to October: before frost', text: 'A strong exterior window before frost, and a good time for kitchens before the holidays.' },
        { title: 'November to March: indoors and planning', text: 'Interior work, color planning and booking next season.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Medfield Service Fits Which Problem',
      columns: ['Problem', 'Likely service', 'Where to read'],
      rows: [
        ['Dull walls, scuffed trim', 'Interior painting', 'Interior page'],
        ['Peeling siding, mildew', 'Exterior painting', 'Exterior page'],
        ['Dated but solid cabinets', 'Cabinet refinishing', 'Cabinet page'],
        ['Shop or office refresh', 'Commercial painting', 'Commercial page'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Medfield?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for the town with details on what to expect.',
    },
    {
      q: 'How do I request a painting estimate in Medfield?',
      a: 'Use the online form on the site. Describe the rooms or surfaces, the age of the house and your timing, and attach photos if you can.',
    },
    {
      q: 'Are older Medfield houses likely to have lead paint?',
      a: 'Homes built before 1978 may. If yours is one of them, ask about lead-safe work before scraping or sanding begins.',
    },
    {
      q: 'Is there anything special about painting near the town center?',
      a: 'Medfield’s town code has a Historic Preservation chapter for exterior changes in historic districts. Check with the town about your address before starting exterior work.',
    },
    {
      q: 'What season is best for painting around Medfield?',
      a: 'Exteriors fare better in late spring through early fall, while interiors and cabinets can be scheduled at any time of year.',
    },
  ],
  links: [
    { label: 'Interior painting in Medfield', href: '/medfield/interior-painting', note: 'Prep by build era and room.' },
    { label: 'Exterior painting in Medfield', href: '/medfield/exterior-painting', note: 'Siding, shade and season windows.' },
    { label: 'Cabinet refinishing in Medfield', href: '/medfield/cabinet-refinishing', note: 'Refinish versus replace.' },
    { label: 'Commercial painting in Medfield', href: '/medfield/commercial-painting', note: 'Storefronts and occupied spaces.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form.' },
  ],
};

export const medfieldPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const medfieldHub: LocalPage = hub;
