import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BOSTON, MA — research sheet and pages.
 *
 * Sources opened for this city:
 *  - boston.gov/historic-district/back-bay-architectural-district (BBAC review of exterior work)
 *  - boston.gov/departments/landmarks-commission (the ten designated districts)
 *  - boston.gov/neighborhoods and en.wikipedia.org Neighborhoods_in_Boston (neighborhood list)
 *  - en.wikipedia.org Three-decker_(house) (three-decker numbers and neighborhoods)
 *  - en.wikipedia.org Back_Bay,_Boston and boston.gov Back Bay page (filled land, brownstones, streets)
 *  - epa.gov/lead/renovation-repair-and-painting-program (RRP rule)
 */

const BBAC: PermitFact = {
  authority: 'Back Bay Architectural Commission',
  sourceUrl: 'https://www.boston.gov/historic-district/back-bay-architectural-district',
  sourceLabel: 'boston.gov — Back Bay Architectural District',
  rules: [
    'The City’s Back Bay page says all proposed exterior work in the Back Bay Architectural District is subject to the review of the Back Bay Architectural Commission.',
    'It also says approval has to be in hand before any exterior work begins.',
    'For work that is approved, the decision letter is what you use to obtain your building permit from the building department.',
    'The page does not spell out whether repainting alone counts as exterior work, so ask the commission staff about a visible color or material change before paint is ordered.',
  ],
};

const DISTRICTS: PermitFact = {
  authority: 'Boston Landmarks Commission',
  sourceUrl: 'https://www.boston.gov/departments/landmarks-commission',
  sourceLabel: 'boston.gov — Boston Landmarks Commission',
  rules: [
    'The Landmarks Commission page lists ten designated districts: Aberdeen, Back Bay, Bay Village, Beacon Hill, Bay State Road/Back Bay West, Fort Point Channel, Highland Park, Mission Hill Triangle, St. Botolph and the South End Landmark District.',
    'The page says the Commission and the district commissions recognize and protect the city’s heritage, so a house in one of these districts sits under a review body that a house elsewhere does not.',
    'Rules differ from one district to the next, so the first step on a historic block is confirming your address and what that district’s commission reviews.',
  ],
};

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA’s page says anyone paid to perform work that disturbs painted surfaces in homes, child care facilities and preschools built before 1978 must be certified in lead-safe work practices.',
    'The requirement covers firms of every size, including sole proprietorships, and the firm itself has to be certified.',
    'The rule applies if you rent out all or part of your home, run a child care center in your home, or buy, renovate and sell homes for profit.',
    'EPA lists Massachusetts among the states authorized to run their own version of the program, so ask a contractor which certification they hold.',
  ],
};

export const bostonProfile: CityProfile = {
  slug: 'boston',
  county: 'Suffolk County',
  zips: ['02108–02137 (most of the city)', '02163', '02199', '02210', '02215'],
  areas: [
    'Back Bay', 'Beacon Hill', 'Bay Village', 'South End', 'North End', 'West End', 'Downtown',
    'Charlestown', 'East Boston', 'South Boston', 'Fenway-Kenmore', 'Allston', 'Brighton',
    'Jamaica Plain', 'Mission Hill', 'Roxbury', 'Dorchester', 'Mattapan', 'Roslindale',
    'West Roxbury', 'Hyde Park',
  ],
  housing:
    'Boston’s housing is old and varied. Back Bay holds three- to five-story brownstones on land filled between 1859 and about 1900; Bay Village is mostly Greek Revival row houses; and the streetcar-era neighborhoods of Dorchester, Roxbury, Mattapan and Jamaica Plain are known for three-deckers, of which the city had over 15,000 by 1920. Three-deckers built from 1870 to 1920 typically use balloon framing. Condo conversions of rowhouses and triple-deckers are common, along with newer mid-rise and high-rise buildings downtown and along the waterfront.',
  ground:
    'Much of inner Boston stands on filled land: Back Bay was reclaimed from the Charles River basin, and the City’s own page describes landfilling that created over 450 acres of usable land by the 1880s. The city sits on Boston Harbor, an arm of Massachusetts Bay, so waterfront neighborhoods such as East Boston, Charlestown, South Boston and the Seaport get wind and salt air that streets inland do not. Winters bring freeze-thaw cycles and road salt.',
  landmarks: [
    'Boston Harbor and the Charles River Esplanade',
    'Back Bay Fens and the Prudential Center',
    'Copley Place and Newbury Street',
    'Fort Point Channel Landmark District',
    'Logan Airport (East Boston)',
    'Longwood Medical Area (Fenway-Kenmore)',
    'Beacon Hill Historic District',
  ],
  roads: ['Storrow Drive', 'Massachusetts Turnpike', 'Commonwealth Avenue', 'Boylston Street', 'Newbury Street', 'Beacon Street', 'Massachusetts Avenue'],
  permits: [BBAC, DISTRICTS, RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'boston/interior-painting',
  title: 'Interior Painting in Boston, MA: Old Plaster & Trim',
  description:
    'Interior painting for Boston brownstones, triple-deckers and condos: plaster repair, trim, tall ceilings and lead-safe prep in pre-1978 homes.',
  h1: 'Interior Painters for Boston Brownstones, Triple-Deckers and Condos',
  lede:
    'Repainting rooms in a city where the walls, ceilings and trim are often a century old and every stairwell is a logistics problem.',
  intro: [
    'Boston interiors rarely look like a suburban box. A Back Bay brownstone has tall rooms with ornate trim, a three-decker in Dorchester or Jamaica Plain has three near-identical floors stacked above each other, and a South End condo may be one converted parlor floor with a bay window and a shared hallway. The paint is the easy part. The prep, the access and the age of what is underneath decide how a job goes.',
    'The City’s own page says Back Bay was built on land filled between 1859 and about 1900, and the city had over 15,000 three-deckers by 1920. Houses of those eras carry many coats of paint. This page walks through what that means for a room, a stairwell or a whole unit, and what to ask whoever you invite to quote it.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Century-Old Boston Rooms Hide Under the Paint',
      intro: 'Four conditions turn up again and again when a Boston interior is opened up for repainting.',
      items: [
        {
          title: 'Layers of old coatings on trim',
          text: 'Window casings, baseboards and crown molding on a pre-war house can hold many coats. Stripping or heavy sanding is sometimes needed so detail still reads as detail instead of soft, rounded edges.',
        },
        {
          title: 'Plaster with hairline and map cracks',
          text: 'Plaster over lath moves with the seasons. Cracks reopen after a year if they are only skimmed with paint, so they need to be opened, bridged and filled.',
        },
        {
          title: 'Ceiling stains from the unit above',
          text: 'In stacked buildings, a leak upstairs can stain the ceiling below. The source has to be found and fixed before any primer goes on, or the stain comes back through.',
        },
        {
          title: 'Radiator and steam-pipe heat',
          text: 'Walls behind and around radiators cook through every winter. Paint and primer that tolerate heat and sealed bare patches hold better than a quick wall coat.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting a Pre-1978 Boston Unit: What the EPA Rule Says',
      intro:
        'Most of Boston’s housing stock was built long before 1978, so this federal rule touches a large share of interior jobs done for pay.',
      permit: RRP,
    },
    {
      kind: 'prose',
      heading: 'Tall Ceilings, Bay Windows and the Rooms Boston Actually Has',
      paragraphs: [
        'In a brownstone parlor floor, ceilings are often much higher than a modern ceiling, and that changes the job. Scaffolding or a stable platform replaces a stepladder, and cutting in around plaster medallions and crown molding takes time. A room that looks small on the floor plan can take longer than a bigger suburban room.',
        'Bay windows, shutters, built-in cabinets and ornate mantels add surfaces that are all trim. In a typical three-decker, the kitchen and bath get hit hardest by steam and grease and deserve a more washable finish, while front rooms with simple walls can take a flat or matte finish that hides plaster waves.',
        'Condo owners have an extra set of questions: building rules on work hours, elevator use and protecting common hallways. Ask the management office before you set a date. Many buildings expect a certificate of insurance from any contractor who works inside.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Boston Walls, Ceilings and Woodwork',
      intro: 'A starting point, not a rule. The right finish depends on the surface and on how the room gets used.',
      columns: ['Surface', 'Common finish', 'Why it fits Boston homes', 'Watch for'],
      rows: [
        ['Plaster walls in living rooms', 'Matte or flat', 'Softens waves and patched areas in old plaster.', 'Marks show easily where kids and furniture touch the wall.'],
        ['Kitchen and bath walls', 'Eggshell or satin', 'Wipes clean after steam, cooking and daily use.', 'Higher sheen highlights every patch, so prep matters more.'],
        ['Baseboards, casings, doors', 'Semi-gloss or satin enamel', 'Takes bumps and cleaning in narrow hallways.', 'Brush marks on a thick coat; sand between coats.'],
        ['Ceilings', 'Flat', 'Hides roller marks and the uneven surface of old ceilings.', 'Stain-blocking primer first over water marks.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Interior Job in a Stacked Building Is Sequenced',
      intro: 'A realistic order of work for a unit with neighbors above and below.',
      steps: [
        { title: 'Walk the unit and read the walls', desc: 'Notes on cracks, stains, trim condition and what needs lead-safe handling, written down before any number is discussed.' },
        { title: 'Protect the way in and out', desc: 'Stairwell, hallway floors and elevator get covered so common areas stay clean for the neighbors.' },
        { title: 'Repair before paint', desc: 'Plaster cracks opened and filled, loose paint removed, nail pops set, caulk renewed at trim lines.' },
        { title: 'Prime where it counts', desc: 'Stain blockers on water marks, bonding primer on glossy old enamel, spot primer on repairs.' },
        { title: 'Ceilings first, then walls, then trim', desc: 'The order keeps drips from landing on finished surfaces and lets the trim coat go on last.' },
        { title: 'Walk it again in daylight', desc: 'Touch-ups are marked with tape and fixed while the room is still empty of furniture.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Interior Paint Job in Boston',
      items: [
        'Was the house or unit built before 1978, and has the contractor said how they will handle disturbed paint?',
        'Who protects the shared stairwell, hallway and elevator, and does the building require insurance paperwork?',
        'Are plaster cracks being opened and filled, or just covered with a coat of paint?',
        'Which rooms are getting a more washable finish, and why?',
        'How are radiators, built-ins and mantels being masked or removed?',
        'Where will furniture go while each room is done?',
        'What exactly is included: ceilings, closets, doors, both sides of trim?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I paint the high ceilings in my Boston brownstone?',
      a: 'It takes a stable platform or scaffold rather than a ladder, extra time to cut in around crown molding, and a flat finish so lap marks do not show. Ask how access will be handled and whether plaster details will be masked or painted.',
    },
    {
      q: 'Is my Boston triple-decker unit likely to have lead paint?',
      a: 'Any home built before 1978 can. The city’s three-deckers largely date from 1870 to 1920, so assume it until testing says otherwise, and ask that disturbed surfaces be handled with lead-safe practices.',
    },
    {
      q: 'Do I need landlord or condo board approval before painting my apartment?',
      a: 'Often, yes. Leases commonly limit color changes, and condo rules may cover work hours, elevator use and insurance. Check your lease or documents before you schedule work, and keep approvals in writing.',
    },
    {
      q: 'Why do cracks keep coming back through fresh paint on my plaster walls?',
      a: 'Plaster over lath shifts as the building heats and cools. A crack painted over without being opened and bridged will reappear. Proper repair costs more time at first but usually lasts longer.',
    },
    {
      q: 'Can one unit be painted while neighbors live above and below?',
      a: 'Yes. The work is planned around shared stairs, noise and dust, with protection on common areas. A good contractor will ask about building quiet hours and let neighbors know before the first day.',
    },
  ],
  links: [
    { label: 'Exterior painting for Boston’s brick and clapboard', href: '/boston/exterior-painting', note: 'The outside of the same buildings, where salt air and historic review matter.' },
    { label: 'Cabinet refinishing in Boston kitchens', href: '/boston/cabinet-refinishing', note: 'Often done in the same visit as a kitchen repaint.' },
    { label: 'Painting in Cambridge, MA', href: '/cambridge/interior-painting', note: 'Across the Charles, with a similar mix of older multi-family housing.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading before you disturb old coatings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the form to describe the unit and photos of the walls.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'boston/exterior-painting',
  title: 'Exterior Painting in Boston: Salt Air & Historic Blocks',
  description:
    'Exterior painting in Boston: harbor wind and salt, freeze-thaw, clapboard three-deckers, brick and trim, plus what historic district review covers.',
  h1: 'Exterior House Painting in Boston, Massachusetts',
  lede:
    'Paint that has to cope with harbor wind, road salt, winter freeze-thaw and, on some blocks, a review board that has a say in the color.',
  intro: [
    'An exterior in Boston is judged by the weather first. The city sits on Boston Harbor, an arm of Massachusetts Bay, so East Boston, Charlestown, South Boston and the waterfront get wind and salt air that Roslindale or West Roxbury streets do not. Every neighborhood then gets the same winters, with freeze-thaw cycles that open every gap in a paint film.',
    'The second factor is who owns the view. Ten designated districts are listed by the Boston Landmarks Commission, and the City says all proposed exterior work in the Back Bay Architectural District is subject to commission review. Whether you own a clapboard three-decker in Dorchester or a brownstone on a historic block, find out which rules apply before the first scaffold goes up.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Painting Year on a Boston Exterior',
      intro: 'Paint needs dry surfaces and moderate temperatures to cure. Here is how the calendar usually plays out.',
      items: [
        { title: 'Late March through April', text: 'Walls are still damp from the melt. Good for inspection, estimates and scheduling, but wood is often too wet for a reliable coat.' },
        { title: 'May and June', text: 'A common window for exterior work: warmer, drier air, but sea fog and sudden rain can still stop a day on the waterfront side of town.' },
        { title: 'July and August', text: 'Hot walls dry paint too quickly in direct sun, so crews follow the shade around the building and avoid painting a surface that is hot to the touch.' },
        { title: 'September and October', text: 'Cooler nights and lower humidity suit finish coats; the clock is the first cold snap, because paint labels set minimum temperatures.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Back Bay Review and the Other Nine Historic Districts',
      intro: 'On a protected block, the color and the materials may not be only your decision. Two City pages are worth reading first.',
      permit: BBAC,
    },
    {
      kind: 'compare',
      heading: 'Siding and Trim Types Common in Boston, and How Each Takes Paint',
      columns: ['Surface', 'Where you see it', 'Prep it needs', 'Typical trouble'],
      rows: [
        ['Wood clapboard', 'Three-deckers and older frame houses in Dorchester, Roxbury, Jamaica Plain', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints', 'Peeling on sun-baked south and west faces'],
        ['Painted brick or masonry', 'Row houses, older mixed-use buildings', 'Repoint failed joints first, then breathable masonry coatings', 'Moisture trapped behind a coating that does not let it out'],
        ['Wood trim, cornices, window casings', 'Nearly every pre-war building', 'Rot checks, epoxy or wood replacement, then prime and two coats', 'Open end grain and sill joints that take water'],
        ['Fiber-cement and vinyl', 'Newer renovations and additions', 'Wash, light scuff, use paint made for the material', 'Color limits on vinyl, since dark colors can warp it'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Why Paint Fails Early Near Boston Harbor',
      items: [
        { title: 'Salt film on the surface', text: 'Salt-laden air leaves a residue that blocks adhesion. Washing walls with clean water before scraping matters more near the water than inland.' },
        { title: 'Wind-driven rain on exposed faces', text: 'The side of a building that takes the storm gets wetter and fails first, so it often needs more prep than the sheltered side.' },
        { title: 'Freeze-thaw at joints', text: 'Water sneaks into a failed caulk line, freezes and pops the paint off the board around it. Sealing joints is paint prep, not decoration.' },
        { title: 'Roofline and gutter splash', text: 'Overflowing gutters stain and rot the trim below them. Fix drainage first, or the paint you put on will fail in the same spot.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Boston Exterior',
      steps: [
        { title: 'Find out what the block requires', desc: 'Confirm whether your address is in a designated district and what that district reviews before choosing colors.' },
        { title: 'Wash and let it dry', desc: 'Remove salt, dirt and chalking, then wait for surfaces to be properly dry before scraping.' },
        { title: 'Scrape, sand and treat bare wood', desc: 'Loose paint comes off, rotted wood is repaired or replaced, and bare wood is primed the same day where possible.' },
        { title: 'Handle old coatings carefully', desc: 'For a pre-1978 building, lead-safe containment goes around the work area and debris is cleaned up thoroughly.' },
        { title: 'Caulk, then coat', desc: 'Joints are sealed with a flexible exterior caulk, then two coats go on in conditions the label allows.' },
        { title: 'Check the details', desc: 'Sills, undersides, doors and railings get a last look before scaffolding comes down.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Triple-Deckers, Row Houses and the Access Problem',
      paragraphs: [
        'A three-decker may be three stories on a narrow lot with a neighbor’s wall close by. Ladders and scaffolding need permission, space and care; sometimes a neighbor’s yard or sidewalk space has to be negotiated. The City’s own page says these buildings were built in huge numbers in Dorchester, Roxbury, Mattapan and Jamaica Plain, and many have porches that need as much attention as the siding.',
        'Brick row houses bring a different job. Painting brick that was left unpainted is a long-term commitment, and repointing deteriorated mortar comes before any coating. Cornices and window hoods up high are the parts most exposed to weather, and the hardest to reach.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Anyone Quoting a Boston Exterior',
      items: [
        'Is my address in a historic district, and has someone checked what approval is needed?',
        'How will you protect sidewalks, neighbors’ property and plantings during scaffolding?',
        'What is the plan for rotted wood: repair, replacement or paint over?',
        'If the house predates 1978, how is lead-safe work handled and cleaned up?',
        'What are the minimum temperature and dryness limits for the paint you will use?',
        'Which sides of the building take the worst weather, and will they get extra prep?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need approval to repaint the outside of a house in Boston?',
      a: 'It depends on where the house is. The City says all exterior work in the Back Bay Architectural District is subject to commission review, and nine other districts exist. Outside a district, no commission review applies, but check with the City if unsure.',
    },
    {
      q: 'What is the best season to paint a Boston exterior?',
      a: 'Late spring and early fall are common because temperatures are moderate and humidity is lower. Summer can work if work follows the shade, and the timing also depends on how the walls have dried.',
    },
    {
      q: 'Does living near the harbor change how often a house needs paint?',
      a: 'It can. Salt air and wind-driven rain wear coatings faster on exposed faces. Proper washing and prep, flexible caulk and quality coatings help a finish hold up longer there.',
    },
    {
      q: 'Can you paint a three-decker without blocking the neighbors?',
      a: 'It takes planning. Staging on a tight lot may need permission from neighbors and care on sidewalks. Ask contractors how they will set up ladders or scaffolding and keep walkways clear.',
    },
    {
      q: 'Is brick better painted or left natural in Boston?',
      a: 'Unpainted brick that is sound is usually best left alone, because paint is hard to undo. Where brick is already painted or deteriorating, repointing and a breathable coating are the usual steps.',
    },
  ],
  links: [
    { label: 'Interior painting in Boston', href: '/boston/interior-painting', note: 'Plaster, trim and lead-safe prep inside the same buildings.' },
    { label: 'Choosing exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Coating types and weather limits explained.' },
    { label: 'Exterior painting in Quincy, MA', href: '/quincy/exterior-painting', note: 'Another harbor-side city to the south.' },
    { label: 'Exterior painting in Somerville, MA', href: '/somerville/exterior-painting', note: 'Triple-deckers and tight lots north of Boston.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Send photos of the facade and the address through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'boston/cabinet-refinishing',
  title: 'Cabinet Refinishing in Boston: Galley & Condo Kitchens',
  description:
    'Cabinet refinishing for Boston kitchens: galley layouts in brownstones, condo kitchens, built-ins and when refinishing beats a full replacement.',
  h1: 'Kitchen Cabinet Refinishing for Boston Homes',
  lede:
    'Refinishing cabinets in kitchens that are small, old, shared with a neighbor’s wall, or packed into a converted rowhouse floor.',
  intro: [
    'Many Boston kitchens are small by suburban standards. A brownstone floor-through, a triple-decker flat or a condo carved from a former parlor might have a galley or a compact L, with cabinets that were fitted around chimneys, pipe chases and odd walls. Replacing them can mean new floor plans, new permits and weeks without a stove.',
    'Refinishing keeps the boxes and doors you already have. This page covers when that makes sense in a Boston kitchen, what the work involves, and what to ask. It does not quote prices, because condition, door count and finish decide those.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Boston Kitchen Comparison',
      intro: 'The right choice usually turns on the condition of the boxes, not the doors.',
      columns: ['Option', 'What happens', 'Fits when', 'Leaves you with'],
      rows: [
        ['Refinish in place or in shop', 'Doors and frames cleaned, repaired, primed and sprayed or brushed', 'Boxes are sound and the layout works', 'The same layout in a fresh color'],
        ['Reface', 'New doors and drawer fronts over existing boxes', 'You want different door styles', 'Updated look, same boxes'],
        ['Replace', 'Cabinets removed, new ones installed', 'Boxes are damaged or the layout does not work', 'A new kitchen, new timeline, new disruption'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Galley Kitchens, Pipe Chases and the Boston Floor Plan',
      paragraphs: [
        'In row houses and converted flats, cabinets are often built to fit a specific wall rather than bought as standard sizes. That is a reason to keep them: a replacement set has to be measured, ordered and fitted around the same awkward geometry. Where the doors are solid wood, refinishing treats that wood as a feature.',
        'Condo kitchens have another constraint, which is who else lives nearby. Spraying in a shared building needs planning for ventilation, masking and neighbors, so ask whether doors will be taken to a shop or finished on site, and how the unit and common areas will be protected.',
        'Steam and cooking grease build up on cabinets over decades, and in older kitchens that film is the first thing that blocks adhesion. A degreasing step is not optional there.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Runs in an Occupied Boston Kitchen',
      steps: [
        { title: 'Label and remove doors and hardware', desc: 'Every door and drawer front is numbered so it returns to the same opening.' },
        { title: 'Degrease and deep clean', desc: 'Cooking residue is removed from faces and edges, or the new coating will not stick.' },
        { title: 'Repair what can be repaired', desc: 'Dings filled, loose joints reglued, old hinge holes plugged if hardware is changing.' },
        { title: 'Sand and prime with a bonding primer', desc: 'A primer made for slick or previously finished surfaces gives the topcoat something to hold.' },
        { title: 'Finish coats in a controlled space', desc: 'Doors are finished flat and dust-free where possible, then allowed to cure before they are rehung.' },
        { title: 'Reinstall, adjust, check', desc: 'Doors are rehung, hinges adjusted so gaps are even, and the finish is inspected in daylight.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Cabinet Problems in Older Boston Kitchens',
      items: [
        { title: 'Painted-shut doors and drawers', text: 'Generations of coats can glue a door to its frame. These need to be freed, sanded and fitted again before refinishing.' },
        { title: 'Swollen doors near the sink and dishwasher', text: 'Water damage to the bottom of a door may be fixable, but a delaminated panel is better replaced and matched.' },
        { title: 'Yellowed varnish and worn edges', text: 'Old clear finishes darken with age. Refinishing can brighten them, or switch to a painted finish.' },
        { title: 'Mismatched cabinets added over decades', text: 'A kitchen that was extended in stages can have different door styles. Refinishing in one color brings them together.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Your Boston Cabinets Are Touched',
      items: [
        'Are the cabinet boxes in good shape, or is damage the real issue?',
        'Will doors be finished on site or in a shop, and for how many days is the kitchen affected?',
        'What product is used and how is it prepared to stand up to cleaning?',
        'Is the cabinet paint old enough to be pre-1978, and will it be tested or treated as lead-containing?',
        'How will floors, appliances and the shared hallway be protected?',
        'Who handles hardware changes and filling old holes?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Cabinet Refinishing Fits the Boston Calendar',
      items: [
        { title: 'Winter', text: 'Windows stay closed, so ventilation takes planning and humidity slows curing. Heat and a dry space help.' },
        { title: 'Spring and fall', text: 'Moderate temperatures and an open window make spray finishes easier to manage.' },
        { title: 'Summer', text: 'Warm, dry days speed curing, but humid days can slow it. Plan around the forecast.' },
        { title: 'Before holidays and guests', text: 'Because cabinets must cure before heavy use, finish well before an event rather than the week of.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will refinishing work on my brownstone’s original kitchen cabinets?',
      a: 'Often, if the boxes are structurally sound. Original solid-wood doors can usually be repaired and refinished. Delaminated or water-damaged parts may need replacement and matching.',
    },
    {
      q: 'How long is a Boston kitchen unusable during a cabinet refinish?',
      a: 'It varies with the number of doors and finish type. Doors taken to a shop cut the time the kitchen is disrupted, and curing time before heavy use adds to it. Ask for a schedule in writing.',
    },
    {
      q: 'Can cabinets be refinished in a condo without disturbing neighbors?',
      a: 'Usually, with planning. Shop finishing reduces fumes and noise in the building, and any on-site work needs ventilation and protection of shared halls. Check your condo rules for work hours first.',
    },
    {
      q: 'Is it worth refinishing a small galley kitchen instead of replacing it?',
      a: 'Often. A small kitchen with custom-fitted cabinets can be costly and slow to replace, while refinishing keeps the layout. If the layout itself is the problem, replacement may be better.',
    },
    {
      q: 'What finish holds up best on cabinets that get steam and cooking?',
      a: 'A durable, cleanable coating over a bonding primer on well-degreased surfaces. Ask what product is used and how it cures, since a hard cure matters more than the brand name.',
    },
  ],
  links: [
    { label: 'Interior painting in Boston', href: '/boston/interior-painting', note: 'Walls, ceilings and trim in the same kitchen.' },
    { label: 'Cabinet painting vs. replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Cabinet refinishing in Brookline, MA', href: '/brookline/cabinet-refinishing', note: 'A neighboring town with many older kitchens.' },
    { label: 'Cabinet refinishing in Cambridge, MA', href: '/cambridge/cabinet-refinishing', note: 'Similar condo and multi-family kitchens across the river.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Upload kitchen photos with the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'boston/commercial-painting',
  title: 'Commercial Painting in Boston, MA: Offices & Retail',
  description:
    'Commercial painting in Boston: after-hours scheduling, occupied offices, shops and restaurants, high-rise common areas and historic storefronts.',
  h1: 'Commercial Painters for Boston Offices, Shops and Buildings',
  lede:
    'Repainting spaces that people work in, shop in and walk through every day, from Downtown Crossing floors to a corner storefront.',
  intro: [
    'Commercial work in Boston is mostly a scheduling and access job. Downtown includes Downtown Crossing, the Financial District and Government Center; Newbury and Boylston Streets are a shopping district beside the Prudential Center and Copley Place; the Longwood Medical Area sits in Fenway-Kenmore. Each has its own rhythm of tenants, deliveries and hours.',
    'That means the paint is rarely the hard part. Loading docks, freight elevators, building rules and the people already using the space shape the plan. Below is how an owner, tenant or property manager can think about it, and what to ask before agreeing to a schedule.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'What a Boston Property Manager Should Confirm Up Front',
      intro: 'Most delays in downtown buildings come from paperwork and access, not painting.',
      items: [
        'Does the building require a certificate of insurance and a list of workers before anyone enters?',
        'Is a freight elevator or loading dock available, and in which hours?',
        'Which areas can be shut down, and which must stay open to tenants or customers?',
        'Are there noise or odor limits in a shared building during business hours?',
        'Who approves colors: the owner, the landlord, the franchise or a design team?',
        'Where can materials be staged without blocking exits or fire access?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Space Types and Their Own Painting Demands',
      items: [
        { title: 'Offices and shared floors', text: 'Work is often done in zones so teams keep working. Low-odor products and good ventilation matter in a closed floor.' },
        { title: 'Retail and storefronts', text: 'Shops want fast turnarounds and tidy edges. Frames, trim and display walls often need a durable finish.' },
        { title: 'Restaurants and cafés', text: 'Kitchens and dining rooms see grease and steam, so washable, scrubbable finishes and careful prep are key.' },
        { title: 'Medical and lab-adjacent space', text: 'Cleanable surfaces and infection-control rules may apply; ask the facility what its requirements are before choosing a product.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around a Working Boston Building',
      steps: [
        { title: 'Survey while the space is in use', desc: 'See how people actually move through it, so the plan avoids their busiest hours.' },
        { title: 'Decide zones and sequence', desc: 'Break the work into sections that can be closed, painted and reopened one at a time.' },
        { title: 'Choose the work window', desc: 'Nights, weekends or early mornings, depending on the lease, the building and the tenants.' },
        { title: 'Protect floors, fixtures and furniture', desc: 'Everything stays covered or moved, and corridors stay clear of tools.' },
        { title: 'Paint and cure in order', desc: 'Ceilings, walls, then trim, with enough drying time that the space reopens without smell or marks.' },
        { title: 'Walk the space with the manager', desc: 'A punch list is made and corrected before the area is handed back.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Picks for Downtown Boston Commercial Surfaces',
      columns: ['Area', 'Finish', 'Why', 'Trade-off'],
      rows: [
        ['Lobbies and corridors', 'Scrubbable eggshell or satin', 'Takes luggage, carts and daily touching.', 'Shows wall flaws more than flat paint.'],
        ['Open office walls', 'Matte or low-sheen', 'Low glare under overhead lights.', 'Needs gentler cleaning.'],
        ['Restrooms and kitchens', 'Semi-gloss or high-performance coating', 'Handles moisture and frequent wiping.', 'Prep must be flawless.'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Resists scuffs and chipping.', 'Cure time before use.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Rhythms in Downtown and Neighborhood Business Districts',
      intro: 'Foot traffic, deliveries and weather all change what a good work window looks like.',
      items: [
        { title: 'Winter slowdowns', text: 'Some retail and restaurant businesses have quieter weeks after the holidays, which can suit interior repainting.' },
        { title: 'Academic calendar pressure', text: 'Near campuses and hospitals, move-in and semester starts bring heavy traffic, so plan around them.' },
        { title: 'Summer for storefronts', text: 'Dry, warm weather suits exterior doors, frames and signage backgrounds.' },
        { title: 'Holiday season blackout', text: 'Many shops avoid any disruption in the weeks before the holidays, so book earlier in the fall.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting a Storefront or Building Face in a Historic District',
      intro: 'Retail and office buildings on historic blocks can have their exteriors reviewed.',
      permit: DISTRICTS,
    },
    {
      kind: 'prose',
      heading: 'Mixed-Use Buildings, Older Brick and Newer Towers',
      paragraphs: [
        'The City’s own page notes that commercial uses on Newbury Street began in the early twentieth century, in some cases adapting existing row houses. That mix of old residential structure and commercial tenant is common, and it means shop interiors can have old plaster, tall ceilings and trim like a home, with commercial traffic.',
        'Newer towers are different. Common areas are large, repetitive, and repainted on a cycle by property managers. There the work is a logistics exercise: floors, elevators, and weekend access matter as much as the product.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Boston office be repainted without closing it?',
      a: 'Often, by working in zones and after hours. The plan depends on the lease, the layout and tenants. Ask for a written sequence showing which area is out of use and when.',
    },
    {
      q: 'What paperwork do downtown Boston buildings usually ask contractors for?',
      a: 'Commonly a certificate of insurance, a worker list and booked elevator time. Requirements vary by building, so the property manager is the right source.',
    },
    {
      q: 'Should a restaurant repaint during a closure or around service?',
      a: 'A short closure is often cleaner and safer than painting around service, especially for kitchens and dining rooms. Planning around local health inspections is also a good idea.',
    },
    {
      q: 'How do tenants coordinate paint changes with a landlord in Boston?',
      a: 'Check the lease for color and alteration clauses, then get approval in writing. Some leases require a return to original colors at move-out.',
    },
    {
      q: 'Does a storefront on a historic block need approval before repainting?',
      a: 'Possibly. Boston has ten designated districts, each with its own review body. Check your address with the City before changing exterior color or materials.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice for owners and managers.' },
    { label: 'Interior painting in Boston', href: '/boston/interior-painting', note: 'When the property includes residential units too.' },
    { label: 'Commercial painting in Cambridge, MA', href: '/cambridge/commercial-painting', note: 'Offices and lab space across the river.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space and your access hours in the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'boston',
  title: 'Painting Contractor in Boston, MA | Mass Painters Pro',
  description:
    'Interior, exterior, cabinet and commercial painting in Boston, from Back Bay brownstones to Dorchester three-deckers. Request a free estimate online.',
  h1: 'Painting in Boston, Massachusetts: Neighborhood by Neighborhood',
  lede:
    'Boston is dozens of different buildings and blocks; the right paint plan depends on which one you live or work in.',
  intro: [
    'Boston has 23 neighborhoods on the City’s own list, from Allston and Back Bay to Roslindale and West Roxbury. They do not paint alike. A Back Bay brownstone sits on land filled from the Charles River basin, a Dorchester three-decker belongs to a streetcar-era building boom, and an East Boston house faces the harbor.',
    'This page is a guide to how those differences change a painting project, and where to go next for interior, exterior, cabinet or commercial work. Mass Painters Pro serves Massachusetts, and you can request a free estimate with the online form.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Boston Property, Four Painting Starting Points',
      items: [
        { title: 'Brownstones and row houses', text: 'Back Bay has three- to five-story brownstones, and Bay Village is mostly Greek Revival row houses. Trim detail and historic review dominate the planning.' },
        { title: 'Three-deckers', text: 'The city had over 15,000 by 1920, concentrated in Dorchester, Roxbury, Mattapan and Jamaica Plain. Access, lead-safe prep and shared stairs shape the work.' },
        { title: 'Condos and converted flats', text: 'Building rules, shared halls and neighbors are part of every interior job.' },
        { title: 'Commercial and mixed-use', text: 'Shops, offices and restaurants need after-hours work and tidy handover.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Filled Land, Harbor Wind and a Four-Season Climate',
      paragraphs: [
        'Much of inner Boston is made land. The City describes landfilling that created over 450 acres by the 1880s, and Back Bay was finished around 1900. Older buildings there have lived through a century of seasonal movement, which shows up as cracks, sticking doors and trim joints.',
        'The harbor adds another layer. Waterfront neighborhoods get salt air and wind, while the whole city gets freeze-thaw winters and road salt. That is why exterior prep, caulking and timing matter more than the color.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Where to Start With a Boston Painting Project',
      items: [
        'Find out if your address sits in one of the ten historic districts.',
        'Note the building’s age: before 1978 means lead-safe practices apply to work done for pay.',
        'Decide if the job is inside, outside, cabinets or a business space.',
        'Ask your landlord or condo board about rules on color and work hours.',
        'Take photos of problem areas: peeling, cracks, stains and trim.',
        'Submit them with the online form for a free estimate.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Back Bay Is Where Boston Reviews Exterior Work Most Visibly',
      intro: 'The City publishes its rule for the Back Bay Architectural District, and the other districts work through their own commissions.',
      permit: {
        authority: 'Back Bay Architectural Commission',
        sourceUrl: 'https://www.boston.gov/historic-district/back-bay-architectural-district',
        sourceLabel: 'boston.gov — Back Bay Architectural District',
        rules: [
          'According to boston.gov, a property inside the Back Bay Architectural District answers to the commission for anything it plans to change on the outside.',
          'Owners are told to wait for that approval rather than start first.',
          'Once a proposal is approved, the decision letter accompanies the application for a building permit.',
          'If your building sits elsewhere, such as Beacon Hill, Bay Village or the South End, a different district commission applies, so check your own address.',
        ],
      },
    },
    {
      kind: 'steps',
      heading: 'From First Photo to Finished Wall',
      steps: [
        { title: 'Describe the property', desc: 'Send the address, building type and the area you want painted through the form.' },
        { title: 'Add photos', desc: 'Pictures of trouble spots help set expectations before a visit.' },
        { title: 'Review the written scope', desc: 'The scope lists surfaces, prep and how shared areas are protected.' },
        { title: 'Pick a window that suits the building', desc: 'Weather for exteriors, building hours for condos and offices.' },
        { title: 'Walk the finished job', desc: 'Touch-ups are noted and fixed before the job is closed.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Boston Job Across the Year',
      intro: 'Inside work follows your schedule. Outside work follows the weather.',
      items: [
        { title: 'Winter for interiors', text: 'Heated rooms are ready for paint while exteriors are not, so this is a natural time for rooms, stairwells and cabinets.' },
        { title: 'Spring for planning', text: 'Walls dry out slowly after the melt. Use the weeks to book dates and settle approvals for any exterior work.' },
        { title: 'Summer and early fall for exteriors', text: 'Warmer, drier days let paint cure properly, though harbor fog can interrupt waterfront jobs.' },
        { title: 'Late fall for touch-ups', text: 'A last check of sills, porches and caulk lines before the first freeze saves repairs next spring.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Boston Painting Page Fits Your Situation',
      columns: ['You have', 'Main concern', 'Start with'],
      rows: [
        ['A brownstone or condo with tall ceilings', 'Plaster, trim, access', 'Interior painting'],
        ['A clapboard or brick building', 'Weather, prep, historic review', 'Exterior painting'],
        ['A compact kitchen with good boxes', 'Refinish instead of replace', 'Cabinet refinishing'],
        ['A shop, office or restaurant', 'After-hours work', 'Commercial painting'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Boston neighborhoods does Mass Painters Pro cover?',
      a: 'The company serves Massachusetts, including Boston neighborhoods such as Back Bay, Dorchester, Jamaica Plain and East Boston. Send your address through the form to confirm your location.',
    },
    {
      q: 'How do I get a painting estimate in Boston?',
      a: 'Use the free estimate form on the site. Describe the property, the rooms or surfaces and add photos if you have them.',
    },
    {
      q: 'Are Boston painting jobs affected by historic districts?',
      a: 'Exterior jobs can be. The City lists ten designated districts, and the Back Bay Architectural District reviews exterior work. Confirm your address before choosing colors.',
    },
    {
      q: 'Does the age of my Boston building matter for painting?',
      a: 'Yes. Buildings from before 1978 may contain lead paint, and EPA rules require lead-safe certification for paid work that disturbs it in many homes.',
    },
    {
      q: 'Can I get painting done in a condo or rental unit?',
      a: 'Often, with permission. Check your lease or condo documents on color and work hours, then share them when requesting an estimate.',
    },
  ],
  links: [
    { label: 'Interior painting in Boston', href: '/boston/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Boston', href: '/boston/exterior-painting', note: 'Salt air, freeze-thaw and historic blocks.' },
    { label: 'Cabinet refinishing in Boston', href: '/boston/cabinet-refinishing', note: 'Compact kitchens and condos.' },
    { label: 'Commercial painting in Boston', href: '/boston/commercial-painting', note: 'After-hours work in occupied buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to start.' },
  ],
};

export const bostonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const bostonHub: LocalPage = hub;
