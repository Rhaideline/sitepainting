import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WEST BOYLSTON, MA.
 *
 * Sources opened for this town:
 *  - Wikipedia, West Boylston, Massachusetts (ZIP 01583, Oakdale on Route 140,
 *    Wachusett Reservoir mid-town, 2,746 housing units in 2010, 2020 pop. 7,877,
 *    NRHP entries incl. Old Stone Church, Bigelow Tavern HD, Beaman Library)
 *  - Wikipedia, Oakdale Village Historic District (Greek Revival village at the
 *    Stillwater / Quinapoxet confluence, NRHP July 5, 1996)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov)
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The EPA rule requires anyone paid to disturb painted surfaces in homes, child care facilities and preschools built before 1978 to be certified, with employees trained in lead-safe work practices.',
    'That covers every firm doing the work for pay, including sole proprietorships, so a painter sanding or scraping a pre-1978 West Boylston house is expected to hold the certification.',
    'The page says the rule generally does not apply to homeowners doing their own projects in their own pre-1978 home.',
    'Massachusetts is listed among the states authorized to run their own program, so the state may add its own requirements on top of the federal ones.',
  ],
};

export const westBoylstonProfile: CityProfile = {
  slug: 'west-boylston',
  county: 'Worcester County',
  zips: ['01583'],
  areas: ['West Boylston center', 'Oakdale', 'the Worcester Street (Route 12) corridor'],
  housing:
    'West Boylston counted 2,746 housing units in the 2010 census and works as a bedroom town for Worcester and the surrounding region. The oldest fabric is in Oakdale, a 19th-century mill village of mostly Greek Revival houses with some Italianate, Gothic and later Victorian detail, listed on the National Register in 1996. Elsewhere the age of a house varies street by street, so the year of construction should be confirmed per property before deciding how to prep it.',
  ground:
    'The Wachusett Reservoir sits in the middle of town, fed by the Stillwater and Quinapoxet Rivers, and its impoundment in the 1890s flooded more than 2,200 acres of West Boylston. Elevation in town is around 480 feet, with a lot of open water, wetland edge and shaded woodland, which keeps humidity and moisture high on north-facing walls and trim.',
  landmarks: [
    'Wachusett Reservoir',
    'Old Stone Church (off Route 140)',
    'Oakdale Village Historic District',
    'Bigelow Tavern Historic District (Worcester Street)',
    'Beaman Memorial Public Library',
    'Mount Vernon Cemetery',
    'Quinapoxet River Bridge',
    'Mass Central Rail Trail section',
  ],
  roads: ['Route 12 (Worcester Street)', 'Route 140'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'west-boylston/interior-painting',
  title: 'Interior Painting in West Boylston, MA: Old and New',
  description:
    'Interior painting in West Boylston, MA: plaster and trim in Oakdale-era houses, lead-safe prep before 1978 and finish choices for each room.',
  h1: 'Interior Painting for West Boylston Homes',
  lede:
    'Walls, ceilings and trim painted with prep matched to the age of your house, from Oakdale village Greek Revival to newer streets elsewhere in town.',
  intro: [
    'Interior painting in West Boylston starts with one question: how old is the house? The town is small, about 7,900 residents in the 2020 census and roughly 2,700 housing units counted in 2010, but it is not uniform. Oakdale, the village on Route 140 across the reservoir from the town center, is a 19th-century mill village made up mostly of Greek Revival houses. Those rooms often have thick trim, old plaster and many coats of paint stacked on top of each other.',
    'Houses built in other decades behave differently. Drywall walls need a different kind of prep than plaster, and a room with a stained ceiling needs a different plan than a room that only needs a color change. This page walks through how interior work is approached here: what to check first, what to ask a painter, and how to choose finishes room by room.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Oakdale Plaster and Trim: What Old Rooms Ask For',
      paragraphs: [
        'A Greek Revival or Italianate house in Oakdale was built when walls were finished in plaster over lath and woodwork was milled in place. Plaster develops hairline cracks as the frame moves with the seasons, and the surface often carries a century of repainting. Bubbling, flaking or a chalky feel under the thumb tells a painter that the old layers are letting go, and that sanding and priming matter more than the topcoat.',
        'Trim in these houses is deep and detailed: wide casings, crown at the ceiling, paneled doors and sometimes built-in cabinets. Every one of those surfaces takes longer to prep than a flat wall. A fair estimate reflects that, and a photo of your door casing will tell a painter more than your square footage.',
        'Outside Oakdale, many rooms in town are simpler: flat drywall ceilings, hollow doors and builder-grade casing. Those are quicker to prep, which leaves more of the work in cutting clean lines and choosing the right sheen.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When a West Boylston House Predates 1978',
      intro:
        'If your house or a rental unit in it was built before 1978, anyone paid to disturb its paint falls under a federal rule. This is the one regulation that most often changes how an interior job is planned.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'From Furniture Moved to Final Walk-Through',
      intro: 'A typical sequence for a room or a whole floor of a West Boylston house.',
      steps: [
        {
          title: 'Walk the rooms and test the age',
          desc: 'Before quoting, a painter looks at casings, ceilings and wall surface. For a pre-1978 house the conversation about lead-safe work practices happens here, not on the first day of sanding.',
        },
        {
          title: 'Protect floors and move the pieces',
          desc: 'Furniture goes to the room center under plastic, floors get covered, outlets and hardware come off. On older floors this also means not dragging tape across worn finish.',
        },
        {
          title: 'Repair cracks, nail pops and water stains',
          desc: 'Plaster cracks get opened and filled, drywall seams get skimmed, and stains from past leaks get a stain-blocking primer so they do not bleed through.',
        },
        {
          title: 'Scrape, sand and prime what needs it',
          desc: 'Failing paint is removed back to a sound edge, glossy surfaces are dulled so new paint grips, and bare patches get primer.',
        },
        {
          title: 'Cut in, then roll, ceilings first',
          desc: 'Ceilings are done before walls so drips fall on surfaces still to be painted. Trim follows once the walls are dry enough to tape.',
        },
        {
          title: 'Inspect in daylight, then clean up',
          desc: 'Holidays and thin spots are easiest to spot in raking light from a window. Touch-ups are finished before tape comes off and the room is put back.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Moisture Signs to Read Before You Pick a Color',
      intro:
        'With the reservoir in the middle of town and plenty of wetland and woodland around it, damp air is a real factor in some rooms. Paint does not fix moisture, so look for these first.',
      items: [
        {
          title: 'Peeling at the base of exterior walls',
          text: 'Paint lifting in a basement or first-floor wall near grade can mean moisture moving through the wall. Find the source before repainting, or the new coat will fail the same way.',
        },
        {
          title: 'Mildew in bathrooms and north bedrooms',
          text: 'Dark spotting on ceilings usually means steam with nowhere to go. A working fan and a mildew-resistant bathroom paint help; scrubbing and repainting alone does not.',
        },
        {
          title: 'Stained ceiling rings after a storm',
          text: 'Brown rings under a roof valley or around a chimney point to a leak. Get the roof checked, then seal the stain with primer before the ceiling is repainted.',
        },
        {
          title: 'Cold-weather condensation on window casings',
          text: 'Trim that blisters or darkens at the sill each winter is taking in condensation. Caulking, drying the wood and a durable enamel are the usual answer.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen for Each Room in an Older House',
      intro: 'Higher sheen hides less. Plaster with ripples shows every flaw under glossy paint.',
      columns: ['Surface', 'Sheen to consider', 'Why it suits the room'],
      rows: [
        ['Living room and bedroom walls', 'Flat or matte', 'Softens the waves and patches common on old plaster.'],
        ['Kitchen and bathroom walls', 'Eggshell or satin', 'Wipes clean and tolerates steam better than flat.'],
        ['Casings, baseboards and doors', 'Semi-gloss or satin enamel', 'Holds up to hands and vacuum bumps on deep trim.'],
        ['Ceilings', 'Flat', 'Shows the fewest roller marks and stays calm overhead.'],
        ['Stairs and handrails', 'Satin or semi-gloss, hard-wearing enamel', 'Daily contact needs a tougher film.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Any Painter Before Work Starts',
      items: [
        'My house was built before 1978. Are you certified for lead-safe work, and how will you contain dust?',
        'How do you handle cracked plaster: fill and sand, patch, or reskim?',
        'Which rooms get primer, and which get only a topcoat?',
        'Will ceilings be painted, and is trim included in the quote or priced separately?',
        'How are floors, stair rails and furniture protected?',
        'What do you do about the stain on that ceiling before painting over it?',
        'Who cleans up, and what is the plan for touch-ups after the walk-through?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Interior Work Fits the West Boylston Calendar',
      items: [
        {
          title: 'Furnace-season repaint in a Boylston house',
          text: 'Interior paint dries well in a heated house. Schedules are often open, and it is a good time to do rooms you will not use for entertaining.',
        },
        {
          title: 'Thaw season with windows opening',
          text: 'Fresh air helps odors clear and paint cure, though damp April days slow drying in poorly ventilated rooms.',
        },
        {
          title: 'Sticky August in a basement room',
          text: 'High humidity lengthens recoat times. Run a fan or dehumidifier in basement and bath projects.',
        },
        {
          title: 'October kitchens before guests arrive',
          text: 'Many owners book kitchens and dining rooms in autumn so the house is ready before guests come.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a painter need special certification for a pre-1978 house in West Boylston?',
      a: 'Under the EPA rule, anyone paid to disturb painted surfaces in a home built before 1978 has to be certified in lead-safe work practices, and the firm has to be too. Ask to see that certification before work starts, and ask how dust will be contained in the rooms being painted.',
    },
    {
      q: 'My Oakdale house has cracked plaster. Do I need to replaster before painting?',
      a: 'Not always. Hairline cracks are usually filled and primed. Large, loose or hollow-sounding areas may need a plasterer first. A painter can tell you which you have by tapping the wall and looking at the pattern of cracks.',
    },
    {
      q: 'Is it smarter to do casings and walls in one pass?',
      a: 'It saves setup and usually looks better, because trim and walls are matched in one pass. The order matters more than the visit: ceilings first, walls next and trim after, so nothing is dripped onto a finished surface.',
    },
    {
      q: 'How do I deal with mildew on a bathroom ceiling in my West Boylston home?',
      a: 'Clean the spot, let it dry, prime with a stain-blocking primer and finish with a paint made for damp rooms. If the spotting returns, the real issue is ventilation, so check the exhaust fan and where it vents.',
    },
    {
      q: 'Is there a best time of year to repaint inside?',
      a: 'Any time the house can be kept dry and ventilated. Winter works with the heat on, and summer works if humidity is managed. The bigger variable is how long a room can be out of use while furniture is moved.',
    },
    {
      q: 'How many coats does a dark-to-light color change usually need?',
      a: 'Often a primer plus two finish coats, since light paint over a deep color can show through. The exact number depends on the old color, the new one and the surface, which is why a painter looks at the wall before confirming.',
    },
  ],
  links: [
    {
      label: 'Painting the outside of a West Boylston house',
      href: '/west-boylston/exterior-painting',
      note: 'Siding, trim and the weather that shapes the exterior season.',
    },
    {
      label: 'Refinishing kitchen cabinets in West Boylston',
      href: '/west-boylston/cabinet-refinishing',
      note: 'Often scheduled with an interior repaint to match trim and walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading on what is in the old paint layers.',
    },
    {
      label: 'Interior painting in Shrewsbury',
      href: '/shrewsbury/interior-painting',
      note: 'The neighboring town to the southeast.',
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
  key: 'west-boylston/exterior-painting',
  title: 'Exterior House Painting in West Boylston, MA',
  description:
    'Exterior painting in West Boylston, MA: siding and trim prep for reservoir-area humidity, shade and freeze-thaw, plus the best seasons to schedule.',
  h1: 'Exterior Painting Near the Wachusett Reservoir',
  lede:
    'Scraping, priming and repainting siding, trim and doors for houses that live with damp air, shade and New England winters.',
  intro: [
    'The Wachusett Reservoir sits in the middle of West Boylston. When it was impounded in the 1890s it flooded more than 2,200 acres of the town, and it still shapes the weather around the houses that survived. Open water, wetland edge and a lot of woodland mean damp air, long-lasting morning dew and shade on many north walls. Exterior paint feels all of that.',
    'This page covers what the exterior of a house here needs: how moisture causes failure, which siding and trim details to watch, and when to schedule so the paint can cure. Whether the house is a village property in Oakdale or one on a wooded lot elsewhere, the outcome depends mostly on preparation.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Painting Calendar for a Reservoir-Town Exterior',
      intro: 'Exterior paint needs dry surfaces and temperatures it can cure in. Here is how the year tends to break down.',
      items: [
        {
          title: 'Late spring prep after the last frost',
          text: 'Once nights stop freezing, washing and repairs can begin. Wood is still damp after winter, so it is the prep window rather than the main painting window.',
        },
        {
          title: 'Early summer, when walls finally dry',
          text: 'Often the best stretch: warm days, long daylight and drier walls. Work on sunny elevations in the morning and shift to shaded ones after the dew burns off.',
        },
        {
          title: 'Dog days near the water',
          text: 'Heavy humidity near water slows drying and can leave a film that stays tacky. Painters watch the dew point, not just the thermometer.',
        },
        {
          title: 'Early autumn before the dew turns heavy',
          text: 'Cooler, steadier weather and less humidity. Late-day dew arrives early, so work stops sooner in the afternoon as the month goes on.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How Damp Air and Shade Break Down a Paint Film',
      paragraphs: [
        'Mildew and algae grow on shaded, damp siding. On a north wall that stays wet from dew, a green or black film can return within a season if it is not killed and cleaned before painting. Washing with a mildew treatment is part of the job, not an optional extra.',
        'Moisture also gets behind paint through open joints, failed caulk and bare end grain. When water freezes in the wood, it expands and pushes the paint away from the surface. That is why blistering and peeling are usually concentrated at corners, window sills and the bottoms of boards.',
        'Reservoir-area lots often have trees close to the house. Leaves and branches hold moisture against the siding, and trimming them back is cheap insurance for the new paint.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding and Trim Types and What Each Needs',
      intro: 'The substrate decides the prep. Here are the common ones on houses in town.',
      columns: ['Surface', 'Typical problem', 'Prep that matters'],
      rows: [
        ['Wood clapboard on older houses', 'Peeling, open joints, rot at the bottom courses', 'Scrape to sound paint, replace rotted boards, prime bare wood, caulk joints'],
        ['Wood trim, sills and corner boards', 'Water entry at horizontal surfaces', 'Dry the wood, fill checks, prime end grain, use a flexible exterior caulk'],
        ['Vinyl siding', 'Faded color and chalking', 'Wash well; painting is possible only with suitable paint and light colors'],
        ['Fiber cement and engineered wood', 'Chalking and edge swelling', 'Clean, prime cut edges and use a paint rated for the material'],
        ['Brick and masonry trim', 'Efflorescence and flaking old paint', 'Let masonry dry, remove loose material, use a breathable masonry coating'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Oakdale and Village-Era Details That Need Care',
      intro:
        'Oakdale is a 19th-century village of mostly Greek Revival houses, with Italianate and Gothic details too. Those details need more than a spray and roll.',
      items: [
        {
          title: 'Corner pilasters and wide fascia boards',
          text: 'Greek Revival trim is broad and flat, and it holds water on top surfaces. Caulk the joints and prime bare edges before the finish coat.',
        },
        {
          title: 'Layered paint from a century of repainting',
          text: 'Old oil paint under newer latex can crack in an alligator pattern. It has to be scraped back or the new coat will crack the same way.',
        },
        {
          title: 'Windows with glazing putty',
          text: 'Old sashes use putty that dries out. Repair it, prime the bare wood and paint a thin line onto the glass to seal the joint.',
        },
        {
          title: 'Lead-safe practices on pre-1978 paint',
          text: 'Scraping exterior paint on a house built before 1978 falls under the EPA rule for lead-safe work. Ask a painter about certification and ground protection.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job in the Order It Actually Happens',
      steps: [
        {
          title: 'Wash and treat',
          desc: 'Remove dirt, chalk, mildew and loose paint. Let the walls dry fully before any scraping starts.',
        },
        {
          title: 'Scrape and sand to a sound edge',
          desc: 'Feather the edges of remaining paint so the repair does not show through the new coat.',
        },
        {
          title: 'Repair wood and replace what has rotted',
          desc: 'Soft sills, corner boards and bottom clapboards are replaced or filled before priming.',
        },
        {
          title: 'Prime bare wood and spot problem areas',
          desc: 'Bare wood and stained areas get primer. Skipping this is the usual reason new paint peels within a couple of years.',
        },
        {
          title: 'Caulk joints, then paint two coats',
          desc: 'Flexible exterior caulk goes in joints that will move. Two finish coats follow, with enough time between them for drying.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Own Exterior Before Booking',
      items: [
        'Check the north and shaded sides for green film or dark spotting.',
        'Press a screwdriver into window sills and the bottoms of corner boards to test for soft wood.',
        'Look for gutters that overflow onto siding.',
        'Note where shrubs and branches touch the house.',
        'Check whether paint is peeling in sheets or just fading, since the repair differs.',
        'Look at caulk lines around windows, doors and trim joints.',
        'Know the year the house was built, since pre-1978 triggers lead-safe handling.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near the Wachusett Reservoir need exterior repainting?',
      a: 'It depends on prep, exposure and the old paint, not a fixed number of years. Shaded, damp walls fail sooner than sunny ones. Watching for peeling, chalking and open caulk is more useful than counting years.',
    },
    {
      q: 'Why does mildew keep coming back on one side of my house?',
      a: 'Shade, tree cover and morning dew keep that wall wet. Killing the mildew, trimming back vegetation and painting with a mildew-resistant finish slow the return, but the wall will still need regular cleaning.',
    },
    {
      q: 'Can I paint right after a rainy week?',
      a: 'Siding should be dry to the touch and not just surface dry. Wood trapped with moisture will blister under paint. A moisture meter on wood or a few dry days in a row are the usual checks.',
    },
    {
      q: 'Do I need to remove old paint on an Oakdale house before repainting?',
      a: 'Loose and failing paint has to come off. Sound paint can stay if it is sanded and primed. Cracked old oil paint is the problem case, and it often needs to be scraped back.',
    },
    {
      q: 'Can the vinyl siding on my West Boylston house be repainted?',
      a: 'It can be done with a paint made for vinyl and a color no darker than the original, since dark colors absorb heat and can warp vinyl. Many owners find repainting less common than replacement or cleaning.',
    },
  ],
  links: [
    {
      label: 'Interior painting in West Boylston',
      href: '/west-boylston/interior-painting',
      note: 'Plaster, trim and room-by-room sheen choices inside.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Background on how paint types handle freeze and thaw.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'The city to the south, with a denser mix of housing.',
    },
    {
      label: 'West Boylston painting overview',
      href: '/west-boylston',
      note: 'All four services for the town in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'west-boylston/cabinet-refinishing',
  title: 'Cabinet Refinishing in West Boylston, MA',
  description:
    'Kitchen and bath cabinet refinishing in West Boylston, MA: refinish versus replace, door and drawer prep, finish durability and what to ask first.',
  h1: 'Cabinet Refinishing in West Boylston',
  lede:
    'Kitchen and bathroom cabinets cleaned, sanded, primed and sprayed or brushed, for owners who like their layout and want a new look.',
  intro: [
    'Many kitchens in West Boylston were laid out years ago and still work well. The boxes are solid, the layout fits the room, but the finish has worn near the stove and sink and the color belongs to another decade. In that case refinishing is a way to keep the cabinets and change the surface.',
    'Replacing cabinets changes the layout, adds weeks and often means new counters. Refinishing leaves the boxes in place and works on the doors, drawer fronts and frames. This page explains how to tell which path fits your kitchen, how the work is done and what to check before you hire anyone.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Kitchen Decision Table',
      intro: 'None of these is right for every kitchen. The condition of the boxes and your layout decide.',
      columns: ['Option', 'What changes', 'Fits when', 'Watch for'],
      rows: [
        ['Refinish', 'Surface color and sheen', 'Boxes are sound and the layout works', 'Hardware holes and worn edges stay'],
        ['Reface', 'New door fronts, veneer on frames', 'You want a new door style with the same boxes', 'Needs measuring and ordering'],
        ['Replace', 'Boxes, doors and layout', 'Water-damaged boxes or a layout you want to change', 'Longest and most disruptive path'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What West Boylston Kitchens Tend to Have',
      paragraphs: [
        'The town mixes older village houses, including Greek Revival homes in Oakdale, with housing built over many later decades. Older houses may have kitchens that were remodeled in pieces: a run of wood cabinets from one decade, a pantry cupboard from an earlier one. Each piece may have a different finish history.',
        'Wood stained cabinets with a clear coat often take paint well after degreasing and sanding. Laminate and thermofoil are harder and need the right bonding primer. A painter will test a door in an inconspicuous spot before deciding.',
        'Kitchens in older houses can also have uneven walls and floors, so the doors that look crooked may be the house settling. Hinge adjustment is part of the job.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Week Your West Boylston Kitchen Loses Its Doors',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Each door and drawer front is numbered to its opening. Hinges and pulls are bagged and kept together.',
        },
        {
          title: 'Degrease and clean',
          desc: 'Kitchen cabinets carry cooking residue that stops paint from bonding. A strong degreaser removes it before any sanding.',
        },
        {
          title: 'Sand, fill and repair',
          desc: 'Dents and old hardware holes are filled. Surfaces are scuffed to give the primer something to hold.',
        },
        {
          title: 'Prime for the substrate',
          desc: 'Wood, laminate and thermofoil each need a suitable primer. Stain-blocking primer also stops wood tannins from bleeding through light colors.',
        },
        {
          title: 'Apply finish coats and let them cure',
          desc: 'Thin coats with light sanding between them make a smoother film. Cure time before heavy use matters as much as drying time.',
        },
        {
          title: 'Rehang, adjust and install hardware',
          desc: 'Doors are rehung, hinges tuned so gaps line up, and new pulls installed if you chose them.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Cabinet Finishes Wear Out First',
      items: [
        {
          title: 'The doors beside the stove',
          text: 'Heat and grease break down finish quickly here. A harder topcoat and good degreasing before painting help.',
        },
        {
          title: 'The sink base',
          text: 'Water splashes and damp air from a leaky trap soften finish and swell particleboard. Check for leaks before refinishing.',
        },
        {
          title: 'Edges and handle zones',
          text: 'Hands wear paint where you grip doors. Edges need extra sanding and a tough finish.',
        },
        {
          title: 'Inside the corner lazy-susan door',
          text: 'Doors that bump neighboring ones chip at the edges. Bumpers and aligned hinges prevent repeat damage.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Before You Hire',
      items: [
        'Will doors and drawer fronts be sprayed off site, or brushed and rolled in place?',
        'What primer is used on my cabinets, and why?',
        'How many coats are applied, and how long until I can load the shelves?',
        'What happens to the inside of the boxes?',
        'Can the hardware holes be moved or filled if I choose new pulls?',
        'How is the rest of my kitchen protected from dust and overspray?',
        'What care instructions come with the finished surface?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Cabinet Work Around Humidity and Holidays',
      items: [
        {
          title: 'Heated-house winter days',
          text: 'Heated houses are low in humidity, which helps finishes cure evenly. Plan for a few days without full kitchen use.',
        },
        {
          title: 'Shoulder seasons with windows cracked',
          text: 'Windows can be opened for ventilation. Watch for damp days that slow curing.',
        },
        {
          title: 'Cabinet curing in a muggy Boylston July',
          text: 'Water-based finishes take longer to cure in humid air. A dehumidifier in the kitchen helps.',
        },
        {
          title: 'Ahead of a holiday table',
          text: 'If a holiday meal is coming, give the finish extra days to harden beyond the day it feels dry.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can stained wood cabinets be painted white?',
      a: 'Yes. They need degreasing, sanding and a stain-blocking primer so tannins do not tint the white. Open-grain woods like oak show the grain unless a grain filler is used first.',
    },
    {
      q: 'How long should a refinished cabinet finish last?',
      a: 'It depends on prep, product and use. Kitchen cabinets get more wear than bath cabinets. Good cleaning habits and avoiding harsh cleaners extend the life more than anything else.',
    },
    {
      q: 'Does refinishing my cabinets cost less than new ones?',
      a: 'It is usually less expensive because the boxes stay and no counters need to be pulled. Final cost depends on the number of doors, the condition of the boxes and the finish chosen, so get a written scope to compare.',
    },
    {
      q: 'Will my kitchen be unusable while cabinets are refinished?',
      a: 'Parts of it. Doors are removed for several days and the kitchen is dusty during sanding. Plan to move dishes into boxes and set up a temporary spot for coffee and food.',
    },
    {
      q: 'Can the layout change if I refinish?',
      a: 'No. Refinishing keeps the boxes where they are. If you want to move a sink or change the run of cabinets, replacement or partial replacement is the path.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper look at the tradeoffs.',
    },
    {
      label: 'Interior painting in West Boylston',
      href: '/west-boylston/interior-painting',
      note: 'Walls and trim around the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Holden-area Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'Worcester sits just south of West Boylston.',
    },
    {
      label: 'Ask for a cabinet estimate',
      href: '/contact',
      note: 'Send photos and the number of doors and drawers through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'west-boylston/commercial-painting',
  title: 'Commercial Painting in West Boylston, MA',
  description:
    'Commercial painting in West Boylston, MA: offices, shops and multi-unit buildings painted around business hours, with clear scope, access and cleanup.',
  h1: 'Commercial Painting for West Boylston Businesses',
  lede:
    'Offices, storefronts and multi-tenant buildings painted around your hours, with scope, access and cleanup agreed before the first coat.',
  intro: [
    'A business property in West Boylston has to look cared for and keep running while it is painted. Customers reach town along Route 12 on Worcester Street and Route 140, and the building they see from the road is part of the first impression. Inside, staff and visitors still need to work.',
    'Commercial painting is mostly planning: when areas can be closed, how to protect inventory and equipment, and what odor and dry time a given product leaves behind. This page covers how that planning goes, what to ask for in a written scope and how to approach different building types.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Keeping a Worcester Street Shop Open While Walls Change',
      intro: 'The order below helps a job finish without closing the doors.',
      steps: [
        {
          title: 'Walk the site with the person who runs the space',
          desc: 'The owner or manager shows which areas are busiest, where deliveries arrive and which rooms cannot close.',
        },
        {
          title: 'Split the building into zones',
          desc: 'Front of house, back office and storage are painted in separate stages so one area is always usable.',
        },
        {
          title: 'Choose products for odor and dry time',
          desc: 'Low-odor, fast-recoat finishes suit occupied spaces. Heavy-duty coatings suit loading areas and corridors.',
        },
        {
          title: 'Protect fixtures, inventory and floors',
          desc: 'Shelving, counters and equipment are covered or moved. Floors in lobbies get protection that will not slip.',
        },
        {
          title: 'Paint on the agreed schedule, often after hours',
          desc: 'Evenings or weekends reduce disruption. Daytime work is possible with a barrier and clear signage.',
        },
        {
          title: 'Final walk and punch list',
          desc: 'A walk-through with the owner catches touch-ups. Cleanup is finished before the next business day.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Along the Town’s Main Routes',
      intro: 'Each type of property has its own wear patterns and constraints.',
      items: [
        {
          title: 'One-floor offices and professional suites',
          text: 'Quiet interiors with carpet and drywall. Painting is often done over a weekend and focuses on walls, doors and reception trim.',
        },
        {
          title: 'Storefronts and service shops',
          text: 'Exterior signage areas, trim and entry doors take the most attention. Interior refreshes avoid blocking customer paths.',
        },
        {
          title: 'Shops inside old village-era houses',
          text: 'Some businesses sit in older houses or village-era buildings. They bring plaster, deep trim and the need to check for pre-1978 paint.',
        },
        {
          title: 'Apartments over storefronts',
          text: 'Common hallways and stairwells are painted separately from tenant units. Coordination with tenants and a landlord is central.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Presentation Matters on Route 12 and Route 140',
      paragraphs: [
        'West Boylston is a small town of about 7,900 people that sits between Worcester and Sterling, and traffic through it passes along Worcester Street and Route 140. A business there is seen mostly from the road. Faded trim, peeling doors or a tired sign band stand out more than a worn interior.',
        'That is why exterior commercial work often starts with the front: doors, window trim, fascia and any painted masonry. Keeping the visible side fresh is usually more noticeable than repainting every back room.',
        'Inside, the same logic applies to the first thirty feet a customer walks. Reception, waiting areas and restrooms get the attention first, and storage can wait for a later phase.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Commercial Painting Scope Should Spell Out',
      items: [
        'Exact areas to be painted and areas excluded.',
        'Surfaces covered: walls, ceilings, doors, frames, railings, exterior trim.',
        'Working hours and any after-hours or weekend work.',
        'Product type, finish and number of coats.',
        'Access needs: lifts, ladders, parking and delivery coordination.',
        'Protection of furniture, inventory and equipment.',
        'Cleanup, trash removal and final walk-through.',
        'Who handles tenant notices in a multi-unit building.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for High-Traffic Commercial Surfaces',
      columns: ['Area', 'Finish to consider', 'Reason'],
      rows: [
        ['Reception and office walls', 'Eggshell or matte, low odor', 'Looks calm and touches up easily'],
        ['Corridors and stairwells', 'Satin or semi-gloss, scuff-resistant', 'Carts and shoulders leave marks'],
        ['Restrooms and break rooms', 'Satin or semi-gloss, mildew resistant', 'Moisture and frequent cleaning'],
        ['Exterior doors and trim', 'Exterior enamel', 'Handles weather and daily use'],
        ['Warehouse and back-of-house walls', 'Durable commercial coating', 'Withstands impact and washdown'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Across the Business Year',
      items: [
        {
          title: 'Slow seasons for your business',
          text: 'Pick the period when fewer customers come in. For some shops that is January, for others it is mid-summer.',
        },
        {
          title: 'Dry months for exteriors',
          text: 'Exterior commercial work follows the same dry-weather window as residential: late spring through early fall.',
        },
        {
          title: 'Before inspections or lease renewals',
          text: 'A refreshed interior can go in ahead of a lease turnover or a visit from an inspector.',
        },
        {
          title: 'Off-season interior projects',
          text: 'Heated interiors are a good winter project. Work is easier to schedule when exterior jobs pause.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a West Boylston business stay open while it is being painted?',
      a: 'Usually yes, with planning. Work is split into zones, low-odor products are used and the noisiest or most disruptive tasks are scheduled after hours. A written plan helps everyone know what to expect.',
    },
    {
      q: 'What should I decide before asking for a commercial painting estimate?',
      a: 'The areas to paint, the hours you can allow, whether tenants or customers are on site and whether you want exterior work. The more specific the list, the more comparable the estimates will be.',
    },
    {
      q: 'Does a commercial building built before 1978 need lead-safe work?',
      a: 'The EPA rule applies to housing and child care facilities built before 1978, so an apartment building or a day care in an older building is covered. For other commercial spaces, ask the painter what applies to your property.',
    },
    {
      q: 'How is a multi-tenant building painted without upsetting tenants?',
      a: 'Common areas are scheduled with notice, units are painted by agreement and signs mark wet paint. The landlord or manager usually coordinates access, and the painter works to that schedule.',
    },
    {
      q: 'Which finish survives a busy commercial hallway?',
      a: 'A scuff-resistant satin or semi-gloss in a washable formulation. Flat paint marks easily where carts and shoulders touch the wall.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners.',
    },
    {
      label: 'Exterior painting in West Boylston',
      href: '/west-boylston/exterior-painting',
      note: 'Weather and prep issues that apply to a storefront too.',
    },
    {
      label: 'Commercial painting in Shrewsbury',
      href: '/shrewsbury/commercial-painting',
      note: 'The neighboring town to the southeast.',
    },
    {
      label: 'Ask for a commercial estimate',
      href: '/contact',
      note: 'Describe the building, the areas and your open hours in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const westBoylstonHub: LocalPage = {
  key: 'west-boylston',
  title: 'Painters in West Boylston, MA | Mass Painters Pro',
  description:
    'Painting in West Boylston, MA: interior, exterior, cabinet refinishing and commercial work, shaped by reservoir-area humidity and Oakdale-era houses.',
  h1: 'Painting in West Boylston, Massachusetts',
  lede:
    'Four services for a town built around the Wachusett Reservoir, from Oakdale village houses to businesses along Worcester Street.',
  intro: [
    'West Boylston is a Worcester County town of about 7,900 residents with the Wachusett Reservoir at its center. The reservoir was filled in the 1890s and flooded more than 2,200 acres of the town, which changed where people live and how the landscape looks. Landmarks like the Old Stone Church, the Beaman Memorial Public Library and the Oakdale Village Historic District are still part of how the town describes itself.',
    'That setting affects painting. Damp air and shade near the water, older houses in Oakdale with plaster and deep trim, and businesses seen from Route 12 and Route 140 each need a different plan. Below is an overview of the four services and how they apply here.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Shaped by the Reservoir',
      paragraphs: [
        'The reservoir sits in the middle of town and takes in the Stillwater and Quinapoxet Rivers. West Boylston itself does not use its water, which is for Boston. What the town gets from it is a landscape of open water, wetland edge and woodland, and the humidity that goes with it.',
        'Oakdale, on Route 140 on the far side of the reservoir from the town center, is the oldest part of the picture: a 19th-century mill village listed on the National Register in 1996, built mostly in the Greek Revival style. Its houses are the clearest example of why age matters for paint prep.',
        'The rest of West Boylston is mixed. Some streets hold older homes, others newer ones, and the safest approach is to find out when your own house was built before choosing how to prepare it.',
        'Neighbors matter too. Sterling lies to the north, Holden to the west, Worcester to the south, Shrewsbury to the southeast and Boylston to the east, so many owners compare options across town lines. The pages for Worcester and Shrewsbury on this site cover those neighboring areas, and each has its own local details rather than copied text.',
        'Whatever the project, the useful first steps are the same: note what is failing, confirm the age of the building and describe the work in the online estimate form. A clear description lets a painter plan prep, protection and sequencing before arriving, and it makes written scopes easy to compare side by side.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Painting Services Available Here',
      intro: 'Each service has its own page for West Boylston.',
      items: [
        {
          title: 'Boylston rooms, ceilings and trim indoors',
          text: 'Walls, ceilings and trim, with attention to plaster in older houses and lead-safe handling before 1978. See the interior painting page.',
        },
        {
          title: 'Siding, doors and trim outdoors',
          text: 'Siding, trim and doors, with prep aimed at damp, shaded walls and freeze-thaw. See the exterior painting page.',
        },
        {
          title: 'Cabinet makeovers for kitchens and baths in town',
          text: 'Kitchen and bath cabinets refinished instead of replaced when the boxes are sound. See the cabinet refinishing page.',
        },
        {
          title: 'Offices, shops and multi-unit buildings',
          text: 'Offices, shops and multi-unit buildings painted around business hours. See the commercial painting page.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a West Boylston Painting Project Started',
      steps: [
        {
          title: 'Decide what is being painted',
          desc: 'List the rooms, the exterior surfaces or the cabinets, and note any trouble spots such as stains or peeling.',
        },
        {
          title: 'Find out when the building was built',
          desc: 'The year affects whether lead-safe practices apply and how old paint layers are handled.',
        },
        {
          title: 'Send the details through the online form',
          desc: 'Request a free estimate on the site, describing the project and attaching a few photos if you can.',
        },
        {
          title: 'Compare written scopes',
          desc: 'Look for prep steps, number of coats, protection and cleanup in each estimate.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Local Facts to Keep in Mind Before You Paint',
      items: [
        'Houses built before 1978 fall under the EPA rule for lead-safe work when a paid contractor disturbs paint.',
        'Shaded north walls near the reservoir hold moisture and grow mildew.',
        'Oakdale houses often have plaster walls and wide trim that take extra prep.',
        'Exterior painting needs dry surfaces, so late spring through early fall is the usual window.',
        'Businesses on Route 12 and Route 140 are seen from the road, so the front often comes first.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Fits Which Situation',
      columns: ['Situation', 'Likely service', 'Why'],
      rows: [
        ['Faded walls and scuffed trim', 'Interior painting', 'A repaint refreshes without remodeling'],
        ['Peeling siding on a shaded wall', 'Exterior painting', 'Needs scraping, priming and caulk'],
        ['Worn but solid kitchen cabinets', 'Cabinet refinishing', 'Keeps the layout and changes the surface'],
        ['A storefront with tired trim', 'Commercial painting', 'Planned around open hours'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'West Boylston Through the Painting Year',
      items: [
        {
          title: 'Reservoir-town winter',
          text: 'Interior work and cabinets fit well, with heat on and windows closed.',
        },
        {
          title: 'Mud-season spring',
          text: 'Exterior prep begins as the ground thaws and walls dry out.',
        },
        {
          title: 'Humid West Boylston summer',
          text: 'Prime exterior painting season, with attention to humidity near the water.',
        },
        {
          title: 'Leaf-fall autumn',
          text: 'A second exterior window, and a good time for kitchens before the holidays.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in West Boylston, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for the town, and you can request a free estimate through the online form.',
    },
    {
      q: 'Why does paint fail faster on some West Boylston houses?',
      a: 'Humidity and shade near the reservoir keep some walls damp, and freeze-thaw cycles push water out of wood. Houses with poor prep, open caulk or overgrown vegetation fail sooner.',
    },
    {
      q: 'How do I request an estimate for a project in West Boylston?',
      a: 'Use the online form on the site. Describe what you want painted, the approximate age of the building and any problem areas, and add photos if you can.',
    },
    {
      q: 'Does the age of my West Boylston house change how it is painted?',
      a: 'Yes. A house built before 1978 may have lead-based paint, which means lead-safe work practices when a paid contractor disturbs it. Older houses also tend to have plaster and thicker paint layers that need more prep.',
    },
    {
      q: 'Can painters serve the towns around West Boylston too?',
      a: 'The site has pages for neighboring towns including Shrewsbury, Worcester and Grafton. Each has its own local details, so check the town page nearest you.',
    },
  ],
  links: [
    {
      label: 'Interior painting in West Boylston',
      href: '/west-boylston/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in West Boylston',
      href: '/west-boylston/exterior-painting',
      note: 'Damp, shaded walls and the season window.',
    },
    {
      label: 'Cabinet refinishing in West Boylston',
      href: '/west-boylston/cabinet-refinishing',
      note: 'Refinish versus replace.',
    },
    {
      label: 'Commercial painting in West Boylston',
      href: '/west-boylston/commercial-painting',
      note: 'Open-hours planning for businesses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Online form, no obligation.',
    },
  ],
};

export const westBoylstonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
