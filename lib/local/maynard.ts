import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * MAYNARD, MA — research notes.
 *
 * Sources actually opened for this file:
 *  - Wikipedia: Maynard, Massachusetts (ZIP 01754, 5.4 sq mi, Middlesex County,
 *    incorporated 1871, population 10,746 in 2020, Assabet River flowing through
 *    town with a 30 ft drop from the Stow border to the Acton border, Summer Hill
 *    358 ft, mill built 1846-47 by Amory Maynard and William Knight, American
 *    Woolen Company from 1899, Digital Equipment Corporation 1957-1998, Clock Tower
 *    Place renamed Mill & Main Place in 2016, clock tower of 1892, Silas P. Brooks
 *    House c. 1764 on Summer Street, Glenwood Cemetery on the National Register
 *    in 2004, Assabet River Rail Trail, Assabet River National Wildlife Refuge,
 *    Route 27 and Route 117)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead)
 * The town website and mass.gov were not opened, so no local board rule and no
 * state lead-law statement is quoted.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, Renovation, Repair and Painting Program',
  rules: [
    'EPA’s RRP Rule requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified.',
    'The page says this covers all firms, even sole proprietorships.',
    'In general the rule does not apply to homeowners working on their own pre-1978 homes, but it does apply if you rent out all or part of the home, run a childcare business in it, or flip houses for profit.',
    'A landlord or property management company renting a pre-1978 home must comply when work disturbs paint.',
    'EPA lists Massachusetts among the states authorized to operate their own programs, so ask any painter how the current state rules apply to your job.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'U.S. EPA RRP Program: exterior scraping on older houses',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP rule for paid exterior work',
  rules: [
    'Paid work that disturbs painted surfaces in a house built before 1978 needs a certified firm under the federal rule, and that includes sanding and scraping siding, sills and trim.',
    'EPA notes that a one-person company is covered the same as a large one.',
    'An owner working on their own pre-1978 house is generally outside the rule; a landlord, a home childcare operator or a flipper is not.',
    'Because Massachusetts runs its own authorized program, confirm the current state requirements with whoever you hire.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA lead-safe renovation rule (Massachusetts operates its own program)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP overview',
  rules: [
    'The cutoff is 1978, the year the federal government banned lead-based paint sales for homes, childcare facilities and preschools.',
    'Contractors, property managers and landlords renting older housing are the groups the page names.',
    'Homeowners doing their own work in their own pre-1978 home are generally not covered.',
    'Massachusetts appears on EPA’s list of states with authorized programs of their own.',
  ],
};

const EPA_RENTAL: PermitFact = {
  authority: 'U.S. EPA RRP Program: landlords and rental housing',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, who the RRP rule covers',
  rules: [
    'EPA says a landlord or property management company renting a pre-1978 home must comply with the RRP Rule when performing work that disturbs paint.',
    'The rule also reaches childcare facilities and preschools built before 1978.',
    'The homeowner exemption is lost if you rent all or part of your home.',
    'EPA lists Massachusetts among states with their own authorized programs.',
  ],
};

export const maynardProfile: CityProfile = {
  slug: 'maynard',
  county: 'Middlesex County',
  zips: ['01754'],
  areas: [
    'Downtown Maynard (Main Street and Nason Street)',
    'The Mill & Main Place complex along the Assabet River',
    'Summer Hill',
    'Summer Street',
    'The White Pond Road side near the Stow border',
  ],
  housing:
    'Maynard began as Assabet Village, part of Stow and Sudbury, and was incorporated as its own town in 1871. Amory Maynard and William Knight built a mill on the Assabet River in 1846–1847, and the Assabet Woolen Mill ran from 1846 to 1950, with the American Woolen Company buying and expanding it from 1899. A mill town built its housing close to the mill, so older houses and downtown commercial blocks sit near the river, with a few earlier houses such as the Silas P. Brooks House (about 1764) on Summer Street. Digital Equipment Corporation used the mill complex as its headquarters from 1957 to 1998, which fed a later wave of residential growth. The 2020 census counted 10,746 people on 5.4 square miles.',
  ground:
    'The Assabet River runs west to east through town and drops about 30 feet between the Stow border and the Acton border. Elevation runs from about 145 feet beside the river at the Acton line up to 358 feet on Summer Hill. Water covers roughly 2.4% of the area. The river has flooded in the past, with a March 2010 flow of 2,500 cubic feet per second against an average near 200. Maynard is inland, so exterior paint here fights river-valley dampness, shade, freeze-thaw and sun rather than salt spray.',
  landmarks: [
    'Mill & Main Place (formerly Clock Tower Place), the former Assabet Mill complex',
    'The clock tower, built in 1892',
    'Assabet River',
    'Assabet River Rail Trail',
    'Assabet River National Wildlife Refuge',
    'Glenwood Cemetery (National Register, 2004)',
    'Silas P. Brooks House, Summer Street (about 1764)',
    'Summer Hill',
  ],
  roads: ['Route 27', 'Route 117 (Main Street)', 'Summer Street', 'Waltham Street', 'Great Road area routes toward Acton and Stow'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'maynard/interior-painting',
  title: 'Interior Painting in Maynard, MA: Mill-Town Homes',
  description:
    'Interior painting in Maynard, MA: worker-era plaster, tight trim, lead-safe prep for pre-1978 houses, and what to settle before the first room starts.',
  h1: 'Interior Painting for Maynard’s Mill-Town Houses',
  lede:
    'Walls, ceilings and trim painted around what Maynard interiors are made of: old plaster near the river, layered trim and rooms that have been repainted many times.',
  intro: [
    'Maynard grew up around one building. Amory Maynard and William Knight started the mill on the Assabet River in 1846–1847, and the town was incorporated in 1871. When a village forms around a mill, the houses go up near it and go up for people who needed them, so a large share of Maynard’s older interiors have the same bones: compact rooms, narrow halls and woodwork that has been painted over for generations.',
    'This page covers the inside of the house only. It looks at how age changes the surface work, which rooms usually give trouble first, how lead-safe practice fits a pre-1978 house, and what to settle before furniture moves. When you want a number, request a free estimate through the form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Rooms That Went Up Close to the Mill',
      paragraphs: [
        'The Assabet Woolen Mill ran from 1846 to 1950, and the American Woolen Company expanded it after 1899. Housing for the people who worked there was built within walking distance, and many of those houses are still standing around downtown and the streets that lead to it. Their interiors are not generous: modest rooms, steep stairs, and window and door casings that have collected a century of paint.',
        'Thick paint buildup is the first thing to understand. Doors that rub, sashes that no longer move and trim whose crisp profile has softened are all signs that new coats will not fix a problem that is really about old coats. Good prep removes loose layers and feathers the edges so the next finish lies flat instead of telling the whole history of the room.',
        'Further out, along roads toward Acton, Stow and Sudbury, later houses use drywall instead of plaster. The approach changes: fewer cracks to chase, more seams and fastener pops, and a very different sanding routine. Know which one you have before you plan the work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'A Sensible Order for Painting an Old Maynard Room',
      intro: 'The sequence matters more than the label on the can.',
      steps: [
        {
          title: 'Pin down the construction year',
          desc: 'A house older than 1978 changes how scraping and sanding are done, so agree on containment and clean-up before the first pass. Casings, sashes and baseboards collect the most paint.',
        },
        {
          title: 'Rake a lamp across each wall',
          desc: 'Light held almost flat to the surface throws shadows from ridges, old patches and popped fasteners that ceiling fixtures wash out.',
        },
        {
          title: 'Stabilize plaster before color',
          desc: 'Hairline plaster cracks are opened slightly, filled and taped where they have history. Loose areas get secured or patched, because paint will not hold a surface that is letting go.',
        },
        {
          title: 'Dull the gloss and prime patches',
          desc: 'Slick woodwork and fresh patches need a bonding primer, or the new finish lifts at the first bump.',
        },
        {
          title: 'Work from the ceiling down',
          desc: 'Starting high and finishing low lets drips fall on surfaces still waiting for their coats.',
        },
        {
          title: 'Check at an angle in daylight',
          desc: 'Look along each wall from the doorway and the far corner while touch-ups are still easy.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'What the Pre-1978 Rule Means for a Maynard House',
      intro:
        'A town incorporated in 1871 has a lot of houses older than the federal cutoff, so this rule comes up often on interior work here.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Where an Older Maynard Interior Gives Out First',
      intro: 'Worth inspecting before any estimate can be taken seriously.',
      items: [
        {
          title: 'Sashes stuck under layers',
          text: 'Decades of repainting glue sashes shut and leave rough edges. Prep here takes more time than the painting.',
        },
        {
          title: 'Stairwells that take every shoulder',
          text: 'A tight stairway takes every hand and shoulder. Scuffed walls and worn handrail paint come back quickly unless the finish is a durable one.',
        },
        {
          title: 'Cooking film behind the range',
          text: 'Cooking film sits on older kitchen walls and prevents adhesion until it is washed off.',
        },
        {
          title: 'Damp corners at floor level',
          text: 'Houses near the river valley can carry damp at floor level. Find the moisture source before covering a stain, or the stain returns through the new coat.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen by Surface in Tight Rooms',
      intro: 'In compact rooms the sheen is as visible as the color.',
      columns: ['Room or surface', 'Finish to consider', 'Reason', 'Watch for'],
      rows: [
        ['Plaster living rooms', 'Eggshell', 'Softens the waves that hand-troweled plaster always has.', 'Flat coats pick up fingerprints near chairs.'],
        ['Narrow stairwells', 'Satin', 'Survives shoulders, bags and the vacuum cleaner.', 'Shinier coats make every patch obvious.'],
        ['Steamy baths and cooking areas', 'Semi-gloss or satin', 'Sheds moisture and wipes clean.', 'Peels if applied over a film of grease or soap.'],
        ['Casings, sills and doors', 'Semi-gloss', 'Holds a sharp line against the wall color.', 'Old oil gloss needs a bonding primer first.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Answer Before the First Drop Cloth',
      intro: 'Decide these ahead of time and the work moves faster.',
      items: [
        'Can you find the construction year, and does it come before 1978?',
        'Does a child sleep or play in a room that will be sanded?',
        'Which hairline cracks do you want filled rather than hidden?',
        'Do any sashes or doors rub because of old paint on the edges?',
        'Have you brushed samples on two walls and watched them from morning to evening?',
        'Did a ceiling stain come from a leak that has since been fixed?',
        'Where will the furniture and rugs wait while the room is painted?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Through a Maynard Year',
      items: [
        { title: 'Maynard’s closed-window months', text: 'Windows stay shut, so choose low-odor products and plan fans if the room allows.' },
        { title: 'First open-window weeks', text: 'Fresh air returns, which suits bedrooms and hallways before summer humidity.' },
        { title: 'Sticky July afternoons', text: 'Damp river-valley air can slow drying in rooms without air conditioning. Leave time between coats.' },
        { title: 'Crisp October days', text: 'Dry air suits trim and doors, and rooms are ready before the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is the plaster in an older Maynard house a problem for paint?',
      a: 'Not by itself. Sound plaster takes paint well. The issue is loose or cracked areas, which should be secured or patched first. A reputable painter will tell you what needs repair before color goes on.',
    },
    {
      q: 'My house is near the old mill. Does it likely fall under the lead rule?',
      a: 'If it was built before 1978, the federal rule applies to paid work that disturbs paint. Houses close to the mill district are often well before that date, but the build year is what counts, so check records or ask.',
    },
    {
      q: 'Can I paint over wallpaper in a mill-era house?',
      a: 'Sometimes, but seams show and the paste can fail. Removal is usually the safer path, and it may expose plaster that needs repair, so decide with that in mind.',
    },
    {
      q: 'How do I keep dust out of the rest of my house during prep?',
      a: 'Plastic sheeting over doorways, floor protection and a clean-up routine at the end of each day. In pre-1978 homes, ask specifically about lead-safe containment and HEPA vacuuming.',
    },
    {
      q: 'Why do my freshly painted bathroom ceilings get spots again?',
      a: 'Usually moisture. If the fan is weak or vents into the attic, mildew returns whatever paint is used. Fix ventilation first, then use a bathroom-rated finish.',
    },
    {
      q: 'Does trim get painted ahead of the walls or behind them?',
      a: 'Most painters finish ceilings and walls first, then trim, but a freshly sanded or primed trim can also be done first and the walls cut in after. Either order works if the sequence is planned.',
    },
  ],
  links: [
    { label: 'Maynard exterior painting', href: '/maynard/exterior-painting', note: 'Siding, trim and river-valley moisture outside the house.' },
    { label: 'Maynard cabinet refinishing', href: '/maynard/cabinet-refinishing', note: 'When the kitchen is part of the repaint.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More background on pre-1978 houses.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send room details through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'maynard/exterior-painting',
  title: 'Exterior Painting in Maynard, MA: River-Valley Siding',
  description:
    'Exterior painting in Maynard, MA: river-valley damp, freeze-thaw, older siding and trim, season windows and the prep that keeps paint on the wall.',
  h1: 'Exterior House Painting in Maynard, Massachusetts',
  lede:
    'Siding, trim and doors painted for a town cut by the Assabet River: shaded lots, damp air and a steep swing between summer sun and winter freeze.',
  intro: [
    'The Assabet River crosses Maynard from west to east and drops about 30 feet between the Stow and Acton borders. The town ranges from roughly 145 feet beside the river up to 358 feet on Summer Hill, and houses at the low end live in a different microclimate than those on the hill. Cooler, damper air along the river keeps wood wet longer, and that is the single biggest factor in how long an exterior paint job lasts here.',
    'Maynard is inland, so this is not about salt spray. It is about moisture, shade and freeze-thaw. This page covers the outside of the house only: how surfaces fail, what proper prep includes, when the weather cooperates, and what to ask before a crew starts scraping. To get a price, use the free estimate form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why Houses Near the Assabet Hold Moisture',
      paragraphs: [
        'River valleys collect cold air and humidity. On a still morning, the lowest parts of town can sit in fog while Summer Hill is clear. Siding on shaded north walls and on lots near the water takes longer to dry after rain, and paint applied over damp wood blisters or peels within a season or two.',
        'The river has also shown what it can do. A March 2010 flood put roughly 2,500 cubic feet per second through Maynard, against an average near 200. Few houses take water on the siding itself, but yards, basements and foundations in low spots deal with long wet spells, and trim near grade deserves extra attention.',
        'None of this changes the basic rule: dry wood, clean surface, good primer. It does change how closely you should look at bottoms of siding, window sills, door thresholds and the first few feet above the ground, which are the places moisture shows up first.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When the Weather Lets Exterior Paint Cure',
      intro: 'Paint has temperature and dew-point limits, and Massachusetts spends much of the year outside them.',
      items: [
        { title: 'Maynard in May and early June', text: 'Once nights stay above the minimum on the can, a good run begins. Wood has dried from winter, and there is time before summer humidity.' },
        { title: 'Maynard in high summer', text: 'Plenty of workable days, but shaded river lots may need an extra drying day after rain, and direct afternoon sun on dark siding can flash-dry paint.' },
        { title: 'Maynard in September and October', text: 'Often the best window: lower humidity, cooler nights and stable days. Book early because this slot fills first.' },
        { title: 'Maynard in deep winter', text: 'Exterior paint is generally off the table. Use the season to plan colors, repair rot in the shop and schedule the spring slot.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Maynard Exterior',
      intro: 'Look at these places when you walk the outside of your house.',
      items: [
        {
          title: 'Lowest boards on the wall',
          text: 'Splash-back from the ground and slow drying turn the lowest boards into the first failure. Look for lifting paint and soft wood.',
        },
        {
          title: 'Window sills and drip edges',
          text: 'Water sits on horizontal surfaces. Check for hairline cracks where the sill meets the casing.',
        },
        {
          title: 'Shaded walls on the north side',
          text: 'Algae and mildew grow here. They need to be washed off, not painted over.',
        },
        {
          title: 'Fascia and soffit under gutters',
          text: 'A leaking or clogged gutter soaks the board behind it. Repair the gutter or the paint will not last.',
        },
        {
          title: 'Door thresholds and steps',
          text: 'Foot traffic and standing water wear the finish quickly. These are worth sealing at the end grain.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Maynard and What Each Needs',
      intro: 'Older mill-era houses and later builds do not take paint the same way.',
      columns: ['Siding', 'Typical prep', 'Main risk', 'Notes'],
      rows: [
        ['Wood clapboard', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints.', 'Moisture and peeling at lower courses.', 'Common on older houses near downtown.'],
        ['Wood shingle', 'Wash, repair split shingles, prime bare areas.', 'Absorbs paint unevenly.', 'Often stained or painted on older capes.'],
        ['Aluminum or vinyl', 'Wash and check for chalk before choosing a coating.', 'Fading and heat distortion.', 'Needs a product made for the substrate.'],
        ['Fiber cement or composite', 'Clean and prime cut edges.', 'Edge swelling if unsealed.', 'Holds paint well when installed correctly.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Siding and Trim: The Lead Rule',
      intro: 'Scraping old exterior paint is the work most likely to release lead dust, so this rule applies to many Maynard houses.',
      permit: EPA_EXT,
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on an Older Maynard House',
      intro: 'Each step protects the one after it.',
      steps: [
        { title: 'Wash and let dry', desc: 'Remove mildew, chalk and dirt. Then wait: damp wood under paint is the cause of most early failures.' },
        { title: 'Scrape to sound paint', desc: 'Loose layers come off, and edges are feathered so the repair does not show through the new coat.' },
        { title: 'Repair wood, then prime', desc: 'Rot is cut out and replaced or filled, and bare wood gets a primer made for exterior use.' },
        { title: 'Caulk the right joints', desc: 'Seal trim-to-siding gaps and butt joints, but leave the bottom edge of clapboards open so the wall can breathe.' },
        { title: 'Two finish coats', desc: 'Two coats, applied within the weather limits, give the film thickness the exposure demands.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does the Assabet River really affect how long my paint lasts?',
      a: 'It affects the conditions around the house. Lots near the water or in shade stay damp longer, and wet wood holds paint badly. The prep and drying time matter more there than elsewhere in town.',
    },
    {
      q: 'What is the right time of year to paint a house in Maynard?',
      a: 'Late spring through early fall, within the temperature and dew-point limits on the product label. Many homeowners aim for early fall when humidity drops.',
    },
    {
      q: 'Can paint go over mildew on my north wall?',
      a: 'No. Mildew should be washed off with a suitable cleaner and the wall allowed to dry. Painting over it traps the growth and it reappears.',
    },
    {
      q: 'How do I know if wood is too wet to paint?',
      a: 'A moisture meter gives a reading, and a rule of thumb is to wait a couple of dry days after rain. Wood that is soft or dark in spots may need repair, not paint.',
    },
    {
      q: 'Should I repaint everything or just the worn sides?',
      a: 'Sun-baked south and west walls usually fail first. Painting only those can leave a visible color mismatch, so many owners do the whole house, but a partial job is a legitimate choice if the color still matches.',
    },
  ],
  links: [
    { label: 'Maynard interior painting', href: '/maynard/interior-painting', note: 'Plaster, trim and lead-safe prep inside the same house.' },
    { label: 'Choosing exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product types and how they handle freeze-thaw.' },
    { label: 'Exterior painting in nearby Sudbury', href: '/sudbury/exterior-painting', note: 'A neighboring town with similar housing.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share photos and the siding type through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'maynard/cabinet-refinishing',
  title: 'Cabinet Refinishing in Maynard, MA: Kitchen Updates',
  description:
    'Cabinet refinishing in Maynard, MA: small mill-era kitchens, 1970s-90s oak, refinish vs replace, prep, finish options and what to ask first.',
  h1: 'Kitchen Cabinet Refinishing in Maynard, MA',
  lede:
    'Cabinet doors, frames and drawer fronts refinished for Maynard kitchens, from compact older layouts to oak boxes from later decades.',
  intro: [
    'A kitchen in an older Maynard house was often an afterthought. The town grew around a woolen mill after 1846, and many houses built for workers have small, closed kitchens that were later modernized one piece at a time. The result is a mix: original frames with newer doors, added cabinets that do not match, and boxes that have been painted more than once.',
    'Refinishing is often the practical answer, because it keeps the boxes you already have and changes how they look. This page covers cabinets only: how to judge whether yours are worth refinishing, what the process includes, and what finish choices actually mean. For pricing, use the free estimate form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Small Kitchens Change the Math on Cabinets',
      paragraphs: [
        'In a compact kitchen, the cabinets are most of what you see. A tired finish makes the room feel older and smaller, while a clean, light and durable one can open it up. Because the footprint is small, the number of doors is small too, which makes refinishing manageable even in a house where nothing else is changing.',
        'Replacement in an older house has a hidden cost. Walls and floors are rarely square, and new boxes expose the gaps. Existing cabinets, installed to the house’s own proportions, are often still the best fit, so refinishing avoids carpentry that would disturb the wall behind them.',
        'Most Maynard houses outside the downtown core came later and have more standard kitchens, with oak or similar wood boxes that are structurally sound. If the boxes are solid and the layout works, the finish is the only real problem, and finish is something refinishing solves.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Three Compare',
      intro: 'The right choice depends on the condition of the boxes and what bothers you about the room.',
      columns: ['Option', 'What changes', 'Mess and disruption', 'Best when'],
      rows: [
        ['Refinish (paint or stain)', 'Color and surface of existing doors and frames.', 'Lowest. Doors come off and are finished off-site or in a protected space.', 'Boxes are solid and the layout works.'],
        ['Reface', 'New door fronts and veneer on the frames.', 'Moderate.', 'You want a different door style.'],
        ['Replace', 'Everything, including layout.', 'Highest, with electrical and plumbing possible.', 'Boxes are damaged, or the layout fails.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Is Built to Last',
      intro: 'Cabinets are handled, wiped and exposed to steam, so shortcuts show quickly.',
      steps: [
        { title: 'Remove doors and label them', desc: 'Doors, drawer fronts and hardware come off in order so everything goes back where it came from.' },
        { title: 'Degrease thoroughly', desc: 'Years of cooking film sit on cabinets near the stove. Without a deep clean, new finish will not hold.' },
        { title: 'Repair and sand', desc: 'Dents, gouges and old hardware holes are filled, and the surface is sanded to give the primer something to grip.' },
        { title: 'Prime with a bonding product', desc: 'Oak grain, laminate and old varnish each need a primer chosen for the surface.' },
        { title: 'Spray or brush the finish', desc: 'Thin, even coats with light sanding between them give a smooth, durable surface.' },
        { title: 'Cure before rehanging', desc: 'Paint feels dry long before it is hard. Let doors cure before they are stacked or reinstalled.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Types You Will Find in Maynard Houses',
      intro: 'The age of the house tells you a lot about what the cabinets are.',
      items: [
        {
          title: 'Worker-era house with a small closed kitchen',
          text: 'Often painted wood, sometimes with several layers. Thick paint can hide the door profile, so stripping or heavy sanding may be needed.',
        },
        {
          title: 'Mid-century update with flat-panel doors',
          text: 'Plain slab or simple panel doors take paint well and respond to a color change with little prep beyond cleaning and priming.',
        },
        {
          title: 'Oak boxes from later decades',
          text: 'Open grain shows through paint unless filled. Choose a grain filler if you want a smooth painted look.',
        },
        {
          title: 'Mixed cabinets added over time',
          text: 'Different wood and finishes can be unified under one color, which is where refinishing earns its keep.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Judge Your Cabinets Before Asking for a Quote',
      intro: 'Honest answers here save a lot of back and forth.',
      items: [
        'Are the cabinet boxes solid, with no water damage or sagging shelves?',
        'Is the layout one you can live with, or is it the reason you dislike the kitchen?',
        'Are doors laminate, wood or thermofoil? Thermofoil that is peeling usually cannot be refinished.',
        'Do you want painted or stained, and are you ready to see wood grain under a painted finish?',
        'Will you keep the hardware, or buy new pulls and hinges first?',
        'Where can doors dry for several days without being disturbed?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Picking a Coat That Outlasts Steam and Sticky Fingers',
      paragraphs: [
        'Cabinet finish is a trade between look and toughness. A satin or semi-gloss coat cleans easily and resists steam, while a flat finish looks softer but marks. Many homeowners pick satin as a compromise.',
        'Color matters more than people expect in a small room. White and light neutrals bounce light around, but they show grease and handprints. Darker colors hide wear but shrink a tight space. Sample a door in the room before deciding, and look at it at night under your actual lights.',
        'If a layout is going to change soon, wait. Painting cabinets you will remove in a year wastes money. If the kitchen is staying, refinishing gives you most of the visual change at a fraction of the disruption.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painted cabinets in an old Maynard kitchen be refinished again?',
      a: 'Usually yes. Prior layers must be sound, and heavy buildup may need sanding or stripping so doors still close and the profile stays crisp.',
    },
    {
      q: 'Does open oak grain telegraph through a painted door in Maynard?',
      a: 'It can. Oak has deep open grain. A grain filler step gives a smooth look, while skipping it keeps a textured one. Decide which you want before work begins.',
    },
    {
      q: 'Is it better to spray or brush cabinet doors?',
      a: 'Spraying usually gives the smoothest result, but brushing and rolling can be done well with the right products. What matters most is prep and number of coats.',
    },
    {
      q: 'How long should I wait before using the kitchen normally?',
      a: 'Paint can be dry to the touch in hours but takes days to weeks to fully harden. Be gentle at first and avoid stacking items against fresh doors.',
    },
    {
      q: 'Does refinishing work on laminate or thermofoil?',
      a: 'Sound laminate can take a bonding primer and paint. Peeling thermofoil generally cannot be refinished and is a candidate for new doors.',
    },
  ],
  links: [
    { label: 'Maynard interior painting', href: '/maynard/interior-painting', note: 'Walls and trim to match the new cabinets.' },
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Cabinet refinishing in Hudson', href: '/hudson/cabinet-refinishing', note: 'A neighboring town’s page for comparison.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send door count and photos through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'maynard/commercial-painting',
  title: 'Commercial Painting in Maynard, MA: Mill & Main Area',
  description:
    'Commercial painting in Maynard, MA: downtown storefronts, mill-complex offices, occupied-space scheduling and the questions a property manager should ask.',
  h1: 'Commercial Painting for Maynard Businesses',
  lede:
    'Storefronts, offices and shared spaces painted around the way Maynard businesses actually operate: in a historic mill complex and along a walkable Main Street.',
  intro: [
    'Few small towns have a commercial landmark as large as Maynard’s. The Assabet mill complex was the home of woolen production until 1950, then of Digital Equipment Corporation from 1957 to 1998, and it has been Mill & Main Place since 2016 after years as Clock Tower Place. Tenants there and in the downtown blocks around it work inside buildings that are old, large and still busy.',
    'This page deals with commercial work only: how painting is planned in an occupied building, what differs between a storefront and an office, and what a property manager should ask. For a quote, request a free estimate through the form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Inside a Former Mill',
      paragraphs: [
        'Brick, heavy timber and tall ceilings make the mill buildings distinctive, and they also make painting a different job from a standard office. Ceilings are high and often exposed, which means lifts or scaffolding and a careful plan for protecting floors, machinery and furniture. Old brick may be sealed, painted or left raw, and each choice has its own prep.',
        'Surfaces here have a history. Metal columns, pipes and beams may carry layers of old coating, and a building of this age can include paint that predates modern safety rules. Ask what is known about the coatings before anything is sanded or scraped.',
        'Tenant spaces in a complex like this change hands, and each change is a chance to repaint. Standardizing on a documented palette and finish helps a landlord keep spaces consistent across years and tenants.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Work Around a Business That Stays Open',
      intro: 'Disruption is the cost to manage, as much as the paint itself.',
      steps: [
        { title: 'Walk the space during business hours', desc: 'Seeing traffic, noise and customer flow shows which hours can be used and which areas cannot be blocked.' },
        { title: 'Divide the job into zones', desc: 'Painting one section at a time keeps the rest of the space working and shortens the time any single area is out of use.' },
        { title: 'Choose low-odor products', desc: 'In a shared building with ventilation systems that serve other tenants, odor travels. Low-VOC products reduce complaints.' },
        { title: 'Work nights or weekends when needed', desc: 'Retail and restaurant spaces often need after-hours work so that doors open on time the next morning.' },
        { title: 'Finish with a punch list', desc: 'Walk the space with the manager, mark remaining touch-ups and close them out in a single visit.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Storefront, Office and Restaurant: What Each One Demands',
      intro: 'The same building can hold all three, and each wears paint differently.',
      columns: ['Space type', 'Main wear', 'Finish direction', 'Scheduling concern'],
      rows: [
        ['Downtown storefront', 'Entry door scuffs, window trim exposed to weather.', 'Durable semi-gloss on trim, washable walls.', 'Often needs to reopen the next morning.'],
        ['Office suite', 'Hallway scuffs, corners, conference-room walls.', 'Satin on walls, flat ceilings.', 'Quiet hours matter more than speed.'],
        ['Restaurant or café', 'Grease film, steam, heavy handling.', 'Scrubbable finishes near kitchens.', 'Closed days or overnight windows.'],
        ['Shared lobby or corridor', 'Carts, bags, constant traffic.', 'Tough finish on lower walls.', 'Coordinate with other tenants and the manager.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What a Maynard Property Manager Should Ask First',
      intro: 'Specific answers here separate a plan from a guess.',
      items: [
        { title: 'Who controls access and hours', text: 'In a multi-tenant building the manager, not the tenant, often decides when contractors can enter.' },
        { title: 'What is on the surfaces now', text: 'Previous coatings affect adhesion and safety. Ask about known history, especially in older masonry and metal.' },
        { title: 'How will fresh air move', text: 'Shared HVAC can carry odor to neighboring suites. Plan ventilation before opening the first can.' },
        { title: 'Who protects what', text: 'Agree who covers floors, furniture and fixtures, and who moves them.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'When a Commercial Space Is Also a Pre-1978 Rental or Daycare',
      intro: 'Mixed-use buildings sometimes include apartments upstairs or a childcare room, which brings the lead rule into a commercial job.',
      permit: EPA_RENTAL,
    },
    {
      kind: 'checklist',
      heading: 'Pre-Bid Checklist for Downtown Maynard Spaces',
      intro: 'Have these ready and the estimate will be more accurate.',
      items: [
        'Square footage and ceiling height of each area to be painted.',
        'Whether surfaces are drywall, plaster, brick, metal or wood.',
        'Hours when work is allowed and areas that must stay open.',
        'Any tenant, landlord or brand color standard to match.',
        'Loading, parking and elevator access for equipment.',
        'Whether there is residential or childcare use in the same building.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painting happen in a Maynard storefront without closing?',
      a: 'Often yes, by working in zones or after hours. Whether it is practical depends on size, product odor and how much of the space customers use.',
    },
    {
      q: 'What changes about painting brick in an old mill building?',
      a: 'Brick needs cleaning, repair of loose mortar and a masonry-appropriate primer. Painting it is hard to undo, so decide carefully, especially in a historic building.',
    },
    {
      q: 'Do commercial tenants need landlord approval for paint colors?',
      a: 'Usually the lease says. Many landlords require approval or a standard palette, so check before choosing a color.',
    },
    {
      q: 'How do we keep odor away from neighboring suites?',
      a: 'Use low-odor products, ventilate out rather than into shared air, and coordinate with the property manager about HVAC settings.',
    },
    {
      q: 'Does a building that has apartments above shops fall under the lead rule?',
      a: 'If it was built before 1978 and the residential units are rented, the EPA rule applies to paid work that disturbs paint there. Ask the owner what the building holds.',
    },
  ],
  links: [
    { label: 'Maynard exterior painting', href: '/maynard/exterior-painting', note: 'Facades, trim and entrances.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'A larger neighboring commercial market.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space and hours through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'maynard',
  title: 'Painters in Maynard, MA: Interior, Exterior & More',
  description:
    'Painting in Maynard, MA: how mill-town history, Assabet River setting and downtown shape interior, exterior, cabinet and commercial painting choices.',
  h1: 'Painting in Maynard, Massachusetts',
  lede:
    'A town built around a woolen mill and a river has painting needs of its own. This page maps them to the four services.',
  intro: [
    'Maynard covers 5.4 square miles of Middlesex County, about 22 miles west of Boston. The mill that Amory Maynard and William Knight built in 1846–1847 is why the town exists: Assabet Village was carved out of Stow and Sudbury and incorporated in 1871. Later the same complex became the headquarters of Digital Equipment Corporation, which earned Maynard its nickname as the Mini Computer Capital of the World.',
    'That history left a layered town. This page is the overview: who lives in what kind of building, which parts of the setting matter to a painter, and where to go for each kind of job. Each of the four service pages goes deeper, and the free estimate form on this site is the way to ask for a price.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading Maynard Through Its Buildings',
      paragraphs: [
        'The 2020 census counted 10,746 residents. The town sits between roughly 145 feet at the Acton line and 358 feet on Summer Hill, so a painter driving from one end to the other passes through very different exposure conditions without leaving town.',
        'Closest to downtown, the streets are lined with houses that were put up for mill families, plus the commercial blocks around Main Street and Nason Street. The Silas P. Brooks House on Summer Street, dated to about 1764, is a reminder that settlement here is older than the mill itself.',
        'Houses farther from the center are newer and usually simpler to work on. Between the two groups lies a long list of questions about paint age, substrate and moisture, which is what the rest of this page sorts out.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Maynard Page Fits Which Job',
      intro: 'Pick the service that matches what you are looking at.',
      items: [
        { title: 'Maynard rooms, walls and woodwork', text: 'Old plaster, layered casings and lead-safe habits for pre-1978 houses. The interior page walks through rooms and finishes.' },
        { title: 'The outer shell', text: 'Siding, shade and valley dampness decide how long outdoor paint lasts. The exterior page covers weather windows and prep.' },
        { title: 'The kitchen boxes', text: 'Compact older kitchens and later oak cabinets both come up. The cabinet page compares refinishing, refacing and replacing.' },
        { title: 'Shops, suites and shared halls', text: 'Mill-complex offices and downtown storefronts are covered on the commercial page, with scheduling around open hours.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'The 1978 Line and Why It Matters Here',
      intro: 'A town incorporated in 1871 has a great many houses from before that date, which puts the federal rule in front of many Maynard projects.',
      permit: EPA_HUB,
    },
    {
      kind: 'steps',
      heading: 'A Short Path From Idea to Estimate Request',
      intro: 'Five moves that make the first conversation useful.',
      steps: [
        { title: 'Find the build year', desc: 'Records or a quick look at the deed history tell you whether the house is older than 1978.' },
        { title: 'Name the irritation', desc: 'Peeling clapboards, a dated kitchen or scuffed halls each point to a different service page.' },
        { title: 'Take close photographs', desc: 'Pictures of the worst spots show an estimator what a short visit might miss.' },
        { title: 'Mark the scheduling limits', desc: 'Outdoor work follows the weather, while indoor work follows when you can leave a room empty.' },
        { title: 'Fill in the form', desc: 'Send the photographs and notes through the estimate form on the contact page.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Matching Each Maynard Season to a Kind of Work',
      intro: 'A rough calendar, not a promise.',
      items: [
        { title: 'Thaw and mud', text: 'Exterior surfaces are still wet. Interior rooms and cabinet work make better use of these weeks.' },
        { title: 'Warm and humid stretch', text: 'Plenty of exterior days, though shaded riverside lots dry slowly after rain.' },
        { title: 'Maynard’s settled autumn weather', text: 'Lower humidity and cooler nights make this the preferred outdoor window for many owners.' },
        { title: 'Maynard’s frozen months', text: 'Time for planning colors, repairing woodwork and doing interior jobs.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Have Ready Before You Ask for a Number',
      intro: 'None of this is required, but all of it helps.',
      items: [
        'Which parts of the house or building are in scope?',
        'Was the building put up before 1978?',
        'Is any part of it rented out?',
        'Is there rot, mildew or water staining to deal with first?',
        'Do you have a color direction or a landlord palette to follow?',
        'What days or hours can a crew have access?',
        'Is a neighbor, an association or a tenant affected by the schedule?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a Mill Town Keeps Painters Busy All Year',
      paragraphs: [
        'Because Maynard has older wood houses, active storefronts and large commercial buildings, work spreads across the calendar instead of bunching up in one season. Exteriors wait for warm, dry weather, while interior, cabinet and commercial projects can be scheduled when the weather is wrong for ladders.',
        'That also means the right order matters if you have several projects. Outdoor repairs that let water in should come before interior work, and cabinets are best finished before walls so drips and dust do not undo fresh paint.',
      ],
    },
  ],
  faqs: [
    { q: 'Where in Maynard does exterior paint struggle most?', a: 'Low, shaded lots close to the Assabet keep wood damp the longest, so drying and prep decide the result there.' },
    { q: 'Does coastal salt matter for a house in Maynard?', a: 'No. The town is inland, so the stresses are moisture, freeze-thaw and sun.' },
    { q: 'Is the old mill still an active commercial address?', a: 'Yes. It is now Mill & Main Place, renamed from Clock Tower Place in 2016, and it holds a mix of tenants.' },
    { q: 'I own a Maynard rental built before 1978. What should I raise first?', a: 'EPA says landlords renting pre-1978 housing must follow the lead-safe rule when work disturbs paint, so mention the rental status up front.' },
    { q: 'Which job should come first if I am preparing to sell?', a: 'Usually the one buyers see from the street, then a neutral interior, though the condition of your own house should decide.' },
  ],
  links: [
    { label: 'Interior painting in Maynard', href: '/maynard/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Maynard', href: '/maynard/exterior-painting', note: 'Siding and valley moisture.' },
    { label: 'Cabinet refinishing in Maynard', href: '/maynard/cabinet-refinishing', note: 'Kitchen updates without replacement.' },
    { label: 'Commercial painting in Maynard', href: '/maynard/commercial-painting', note: 'Storefronts and mill-complex offices.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};

export const maynardPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const maynardHub: LocalPage = hub;
