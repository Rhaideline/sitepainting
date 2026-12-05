import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * HOLBROOK, MA — research notes.
 *
 * Sources actually opened for this file:
 *  - Wikipedia: Holbrook, Massachusetts (ZIP 02343, 7.4 sq mi, 0.69% water,
 *    Routes 37 and 139 meet at the center, settled 1710 as part of Old Braintree,
 *    incorporated February 29, 1872 as former East Randolph, shoe production,
 *    post-1945 housing boom, population 4,004 in 1950 and 10,104 in 1960,
 *    4,879 housing units in 2020, Holbrook/Randolph commuter rail station,
 *    Baird and McGuire Superfund site and Cochato River sediment, school complex
 *    opened 2017)
 *  - Wikipedia: Holbrook Square Historic District (NRHP 2006; town hall 1878-79,
 *    Winthrop Congregational Church 1878-80, Central Fire Station 1881, Mary
 *    Wales Holbrook Park)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead)
 * The town website and mass.gov refused automated access, so no local board rule
 * and no state lead-law statement is quoted here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA’s RRP Rule requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with their employees trained in lead-safe work practices.',
    'The contractor section of the page says this covers all firms, even sole proprietorships.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 homes, but it does apply if you rent out all or part of the home, run a childcare business in it, or buy, renovate and sell homes for profit.',
    'Massachusetts is on EPA’s list of states authorized to operate their own programs, so ask any painter how the state’s current certification applies to your job.',
    'EPA recommends that homeowners hire a lead-safe certified contractor for pre-1978 work.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA lead-safe renovation program (Massachusetts runs its own)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program overview',
  rules: [
    'The federal cut-off year is 1978: paid work that disturbs paint in homes, childcare facilities and preschools built before then falls under the rule.',
    'A one-person painting firm is covered the same way a large one is.',
    'A homeowner painting a personal pre-1978 residence is generally outside the rule; landlords, home daycares and house flippers are not.',
    'EPA lists Massachusetts among the states with their own authorized program.',
  ],
};

const EPA_COMM: PermitFact = {
  authority: 'U.S. EPA RRP Program: rental housing and child-occupied space',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, who the RRP rule covers',
  rules: [
    'EPA says a landlord or property management company renting a pre-1978 home must comply with the RRP Rule when work disturbs paint.',
    'The rule also reaches childcare facilities and preschools built before 1978, so a pre-1978 building with a daycare or preschool is not treated like an ordinary shop.',
    'Property management companies doing this kind of work themselves must become lead-safe certified firms.',
    'Commercial space with no residential or child-occupied use is not what the page is about, so ask the building owner what the space has been used for.',
  ],
};

export const holbrookProfile: CityProfile = {
  slug: 'holbrook',
  county: 'Norfolk County',
  zips: ['02343'],
  areas: [
    'Holbrook Square (the Franklin Street and Union Street crossing)',
    'North Franklin Street (Route 37)',
    'Union Street (Route 139)',
    'The Cochato River corridor',
    'Former East Randolph, near the Holbrook/Randolph rail station',
  ],
  housing:
    'Holbrook was first settled in 1710 as the southern part of Old Braintree, became East Randolph, and was incorporated on February 29, 1872. Its economy was farming and cottage trades, above all shoe production, which moved from homes into factories during the Civil War. The town’s population was 4,004 in 1950 and 10,104 in 1960, which marks the post-1945 housing boom that turned it into a largely residential commuter town. The 2020 census counted 4,879 housing units. So the stock is two layers: a small set of Victorian-era houses and civic buildings around the center, and a much larger layer of mid-century single-family houses.',
  ground:
    'Holbrook covers about 7.4 square miles at roughly 213 feet above sea level, and only about 0.7% of that is water. The Cochato River runs through the area, and the Baird and McGuire chemical plant site, a Superfund cleanup completed in 1997, sits along it. The town is close enough to the South Shore for coastal weather to reach it, but it is not a waterfront town, so exterior paint here fights freeze-thaw, shade, damp lots near the river and ordinary New England sun more than salt spray.',
  landmarks: [
    'Holbrook Square Historic District (National Register, 2006)',
    'Holbrook Town Hall (1878–79, High Victorian Gothic)',
    'Winthrop Congregational Church (1878–80, Stick style)',
    'Central Fire Station (1881)',
    'Mary Wales Holbrook Park',
    'Union Cemetery',
    'Holbrook/Randolph commuter rail station (Fall River/New Bedford line)',
    'The school complex opened in 2017 (Kennedy Elementary and Middle-High School)',
  ],
  roads: ['Route 37 (North Franklin Street)', 'Route 139 (Union Street)'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'holbrook/interior-painting',
  title: 'Interior Painting in Holbrook, MA: Postwar Homes',
  description:
    'Interior painting for Holbrook, MA homes: 1950s boom-era plaster and drywall, small-room trim, lead-safe prep before 1978 and what to ask first.',
  h1: 'Interior Painting for Holbrook’s Postwar Homes',
  lede:
    'Walls, ceilings and trim painted around what Holbrook houses are made of: compact rooms from the 1950s boom and a few Victorian interiors near the Square.',
  intro: [
    'Holbrook had 4,004 residents in 1950 and 10,104 in 1960. A town that doubles and more in ten years does not get its houses from one builder or one plan, but it does get them from one moment. Walk through enough Holbrook living rooms and you meet the same proportions again and again: small rooms, low ceilings, a hallway that connects everything and a lot of trim packed into a modest footprint. That shape sets the whole approach to interior painting here.',
    'This page is about the inside of the house only. It covers how age changes the surface work, which rooms tend to fail first, how lead-safe practice fits a pre-1978 house, and what to ask before the furniture moves. When you want a number, request a free estimate through the form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Small Rooms From the Boom Years, Read Closely',
      paragraphs: [
        'When most of a town goes up in about a decade, the interiors age together. Many Holbrook houses are now seventy years old or close to it, which means the same set of habits shows in room after room: paint built up in layers on window casings, door edges that no longer close cleanly against thick paint, ceilings that were rolled once and touched up for decades, and closets nobody has repainted since the first owners moved in.',
        'Small rooms are less forgiving than large ones. In a compact living room a single scuffed wall or a patchy ceiling is visible from every seat, and a dark color shrinks the space faster than it would in a big colonial. The practical rule is to pick colors for the light a room actually gets, not the sample card. Check the sample on two walls, morning and evening, before committing a whole room.',
        'Near Holbrook Square, a smaller group of houses goes back to the Victorian years when the town was newly incorporated. Those rooms are different: taller windows, wider casings, more plaster, and trim profiles that do not exist in a stock catalog anymore. They are worth painting slowly.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Prep Order for a Holbrook Room With Decades of Paint',
      intro: 'The order of the work matters more than the label on the can.',
      steps: [
        {
          title: 'Decide what the house’s age means before sanding',
          desc: 'If the house was built before 1978, settle how lead-safe practice applies and how dust will be contained before any scraping or sanding. Window sashes, door edges and baseboards are the usual hot spots.',
        },
        {
          title: 'Walk the room with a low light',
          desc: 'A work light held flat against the wall shows ridges, nail pops and old patches that overhead lighting hides.',
        },
        {
          title: 'Repair what moves',
          desc: 'Cracks over doorways and along ceiling lines are opened slightly, filled and taped where the crack has history. A crack that returns each winter is telling you the framing is moving.',
        },
        {
          title: 'Degloss and spot-prime',
          desc: 'Old glossy trim does not hold a new coat without scuffing. Patches and bare spots get primer so they do not show through as dull squares.',
        },
        {
          title: 'Cut in, then roll',
          desc: 'Ceilings first, then walls, then trim, working from the top down so drips land on surfaces not yet finished.',
        },
        {
          title: 'Two coats and a final look',
          desc: 'Check each wall from the doorway and from the far corner at an angle, while the room is still empty enough to touch up.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Holbrook Houses Built Before 1978',
      intro:
        'With so much of the town built in the 1950s and earlier, this is the rule that applies most often to interior work here.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Where Holbrook Interiors Show Wear First',
      intro: 'Four spots we would check on a walk-through of a typical mid-century house.',
      items: [
        {
          title: 'The hallway everything opens onto',
          text: 'A single hall that connects bedrooms, bath and kitchen takes every hand, bag and vacuum. Scuffs at shoulder height and around switches are the first thing to go, so a washable finish pays off here.',
        },
        {
          title: 'Kitchens with no real ventilation',
          text: 'Older kitchens often lack a vented hood. Years of cooking leave a film on the walls above the stove that paint will not stick to until it is washed off.',
        },
        {
          title: 'Bathrooms over a cold exterior wall',
          text: 'Steam and a chilly wall make mildew show up on the ceiling and at the outside corner. Fix the fan and the moisture, or the new paint fails the same way.',
        },
        {
          title: 'Finished basement rooms',
          text: 'A lower level used as a den or playroom needs a paint that tolerates dampness, and it needs the source of any stain tracked down before it is covered.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Compact Rooms',
      intro: 'In a small room the finish is as visible as the color.',
      columns: ['Surface', 'Sheen to consider', 'Why', 'Watch for'],
      rows: [
        ['Living room walls', 'Matte or eggshell', 'Hides small imperfections in older drywall and plaster.', 'Flat finishes mark easily near seating.'],
        ['Hallways and stairs', 'Satin', 'Wipes clean after the daily traffic.', 'Higher sheen shows every patch.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Stands up to steam and splatter.', 'Needs clean, dull-sanded walls to bond.'],
        ['Trim and doors', 'Semi-gloss', 'Crisp edge and easy to wipe.', 'Old oil-based gloss needs scuffing and a bonding primer.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Move the Furniture in Holbrook',
      intro: 'Settle these ahead of the first day and the work goes faster.',
      items: [
        'Do you know the year the house was built, and does it fall before 1978?',
        'Are there rooms you plan to use as a nursery or play space, which would make lead-safe containment especially important?',
        'Which walls have cracks, stains or nail pops you want fixed rather than covered?',
        'Do the doors and windows stick because of paint buildup?',
        'Have you tested your color samples on two walls at different times of day?',
        'Is there a ceiling stain, and has the leak behind it been fixed?',
        'Who is moving the furniture, and where will it sit while the room is painted?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing an Interior Job Around a Holbrook Year',
      items: [
        { title: 'Closed windows in January', text: 'Windows stay shut, so ventilation takes thought. Choose low-odor products and run a fan if the room allows it.' },
        { title: 'April windows open', text: 'Open the windows once the weather turns. A good time for bedrooms before the damp of summer.' },
        { title: 'Humid July drying', text: 'Humidity slows drying in houses without air conditioning. Plan extra time between coats.' },
        { title: 'Fresh walls by the first November dinner', text: 'Dry air and open windows suit trim and doors, and the house is ready before the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is my Holbrook house old enough that lead paint is a concern?',
      a: 'Holbrook’s population went from 4,004 in 1950 to 10,104 in 1960, so a large share of the housing predates 1978, the year EPA uses as its cut-off. That does not mean every wall has lead, but it does mean the question is worth asking before anyone sands or scrapes. Ask the painter how they handle dust and whether they follow lead-safe practice for pre-1978 work.',
    },
    {
      q: 'Why do my Holbrook ceiling cracks come back every winter?',
      a: 'A crack that returns on the same line is usually movement, not paint failure: seasonal shifts in framing, a loose seam or an old patch that was not taped. A proper repair opens the crack, fills it and reinforces it with tape before priming, which lasts much longer than a quick fill and a coat of paint.',
    },
    {
      q: 'Can small rooms handle dark paint?',
      a: 'They can, but light direction matters more than room size. A dark color works well in a room with a big window and a clear purpose, such as a den. In a narrow hall or a north-facing bedroom it can feel heavy. Test a large sample on the wall before you commit.',
    },
    {
      q: 'Do I need to leave the house while the painting happens?',
      a: 'Usually not, but you will want a room or two kept clear. For pre-1978 work with scraping or sanding, people with young children or pregnant household members should ask about staying elsewhere during the messiest steps. Low-odor products reduce the smell, though not entirely.',
    },
    {
      q: 'Should I repaint trim and doors at the same time as the walls?',
      a: 'In most cases yes. Fresh walls beside tired trim make the trim look worse, and doing it all at once means one set-up and one clean-up. If the budget is tight, painting the walls and cleaning and touching up the trim is a reasonable middle step.',
    },
  ],
  links: [
    { label: 'Exterior painting in Holbrook', href: '/holbrook/exterior-painting', note: 'The outside of a 1950s house has its own prep and its own season window.' },
    { label: 'Cabinet refinishing in Holbrook', href: '/holbrook/cabinet-refinishing', note: 'Kitchen walls and cabinets are often painted in the same project.' },
    { label: 'Painting in Holbrook, MA', href: '/holbrook', note: 'The overview of all four painting services in town.' },
    { label: 'Interior painting in Braintree', href: '/braintree/interior-painting', note: 'The neighboring town to the north, with a different mix of housing.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'The longer guide to products and prep.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'holbrook/exterior-painting',
  title: 'Exterior Painting in Holbrook, MA: Siding & Weather',
  description:
    'Exterior painting in Holbrook, MA: freeze-thaw on 1950s siding, shaded lots near the Cochato River, trim rot checks and the best season windows.',
  h1: 'Exterior Painting for Holbrook Houses',
  lede:
    'Siding, trim and doors painted for a South Shore inland town: freeze-thaw, shade, damp lots and houses that are now seventy years old.',
  intro: [
    'Holbrook is not a beach town. It covers about 7.4 square miles, sits roughly 213 feet above sea level and is only about 0.7% water, so the paint on a Holbrook house is not fighting salt spray the way it would in Hull or Scituate. What it does fight is the ordinary New England year: hard freezes, wet springs, humid summers and sun on the south side of every wall.',
    'Most houses here went up in the postwar boom, when the population went from 4,004 in 1950 to 10,104 in 1960. That means the first generation of paint is long gone and many houses are on their third or fourth coat system. This page covers what that means for the siding, trim and prep, and when the weather lets the work happen.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Ways Exterior Paint Fails on a Holbrook Street',
      intro: 'Most failures trace back to water getting behind the film.',
      items: [
        {
          title: 'Peeling at the bottom of the wall',
          text: 'Paint near the ground peels first where splash-back, shrubs and a damp lot keep the siding wet. The fix is clearance and ventilation as much as new paint.',
        },
        {
          title: 'Sills with flat tops',
          text: 'A sill with a flat top or a failed caulk line lets water into the joint. Soft wood under the paint is the sign to repair before coating.',
        },
        {
          title: 'North-wall mildew',
          text: 'Shaded walls stay damp and grow mildew that comes back through new paint unless it is washed and treated first.',
        },
        {
          title: 'Chalking on the south face',
          text: 'Sun breaks down old paint into a powder you can wipe off with a hand. A coat over chalk will not stick, so the wall needs washing and sometimes a bonding primer.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Postwar Holbrook Homes',
      intro: 'Each material wants a different kind of prep.',
      columns: ['Siding', 'What to expect', 'Prep that matters', 'Common problem'],
      rows: [
        ['Wood clapboard', 'Takes paint well and repairs easily.', 'Scrape loose paint, sand edges, replace soft boards.', 'Hidden rot at butt joints near the ground.'],
        ['Wood shingles', 'Textured and absorbent.', 'Wash thoroughly; spraying or back-brushing works the paint in.', 'Curled or split shingles hold water.'],
        ['Aluminum siding', 'Can be painted, but the old finish chalks.', 'Heavy wash, then a primer made for metal.', 'Oxidation that wipes off like chalk.'],
        ['Vinyl siding', 'Paintable only with care.', 'Clean well; use a color no darker than the original to avoid warping.', 'Dark colors absorb heat and can distort panels.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Holbrook Exterior',
      steps: [
        { title: 'Walk the house with a screwdriver', desc: 'Press it into sills, corner boards and the lower courses of siding. Wood that gives needs repair, not paint.' },
        { title: 'Wash the whole house', desc: 'Remove dirt, mildew and chalk so the new coat has something to hold. Let the walls dry fully before anything else.' },
        { title: 'Handle old paint safely', desc: 'On a house built before 1978, scraping and sanding follow lead-safe practice, with containment for chips and dust.' },
        { title: 'Repair and caulk', desc: 'Replace rotted pieces, fill nail holes and caulk joints that move, so water has fewer ways in.' },
        { title: 'Prime bare and patched areas', desc: 'Spot priming stops patches from flashing through the finish.' },
        { title: 'Two coats on a dry day', desc: 'Apply the finish in good weather, watching the overnight low and the dew.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Practice for Pre-1978 Siding and Trim',
      intro: 'Exterior scraping throws paint chips into the yard, which is why the federal rule matters outdoors too.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Holbrook’s Paint Calendar',
      intro: 'Exterior coatings need the right temperature and dry surfaces.',
      items: [
        { title: 'May after the thaw dries out', text: 'The first good window. Siding has dried from the thaw and the nights are mild enough for most finishes.' },
        { title: 'July sun on the south wall', text: 'Plan around the sun: work the shaded walls when the sun is on the other side, and avoid painting hot surfaces in direct sun.' },
        { title: 'September dew and dry days', text: 'Often the best conditions of the year: drier air, cooler days and dew that burns off by mid-morning.' },
        { title: 'Booking spring from the couch', text: 'Not a painting season outdoors. Use it to book spring work and to look for ice dams and moisture stains.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Houses Near Holbrook Square and the Cochato River',
      paragraphs: [
        'The center of town has a different kind of exterior. Holbrook Square holds the 1878–79 town hall, the 1878–80 Winthrop Congregational Church and the 1881 fire station, and the surrounding blocks carry some of the town’s oldest houses. Older wood with detailed trim holds more paint layers and more hidden rot, and it asks for slower prep.',
        'Houses on the lower ground near the Cochato River tend to stay damp longer after rain. The honest advice there is the same as anywhere: get gutters flowing, pull shrubs back from the walls, and let the siding dry between washing and priming. Paint over a wet wall is the most common reason for early peeling.',
        'We say nothing here about local historic district rules because we could not confirm any from the town; if your house is in or near the Square, ask the town whether exterior color or material changes need approval before you order paint.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Estimate in Holbrook',
      items: [
        'How will the estimate treat rotted wood: replaced, repaired or painted over?',
        'Is the house pre-1978, and what lead-safe steps will be used for scraping?',
        'How many coats are included, and is priming part of it?',
        'What happens to the shrubs and the ground around the house?',
        'What weather will the crew pause for?',
        'Are gutters and downspouts discharging away from the siding?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint a house exterior in Holbrook?',
      a: 'Late spring and early fall usually give the best mix of dry surfaces, moderate temperatures and low humidity. Summer works with planning around heat, and winter is generally too cold for most exterior coatings. Check the product’s label for its minimum application temperature.',
    },
    {
      q: 'How long should exterior paint last on a Holbrook house?',
      a: 'It depends on prep, exposure and the product, so no honest answer is a single number. South and west walls fade and chalk sooner than shaded ones, while shaded walls grow mildew. Good washing, repair and priming usually matter more than the paint itself.',
    },
    {
      q: 'Is it possible to repaint the old aluminum or vinyl siding on my Holbrook ranch?',
      a: 'Yes, with care. Aluminum needs a thorough wash to remove oxidation and a suitable primer. Vinyl should be cleaned and painted with a color close to or lighter than the original, since dark paint can make panels heat up and warp.',
    },
    {
      q: 'Do I need a permit to repaint the outside of my house?',
      a: 'Repainting alone does not normally need a building permit, but check with the town if you are in or near the Holbrook Square area or plan to replace siding or trim. If the house is a rental or was built before 1978, lead-safe rules for paid work apply.',
    },
    {
      q: 'Why is the paint peeling on only one side of my house?',
      a: 'One-sided peeling usually points to a moisture source on that side: a leaking gutter, a shaded damp wall, a sprinkler or a missing flashing. Repainting without finding the cause means the same peeling returns.',
    },
  ],
  links: [
    { label: 'Interior painting in Holbrook', href: '/holbrook/interior-painting', note: 'Inside work fits well in the months when outdoor painting is off the table.' },
    { label: 'Commercial painting in Holbrook', href: '/holbrook/commercial-painting', note: 'Storefronts along the main routes face the same weather as homes.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A longer look at products and weather limits.' },
    { label: 'Exterior painting in Weymouth', href: '/weymouth/exterior-painting', note: 'The town on Holbrook’s eastern border, closer to the coast.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'holbrook/cabinet-refinishing',
  title: 'Cabinet Refinishing in Holbrook, MA: 1950s Kitchens',
  description:
    'Cabinet refinishing for Holbrook, MA kitchens: small postwar layouts, wood and painted boxes, refinish vs replace and how doors and drawers are handled.',
  h1: 'Cabinet Refinishing for Holbrook Kitchens',
  lede:
    'Painted and stained cabinet finishes for compact mid-century kitchens, where the boxes are often sound and the finish is what has aged.',
  intro: [
    'A typical Holbrook kitchen comes from the postwar boom, when the town grew from 4,004 residents in 1950 to 10,104 in 1960. Those kitchens are usually modest in size: a galley or an L, a window over the sink, and a run of wall and base cabinets built for a smaller set of appliances than we use now. The layout is often fine. The finish is what looks tired.',
    'That makes refinishing a real option here, not just a cosmetic one. If the cabinet boxes are solid, a new finish can change how the room looks without moving a single wall or plumbing line. This page explains how the work goes, when replacement makes more sense, and what to ask before cabinets leave the house.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Holbrook Kitchen Decision Table',
      intro: 'The right answer depends on the boxes, the layout and the plan for the rest of the room.',
      columns: ['Situation', 'Refinishing fits when', 'Replacement fits when', 'Check first'],
      rows: [
        ['Boxes in good shape', 'Frames are square and doors close.', 'Boxes are swollen, sagging or water-damaged.', 'Look under the sink for soft spots.'],
        ['Layout works', 'You like where the sink and stove sit.', 'You want to move appliances or open a wall.', 'Measure for the appliance you want.'],
        ['Door style', 'You can live with the current door profile.', 'You want a different profile or inset style.', 'New doors can sometimes be added to old boxes.'],
        ['Budget and timeline', 'You want the kitchen usable again quickly.', 'You are already gutting the room.', 'Ask what is included in each approach.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Moves Through Your Kitchen',
      steps: [
        { title: 'Label and remove doors and drawers', desc: 'Every piece is numbered so it returns to its own opening. Hinges and pulls come off with them.' },
        { title: 'Deep clean and degrease', desc: 'Years of cooking film sit on cabinets near the stove. Finish will not hold on top of it.' },
        { title: 'Sand and repair', desc: 'Scuff the old finish, fill dents and old hardware holes, and smooth rough edges.' },
        { title: 'Prime with a bonding primer', desc: 'A primer made for slick or stained surfaces gives the topcoat something to grip.' },
        { title: 'Apply the finish in thin coats', desc: 'Thin, even coats with light sanding between them give a smoother result than one heavy coat.' },
        { title: 'Cure before reassembly', desc: 'Doors need time to harden before they are hung and handled, so the first week is gentle use.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'What We Look For in a Mid-Century Holbrook Kitchen',
      items: [
        { title: 'Sagging upper shelves', text: 'Long spans of thin shelving bow over time. Adding support is a quiet fix done before finishing.' },
        { title: 'Doors that rub the frame', text: 'Layers of old paint on edges and worn hinges make doors rub. Adjusting hinges usually helps.' },
        { title: 'Cooking film beside the stove', text: 'Cabinets above and beside the stove carry a layer that must be fully removed.' },
        { title: 'Water damage at the sink base', text: 'Swollen particleboard at the bottom of the sink cabinet cannot be refinished into health; it is a repair or replace item.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Wood, Painted and Laminate Boxes: Different Starting Points',
      paragraphs: [
        'Solid wood doors with a worn stain can be stripped, sanded and refinished either way: restained or painted. The grain of oak shows through paint unless it is filled, so a smooth painted look on oak means extra prep. If you like texture, leave it.',
        'Cabinets that were already painted are often the easiest to redo. The old coat is cleaned, scuffed and primed. If the old finish is thick and chipping, it may need more sanding to get back to a clean surface.',
        'Laminate and thermofoil doors are the hardest to refinish well, because paint does not bond easily to them. If your cabinets are that kind, ask directly whether the process can give a lasting finish or whether new doors are the better choice.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Your Cabinets Come Off the Wall in Holbrook',
      items: [
        'Take photos of the kitchen so you remember where each door goes.',
        'Decide whether to keep the old hardware or replace it; new pulls may need new holes.',
        'Choose a color on the cabinet itself, not a paper chip.',
        'Clear the counters and the contents of every cabinet.',
        'Plan where meals will happen for the days the doors are off.',
        'Ask whether the finish is brushed, rolled or sprayed, and where the spraying happens.',
        'Ask how soon the doors can take normal use.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Holbrook Weather',
      items: [
        { title: 'Cold-weather curing', text: 'Closed windows slow drying and trap fumes. Use low-odor products and keep the room warm enough for the finish to cure.' },
        { title: 'Open-window refinishing', text: 'Moderate temperatures and the ability to open windows make it an easy time to refinish.' },
        { title: 'Dehumidifier season', text: 'High humidity can slow curing. Run a dehumidifier or fan if the kitchen allows it.' },
        { title: 'Doors back on before the first cold snap', text: 'Dry air and open windows, and the kitchen is ready before holiday cooking.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing the original cabinets in a 1950s Holbrook house?',
      a: 'Often yes, if the boxes are solid and the layout works for you. The finish is the cheapest part to replace, and a new coat can change the look completely. If the boxes are water-damaged or sagging, or you want a different layout, replacement may make more sense.',
    },
    {
      q: 'Can you paint over oak cabinets and hide the grain?',
      a: 'The grain shows through paint unless it is filled first, which takes extra prep. Many people like the subtle texture that remains. If you want a completely smooth finish, ask whether grain filling is included.',
    },
    {
      q: 'How long are the cabinet doors off during a refinish?',
      a: 'It varies with the number of doors and the finish system. Doors typically leave the house for several days, and the finish needs more time to harden after they return. Ask for the schedule in writing so you can plan meals.',
    },
    {
      q: 'Will my cabinets chip or peel after refinishing?',
      a: 'A well-prepared finish resists chipping, but the corners and edges around the sink and stove take the most wear. Preparation, primer and cure time matter more than the topcoat. Use gentle cleaners for the first few weeks.',
    },
    {
      q: 'Can I change the hardware at the same time?',
      a: 'Yes, and it is a good moment. New pulls in a different size need new holes, and old holes must be filled. Decide before painting so everything is matched.',
    },
  ],
  links: [
    { label: 'Interior painting in Holbrook', href: '/holbrook/interior-painting', note: 'Walls and trim around the cabinets usually get repainted together.' },
    { label: 'Painting in Holbrook, MA', href: '/holbrook', note: 'The overview of all four painting services in town.' },
    { label: 'Cabinet painting vs. replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'The longer comparison for deciding which way to go.' },
    { label: 'Cabinet refinishing in Braintree', href: '/braintree/cabinet-refinishing', note: 'The next town north, with a different mix of kitchens.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'holbrook/commercial-painting',
  title: 'Commercial Painting in Holbrook, MA: Routes 37 & 139',
  description:
    'Commercial painting in Holbrook, MA: storefronts on Routes 37 and 139, offices, occupied-space scheduling, surface prep and what to ask a contractor.',
  h1: 'Commercial Painting for Holbrook Businesses',
  lede:
    'Storefronts, offices and shared buildings painted around business hours, along the two routes that meet at the center of town.',
  intro: [
    'Holbrook’s two principal highways, Route 37 and Route 139, cross at the center of town, and that crossing is where most of its everyday business happens. Route 37 runs as North Franklin Street and Route 139 as Union Street. A shop, office or service business on either one is seen from the road all day, so its paint is part of how customers read it before they walk in.',
    'Most of the town is residential, a result of the post-1945 housing boom, so many commercial properties are small: a storefront, a ground-floor office, a service garage or a building with a shop below and an apartment above. This page covers how painting works in space that stays open, what the surfaces demand and what to settle before the first day.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Small Commercial Buildings on a Residential Town’s Main Roads',
      paragraphs: [
        'A town that grew mostly as housing tends to have commercial buildings that are small and mixed in use. A storefront may share a wall with an apartment, an office may sit above a shop, and a single owner may manage several units with different tenants. That mix shapes the painting plan, because the exterior, the shared hallway and each unit may belong to different people.',
        'The first question on any job is therefore who decides: owner, tenant or both. Interior color in a leased space often needs the landlord’s sign-off, and an exterior repaint of a shared building needs the owner. Getting that settled before the estimate saves a restart.',
        'The second question is use. A building that has been, or will be, a daycare or preschool, or that has apartments, falls under different lead-safe rules than a plain retail unit if it was built before 1978. Say so up front.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Business That Keeps Serving Customers',
      intro: 'A walk-through of a typical occupied-space job.',
      steps: [
        { title: 'Agree on the zones', desc: 'Divide the space into areas that can be closed off one at a time, such as the front, the back office and the storage room.' },
        { title: 'Set the working hours', desc: 'Early mornings, evenings or closed days keep customers out of the work area. Say which fit your trade.' },
        { title: 'Protect what stays', desc: 'Cover counters, stock, equipment and floors, and keep dust away from anything that should not see it.' },
        { title: 'Prep to the surface', desc: 'Wash greasy walls, patch dents from carts and shelving, and prime bare drywall or metal.' },
        { title: 'Paint zone by zone', desc: 'Finish one area and let it dry before moving fixtures back and starting the next.' },
        { title: 'Walk it with the owner', desc: 'Check each zone in normal business lighting and fix touch-ups before the crew leaves.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Where Commercial Surfaces Differ From Home Walls',
      columns: ['Surface', 'Wear it takes', 'What to specify', 'Common mistake'],
      rows: [
        ['Customer-facing walls', 'Scuffs from carts, bags and shoulders.', 'Scrubbable finish, a touch-up can kept on site.', 'Flat paint in a high-traffic aisle.'],
        ['Back-of-house and storage', 'Impact and moisture.', 'Durable semi-gloss, painted to a height that survives stacking.', 'Skipping primer on bare block.'],
        ['Restrooms and break rooms', 'Steam, cleaning chemicals.', 'Moisture-resistant finish, working fan.', 'Painting over mildew.'],
        ['Metal doors and rails', 'Hands, weather, salt.', 'Rust treated, primed with a metal primer.', 'Painting over flaking rust.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Rental and Child-Occupied Space: When the Lead Rule Reaches a Commercial Building',
      intro: 'Most retail paint jobs are unaffected, but mixed-use buildings in an older town can be.',
      permit: EPA_COMM,
    },
    {
      kind: 'cards',
      heading: 'Business Types Along Holbrook’s Routes and What They Ask For',
      items: [
        { title: 'Storefronts facing the road', text: 'The front elevation matters most. Door, trim, sign band and window frames carry the look; the interior needs a finish that survives daily traffic.' },
        { title: 'Ground-floor office suites', text: 'Quiet work: reception, hallway and conference room first, done outside appointment hours.' },
        { title: 'Dining areas and prep lines', text: 'Kitchen and dining areas have different needs, and grease on walls must be removed before painting.' },
        { title: 'Service garages and light industrial', text: 'Floors, block walls and metal doors take the abuse; durable coatings and good prep come first.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Holbrook Commercial Estimate',
      items: [
        'Who owns the building, and who approves color and schedule?',
        'Is the building older than 1978, and does any part serve as housing or childcare?',
        'What hours can the crew work without interrupting customers?',
        'Which fixtures, stock or equipment must be moved or covered?',
        'Do you need a finish that meets a franchise or landlord standard?',
        'How will the space be ventilated while it dries?',
        'Who signs off on completion?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Business Painting Around the Holbrook Year',
      items: [
        { title: 'Off-peak interiors in January', text: 'Interior work suits the slow season for many shops, and heated space cures finishes reliably.' },
        { title: 'Storefront fronts after the thaw', text: 'The first window for storefront exteriors once surfaces dry out.' },
        { title: 'Shade-side exterior work', text: 'Good for exteriors, but work the shaded sides when the sun is elsewhere.' },
        { title: 'Refresh before holiday trade', text: 'Another good exterior window, and a good moment to refresh interiors before the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Holbrook shop stay open while it is being painted?',
      a: 'Often yes, if the work is divided into zones and scheduled around business hours. The trade-offs are time and smell: night or early-morning work lowers disruption, and low-odor products reduce the smell. Settle the zones and hours before work starts.',
    },
    {
      q: 'Does my landlord need to approve a paint color?',
      a: 'In most leases, yes, at least for exterior or shared areas, and often for interior color too. Check the lease before choosing, and get approval in writing.',
    },
    {
      q: 'Is a commercial building subject to the lead-safe rule?',
      a: 'EPA’s program covers housing and child-occupied facilities built before 1978, including rentals and preschools. A plain retail unit is not the focus, but a building with apartments or a daycare is. Ask what the building has been used for and say so when you request an estimate.',
    },
    {
      q: 'How do I keep a storefront looking good beside a busy road?',
      a: 'Wash the front regularly, repair peeling spots early and repaint the door and trim on a regular cycle. Road grime and salt are hard on exterior paint, so fixes made early are cheaper than waiting for a full repaint.',
    },
    {
      q: 'Which sheen holds up in a busy Holbrook restaurant or shop?',
      a: 'Choose a scrubbable finish such as satin or semi-gloss for walls and trim, with moisture-resistant products in kitchens and restrooms. Avoid flat paint in places where carts, chairs or food touch the wall.',
    },
  ],
  links: [
    { label: 'Exterior painting in Holbrook', href: '/holbrook/exterior-painting', note: 'Storefront fronts and side walls fall under exterior work.' },
    { label: 'Interior painting in Holbrook', href: '/holbrook/interior-painting', note: 'Offices and shops use the same prep, with different finishes.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'A planning guide for business owners.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the form to describe your space and hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const holbrookHub: LocalPage = {
  key: 'holbrook',
  title: 'Painters in Holbrook, MA: Interior, Exterior & More',
  description:
    'Painting in Holbrook, MA: interior, exterior, cabinet refinishing and commercial work, with notes on postwar housing, Holbrook Square and lead-safe rules.',
  h1: 'Painting Services in Holbrook, Massachusetts',
  lede:
    'A town guide to painting in Holbrook: what its houses and buildings are like, and which of our four services fits which job.',
  intro: [
    'Holbrook was settled in 1710 as part of Old Braintree, spent time as East Randolph and became its own town on February 29, 1872. Shoe-making was its main trade until the postwar boom turned farmland into streets of single-family houses. The population went from 4,004 in 1950 to 10,104 in 1960, and the 2020 census counted 4,879 housing units. That history decides what painting in Holbrook looks like.',
    'The town has two kinds of buildings: a small historic core around Holbrook Square, and a much larger block of mid-century houses. Both need paint, and neither is the same job. Below is an overview of the four services we offer here, with links to each. To get a price, request a free estimate with the form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Holbrooks: The Square and the Boom-Era Streets',
      paragraphs: [
        'Holbrook Square Historic District, listed on the National Register in 2006, holds the town hall built in 1878–79, the Winthrop Congregational Church from 1878–80 and the Central Fire Station of 1881, around Mary Wales Holbrook Park. They give the center its Victorian character, and the houses nearby carry older wood and more detailed trim.',
        'Beyond the Square, most of town was built in the decade after 1950. Those houses are modest and similar, which is useful: a painter who knows one tends to understand many. It also means many of them now need their second or third round of serious prep.',
        'Routes 37 and 139 meet at the center of town, and between them they carry most of Holbrook’s commercial life. Shops and offices there are small and often mixed with apartments, so a commercial paint job usually means coordinating an owner, a tenant and sometimes a neighbor sharing a wall.',
        'The town also sits on the Cochato River, and the lower ground near it stays damp longer after rain. That affects exterior paint more than interior, but it is worth knowing if your lot is low or heavily shaded: mildew and early peeling show up there first.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Painting Service Fits Which Holbrook Job',
      items: [
        { title: 'Hall, bedroom and casing repaints', text: 'Compact rooms, old trim and cracked ceilings. See interior painting in Holbrook for prep, sheen and lead-safe questions.' },
        { title: 'Siding and sills', text: 'Freeze-thaw, shaded walls and aging siding. See exterior painting in Holbrook for materials and season windows.' },
        { title: 'Worn cabinet finishes', text: 'Sound boxes with a worn finish. See cabinet refinishing in Holbrook for refinish-or-replace guidance.' },
        { title: 'Shops on the routes', text: 'Storefronts and offices on the main routes. See commercial painting in Holbrook for occupied-space scheduling.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Rule Most Holbrook Painting Jobs Touch: Lead-Safe Work',
      intro: 'With so much housing from before 1978, this federal rule is the one most likely to matter.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Painting Through a Holbrook Year',
      items: [
        { title: 'January for rooms and cabinets', text: 'Interior projects and cabinet refinishing fit best, and it is the time to book spring exteriors.' },
        { title: 'Exteriors from late April', text: 'Exteriors begin once siding has dried, and interior windows can open again.' },
        { title: 'Long days, damp air indoors', text: 'Long days for exteriors, with humidity to watch indoors.' },
        { title: 'Autumn exterior window in Holbrook', text: 'A second good exterior window, and a good moment for interiors before the holidays.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Getting Ready for Any Painting Project in Holbrook',
      items: [
        'Find out the year your building was built.',
        'Note any peeling, stains or soft wood you already know about.',
        'Decide which rooms or surfaces are in scope.',
        'Gather a few color ideas and test them where they will go.',
        'Decide your timeline and any dates that matter.',
        'Ask about lead-safe practice if the building predates 1978.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Next Door: Braintree, Weymouth and Quincy',
      paragraphs: [
        'Holbrook borders Braintree to the north and Weymouth to the east. If you own property in more than one town, the services are the same, but the housing and the weather exposure differ. Weymouth is closer to the water, for example, so exterior paint faces more wind and salt there.',
        'We have guides for Braintree and Weymouth as well as Holbrook, in case you are comparing options or own a second property.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Where in Holbrook do you paint?',
      a: 'Anywhere in town, from the blocks around Holbrook Square to the streets along Routes 37 and 139 and the surrounding residential neighborhoods. The form on the site is the way to describe your address and project.',
    },
    {
      q: 'What kinds of homes are common in Holbrook?',
      a: 'Mostly single-family houses from the postwar boom years, with a smaller group of older houses near the center. Because of that, many jobs involve decades of paint buildup and pre-1978 questions.',
    },
    {
      q: 'Do you offer free estimates in Holbrook?',
      a: 'People request a free estimate through the online form on the site. Describe the rooms or exterior areas and any problems you have noticed, and include photos if you can.',
    },
    {
      q: 'Which job should I do first, inside or outside?',
      a: 'If the exterior shows peeling or soft wood, deal with it first, since water damage gets worse. Otherwise, season decides: exteriors in late spring or early fall, interiors and cabinets in winter.',
    },
    {
      q: 'Does Holbrook have special rules for painting a historic building?',
      a: 'We could not confirm local rules from the town’s own site. The Holbrook Square Historic District is on the National Register, but a National Register listing alone does not restrict private owners. If your building is near the Square, ask the town before changing exterior colors or materials.',
    },
  ],
  links: [
    { label: 'Interior painting in Holbrook', href: '/holbrook/interior-painting', note: 'Rooms, trim and lead-safe prep in boom-era houses.' },
    { label: 'Exterior painting in Holbrook', href: '/holbrook/exterior-painting', note: 'Siding, trim and season windows.' },
    { label: 'Cabinet refinishing in Holbrook', href: '/holbrook/cabinet-refinishing', note: 'Refinish or replace for compact kitchens.' },
    { label: 'Commercial painting in Holbrook', href: '/holbrook/commercial-painting', note: 'Storefronts and offices on Routes 37 and 139.' },
    { label: 'Painting in Braintree', href: '/braintree', note: 'The neighboring town to the north.' },
  ],
};

export const holbrookPages: LocalPage[] = [interior, exterior, cabinets, commercial];
