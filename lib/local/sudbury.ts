import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SUDBURY, MA.
 *
 * Sources actually opened:
 *  - Town of Sudbury Historic Districts Commission FAQ 6, "What does HDC have
 *    jurisdiction over?" and FAQ 7, "What does visible from a public way mean?"
 *    (sudbury.ma.us/historicdistricts), plus the commission's FAQ 1 and the
 *    page footer naming the four districts under Chapter 40 of the Acts of 1963
 *  - EPA, Renovation, Repair and Painting Program page (epa.gov/lead)
 *  - Wikipedia, "Sudbury, Massachusetts" (1-acre zoning, 1970s-80s colonials and
 *    large capes, Route 20 as the commercial thoroughfare, Hop Brook corridor,
 *    Nobscot Hill, Great Meadows refuge, Mass Central Rail Trail)
 *  - Housing figures from search summaries of Point2 (median year built 1976,
 *    about 5.7% pre-1940, about 84% detached single-family) and TopHap
 *    (median 1971); sources differ, so the prose gives a range
 *  - lib/data.ts: common styles Colonial, Georgian, custom estates, antique farmhouses
 */

const HDC: PermitFact = {
  authority: 'Sudbury Historic Districts Commission',
  sourceUrl: 'https://sudbury.ma.us/historicdistricts/faq/6-what-does-hdc-have-jurisdiction-over/',
  sourceLabel: 'sudbury.ma.us — Historic Districts Commission FAQ',
  rules: [
    'Sudbury has four local historic districts, the Town Center, the Wayside Inn District, the King Philip District and the George Pitts Tavern District, regulated under Chapter 40 of the Acts of 1963.',
    'Inside a district, changes to any structure that can be seen from a public way need a Certificate of Appropriateness from the Commission, and the town’s own list includes paint color, windows, roofs, fences, walkways, driveways, front steps and lighting.',
    'The Commission says that painting a house white does not need approval, and that routine repairs and like-for-like changes, such as a new roof in the same color and style, do not have to come before it.',
    'Its policy on visibility is that if any part of a structure can be seen from a public way at any time of year, including winter with the leaves down, a certificate is needed for changes to that part.',
  ],
};

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead Renovation, Repair and Painting Program',
  rules: [
    'The federal government banned lead-based paint in homes in 1978, and EPA estimates that about three-quarters of U.S. homes built before then still contain some.',
    'The RRP Rule requires that anyone paid to disturb painted surfaces in a pre-1978 home, childcare facility or preschool be certified and use lead-safe work practices.',
    'In general the rule does not cover homeowners working on their own pre-1978 home, but it does apply to rental property and to landlords.',
    'Massachusetts is one of the states EPA lists as authorized to run its own RRP program, so the state’s requirements apply to work here.',
  ],
};

export const sudburyProfile: CityProfile = {
  slug: 'sudbury',
  county: 'Middlesex County',
  zips: ['01776'],
  areas: ['Sudbury Center (Town Center historic district)', 'South Sudbury', 'North Sudbury', 'Wayside Inn District', 'King Philip District', 'George Pitts Tavern District'],
  housing:
    'Sudbury is overwhelmingly single-family: about 84% of its housing units are detached houses. Town-wide medians for the year built land between 1971 and 1976 depending on the source, and the town’s one-acre zoning let developers fill the 1970s and 1980s with large colonials and big capes on wooded lots. Roughly 5 to 6% of homes predate 1940, and those are the antique farmhouses and center-village houses that sit in or near the four local historic districts.',
  ground:
    'About 1% of the town is water, but a great deal more is wetland: the northern half of town and the Hop Brook corridor, which runs from the Wayside Inn area in the southwest through the King Philip District to the Sudbury River at the Wayland line, were kept as open space. Houses on wooded one-acre lots get long stretches of shade, slow drying after rain and leaf litter on the north side, which favors mildew on siding and trim. Winters bring the usual hard New England freeze-thaw.',
  landmarks: [
    'Longfellow’s Wayside Inn area (Wayside Inn Historic District)',
    'Sudbury Center and the Town Center historic district',
    'King Philip Historic District',
    'George Pitts Tavern District',
    'Hop Brook corridor',
    'Great Meadows National Wildlife Refuge (Sudbury River)',
    'Nobscot Hill (high point on the Framingham line)',
    'Mass Central Rail Trail',
    'Flynn Building, 278 Old Sudbury Road',
  ],
  roads: ['Route 20 (Boston Post Road)', 'Old Sudbury Road'],
  permits: [HDC, RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'sudbury/interior-painting',
  title: 'Interior Painting in Sudbury, MA: Colonials & Capes',
  description:
    'Interior painting for Sudbury, MA homes: tall foyers, wide trim runs, 1970s-80s colonials, antique farmhouses, and lead-safe prep for pre-1978 walls.',
  h1: 'Interior Painting for Sudbury, Massachusetts Houses',
  lede:
    'Walls, ceilings and trim planned around the house you actually have in Sudbury: a big 1980s colonial, a wide Cape, or a farmhouse older than the town’s zoning.',
  intro: [
    'Sudbury is almost entirely single-family houses, and most of them went up after the town adopted one-acre zoning. Median build years in published data fall between 1971 and 1976, so the typical interior here is a large colonial or oversized Cape from the 1970s or 1980s: two-story foyers, long hallways, formal rooms that open onto each other, and a lot of trim. Painting one of these is less about the number of rooms than about the number of feet of casing, crown and stair rail and the height you have to reach.',
    'A smaller group of houses is far older. Around 5 to 6 percent of Sudbury’s homes predate 1940, and the farmhouses near Sudbury Center and the Wayside Inn area carry plaster, wide boards and many layers of oil paint. This page covers how interior painting differs between those two kinds of house, what the federal lead rule means for anything built before 1978, and what to settle before you request an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why a Sudbury Foyer Is Priced by Height, Not by Square Feet',
      paragraphs: [
        'Colonials built in the town’s one-acre era often have a two-story entry with a window high on the stairwell wall and a chandelier hanging in the middle. Painting that space means scaffold or tall ladder work, a safe way to reach the stair wall from the landing, and a plan for cutting a clean line against crown at twenty feet. It is a different job from a bedroom of the same floor area, and an estimate that treats them alike will be wrong in one direction or the other.',
        'The same houses tend to have long runs of white or off-white trim: raised-panel wainscot in the dining room, window and door casing in every room, built-in bookcases in a family room, and a staircase with balusters that each need cutting in. Trim sets the pace of the whole project. Walls go quickly once the trim is sanded, caulked and primed.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Surfaces We Plan For in 1970s and 1980s Sudbury Houses',
      intro:
        'Houses from the big building decades share a short list of surface problems. Spotting them early keeps surprises off the estimate.',
      items: [
        {
          title: 'Orange-peel and knockdown ceilings',
          text: 'Textured ceilings were common in this period. They hold dust, show roller marks if the sheen is wrong, and are hard to patch invisibly after a leak.',
        },
        {
          title: 'Wallpaper behind the border',
          text: 'Dining rooms, baths and entries often still carry paper, sometimes two layers. Removing it and sizing the wall afterward is a separate step from painting.',
        },
        {
          title: 'Dark stained wood paneling',
          text: 'Family-room and den paneling can be painted, but the grooves, the glossy factory finish and tannin bleed need a bonding primer and a stain-blocking coat first.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Walls and the Federal Lead-Safe Rule',
      intro:
        'With town-wide median build years in the early-to-mid 1970s, a large share of Sudbury houses sit on the old side of the 1978 line, so ask the age of your house before anyone sands.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'How a Whole-Floor Repaint Runs While You Live There',
      intro: 'A typical order of work for an occupied two-story house, from furniture to final walk-through.',
      steps: [
        {
          title: 'Room-by-room staging',
          desc: 'Furniture is gathered to the center and covered, floors are protected, and one room is finished before the next is disturbed, so you keep working bathrooms and a place to sit.',
        },
        {
          title: 'Repair and sand with dust control',
          desc: 'Nail pops, cracks and dings are filled, then sanded with the dust collected rather than spread through the return vents of a forced-air system.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Patched spots, stained ceilings, bare wood and glossy trim get the right primer. A uniform topcoat over unprimed repairs shows flashing in raking light.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top-down keeps drips off finished surfaces. Trim is last so the crisp edge is not damaged by roller work.',
        },
        {
          title: 'Walk the finished room in daylight',
          desc: 'Touch-ups are judged against window light, not a work lamp, since that is the light you will live in.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen for the Rooms in a Sudbury House',
      intro: 'The same color looks different in each finish. These are general guides, not rules.',
      columns: ['Room or surface', 'Sheen that usually works', 'Why'],
      rows: [
        ['Ceilings, including textured ones', 'Flat', 'Hides roller lines and texture shadows, and reduces glare from the foyer window.'],
        ['Living and dining walls', 'Matte or eggshell', 'Forgives older, slightly wavy walls while still wiping clean.'],
        ['Kitchen and baths', 'Satin', 'Handles steam and splashes better than flat paint.'],
        ['Casing, doors and stair rail', 'Semi-gloss or satin enamel', 'A harder film for hands and shoes. Semi-gloss shows every flaw, so prep matters more.'],
        ['Plaster in an antique farmhouse', 'Flat or matte', 'Light-reflecting finishes make old plaster ripples visible.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Know About Your Own Walls Before Asking for Prices',
      intro: 'Put these answers in the estimate form and the quote will track your real house.',
      items: [
        'Approximate year the house was built, and whether any rooms were added later.',
        'Ceiling height in the foyer and stairwell, and whether a chandelier or fixture hangs there.',
        'Which rooms have wallpaper, paneling or textured ceilings.',
        'Whether you want trim and doors repainted or only the walls.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Sudbury house was built in the 1970s. Does it have lead paint?',
      a: 'It might, because the federal ban on lead-based paint in homes came in 1978 and a house from the early 1970s falls on the older side. Houses from the late 1970s onward are less likely to be affected, but the date alone does not settle it. A paint contractor working on a pre-1978 house is expected to follow the EPA lead-safe rule, and a test kit or lab sample can answer the question for a specific surface.',
    },
    {
      q: 'How do you paint a two-story foyer without a mess on the stairs?',
      a: 'Stair treads and landings are covered first, and the high wall is reached with tall ladders or scaffolding set up on protected floors. Cutting the line at the ceiling happens before rolling so drips fall onto covered surfaces. If a chandelier hangs in the way, it is usually taped or lowered by an electrician rather than painted around.',
    },
    {
      q: 'Can I paint over the wood paneling in my family room?',
      a: 'Yes, in most cases. Glossy factory finishes need to be sanded and cleaned, and a bonding primer is applied so the topcoat grips. Dark stained paneling can bleed tannins through, so a stain-blocking primer is common. The grooves will still show, which many people like, and filling them is a separate and larger job.',
    },
    {
      q: 'Can we stay in the house while rooms are painted one at a time?',
      a: 'Usually not. Work is normally staged so one area is finished at a time, with dust containment and windows opened for ventilation. People with breathing sensitivities or small children sometimes choose to stay elsewhere during sanding or when an oil-based product is used on trim, and can ask about low-odor options.',
    },
    {
      q: 'Does interior painting in a Sudbury historic district need town approval?',
      a: 'The Historic Districts Commission’s jurisdiction is exterior work that is visible from a public way, so interior painting is not part of its review. If you also plan to change exterior color, windows or front steps on a district property, those are a separate matter.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'Siding, shade and the historic-district color rules, once the inside is done.',
    },
    {
      label: 'Cabinet refinishing in Sudbury',
      href: '/sudbury/cabinet-refinishing',
      note: 'Kitchen cabinets are often painted in the same visit as the walls and trim.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on testing and lead-safe work for pre-1978 houses.',
    },
    {
      label: 'Interior painting in Framingham',
      href: '/framingham/interior-painting',
      note: 'Next town east, with a different mix of older multi-family and ranch housing.',
    },
    {
      label: 'Ask for an estimate',
      href: '/contact',
      note: 'Use the form and mention the year built and foyer height.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'sudbury/exterior-painting',
  title: 'Exterior Painting in Sudbury, MA: Shade & Mildew',
  description:
    'Exterior painting for Sudbury, MA: wooded-lot mildew, cedar and T1-11 siding, freeze-thaw, and the Historic Districts Commission color rules explained.',
  h1: 'Exterior House Painting in Sudbury, Massachusetts',
  lede:
    'Siding, trim and doors painted for tree-shaded one-acre lots, slow-drying north walls and the four local historic districts.',
  intro: [
    'The exterior problem that sets Sudbury apart is not salt or sun. It is shade and damp. One-acre zoning left most houses surrounded by mature trees, wetland and open space is preserved across the northern half of town and along the Hop Brook corridor, and a house on a wooded lot can have a north wall that never fully dries between rains. Mildew, algae and peeling at the bottom of siding are the usual result.',
    'Layer on top of that the winters, with repeated freeze and thaw that open up any gap in caulk or paint, and a town where four local historic districts regulate the color of visible exterior surfaces. A homeowner in Sudbury has a real checklist before a brush touches a house, and this page lays it out by season, by siding type and by neighborhood.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Where Sudbury Weather Leaves Gaps in the Painting Calendar',
      intro: 'The windows for exterior work are narrower than most people expect.',
      items: [
        {
          title: 'Mud season, March into April',
          text: 'Good for inspection, poor for painting. Walk the house and mark failed caulk, peeling sills and bare spots while the ground is still too wet for ladders on lawn.',
        },
        {
          title: 'The dry stretch after the thaw',
          text: 'Surfaces are dry enough and overnight lows are mostly above the range most exterior coatings need. Shaded sides still hold moisture, so washing and drying time are built in.',
        },
        {
          title: 'July glare on the sunny elevations',
          text: 'Long days and good cure conditions, but sun-baked south walls can flash a coating too fast. Work follows the shade around the house.',
        },
        {
          title: 'Cool, dry weeks of early fall',
          text: 'Cool, dry weeks are often the best conditions of the year, though dew builds on cold mornings and leaf fall limits access to wooded yards.',
        },
        {
          title: 'November through February',
          text: 'Not a painting season outdoors. It is the time to settle color, request an estimate and book the next spring.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Tree Cover and Wetland Do to Sudbury Siding',
      intro: 'The same four conditions turn up on wooded lots around town.',
      items: [
        {
          title: 'Green film on north walls',
          text: 'Algae and mildew feed on constant shade. They need to be washed off with a proper cleaner, not just painted over, or they return through the new coat.',
        },
        {
          title: 'Paint failing on the lowest boards',
          text: 'Splash-back from the ground and leaf litter packed against the house hold water at the lowest boards. Clear the planting beds and the paint lasts longer there.',
        },
        {
          title: 'Soft trim under gutters',
          text: 'Gutters clogged by oak and maple debris overflow onto fascia and corner boards. Rot starts under the paint and shows up later as blisters.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Before You Pick a Color: Sudbury’s Four Historic Districts',
      intro:
        'If your house is in the Town Center, Wayside Inn, King Philip or George Pitts Tavern District, the town regulates visible exterior color. Everywhere else in Sudbury, color is your decision.',
      permit: HDC,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Sudbury and How Each Takes Paint',
      intro: 'Most houses in town fall into one of these four groups.',
      columns: ['Siding', 'Typical house', 'Paint behavior', 'What to watch'],
      rows: [
        [
          'Wood clapboard',
          'Antique farmhouses, Georgian-style colonials',
          'Holds paint well when sealed at the butt joints and kept dry.',
          'Failed caulk at joints lets water behind the board.',
        ],
        [
          'Cedar shingles or shakes',
          'Large capes and some custom houses',
          'Stain or solid-color products work; heavy film paint can trap moisture.',
          'Mildew in shade and curled shingles on west faces.',
        ],
        [
          'Plywood panel siding such as T1-11',
          'Some 1970s contemporaries and additions',
          'Grooves and edges are the weak points.',
          'Delaminated bottom edges need repair or replacement before painting.',
        ],
        [
          'Vinyl or composite',
          'Later renovations and additions',
          'Painting is limited, and color choice is constrained by heat absorption.',
          'Trim and shutters around it can still be painted.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Large Estates and the Reality of a Five-Elevation Repaint',
      paragraphs: [
        'A big Sudbury colonial often has a long front, a rear with a deck and sliders, a garage wing and a high gable at one end. Each elevation faces a different light, and each needs its own plan: scaffold on the gable, a lift on the rear if the grade drops, and drop-cloths over the plants that border the foundation.',
        'On a house with several wings, a sensible approach is to do the full prep around the entire house first, then paint in an order that follows the weather. A crew that prepares everything and then paints the shaded side last has to wait for it to dry; one that starts on the sunny side keeps working while the rest dries.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Prep-Heavy Sequence for a Tree-Shaded Sudbury House',
      intro: 'Prep is the longest part of the job and the part that decides how long the paint lasts.',
      steps: [
        {
          title: 'Wash with a mildew-killing cleaner',
          desc: 'Soft wash the shaded walls and trim, rinse and let them dry fully, which can take a couple of dry days on a wooded lot.',
        },
        {
          title: 'Scrape, sand and probe for rot',
          desc: 'Failing paint is taken back to a sound edge. Soft wood is probed with an awl and marked for repair.',
        },
        {
          title: 'Repair or replace damaged boards',
          desc: 'Rotted trim, corner boards and sills are cut out and replaced before priming.',
        },
        {
          title: 'Spot-prime bare wood',
          desc: 'Exposed wood gets a primer suited to the material. Cedar can bleed tannin, so a stain-blocking primer is common.',
        },
        {
          title: 'Caulk, then two coats',
          desc: 'Joints are sealed with a flexible exterior caulk and two coats of a quality exterior paint follow, with weather watched between coats.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need approval to repaint my house in Sudbury?',
      a: 'Only if the house is in one of the four local historic districts and you are changing the color or other visible features. The town’s Historic Districts Commission says that painting a house white does not need approval, but other colors on a district house go through a Certificate of Appropriateness. Elsewhere in Sudbury, no town approval is needed to repaint.',
    },
    {
      q: 'How do I know if my house is in a Sudbury historic district?',
      a: 'The commission publishes maps and descriptions of the Town Center, Wayside Inn, King Philip and George Pitts Tavern Districts on its page of the town website, and can answer questions by email. Check before choosing a color rather than after, since changes made without a certificate can be a problem.',
    },
    {
      q: 'Why is there green growth on only the north side of my house?',
      a: 'North walls get little direct sun, and on tree-shaded Sudbury lots they stay damp long after the other sides have dried. That moisture supports algae and mildew. A cleaner kills it, trimming back branches lets in light, and a mildew-resistant coating slows its return.',
    },
    {
      q: 'Can cedar shingles be painted?',
      a: 'Yes, but it is a decision to make carefully. A solid-color stain or a breathable coating is usually safer than a thick film of paint that can trap moisture behind the shingle. Raw cedar also bleeds tannin, so primer choice matters.',
    },
    {
      q: 'What month is best to paint a Sudbury house exterior?',
      a: 'Late spring and early fall generally give the best balance of dry surfaces, moderate temperature and low humidity. Midsummer works too, with scheduling around sun-baked walls. Exterior work in winter is not practical outdoors.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Sudbury',
      href: '/sudbury/interior-painting',
      note: 'Foyers, trim and lead-safe prep inside the same houses.',
    },
    {
      label: 'Sudbury painting overview',
      href: '/sudbury',
      note: 'All four painting services for the town in one place.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Coating types and what holds up through freeze-thaw.',
    },
    {
      label: 'Exterior painting in Natick',
      href: '/natick/exterior-painting',
      note: 'A neighboring MetroWest town with lake-edge moisture rather than woodland shade.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'sudbury/cabinet-refinishing',
  title: 'Cabinet Refinishing in Sudbury, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Sudbury, MA: honey-oak boxes from the 1980s, large kitchens with islands, finish options and when replacing makes sense.',
  h1: 'Kitchen Cabinet Refinishing in Sudbury, MA',
  lede:
    'Painted and refinished cabinets for the oak kitchens of Sudbury’s big colonials, with a straight answer on when refacing or replacing is the better call.',
  intro: [
    'If your Sudbury house went up in the 1970s or 1980s, there is a good chance the kitchen still has its original cabinets. Those years favored solid oak or oak veneer with raised-panel doors, brass or black hardware and a honey or reddish stain. The boxes were often built well and the kitchens built big, which is exactly why homeowners ask whether the cabinets can stay.',
    'Often they can. Refinishing keeps the existing boxes and doors, changes their color and finish, and leaves the layout alone. It will not move a sink or fix a layout that never worked, and it is the wrong tool for water-damaged or sagging cabinets. This page explains which situation you are probably in.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Choice Usually Falls',
      intro: 'Three routes for an older kitchen, judged on the questions Sudbury homeowners tend to ask.',
      columns: ['Route', 'Best when', 'What stays', 'Limits'],
      rows: [
        [
          'Refinish (paint or new stain)',
          'Boxes are sound and the layout works, but the color and finish look dated.',
          'Boxes, doors, drawer fronts and the countertop.',
          'Does not change door style or fix swollen, delaminated or water-damaged parts.',
        ],
        [
          'Reface',
          'You want a different door style on sound boxes.',
          'Boxes only.',
          'New doors and veneer on the frames; a different budget and schedule.',
        ],
        [
          'Replace',
          'The layout is wrong, boxes are damaged, or you are adding an island or moving appliances.',
          'Nothing.',
          'Demolition, plumbing and electrical changes, and a long timeline.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'What an Oak Kitchen From the Big Building Decades Gives You',
      paragraphs: [
        'Oak has an open grain. Painted without treatment, that grain telegraphs through the finish as a texture. Some homeowners want that look, and others want a smooth modern surface that needs the grain filled first. It is a choice to make before any color is selected, because it changes the prep and the final look.',
        'Many Sudbury kitchens from this period are generous: long runs of wall cabinets, a peninsula, a pantry wall and a desk area. More surface means more doors and drawer fronts to number, remove, sand and spray or brush, so the logistics of keeping track of them matter as much as the paint.',
        'The cabinet frames in these houses are often in better shape than builder cabinets from other eras, which is why refinishing tends to make sense. What usually looks worst is the finish, not the structure: a yellowed topcoat, worn edges at the pulls and a sticky film near the stove.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Doors, Frames and Hardware Move Through a Refinish',
      intro: 'The process is mostly about prep and staying organized.',
      steps: [
        {
          title: 'Number and remove doors and drawers',
          desc: 'Every door and drawer is labeled and mapped to its opening, and the hinges and pulls are bagged by location so everything goes back where it came from.',
        },
        {
          title: 'Degrease, because kitchens are greasy',
          desc: 'Years of cooking film sit on door edges near the range. Paint will not hold over it, so a strong degreaser comes first.',
        },
        {
          title: 'Sand and fill',
          desc: 'The glossy factory finish is scuffed, dents are filled and, if you want a smooth look, grain filler is worked into the oak.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A bonding primer that grips old finish and blocks oak tannin goes on the boxes and doors.',
        },
        {
          title: 'Apply the finish in thin coats',
          desc: 'Two or more thin coats of a durable cabinet-grade enamel or lacquer, with sanding between, give a harder and smoother result than one heavy coat.',
        },
        {
          title: 'Rehang, adjust and replace hardware',
          desc: 'Doors are rehung and aligned, and new hinges or pulls are fitted if you chose them.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Sudbury Kitchen a Good Refinishing Candidate?',
      intro: 'Go through these before asking for an estimate.',
      items: [
        'Doors and frames feel solid, with no swelling at the sink or dishwasher.',
        'Drawers slide and close well, or the problems are only in the hardware.',
        'The layout works for how you cook, and you are not planning to move the sink or range.',
        'The countertop and backsplash are staying or are being changed separately.',
        'You can decide between a visible oak grain and a smooth painted look.',
        'You can live without the kitchen doors for a short period.',
        'You are comfortable with the pulls and hinges you have now, or you have replacements in mind.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Finishes Homeowners in Town Ask About',
      intro: 'Each looks and wears differently in a kitchen that sees daily use.',
      items: [
        {
          title: 'Soft white or warm greige paint',
          text: 'The most requested option for oak kitchens, since it brightens a room that may have little north light on a wooded lot. Satin keeps fingerprints manageable.',
        },
        {
          title: 'Two-tone: color on the base, white above',
          text: 'Darker lower cabinets hide scuffs and a lighter upper tier keeps the room open.',
        },
        {
          title: 'New stain over existing oak',
          text: 'Keeps the grain and changes the tone from orange to a deeper or grayer one. Works only if the old finish is fully removed or the color change is modest.',
        },
        {
          title: 'Glazed or distressed paint',
          text: 'Popular in traditional farmhouse-style kitchens, but harder to repair when touched up later.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Why the Time of Year Matters for Cabinet Coatings',
      intro: 'Humidity changes how finishes cure, even indoors.',
      items: [
        {
          title: 'Sticky July weather',
          text: 'High humidity slows drying and can leave coatings tacky longer. Air movement and a dehumidifier help.',
        },
        {
          title: 'Dry heated winters',
          text: 'Low humidity helps cure times but can make wood shrink slightly, so cracks at old joints show.',
        },
        {
          title: 'Spring and fall cure conditions',
          text: 'Spring and fall are the easiest for cure conditions, and windows can be opened for ventilation.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can honey-oak cabinets from the 1980s be painted white?',
      a: 'Yes, and it is one of the most common cabinet projects in houses of that age. The finish is sanded, the surface is primed with a bonding and tannin-blocking primer, and the grain is either filled for a smooth look or left to show through. Choosing between those two looks is the main decision.',
    },
    {
      q: 'Is refinishing cheaper than replacing cabinets in a large kitchen?',
      a: 'It is generally a smaller project than replacement, since nothing is torn out and plumbing and electrical stay in place. Whether it makes financial sense depends on the condition of the boxes. If they are sound, refinishing often delivers most of the visual change; if they are damaged, replacement may be the better use of money.',
    },
    {
      q: 'How well does a refinished door hold up beside the stove?',
      a: 'It depends on prep, product and how the kitchen is used. A properly degreased, sanded, primed and sprayed or brushed cabinet with a cabinet-grade finish resists chipping better than a quick brush coat over glossy varnish. Heavy-use areas near the sink and range will show wear first.',
    },
    {
      q: 'Will the oak grain show through painted cabinets?',
      a: 'Unless the grain is filled, yes, to some degree. Some people like the texture. If you want a smooth, modern look, ask about grain filler as part of the prep.',
    },
    {
      q: 'Can the cabinets be refinished while we keep living in the house?',
      a: 'Often yes. Doors and drawers are removed and finished off the cabinet, while the frames are done in place. You will not have a usable set of cabinets for part of the project, so plan for meals and storage during that period.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'The longer comparison of refinishing and replacing a kitchen.',
    },
    {
      label: 'Interior painting in Sudbury',
      href: '/sudbury/interior-painting',
      note: 'Walls and trim around the kitchen, in the same house.',
    },
    {
      label: 'Cabinet refinishing in Framingham',
      href: '/framingham/cabinet-refinishing',
      note: 'Kitchens in a larger, denser neighbor with different housing ages.',
    },
    {
      label: 'Get a free estimate',
      href: '/contact',
      note: 'Share the kitchen layout and cabinet condition through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const HDC_BUSINESS: PermitFact = {
  authority: 'Sudbury Historic Districts Commission',
  sourceUrl: 'https://sudbury.ma.us/historicdistricts/faq/1-what-is-the-sudbury-historic-district-commission-hdc/',
  sourceLabel: 'sudbury.ma.us — About the Historic Districts Commission',
  rules: [
    'The Commission reviews proposed changes that are visible from the street inside Sudbury’s four historic districts, and a business building there is covered the same as a house.',
    'The town’s examples of reviewable changes include paint color, replacement windows, adding or removing shutters, new signs, additions and demolition.',
    'After review, the Commission votes to grant or not grant a Certificate of Appropriateness, and sometimes asks an applicant to revise a plan and return.',
    'The Commission’s board has five members: an architect, residents of the districts and a representative of the Historical Commission.',
  ],
};

const commercial: LocalPage = {
  key: 'sudbury/commercial-painting',
  title: 'Commercial Painting in Sudbury, MA: Route 20 & Center',
  description:
    'Commercial painting in Sudbury, MA for offices, shops and restaurants along Route 20 and the Town Center: after-hours scheduling and sign and color review.',
  h1: 'Commercial and Office Painting in Sudbury, MA',
  lede:
    'Interior and exterior repainting for businesses on Route 20, around Sudbury Center and in small professional buildings, scheduled around open hours.',
  intro: [
    'Sudbury is a residential town first. One-acre zoning kept most of it as houses and open land, and the commercial activity that does exist is concentrated along Route 20, the town’s main thoroughfare, with a smaller cluster around Sudbury Center. That shapes commercial painting here. Buildings are mostly low-rise, tenants are small and local, and many sites are shared: a plaza with several storefronts, an office building with different leases on each floor.',
    'That mix creates its own scheduling problems. A paint contractor can rarely close a whole building, so a good plan works unit by unit, after hours or in phases, and fits around deliveries, appointments and neighbors. This page walks through those questions for Sudbury businesses and property managers.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting on a Corridor That Carries the Town’s Business',
      paragraphs: [
        'Route 20 is where Sudbury’s commercial buildings gather: shopping plazas, offices, restaurants and service businesses. Exterior walls and canopies there face traffic dirt, road salt spray in winter and strong afternoon sun on the south side of buildings that sit back from the road behind parking lots.',
        'Storefront repainting there is partly about the surface and partly about how it reads from a car. Trim colors, door colors and fascia lines need to be clear at speed, and parking and loading zones need to stay open while work takes place.',
        'The Route 20 corridor has also been the subject of town planning, including a sewer steering committee listed on the town website, so owners thinking about larger renovation may be considering work in stages.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Will Find in a Small Suburban Business District',
      intro: 'Each type has its own paint priorities.',
      items: [
        {
          title: 'Strip plazas with shared fascia',
          text: 'Several tenants on one roofline mean color consistency across leases. The landlord usually controls the base color and tenants control their doors.',
        },
        {
          title: 'Small professional offices',
          text: 'Dental, medical, legal and financial offices need quiet, low-odor work with patient or client areas finished first and restored quickly.',
        },
        {
          title: 'Dining rooms and café kitchens',
          text: 'Kitchens need washable, scrubbable coatings, and dining rooms need a short, well-timed closure. Grease on walls must be removed before painting.',
        },
        {
          title: 'Converted houses used as businesses',
          text: 'Older residential buildings now used as offices combine house-style trim and plaster with commercial traffic.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around an Occupied Sudbury Business',
      intro: 'A general sequence for keeping the doors open.',
      steps: [
        {
          title: 'Walk the site during business hours',
          desc: 'Seeing the space when it is busy shows where customers and staff move, which areas must stay open and where noise matters.',
        },
        {
          title: 'Divide the building into zones',
          desc: 'Break the job into sections that can be painted and reopened independently, such as a waiting room, a hallway or a single suite.',
        },
        {
          title: 'Choose low-odor products where people are present',
          desc: 'Low-VOC coatings reduce smell for staff and clients, and ventilation is planned around the HVAC system.',
        },
        {
          title: 'Work off-hours for the disruptive parts',
          desc: 'Sanding, priming and spraying happen after closing or on weekends, with surfaces dry enough to use by morning.',
        },
        {
          title: 'Reset and inspect before opening',
          desc: 'Furniture is returned, signage and fixtures are reinstalled and a walk-through confirms the space is ready to open.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'If Your Business Sits Inside a Historic District',
      intro:
        'Most Route 20 properties are outside the districts, but a business around the Town Center or in one of the other three districts is reviewed like a house is.',
      permit: HDC_BUSINESS,
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Settle Before Booking Painters',
      intro: 'These points keep a multi-tenant job from stalling.',
      items: [
        'Who approves color for shared exteriors, the owner, the association or each tenant?',
        'Whether the building is inside a local historic district, and who files if so.',
        'Which areas can close and for how long, and which must stay open.',
        'Whether parking, loading and entry paths can be cordoned off during exterior work.',
        'Whether tenants need notice, and how far in advance.',
        'Whether the HVAC can be isolated during sanding and spraying.',
        'What the wall coverings or finishes are today, such as vinyl, wallpaper or high-gloss enamel.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior Coatings for Different Sudbury Business Uses',
      intro: 'General guidance on what to ask for by space.',
      columns: ['Space', 'Coating type to ask about', 'Reason'],
      rows: [
        ['Medical and dental waiting rooms', 'Low-odor, scrubbable acrylic', 'Fast return to use and wipeable surfaces.'],
        ['Restaurant kitchens', 'Washable semi-gloss or specialty coating', 'Grease, steam and frequent cleaning.'],
        ['Retail sales floors', 'Durable satin walls, accent wall colors', 'Brand color matching and scuff resistance.'],
        ['Offices and conference rooms', 'Eggshell walls, quiet colors', 'Reduces glare on screens and shows fewer touch-ups.'],
        ['Stairwells and hallways', 'Semi-gloss or high-durability satin', 'Heavy hand and cart traffic.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint our Route 20 office without closing the business?',
      a: 'Often yes, with a phased plan. The work is divided into zones, noisy and strong-smelling steps are scheduled for evenings or weekends, and low-odor coatings are chosen for areas where staff or customers are present. Some businesses still choose a short closure for the most disruptive stages.',
    },
    {
      q: 'Who decides the exterior color in a shared plaza?',
      a: 'That is set by the lease and the property owner or association, not by the painter. Before a quote is final, it helps to confirm who has authority over the shared fascia, the individual doors and the signs, since each can be controlled by a different party.',
    },
    {
      q: 'Do commercial buildings in Sudbury need a permit to be repainted?',
      a: 'A routine repaint in the same color generally does not. If the building is in one of Sudbury’s four local historic districts, changes to visible paint color and signs can require a Certificate of Appropriateness from the Historic Districts Commission, so a property in or near the Town Center should confirm first.',
    },
    {
      q: 'What paint is right for a restaurant dining room and kitchen?',
      a: 'Dining areas usually take a durable satin or eggshell that can handle cleaning. Kitchens need a washable semi-gloss or a specialty coating that tolerates steam and grease, after the surfaces have been degreased so it can bond.',
    },
    {
      q: 'How should a landlord handle painting between tenants?',
      a: 'Between leases is the easiest time: the space is empty, floors can be covered fully and coatings can cure without disruption. Agree the color and sheen with the incoming tenant in advance so the space does not need to be redone.',
    },
  ],
  links: [
    {
      label: 'Tips for planning commercial painting in Massachusetts',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A general guide to scoping, scheduling and contractor questions.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'The larger commercial hub just up Route 20.',
    },
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'Storefront and building exteriors, and the historic district rules.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe the building, tenants and the hours you can work.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'sudbury',
  title: 'Painting Contractor in Sudbury, MA | Mass Painters Pro',
  description:
    'House and business painting in Sudbury, MA: interior, exterior, cabinet and commercial work, shaped by local housing, shade and historic districts.',
  h1: 'Painting in Sudbury, Massachusetts',
  lede:
    'A town guide to painting in Sudbury: what the housing stock, the woods and the historic districts mean for your project, with links to each service.',
  intro: [
    'Sudbury is a Middlesex County town of about 24 square miles, zoned largely for one-acre house lots. Housing is about 84 percent detached single-family, with typical build years around the early-to-mid 1970s and a smaller group of antique houses near Sudbury Center and the Wayside Inn area. It is a painting market with a lot of large houses and a lot of trees.',
    'Four things shape a painting project here: the age of the house, shade and damp on wooded lots, the four local historic districts, and a small commercial strip along Route 20. The sections below explain each, and every one leads to a service page with detail.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Ways to Start, by Service',
      intro: 'Each service has its own Sudbury page.',
      items: [
        {
          title: 'Foyers, trim and older walls',
          text: 'Foyers, trim, textured ceilings and lead-safe prep for older walls. See the interior painting page for Sudbury colonials and farmhouses.',
        },
        {
          title: 'Shade, siding and district color',
          text: 'Mildew on shaded north walls, cedar and plywood siding and color rules in the districts. See the exterior page.',
        },
        {
          title: 'Oak cabinets and big kitchens',
          text: 'Oak cabinets from the 1980s, refinish versus reface versus replace. See the cabinet refinishing page.',
        },
        {
          title: 'Route 20 storefronts and offices',
          text: 'Route 20 plazas, offices and restaurants painted around open hours. See the commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town Built Under One-Acre Zoning',
      paragraphs: [
        'Sudbury’s one-acre zoning shaped almost everything about its houses. Through the 1970s and 1980s, developers built single-family colonials and large capes on big lots, and the town kept a rural character with a lot of preserved open space, especially in the north and along the Hop Brook corridor. Those houses are now between thirty and fifty years old, which is the age when paint, caulk and cabinet finishes all start to fail together.',
        'The older houses are a different story. Roughly 5 to 6 percent of homes predate 1940, and some of them sit inside the Town Center, Wayside Inn, King Philip and George Pitts Tavern historic districts.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Shade, Wetland and What They Mean for Paint',
      paragraphs: [
        'A lot of Sudbury is wooded or wet. Open space and wetland were set aside across the northern half of town and along Hop Brook, and Great Meadows National Wildlife Refuge borders the Sudbury River. Houses on lots like these dry slowly after rain, collect leaf litter and grow mildew on north walls, so exterior prep here usually means washing first and painting second.',
        'Inside the house the story is about size and age instead: tall foyers, long trim runs and oak kitchens that have outlasted their finish. Businesses, by contrast, cluster on Route 20 and need paint that works around open hours.',
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Rule That Is Specific to Sudbury',
      intro: 'It only applies to districts, but it applies to paint color.',
      permit: {
        authority: 'Sudbury Historic Districts Commission',
        sourceUrl: 'https://sudbury.ma.us/historicdistricts/faq/7-what-does-visible-from-a-public-way-mean/',
        sourceLabel: 'sudbury.ma.us — Visible from a public way',
        rules: [
          'The Commission’s policy is that a Certificate of Appropriateness is required only for the parts of a structure that are visible from a public way.',
          'If any part is visible at any time of year, for example in winter once the trees have lost their leaves, a certificate is necessary for changes to that part.',
          'Structures hidden by shrubs or other plants that are easy to move or change are considered case by case.',
        ],
      },
    },
    {
      kind: 'seasons',
      heading: 'A Sudbury Painting Year in Short',
      intro: 'A rough calendar for homeowners planning ahead.',
      items: [
        { title: 'Cold months: indoor work', text: 'Interior work, cabinet projects and planning for spring exterior work.' },
        { title: 'The thaw: inspect and book', text: 'Inspect the exterior and book exterior painting early, since dry stretches are limited.' },
        { title: 'Leaf-out: follow the shade', text: 'Exterior work follows the shade around large houses.' },
        { title: 'Leaf-fall: the second window', text: 'A second good exterior window, and a good time to prepare the house before winter.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Answer Before You Request an Estimate in Sudbury',
      items: [
        'Is the house in one of the four historic districts, and is the exterior color changing?',
        'Was it built before 1978, and will sanding or scraping disturb old paint?',
        'Do shaded walls show green growth that needs washing first?',
        'Are the kitchen cabinets solid enough to refinish?',
        'For a business, which hours can painters work?',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Project Begins',
      steps: [
        { title: 'Describe the project in the form', desc: 'Use the estimate form to share the address, house age and which service you need.' },
        { title: 'Walk the property', desc: 'Prep needs are assessed on site, including shade, trim and surface condition.' },
        { title: 'Review the written scope', desc: 'The scope lists surfaces, prep steps and coatings, so you can compare estimates fairly.' },
        { title: 'Schedule around weather or hours', desc: 'Exterior work follows the forecast, and commercial work follows your business hours.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What do Sudbury homeowners most often get painted?',
      a: 'Large colonial and Cape exteriors, interior trim and foyers, and oak kitchen cabinets from the 1970s and 1980s are the common projects in a town with that housing stock. Businesses along Route 20 add offices and storefronts.',
    },
    {
      q: 'Does Sudbury have its own rules about house paint colors?',
      a: 'Only in the four local historic districts, where the Historic Districts Commission reviews visible exterior paint color. Painting white does not need approval according to the Commission, and elsewhere in town color is a private choice.',
    },
    {
      q: 'Is it better to paint in spring or fall in Sudbury?',
      a: 'Both work for exteriors. Spring offers longer days but wetter surfaces after the thaw, while early fall tends to be dry and cool. Interior work is not tied to the season.',
    },
    {
      q: 'Which neighboring towns do you also cover?',
      a: 'Painting service pages are available for nearby towns such as Framingham, Natick, Marlborough and Hudson, linked below.',
    },
    {
      q: 'How do I get started on a Sudbury painting project?',
      a: 'Fill in the free estimate form on the site with your address, the type of work and anything you know about the house. Details like year built and siding type help.',
    },
  ],
  links: [
    { label: 'Interior painting in Sudbury', href: '/sudbury/interior-painting', note: 'Foyers, trim and lead-safe prep.' },
    { label: 'Exterior painting in Sudbury', href: '/sudbury/exterior-painting', note: 'Shade, mildew and district color rules.' },
    { label: 'Cabinet refinishing in Sudbury', href: '/sudbury/cabinet-refinishing', note: 'Oak kitchens and refinish-or-replace.' },
    { label: 'Commercial painting in Sudbury', href: '/sudbury/commercial-painting', note: 'Route 20 and Town Center businesses.' },
    { label: 'Painting in Hudson', href: '/hudson', note: 'The neighboring town to the north-west.' },
  ],
};

export const sudburyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const sudburyHub: LocalPage = hub;
