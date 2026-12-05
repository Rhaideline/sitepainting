import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * OXFORD, MA — local content.
 *
 * Sources actually read for this file:
 *  - Wikipedia, Oxford, Massachusetts: 27.5 sq mi with 3.2% water, elevation
 *    about 509 ft, ZIPs 01537 / 01540 / 01542, North Oxford and Oxford Center,
 *    Route 12 (Main Street), Route 20, Route 56, I-395 exits at Depot Road,
 *    Sutton Avenue and Cudworth Road, French River flood plain, Army Corps
 *    flood-control parcel (Greenbriar), Huguenot Fort (1694), Clara Barton
 *    birthplace, settled 1687 and incorporated 1713, 5,228 housing units (2000)
 *  - Massachusetts Historical Commission town report for Oxford (search result:
 *    French River runs the length of town, 19th century mill villages)
 *  - EPA Renovation, Repair and Painting program page (epa.gov), opened directly
 */

const EPA_RRP_INTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA says anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their workers trained in lead-safe work practices.',
    'The rule covers every firm, including sole proprietors, and a landlord or property manager has to follow it when work disturbs paint in a pre-1978 rental.',
    'EPA estimates that about three-quarters of U.S. homes built before 1978 still contain some lead-based paint.',
    'Massachusetts is on EPA’s list of states authorized to run their own program, so ask any contractor how they meet both the federal and the state requirements.',
  ],
};

const EPA_RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Scraping and sanding old siding, trim and porch parts is exactly the kind of work that disturbs painted surfaces, so on a pre-1978 house the EPA rule applies to a paid exterior painter.',
    'EPA states that the rule generally does not apply to owners working on their own pre-1978 home, but it does apply if the owner rents out all or part of it or runs a childcare business there.',
    'For homeowners who hire out the work, EPA recommends choosing a lead-safe certified contractor.',
    'Because Massachusetts runs its own authorized program, ask for the contractor’s lead-safe credentials in writing before the first scraper touches the house.',
  ],
};

export const oxfordProfile: CityProfile = {
  slug: 'oxford',
  county: 'Worcester County',
  zips: ['01540', '01537 (North Oxford)', '01542 (Rochdale)'],
  areas: ['Oxford Center', 'North Oxford', 'Rochdale', 'Depot Road area', 'Sutton Avenue corridor'],
  housing:
    'Oxford was settled in 1687 and incorporated in 1713, so the town holds everything from very old farmhouses to postwar capes and ranches and newer subdivision colonials. The 2000 census counted 5,228 housing units across about 27 square miles, which is a spread-out, mostly residential town rather than a dense one. The French River powered 19th century mill villages, which is why older worker-style houses sit near the river alongside the rural homes on the hills.',
  ground:
    'The town is about 27.5 square miles, roughly 3.2% of it water, with an elevation near 509 feet. The French River runs through town and much of the town lies in its flood plain; the Army Corps of Engineers holds a flood-control parcel north and west of Oxford Center. Low, damp ground near the river means more moisture against foundations, siding and basement walls, on top of normal central Massachusetts freeze-thaw.',
  landmarks: [
    'French River',
    'Huguenot Fort site (1694) near Huguenot Road',
    'Greenbriar Army Corps flood-control land',
    'Clara Barton birthplace (now the Barton Center for Diabetes Education)',
    'Oxford Center and Main Street',
    'Oxford High School and Clara Barton School',
  ],
  roads: ['Route 12 (Main Street)', 'Route 20', 'Route 56', 'I-395', 'Sutton Avenue', 'Depot Road', 'Cudworth Road'],
  permits: [EPA_RRP_INTERIOR],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'oxford/interior-painting',
  title: 'Interior Painting in Oxford, MA: Rooms & Old Paint',
  description:
    'Interior painting for Oxford, MA homes: old farmhouse plaster, 1950s capes and newer colonials, with lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting for Oxford, Massachusetts Homes',
  lede:
    'Room-by-room repainting for homes that range from 1687-era settlement farmhouses to newer subdivision colonials, with prep matched to the age of each wall.',
  intro: [
    'Oxford was settled in 1687 and incorporated in 1713, and you can tell when you walk through its houses. A farmhouse off Route 12 may have wide-board trim, plaster walls and ceilings that have been patched for generations. A cape from the postwar years has smaller rooms, built-in closets and layers of oil-based paint on the woodwork. A newer colonial in a subdivision off Sutton Avenue or Depot Road is mostly drywall and flat doors. One town, three completely different painting jobs.',
    'This page is about the inside of your house: how painters deal with each wall type, what the age of the paint means for safety, how a damp French River valley shows up on interior walls, and what to compare when you collect quotes. For the outside of the house, see the exterior page for Oxford.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Is Behind the Paint in an Oxford Farmhouse, Cape or Colonial',
      paragraphs: [
        'In older Oxford houses the first job is reading the wall. Plaster on lath is hard and sound when it is in good shape. Hairline map cracks usually mean old shrinkage and can be filled and primed. A crack that starts at a window corner and runs diagonally means the frame has moved, and it will come back through the paint unless it is opened, bridged with mesh or tape, and skim coated.',
        'Mid-century capes often have a mix: plaster in the original rooms, drywall in a later dormer or kitchen. Painters who treat them all the same get uneven sheen and flashing, where a patched section looks different in raking light. The fix is priming repairs separately before the finish coats go on.',
        'Newer drywall homes have their own habits. Nail pops appear after the first couple of heating seasons, and taped seams can ridge under a glossy paint. A matte or eggshell finish hides most of this. A satin on a wall with imperfect seams does the opposite, which is worth knowing before you choose a sheen.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Paint in an Oxford Home: What the Federal Rule Says',
      intro:
        'Much of Oxford’s housing is older than 1978, which is the cutoff date for the federal lead rule. This is the official statement, with the page it came from.',
      permit: EPA_RRP_INTERIOR,
    },
    {
      kind: 'steps',
      heading: 'The Order a Room Gets Painted In, Start to Finish',
      intro: 'The same sequence works for a bedroom in a 1950s cape and a living room in a farmhouse, with more time spent in the early steps on older rooms.',
      steps: [
        {
          title: 'Walk each room with a flashlight',
          desc: 'Hold the light flat against the wall. Dents, ridges, failed patches and old drips show up immediately. A good estimate is written after this walk, not before it.',
        },
        {
          title: 'Repair, then sand the repair',
          desc: 'Cracks, nail pops, holes and loose plaster are fixed and sanded flush. This stage decides how the finished wall looks.',
        },
        {
          title: 'Spot-prime, then full-prime where needed',
          desc: 'Patched areas, stained ceilings and bare wood get primer. Switching from dark to light, or from oil to latex, also calls for a full primer coat.',
        },
        {
          title: 'Cut in, roll, and look again',
          desc: 'Edges are brushed first, then walls are rolled in a consistent direction. Checking each wall in side light before the second coat catches misses while they are cheap to fix.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Moisture Shows Up Inside an Oxford House',
      intro:
        'The French River runs through town and much of Oxford sits in its flood plain, so damp is a real interior painting concern here, not a footnote.',
      items: [
        {
          title: 'Basement walls and stairwells',
          text: 'Masonry walls sweat and shed paint when moisture moves through them. Paint over it and it blisters. A painter should ask about water first and recommend a masonry coating only on walls that are actually dry enough.',
        },
        {
          title: 'Bathroom ceilings and fan-less baths',
          text: 'Older bathrooms with no fan grow mildew on the ceiling every winter. Cleaning it, priming with a stain-blocking primer and fixing ventilation matters more than a second coat.',
        },
        {
          title: 'Exterior-wall corners in winter',
          text: 'Cold corners on north-facing walls collect condensation, then stain. Those stains return through ordinary paint unless the cause is addressed.',
        },
        {
          title: 'Ceiling stains below roof valleys',
          text: 'A brown ring on an upstairs ceiling usually means the roof or flashing leaked at some point. Confirm the leak is fixed before covering it; otherwise you are paying to paint it twice.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish Goes Where in an Older Oxford Room',
      intro: 'Sheen is a practical choice as much as a style one.',
      columns: ['Surface', 'Finish to consider', 'Why it works', 'Watch out for'],
      rows: [
        [
          'Plaster walls with patches',
          'Flat or matte',
          'Hides waviness and repair edges under side light.',
          'Marks easily, so scuffs in hallways are harder to wipe.',
        ],
        [
          'Drywall in busy family rooms',
          'Eggshell',
          'Wipes clean and still forgives most seam imperfections.',
          'Shows roller texture on poorly prepared walls.',
        ],
        [
          'Kitchen and bath walls',
          'Satin',
          'Handles steam and splashes, scrubs well.',
          'Highlights every flaw, so prep has to be thorough.',
        ],
        [
          'Baseboards, casings and doors',
          'Semi-gloss or satin',
          'Hard enough for hands, kicks and vacuum bumps.',
          'Old oil paint needs de-glossing or a bonding primer first.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Oxford Painter Starts Your Rooms',
      items: [
        'Was the house built before 1978, and how will the crew handle sanding and cleanup because of it?',
        'Will each wall be identified as plaster or drywall before the quote is written?',
        'Which cracks will be repaired, and which will simply be filled and primed?',
        'What primer goes on stains, patched areas and bare wood?',
        'How many coats are included, and on which surfaces?',
        'Who moves furniture, and how are floors and fixtures protected?',
        'Is trim painted as part of the quote or priced as a separate item?',
        'What happens if the crew finds soft plaster or a damp wall once the work begins?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Oxford house was built before 1978. Does lead paint change how it gets painted?',
      a: 'It can. EPA’s rule requires paid contractors who disturb painted surfaces in pre-1978 homes to be certified in lead-safe work practices, and that means containment, wet sanding methods and thorough cleanup rather than dry scraping. Ask any bidder to describe how they would handle it in your rooms.',
    },
    {
      q: 'Can plaster cracks in an old Oxford farmhouse be fixed for good?',
      a: 'Hairline shrinkage cracks usually can. Cracks that return every winter often come from movement in the frame or a damp wall, and they need the cause addressed. A painter can open and bridge the crack, but cannot guarantee a moving house will stay still.',
    },
    {
      q: 'How do I deal with a damp basement wall that keeps peeling?',
      a: 'Peeling usually means water is moving through the masonry, so new paint alone will fail again. Find the source first, such as grading, gutters or a leak, then consider a masonry coating suited to the wall once it is dry.',
    },
    {
      q: 'Which sheen is best for hallways with kids and pets in them?',
      a: 'Eggshell or satin cleans better than flat, and on older walls it should come after good repair work, because a higher sheen shows the surface underneath. Trim in the same hallway usually gets a semi-gloss.',
    },
    {
      q: 'Do we have to move out while rooms are being painted?',
      a: 'Yes, and most jobs are done that way. Rooms are usually done one or two at a time, furniture is gathered in the center, and ventilation is planned for. The details are best agreed on before the work starts.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Oxford',
      href: '/oxford/exterior-painting',
      note: 'The outside half of the same house, with French River damp and siding types covered.',
    },
    {
      label: 'Cabinet refinishing in Oxford',
      href: '/oxford/cabinet-refinishing',
      note: 'If the kitchen is next, here is how refinishing compares with replacement.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-English guide to what pre-1978 paint means for a homeowner.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'The nearest big city, with triple-deckers and tenement-era layouts.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'oxford/exterior-painting',
  title: 'Exterior House Painting in Oxford, MA | French River Damp',
  description:
    'Exterior painting in Oxford, MA: siding prep for river-valley moisture, lead-safe scraping on older homes and the season windows that fit central Mass.',
  h1: 'Exterior Painting for Oxford, Massachusetts Houses',
  lede:
    'Siding, trim, porches and doors painted for a town where the French River puts moisture in the air and winters do the rest.',
  intro: [
    'Exterior paint in Oxford fights three things at once. The first is moisture: about 3% of the town is water, the French River runs the length of it, and a good part of the town sits in the river’s flood plain, so damp air and wet ground sit close to the house. The second is freeze-thaw, which opens joints and lifts paint at its weakest edges. The third is age. Oxford was settled in 1687, and a lot of what stands today is old enough to carry paint that predates 1978.',
    'Put together, that makes prep the part of an Oxford exterior job that matters most. A good paint is only as good as the surface under it. This page walks through what to look for on your siding, what the lead rule means for old trim, when in the year the work fits, and what to ask before a painter climbs a ladder.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Oxford Exterior Painting Calendar',
      intro: 'Paint needs dry surfaces and temperatures that stay above the label minimum through the night, not only at noon.',
      items: [
        {
          title: 'Post-snowmelt weeks in late April',
          text: 'The house is drying out after snowmelt. A good time to inspect and schedule, and for early work once siding is dry and nights are no longer near freezing.',
        },
        {
          title: 'Mid-June to mid-September dry stretch',
          text: 'The most dependable window. Humidity near the river can still delay work, since morning dew on siding means a late start, not a 7 a.m. one.',
        },
        {
          title: 'Cool clear days in early October',
          text: 'Cool, clearer weather is good for paint cure if the nights stay above the label limit. Leaf fall and short days shorten the usable hours.',
        },
        {
          title: 'November to early April',
          text: 'Not a season for exterior paint on wood siding. Use the time to get estimates, pick colors and book a spring slot.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'River-Valley Moisture and What It Does to a Painted Wall',
      paragraphs: [
        'On low ground near the French River, the north and shaded sides of a house stay damp long after the sunny side has dried. That is where mildew shows up first, as dark freckles on clapboards, and where paint on the lowest courses blisters. A painter should wash those areas, treat any mildew, and let the wood dry before priming, not paint over a surface that is merely dry on top.',
        'Splash zones matter too. Water bouncing off a driveway or lawn onto the bottom clapboards, or a downspout dumping against a corner, soaks the same boards every storm. Fixing a gutter, a downspout extension or a grade is often the real repair, and paint over it lasts years longer once it is done.',
        'Higher, drier lots in Oxford have a different problem: sun and wind. South and west walls fade and chalk, and the paint there often fails by checking, a pattern of tiny cracks, rather than by peeling.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping an Older Oxford House: The Lead-Safe Rule in Plain Terms',
      intro:
        'Exterior work is where old paint is most disturbed. The EPA page below is the source for the statements in this box.',
      permit: EPA_RRP_EXTERIOR,
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Find Around Oxford and How Each Takes Paint',
      columns: ['Siding', 'Typical prep', 'Common failure', 'Note for Oxford'],
      rows: [
        [
          'Wood clapboard',
          'Scrape loose paint, sand edges, prime bare wood, caulk joints that move',
          'Peeling at the lower courses and butt joints',
          'Common on older houses; best candidate for a full prep and prime.',
        ],
        [
          'Wood shingles',
          'Clean, brush off loose paint, prime thoroughly',
          'Absorbs paint unevenly, cupping, mildew on shade sides',
          'Needs a primer that soaks in; spraying then back-brushing helps.',
        ],
        [
          'Aluminum or vinyl',
          'Wash, test cling, use a paint made for the substrate',
          'Chalk and fade, not peeling',
          'Paintable in some cases, but dark colors can warp vinyl in the sun.',
        ],
        [
          'Composite or fiber-cement',
          'Clean, spot prime cut edges',
          'Edge swelling where it was cut and left bare',
          'Usually the easiest to repaint on a 20-year-old subdivision house.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job from the First Ladder to the Last Coat',
      steps: [
        {
          title: 'Read the house from the road and the roof line',
          desc: 'Peeling patterns point to causes. Paint failing under a roof edge points to a gutter; paint failing at the bottom courses points to splash or a grade.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Dirt and mildew come off first. A wash on a humid day does not dry quickly, so wash days and paint days are often separate.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off with lead-safe methods on older houses, and rot gets replaced rather than filled. Hairline gaps are caulked with a flexible exterior caulk.',
        },
        {
          title: 'Prime every bare spot',
          desc: 'Bare wood and heavy repairs get primer the same day, before weather can raise the grain or soak in moisture.',
        },
        {
          title: 'Two finish coats on the siding',
          desc: 'Two coats is the standard on a house that needs repainting; the second coat is what gives the finish its life.',
        },
        {
          title: 'Trim, doors and shutters',
          desc: 'Fine work and entry doors get brushed finishes and the longest cure time before they are closed or touched.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Exterior Problems Specific to Homes Along Route 12 and the River Roads',
      items: [
        {
          title: 'Road spray and dust on Route 12 and Route 20',
          text: 'Houses close to busy roads collect road film and winter spray on the lower walls. Wash them before painting, or the new paint grips grime, not siding.',
        },
        {
          title: 'Mildew on shaded river-side walls',
          text: 'Shaded, damp sides grow mildew quickly. Prime with a mildew-resistant product and trim back plantings that hold moisture against the wall.',
        },
        {
          title: 'Window sills that hold water',
          text: 'Old sills with flat tops collect water and rot from the outside in. Check them with a screwdriver before painting; soft wood needs repair first.',
        },
        {
          title: 'Porch decks and entry steps',
          text: 'Foot traffic and water make porch floors fail first. Use a floor-rated paint and a slip-resistant additive on steps.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should an Oxford house be repainted on the outside?',
      a: 'It depends on the siding, the exposure and the quality of the last job rather than a fixed number of years. Walk the house each spring and look for chalking, hairline cracks, peeling at the bottom courses and mildew on shaded walls.',
    },
    {
      q: 'Is the humidity near the French River a problem for exterior paint?',
      a: 'It can be. Damp ground and shaded walls stay wet longer, which promotes mildew and blistering. The answer is cleaning, thorough drying, a good primer and fixing water sources like downspouts, not just more paint.',
    },
    {
      q: 'Do I need a lead-safe contractor to paint an older house in Oxford?',
      a: 'EPA’s rule requires certified lead-safe practices from paid contractors who disturb paint in pre-1978 homes. EPA also recommends that homeowners hire a certified contractor. Ask for credentials in writing.',
    },
    {
      q: 'Does vinyl siding take paint at all?',
      a: 'In many cases, yes, using a paint made for vinyl, but dark colors can absorb heat and distort the panels. Check the manufacturer’s limits and choose a light-reflectance value close to the original color.',
    },
    {
      q: 'What causes paint to peel on the bottom row of siding only?',
      a: 'Splash and ground moisture are the usual causes. Water rises into the lower boards from soil, lawn or a driveway. Raise the grade clearance, redirect downspouts and prime the bottom edges well.',
    },
    {
      q: 'When is the right month to schedule exterior painting in Oxford?',
      a: 'Late spring through early fall is the realistic window for most exterior paints. Booking early matters because good dry stretches are limited, and the schedule can shift when rain or cool nights interrupt.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Oxford',
      href: '/oxford/interior-painting',
      note: 'Plaster, drywall and old woodwork inside the same house.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types hold up to freeze-thaw and moisture.',
    },
    {
      label: 'Exterior painting in Grafton',
      href: '/grafton/exterior-painting',
      note: 'The neighboring-region view, with a similar mix of older houses.',
    },
    {
      label: 'Oxford painting overview',
      href: '/oxford',
      note: 'All four painting services available in town.',
    },
    {
      label: 'Request an exterior estimate',
      href: '/contact',
      note: 'Send the address, siding type and a few photos through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'oxford/cabinet-refinishing',
  title: 'Cabinet Refinishing in Oxford, MA: Kitchens & Baths',
  description:
    'Kitchen cabinet refinishing in Oxford, MA: farmhouse, cape and colonial kitchens, how refinishing compares with replacing, and what a durable finish needs.',
  h1: 'Cabinet Refinishing for Oxford, Massachusetts Kitchens',
  lede:
    'Painted or refinished cabinet doors and frames for kitchens of every age in town, from original cape cabinetry to oak boxes from the subdivision years.',
  intro: [
    'Most Oxford kitchens fall into a few groups. Postwar capes often have a small kitchen with painted wood or plywood cabinets and layers of old enamel. Older farmhouses may have a mix of built-in cupboards from different decades. Newer colonials usually have factory oak or maple boxes with a worn clear finish and drawer fronts that show hand wear around the pulls.',
    'In nearly all of them the boxes are sound and the finish is what has failed. That is the case for refinishing: keep the cabinet frame, change the color and surface, and spend the savings elsewhere. This page explains how that works, when it does not, and what to ask before a painter takes your doors off the hinges.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Three Compare for an Oxford Kitchen',
      intro: 'The right answer depends on the box, the layout and what bothers you most.',
      columns: ['Option', 'What changes', 'Best when', 'Not a fit when'],
      rows: [
        [
          'Refinish (paint or finish)',
          'Color and surface; layout stays',
          'The boxes are solid and the layout works',
          'Doors are warped, boxes are water-damaged or the layout needs to change',
        ],
        [
          'Reface',
          'New doors and drawer fronts over existing boxes',
          'You want a different door style and the boxes are sound',
          'Boxes are damaged or the kitchen needs a new footprint',
        ],
        [
          'Replace',
          'Everything, including layout',
          'The room needs a new plan, more storage or new plumbing and electric',
          'The only complaint is color or a worn finish',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Has to Happen to a Door Before It Gets a Durable Finish',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered so they go back where they came from. Hinges and pulls are removed and kept together, not left on the doors.',
        },
        {
          title: 'Degrease first',
          desc: 'Kitchen cabinets collect cooking film, especially around the stove and the pulls. Paint will not stick to it. A real degreaser comes before any sanding.',
        },
        {
          title: 'Sand and fill',
          desc: 'Old gloss is dulled, dents and old hardware holes are filled, and open oak grain is filled if a smooth finish is wanted.',
        },
        {
          title: 'Bonding primer',
          desc: 'A primer made to grip slick or previously coated surfaces keeps the finish from peeling at the edges where hands and cloths work.',
        },
        {
          title: 'Two or more thin finish coats',
          desc: 'Thin coats with light sanding between them build a hard, smooth surface. Thick coats sag, show brush marks and chip sooner.',
        },
        {
          title: 'Cure before rehanging',
          desc: 'A finish can feel dry long before it is hard. Rushing doors back onto the frames is how fingerprints and stuck-door marks start.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Oxford Kitchen Types and What Each Usually Needs',
      items: [
        {
          title: 'Cape kitchens with painted cabinets',
          text: 'Often years of enamel with chips at the edges. Stripping is rarely needed, but smoothing the build-up and priming is. Pre-1978 paint here calls for lead-safe sanding.',
        },
        {
          title: 'Farmhouse kitchens with mixed cupboards',
          text: 'Cabinets built or added in different decades do not match. A single color and finish ties them together without replacing anything.',
        },
        {
          title: 'Oak boxes from newer subdivision colonials',
          text: 'Visible grain means choosing between filling it for a smooth look or leaving it for texture. Both work; it is a style decision.',
        },
        {
          title: 'Bathroom vanities',
          text: 'Humidity makes finish choice more important. Use a moisture-resistant system and make sure the fan is working.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing a Finish That Survives a Working Oxford Kitchen',
      paragraphs: [
        'A cabinet finish takes more abuse than a wall. Hands, cleaners, steam and grease reach it every day. A hard-curing waterborne enamel or a conversion-style system gives a harder surface than ordinary wall paint, and the quality of prep matters as much as the product.',
        'Sheen is a style and practical choice. Satin hides fingerprints better than semi-gloss, and semi-gloss wipes cleaner. Glossy finishes show every flaw in the door below them. Ask for a sample board in your own kitchen light before deciding.',
        'Color deserves a test too. White and off-white show yellowing over time in some products, especially near ovens and in rooms with little light. Ask how the finish resists yellowing and request a sample on a spare door.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ten-Minute Cabinet Check Before You Choose Refinishing',
      items: [
        'Open each door and drawer: do they close and stay square?',
        'Look under the sink for swollen, stained or soft particleboard.',
        'Check the frames near the dishwasher and stove for peeling or heat damage.',
        'Decide whether the layout, drawers and storage work for you.',
        'Think about whether you want new hardware, and plan to fill the old holes if the spacing changes.',
        'Ask whether the existing finish is oil-based or latex, and whether the house predates 1978.',
        'Confirm how long the kitchen can be out of use.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work Around an Oxford Year',
      items: [
        {
          title: 'Winter kitchens in heavy holiday use',
          text: 'Doors can be finished in a shop or a heated space, but the kitchen is also in heavy use over the holidays. Plan around them.',
        },
        {
          title: 'Spring windows and pollen days',
          text: 'Open windows help with ventilation and curing, though pollen and humid days can slow things down.',
        },
        {
          title: 'Humid summer cures near the river',
          text: 'Warm, dry weather is good for curing. High humidity near the river can still lengthen cure time.',
        },
        {
          title: 'September starts before the holidays',
          text: 'A popular window before the holidays. Starting early leaves a buffer if schedules slip.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is refinishing my Oxford kitchen cabinets worth it compared with new cabinets?',
      a: 'If the boxes are solid and the layout works, refinishing usually costs a fraction of replacement because you keep the structure. If the layout or the boxes are the problem, replacement or a redesign is the better path.',
    },
    {
      q: 'Do painted kitchen cabinets still chip at the edges?',
      a: 'Any painted surface can chip at edges and around pulls over time. Careful degreasing, sanding, a bonding primer and a hard-curing finish reduce the risk a lot, but no finish is chip-proof.',
    },
    {
      q: 'Can you change the cabinet color from dark oak to white?',
      a: 'Yes, that is a common change. It takes more prep than a similar-tone change: sanding, grain filling if you want it smooth, a bonding primer and often more than one finish coat.',
    },
    {
      q: 'How long are my doors going to be off?',
      a: 'It varies with the number of doors, the finish system and the weather. Ask for the plan up front, including how the kitchen stays usable during the work.',
    },
    {
      q: 'Do bathroom vanities in Oxford homes get the same refinishing?',
      a: 'Yes, with a moisture-resistant system. The ventilation in the bathroom matters as much as the finish, so check that the fan works.',
    },
    {
      q: 'Does a 1960s cape kitchen need special care because of old paint?',
      a: 'Possibly. Homes built before 1978 may have lead-based paint in older layers, and sanding disturbs it. Ask the painter how lead-safe practices apply to your cabinets.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the same decision with more comparison points.',
    },
    {
      label: 'Interior painting in Oxford',
      href: '/oxford/interior-painting',
      note: 'Walls and trim in the room around the cabinets.',
    },
    {
      label: 'Cabinet refinishing in Shrewsbury',
      href: '/shrewsbury/cabinet-refinishing',
      note: 'Same service in a nearby town with a different mix of kitchens.',
    },
    {
      label: 'Painting in Oxford',
      href: '/oxford',
      note: 'The full list of services in town.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'oxford/commercial-painting',
  title: 'Commercial Painting in Oxford, MA | Route 12 & 20',
  description:
    'Commercial painting in Oxford, MA: storefronts on Main Street, offices and plazas near I-395, occupied-space scheduling and exterior upkeep.',
  h1: 'Commercial Painting for Oxford, Massachusetts Businesses',
  lede:
    'Interior and exterior painting for storefronts, offices, plazas and light industrial space along Route 12, Route 20 and the I-395 exits.',
  intro: [
    'Oxford’s business activity is spread out rather than packed into one downtown. Main Street, which carries Route 12 through Oxford Center, has older storefronts and offices. Sutton Avenue is the main east-west street through the Center. Route 20 runs through North Oxford, and I-395 has three exits in town, at Depot Road, Sutton Avenue and Cudworth Road. Each corridor has its own kind of building and its own painting needs.',
    'A commercial painting job differs from a house in schedule more than in technique. Customers still need to walk in, staff still need to work and deliveries still arrive. This page covers how that scheduling usually works, what to specify for different building types and what to confirm before signing.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types Around Oxford and What Each Calls For',
      items: [
        {
          title: 'Older Main Street storefronts',
          text: 'Wood trim, old window frames and painted brick call for careful prep and good primer. Older paint may require lead-safe handling.',
        },
        {
          title: 'Upper-floor tenant offices',
          text: 'Mostly drywall walls and ceiling tile. Work is often done in sections or after hours so tenants can keep working.',
        },
        {
          title: 'Plazas near Route 12 and Route 20',
          text: 'Long fascias, shared entries and signage bands. Consistency across tenant spaces matters, and so does scheduling around store hours.',
        },
        {
          title: 'Light industrial and warehouse space near I-395',
          text: 'Block walls, steel doors and rails. Durable coatings and floor striping matter more than decorative finishes.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How Painting Works Inside a Space That Stays Open',
      intro: 'The goal is to finish without shutting the business.',
      steps: [
        {
          title: 'Agree on the zones',
          desc: 'Divide the space into sections that can be closed off one at a time, such as a dining area, a front counter or a row of offices.',
        },
        {
          title: 'Pick the work hours',
          desc: 'Evenings, early mornings, weekends or slow days are common choices. Pick based on your actual traffic, not a guess.',
        },
        {
          title: 'Plan the odor and ventilation',
          desc: 'Low-odor products help, and so does keeping fresh air moving. Food and healthcare spaces need extra care.',
        },
        {
          title: 'Protect fixtures and stock',
          desc: 'Shelving, counters and inventory are covered or moved. Ask who does the moving and who is responsible for damage.',
        },
        {
          title: 'Paint in a set order',
          desc: 'Ceilings first, then walls, then trim and doors, so touch-ups are not needed after each stage.',
        },
        {
          title: 'Walk the space and punch-list',
          desc: 'A short walk-through with the manager at the end of each zone lets problems get fixed while the crew is still on site.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Fits Which Commercial Surface',
      columns: ['Surface', 'Typical coating', 'Reason', 'Consider'],
      rows: [
        [
          'Office and retail walls',
          'Washable latex, eggshell or satin',
          'Cleans easily and hides minor wall flaws.',
          'Touch-up paint kept on site for future repairs.',
        ],
        [
          'Restrooms and kitchens',
          'Semi-gloss or specialty moisture-resistant finish',
          'Steam, splashes and frequent cleaning.',
          'Mildew resistance and ventilation.',
        ],
        [
          'Exterior doors and storefront frames',
          'Exterior enamel on metal or wood',
          'Weather and constant use.',
          'Proper primer on bare metal.',
        ],
        [
          'Concrete floors',
          'Epoxy or floor coating',
          'Wear from carts, forklifts and foot traffic.',
          'Moisture testing and surface profile before coating.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Exterior Upkeep for Oxford Commercial Properties',
      paragraphs: [
        'A commercial exterior is part of your marketing. Faded fascia, peeling trim and stained entry doors are what a customer sees first when they pull in from Route 12 or Route 20. Regular repainting of high-visibility areas, rather than waiting for failure, tends to be cheaper than major repair later.',
        'Weather affects the schedule. Central Massachusetts has a limited season for exterior paint, so planning the work in late spring or early fall avoids rushing. Older buildings may need wood repair or masonry repair before paint, and those steps should be in the estimate.',
        'Tenants and landlords should decide in writing who pays for what. A lease may assign exterior repainting to the owner and interior paint to the tenant, and that affects who signs the proposal.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Confirm Before an Oxford Commercial Job Is Scheduled',
      items: [
        'Who is authorized to approve work, the owner, property manager or tenant?',
        'What hours is the space available, and what are the noise or odor restrictions?',
        'Does the building date from before 1978, and how will paint disturbance be handled?',
        'Are colors and finishes tied to a franchise or brand standard?',
        'Is there a landlord approval requirement for color changes?',
        'What furniture, stock or equipment needs to be moved, and by whom?',
        'How will the work be done around customers and deliveries?',
        'Is a written scope with surfaces and number of coats included?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Oxford Businesses Usually Schedule Painting',
      items: [
        {
          title: 'February and March interiors',
          text: 'Interior projects fit well before spring traffic. Good for offices and retail with quieter months.',
        },
        {
          title: 'Late April through June exterior starts',
          text: 'Exterior planning and start. Weather opens up and the full exterior season is ahead.',
        },
        {
          title: 'August slow-season lulls',
          text: 'Restaurant and seasonal-business slow periods are good for interior work.',
        },
        {
          title: 'October before holiday traffic',
          text: 'Last window for exterior work, and a common time to freshen interiors before holiday traffic.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Oxford shop stay open while it is being painted?',
      a: 'Often yes, with a plan. Work is divided into zones and scheduled for slow hours, with low-odor products and clear signs. The specifics depend on your layout and traffic, so agree on them before work starts.',
    },
    {
      q: 'What is the best time of year to repaint a commercial exterior in central Massachusetts?',
      a: 'Late spring through early fall, when surfaces are dry and nights are warm enough for the coating. Plan ahead because good weather windows are limited.',
    },
    {
      q: 'Who pays for painting in a leased Oxford storefront, the landlord or the tenant?',
      a: 'It depends on the lease. Exterior work is commonly the owner’s responsibility and interior finishes the tenant’s, but read the lease and get approval in writing before ordering color changes.',
    },
    {
      q: 'Do warehouse floors near the I-395 exits need special coatings?',
      a: 'Floors with forklift or cart traffic often use epoxy or a similar coating, applied after the concrete is cleaned, tested for moisture and profiled. Standard wall paint does not hold up there.',
    },
    {
      q: 'How does a commercial painting estimate differ from a residential one?',
      a: 'It usually includes scheduling, access, working hours and protection of stock and fixtures in addition to surfaces and coats. Ask for the scope in writing.',
    },
    {
      q: 'Does an older Main Street building need lead-safe handling?',
      a: 'Buildings built before 1978 can have lead-based paint, and EPA’s rule covers certain work in housing and child-occupied facilities. For other commercial buildings, ask your contractor how they handle disturbed old paint.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling advice that applies to most business types.',
    },
    {
      label: 'Exterior painting in Oxford',
      href: '/oxford/exterior-painting',
      note: 'Siding and trim details that also apply to older commercial buildings.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The nearest city with larger commercial and institutional buildings.',
    },
    {
      label: 'Ask for a commercial estimate',
      href: '/contact',
      note: 'Describe the space, hours and surfaces through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const oxfordPages: LocalPage[] = [interior, exterior, cabinets, commercial];

/* ────────────────────────────────────────────────────────────────────────── */

export const oxfordHub: LocalPage = {
  key: 'oxford',
  title: 'House & Business Painters in Oxford, MA',
  description:
    'Painting in Oxford, MA: interior, exterior, cabinet refinishing and commercial work, planned around old farmhouses, river-valley damp and I-395 businesses.',
  h1: 'Painting in Oxford, Massachusetts',
  lede:
    'Four painting services for a spread-out Worcester County town with 1687-era roots, a river through the middle and homes from every decade since.',
  intro: [
    'Oxford covers roughly 27 square miles in southern Worcester County, with Oxford Center, North Oxford and Rochdale each carrying its own ZIP code and character. The French River runs the length of town, Route 12 becomes Main Street through the Center, Route 20 crosses North Oxford, and I-395 has exits at Depot Road, Sutton Avenue and Cudworth Road.',
    'That layout produces a wide variety of painting jobs. Below is how the four services apply here, with a link to each one, plus a few questions worth asking whoever you ask for a quote.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Services Available in Oxford',
      intro: 'Each one has its own page with details for Oxford homes and buildings.',
      items: [
        {
          title: 'Inside your Oxford home',
          text: 'Rooms, ceilings and trim in homes from farmhouses to newer colonials, with attention to plaster, old paint and basement moisture. See the Oxford interior page.',
        },
        {
          title: 'Outside your Oxford home',
          text: 'Siding, trim and porches on houses that deal with river-valley damp and freeze-thaw. See the Oxford exterior page.',
        },
        {
          title: 'Oxford kitchen and bath cabinets',
          text: 'Kitchen and bath cabinets refinished instead of replaced when the boxes are sound. See the Oxford cabinet page.',
        },
        {
          title: 'Oxford shops, offices and plazas',
          text: 'Storefronts, offices, plazas and industrial space, scheduled around operating hours. See the Oxford commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Oxford Houses Do Not All Paint the Same Way',
      paragraphs: [
        'Oxford was settled in 1687 by French Huguenots and incorporated in 1713, and its Huguenot Fort site on Fort Hill Road dates to 1694. That long history shows up in the housing: older farmhouses with plaster and heavy trim, postwar capes, and newer subdivision homes. The census counted 5,228 housing units in 2000, spread across a large area rather than packed into a core.',
        'The ground matters too. The French River runs through town and much of Oxford lies in its flood plain, with an Army Corps of Engineers flood-control parcel north and west of Oxford Center. Damp ground and shaded walls make mildew and peeling more common on some lots than on higher, drier ones.',
        'Finally, the age of the paint matters. Paint on houses built before 1978 may contain lead, so any paid work that disturbs it falls under EPA’s lead-safe rule. That affects preparation more than color choices.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Six Questions to Ask Any Painter Who Quotes Your Oxford Property',
      items: [
        'When was the building built, and how will old paint be handled?',
        'What exactly is included: prep, primer, number of coats, trim and cleanup?',
        'How are damp areas, mildew and rotted wood dealt with before painting?',
        'What conditions, such as temperature and dryness, are required to start?',
        'Who handles furniture, floors, fixtures and plants?',
        'What is the schedule if weather or other issues interfere?',
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Request to Finished Walls in Oxford',
      steps: [
        {
          title: 'Describe the project through the form',
          desc: 'Share the address, building type, rooms or surfaces involved and any known problems, like a stain or peeling area.',
        },
        {
          title: 'Review the scope in writing',
          desc: 'Check that surfaces, prep, coats and exclusions are all listed, and ask about anything unclear.',
        },
        {
          title: 'Pick colors and finishes',
          desc: 'Test samples on your own wall in your own light before committing.',
        },
        {
          title: 'Schedule around weather and use',
          desc: 'Exterior work follows the weather; interiors and businesses follow occupancy and operating hours.',
        },
        {
          title: 'Walk the finished work',
          desc: 'Look at it in daylight and side light, and list anything to fix before the final payment.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Oxford',
      items: [
        {
          title: 'Spring walk-around after the thaw',
          text: 'Walk the exterior after the thaw to see what winter did. Book exterior work before the best weeks fill.',
        },
        {
          title: 'Summer is the main exterior stretch',
          text: 'The main exterior season, with interior work happening alongside it.',
        },
        {
          title: 'Fall last call for exterior paint',
          text: 'The last window for exterior paint and a popular time for interiors before the holidays.',
        },
        {
          title: 'Winter planning and indoor work',
          text: 'Interior projects and cabinet work, plus planning and estimates for spring.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Getting Around Town: Main Street, Sutton Avenue and the Highway Exits',
      paragraphs: [
        'Route 12 is Main Street through Oxford Center, and Sutton Avenue is the main east-west street there. Route 20 runs through North Oxford. I-395 has exits at Depot Road in North Oxford, Sutton Avenue in the Center and Cudworth Road near the Webster line. Those corridors define where most homes, shops and offices sit, and they shape access, parking and scheduling for any job.',
        'If you are comparing options across the region, Worcester and Grafton are the nearby places with their own service pages on this site.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which areas of Oxford can request painting estimates?',
      a: 'Requests can cover Oxford Center, North Oxford and Rochdale, along with the roads that connect them. The online form asks for the address so the scope can be planned correctly.',
    },
    {
      q: 'What do I need to send to get a first estimate?',
      a: 'The address, building type, the rooms or surfaces involved, and a few photos if you have them. Mention known problems such as peeling, stains or damp areas.',
    },
    {
      q: 'Is old paint a concern for homes in Oxford?',
      a: 'It can be. Homes built before 1978 may contain lead-based paint, and EPA’s rule requires lead-safe practices from paid contractors who disturb it. Ask about this in every quote.',
    },
    {
      q: 'Does living near the French River change how a house should be painted?',
      a: 'Often, yes. Damp ground and shaded walls favor mildew and peeling, so cleaning, drying, primer and fixing water sources matter as much as the paint itself.',
    },
    {
      q: 'Can one painter handle both my house and my small business?',
      a: 'The services listed on this page cover interior, exterior, cabinet and commercial work, and each has its own considerations. Describe each project separately in the form.',
    },
    {
      q: 'How early should I plan exterior work in Oxford?',
      a: 'Planning in winter or early spring gives you the best chance at a good weather window. Exterior painting depends on dry surfaces and warm nights, which are limited in central Massachusetts.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Oxford',
      href: '/oxford/interior-painting',
      note: 'Plaster, old trim and lead-safe prep for older rooms.',
    },
    {
      label: 'Exterior painting in Oxford',
      href: '/oxford/exterior-painting',
      note: 'River-valley damp, siding types and season windows.',
    },
    {
      label: 'Cabinet refinishing in Oxford',
      href: '/oxford/cabinet-refinishing',
      note: 'Refinish, reface or replace.',
    },
    {
      label: 'Commercial painting in Oxford',
      href: '/oxford/commercial-painting',
      note: 'Occupied-space scheduling for storefronts and offices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};
