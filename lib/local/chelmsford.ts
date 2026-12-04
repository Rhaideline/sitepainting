import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * CHELMSFORD, MA.
 *
 * Sources opened for this town: Wikipedia (Chelmsford, Massachusetts; Chelmsford Center
 * Historic District), Boston.com "5 things to know about living in Chelmsford" (2016),
 * the Chelmsford Historical Society villages column by G. Parkhurst (chelmhist.org),
 * and the EPA Renovation, Repair and Painting page. The town historic district bylaw
 * (ecode360) refused automated access, so no local permit claim is made about it.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The federal government banned lead-based paint in homes, childcare facilities and preschools in 1978, and EPA says about three-quarters of U.S. homes built before 1978 still contain some.',
    'The RRP Rule requires anyone paid to disturb painted surfaces in a pre-1978 home to be certified, with employees trained as certified renovators or on the job by one.',
    'The rule generally does not cover homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of the home, run a childcare business there, or flip houses.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so confirm current state requirements before hiring.',
  ],
};

export const chelmsfordProfile: CityProfile = {
  slug: 'chelmsford',
  county: 'Middlesex County',
  zips: ['01824', '01863 (North Chelmsford)'],
  areas: [
    'Chelmsford Center',
    'South Chelmsford',
    'West Chelmsford',
    'East Chelmsford',
    'North Chelmsford',
    'The Westlands',
  ],
  housing:
    'Chelmsford was settled in 1652 and grew as a set of villages. Boston.com notes many homes date to the 19th century, with Victorians in South Chelmsford, Greek Revival and Italianate houses in West Chelmsford and early 20th-century houses in the Westlands, which local historian George Parkhurst says were developed mainly in the 1920s. A 2010 open space plan counted 22 neighborhoods, most developed over the prior 40 years, so postwar and late-20th-century suburban houses make up much of the rest.',
  ground:
    'The Merrimack River lies to the north and the Concord River at the eastern boundary, and the town sits at about 246 feet elevation. Climate is humid continental: cold winters with freeze-thaw cycling, warm humid summers, and weather that swings hard between seasons, all of which punish exterior paint on wood.',
  landmarks: [
    'Chelmsford Center Historic District (National Register, 1980, about 35 acres)',
    'Central Square',
    'Old Chelmsford Garrison House (1691)',
    'Barrett-Byam Homestead (1663)',
    'Fiske House (ca. 1798) on Billerica Road',
    'North Town Hall (1853)',
    'Old Town Hall, now the Center for the Arts',
    'Bruce Freeman Rail Trail',
    'Drum Hill Square',
  ],
  roads: ['Interstate 495', 'U.S. Route 3', 'Route 3A', 'Route 4', 'Route 27', 'Route 40', 'Route 110', 'Route 129'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'chelmsford/interior-painting',
  title: 'Interior Painting in Chelmsford, MA | Mass Painters Pro',
  description:
    'Interior painting for Chelmsford homes, from Victorian trim in South Chelmsford to 1920s Westlands houses and newer colonials. Request a free estimate.',
  h1: 'Interior Painting for Chelmsford, Massachusetts Homes',
  lede:
    'Walls, ceilings and woodwork painted to suit the house you actually own, whether it was framed in the 1800s, the 1920s or a recent subdivision.',
  intro: [
    'Ask ten Chelmsford homeowners what year their house was built and you will get a spread few towns can match. Chelmsford began as a cluster of villages in the 1650s, and the housing still shows it. Boston.com describes Victorians in South Chelmsford, Greek Revival and Italianate houses in West Chelmsford, and early 20th-century houses in the Westlands. Layered over that is a long run of newer suburban building, since a 2010 open space plan found most of the town’s 22 neighborhoods were developed in the previous forty years.',
    'That mix matters indoors. A plaster-and-lath parlor with a century of paint on the baseboards needs different preparation than a drywall family room in a newer colonial, even though both get called “a quick repaint.” This page explains how interior work differs across Chelmsford’s housing, what to ask before anyone opens a can, and how to get a written estimate through the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading Your House by Village Before Choosing Colors',
      paragraphs: [
        'Start with where the house sits, because in Chelmsford the village often predicts the construction. Older homes in the Center, South and West Chelmsford tend toward taller ceilings, deeper window casings, wide baseboards and, in many cases, plaster walls. Westlands houses from the early 20th century are usually more modest in scale but still carry wood trim that has been painted several times. Newer neighborhoods bring drywall, builder-grade flat paint and hollow-core doors.',
        'Each of those needs its own plan. Plaster that has hairline cracks needs patching and a compatible primer. Trim with many old coats may need sanding to remove ridges so the new coat does not telegraph them. Drywall in a newer home mostly needs good filling at nail pops and corners, plus a primer that seals patched spots so they do not flash through the finish.',
        'Walk through with the estimator room by room and ask which of these conditions they see. A plan that names the actual surfaces is more useful than one that only lists square footage.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Houses and the Federal Lead-Safe Rule',
      intro:
        'A large share of Chelmsford’s housing predates 1978, so lead-safe practice is a real question here, not a footnote. This is what the EPA page says.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How a Chelmsford Room Gets Prepared Before the First Coat',
      intro: 'The order below is the sequence that protects the finish. Skipping a step usually shows up within a season.',
      steps: [
        {
          title: 'Furniture, floors and fixtures protected',
          desc: 'Rooms are cleared or grouped and covered, floors are taped and covered, and hardware, plates and vent covers come off rather than being painted around.',
        },
        {
          title: 'Surface condition assessed',
          desc: 'Peeling, chalking, water stains, cracks and glossy old enamel are identified so each gets the right treatment, not a blanket coat.',
        },
        {
          title: 'Repairs and sanding',
          desc: 'Cracks, dents and nail pops are filled, edges feathered and trim scuff-sanded. In pre-1978 houses this stage is done with lead-safe controls.',
        },
        {
          title: 'Priming where it counts',
          desc: 'Stains, bare wood, fresh patches and drastic color changes get primer. Sound, matching surfaces may not need it.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top down keeps drips off finished surfaces. Trim and doors are done last for crisp lines against dry walls.',
        },
        {
          title: 'Walkthrough and touch-up',
          desc: 'Lights are angled across the walls to find holidays and roller marks, then you review the rooms before the job is closed.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Plaster Parlor or Drywall Den: What Changes',
      intro: 'Chelmsford homes commonly include both. This table shows how the work differs.',
      columns: ['Surface', 'Typical trouble', 'Prep that matters', 'Finish note'],
      rows: [
        [
          'Old plaster walls',
          'Hairline cracks, patched repairs, uneven texture',
          'Crack repair, bonding primer, careful sanding',
          'Eggshell or matte hides waviness better than semi-gloss',
        ],
        [
          'Newer drywall',
          'Nail pops, taped seams that flash, builder flat paint',
          'Fill and spot-prime, then full coat',
          'Washable satin works well in kids’ rooms and halls',
        ],
        [
          'Century-old wood trim',
          'Heavy paint buildup, chipping edges, gloss mismatch',
          'Scrape loose paint, sand, degloss, prime bare spots',
          'Semi-gloss or satin enamel holds up to handling',
        ],
        [
          'Ceilings',
          'Water stains, smoke or kitchen residue',
          'Stain-blocking primer before the finish coat',
          'Flat white keeps glare down',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before You Sign an Interior Estimate',
      intro: 'Bring these to the walkthrough. Clear answers in writing prevent most misunderstandings.',
      items: [
        'Which rooms, ceilings, closets and trim pieces are included, listed by name?',
        'How will patches, cracks and stains be repaired and primed?',
        'Was the age of the house discussed, and how will lead-safe practice be handled if it predates 1978?',
        'How are furniture, floors and nearby rooms protected, and how is dust controlled?',
        'Who selects and supplies the paint, and what sheen is planned for each surface type?',
        'What is the plan for a color change from dark to light, and how many coats does it expect?',
        'How will you review the finished rooms and handle touch-ups afterward?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Indoor Work Fits the Chelmsford Calendar',
      intro: 'Interior painting is not tied to the weather, but the weather still affects it.',
      items: [
        {
          title: 'Closed-window winter rooms',
          text: 'Closed windows mean slower ventilation, so low-odor products and heat on help. It is a sensible season for rooms you will not use heavily.',
        },
        {
          title: 'Mud-season wall moisture',
          text: 'Humidity rises with the thaw. Walls should be dry before painting, especially in basements and north-facing rooms.',
        },
        {
          title: 'Open-window July weeks',
          text: 'Open windows speed drying, though very humid days can slow it and leave tackiness on trim.',
        },
        {
          title: 'Pre-holiday October calm',
          text: 'Moderate air and dry days suit most work, and families often schedule before the holidays.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a Westlands house from the 1920s need special prep for painted trim?',
      a: 'Often, yes. Early 20th-century trim usually carries many layers of paint, and some of it may contain lead. Loose layers are scraped and edges sanded smooth, and lead-safe work practices apply when the house predates 1978.',
    },
    {
      q: 'Can I paint over wallpaper left in an older Chelmsford house?',
      a: 'Sometimes, but it depends on how well the paper is stuck and what is behind it. Loose seams and glossy vinyl papers tend to fail. Removal and a skim of repair are often the more reliable route.',
    },
    {
      q: 'How do I pick a sheen for plaster walls that are not perfectly flat?',
      a: 'Lower sheens such as matte or eggshell reflect less light, so they hide waves and patches. Higher sheens are better saved for trim, doors and moisture-prone rooms.',
    },
    {
      q: 'Do I have to move everything out of the room?',
      a: 'No. Furniture is usually moved to the center and covered. Heavy or fragile items are easier to clear beforehand, and closets are best emptied if they are being painted.',
    },
    {
      q: 'What should I do before the estimate visit?',
      a: 'Note the year the house was built if you know it, list problem spots such as stains or cracks, and decide which rooms and trim you want included. Then request the estimate through the form on the site.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Chelmsford',
      href: '/chelmsford/exterior-painting',
      note: 'If the outside trim and siding are due as well.',
    },
    {
      label: 'Kitchen cabinet refinishing in Chelmsford',
      href: '/chelmsford/cabinet-refinishing',
      note: 'For kitchens where the walls are being refreshed too.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

const exterior: LocalPage = {
  key: 'chelmsford/exterior-painting',
  title: 'Exterior House Painting in Chelmsford, MA | Free Estimate',
  description:
    'Exterior painting for Chelmsford houses: wood siding, trim and decks prepped for humid summers and freeze-thaw winters. Request a free estimate online.',
  h1: 'Exterior House Painting in Chelmsford, MA',
  lede:
    'Siding, trim and porches prepared and coated for a town with hard winters, humid summers and a lot of old painted wood.',
  intro: [
    'Chelmsford sits in a humid continental climate, which is a polite way of saying the weather swings hard. Cold snaps, thaws and refreezes work moisture into paint films and open seams in wood, and humid summers keep north walls damp and slow to dry. Add a housing stock that includes plenty of 19th-century clapboard in the Center, South and West Chelmsford, and exterior painting here is mostly about moisture management.',
    'The paint is the last thing that matters. What decides whether a Chelmsford exterior lasts is the scraping, repair, priming and caulking underneath it, plus doing the work in a stretch of weather that lets everything dry. This page covers how exposure, siding type and timing play out in town, and what to ask for in an estimate.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Finding the Paint Window Between Thaw and Frost',
      intro: 'Exterior paint wants dry surfaces and mild air. Here is how the year tends to break down.',
      items: [
        {
          title: 'Weeks after the wood dries out',
          text: 'Wood is drying out from winter and nights are warming. Once clapboards read dry and overnight lows stay mild, scraping and priming can move quickly.',
        },
        {
          title: 'Dew and midday sun trade-offs',
          text: 'Long days help, but humidity and dew can leave surfaces damp in the morning. Hot, direct sun on a wall can also flash-dry the coat before it levels.',
        },
        {
          title: 'September and early October stretch',
          text: 'Often the most dependable stretch: lower humidity, cooler nights and dry afternoons. Work that slips past mid-fall risks cold nights curing the coat poorly.',
        },
        {
          title: 'Quiet months for booking',
          text: 'Exterior painting generally pauses. It is a good time to book estimates, choose colors and plan the following season’s order of work.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What a Century of Weather Does to Chelmsford Clapboard',
      paragraphs: [
        'Wood expands with moisture and shrinks as it dries. In a town with real freeze-thaw cycling, water that gets behind a failed paint film or through an open joint freezes, pushes the film off the board and leaves the grain exposed. Over several seasons, peeling at the bottom of siding, around windows and on porch rails is the usual sign.',
        'Older houses in the village centers have another factor: layers. Decades of paint can build into a thick shell that cracks, then lifts in sheets. Putting a fresh coat over a failing shell just repeats the failure on a delay. Scraping back to sound material and spot-priming bare wood is slower but is what makes the new coat bond.',
        'Newer houses have different weak spots. Composite and engineered trim, fiber-cement siding and vinyl all take paint or stay unpainted for their own reasons, and caulk joints around windows and corner boards are often the first thing to fail on a 1990s colonial.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Seen Around Town and How Each Takes Paint',
      intro: 'Chelmsford streets mix several materials. The right approach depends on which one you have.',
      columns: ['Siding', 'Typical age here', 'Prep emphasis', 'Watch for'],
      rows: [
        [
          'Wood clapboard',
          'Village-era and early 1900s houses',
          'Scrape, sand, prime bare wood, replace rot',
          'Peeling at lower courses and window corners',
        ],
        [
          'Cedar shingles',
          'Capes and some mid-century homes',
          'Wash, dry, prime or stain depending on condition',
          'Mildew on shaded sides',
        ],
        [
          'Vinyl',
          'Often added over older houses',
          'Usually left alone; trim and doors get painted',
          'Fading and warping if painted a very dark color',
        ],
        [
          'Fiber-cement or composite',
          'Newer construction and replacements',
          'Clean, spot-prime cuts, follow product guidance',
          'Joints and cut edges taking on moisture',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Sequence That Keeps an Exterior Coat Attached',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Dirt, pollen and mildew are removed so primer contacts the surface. The house then needs real drying time before anything is applied.',
        },
        {
          title: 'Scrape and sand failed paint',
          desc: 'Loose and cracked paint comes off until edges are sound. Pre-1978 houses need lead-safe handling of the debris.',
        },
        {
          title: 'Repair wood and joints',
          desc: 'Soft or rotted boards are repaired or replaced, nail holes are filled and open joints are caulked with exterior-grade sealant.',
        },
        {
          title: 'Prime bare and patched areas',
          desc: 'Bare wood and repairs get a primer suited to the material so tannins and moisture do not push through the topcoat.',
        },
        {
          title: 'Topcoat in suitable weather',
          desc: 'Coats go on within the product’s temperature and dryness limits, with enough time between coats for proper curing.',
        },
        {
          title: 'Final inspection',
          desc: 'Edges, trim lines and corners are checked in daylight and touched up before the job is considered done.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots on Chelmsford Houses Worth Pointing Out at the Walkthrough',
      items: [
        {
          title: 'North and shaded walls',
          text: 'Walls that rarely see sun stay damp and grow mildew first. Ask how those sides will be cleaned and treated.',
        },
        {
          title: 'Porch floors and rails',
          text: 'Horizontal surfaces collect water. Check for soft spots and decide on a floor-rated coating, not wall paint.',
        },
        {
          title: 'Sills, casings and corner joints',
          text: 'Open joints here let water behind the siding. Recaulking is part of the paint job, not an extra.',
        },
        {
          title: 'Foundation line and steps',
          text: 'Splash-back from rain and snowmelt wears paint at the bottom course, where lower boards deserve extra primer.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Any Painter Quoting Your Chelmsford Exterior',
      items: [
        'Which siding and trim materials are on the house, and how will each be prepared?',
        'How will rotted or damaged boards be handled and who pays for hidden repairs found later?',
        'Is caulking included, and where will it be applied?',
        'What coats are planned, including primer, and what are the weather limits for application?',
        'How will the work be handled if the house predates 1978?',
        'What happens if rain or cold interrupts the schedule?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it better to repaint a Chelmsford house in spring or fall?',
      a: 'Both can work. Late spring after the wood dries and early fall tend to give the steadiest conditions. Midsummer humidity and late-fall cold are the usual trouble spots.',
    },
    {
      q: 'How do I know the paint is failing and not just dirty?',
      a: 'Peeling, cracking, bare gray wood and chalky residue that rubs off on your hand are failure signs. Surface dirt and mildew wash away and leave sound paint underneath.',
    },
    {
      q: 'Can paint go directly over old vinyl siding?',
      a: 'Vinyl can be painted with suitable products, but dark colors can cause heat warping. Many owners leave the vinyl and repaint only trim, doors and shutters.',
    },
    {
      q: 'Why do painters talk so much about caulk?',
      a: 'Open joints let moisture behind siding, where freeze-thaw cycles then break paint from the back. Sealing them is among the cheapest ways to extend a paint job.',
    },
    {
      q: 'Should I check anything with the town before changing exterior colors?',
      a: 'Chelmsford Center is a National Register district, and some properties around town may have local review. Before changing color or materials on a historic building, ask the town’s building or historic district staff what applies.',
    },
  ],
  links: [
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product choice interacts with freeze-thaw and humidity.',
    },
    {
      label: 'Interior painting in Chelmsford',
      href: '/chelmsford/interior-painting',
      note: 'For rooms and woodwork inside the same house.',
    },
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'A nearby town with its own housing and exposure.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Share the siding type and what is peeling.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'chelmsford/cabinet-refinishing',
  title: 'Cabinet Refinishing in Chelmsford, MA | Kitchen Update',
  description:
    'Kitchen and bath cabinet refinishing for Chelmsford homes. Compare refinishing with replacement for older and newer kitchens. Request a free estimate.',
  h1: 'Cabinet Refinishing for Chelmsford Kitchens',
  lede:
    'A sprayed or brushed factory-style finish on the cabinets you already have, sized to the way kitchens were built across Chelmsford’s eras.',
  intro: [
    'Kitchens in Chelmsford were not all built the same way, because the houses were not. An older village house may have a kitchen that was carved out of a rear ell and updated twice since. A mid-century ranch or cape often has a compact galley with sturdy wood boxes. Newer colonials have larger islands, thermofoil or oak-veneer doors and stock boxes from the builder. Each type raises different questions about whether to refinish or replace.',
    'Refinishing keeps the cabinet boxes and drawers and changes the surface. It suits kitchens where the layout works but the finish is tired. It is a poor fit where boxes are water-damaged, sagging or planned for a new layout. The sections below help you sort out which situation you are in.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Matching the Choice to the Kitchen',
      intro: 'The right option depends on the condition of the boxes and what you want from the layout.',
      columns: ['Option', 'Best when', 'Limits', 'Disruption'],
      rows: [
        [
          'Refinish',
          'Boxes are solid, layout works, finish is worn or dated',
          'Cannot change door style, size or layout',
          'Doors come off for finishing; the kitchen stays largely in place',
        ],
        [
          'Reface',
          'Boxes are solid and you want new door styles',
          'Veneer on frames and new doors add cost and lead time',
          'Moderate',
        ],
        [
          'Replace',
          'Layout changes, boxes are damaged or storage is inadequate',
          'Highest cost and longest project, with possible flooring and counter work',
          'Heavy, with demolition and trades',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Three Chelmsford Kitchen Generations and What Each One Needs',
      paragraphs: [
        'Older village-house kitchens often mix cabinet ages: original pieces, a 1950s run and a later addition. The woods and finishes rarely match, which is an argument for painting everything one color, since a unified finish ties together what a stain cannot.',
        'Mid-century kitchens in capes and ranches frequently have plywood or solid-wood boxes with flat or simple raised-panel doors. They refinish well when the old finish is cleaned of decades of cooking residue, since grease left on a surface is the main reason new coatings fail to bond.',
        'Newer builder kitchens may use laminate, thermofoil or veneered doors. Thermofoil that is peeling usually cannot be refinished successfully and the doors are better replaced while keeping the boxes. Solid oak doors with a heavy grain can be filled for a smooth look or left to show grain, depending on taste.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Dull Doors to Cured Finish',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered so each returns to its opening, and hinges and pulls are set aside for reuse or replacement.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchens carry a film of cooking oil. It has to be removed fully, particularly around the stove and on upper doors above it.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dings, old hardware holes and worn edges are filled. Surfaces are sanded for adhesion, with open-grain wood filled if a smooth result is wanted.',
        },
        {
          title: 'Prime for adhesion and stain blocking',
          desc: 'A bonding primer seals the surface and keeps tannins in older wood from bleeding through light colors.',
        },
        {
          title: 'Apply finish coats',
          desc: 'Thin, even coats of a durable cabinet coating are applied with time between each for hardening.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors cure before reinstalling and handling. Hinges are adjusted for even gaps and soft closing where it applies.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Kitchen a Good Refinishing Candidate?',
      intro: 'Check these before you ask for an estimate.',
      items: [
        'The cabinet boxes are firm, with no swelling near the sink or dishwasher.',
        'Drawers slide and doors close without sagging hinges.',
        'You are happy with the layout, door sizes and storage.',
        'The doors are wood, MDF or sound painted material, and are not peeling thermofoil.',
        'You know whether you want a painted look or a stained look.',
        'You have decided whether to keep, replace or add hardware.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work Around Humidity and Holidays',
      items: [
        {
          title: 'Sticky-air curing in July',
          text: 'Coatings cure more slowly on very humid days, so ventilation and dry air matter. Ask how the finisher controls drying conditions.',
        },
        {
          title: 'Heated-house dryness in January',
          text: 'Heated houses are dry and steady, which helps curing, though closed windows mean you should plan for fumes and airflow.',
        },
        {
          title: 'Before gatherings',
          text: 'Allow extra time before hosting. A coating may feel dry to the touch long before it has fully hardened, and early heavy use can mark it.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Separate a Lasting Cabinet Finish from a Short One',
      items: [
        {
          title: 'Hardware holes and hinge swaps',
          text: 'Changing pull size means filling old holes. Agree on hardware first so the finishing and drilling happen in the right order.',
        },
        {
          title: 'The cabinets nearest the stove',
          text: 'Grease and heat age these first. They merit the most thorough cleaning and a cabinet-grade topcoat.',
        },
        {
          title: 'Inside surfaces and shelves',
          text: 'Decide whether interiors are part of the job. Many refinishing jobs cover doors, drawer fronts and visible frames only.',
        },
        {
          title: 'Color against countertops',
          text: 'Judge samples next to the counter and floor in your own light, since daylight and evening bulbs change the look.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will refinishing work on my 1960s ranch kitchen cabinets?',
      a: 'Often yes, if the boxes are sound. Wood and plywood cabinets from that era take paint well once old grease is removed and the surface is properly sanded and primed.',
    },
    {
      q: 'Can oak cabinets be made smooth instead of showing grain?',
      a: 'Yes, the grain can be filled before priming to reduce its texture, though some grain may still show through depending on the wood and the filler used.',
    },
    {
      q: 'What happens to peeling thermofoil doors?',
      a: 'They usually cannot be repainted reliably. A common route is replacing the doors and keeping the existing boxes, then finishing them to match.',
    },
    {
      q: 'Do I have to leave the house while cabinets are being finished?',
      a: 'Not necessarily. Doors are often finished off-site or in a protected area, but fumes and dust may be present when coatings are applied in the house, so ask about ventilation.',
    },
    {
      q: 'How long should I wait before using the cabinets hard?',
      a: 'Coatings keep hardening after they feel dry. Ask for the product’s cure guidance and go easy on cleaning and heavy use until that time has passed.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the decision.',
    },
    {
      label: 'Interior painting in Chelmsford',
      href: '/chelmsford/interior-painting',
      note: 'Pair new cabinets with fresh walls and trim.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'A nearby town’s approach to kitchens.',
    },
    {
      label: 'Start with the estimate form',
      href: '/contact',
      note: 'Photos of the kitchen help.',
    },
  ],
};

const commercial: LocalPage = {
  key: 'chelmsford/commercial-painting',
  title: 'Commercial Painting in Chelmsford, MA | Offices & Retail',
  description:
    'Commercial painting for Chelmsford offices, retail, medical and light-industrial space, scheduled around operations. Request a free estimate online.',
  h1: 'Commercial Painting for Chelmsford Businesses',
  lede:
    'Offices, storefronts and workspaces painted around the hours you operate, from Central Square to the Route 3 and I-495 corridors.',
  intro: [
    'Chelmsford’s business map is spread out. Central Square sits at the junction of routes 4, 110 and 129, and Boston.com notes that many historic homes in the town center have been converted to commercial use. North Chelmsford carries a mill-village heritage, Drum Hill Square handles traffic from U.S. Route 3, and Interstate 495 crosses town. Old Town Hall, now the town’s Center for the Arts, shows how older civic buildings here get new uses. A painting contractor working here meets a mix of converted houses, storefronts, offices and light-industrial buildings.',
    'Commercial painting is mostly a scheduling and logistics problem with a paint job inside it. The question is rarely whether the walls can be painted, but how to do it while staff, customers or patients keep coming and going. This page covers how work is typically planned for occupied buildings, what differs by building type and what to ask before you hire.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Where People Still Work',
      paragraphs: [
        'Most Chelmsford business owners cannot close for a week. The workable answer is to divide the space into zones and move through them in sequence, finishing one area before the next opens up. Work can run after hours or over weekends, with furniture grouped and covered at the end of each shift.',
        'Odor, dust and access are the practical limits. Low-odor, fast-curing products reduce disruption in offices and clinics. Clear paths to entries, restrooms and fire exits must stay open, and wet-paint signs and barriers keep visitors from brushing surfaces.',
        'A written schedule that names zones, hours and any shutdown points is more useful than a single completion date. It lets you tell your own staff what to expect.',
        'Think about who walks through the space too. A dental or medical suite has patients who dislike strong smells, a restaurant has health-inspection expectations about washable surfaces, and a showroom cares about how a wall looks under bright lights. Telling the estimator those details early changes the product and schedule they propose.',
        'If you are a tenant, loop in the landlord or property manager early. Many leases restrict colors, require notice before work begins or expect walls returned to a neutral shade at move-out, and sorting that out before the visit avoids a stalled job.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Chelmsford and What Each Needs',
      items: [
        {
          title: 'Converted houses in the center',
          text: 'Older homes made into offices keep plaster, wood trim and small rooms. Prep resembles residential work, with lead-safe care if the building predates 1978.',
        },
        {
          title: 'Storefronts and retail units',
          text: 'High-traffic doors, counters and entries wear fastest. Durable finishes and a night schedule matter more than color choice.',
        },
        {
          title: 'Professional suites and clinics',
          text: 'Low odor, washable finishes and quiet scheduling suit spaces where clients and patients arrive on a fixed calendar.',
        },
        {
          title: 'Block-wall workshop and storage buildings',
          text: 'Block walls, steel and tall ceilings need different coatings and equipment, plus coordination with deliveries and machinery.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Commercial Job Is Usually Phased for an Open Business',
      steps: [
        {
          title: 'Site visit and use review',
          desc: 'The contractor walks the space with you, noting hours, sensitive areas, deliveries and traffic paths.',
        },
        {
          title: 'Zoning the building',
          desc: 'Rooms or floors are grouped into sections that can be taken offline one at a time.',
        },
        {
          title: 'Protection and prep',
          desc: 'Floors, fixtures and equipment are covered, then walls are cleaned, patched and primed.',
        },
        {
          title: 'Finish coats on the agreed schedule',
          desc: 'Coats go on in the planned hours, with ventilation and curing time between them.',
        },
        {
          title: 'Reopen and reset',
          desc: 'Furniture is returned, protection is removed and the zone is released back to use.',
        },
        {
          title: 'Punch list before sign-off',
          desc: 'You walk the space with the contractor and note any touch-ups before the job closes.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Daytime, After-Hours or Weekend: Weighing the Schedules',
      columns: ['Schedule', 'Advantage', 'Drawback'],
      rows: [
        ['Daytime in sections', 'Normal supervision and fast response to questions', 'Noise, odor and traffic near staff and customers'],
        ['After hours', 'Little interference with operations', 'Overnight or evening labor can raise the cost; access and security need arranging'],
        ['Weekend blocks', 'Whole zones can be finished while the business is closed', 'Requires closing or limiting weekend operations, and curing time may run into Monday'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Commercial Painters Before You Commit',
      items: [
        'Can the work be phased so the business keeps operating?',
        'What is the plan for odor, dust and ventilation?',
        'Who coordinates building access, alarms and landlord approvals?',
        'Which coatings suit the traffic, cleaning and moisture in the space?',
        'If you lease, does the lease or landlord set color, product or notice requirements?',
        'How will the final walkthrough and punch list work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Pressure Points for Chelmsford Operators',
      items: [
        {
          title: 'Retail holiday run-up',
          text: 'Late fall is peak for stores, so painting is usually best before or after, not during.',
        },
        {
          title: 'Cold-weather storefront limits',
          text: 'Cold limits exterior painting, so schedule interior work then and plan storefront exteriors for milder months.',
        },
        {
          title: 'Tenant turnover season',
          text: 'Lease changes and new tenants often bring a repaint. Coordinate with the move-in date.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Chelmsford office be painted without shutting down?',
      a: 'Often yes. Phasing the work by zone, using low-odor products and working after hours can keep most operations running, though some downtime may still be needed.',
    },
    {
      q: 'Who decides colors in a leased commercial space?',
      a: 'It depends on the lease. Some landlords set a palette or require approval, so check your lease before choosing colors or products.',
    },
    {
      q: 'What finish works for high-traffic hallways and counters?',
      a: 'Durable, washable finishes such as satin or semi-gloss hold up to cleaning and contact better than flat paint. The best product depends on the wall and use.',
    },
    {
      q: 'Does painting a converted older building differ from a new office?',
      a: 'Yes. Older conversions may have plaster, many layers of paint and, if built before 1978, lead-safe requirements. New offices are usually drywall and need less prep.',
    },
    {
      q: 'How can I prepare my staff before painters arrive?',
      a: 'Share the schedule by zone, clear desks and shelves in the affected area, and name one contact person for questions during the work.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning advice that applies across the state.',
    },
    {
      label: 'Exterior painting in Chelmsford',
      href: '/chelmsford/exterior-painting',
      note: 'For storefront facades and building exteriors.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'Another nearby commercial market.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe the building, hours and scope.',
    },
  ],
};

export const chelmsfordPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const chelmsfordHub: LocalPage = {
  key: 'chelmsford',
  title: 'Painting Contractor in Chelmsford, MA | Mass Painters Pro',
  description:
    'Painting in Chelmsford, MA: interior, exterior, cabinet refinishing and commercial work, shaped by the town’s villages and housing. Free estimate online.',
  h1: 'Painting in Chelmsford, Massachusetts',
  lede:
    'A guide to painting a house or business in a town of villages, from the Center to North Chelmsford and the Westlands.',
  intro: [
    'Chelmsford does not read as one uniform suburb. Settled in 1652, it grew as separate villages: the Center, South, West, East and North Chelmsford, plus the Westlands, which Chelmsford historian George Parkhurst says were developed mainly in the 1920s. North Chelmsford is an industrial mill village with its own town hall, built in 1853. Two ZIP codes, 01824 and 01863, cover the town.',
    'That patchwork shapes any painting project. A Victorian in South Chelmsford, a 1920s house in the Westlands and a newer colonial in one of the town’s many recent neighborhoods each need a different plan. Mass Painters Pro serves Massachusetts, and this page points you to the right service for your Chelmsford property.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Pointed at Chelmsford Properties',
      intro: 'Each service has its own page with local detail.',
      items: [
        {
          title: 'Rooms, walls and woodwork',
          text: 'Interior painting covers walls, ceilings and trim, with attention to plaster, old trim layers and lead-safe practice in older homes.',
        },
        {
          title: 'Clapboard, shingles and trim',
          text: 'Exterior painting addresses clapboard, shingles and trim in a climate with freeze-thaw swings and humid summers.',
        },
        {
          title: 'Cabinet doors and frames',
          text: 'Cabinet refinishing refreshes the doors and frames you have, and helps decide whether replacement is warranted.',
        },
        {
          title: 'Workplaces and storefronts',
          text: 'Commercial painting schedules work around operations in offices, shops and light-industrial space.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town of Villages Rather Than One Uniform Suburb',
      paragraphs: [
        'Parkhurst writes that even into World War II, Chelmsford was more a collection of villages than a single town, with a strong sense of sectionalism. You can still see that in the streets. Boston.com mentions Victorians in South Chelmsford and Greek Revival and Italianate houses in West Chelmsford, and the Chelmsford Center Historic District, about 35 acres on the National Register since 1980, protects the oldest core.',
        'The town also has two rivers on its edges, the Merrimack to the north and the Concord on the east, and highways that cut through it: Interstate 495, U.S. Route 3 and state routes such as 4, 27, 110 and 129. Central Square, where several of those routes meet, is the traditional heart of town, and the Bruce Freeman Rail Trail runs through it.',
        'A 2010 open space plan counted 22 distinct neighborhoods, most developed in the previous forty years. So alongside the old houses there is a large supply of postwar and late-20th-century homes, which tend to need maintenance of a different kind: caulking, trim repair and repaints after builder-grade finishes wear out.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Fits Which Chelmsford Situation',
      columns: ['Your situation', 'Start with', 'Why'],
      rows: [
        ['Peeling clapboard on an older village house', 'Exterior painting', 'Moisture and old paint layers are the main concern'],
        ['Dated oak kitchen in a newer colonial', 'Cabinet refinishing', 'Sound boxes can be refreshed without a remodel'],
        ['Plaster walls with many old coats', 'Interior painting', 'Surface repair and primer decide the result'],
        ['Converted house used as an office', 'Commercial painting', 'Occupied-space scheduling and older-building prep'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request an Estimate for a Chelmsford Property',
      items: [
        'Note roughly when the house was built and which village it sits in.',
        'List which rooms, surfaces or exterior sides need attention.',
        'Take photos of peeling, cracks, stains or cabinet wear.',
        'Check whether your property is in the Center historic area or has other restrictions.',
        'Decide your timing, especially for exterior work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Moving From First Question to a Booked Project',
      steps: [
        {
          title: 'Fill out the online form',
          desc: 'Describe the property, services and any concerns.',
        },
        {
          title: 'Review the scope',
          desc: 'Confirm what is included, what surfaces will be prepared and how the work will be sequenced.',
        },
        {
          title: 'Choose colors and finishes',
          desc: 'Test samples on your own walls or siding in your own light before committing.',
        },
        {
          title: 'Schedule around your life',
          desc: 'Agree on a season, a start window and how access and protection will work.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'How the Chelmsford Year Shapes Painting Plans',
      items: [
        {
          title: 'January to March indoors',
          text: 'A good time for interiors, cabinets and planning exterior work for spring.',
        },
        {
          title: 'April and May wood drying',
          text: 'Wood dries after the thaw. Interior work continues while exteriors start in late spring.',
        },
        {
          title: 'Long June days with humid spells',
          text: 'Long days favor exteriors, though humidity can slow drying on shaded walls.',
        },
        {
          title: 'The September-to-October window',
          text: 'Often the most stable exterior window before the cold arrives.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does Mass Painters Pro paint in North Chelmsford as well as the town center?',
      a: 'Mass Painters Pro serves Massachusetts, and North Chelmsford, the Westlands and the other villages are all part of Chelmsford. Mention your village on the estimate form.',
    },
    {
      q: 'What is the way to ask for an estimate on a Chelmsford property?',
      a: 'Use the online estimate form on the site. Describe the property and the work, and attach photos if you can.',
    },
    {
      q: 'Which service should I book first if I want to do the whole house?',
      a: 'Many owners plan exterior work for the dry season and interiors or cabinets in the colder months. Your priorities and budget decide the order.',
    },
    {
      q: 'Do Chelmsford’s older homes need extra care when painted?',
      a: 'Often they do. Older paint layers and possible lead mean added preparation, and lead-safe rules apply to paid work on homes built before 1978. Interior and exterior pages for Chelmsford explain how that prep is usually handled.',
    },
    {
      q: 'Where can I learn what applies to my property in the historic center?',
      a: 'Ask the town’s building or historic district staff before changing exterior colors or materials in the Center. They can say whether review applies to your address.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Chelmsford',
      href: '/chelmsford/interior-painting',
      note: 'Rooms, plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Chelmsford',
      href: '/chelmsford/exterior-painting',
      note: 'Siding and weather exposure.',
    },
    {
      label: 'Cabinet refinishing in Chelmsford',
      href: '/chelmsford/cabinet-refinishing',
      note: 'Kitchen refresh without replacement.',
    },
    {
      label: 'Commercial painting in Chelmsford',
      href: '/chelmsford/commercial-painting',
      note: 'Offices and storefronts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is how to start.',
    },
  ],
};
