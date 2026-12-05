import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BEDFORD, MA.
 *
 * Sources used:
 *  - Housing-age shares (NeighborhoodScout Bedford real estate page: about 9%
 *    before 1939, about 35% 1940-1969, about 29% 1970-1999, about 26% 2000 on)
 *    and a median build year near 1975 (Point2Homes Bedford demographics).
 *  - Old Bedford Center Historic District along Great Road (National Park
 *    Service nomination; town Historic District Commission listing).
 *  - Place names from the town's public works and trail maps (Bedford Center,
 *    Depot Park, Fawn Lake, Narrow Gauge Rail Trail).
 *  - EPA RRP rule page, opened: epa.gov/lead/renovation-repair-and-painting-program
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, child care facilities and preschools built before 1978 be certified, with employees trained in lead-safe work practices.',
    'EPA states that this covers all firms, including sole proprietorships, so a one-person painter is not exempt.',
    'In general the rule does not apply to homeowners doing their own work in their own pre-1978 home, but it does reach rentals, home-based child care and house flipping.',
    'In Bedford, with roughly four in ten homes dating from before 1970, the pre-1978 test applies to a large share of the paint jobs people ask about.',
  ],
};

const LEAD_INT: PermitFact = {
  authority: 'EPA RRP Program, as it applies to indoor repainting',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA says paid work that disturbs paint in housing built before 1978 has to be done by a firm certified in lead-safe work practices.',
    'The agency says its certification requirement reaches every firm, down to the sole proprietorship, so size is not a way out.',
    'A homeowner sanding and painting their own pre-1978 house is generally outside the rule, while a landlord’s rental unit is not.',
  ],
};

const LEAD_EXT: PermitFact = {
  authority: 'EPA RRP Program, as it applies to scraping outdoor paint',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Under EPA’s RRP Rule, a contractor paid to disturb painted surfaces on a pre-1978 house must be certified, and its workers trained by a certified renovator in lead-safe practices.',
    'The practices are meant to minimize occupants’ exposure to lead hazards, which is why chips and dust from exterior scraping fall under the same rule as interior sanding.',
    'The EPA page notes the rule covers rentals, home-based child care and house flipping.',
  ],
};

const LEAD_COM: PermitFact = {
  authority: 'EPA RRP Program, as it applies to child-occupied facilities',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA states that renovations of child-occupied facilities in buildings built before 1978 may only be performed by lead-safe certified renovation firms.',
    'Property management firms doing this kind of work must also be certified under the program, according to the same page.',
    'An office, shop or restaurant without children is a separate question from a preschool or day care, so check which category your tenancy falls into.',
  ],
};

const LEAD_HUB: PermitFact = {
  authority: 'EPA lead-safe renovation rule, summarized for Bedford owners',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The federal RRP Rule applies to anyone paid to disturb painted surfaces in homes, child care facilities and preschools built before 1978.',
    'Certified firms and trained workers follow lead-safe work practices; EPA says this includes sole proprietors.',
    'Owners working on their own pre-1978 homes are generally outside the rule, but rentals and flips are inside it.',
  ],
};

export const bedfordProfile: CityProfile = {
  slug: 'bedford',
  county: 'Middlesex County',
  zips: ['01730', '01731 (Hanscom)'],
  areas: ['Bedford Center', 'Depot Park', 'Great Road corridor', 'North Bedford', 'South Bedford', 'Fawn Lake area'],
  housing:
    'Bedford’s median home was built around 1975. About 9% of the housing stock predates 1939, including farmhouses and Federal and Greek Revival houses near Bedford Center. The biggest single block, about 35%, went up between 1940 and 1969 as capes, ranches and split-levels, roughly 29% dates from 1970 to 1999, and about 26% is from 2000 on, which is a high share of recent construction for a town this old.',
  ground:
    'The Shawsheen River and its small tributaries cross town, and the Fawn Lake area and the Narrow Gauge Rail Trail corridor sit on lower, wetter ground. Hanscom Field on the east side keeps a large open area at the edge of town, so wind and weather reach many exposed lots. Freeze-thaw cycles and shaded, damp north walls under mature trees are the main ways weather works on paint here.',
  landmarks: [
    'Old Bedford Center Historic District along Great Road',
    'Bedford Depot Park and the Narrow Gauge Rail Trail',
    'Minuteman Bikeway',
    'Fawn Lake',
    'Shawsheen River',
    'Hanscom Field',
    'Memorial Park',
  ],
  roads: ['Route 62 (Great Road and Concord Road)', 'Route 225', 'Burlington Road', 'North Road', 'Route 3', 'Interstate 95 / Route 128'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'bedford/interior-painting',
  title: 'Interior Painting in Bedford, MA: Rooms & Trim',
  description:
    'Interior painting for Bedford, MA homes: 1950s capes, 1970s colonials and antique farmhouses, with lead-safe prep for pre-1978 walls and woodwork.',
  h1: 'Interior Painting for Bedford, Massachusetts Homes',
  lede:
    'Walls, ceilings, trim and doors painted around the way Bedford houses were actually built: plaster in the old ones, drywall and thick builder’s paint in the rest.',
  intro: [
    'A Bedford house usually falls into one of three groups, and the group decides how the inside should be painted. A small number of farmhouses and Federal-era houses near Bedford Center date from before 1939. The largest block, around a third of the town’s homes, went up between 1940 and 1969 as capes, ranches and split-levels. The rest is mostly 1970s and later colonial, plus a surprisingly large share of recent construction.',
    'Each group hides a different problem under the paint. Old plaster has hairline cracks and layers of oil enamel on the woodwork. A 1950s cape has narrow rooms, low ceilings and trim that has been painted many times. A 1980s colonial has wide hallways, two-story foyers and builder-grade flat paint that scuffs when anyone touches it. A good interior job starts by working out which of these you are living in.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Bedford Walls, Three Kinds of Prep',
      paragraphs: [
        'Plaster over wood lath is common in the farmhouses and early capes. It is hard and flat when it is sound, but it cracks along door corners and ceiling lines, and loose patches sound hollow when tapped. Those areas are re-secured or patched before anything is painted; a coat of paint over a loose plaster section just hides it until it drops. Skim-coated or patched plaster also needs a primer that evens out the suction, or the repairs show through as dull spots.',
        'Drywall from the 1960s through the 1990s has a different weakness: taped seams and nail pops. Years of house settling push fasteners out and open the joints, and a raking light from a window shows every one of them. Sanding, setting the fasteners and a skim of compound is routine work, and it is the step that decides whether the finished wall looks flat or looks like a map.',
        'Newer construction usually has clean, uniform drywall, which makes the job simpler, but large open rooms and tall stair halls bring their own issue: scaffolding or ladder work, and long cut lines at ceiling height that are hard to keep straight. Ask how a painter plans to reach the highest wall in the house before agreeing to a schedule.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Paint Under Bedford’s Older Coats',
      intro:
        'Roughly four in ten Bedford homes were built before 1970, so woodwork and walls in a large share of the town may carry lead paint under newer coats. This federal rule governs how paid painters have to handle it.',
      permit: LEAD_INT,
    },
    {
      kind: 'cards',
      heading: 'Where Bedford Trim and Woodwork Give Trouble',
      intro: 'Trim takes more abuse than walls and shows it first. These spots come up repeatedly in older and mid-century houses.',
      items: [
        {
          title: 'Window sills over a cold wall',
          text: 'Condensation on single-pane or older windows soaks the sill all winter. The paint blisters along the bottom edge, and the wood underneath is often softer than it looks.',
        },
        {
          title: 'Door edges that stick in summer',
          text: 'Decades of paint build up on the edge of a door until it binds on humid days. Stripping or planing the edge, then repainting it, fixes the sticking better than forcing it.',
        },
        {
          title: 'Stair rails and spindles',
          text: 'Hand-oiled by every family that ever lived there, the rail rarely holds paint unless it is degreased and de-glossed first.',
        },
        {
          title: 'Closet shelves and baseboards in capes',
          text: 'Low-ceiling capes have many small surfaces packed into small rooms, which is why a trim-heavy room can take longer than a larger room with plain walls.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Bedford Room From Furniture to Final Coat',
      intro: 'The order matters more than the brand name on the can.',
      steps: [
        {
          title: 'Walk the room with a light',
          desc: 'Hold a work light flat against each wall to find dents, popped nails, cracked corners and old patches that have sunk.',
        },
        {
          title: 'Protect what stays',
          desc: 'Move furniture to the center, cover floors with drop cloths that do not slide, and mask hardware, outlets and lighting fixtures that cannot come off.',
        },
        {
          title: 'Repair, sand and dust off',
          desc: 'Fill, sand and wipe every repair. In pre-1978 houses this step follows the lead-safe work practices described above.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Spot-prime patches and bare wood. Prime a whole wall when the color is changing dramatically or the old surface is glossy.',
        },
        {
          title: 'Ceiling first, walls next, trim last',
          desc: 'Paint flows downward, so drips from ceilings land on walls that have not been done yet, and trim gets the crisp finish coat once everything else is dry.',
        },
        {
          title: 'Walk it again',
          desc: 'Check under side light for missed spots and thin areas before tape comes off and furniture moves back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices by Room in a Bedford House',
      intro: 'A finish that is right in a hallway can be wrong in a bathroom. A starting point, not a rule.',
      columns: ['Room', 'Usual sheen', 'Why it works', 'Watch for'],
      rows: [
        ['Living room and bedrooms', 'Flat or matte', 'Hides small wall flaws and gives a soft look in daylight.', 'Scuffs easily near furniture; keep touch-up paint labeled.'],
        ['Kitchen and family room', 'Satin', 'Wipes clean after cooking splashes and kids’ hands.', 'Shows roller marks and patches more than matte.'],
        ['Bathrooms', 'Satin or semi-gloss', 'Stands up better to steam and cleaning.', 'Needs a working fan or the paint will still peel.'],
        ['Trim, doors and rails', 'Semi-gloss', 'Hard enough to take daily contact.', 'Shows every surface flaw, so sanding must come first.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around Bedford Weather',
      intro: 'Interior painting is less seasonal than exterior work, but humidity still matters.',
      items: [
        { title: 'Bedford heating-season months', text: 'Heating dries the air, which helps paint cure, but windows stay closed so low-odor products matter more.' },
        { title: 'Bedford thaw weeks', text: 'Good for open-window ventilation. Damp spells can slow drying in basements and north rooms.' },
        { title: 'Muggy July and August', text: 'Humid stretches can stretch drying times, especially on trim and in bathrooms without fans.' },
        { title: 'Pre-holiday rush', text: 'Popular before the holidays, so scheduling gets tighter and the questions about lead-safe prep still apply.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Before Hiring an Interior Painter in Bedford',
      items: [
        'Was my house built before 1978, and what lead-safe practices will you follow?',
        'How will you repair the cracks and nail pops I can see, and what happens to the ones I cannot?',
        'Which rooms will you prime, and why those?',
        'How will you protect floors, stairs and furniture?',
        'Who is on site each day, and who answers questions?',
        'What is included in cleanup, and how is touch-up paint left for me?',
        'How do you handle a ceiling stain or a patch that bleeds through?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my 1960s Bedford house need lead-safe painting practices?',
      a: 'Federal rules apply to paid work that disturbs paint in homes built before 1978, so a 1960s house is covered. A painter doing sanding, scraping or repair should be certified and use lead-safe practices such as containment and HEPA cleanup. Ask for proof of that certification before work starts.',
    },
    {
      q: 'How do I deal with cracks in the plaster of an old Bedford farmhouse?',
      a: 'Tap the wall to find hollow areas, then have loose plaster re-secured or replaced. Hairline cracks are filled with a flexible compound and primed. Some cracks return with seasonal movement, so ask the painter what happens if one reopens.',
    },
    {
      q: 'Can I paint over wallpaper in a cape?',
      a: 'Sometimes, if the paper is tightly bonded, but old seams often lift under paint. Removing it and priming the wall is usually cleaner and avoids bubbles later.',
    },
    {
      q: 'Is it worth repainting trim in a house where the doors stick?',
      a: 'It can be. Heavy build-up on door edges is often the reason doors bind in humid weather, so stripping or planing and repainting the edge solves the root cause rather than just adding another coat.',
    },
    {
      q: 'What color works in a low-ceiling Bedford cape?',
      a: 'Lighter, warm neutrals reflect more light in small rooms, and painting ceilings in a slightly lighter shade than walls can make the room feel taller. Test large samples at different times of day before you commit.',
    },
  ],
  links: [
    { label: 'Exterior painting in Bedford', href: '/bedford/exterior-painting', note: 'Siding, trim and the weather questions that go with them.' },
    { label: 'Cabinet refinishing in Bedford', href: '/bedford/cabinet-refinishing', note: 'Kitchen cabinets are often painted in the same project as the walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More on what pre-1978 paint means for your house.' },
    { label: 'Request an estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'bedford/exterior-painting',
  title: 'Exterior House Painting in Bedford, MA',
  description:
    'Exterior painting in Bedford, MA: wood clapboard, cedar shingle and newer siding, prepped for freeze-thaw, damp north walls and shaded tree-line lots.',
  h1: 'Exterior House Painting in Bedford, MA',
  lede:
    'Scraping, priming and finish coats for Bedford siding and trim, planned around the damp, shade and freeze-thaw this part of Middlesex County hands every house.',
  intro: [
    'Paint outside fails for a reason, and in Bedford the reason is usually water. Rain and snowmelt find the gap at a window corner, the underside of a clapboard or a gutter that has pulled away. Old houses near Bedford Center, with wood clapboard and generations of paint, show this at every joint. Newer houses with fiber cement or vinyl siding show it at the trim, where wood meets masonry.',
    'The town also has plenty of shade. Mature oaks and maples along streets in Bedford Center and North Bedford keep the north and east walls damp long after the sun side has dried, and those walls grow mildew first. Lots close to the Shawsheen River, Fawn Lake or the Narrow Gauge Rail Trail corridor tend to stay wetter still. A sound exterior job begins with where the water is coming from, not with color.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Bedford Painting Calendar, Month by Month',
      intro: 'Exterior paint needs dry surfaces and temperatures in the right range, so the useful window is shorter than people expect.',
      items: [
        { title: 'Once Bedford’s yards dry out', text: 'Ground and siding are drying out from winter. Good for inspection and washing; wait for several dry days before coating wood that was wet.' },
        { title: 'The long warm stretch', text: 'The main painting window. Morning dew on shaded sides can still delay starting, so a painter follows the sun around the house.' },
        { title: 'Leaf-fall weeks', text: 'Cooler, drier air suits many coatings, but nights near freezing limit what can be applied late in the day.' },
        { title: 'Dormant months for exteriors', text: 'Exterior painting mostly pauses. Use the time to plan, choose colors and book spring work.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Water Gets In on a Bedford House',
      intro: 'Before choosing a color, find these four spots on your own walls.',
      items: [
        { title: 'Lowest clapboard course', text: 'Splash-back from roofs and soil keeps lower courses wet. Peeling in a line near the ground often means soil or mulch is piled against the siding.' },
        { title: 'Window and door casings', text: 'Open joints at the corners let water into end grain. Caulking and priming those edges is where much of the prep time goes.' },
        { title: 'Under gutters and at roof returns', text: 'Overflow and ice dams soak the same patch of trim every winter and the paint lets go there first.' },
        { title: 'Deck ledgers and porch posts', text: 'Wood that touches wood holds moisture. Posts that sit on concrete without a gap rot from the bottom up.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Seen Around Bedford and How Each Takes Paint',
      columns: ['Siding', 'Typical house', 'Prep it needs', 'Watch for'],
      rows: [
        ['Painted wood clapboard', 'Farmhouses and early capes', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints.', 'Hidden rot under old paint; probe suspect boards.'],
        ['Cedar shingles', '1950s capes, some 1980s contemporaries', 'Clean, let dry, then stain or paint depending on condition.', 'Back-priming matters; thick paint can trap moisture.'],
        ['Fiber cement', 'Many 2000s and later builds', 'Wash and prime cut edges; use a coating made for the material.', 'Chalky surface if the first paint is thin.'],
        ['Vinyl', '1970s onward', 'Washing; special paint only if the color change is needed.', 'Dark colors can warp panels by absorbing heat.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Mildew, Shade and the Tree Line',
      paragraphs: [
        'Black or green film on a north wall is usually mildew, not dirt. Painting over it without killing it first means it returns through the new coat. A wash with a mildew-killing cleaner, followed by a thorough rinse and drying time, comes before any paint touches the wall.',
        'The cure also involves the trees. Branches that hang over the roof drop debris in gutters and keep shingles damp; limbs that brush the siding rub the paint off. Trimming back a few feet can matter as much as which coating goes on.',
        'Houses on open lots near Hanscom Field get a different problem: more sun and wind on the exposed sides, which chalk and fade paint faster. Those walls benefit from a finish coat chosen for sun exposure, and the painter should say which side of your house is hardest on paint.',
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job on a Bedford Home, Stage by Stage',
      steps: [
        { title: 'Pressure wash gently', desc: 'Remove dirt and chalk without driving water behind the siding. Let the walls dry for days, not hours.' },
        { title: 'Scrape and sand', desc: 'Take loose paint back to a sound edge. On a pre-1978 house this step is done with lead-safe containment and cleanup.' },
        { title: 'Repair the wood', desc: 'Replace rot, fill small holes, and re-set loose trim before it gets painted over.' },
        { title: 'Prime bare spots and caulk', desc: 'Prime bare wood the same day it is exposed, then caulk joints with paintable, flexible sealant.' },
        { title: 'Apply two finish coats', desc: 'Two coats over a sound base outlast one thick coat over a weak one.' },
        { title: 'Check the details', desc: 'Look at the underside of trim, the bottom edge of boards and window sashes that are easy to miss.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Practices for Scraping a Pre-1978 Exterior',
      intro: 'Scraping exterior paint spreads chips and dust into the yard where children and pets play, which is why the federal rule applies outdoors too.',
      permit: LEAD_EXT,
    },
    {
      kind: 'checklist',
      heading: 'Before the Ladders Go Up: Questions for a Bedford Painter',
      items: [
        'How many days of dry weather do you need before and after coating?',
        'What will you do about rot or soft wood that you find under the paint?',
        'Which products are you using on shaded, mildew-prone walls?',
        'How will plants, windows and the driveway be protected?',
        'Does the work follow lead-safe practices for my house’s age?',
        'If my house is near the Historic District, have I checked whether color changes need review?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Bedford?',
      a: 'Late spring through early fall, when surfaces are dry and temperatures stay in the range the coating allows. Shaded north walls may still need extra drying time, so a painter often works around the house with the sun.',
    },
    {
      q: 'My Bedford house is near Great Road. Do I need approval for a new exterior color?',
      a: 'Parts of Bedford Center are in the Old Bedford Center Historic District, and a historic district commission can review exterior changes. Contact the Bedford Historic District Commission to ask whether your address is covered before choosing a color.',
    },
    {
      q: 'Why does paint peel in a line near the ground?',
      a: 'Water splashing up from soil, mulch piled against siding or a downspout that empties at the wall keeps the lower boards wet. Fixing that source matters more than repainting.',
    },
    {
      q: 'Should I paint or stain cedar shingles on a 1950s cape?',
      a: 'It depends on condition. Weathered but sound shingles take stain well and need less upkeep. Paint gives a solid color but must be applied to clean, dry wood and can trap moisture if the back is not sealed.',
    },
    {
      q: 'How do I get rid of green mildew on a north wall before painting?',
      a: 'Wash with a cleaner made to kill mildew, rinse thoroughly and let the wall dry before priming. Skipping this lets it grow back through the new paint.',
    },
  ],
  links: [
    { label: 'Interior painting in Bedford', href: '/bedford/interior-painting', note: 'Trim and wall prep for the same houses from the inside.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product types and what holds up in freeze-thaw.' },
    { label: 'Exterior painting in Natick', href: '/natick/exterior-painting', note: 'A nearby town with a similar mix of housing ages.' },
    { label: 'Request an estimate', href: '/contact', note: 'Send photos of the walls that worry you.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'bedford/cabinet-refinishing',
  title: 'Kitchen Cabinet Refinishing in Bedford, MA',
  description:
    'Cabinet refinishing for Bedford, MA kitchens: oak boxes from the 1980s, painted capes cabinets and when refinishing beats full replacement.',
  h1: 'Cabinet Refinishing for Bedford Kitchens',
  lede:
    'Painted and sprayed finishes for existing cabinet boxes, doors and drawer fronts, sized to the kitchens Bedford homes actually have.',
  intro: [
    'Bedford kitchens fall into a few recognizable eras. A 1950s cape tends to have a small kitchen with painted wood cabinets that have been recoated many times. A 1970s or 1980s colonial often has honey oak or maple boxes with raised-panel doors, plenty of storage and a kitchen that has not changed since the day it was built. A house from the 2000s onward usually has solid, modern boxes where only the finish looks dated.',
    'In most of those cases, the cabinet boxes are the good part. Solid wood frames and plywood sides last far longer than a finish does. Refinishing puts a new surface on parts that are already sound, and replacing them makes sense only when the layout, the damage or the storage no longer works.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: The Honest Comparison',
      intro: 'Which route fits depends on the cabinets you have, not on the finish you want.',
      columns: ['Route', 'Best when', 'What changes', 'Trade-off'],
      rows: [
        ['Refinish (paint or spray)', 'Boxes are sound and the layout works', 'Color and surface on existing doors, frames and drawer fronts.', 'Does not change door style or layout.'],
        ['Reface', 'You want new door styles on sound boxes', 'New doors and veneer on frames.', 'More cost and lead time than refinishing.'],
        ['Replace', 'Boxes are damaged, swollen or poorly laid out', 'Everything, including layout.', 'Highest cost, most disruption, new counters often needed.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Each Bedford Kitchen Era Needs',
      items: [
        { title: 'The 1950s cape kitchen', text: 'Multiple layers of old paint on doors, often with soft edges where hinges sit. These are stripped back or sanded smooth before priming so the new paint does not bridge old chips.' },
        { title: 'The honey-oak colonial kitchen', text: 'Oak has open grain that shows through paint. Filling the grain gives a smooth painted look; leaving it gives texture. Decide which you prefer before work begins.' },
        { title: 'The split-level kitchen', text: 'Lower-level kitchens often have limited ventilation, so stove grease builds up on door fronts and needs thorough degreasing before any coating.' },
        { title: 'The 2000s builder kitchen', text: 'Thermofoil or laminate doors need a special bonding primer, and some are better replaced than painted.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Door Numbering to Cured Finish',
      intro: 'A good finish is built in the shop and in the kitchen, in a set order.',
      steps: [
        { title: 'Label and remove', desc: 'Every door and drawer front is numbered to its opening so it goes back where it came from.' },
        { title: 'Degrease', desc: 'Kitchen grease is invisible and stops paint from bonding. Cabinets are washed with a degreaser, not just wiped.' },
        { title: 'Sand and repair', desc: 'Scuff the surface, fill dents and open grain, and repair chipped corners.' },
        { title: 'Prime with a bonding coat', desc: 'A primer made for slick or stained surfaces keeps oak tannins and old finish from bleeding through.' },
        { title: 'Spray or brush the finish', desc: 'Sprayed coats lay flatter than brush marks, which is why many painters spray doors off site and brush frames in place.' },
        { title: 'Cure before rehanging', desc: 'Paint may feel dry long before it is hard. Rehanging too early risks sticking and dents.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Cabinet Layout Worth Keeping?',
      intro: 'Refinishing locks in your layout, so test it first.',
      items: [
        'Can two people work in the kitchen without bumping into each other?',
        'Do all the drawers close fully and carry their load?',
        'Is there swelling or soft wood under the sink?',
        'Do you have enough storage for what you actually cook with?',
        'Are the boxes solid wood or plywood, not particleboard that has absorbed water?',
        'Is the countertop staying, and does its color work with the new cabinet color?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Finish Durability, Hardware and Small Choices That Matter',
      paragraphs: [
        'Cabinet doors are touched dozens of times a day, so the finish has to be harder than a wall paint. Ask what product is being used and how long it needs to cure. Some coatings are hard in days; others take weeks to reach full hardness, and you may be asked to be gentle until then.',
        'Hardware is the cheapest change that makes the biggest difference. New pulls or knobs often cost far less than any other kitchen upgrade. If you change the hole spacing, tell the painter so holes can be filled and redrilled before finishing.',
        'Hinges deserve a look too. Old hinges that sag can be replaced with soft-close hinges while the doors are off, and that is easier to do before the finish goes on than after.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Living Through a Cabinet Project Across the Year',
      items: [
        { title: 'Closed-window season', text: 'Windows stay closed, so ventilation plans and low-odor coatings matter most.' },
        { title: 'Bedford spring and autumn shoulders', text: 'Open windows help drying, but pollen and humidity can affect a finish that is still tacky.' },
        { title: 'Dog days', text: 'Humid days slow curing; ask the painter how they handle that.' },
        { title: 'Ahead of a family dinner', text: 'Book early if you want the kitchen back for a big family meal.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can honey oak cabinets from the 1980s be painted so the grain does not show?',
      a: 'Yes, if the grain is filled before priming. Without filling, oak grain shows through as texture. Either look is possible, so decide before work begins.',
    },
    {
      q: 'Is refinishing cabinets cheaper than replacing them in a Bedford cape?',
      a: 'Usually, because the boxes stay and only the surface changes. Replacement makes sense when boxes are damaged or the layout does not work. A painter can look at your boxes and tell you which they are.',
    },
    {
      q: 'How long should I wait before using painted cabinets?',
      a: 'Ask the painter for the cure schedule of the product used. Coatings can feel dry well before they are hard, so gentle use at first protects the finish.',
    },
    {
      q: 'What happens to the old paint on 1950s kitchen cabinets that may contain lead?',
      a: 'In homes built before 1978, sanding or stripping paint falls under federal lead-safe rules for paid work. A painter should use containment and cleanup methods designed for that, and you can ask for details.',
    },
    {
      q: 'Can thermofoil cabinet doors be painted?',
      a: 'Some can with the right bonding primer, but peeling thermofoil is often better replaced. A painter can test a small area before committing.',
    },
  ],
  links: [
    { label: 'Interior painting in Bedford', href: '/bedford/interior-painting', note: 'Walls and trim in the same kitchen and rooms around it.' },
    { label: 'Cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Cabinet refinishing in Framingham', href: '/framingham/cabinet-refinishing', note: 'A nearby town with similar kitchen eras.' },
    { label: 'Request an estimate', href: '/contact', note: 'Describe your kitchen in the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'bedford/commercial-painting',
  title: 'Commercial Painting in Bedford, MA Offices & Retail',
  description:
    'Commercial painting in Bedford, MA: office parks along Route 62 and Route 3, Depot Park storefronts, and after-hours work in occupied buildings.',
  h1: 'Commercial Painting for Bedford Businesses',
  lede:
    'Offices, labs, storefronts and common areas painted around the people using them, with scheduling built for the way Bedford businesses operate.',
  intro: [
    'Bedford’s commercial space is not one thing. There are office and technology buildings along Burlington Road and the Route 3 and Interstate 95 corridor, small shops and restaurants around Depot Park and Great Road, and a business community near Hanscom Field that includes companies serving the airfield. Each needs a different kind of painting project.',
    'What they share is that the building is in use. A lobby cannot close for a week, a lab may not tolerate dust, and a restaurant cannot lose a dinner service to wet paint. The planning matters more than the painting, and a contractor should be able to explain how work will fit around your operations before any tape goes up.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Bedford Building Types and What Each Asks of a Painter',
      items: [
        { title: 'Office and technology buildings', text: 'Large open floors, tall walls and conference rooms in constant use. Work is often done in sections, evenings or weekends.' },
        { title: 'Depot Park and Great Road storefronts', text: 'Small spaces with customer foot traffic. Exterior trim, signage areas and entrances need coordination with neighbors.' },
        { title: 'Depot Park dining rooms and kitchens', text: 'Kitchens and dining rooms need washable finishes and careful scheduling around inspections and service hours.' },
        { title: 'Clinics and laboratory rooms', text: 'Dust control and low-odor coatings come first; some rooms need finishes that tolerate frequent cleaning.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping a Bedford Office Open While Walls Change',
      intro: 'The sequence changes when people are working or shopping nearby.',
      steps: [
        { title: 'Walk the space with the manager', desc: 'Agree on what stays open, which areas close and who the contact is if something comes up.' },
        { title: 'Divide into zones', desc: 'Paint one section at a time so the rest of the space keeps functioning.' },
        { title: 'Choose low-odor products', desc: 'Low-VOC coatings reduce complaints from staff and customers.' },
        { title: 'Work off-hours where needed', desc: 'Evenings and weekends keep painting away from busy times, with a plan for ventilation.' },
        { title: 'Protect, paint, clean', desc: 'Floors, fixtures and furniture are covered, and the site is left ready for the next business day.' },
        { title: 'Final walk-through', desc: 'Check every zone with the manager, then fix touch-ups before sign-off.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes for Common Commercial Surfaces',
      columns: ['Surface', 'Typical finish', 'Why', 'Watch for'],
      rows: [
        ['Office walls', 'Eggshell or matte', 'Hides flaws and looks clean under bright lights.', 'Scuffs near desks and corridors.'],
        ['Corridors and lobbies', 'Scrubbable satin', 'Handles carts, luggage and repeated cleaning.', 'Shows roller marks if not applied carefully.'],
        ['Kitchens and restrooms', 'Semi-gloss', 'Resists moisture and grease.', 'Needs proper prep to bond to glossy old coatings.'],
        ['Metal doors and rails', 'Direct-to-metal enamel', 'Stands up to hands and weather.', 'Rust must be removed before coating.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Planning Around Seasons and Business Rhythms in Bedford',
      paragraphs: [
        'Retail near Depot Park has busy seasons, and an interior project is often best slotted into a slower stretch. Offices tend to be quieter around holidays, which can make that a good time for large-scale work, though painters also book up then.',
        'Exterior commercial work follows the same weather limits as residential painting: dry surfaces and moderate temperatures. A storefront on Great Road should plan exterior trim and entry painting for the warmer months.',
        'Whatever the calendar, a written schedule that states which areas are affected on which days saves a lot of friction with tenants and customers.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Bedford Lease Roles: Who Signs Off on Paint',
      paragraphs: [
        'Many Bedford commercial spaces are leased, which means the landlord, the tenant and sometimes a property manager all have a say. Settle early who approves color, who pays and who signs off, because a disagreement mid-project costs more than the paint.',
        'Shared corridors, lobbies and entrances usually belong to the landlord, while suite interiors belong to the tenant. A painter working in both needs written direction from each party.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Bedford Commercial Painting Contractor',
      items: [
        'How will you keep my business open during the work?',
        'Can you work after hours, and how is that scheduled?',
        'What products do you use for low odor in occupied spaces?',
        'Who coordinates with my landlord or property manager?',
        'How are common areas and shared entrances protected?',
        'Will you provide a written schedule by area?',
        'If the building was constructed before 1978, how are lead-safe rules handled?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Commercial Buildings and Lead-Safe Rules',
      intro: 'Rules for child-occupied spaces such as preschools and day cares are stricter, and older buildings housing them are covered.',
      permit: LEAD_COM,
    },
  ],
  faqs: [
    {
      q: 'Can an office in a Bedford business park be painted while staff are working?',
      a: 'Often yes, by working in zones and using low-odor products. Some areas may need evenings or weekends. A good plan states which areas are affected and when.',
    },
    {
      q: 'Do I need landlord approval for painting a leased space?',
      a: 'Most commercial leases address it. Read your lease, and ask your property manager about color, finish and restoration requirements before work begins.',
    },
    {
      q: 'How do I paint a restaurant near Depot Park without losing service days?',
      a: 'Schedule work after closing and plan for drying and ventilation time before opening. A contractor can break the job into stages so only part of the space is out of service at once.',
    },
    {
      q: 'What finish works best for a busy corridor?',
      a: 'Scrubbable satin finishes handle frequent cleaning and contact better than flat paint. Ask your painter about products rated for washability.',
    },
    {
      q: 'Does the lead rule apply to a child care center in an older Bedford building?',
      a: 'EPA’s rule covers paid work disturbing paint in child-occupied facilities built before 1978, and requires certified lead-safe firms. Ask for certification proof before work starts.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling advice.' },
    { label: 'Exterior painting in Bedford', href: '/bedford/exterior-painting', note: 'Storefront and building exteriors.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'A nearby business center along the same highways.' },
    { label: 'Request an estimate', href: '/contact', note: 'Share your building type and schedule limits.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'bedford',
  title: 'Painting Contractor in Bedford, MA | Mass Painters Pro',
  description:
    'Painting in Bedford, MA: interior, exterior, cabinet refinishing and commercial work for a town of antique farmhouses, mid-century capes and newer homes.',
  h1: 'Painting in Bedford, Massachusetts',
  lede:
    'A town where a 1750s farmhouse and a 2010s build share a street needs painting advice that starts with the house, not the paint can.',
  intro: [
    'Bedford sits in Middlesex County along Route 62 and Route 3, with Bedford Center and its historic district along Great Road, the Depot Park area and the Minuteman Bikeway, and Hanscom Field on the east side. Its housing mix explains most of what painting here involves: about 9% of homes predate 1939, around 35% date from the 1940s through the 1960s, roughly 29% from 1970 to 1999, and about a quarter was built since 2000.',
    'That spread means one town holds almost every painting problem in New England. Old plaster, lead paint under newer coats, damp shaded siding, oak kitchens from the 1980s and offices that cannot close for a week. This page explains the main ones and points to the four services Mass Painters Pro offers, each with its own Bedford page.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What the Age of Bedford’s Houses Means for Your Paint Job',
      paragraphs: [
        'A median build year near 1975 hides a wide range. A house from 1960 is old enough to carry lead paint and young enough that its owners may not think about it. A house from 2005 has none of that, but its trim may already be peeling because of how it was caulked or primed.',
        'Start by finding your house’s year, then ask what that year implies: plaster or drywall, wood or composite siding, oil or latex under the current coat. The answers shape prep, product and cost more than the color does.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Matched to Bedford Properties',
      items: [
        { title: 'Bedford rooms, ceilings and trim', text: 'Plaster repair, drywall flaws and trim in older capes and colonials. See the Bedford interior page for lead-safe prep details.' },
        { title: 'Siding and outdoor trim', text: 'Clapboard, shingle and newer siding with a view to damp, shaded walls. See the Bedford exterior page for the month-by-month window.' },
        { title: 'Bedford kitchen doors and frames', text: 'Refinish, reface or replace decisions for kitchens from the 1950s through the 2000s.' },
        { title: 'Offices, shops and restaurants', text: 'Offices, shops and restaurants painted around operating hours.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule That Touches Many Bedford Homes',
      intro: 'Because so much of Bedford’s housing predates 1978, this EPA rule applies to a large share of paid painting here.',
      permit: LEAD_HUB,
    },
    {
      kind: 'prose',
      heading: 'Neighbors, Corridors and Why Bedford Paint Jobs Differ',
      paragraphs: [
        'Bedford’s main roads, Route 62 along Great Road and Concord Road, Route 225 and Burlington Road, carry traffic past very different buildings in a few miles. Within minutes you pass an antique house in the historic district, a 1960s ranch on a quiet side street, an office building and a newer subdivision.',
        'Towns nearby, such as Cambridge, Sudbury and Framingham, have their own housing mixes, and the Bedford pages are written for Bedford’s alone. If you are comparing, the Framingham page shows how a larger neighbor differs, at /framingham.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Getting a Bedford Painting Project Started',
      items: [
        'Find your house’s build year in the assessor’s record.',
        'Check whether your street falls inside the Old Bedford Center Historic District before picking exterior colors.',
        'Walk your property and note peeling, stains and soft wood.',
        'Decide whether you want one service or several in the same visit.',
        'Request an estimate through the online form with photos if possible.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Bedford Through the Year, Painter’s Edition',
      items: [
        { title: 'Early-year booking', text: 'Exterior inspection and booking, interior work while it is damp outside.' },
        { title: 'Peak ladder season', text: 'Peak exterior season, with shaded walls still needing drying time.' },
        { title: 'Last good outdoor weeks', text: 'Last good exterior weeks, and many interior projects before the holidays.' },
        { title: 'Bedford indoor-work months', text: 'Interior and cabinet work, plus planning for next season.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Bedford Request-to-Touch-Up Path',
      steps: [
        { title: 'Send the request', desc: 'Use the online estimate form and describe the rooms or buildings.' },
        { title: 'Walk-through', desc: 'The scope is reviewed on site so surprises such as rot or loose plaster are noted early.' },
        { title: 'Written scope', desc: 'The work, prep steps and schedule are put in writing before painting starts.' },
        { title: 'Painting and cleanup', desc: 'Work proceeds in the agreed order, with the site left tidy each day.' },
        { title: 'Final walk', desc: 'You inspect the work together and note any touch-ups.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Bedford neighborhoods have the oldest houses?',
      a: 'The oldest are around Bedford Center and along Great Road, much of it inside the Old Bedford Center Historic District. Mid-century capes and ranches fill many other streets.',
    },
    {
      q: 'Does Mass Painters Pro serve all of Bedford?',
      a: 'The company serves Massachusetts, and Bedford is among its service towns. Use the online form to confirm your address.',
    },
    {
      q: 'Can the kitchen cabinets be done during the same visit as my room repaint?',
      a: 'Often yes, since both happen indoors and the same prep and protection can cover both. Mention it in your request.',
    },
    {
      q: 'How do I know if my Bedford home has lead paint?',
      a: 'Any house built before 1978 may have it. Testing by a qualified professional is the way to know, and paid painters must follow lead-safe rules on such houses.',
    },
    {
      q: 'Is there a best month to start painting in Bedford?',
      a: 'For exteriors, June through September is typical. Interiors can go ahead year-round.',
    },
  ],
  links: [
    { label: 'Interior painting in Bedford', href: '/bedford/interior-painting', note: 'Plaster, drywall and trim.' },
    { label: 'Exterior painting in Bedford', href: '/bedford/exterior-painting', note: 'Siding, shade and season windows.' },
    { label: 'Cabinet refinishing in Bedford', href: '/bedford/cabinet-refinishing', note: 'Kitchen eras and refinish choices.' },
    { label: 'Commercial painting in Bedford', href: '/bedford/commercial-painting', note: 'Offices and storefronts.' },
    { label: 'Request an estimate', href: '/contact', note: 'The online form.' },
  ],
};

export const bedfordPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const bedfordHub: LocalPage = hub;
