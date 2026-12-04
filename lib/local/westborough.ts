import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WESTBOROUGH, MA.
 *
 * Sources opened for this town:
 *  - Wikipedia, Westborough, Massachusetts (geography, roads, history, National
 *    Register listings, 2020 census household counts)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov), for the
 *    pre-1978 lead-safe rule
 * Nothing about local historic-district paint rules was verified, so no such
 * claim is made on any page.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'The federal RRP rule covers work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978.',
    'Anyone paid to do that work must be a certified firm, and the workers must be trained in lead-safe work practices; EPA says this includes sole proprietorships.',
    'The rule generally does not cover a homeowner working on their own pre-1978 home, but it does apply if the home is rented in whole or part or houses a childcare business.',
    'EPA lists Massachusetts among the states authorized to run their own version of the program, so ask any painter how they comply here.',
  ],
};

export const westboroughProfile: CityProfile = {
  slug: 'westborough',
  county: 'Worcester County',
  zips: ['01581'],
  areas: ['Westborough center (Main Street and the rotary)', 'West Main Street Historic District', 'Vintonville Historic District', 'Lake Chauncy area', 'Route 9 commercial corridor'],
  housing:
    'Westborough was settled in 1675 and incorporated in 1717 as the hundredth town in Massachusetts, so the stock runs from 18th- and 19th-century houses near the center to later subdivisions and association communities. The 2020 census counted 7,930 households. National Register listings include the Nathan Fisher House, Joseph Lothrop House, Jonah Warren House, the West Main Street Historic District and the Vintonville Historic District.',
  ground:
    'The town sits at roughly 300 feet average elevation between Boston and Worcester and holds the headwaters of the Sudbury and Assabet rivers. Water covers about 1.1 of its 21.6 square miles: Lake Chauncy, the Nichols Reservoir, Sandra Pond, Hocomonco Pond and Cedar Swamp Pond. Wooded, damp lots and shaded north walls are common, which matters for mildew on siding.',
  landmarks: [
    'Lake Chauncy',
    'Lyman School for Boys (National Register)',
    'Westborough State Hospital (National Register)',
    'Fay Mountain',
    'West Main Street Historic District',
    'Vintonville Historic District',
    'Westborough Charm Bracelet trail',
  ],
  roads: ['Route 9', 'Route 30 (Main Street)', 'Route 135 (South Street and Milk Street)', 'I-90 (Massachusetts Turnpike)', 'I-495'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'westborough/interior-painting',
  title: 'Interior Painting in Westborough, MA: Rooms & Trim',
  description:
    'Interior painting for Westborough MA homes, from 1700s village houses to newer colonials and condos: prep, trim, lead-safe rules and what to ask.',
  h1: 'Interior Painting for Westborough Homes',
  lede:
    'Walls, ceilings and trim painted with the age of your Westborough house in mind, whether it dates to the village era or to a newer subdivision.',
  intro: [
    'Interior painting in Westborough starts with a question that sounds simple: how old is the house? The town was settled in 1675 and incorporated in 1717, and the National Register lists houses here such as the Nathan Fisher House, the Joseph Lothrop House and the Jonah Warren House. Around the center and along West Main Street, you find plaster walls, wide trim and many generations of paint. Elsewhere in town the walls are drywall and the paint is much newer.',
    'That difference decides almost everything about the job: how much sanding and patching the walls need, whether trim has to be stripped or only scuffed, and whether federal lead-safe rules come into play. This page walks through what interior work involves in Westborough, so you can ask better questions of any painter who comes to look at your rooms.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Three Kinds of Westborough Interior and What Each Needs',
      intro: 'Most homes here fall into one of these groups, and the prep list changes with each.',
      items: [
        {
          title: 'Village-era houses near the center',
          text: 'Plaster over lath, doors and casings with a century of coats, and walls that are rarely flat. Expect crack repair, skim patching, and trim that needs careful scraping before any new coat bonds.',
        },
        {
          title: 'Westborough capes and ranches from the mid-1900s',
          text: 'Smaller rooms with plaster or early drywall, often with oil-based paint underneath the latex. Glossy old trim must be sanded and primed or the new finish peels.',
        },
        {
          title: 'Newer colonials and townhomes',
          text: 'Drywall with builder-grade flat paint, tall stairwells and open two-story rooms. The work is mostly scaffolding for height, nail-pop repair and cutting clean lines between wall colors.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Plaster, Drywall and What Westborough Seasons Do to Them',
      paragraphs: [
        'Plaster walls move with humidity. Westborough has water on all sides, with Lake Chauncy, the Nichols Reservoir and several ponds, and the town holds the headwaters of the Sudbury and Assabet rivers. Basements and shaded rooms in houses near wet ground can hold moisture, and paint over damp plaster blisters. Before any color goes on, a good painter looks for stains, soft spots and efflorescence and tells you if the cause needs fixing first.',
        'Drywall behaves differently. Nail pops appear in winter when framing dries out, and seams show through when the house is heated hard. A skim of compound and a coat of primer before the finish coat is cheaper than repainting the same ceiling next year.',
        'Bathrooms, kitchens and mudrooms get the hardest use. Matching the finish to the room matters more than the color; our blog covers the differences in its guide to paint finishes and textures.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Westborough Houses Built Before 1978',
      intro:
        'If your house is old enough to have lead in its paint, the contractor you hire has obligations. This is the federal rule, from EPA’s own page.',
      permit: EPA_RRP,
    },
    {
      kind: 'checklist',
      heading: 'Before the First Drop Cloth Goes Down',
      intro: 'A walk-through with these in mind will make the estimate more accurate.',
      items: [
        'Do you know roughly when the house was built, and has any room been repainted since 1978?',
        'Are there rooms with plaster cracks, peeling spots or stains that suggest moisture?',
        'Will trim and doors be painted too, and are the existing coats glossy oil?',
        'Which rooms have ceilings above 9 feet, stairwells or two-story spaces that need scaffolding?',
        'Do you live in a condo or association community with rules about interior common walls or door colors?',
        'Are pets, children or anyone with breathing issues in the house during work?',
        'Which furniture can leave the room, and which needs to be covered in place?',
      ],
    },
    {
      kind: 'steps',
      heading: 'How One Room Gets Painted, From Furniture to Final Coat',
      steps: [
        { title: 'Protect and inspect', desc: 'Floors, hardware and furniture are covered. Walls and trim are checked for cracks, stains, loose paint and sheen differences.' },
        { title: 'Repair what is actually broken', desc: 'Cracks are opened and filled, nail pops reset, holes patched and sanded flush so the repair does not show in raking light.' },
        { title: 'Prime where it earns its place', desc: 'Stains, bare patches and glossy surfaces get primer. Walls in good shape under a similar color may not need it.' },
        { title: 'Cut in, then roll', desc: 'Ceilings first, then trim edges and walls. Two finish coats are normal when the color changes a lot.' },
        { title: 'Trim last, then walk it', desc: 'Casings, baseboards and doors get their finish, hardware goes back, and you check the room in daylight and lamplight.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices Room by Room in a Westborough House',
      intro: 'General guidance; your painter should confirm what suits your surfaces.',
      columns: ['Room', 'Finish usually used', 'Why'],
      rows: [
        ['Living room and bedrooms', 'Flat or matte', 'Hides wall imperfections, which helps on old plaster.'],
        ['Kitchen and baths', 'Satin or semi-gloss', 'Wipes clean and resists steam.'],
        ['Hallways and stairwells', 'Eggshell or satin', 'Handles scuffs from hands and bags.'],
        ['Trim and doors', 'Semi-gloss', 'Holds up to cleaning and contrast with the walls.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and lamps.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'My Westborough house was built before 1978. Does that change how my rooms are painted?',
      a: 'It can. Federal rules cover paid work that disturbs painted surfaces in pre-1978 homes, which means lead-safe practices such as containment and cleanup. The rules apply to a hired firm rather than a homeowner doing their own work in their own home. Ask any painter how they handle it, and read our lead paint guide for older Massachusetts homes.',
    },
    {
      q: 'Can plaster walls near the center of town be painted without replastering?',
      a: 'Often yes. Hairline cracks and small damaged areas can be patched and primed. Large loose sections, or plaster that has lost its bond to the lath, may need more repair, and a painter should show you which areas are which at the estimate.',
    },
    {
      q: 'Why is paint peeling in my basement stairwell or north-facing room?',
      a: 'Moisture is the usual cause. Ground water, condensation or a leak behind the wall pushes paint off from behind. Fix the source first, let the surface dry, then prime and repaint, or the same blisters will return.',
    },
    {
      q: 'I live in a townhome in Westborough. Do I need approval to repaint inside?',
      a: 'Interior walls inside your unit are usually your decision, but doors, entry hardware and anything visible from common areas can be controlled by your association documents. Check them before choosing a color.',
    },
    {
      q: 'How many coats do my walls need?',
      a: 'It depends on the change. Moving between similar light colors may take one good coat after patching; going from dark to light, or covering stains, usually takes primer and two finish coats. A painter should explain this room by room.',
    },
  ],
  links: [
    { label: 'Complete guide to interior painting in Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'Planning, prep and color decisions in more depth.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What pre-1978 paint means for your project.' },
    { label: 'Cabinet refinishing in Westborough', href: '/westborough/cabinet-refinishing', note: 'Often scheduled with a kitchen repaint.' },
    { label: 'Interior painting in Northborough', href: '/northborough/interior-painting', note: 'The next town north, with its own housing mix.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'westborough/exterior-painting',
  title: 'Exterior House Painting in Westborough, MA',
  description:
    'Exterior painting in Westborough MA: siding prep, damp shaded walls near lakes and ponds, freeze-thaw timing and the best months to repaint your house.',
  h1: 'Exterior Painting in Westborough, Massachusetts',
  lede:
    'Siding, trim and doors painted for a town of lakes, wet woods and hard winters, with prep that fits what your walls have been through.',
  intro: [
    'A repaint outside is mostly a battle with water. Westborough has about 1.1 square miles of it: Lake Chauncy, the Nichols Reservoir, Sandra Pond, Hocomonco Pond and Cedar Swamp Pond, plus the headwaters of two rivers. Lots near those shores and wooded streets keep north walls shaded and damp, which feeds mildew and shortens the life of a coat of paint.',
    'The rest comes from the calendar. Massachusetts freezes and thaws all winter, and wood swells and shrinks with it. The best exterior paint job is the one where the surface was dry, clean and sound when the paint went on, and where the season allowed the paint to cure properly. Below is how that plays out for Westborough homes.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Painting Calendar for Westborough Siding',
      intro: 'Paint needs dry surfaces and mild temperatures to cure. The product label gives the exact limits.',
      items: [
        { title: 'Westborough siding after the April thaw', text: 'Ground and siding are drying out from winter. A good time for inspection and for repairs to rot, but wait until the wood is dry before coating.' },
        { title: 'Summer weeks by Lake Chauncy and beyond', text: 'The most dependable window. Longer days and steady temperatures let both prep and finish go on without rushing, though a damp week by the lake can still delay work.' },
        { title: 'Dry October days, short light', text: 'Often workable on dry days, with cool nights as the limit. Early darkness and morning dew shorten the usable hours.' },
        { title: 'Deep winter on Westborough siding', text: 'Poor for exterior coating. Use the time for estimates, color samples and scheduling the spring list.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why North Walls Fail First Near Westborough’s Water',
      paragraphs: [
        'Mildew and algae grow where siding stays damp and gets little sun. On a lot beside Lake Chauncy or among the pines, the north and east sides can look dirty within a few years of painting. Washing, treating the growth and letting the wall dry is part of prep. Skipping it means paint over living growth.',
        'Pay attention to splash zones as well: the bottom course of siding behind shrubs, areas under gutter overflow, and trim near the ground. Fix the cause by trimming back plants, clearing gutters and redirecting downspouts, or those boards will fail again.',
        'The best exterior paint for New England weather is discussed in our blog guide, which explains the difference between acrylic and oil-based options.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Westborough Houses and Their Prep',
      columns: ['Siding', 'Typical prep', 'What to watch'],
      rows: [
        ['Wood clapboard on older houses', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints', 'Rot at lower courses and window sills.'],
        ['Cedar shingles', 'Wash, let dry, prime bare areas, brush or spray into the texture', 'Wind-driven rain and moss on shaded roof edges.'],
        ['Vinyl siding', 'Wash; painting is possible only with suitable colors and products', 'Dark colors can warp panels from heat.'],
        ['Fiber cement and engineered wood', 'Wash, repair, prime cut edges', 'Edges that were left unsealed at installation.'],
        ['Brick or stone trim details', 'Usually left unpainted; surrounding wood is the focus', 'Paint should not trap moisture in masonry.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Make a Repaint Last in a Wet Climate',
      items: [
        { title: 'Caulking the right gaps', text: 'Gaps at trim joints and window casings get flexible caulk. Seams that must drain, like the bottom of siding laps, are left open.' },
        { title: 'Priming bare wood the same day', text: 'Bare boards soak up moisture quickly. Primer goes on soon after scraping so rain does not undo the prep.' },
        { title: 'Backbrushing sprayed surfaces', text: 'Spraying is fast, but brushing or rolling afterwards pushes the paint into the surface so it bonds.' },
        { title: 'Protecting plants and walks', text: 'Shrubs against the house are tied back and drop cloths protect stone and walkways.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Westborough Exterior',
      steps: [
        { title: 'Walk the house with a probe', desc: 'A screwdriver or awl tests sills, corner boards and lower courses for soft wood before any quote is final.' },
        { title: 'Wash and treat growth', desc: 'Dirt, chalk and mildew are cleaned off, then the walls dry for a day or more.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint comes off, rot is replaced or consolidated, and sharp edges are feathered smooth.' },
        { title: 'Prime and caulk', desc: 'Bare wood and patched areas are primed first; caulk goes in once the primer is dry.' },
        { title: 'Two finish coats', desc: 'Siding and trim receive finish coats at the spread rate on the label, with doors and shutters done separately.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Your Westborough Exterior Estimate',
      items: [
        'What will you do about mildew on the north and shaded sides?',
        'How will you handle rotted boards: replace them or patch them?',
        'Is the house built before 1978, and how will lead-safe practices be followed during scraping?',
        'Which months can you realistically schedule the work, and what happens in case of rain?',
        'Does my association or neighborhood have rules about exterior colors?',
        'How many coats are included, and on which surfaces?',
        'What is your plan for protecting landscaping near the house?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint the outside of a house in Westborough?',
      a: 'Late spring through early fall is the usual window, when surfaces stay dry and nights stay mild. Paint labels list minimum temperatures, and a day with morning dew or rain overnight can still need to be skipped.',
    },
    {
      q: 'Why does my house near a Westborough pond get green streaks?',
      a: 'Algae and mildew grow on surfaces that stay damp and shaded. Trimming back trees, cleaning gutters and treating the wall before painting helps, but the growth often returns on the north side first.',
    },
    {
      q: 'Can I paint over peeling paint without scraping?',
      a: 'No. New paint only holds as well as the layer under it. Loose paint should be scraped off and the edges sanded, and bare wood primed, or the peeling will come back through the new coat.',
    },
    {
      q: 'Is it fine to paint vinyl siding?',
      a: 'It can be done with suitable paint, but dark colors absorb heat and can warp the panels. Ask about light reflectance before choosing a color that is much darker than the original.',
    },
    {
      q: 'My home is in a Westborough association community. Who picks my exterior colors?',
      a: 'Often the association has an approved palette and an application process. Get approval in writing before ordering paint, and bring the approved color names to the estimate.',
    },
  ],
  links: [
    { label: 'Choosing exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Paint types and how they handle freeze-thaw.' },
    { label: 'Interior painting in Westborough', href: '/westborough/interior-painting', note: 'Often scheduled in colder months.' },
    { label: 'Exterior painting in Southborough', href: '/southborough/exterior-painting', note: 'Next town east, with older estates and historic homes.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'South of Westborough, a different mix of lots.' },
    { label: 'Get a free estimate', href: '/contact', note: 'Send photos of your siding through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'westborough/cabinet-refinishing',
  title: 'Cabinet Refinishing in Westborough, MA',
  description:
    'Kitchen and bath cabinet refinishing in Westborough MA: painted vs replaced, oak and maple door types, prep, curing and what to ask a refinisher.',
  h1: 'Cabinet Refinishing for Westborough Kitchens',
  lede:
    'Refresh solid cabinet boxes and doors with a brushed or sprayed finish instead of paying for a full kitchen replacement.',
  intro: [
    'Westborough kitchens come in several generations. There are small, closed kitchens in village-era and mid-century houses, and larger open kitchens with islands in newer colonials. Many of the cabinets in the newer homes are solid wood or veneer in oak, maple or cherry stain from the decades the subdivisions went up. The boxes are often fine; the finish is what has aged.',
    'That is where refinishing earns its place. If the layout works and the boxes are sound, a new finish can change the look of a kitchen for a fraction of what replacement costs. The trick is prep and the right product, because cabinets take more abuse than any other painted surface in a home.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'The Cabinet Refinishing Sequence, Door by Door',
      intro: 'Order matters because each layer depends on the one under it.',
      steps: [
        { title: 'Number, remove and bag hardware', desc: 'Doors and drawer fronts are labeled so they go back in their original positions. Hinges and pulls are kept together.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen cabinets hold cooking grease that blocks paint adhesion. A degreaser comes before any sanding.' },
        { title: 'Sand and fill', desc: 'Surfaces are scuffed for bonding. Open grain on oak can be filled for a smooth look, or left to show through.' },
        { title: 'Prime with a bonding primer', desc: 'Stain-blocking or bonding primer keeps tannins and oils from bleeding through the finish.' },
        { title: 'Finish coats, with curing time', desc: 'Two or more thin coats are sanded lightly between layers. The finish stays soft for days after it feels dry.' },
        { title: 'Reinstall and adjust', desc: 'Doors are rehung, hinges adjusted so they line up, and the work is checked in daylight.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How Westborough Homeowners Decide',
      columns: ['Option', 'Good when', 'Trade-off'],
      rows: [
        ['Refinish (paint or restain)', 'Boxes are sound and the layout works for you', 'Does not change door style or layout.'],
        ['Reface', 'You want new door styles on existing boxes', 'More cost than painting and still keeps old boxes.'],
        ['Replace', 'The layout fails, boxes are water-damaged or you are remodeling', 'Highest cost and longest disruption, with countertops often affected.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak, Maple and Thermofoil: What Your Cabinets Are Made Of',
      paragraphs: [
        'Open-grain oak is common in kitchens from the subdivision era. If you paint it without filling the grain, the pattern will show through the finish. Some people like that texture; others prefer a smooth surface and ask for grain filler first.',
        'Maple and cherry have a tight grain and take paint smoothly, but older stains and clear coats still need proper prep. Thermofoil and laminate doors are a different story: the vinyl skin can peel, and painting over damaged foil rarely lasts. A painter should tell you honestly if your doors are the wrong candidates.',
        'Check the inside of a door and the back of a drawer front. What looks like wood may be a printed foil, and that changes the plan.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Gets Checked in a Westborough Kitchen Before Pricing',
      items: [
        { title: 'Swollen sink bases in Westborough kitchens', text: 'Swollen particleboard in the sink base will not hold paint or screws. It may need replacing before any finish.' },
        { title: 'Failed finish near the stove', text: 'Heat and grease break down coatings around ranges and dishwashers. These areas need extra cleaning and sometimes extra coats.' },
        { title: 'Doors that no longer hang square', text: 'Sagging hinges and loose screw holes are repaired before the finish, not after.' },
        { title: 'Mixed materials across a kitchen', text: 'Some kitchens have been added to over time, so door panels and frames are different woods and finish differently.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Any Cabinet Refinisher',
      items: [
        'Are the doors and drawer fronts removed and finished off the boxes?',
        'What is the degreasing and sanding process?',
        'What primer and topcoat will be used, and are they made for cabinets?',
        'How long until the cabinets can be used normally, and when are they fully cured?',
        'Will you fill the oak grain, or leave it?',
        'Can I keep my existing hinges, or should they be replaced during the job?',
        'Where will the doors be kept during the work, and how much of my kitchen is out of use?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Westborough Life',
      items: [
        { title: 'Before Westborough family gatherings in November', text: 'Many homeowners want the kitchen finished before guests arrive, so book early and leave room for curing time.' },
        { title: 'January through March in a closed-up kitchen', text: 'Windows stay closed, so ventilation and drying take planning. Warm, dry indoor air helps finishes cure.' },
        { title: 'May and June, before exterior season fills up', text: 'Doors can be sprayed or dried with some ventilation, and the exterior-painting season has not yet filled the calendar.' },
        { title: 'Ahead of listing a Westborough house', text: 'If you plan to list the house, a clean finish on tired cabinets is a visible improvement for photos and showings.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is cabinet refinishing worth it compared with replacing cabinets in a Westborough home?',
      a: 'If the boxes are solid and the layout works for you, refinishing often costs far less than replacing. If the layout is the problem or the boxes are damaged, a replacement may be the better long-term choice. Our blog compares painting and replacement in more detail.',
    },
    {
      q: 'How long do refinished cabinets take to harden?',
      a: 'A finish can feel dry in hours but stay soft for days or weeks depending on the product. Treat doors gently at first, avoid adhesive hooks and wait for the finisher’s guidance before heavy use.',
    },
    {
      q: 'Can you paint the oak cabinets in my 1990s colonial?',
      a: 'Usually yes, as long as they are solid wood or good veneer. The decision is whether to fill the open grain for a smooth look or accept the visible grain.',
    },
    {
      q: 'Will paint chip on the edges of cabinet doors?',
      a: 'Edges and areas around handles take the most wear. Good prep, a bonding primer and a durable topcoat reduce chipping, but no painted finish is chip-proof.',
    },
    {
      q: 'Can bathroom vanities be refinished too?',
      a: 'Yes, if they are wood or sound veneer. Moisture is the issue, so the vanity must be dry and any swollen material repaired first.',
    },
  ],
  links: [
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller look at the decision.' },
    { label: 'Interior painting in Westborough', href: '/westborough/interior-painting', note: 'Walls and trim to match new cabinets.' },
    { label: 'Cabinet refinishing in Shrewsbury', href: '/shrewsbury/cabinet-refinishing', note: 'Next town west, with a larger housing stock.' },
    { label: 'Request an estimate', href: '/contact', note: 'Send kitchen photos with the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'westborough/commercial-painting',
  title: 'Commercial Painting in Westborough, MA: Offices & Retail',
  description:
    'Commercial painting in Westborough MA: offices, retail along Route 9, medical and warehouse space, scheduled around occupied hours and tenant rules.',
  h1: 'Commercial Painting for Westborough Businesses',
  lede:
    'Offices, storefronts and industrial space painted around your working hours, with the scope and sequencing agreed before work starts.',
  intro: [
    'Westborough sits where the Massachusetts Turnpike meets I-495, on the Boston–Worcester corridor, and Route 9 carries much of the town’s commerce. Route 30 runs through the center, and the commuter rail station keeps the downtown area active. That mix means everything from small downtown storefronts to larger office and distribution buildings.',
    'A painting contract for a business is a scheduling problem as much as a paint problem. Customers, staff and deliveries do not stop, and the work has to fit around them. This page covers what a commercial job in Westborough involves and what to settle before a crew arrives.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Where Westborough Businesses Actually Paint',
      paragraphs: [
        'Along Route 9 you find retail plazas, restaurants and service businesses whose exteriors face traffic and weather all day. Near the interstate interchange, office and industrial buildings dominate, with large wall areas and warehouse interiors. Around Main Street and the center, smaller storefronts and mixed-use buildings share older construction and tight sidewalks.',
        'Each type needs a different approach. Retail wants a fast turnaround and fresh frontage. Offices want quiet, low-odor work and minimal disruption. Industrial space often wants durable coatings on floors, steel and block. The first step is deciding which of these you are.',
        'Lease terms matter as well: many tenants must restore walls to a specified color, and landlords may control exterior color. Get that in writing before you buy paint.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Pre-Job Decisions for an Occupied Westborough Space',
      intro: 'Settle these before the crew mobilizes.',
      items: [
        'Which hours can painting happen: nights, weekends, or between customer visits?',
        'Which areas must stay open, and which can be closed off?',
        'Who approves colors: you, the landlord, or a corporate brand standard?',
        'Is a low-odor or low-VOC product required for the space?',
        'Where will paint, ladders and equipment be stored overnight?',
        'Are there security, badge or alarm procedures for after-hours access?',
        'What cleanup and furniture moving are expected from your staff, and what from the crew?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Commercial Surfaces and Why They Differ From Residential',
      items: [
        { title: 'Drywall in offices', text: 'Heavily patched from moves and wall mounts. Patch and primer come before finish, and sheen is often matte to hide seams.' },
        { title: 'Block and concrete', text: 'Warehouses and back-of-house areas need block filler and masonry-rated coatings.' },
        { title: 'Metal doors and frames', text: 'Steel doors rust at the base. Rust is treated and primed with a metal-rated product.' },
        { title: 'Exterior storefronts', text: 'Sun, plows and salt spray on lower walls near parking demand careful prep and durable paint.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Running a Commercial Painting Job Around Open Hours',
      steps: [
        { title: 'Walk the site with the decision maker', desc: 'Scope, colors, access hours and special surfaces are listed in writing at the first visit.' },
        { title: 'Sequence by zone', desc: 'The space is split into zones, so one section is finished and reopened before the next closes.' },
        { title: 'Protect fixtures and inventory', desc: 'Displays, equipment, floors and ceilings are covered or moved before sanding and patching.' },
        { title: 'Paint in the agreed window', desc: 'Prep and finish happen in the hours you set, with ventilation and signage for staff and visitors.' },
        { title: 'Walk the finished zone', desc: 'Touch-up items are marked on a punch list and fixed before the next area starts.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Commercial Building Types Compared',
      columns: ['Building', 'Main concern', 'Common finish'],
      rows: [
        ['Office suite', 'Odor and quiet hours', 'Matte or eggshell walls, semi-gloss trim.'],
        ['Retail frontage', 'Appearance and fast turnaround', 'Exterior acrylic and durable door finishes.'],
        ['Medical or lab space', 'Cleanability and low odor', 'Scrubbable satin or semi-gloss on walls.'],
        ['Warehouse or light industrial', 'Large areas and durable surfaces', 'Block filler, industrial coatings, marked floors.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Working Beside the Turnpike Interchange and the Rail Station',
      paragraphs: [
        'Buildings near the I-90 and I-495 interchange often have loading docks, shared parking and truck traffic, so staging equipment takes planning. Downtown properties near the commuter rail station have tight frontage and foot traffic, which means scaffolding and sidewalk protection need care. Mention both in your request so the schedule fits the site.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Time of Year for a Business Repaint',
      items: [
        { title: 'Your quietest weeks of the year', text: 'Painting in your quietest weeks reduces disruption. Retail and restaurants often choose just after the holidays.' },
        { title: 'Dry months for storefront exteriors', text: 'Storefronts and building exteriors are best painted in dry, warm weather.' },
        { title: 'Cold-month interiors for offices and warehouses', text: 'Offices and warehouses can be painted year-round if heated, which helps spread work across the calendar.' },
        { title: 'When a tenant moves out of a Route 9 suite', text: 'Tenant move-outs and move-ins are a natural moment for a full repaint.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint our Westborough office while employees are working?',
      a: 'It is possible with zoning, low-odor products and good communication, but many offices choose evenings or weekends for the loudest and smelliest steps. The plan should be agreed in writing before the job starts.',
    },
    {
      q: 'Who decides the exterior color of a storefront on Route 9?',
      a: 'It usually depends on your lease and the landlord. Corporate franchises may have a brand standard as well. Get written approval for color names and sheen before ordering.',
    },
    {
      q: 'What paint is best for a medical office or lab?',
      a: 'Surfaces there need to be washable and low-odor, so satin or semi-gloss products are common. Confirm the cleaning products you use are compatible with the coating.',
    },
    {
      q: 'Can warehouse floors and block walls be painted?',
      a: 'Yes, with the right prep. Concrete floors need cleaning and moisture checks, and block walls need filler to seal the surface, followed by a coating rated for the use.',
    },
    {
      q: 'What should a Westborough business put in writing before accepting a painting bid?',
      a: 'Ask each contractor to list square footage, surfaces, prep steps, coats and work hours. A bid that skips prep or hours is not comparable with one that includes them. Our blog has more tips for Massachusetts businesses.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'More on planning and comparing bids.' },
    { label: 'Exterior painting in Westborough', href: '/westborough/exterior-painting', note: 'Storefront and building exterior details.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'The larger city to the west.' },
    { label: 'Commercial painting in Auburn', href: '/auburn/commercial-painting', note: 'Another Central MA business market.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Tell us about hours and surfaces in the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'westborough',
  title: 'Painters in Westborough, MA: Interior & Exterior',
  description:
    'Painting in Westborough MA: interior, exterior, cabinet refinishing and commercial work, with notes on local house ages, lakes, and where to start.',
  h1: 'Painting Services in Westborough, Massachusetts',
  lede:
    'A guide to painting a house or business in Westborough, with links to each service and what matters most in this town.',
  intro: [
    'Westborough is a MetroWest town of about 21,000 people between Boston and Worcester. It was settled in 1675 and incorporated in 1717, and it still has its historic districts along West Main Street and in Vintonville, alongside later housing and a busy commercial corridor on Route 9.',
    'Mass Painters Pro serves homeowners and businesses across Massachusetts with four services: interior painting, exterior painting, cabinet refinishing and commercial painting. This page helps you decide which one you need, what to know about Westborough, and where to go next. You request an estimate with the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Makes Painting in Westborough Different',
      paragraphs: [
        'Three things stand out. First, age: houses range from the 18th and 19th centuries to modern construction, so prep varies widely from address to address. Second, water: lakes, reservoirs and ponds cover a fair share of the town, and damp, shaded lots cause mildew on siding. Third, mix of uses: the town combines residential streets, the center, and a commercial and office corridor by the highways.',
        'Those three facts shape the advice on each service page, and they explain why a single quote template rarely fits two Westborough properties.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, Matched to Four Kinds of Property',
      items: [
        { title: 'A tired living room or hallway', text: 'Interior painting covers walls, ceilings and trim, with extra prep on old plaster. See the Westborough interior page.' },
        { title: 'Peeling siding or green north wall', text: 'Exterior painting handles washing, scraping, priming and finish coats around the seasons. See the Westborough exterior page.' },
        { title: 'Dated cabinets in a sound kitchen', text: 'Cabinet refinishing updates doors and boxes without a remodel. See the Westborough cabinet page.' },
        { title: 'An office, shop or warehouse', text: 'Commercial painting is planned around operating hours. See the Westborough commercial page.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting From First Question to a Finished Westborough Project',
      steps: [
        { title: 'Describe the job in the form', desc: 'Tell us the address area, rooms or surfaces, and any known problems like peeling or stains.' },
        { title: 'Get an estimate based on a look at the work', desc: 'Surfaces, prep needs and access determine the scope, so expect questions about the age of your building.' },
        { title: 'Agree colors, sheens and dates', desc: 'Association or landlord approvals are gathered first, then the schedule is set around weather or business hours.' },
        { title: 'Walk the finished work', desc: 'You check each area and list touch-ups before the job is considered done.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Quick Guide: Which Season Fits Which Westborough Project',
      columns: ['Project', 'Best timing', 'Reason'],
      rows: [
        ['Exterior repaint', 'Late spring to early fall', 'Dry surfaces and mild nights for curing.'],
        ['Interior painting', 'Any time', 'Heated rooms; open windows help drying in warm months.'],
        ['Cabinet refinishing', 'Before holidays or in spring', 'Needs curing time with kitchen use reduced.'],
        ['Commercial interiors', 'Your slowest weeks', 'Less disruption to customers and staff.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request a Westborough Estimate',
      items: [
        'Write down when the building was built, if you know.',
        'Take photos of any peeling, stains or damaged trim.',
        'Check whether your condo or association has color rules.',
        'Decide which rooms or surfaces are in scope and which are optional.',
        'Note any access hours or pets that affect scheduling.',
        'Think about whether interior and cabinet work should happen together.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Where the Town’s Roads Shape the Work',
      paragraphs: [
        'Route 9 and Route 30 carry most daily traffic, and the Massachusetts Turnpike and I-495 meet on the east side. Roadside buildings pick up salt spray and grime on lower walls, so washing and repainting plans differ from a quiet street near Lake Chauncy or Fay Mountain. Access matters too: tight driveways near the center and large lots farther out change how ladders, lifts and drop cloths are set up.',
        'Association and condo communities add another layer: many have approved palettes and review steps, so ask for the rules before choosing colors. If you are unsure where your property fits, say so in the form. The street, the building age and the surfaces you worry about are enough to start a useful conversation about scope.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Westborough Painting Year at a Glance',
      items: [
        { title: 'Spring thaw in Westborough', text: 'Inspect siding after thaw and book exterior work early.' },
        { title: 'Summer by the ponds', text: 'Peak exterior season; humidity near lakes can still delay a day or two.' },
        { title: 'Westborough fall, before overnight lows drop', text: 'Finish exterior work before cold nights and start planning interiors.' },
        { title: 'Westborough winters spent indoors', text: 'Interior painting, cabinets and planning for the next season.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Westborough?',
      a: 'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting in Westborough and across Massachusetts. Each has its own page with local details.',
    },
    {
      q: 'How do I get an estimate for a house in Westborough?',
      a: 'Use the free-estimate form on the site. Describe the rooms or surfaces, the age of the building if known, and any problems you see, and the estimate follows from there.',
    },
    {
      q: 'Does the age of a Westborough house change the painting plan?',
      a: 'Yes. Older houses may have plaster, many layers of paint and lead in the paint, while newer ones are mostly drywall and factory finishes. Prep and lead-safe practices differ accordingly.',
    },
    {
      q: 'Should my Westborough kitchen cabinets and walls be painted in the same project?',
      a: 'Often yes, and it can make sense to coordinate them so wall colors and cabinet finishes are chosen together and the kitchen is out of use only once.',
    },
    {
      q: 'Do you work on commercial buildings along Route 9?',
      a: 'Commercial painting is one of the four services. Scope depends on the building type, lease terms and the hours you can offer for work.',
    },
  ],
  links: [
    { label: 'Interior painting in Westborough', href: '/westborough/interior-painting', note: 'Rooms, plaster and lead-safe prep.' },
    { label: 'Exterior painting in Westborough', href: '/westborough/exterior-painting', note: 'Siding, damp walls and season windows.' },
    { label: 'Cabinet refinishing in Westborough', href: '/westborough/cabinet-refinishing', note: 'Kitchens and vanities.' },
    { label: 'Commercial painting in Westborough', href: '/westborough/commercial-painting', note: 'Offices, retail and industrial space.' },
    { label: 'Free estimate form', href: '/contact', note: 'Start here.' },
  ],
};

export const westboroughPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const westboroughHub: LocalPage = hub;
