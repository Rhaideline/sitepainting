import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SHREWSBURY, MA.
 *
 * Sources actually read for this file:
 *  - EPA Lead Renovation, Repair and Painting Program page (epa.gov), which
 *    lists Massachusetts among the states authorized to run its own RRP program.
 *  - Search-result summaries on town history (incorporated 1727, streetcar-era
 *    single-family growth, summer resort on Lake Quinsigamond, rowing since
 *    1857) and on housing (median year built 1979 for ZIP 01545 per
 *    ZIP Code Dex and Point2Homes; about 11.5% of homes predate the 1940s;
 *    about 72% owner-occupied, 28% renter-occupied).
 * The town website, mass.gov and the MHC survey refused automated access, so
 * no local-district or demolition-delay rule is stated as fact here.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Lead Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'EPA says the federal government banned lead-based paint in homes in 1978, and that about three-quarters of U.S. homes built before 1978 still contain some lead-based paint.',
    'The RRP rule requires anyone paid to disturb painted surfaces in a pre-1978 home, childcare facility or preschool to be certified and to use lead-safe work practices, and this applies to every firm, sole proprietors included.',
    'Employees on those jobs must be trained as a certified renovator or on the job by one.',
    'The rule generally does not cover a homeowner working on their own pre-1978 home, but it does cover rental properties, home childcare and homes renovated for resale.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so a Shrewsbury landlord or owner should confirm firm certification through the state program EPA links to.',
  ],
};

const RRP_RENTAL: PermitFact = {
  authority: 'U.S. EPA Lead RRP Program (rental and childcare coverage)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'Per EPA, property management companies that do work disturbing painted surfaces in pre-1978 housing must become lead-safe certified firms.',
    'EPA states that renovations in pre-1978 child-occupied facilities may be performed only by lead-safe certified renovation firms.',
    'The owner exemption does not extend to someone who rents out all or part of the home or runs a childcare center in it.',
  ],
};

const RRP_TOWN: PermitFact = {
  authority: 'U.S. EPA Lead RRP Program (state authorization)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'The EPA page lists Massachusetts as a state authorized to operate its own renovation, repair and painting program.',
    'For a planned project in a pre-1978 home, EPA recommends hiring a lead-safe certified contractor.',
    'EPA warns that any renovation, repair or painting in a pre-1978 building with lead-based paint can easily create dangerous lead dust.',
  ],
};

export const shrewsburyProfile: CityProfile = {
  slug: 'shrewsbury',
  county: 'Worcester County',
  zips: ['01545'],
  areas: ['Shrewsbury Center', 'Lake Quinsigamond shoreline', 'White City', 'Fairlawn', 'Oak Hill'],
  housing:
    'Shrewsbury was incorporated in 1727 but never became a mill town; its nineteenth-century growth came from its closeness to Worcester and from visitors to Lake Quinsigamond. Streetcar lines then pushed single-family housing out along the lake side of town. Today the median home in ZIP 01545 was built around 1979, roughly 11.5% of homes predate the 1940s, and about 72% of units are owner-occupied with about 28% rented. That puts a small group of old farmhouses and early-1900s lake-side houses beside a large block of postwar and 1970s-80s capes, ranches, splits and colonials, plus newer construction and condominiums.',
  ground:
    'Lake Quinsigamond runs along the western edge of town and has been a summer resort and rowing venue since competitive crews first came in 1857. Houses near the water deal with damp air, shade and lake-effect humidity on north-facing walls; hill lots toward the center take more wind and sun. Specific soil and drainage data was not verified, so this sheet makes no claims about it.',
  landmarks: ['Lake Quinsigamond', 'Shrewsbury Center', 'White City', 'Fairlawn', 'Oak Hill'],
  roads: ['Route 9', 'Route 20', 'Route 140', 'Interstate 290'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'shrewsbury/interior-painting',
  title: 'Interior Painting in Shrewsbury, MA Homes',
  description:
    'Interior painting for Shrewsbury MA houses: 1979-era capes and splits, early-1900s lake homes, trim, ceilings, and lead-safe prep for pre-1978 walls.',
  h1: 'Interior Painting for Shrewsbury Houses, From Lake Cottages to 1980s Colonials',
  lede:
    'Walls, ceilings and trim in a town where a 1979 split-level and a streetcar-era lake house can sit two streets apart.',
  intro: [
    'The median home in Shrewsbury was built around 1979, but the median hides a wide spread. About one home in nine predates the 1940s, and the rest of the stock runs from postwar capes and ranches through 1970s and 1980s splits and colonials to newer builds and condominiums. Each of those eras paints differently inside, and a quote that treats them all the same is a quote you should question.',
    'Shrewsbury grew as a Worcester suburb and a Lake Quinsigamond summer resort, and streetcar lines brought single-family housing with them. Some of those early houses were built as seasonal places and later winterized, which leaves plaster patches, closed-in porches and odd ceiling heights. This page walks through what interior painting involves in those houses and what to ask before a crew starts moving furniture.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a 1979 Median Means Once You Open the Front Door',
      paragraphs: [
        'A house from the late 1970s or 1980s usually has drywall walls, textured or flat painted ceilings, builder-grade hollow doors and stock colonial trim. The paint is typically a flat builder white or a beige that has yellowed near kitchens and stairwells. The work here is mostly about surface condition: nail pops, tape seams that have started to ghost through, and scuffed traffic areas along hallways.',
        'Postwar capes and ranches from the 1950s and 1960s are different. Many have plaster over lath or an early gypsum board, with walls that hold decades of paint layers. Heavy buildup rounds over the crisp edges of casings and fills the grooves in older trim profiles. Stripping every layer is rarely practical, so the usual plan is careful scraping of loose areas, feather sanding, spot priming and a smooth topcoat.',
        'Houses from before the 1940s add a third layer of questions: plaster cracks that move with the seasons, wide baseboards with multiple coats, wood windows that have been painted shut, and lead-containing paint that rules out dry sanding. Knowing which of these three families your house belongs to is the first step in judging any proposal.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Rules That Apply If Your Shrewsbury House Predates 1978',
      intro:
        'A large share of Shrewsbury housing sits on the wrong side of that date, and the federal rule is specific about who may disturb painted surfaces there.',
      permit: RRP,
    },
    {
      kind: 'cards',
      heading: 'Four Interior Problems That Show Up in Shrewsbury Houses',
      intro: 'None of these are exotic. They are the repeat offenders in a town with this mix of ages.',
      items: [
        {
          title: 'Yellowed builder white in a late-1970s hallway',
          text: 'Flat white put up by the original builder ages unevenly: darker by the stairs, lighter behind furniture. A new coat over it without a stain-blocking primer can look blotchy for a season.',
        },
        {
          title: 'Condensation staining in lake-side bathrooms',
          text: 'Houses near Lake Quinsigamond carry more ambient moisture. Bathroom ceilings and the walls above tubs peel first. The fix starts with ventilation and a mildew-resistant coating, not just repainting.',
        },
        {
          title: 'Painted-shut windows in older cottages',
          text: 'Layers of paint in the sash channels glue windows closed. Freeing them requires scoring and light scraping, and in a pre-1978 house that work falls under lead-safe practices.',
        },
        {
          title: 'Closed-in porches with mismatched ceilings',
          text: 'A seasonal porch turned into a sunroom often has a different ceiling material, different paint history and temperature swings that crack caulk lines. It needs its own prep plan.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'A Room-by-Room Order of Work That Protects a Lived-In House',
      intro: 'The sequence matters more than the brand of paint, particularly when you are living there during the job.',
      steps: [
        {
          title: 'Walk the house with the painter and mark the repairs',
          desc: 'Cracks, nail pops, water stains and failing caulk get flagged on the walk-through. Anything that looks like a moisture source gets solved before paint covers it.',
        },
        {
          title: 'Contain and cover',
          desc: 'Floors, stair treads and furniture are covered, vents are masked, and in a pre-1978 house plastic sheeting and a dust-controlled setup separate the work area from the rest of the home.',
        },
        {
          title: 'Repair and prime the problem spots',
          desc: 'Patches are sanded flush and spot-primed so they do not flash through the finish. Stained areas get a stain-blocking primer first.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces. Trim goes last so the crisp lines are not touched by roller work.',
        },
        {
          title: 'Final walk and touch-up list',
          desc: 'Daylight and a flashlight at a low angle show roller marks and missed edges. The list is closed out before furniture goes back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Shrewsbury Room Types',
      intro: 'A guide to matching finish to room, since the wrong sheen is a common regret.',
      columns: ['Room or surface', 'Common sheen', 'Why it fits', 'Watch out for'],
      rows: [
        ['Ceilings in 1970s-80s houses', 'Flat', 'Hides texture and minor surface flaws', 'Flat ceilings in steamy baths can stain; use a moisture-rated product there'],
        ['Hallways and stairwells', 'Eggshell or satin', 'Wipes clean after years of hands and bags', 'Higher sheens exaggerate wall imperfections'],
        ['Kitchen and bath walls', 'Satin', 'Tolerates cleaning and humidity', 'Poor prep under satin will show through as shiny patches'],
        ['Trim and doors', 'Semi-gloss', 'Hard, cleanable surface that sets off wall color', 'Gloss highlights every dent, so sanding comes first'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Shrewsbury Year',
      items: [
        {
          title: 'Interior winter: sealed windows',
          text: 'Closed windows mean slower drying and stronger odors. Low-odor products and a plan for running fans help. Good time for rooms you can empty without disrupting the household.',
        },
        {
          title: 'Interior spring: snowmelt humidity',
          text: 'Humidity rises with snowmelt. Wait for walls above bathrooms and in basements to settle before painting, and look for fresh stains that tell you about a roof or gutter leak.',
        },
        {
          title: 'Interior summer: lake dew point',
          text: 'Open windows speed drying, but humid days near the lake can leave paint tacky. Watch dew point more than temperature.',
        },
        {
          title: 'Interior fall: pre-holiday repaints',
          text: 'Mild and dry days make this a steady season for whole-house repaints before the holidays bring people in.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before Anyone Paints Inside Your Shrewsbury Home',
      items: [
        'Was the house built before 1978, and if so, is the painter certified for lead-safe work under the rule above?',
        'Which surfaces are plaster, which are drywall, and how will each be prepared?',
        'How will furniture, floors and stairs be protected, and who moves what?',
        'Are there water stains or peeling spots, and has the cause been found first?',
        'Which sheen goes on which surface, and are samples on the wall in daylight?',
        'Will trim be sanded and primed or just recoated?',
        'What does the proposal say about patching, caulking and number of coats?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is my Shrewsbury house old enough to need lead-safe painting practices?',
      a: 'The federal cutoff is 1978. EPA says about three-quarters of U.S. homes built before then still contain some lead-based paint. A large share of Shrewsbury housing predates that, including the older lake-side houses and the postwar capes and ranches. If yours does, the paid work of sanding, scraping or disturbing painted surfaces falls under the rule, so ask any painter whether their firm is certified.',
    },
    {
      q: 'Do I have to move out while the rooms are painted?',
      a: 'Usually not. Most occupied homes are painted a few rooms at a time, with plastic and drop cloths separating work areas. Low-odor products and open windows make living there practical. If the job involves lead-safe containment or children or anyone with breathing issues are in the home, it is worth asking about leaving the work area sealed off.',
    },
    {
      q: 'Why does the paint in my lakeside bathroom keep peeling?',
      a: 'Usually moisture, not paint quality. Steam from showers lands on a ceiling that has no exhaust fan, or a fan that vents into the attic instead of outside. A mildew-resistant coating helps, but a working fan that vents outdoors is what actually stops the cycle.',
    },
    {
      q: 'Can plaster cracks in an older Shrewsbury house just be painted over?',
      a: 'They can be patched, but hairline cracks in old plaster often reopen with the seasons. A fiber tape or flexible patching compound plus primer slows that down. Cracks that keep widening or show water stains suggest a structural or leak problem that paint will not solve.',
    },
    {
      q: 'What finish should I use in a house built in the late 1970s with textured ceilings?',
      a: 'Flat on ceilings is the usual choice because it hides texture and small flaws. Walls in living areas often get eggshell or satin for washability, and trim gets semi-gloss. Textured ceilings should be sprayed or rolled with a thick-nap roller to reach the valleys.',
    },
    {
      q: 'How do I pick colors when my house has both old and newer sections?',
      a: 'Let the architecture guide it. A common approach is one main wall color through connected spaces and a consistent trim white, then bolder color in closed rooms. Test large samples on the wall and look at them in morning and evening light before committing.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Shrewsbury',
      href: '/shrewsbury/cabinet-refinishing',
      note: 'If the kitchen is part of the repaint, cabinets are worth planning together with the walls.',
    },
    {
      label: 'Exterior painting in Shrewsbury',
      href: '/shrewsbury/exterior-painting',
      note: 'Siding, trim and the lake-side exposure that interiors never see.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A fuller look at what pre-1978 paint means for any renovation.',
    },
    {
      label: 'Interior painting in Westborough',
      href: '/westborough/interior-painting',
      note: 'The next town east, with a newer mix of planned communities.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe the rooms and the age of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'shrewsbury/exterior-painting',
  title: 'Exterior House Painting in Shrewsbury, MA',
  description:
    'Exterior painting in Shrewsbury MA: lake-side humidity, wood and vinyl-era siding, trim rot, freeze-thaw, and the short Central Massachusetts paint season.',
  h1: 'Exterior Painting Near Lake Quinsigamond and Across Shrewsbury',
  lede:
    'Siding, trim, porches and doors, prepared for damp lake air, winter freeze-thaw and a paint season that opens late and closes early.',
  intro: [
    'An exterior paint job in Shrewsbury is shaped by two things you cannot change: the weather of Central Massachusetts and where your lot sits. The town borders Lake Quinsigamond on its western side, a body of water that has pulled summer visitors and rowing crews since 1857, and houses near it live with shade, evening dampness and slow drying on north-facing walls. Hill lots toward the center take more wind and direct sun, which wears paint in a different way.',
    'The age of the house matters just as much. Shrewsbury has a block of pre-1940s homes, a large share of 1950s through 1980s houses, and newer construction. Older wood siding and trim carry many coats of paint and, possibly, lead. Newer houses often have fiber cement, composite or vinyl that needs a different plan. Here is how a careful exterior job handles each.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Weathers a Shrewsbury Exterior Fastest',
      intro: 'Where paint fails first usually tells you why.',
      items: [
        {
          title: 'North walls and shaded corners',
          text: 'Slow drying lets mildew and algae establish on siding that rarely sees sun. These faces need a wash and a mildewcide step before any new coat goes on.',
        },
        {
          title: 'South and west faces',
          text: 'Direct sun bakes paint, causing chalking and fading, and opens hairline cracks in older oil-based layers. Color choice matters here: very dark tones on a south wall age faster.',
        },
        {
          title: 'Bottom courses and trim near the ground',
          text: 'Splash-back from rain and snowmelt keeps lower boards wet. Soft wood there should be probed with a screwdriver before it is painted, not after.',
        },
        {
          title: 'Window sills and door thresholds',
          text: 'Horizontal wood surfaces hold water. Failed caulk and bare end grain are the usual entry points for rot, and they are worth fixing before painting.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Siding: Wood, Vinyl, Fiber Cement and Aluminum',
      paragraphs: [
        'Wood clapboard and shingles on older Shrewsbury houses are the most demanding surface and the most rewarding when done right. Loose paint is scraped, bare wood is primed the same day it is exposed, and joints and nail heads are caulked and filled. If the house predates 1978, the scraping method matters: the federal rule requires lead-safe work practices from certified firms for paid work on those surfaces.',
        'Many 1960s through 1980s houses wear aluminum or vinyl siding. Vinyl is generally not repainted except in specific cases, and the color range is limited to light-to-medium tones because dark paint can make the panels heat and warp. Aluminum can be cleaned and painted with the right primer, which can be a cost-effective refresh. The trim around windows and doors, however, is often still wood or capped and needs its own treatment.',
        'Newer homes may have fiber cement or engineered wood. These take paint well, but cut edges and any field-cut ends need priming and caulk at the joints, and the manufacturer may require a specific coating system. A painter should ask what the siding is rather than assume.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Shrewsbury Exterior Paint Calendar',
      intro: 'Exterior paint has temperature and dryness requirements, and the window in Central Massachusetts is limited.',
      items: [
        {
          title: 'Exterior start: May wall dryness',
          text: 'Once nights stay above the product minimum and the walls have dried from snowmelt, work can start. Rain delays are common in May.',
        },
        {
          title: 'Exterior June: morning lake dampness',
          text: 'Long days and steady temperatures. Dew point still matters near the lake, where morning dampness can delay the first coat.',
        },
        {
          title: 'Exterior peak: August into September',
          text: 'Often the most dependable stretch: dry air, mild nights and enough daylight for full coats. It also gives new paint time to cure before winter.',
        },
        {
          title: 'Exterior off-season: planning only',
          text: 'Cold nights and short days end most exterior painting. Use the time for inspections, color decisions and scheduling.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Pressure Wash to Final Caulk Line on a Shrewsbury Exterior',
      steps: [
        {
          title: 'Inspect and mark rot',
          desc: 'Probe trim, sills and the bottom of corner boards. Mark what needs replacement or wood filler so it is handled before any paint goes on.',
        },
        {
          title: 'Wash the whole house',
          desc: 'A low-pressure wash with a mildew treatment clears chalk, pollen and algae. High pressure can drive water behind clapboards and is worth avoiding.',
        },
        {
          title: 'Scrape, sand and set up lead-safe control if required',
          desc: 'Loose paint comes off by hand or with controlled tools. On pre-1978 homes, plastic sheeting under the work area and cleanup are part of the required practice.',
        },
        {
          title: 'Prime bare wood and repair spots',
          desc: 'Spot priming on every bare patch the same day. Gaps are caulked with a paintable exterior sealant, not interior caulk.',
        },
        {
          title: 'Two finish coats and clean lines',
          desc: 'Brush and back-roll or spray and back-brush so paint works into the surface. Trim, doors and shutters are done last for crisp edges.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint Systems by Exposure on a Shrewsbury Lot',
      columns: ['Exposure', 'Typical problem', 'What to ask for', 'Trade-off'],
      rows: [
        ['Lake-side, shaded', 'Mildew and slow drying', 'Mildew-resistant finish and a pre-wash', 'May need a recoat sooner on persistently damp faces'],
        ['Open hill lot', 'Wind-driven rain and sun fade', 'High-quality exterior acrylic with UV resistance', 'Darker colors fade faster'],
        ['Older wood siding', 'Many layers, some failing', 'Full scrape, prime and two coats', 'More prep time but better adhesion'],
        ['Aluminum or fiber cement', 'Chalking or edge exposure', 'Bonding primer and a flexible topcoat', 'Needs a system matched to the substrate'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Around Questions for Your Own Shrewsbury Exterior',
      intro: 'Bring this list outside before you invite anyone to bid.',
      items: [
        'Where does the paint peel first, and is that spot near a gutter, downspout or shaded wall?',
        'Does a screwdriver sink into trim or sills when you press it?',
        'Is the siding wood, aluminum, vinyl, fiber cement or a mix?',
        'Was the house built before 1978, and has the painter confirmed lead-safe certification?',
        'Is caulk cracked or missing at corners, windows and trim joints?',
        'Which sides get the most sun and which stay damp?',
        'What is the plan if rain delays the schedule mid-job?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Shrewsbury?',
      a: 'Late spring through early fall, when daytime temperatures and overnight lows are within the product range and walls are dry. Late summer into early fall is often the steadiest because air is drier and the paint has time to cure before cold weather arrives.',
    },
    {
      q: 'Does living near Lake Quinsigamond change how a house should be painted?',
      a: 'It can. Ambient moisture and shade on north-facing walls encourage mildew and slow drying. A thorough wash with a mildew treatment, a mildew-resistant finish and patience on morning-dew days all help. Gutters and downspouts that move roof water away from the walls matter too.',
    },
    {
      q: 'Can vinyl siding on my 1980s Shrewsbury house be painted?',
      a: 'Sometimes, but it is not routine. Vinyl can warp if painted with a dark color because it absorbs heat, so only light-to-medium shades within the manufacturer limits are used. Many owners clean the vinyl and paint only the trim, doors and shutters instead.',
    },
    {
      q: 'How do I know if my older house has lead paint outside?',
      a: 'If it was built before 1978, assume it might. A test kit or lab test can confirm. Whether or not it tests positive, federal rules require certified firms and lead-safe practices for paid work that disturbs painted surfaces in those homes, so ask the painter about certification up front.',
    },
    {
      q: 'Should rotted trim be replaced or can it be filled and painted?',
      a: 'Small soft spots can be dug out and filled with an exterior wood hardener and filler. Boards that are soft through, split at the end grain or repeatedly wet usually need replacement. Painting over rot only hides it for a season.',
    },
    {
      q: 'Why did my paint fail after only a few years?',
      a: 'The usual causes are skipped prep, painting damp wood, no primer on bare spots, or paint applied outside the temperature range. Water getting behind the paint from failed caulk, missing flashing or a dripping gutter is also common. The proposal should describe the prep steps in writing.',
    },
  ],
  links: [
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product types compare in freeze-thaw and humidity.',
    },
    {
      label: 'Interior painting in Shrewsbury',
      href: '/shrewsbury/interior-painting',
      note: 'The inside half of a whole-house repaint.',
    },
    {
      label: 'Exterior painting in Grafton',
      href: '/grafton/exterior-painting',
      note: 'The next town south-east, with its own mix of older village houses.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'Across Lake Quinsigamond, with a stock of triple-deckers and older homes.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Describe the siding and send photos through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'shrewsbury/cabinet-refinishing',
  title: 'Cabinet Refinishing in Shrewsbury, MA Kitchens',
  description:
    'Cabinet refinishing in Shrewsbury MA: 1970s-80s oak and laminate, postwar wood boxes, and when refinishing beats replacing the kitchen.',
  h1: 'Kitchen Cabinet Refinishing for Shrewsbury Homes',
  lede:
    'Repainting or refinishing the cabinets you already have, matched to the kitchens that Shrewsbury houses actually contain.',
  intro: [
    'With a median build year around 1979, a lot of Shrewsbury kitchens still have their original cabinet boxes. Many are solid and well built, with face frames and plywood or particleboard sides that outlast their finish by decades. What has aged is the surface: yellowed varnish, worn edges around handles, and a style that no longer matches the rest of the house.',
    'That is the case for refinishing. If the layout works and the boxes are sound, changing the finish and hardware can transform a kitchen without tearing out counters, plumbing or flooring. This page covers what the work involves, which Shrewsbury kitchens suit it, and when replacement is the better answer.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Decision Table for Shrewsbury Kitchens',
      intro: 'The right answer depends on the boxes and the layout, not just the doors.',
      columns: ['Situation', 'Refinishing fits when', 'Replacement fits when', 'Why'],
      rows: [
        ['1980s oak with a good layout', 'Boxes are square and doors close', 'You want to move appliances or add an island', 'Paint changes the look; only replacement changes the footprint'],
        ['Postwar wood cabinets', 'Solid wood doors and face frames', 'Boxes are water-damaged or sagging', 'Old solid wood often takes a finish better than new particleboard'],
        ['Laminate or thermofoil doors', 'Surface is intact and bonded', 'Foil is peeling in large sheets', 'Peeling thermofoil needs removal or new doors first'],
        ['Water damage near the sink', 'Damage is limited to a door or two', 'Floor of the sink base is swollen', 'Swollen particleboard does not hold paint or hardware'],
      ],
    },
    {
      kind: 'prose',
      heading: 'The Kitchens Behind the Doors in a Town Like Shrewsbury',
      paragraphs: [
        'The 1970s and 1980s kitchen is usually an L or U shape with oak or birch cabinets, a raised-panel or flat-slab door and a soffit above the uppers. The wood grain on oak is deep and open, so a painted finish needs a grain filler or the texture will show through. Some owners like that texture; others want a smooth modern look and should ask for the filling step.',
        'Postwar capes and ranches tend to have smaller kitchens with painted wood cabinets that have been repainted several times. The buildup of paint rounds over the door edges and fills the hinge mortises. Stripping can be necessary when the layers are cracking, and in a pre-1978 house the dust-control rules for lead-safe work apply to that stripping.',
        'Newer builds and condominiums often have thermofoil or melamine doors on particleboard. These can be painted with the right bonding primer, but results depend on the surface condition, so a test door is worthwhile.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Door Numbers to Final Hinges: The Shrewsbury Cabinet Sequence',
      intro: 'Kitchens are used daily, so the process is designed to keep the disruption short.',
      steps: [
        {
          title: 'Number, remove and label',
          desc: 'Doors, drawer fronts and hardware come off in order and are labeled so every piece returns to its original opening.',
        },
        {
          title: 'Degrease and sand',
          desc: 'Years of cooking residue stop paint from bonding. A degreaser comes first, then sanding to scuff the old finish.',
        },
        {
          title: 'Fill, repair and prime',
          desc: 'Holes from old hardware are filled, dings repaired and a bonding primer applied that suits the substrate, whether solid wood, laminate or foil.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'A sprayed finish gives the smoothest surface; brushing works for touch-up and details. Cure time between coats matters for durability.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'New or reused hinges are fitted, doors aligned and bumpers added so the paint is not chipped on the first day.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Choices That Set Refinish Durability in an Older Kitchen',
      items: [
        {
          title: 'Prep around the stove and sink',
          text: 'Grease and moisture are the two things that make paint fail first. Cabinets next to the range and under the sink need the most careful cleaning.',
        },
        {
          title: 'Hardware choices',
          text: 'Changing knob and pull sizes means filling and redrilling. Reusing the existing hole pattern avoids that and keeps edges cleaner.',
        },
        {
          title: 'Product type',
          text: 'Cabinet-grade enamels cure harder than wall paint. A conversion varnish or waterborne urethane finish resists wear better than a standard latex.',
        },
        {
          title: 'Interior of the boxes',
          text: 'Most jobs paint only the visible faces. If you want the inside painted too, say so at the start, because it affects scheduling and shelf contents.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire Anyone to Refinish Your Cabinets',
      items: [
        'Are the cabinet boxes square, solid and free of swelling or water damage?',
        'Is the layout what you want to live with for years?',
        'Are the doors solid wood, veneer, laminate or thermofoil?',
        'Will the finish be sprayed or brushed, and where will doors be sprayed?',
        'Is the primer designed for your specific surface?',
        'How many coats are planned and how long between them?',
        'Is the house pre-1978, and if so, how will stripping dust be controlled?',
        'What is the plan for cooking while doors are off?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Refinish Around a Shrewsbury Household',
      items: [
        {
          title: 'Kitchen in winter: sealed room',
          text: 'Closed windows slow ventilation and drying. Fans and a heated work area help, and finished doors should cure fully before hanging.',
        },
        {
          title: 'Kitchen in spring: humidity creep',
          text: 'A natural moment to refresh before summer gatherings. Humidity can rise, so watch dry times.',
        },
        {
          title: 'Kitchen in summer: cooler mornings',
          text: 'Open windows aid airflow, but humidity near the lake can slow curing. Cooler mornings are better for coating.',
        },
        {
          title: 'Kitchen in fall: ahead of cooking season',
          text: 'Stable, dry days and a reason to finish before holiday cooking.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak cabinets from the 1980s be painted without the grain showing?',
      a: 'Yes, with a grain-filling step. Oak has an open grain that telegraphs through paint unless it is filled with a pore filler or a high-build primer and sanded smooth. Some owners prefer the visible texture, so decide before work starts.',
    },
    {
      q: 'How many days will my kitchen doors be gone during a refinish?',
      a: 'It varies with the finish system and the number of doors. Doors often leave for several days so coats can dry and cure, while the boxes are done in place. Ask for the plan and a temporary setup if you need to keep cooking.',
    },
    {
      q: 'Is refinishing really cheaper than replacing cabinets?',
      a: 'In general, refinishing avoids demolition, new boxes and countertop disturbance, so it usually costs a fraction of replacement. It only makes sense if the boxes are sound and you like the layout. Get both options priced if you are unsure.',
    },
    {
      q: 'Do refinished kitchen cabinets chip near the handles?',
      a: 'All painted cabinets can chip at edges that take heavy use. A well-prepped surface with a hard cabinet-grade finish and full cure time resists it far better than a quick coat of wall paint. Bumpers and soft-close hinges help.',
    },
    {
      q: 'Can laminate or thermofoil cabinets be refinished?',
      a: 'If the surface is intact and well bonded, a bonding primer can allow painting. Peeling or bubbling thermofoil usually has to be removed or the doors replaced first, because paint will not stay on a loose surface.',
    },
    {
      q: 'What about lead paint on postwar painted cabinets?',
      a: 'A cabinet in a house built before 1978 could have lead in an old layer. Federal rules require certified firms and lead-safe practices for paid work that disturbs those surfaces, so sanding or stripping should follow those rules.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper comparison of both paths.',
    },
    {
      label: 'Interior painting in Shrewsbury',
      href: '/shrewsbury/interior-painting',
      note: 'Walls and trim to go with new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Northborough',
      href: '/northborough/cabinet-refinishing',
      note: 'The neighboring town to the north-east.',
    },
    {
      label: 'Cabinet refinishing in Auburn',
      href: '/auburn/cabinet-refinishing',
      note: 'South of Worcester, with a similar mid-century stock.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of the kitchen through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'shrewsbury/commercial-painting',
  title: 'Commercial Painting in Shrewsbury, MA Businesses',
  description:
    'Commercial painting in Shrewsbury MA for offices, retail, restaurants and apartments: after-hours scheduling and occupied-space planning.',
  h1: 'Commercial Painting for Shrewsbury Offices, Shops and Multifamily Buildings',
  lede:
    'Repainting working spaces without shutting the business, planned around opening hours, tenants and the building you actually have.',
  intro: [
    'Shrewsbury sits on Route 9 and Route 20, between Worcester and the Interstate 290 and Route 495 corridors, and its commercial life shows it: strip plazas, medical and professional offices, restaurants, and apartment and condominium buildings alongside the older town center. About 28% of housing units in the town are rented, which also means a steady need for multifamily common areas and unit turnovers.',
    'Painting a business is a scheduling problem as much as a color problem. A dentist cannot lose a day of appointments, a restaurant cannot close for a week and a landlord needs units back on the market. This page covers how commercial painting is planned for occupied spaces and what a property manager or business owner in Shrewsbury should settle before the work starts.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types Along Route 9, Route 20 and the Town Center',
      items: [
        {
          title: 'Strip plazas and small retail',
          text: 'Storefronts share walls and often share a landlord. Painting exteriors, canopies and interior sales floors needs coordination between tenants so one schedule does not block another.',
        },
        {
          title: 'Medical and professional offices',
          text: 'Waiting rooms, exam rooms and corridors have to stay clean and quiet. Low-odor coatings and short, staged work areas keep patients comfortable.',
        },
        {
          title: 'Dining rooms and kitchens',
          text: 'Kitchens and dining rooms need washable, moisture-tolerant finishes. Work is usually done on closed days or overnight with ventilation planned.',
        },
        {
          title: 'Apartments and condominium common areas',
          text: 'Hallways, stairwells and lobbies take constant traffic. Unit turnovers are typically fast, and common area work is staged floor by floor.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Staging an After-Hours Paint Job in an Open Shrewsbury Business',
      intro: 'The work order matters because the business is still using the space around it.',
      steps: [
        {
          title: 'Walk the site during business hours',
          desc: 'See the traffic, the busy times and the surfaces. Note deliveries, cleaning crews and any areas that cannot be disturbed.',
        },
        {
          title: 'Agree on zones and a calendar',
          desc: 'Split the space into zones and schedule each for a night, a weekend or a closed day. Everyone knows what is off limits and when.',
        },
        {
          title: 'Protect equipment and finishes',
          desc: 'Counters, registers, medical equipment, signage and flooring are covered or moved. Dust barriers separate active areas.',
        },
        {
          title: 'Paint with ventilation in mind',
          desc: 'Low-odor products and fans reduce smell so the space is usable the next morning.',
        },
        {
          title: 'Walk the finished zone before reopening',
          desc: 'Check lines, touch-ups and cleanup, then reopen. Punch-list items are closed before the next zone starts.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices for Different Commercial Surfaces',
      columns: ['Surface', 'Typical coating', 'Reason', 'Consideration'],
      rows: [
        ['Office walls', 'Low-VOC acrylic, eggshell', 'Low odor and washable', 'Touch-up paint should be kept for later repairs'],
        ['Restaurant kitchens', 'Moisture-tolerant epoxy or washable enamel', 'Cleaning and humidity resistance', 'Needs full cure before food prep resumes'],
        ['Retail exterior and canopy', 'Exterior acrylic on prepared metal or masonry', 'Weather and sun exposure', 'Prep of rust and old paint decides longevity'],
        ['Multifamily corridors', 'Scuff-resistant satin', 'High traffic and frequent cleaning', 'Corners and elevator doors may need a tougher finish'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager or Owner Should Settle in Writing',
      items: [
        'Which areas are included, and what is the sequence of zones?',
        'What hours will the crew work, and how is noise or odor limited?',
        'Who moves furniture and equipment, and who is responsible for it?',
        'Which product is specified for each surface and how many coats?',
        'How will tenants or customers be notified and routes kept safe?',
        'For buildings built before 1978, is the firm certified for lead-safe work in the covered cases?',
        'What is the cleanup plan and the final walk-through process?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Rules for Pre-1978 Rentals and Childcare Space',
      intro:
        'The federal rule is broader for landlords than for owners painting their own home, which matters in a town with a sizeable rental share.',
      permit: RRP_RENTAL,
    },
    {
      kind: 'prose',
      heading: 'Painting Around a Lake-Town Customer Calendar',
      paragraphs: [
        'Shrewsbury has seasonal rhythms that affect commercial scheduling. Lake Quinsigamond brings recreational traffic in warm months, and businesses that serve it, such as restaurants, may be busiest in summer and quietest in late winter. Retail near the main roads has its own holiday peak. Scheduling a repaint in a slow stretch reduces disruption and lets work run longer per visit.',
        'Exterior commercial work follows the weather like any other. Canopies, storefront trim, metal railings and loading docks need dry days and temperatures within the coating range, so spring through early fall is the normal window. Interior work can run through winter, which makes it a useful off-season project for a business that wants a refresh without a summer closure.',
        'Landlords and managers often paint on a rolling schedule: common areas one year, exterior the next, units at turnover. A standing relationship with a painter who knows the buildings and has color records saves repeating the same decisions each time.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Shrewsbury office stay open while it is being painted?',
      a: 'Usually yes, with planning. Work can be split into zones and done after hours or on weekends, with dust barriers and low-odor products so staff and customers are not disrupted. A walk-through helps identify the best sequence.',
    },
    {
      q: 'What paint is best for a restaurant dining room and kitchen?',
      a: 'Dining areas generally take a washable satin or eggshell. Kitchens call for moisture-tolerant, cleanable coatings, sometimes epoxy on lower walls. The finish should fully cure before food prep resumes, so scheduling around a closed day matters.',
    },
    {
      q: 'How do landlords handle painting between tenants?',
      a: 'Most schedule a standard unit turnover scope: patch, prime where needed and repaint walls and trim in a neutral color. A consistent color and sheen across units makes touch-ups simpler later.',
    },
    {
      q: 'Does the federal lead rule reach my Shrewsbury office or plaza?',
      a: 'The federal rule covers pre-1978 homes, childcare facilities and preschools, and it covers rental housing. A pre-1978 office does not fall under it in the same way, but a childcare space or rental apartment does, so confirm which category your building is in.',
    },
    {
      q: 'Can a strip plaza coordinate exterior painting across several tenants?',
      a: 'Yes, and it is usually done by the landlord for consistency. A single scope covering fascia, canopies and shared surfaces, with a schedule shared with tenants, avoids mismatched colors and repeated mobilization.',
    },
    {
      q: 'When should a Shrewsbury business schedule exterior repainting?',
      a: 'Late spring through early fall, when dry weather and moderate temperatures allow proper adhesion. Scheduling early in that window leaves room for rain delays.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling tips for occupied spaces.',
    },
    {
      label: 'Exterior painting in Shrewsbury',
      href: '/shrewsbury/exterior-painting',
      note: 'The exterior side for storefronts and apartment buildings.',
    },
    {
      label: 'Commercial painting in Westborough',
      href: '/westborough/commercial-painting',
      note: 'Office parks and a tech corridor along the same highway system.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The larger city across the lake, with a wider range of building types.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and the hours it must stay open.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'shrewsbury',
  title: 'Painting Contractor in Shrewsbury, MA',
  description:
    'Painting in Shrewsbury MA: interior, exterior, cabinet and commercial work, explained for lake-side houses, 1979-era homes and local businesses.',
  h1: 'Painting in Shrewsbury, Massachusetts: What Homes and Businesses Need',
  lede:
    'A town guide to interior, exterior, cabinet and commercial painting, built around how Shrewsbury was actually developed.',
  intro: [
    'Shrewsbury was incorporated in 1727, but the town you see today was shaped later. It did not turn into a mill town. Its growth came from being close to Worcester and from the people who came to Lake Quinsigamond, where competitive rowing began in 1857 and summer resort life followed. Streetcar lines then carried single-family housing outward, and postwar and 1970s-80s subdivisions filled in much of the rest.',
    'The numbers back that up: the median home in ZIP 01545 dates to about 1979, roughly 11.5% of homes predate the 1940s, and about 72% of units are owner-occupied. Painting needs follow from that mix. Below is a map of the four services and where each fits in a Shrewsbury property.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, and Which Shrewsbury Property Needs Which',
      items: [
        {
          title: 'Interior painting for the late-1970s house',
          text: 'Walls, ceilings and trim in the capes, splits and colonials that make up most of town, with lead-safe prep where the house is older than 1978.',
        },
        {
          title: 'Exterior painting for lake-side and hill lots',
          text: 'Wash, scrape, prime and paint, with attention to damp shaded walls near Lake Quinsigamond and sun-worn faces elsewhere.',
        },
        {
          title: 'Cabinet refinishing for original kitchens',
          text: 'Oak and painted boxes that still work but look dated, refinished instead of torn out.',
        },
        {
          title: 'Commercial painting for occupied buildings',
          text: 'Offices, plazas, restaurants and apartment common areas, scheduled around business hours.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How Shrewsbury Grew, and Why Your Walls Look the Way They Do',
      paragraphs: [
        'The older core around Shrewsbury Center and the lake shoreline holds the houses built before the 1940s. Those are the properties with layered paint, plaster walls and wood windows, and the ones where lead-safe rules most often matter. Some began as lake-side summer places and were later converted to year-round homes, which explains porches that were closed in and rooms with mixed construction.',
        'Postwar development brought capes and ranches, and the 1970s and 1980s added the splits and colonials around which the median sits. These houses are mostly drywall inside with aluminum, vinyl or wood outside, and they reached an age where the original paint, varnish and caulk are all due.',
        'Newer construction and condominiums round out the picture. They rarely need repainting for failure, but owners repaint for color, for resale and for the wear that families and tenants cause.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule Every Pre-1978 Shrewsbury Owner or Landlord Should Know',
      intro: 'It is the main regulation touching painting in town that could be verified from an official source.',
      permit: RRP_TOWN,
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month for the Right Shrewsbury Job',
      items: [
        {
          title: 'Hub: indoor jobs, January to March',
          text: 'Interior rooms, cabinets and commercial interiors, with fans and low-odor products.',
        },
        {
          title: 'Hub: exteriors open in late May',
          text: 'Exterior work begins once walls are dry; watch dew near the lake.',
        },
        {
          title: 'Hub: August exterior peak',
          text: 'Peak for exteriors: dry air and enough time for paint to cure before cold weather.',
        },
        {
          title: 'Hub: October touch-ups and interiors',
          text: 'Last exterior touch-ups and a good time for whole-house interiors before the holidays.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Get a Useful Painting Estimate for a Shrewsbury Property',
      steps: [
        {
          title: 'Note the age and the surfaces',
          desc: 'Write down the build year, siding type and the rooms involved so the estimate matches the job.',
        },
        {
          title: 'Photograph problems',
          desc: 'Peeling areas, stains and damaged trim help scope the prep.',
        },
        {
          title: 'Ask about prep in writing',
          desc: 'Scraping, priming, patching and caulking should be listed, along with how many coats.',
        },
        {
          title: 'Confirm lead-safe certification if needed',
          desc: 'For pre-1978 homes and rentals, ask the painter directly.',
        },
        {
          title: 'Compare scope, not just total',
          desc: 'Two estimates that look alike may cover very different amounts of prep.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Quick Self-Check for Any Shrewsbury Owner',
      items: [
        'Do you know the year your house was built?',
        'Is there peeling, bubbling or chalky paint outside, especially on shaded walls?',
        'Are there brown stains on ceilings or around windows?',
        'Are your cabinets structurally sound but dated?',
        'Do you manage a rental or commercial space with occupied hours to protect?',
        'Have you looked at a sample color in daylight?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting work does a typical Shrewsbury home need?',
      a: 'Most homes need interior repaints on a ten-year-ish rhythm, exterior repaints on the siding and trim as paint fails, and occasional cabinet refreshes. Houses near the lake may need exterior attention more often because of dampness.',
    },
    {
      q: 'Where can I request a painting estimate in Shrewsbury?',
      a: 'Use the online estimate form on this site, describe the property, and attach photos if you can. The site is form and chat only, so everything is handled in writing.',
    },
    {
      q: 'Is Shrewsbury housing mostly old or new?',
      a: 'Mixed. The median home in ZIP 01545 was built around 1979, about 11.5% predate the 1940s, and newer construction and condos make up a share too. That is why a one-size painting plan does not work here.',
    },
    {
      q: 'Does living near Lake Quinsigamond affect painting?',
      a: 'Yes, mostly through moisture, shade and slow drying. Exteriors near the water benefit from a wash with mildew treatment and a resistant finish, and bathrooms need ventilation.',
    },
    {
      q: 'Are there local Shrewsbury rules on exterior paint colors?',
      a: 'No local rule could be verified from an official source for this page, so confirm with the town for your specific address, especially if you own an older property or belong to a homeowner association.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Shrewsbury',
      href: '/shrewsbury/interior-painting',
      note: 'Rooms, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Shrewsbury',
      href: '/shrewsbury/exterior-painting',
      note: 'Siding, trim and lake-side exposure.',
    },
    {
      label: 'Cabinet refinishing in Shrewsbury',
      href: '/shrewsbury/cabinet-refinishing',
      note: 'Refinish or replace in original kitchens.',
    },
    {
      label: 'Commercial painting in Shrewsbury',
      href: '/shrewsbury/commercial-painting',
      note: 'Occupied-space scheduling for businesses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to reach us.',
    },
  ],
};

export const shrewsburyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const shrewsburyHub: LocalPage = hub;
