import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * AMESBURY, MA.
 *
 * Sources opened for this sheet:
 *  - Wikipedia, Amesbury, Massachusetts: ZIP 01913, Merrimack River frontage,
 *    Powwow River, Back River, Lake Gardner, Tuxbury Pond, Lake Attitash,
 *    Powwow Hill (331 ft), I-95 / I-495 / Route 110 / Route 150, "Carriagetown".
 *  - Search summaries of the Amesbury and Salisbury Mills Village Historic
 *    District (National Register, 1985, 76 buildings) and Powow River mill history.
 *  - EPA Renovation, Repair and Painting Program page (epa.gov), opened.
 * The town code and town website could not be opened, so no local review rule
 * is asserted here.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'Lead-based paint was banned for homes in 1978, and EPA says about three-quarters of pre-1978 U.S. homes still contain some.',
    'The RRP Rule requires anyone paid to disturb painted surfaces in pre-1978 homes, childcare facilities and preschools to be certified, with employees trained in lead-safe work practices.',
    'EPA says the rule generally does not cover homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of the home, run a childcare business there, or flip houses for profit.',
    'Property management companies doing paint-disturbing work in pre-1978 residential buildings must also be lead-safe certified, and EPA links a locator for certified firms.',
  ],
};

export const amesburyProfile: CityProfile = {
  slug: 'amesbury',
  county: 'Essex County',
  zips: ['01913'],
  areas: ['Downtown Amesbury and Market Square', 'The Powow River mill district', 'Merrimack River frontage', 'Powwow Hill'],
  housing:
    'Amesbury grew up around water power and carriage making, which earned it the nickname Carriagetown. Textile mills went up along the Powow River falls beginning in 1812, and the brick mill buildings beside the river are now offices, restaurants and condominiums. Housing near the downtown core is largely older: wood-frame houses and mill-era multi-families from the 1800s and early 1900s, with later ranches, capes and newer subdivisions toward the edges of town.',
  ground:
    'The Powow River bisects the town and meets the Back River near the center, then drains to the Merrimack, which forms the town’s southern edge. Lake Gardner, Tuxbury Pond and Lake Attitash add inland water, and Powwow Hill, at 331 feet, is the high point. River and lake air keeps humidity high on shaded north walls, and freeze-thaw cycles work on every exterior joint.',
  landmarks: [
    'Amesbury and Salisbury Mills Village Historic District (National Register, 1985)',
    'Powow River falls and the mill buildings along it',
    'Market Square',
    'Whittier Home',
    'Amesbury Carriage Museum',
    'Bartlett Museum',
    'Lake Gardner',
    'Powwow Hill',
  ],
  roads: ['I-95 (Whittier Memorial Bridge)', 'I-495', 'Route 110 (I-95 Exit 55)', 'Route 150 (I-95 Exit 54)'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'amesbury/interior-painting',
  title: 'Interior Painting in Amesbury, MA: Mill-Era Homes',
  description:
    'Interior painting for Amesbury MA homes: plaster walls, old trim, lead-safe prep for pre-1978 houses and a free estimate request online.',
  h1: 'Interior Painting for Amesbury Homes',
  lede:
    'Walls, ceilings and woodwork in Carriagetown houses, from mill-era multi-families to later ranches, prepped for the surface you actually have.',
  intro: [
    'Walk through enough Amesbury houses and you notice how many different eras share one small city. Textile mills opened along the Powow River falls starting in 1812, a carriage and auto-body industry followed, and the housing grew around both. Near downtown that means wood-frame houses and multi-family buildings from the 1800s and early 1900s. Out toward the edges, ranches, capes and newer subdivisions fill in. Each era leaves different walls, different trim and different paint underneath.',
    'That is why interior painting here starts with reading the surface, not choosing a color. An old plaster ceiling with decades of hairline cracks needs different prep from drywall in a newer addition, and a window casing with a dozen coats on it needs different handling from a flat primed one. This page explains what that prep involves, so you can judge any estimate you collect.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading an Old Amesbury Wall Before Anyone Opens a Can',
      paragraphs: [
        'In houses built during the mill and carriage years, walls are often plaster over wood lath. Plaster is hard and durable, but it moves with the seasons, and over a century it collects hairline cracks, patched areas and the occasional bulge where it has let go of the lath. Painting over those problems does not hide them. The cracks reopen, usually along the same lines, within a year or two.',
        'A careful prep pass tapped-tests suspect areas, cuts out loose plaster, bridges cracks with mesh or fabric and skim-coats the repairs so they disappear under paint. Ceilings get the most scrutiny, since gravity makes loose plaster a bigger concern overhead. Later houses with drywall have a different list: nail pops, taped seams that show through under gloss and old water stains that bleed through if not sealed first.',
        'Houses near the Powow River and the Merrimack deal with one more variable, humidity. Basements and first-floor rooms with poor airflow grow mildew on painted walls. We treat that as a moisture question first: clean the surface, find the source, then use a primer and finish suited to the room.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Homes: What the Federal Lead Rule Means for Your Painter',
      intro:
        'Much of Amesbury’s older housing predates 1978. If yours does, this affects who can sand, scrape or open up painted surfaces on your behalf.',
      permit: RRP,
    },
    {
      kind: 'cards',
      heading: 'Four Surfaces We See in Amesbury Interiors',
      intro: 'Most rooms fall into one of these categories, and each one changes the prep list.',
      items: [
        {
          title: 'Plaster over lath, century-old',
          text: 'Hairline cracks, hollow spots and layered patches. Repair first, prime the patches, then paint; skipping the repair is what makes cracks return.',
        },
        {
          title: 'Wide window and door casings',
          text: 'Older trim carries many layers of paint that blur the profile. Scraping loose layers and filling edges restores crisp lines without stripping everything.',
        },
        {
          title: 'Drywall from additions and updates',
          text: 'Flat and fast to paint, but taped seams and patched holes show under sheen unless primed and feathered out.',
        },
        {
          title: 'Stairwells and tall hallways',
          text: 'Older multi-family houses often have narrow, tall stair halls. They need staging or tall ladders and careful cut lines at the stringers and rails.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Interior Sequence for an Older Amesbury House, Start to Finish',
      intro: 'A typical interior sequence, in order, so you know what to expect in your home.',
      steps: [
        {
          title: 'Room-by-room walk-through',
          desc: 'We look at walls, ceilings, trim, doors and floors, note cracks and stains, and ask which rooms matter most to you and which can wait.',
        },
        {
          title: 'Protect what stays',
          desc: 'Floors are covered, furniture is moved to the room center and wrapped, and outlets and hardware are masked or removed.',
        },
        {
          title: 'Repair and sand',
          desc: 'Cracks, holes and failed patches are fixed. In pre-1978 houses, this stage follows lead-safe practices, not dry sanding.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Stains, bare plaster, new patches and glossy old finishes get the right primer so topcoats cover evenly and stick.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top to bottom keeps drips off finished work. Trim and doors get a harder-wearing finish than the walls.',
        },
        {
          title: 'Walk it together',
          desc: 'We check edges, corners and touch-ups in daylight and artificial light before the room goes back into use.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices Room by Room in a Lived-In Amesbury House',
      intro: 'A sheen that suits one room can look wrong, or wear badly, in another.',
      columns: ['Room', 'Common sheen', 'Why', 'Watch for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roughness and repairs overhead.', 'Old stains need sealing before flat goes on.'],
        ['Living and bedrooms', 'Matte or eggshell', 'Soft look that tolerates light cleaning.', 'Uneven plaster shows more under higher sheen.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and resists steam.', 'Poor ventilation still lets mildew return.'],
        ['Trim and doors', 'Semi-gloss', 'Takes knocks and cleaning.', 'Glossy sheen exaggerates any dents or brush marks.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to an Interior Painter Before You Hire',
      intro: 'Plain questions that separate a thorough estimate from a quick one.',
      items: [
        'Was my house built before 1978, and how will paint-disturbing prep be handled if so?',
        'How will cracked or loose plaster be repaired, not just covered?',
        'What primer goes on stains, bare patches and glossy old trim?',
        'How are floors, stairs and furniture protected, and who moves what?',
        'Which sheen is proposed for each room, and why?',
        'How many coats are included, and are ceilings and trim in the scope?',
        'What happens if hidden damage turns up behind wallpaper or paneling?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Amesbury house has plaster walls with cracks. Can they just be painted over?',
      a: 'Cracks that are only painted over usually reopen, because plaster moves with temperature and humidity. A proper repair opens the crack slightly, bridges it with mesh or tape and fills it in layers before priming. Hollow-sounding plaster may need to be re-secured or cut out. Ask any painter how they plan to repair, not just cover.',
    },
    {
      q: 'Do I need a lead-certified painter if my house was built before 1978?',
      a: 'EPA’s RRP Rule requires paid contractors who disturb painted surfaces in pre-1978 homes to be certified and trained in lead-safe work practices. EPA says the rule generally does not cover homeowners working on their own home, but it does apply to rentals. If you own an older multi-family in Amesbury, treat the rule as applying to the work.',
    },
    {
      q: 'How do I deal with mildew on painted walls in a damp room?',
      a: 'Treat the cause first: ventilation, a leak or a cold exterior wall. Then clean the surface, let it dry fully and prime with a product made for damp rooms before the finish coat. Painting over active mildew only buys a short reprieve.',
    },
    {
      q: 'Is it worth repainting only the trim in an older house?',
      a: 'Sometimes. Fresh trim can sharpen a room without redoing walls, and it is the part that wears fastest from hands and cleaning. If the walls are also scuffed or stained, trim alone can make them look worse by contrast, so ask for both options.',
    },
    {
      q: 'Is it safe to live in my Amesbury home during room-by-room painting?',
      a: 'In most cases yes. Low-odor paints and open windows make it practical, and work is usually staged one or two rooms at a time. People with sensitivities, young children or pets should ask how rooms will be sealed off and ventilated, especially if older paint is being disturbed.',
    },
    {
      q: 'What is a reasonable way to compare two painting estimates?',
      a: 'Line them up by scope, not total. Check the rooms included, coats, primer, trim and ceilings, prep detail and how damage found mid-job is handled. A shorter, vaguer estimate often leaves out prep that a longer one writes down.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Amesbury',
      href: '/amesbury/exterior-painting',
      note: 'Siding, trim and the river-air conditions outside your freshly painted rooms.',
    },
    {
      label: 'Cabinet refinishing in Amesbury',
      href: '/amesbury/cabinet-refinishing',
      note: 'The kitchen is often the next room people tackle after walls and trim.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for renovation work.',
    },
    {
      label: 'Interior painting in Haverhill',
      href: '/haverhill/interior-painting',
      note: 'The next Merrimack River city west, with a different mix of older housing.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send room details and photos through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'amesbury/exterior-painting',
  title: 'Exterior Painting in Amesbury, MA: River-Air Siding',
  description:
    'Exterior house painting in Amesbury MA: clapboard prep, humidity on the Powow and Merrimack, freeze-thaw, season windows. Free estimate online.',
  h1: 'Exterior House Painting in Amesbury',
  lede:
    'Clapboard, shingle and trim work shaped by river humidity, shaded north walls and a New England freeze-thaw winter.',
  intro: [
    'An Amesbury house stands in a particular kind of weather. The Merrimack River forms the southern edge of town, the Powow River runs through the middle, and Lake Gardner, Tuxbury Pond and Lake Attitash add more water nearby. Moist air settles into shaded corners, and the same walls then go through freeze-thaw cycles all winter. Paint on those walls ages by how well it was prepared far more than by how expensive it was.',
    'Much of the older housing here is wood: clapboard, shingle and wide trim that has been repainted many times. The work is less about a new color than about getting down to sound material, sealing joints and picking a coating that can breathe. The sections below walk through what to look at on your own house.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a River-Town House',
      intro: 'Look at these four spots before you ask anyone for a quote.',
      items: [
        {
          title: 'Shaded, north-facing walls',
          text: 'Sun dries a wall; shade does not. Mildew, green film and early peeling show up first on the side that rarely gets direct light.',
        },
        {
          title: 'Window sills and bottom rails',
          text: 'Water sits on horizontal surfaces. Soft wood, open joints and checked paint here let moisture in behind the coating.',
        },
        {
          title: 'Butt joints and end grain on clapboard',
          text: 'Cut ends drink water. Unsealed ends and failed caulk lines are where boards start to cup or rot.',
        },
        {
          title: 'Trim below gutters and roof edges',
          text: 'Overflowing or clogged gutters soak fascia and the siding below them. Repainting without fixing the gutter repeats the failure.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Outdoor Painting Actually Works Around Amesbury',
      intro: 'Coatings need dry surfaces and a temperature range; the calendar here is narrower than people expect.',
      items: [
        {
          title: 'Once the ground thaws',
          text: 'Once nights stay mild and wood has dried from winter, washing and scraping can start. Wet river-valley mornings can still delay a start.',
        },
        {
          title: 'Dry midsummer stretches',
          text: 'Long dry stretches suit most coatings. Avoid painting a wall in direct, hot sun; surface skinning can trap solvent and cause blistering.',
        },
        {
          title: 'Early autumn dry spell',
          text: 'Often the best window: lower humidity, steadier temperatures. Cool evening dew is the thing to watch for on finished surfaces.',
        },
        {
          title: 'Cold-season planning',
          text: 'Exterior coatings generally need minimum temperatures to cure. Winter is the planning season for estimates and color decisions.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Prep Steps That Decide How Long a Paint Job Lasts on Wood Siding',
      intro: 'The painting itself is the short part. This is the sequence that earns the result.',
      steps: [
        {
          title: 'Wash away mildew and chalk',
          desc: 'Mildew and loose chalky residue block adhesion. Washing, rinsing and drying time come before any scraping.',
        },
        {
          title: 'Scrape and sand to sound edges',
          desc: 'Loose paint comes off back to a firm edge, then edges are feathered. On pre-1978 houses, scraping follows lead-safe practices.',
        },
        {
          title: 'Repair soft wood',
          desc: 'Rotted trim and sills are patched or replaced, not painted over. Fillers are matched to the board.',
        },
        {
          title: 'Spot prime bare wood',
          desc: 'Bare areas get primer so the finish does not soak in unevenly or peel from raw grain.',
        },
        {
          title: 'Caulk the right joints',
          desc: 'Gaps at trim and openings get flexible exterior caulk. Clapboard bottom edges are generally left open so the wall can dry.',
        },
        {
          title: 'Two finish coats, dry weather',
          desc: 'Coats go on within manufacturer temperature ranges, with drying time respected between them.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Meet in Amesbury and How Each One Paints',
      columns: ['Siding', 'Common on', 'Paint approach', 'Main risk'],
      rows: [
        ['Wood clapboard', 'Older houses near downtown', 'Scrape, prime bare spots, two coats', 'Moisture behind open joints'],
        ['Wood shingle', 'Capes and some older homes', 'Brush or spray with back-brushing', 'Rough texture holds water'],
        ['Vinyl', 'Many later renovations', 'Specific coatings only; usually just washed', 'Dark colors can warp it'],
        ['Brick', 'Mill buildings and trim details', 'Usually left unpainted; trim only', 'Painted brick traps moisture'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Color on Older Amesbury Streets',
      paragraphs: [
        'Amesbury has a National Register district, the Amesbury and Salisbury Mills Village Historic District, listed in 1985 and covering 76 buildings along the Powow River. National Register listing by itself does not set color rules for private owners. Whether your address is under any local review is something to ask the town directly before you order paint, because rules differ by street and by property.',
        'Beyond rules, neighborhood fit matters. Streets with mill-era houses usually carry muted body colors and lighter trim that follow the house’s age. Newer ranches have more freedom. We suggest testing sample patches on the sunniest and shadiest walls, and checking them morning, noon and evening, because river light changes how a color reads.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Checking Your House Yourself Before Estimates Arrive',
      items: [
        'Press a screwdriver into sills and lower trim; soft wood needs repair before paint.',
        'Look at the north wall for mildew and green film.',
        'Check gutters for overflow stains on the siding beneath.',
        'Note any peeling that goes down to bare wood or to a different old color.',
        'Photograph each wall in daylight for the estimate request.',
        'Find out the year your house was built.',
        'Ask your town whether any review applies to exterior color on your street.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does paint peel on the shady side of my Amesbury house?',
      a: 'Shade keeps wood damp longer, which weakens adhesion and encourages mildew. Peeling there often points to moisture from behind, a gutter problem or old paint that was never fully scraped. The fix is moisture control and thorough prep, then a coating suited to damp exposure.',
    },
    {
      q: 'Should I paint over mildew or kill it first?',
      a: 'Clean it first. Painting over mildew lets it grow through the new coat. Washing with a mildew-appropriate cleaner, rinsing and letting the wall dry gives the primer something to stick to.',
    },
    {
      q: 'How do I know if clapboard needs replacement or only paint?',
      a: 'Soft, crumbling, split or cupped boards are candidates for replacement. Surface checking and peeling alone usually mean prep and paint. A probe test with a screwdriver tells a lot, and a painter should point out which boards they would swap.',
    },
    {
      q: 'Does the National Register district downtown mean I have to follow color rules?',
      a: 'National Register listing alone does not control what private owners paint. Local rules can, and they vary. Ask the town about your specific address before choosing colors, and keep any written answer with your project records.',
    },
    {
      q: 'Is it okay to paint when mornings are damp or foggy near the river?',
      a: 'Generally not until surfaces are fully dry. Dew trapped under a coat can cause blistering or poor adhesion. Painters usually wait for the surface to dry, then stop early enough in the day for the coat to set before evening dew.',
    },
    {
      q: 'What does lead-safe mean for scraping the outside of an older house?',
      a: 'In a pre-1978 home, EPA’s RRP Rule requires certified firms to use lead-safe practices when paid to disturb painted surfaces, including containing debris and cleaning up thoroughly. Ask any contractor whether they are certified and how they contain paint chips around plantings and the yard.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Amesbury',
      href: '/amesbury/interior-painting',
      note: 'Plaster, trim and lead-safe prep once the outside is handled.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A broader look at coatings and how they handle regional conditions.',
    },
    {
      label: 'Exterior painting in Haverhill',
      href: '/haverhill/exterior-painting',
      note: 'Up the Merrimack, where the river-air issues look similar.',
    },
    {
      label: 'Amesbury painting overview',
      href: '/amesbury',
      note: 'All four services for Amesbury in one place.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of each wall through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'amesbury/cabinet-refinishing',
  title: 'Cabinet Refinishing in Amesbury, MA: Old Kitchens',
  description:
    'Cabinet refinishing for Amesbury MA kitchens: painted vs. replaced, prep for old finishes, door and drawer work. Free estimate request online.',
  h1: 'Kitchen Cabinet Refinishing in Amesbury',
  lede:
    'A look at refinishing instead of replacing in Amesbury kitchens, from small mill-era layouts to larger newer ones.',
  intro: [
    'Kitchens in Amesbury come in very different shapes. A house from the carriage and mill years often has a compact kitchen with cabinets that were added or rebuilt later, sometimes in several stages. A newer ranch or cape usually has a more standard run of boxes. In both, the cabinet frames are often sound while the finish is tired, which is the case where refinishing makes the most sense.',
    'Refinishing means preparing the existing doors, drawer fronts and frames, then applying a durable coating. It leaves layout, boxes and countertops alone, which is why it suits owners who like their kitchen’s arrangement but not its look. This page covers how to tell whether yours qualify and what a thorough job involves.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Does Your Kitchen Qualify for Refinishing? A Quick Self-Test',
      intro: 'If most of these are true, refinishing is likely worth pricing.',
      items: [
        'Boxes are solid wood or sturdy plywood, with no swelling around the sink.',
        'Doors close squarely and hinges still hold screws.',
        'The layout works for how you cook and move.',
        'Damage is mostly worn finish, yellowing or dated color.',
        'Drawers slide smoothly or can be repaired cheaply.',
        'You are keeping the countertops and appliances for now.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Three Routes for a Tired Amesbury Kitchen: Refinish, Reface, Replace',
      intro: 'Each path solves a different problem. Match the one to what bothers you.',
      columns: ['Path', 'What changes', 'Best when', 'Trade-off'],
      rows: [
        ['Refinish', 'Finish and color on existing doors and frames', 'Boxes are sound; you want a new look', 'Does not change layout or door style'],
        ['Reface', 'New door fronts over existing boxes', 'You want a different door profile', 'Costs more; boxes stay old'],
        ['Replace', 'New cabinets throughout', 'Layout, storage or box condition has failed', 'Largest disruption and expense'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Careful Cabinet Refinish Involves, Door by Door',
      intro: 'Most of the work is not painting. It is everything before it.',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Doors and drawer fronts are numbered so they go back in place, and hinges and pulls are taken off.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Kitchen cabinets collect cooking film, especially near the stove. Coatings fail on a surface that looks clean but is not.',
        },
        {
          title: 'Sand and fill',
          desc: 'Old finish is scuffed for adhesion, dents and old hardware holes are filled, and grain on open-grain wood can be filled for a smoother result.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or stained surfaces keeps tannins and old stains from showing through.',
        },
        {
          title: 'Apply durable finish coats',
          desc: 'Thin, even coats with light sanding between give a harder, smoother surface than one heavy coat.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Finish needs time to harden before hinges go back. Doors are aligned and bumpers added so they do not stick.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Kitchens in Older Amesbury Houses',
      paragraphs: [
        'Houses built in the 1800s and early 1900s were not designed around modern kitchens, so the room often has a tight footprint, with cabinets added over the years in different styles. Some of these cabinets are surprisingly good: solid wood doors with real thickness that outlast modern particleboard. Refinishing preserves that substance.',
        'In a small kitchen, color choice carries weight. Light, warm whites and soft grays open a narrow room, while deep colors work best on an island or a single run. We recommend putting a sample door in the actual room and looking at it with the lights you use at dinner, not just in daylight.',
        'Newer homes in town often have builder-grade boxes with thin veneered doors. They can often be refinished, but the surface needs more care in prep, since slick laminate or thermofoil is a poor candidate unless it is sound and well bonded.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Finishes Worth Asking About',
      items: [
        {
          title: 'Waterborne enamel',
          text: 'Low odor, cleans up with water and holds up well to wiping in a lived-in kitchen.',
        },
        {
          title: 'Oil-modified enamel',
          text: 'Levels smoothly and hardens well, with stronger odor and longer cure.',
        },
        {
          title: 'Catalyzed or conversion finishes',
          text: 'Very hard and durable; usually a shop or specialty process rather than in-house brushing.',
        },
        {
          title: 'Stained wood with clear topcoat',
          text: 'Keeps the wood grain visible. Works best on wood in good shape and takes careful stripping first.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning the Disruption Across an Amesbury Year',
      items: [
        {
          title: 'Spring kitchens',
          text: 'Mild weather lets doors dry and cure with windows open, and outdoor work can wait its turn.',
        },
        {
          title: 'Humid summer curing',
          text: 'High humidity slows curing. Air movement or dehumidifying helps keep the finish from staying tacky.',
        },
        {
          title: 'Finished before Thanksgiving',
          text: 'Often a good time before holiday cooking and gatherings begin.',
        },
        {
          title: 'Closed-window winter',
          text: 'Closed houses mean less ventilation, so ask about low-odor products and drying time.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will refinished cabinets chip or peel in a busy Amesbury kitchen?',
      a: 'Durability depends on prep and the product. Degreasing, sanding, a bonding primer and a hard enamel go a long way. Edges and spots around handles take the most wear, so ask what coating is proposed and how long it cures before heavy use.',
    },
    {
      q: 'Can I keep the wood grain visible after refinishing?',
      a: 'Often yes, if the wood is in good condition. That involves stripping or deeply sanding the old finish, then staining and clear coating. Painted cabinets usually cannot go back to stained wood without significant work.',
    },
    {
      q: 'How long are my cabinets out of service?',
      a: 'It varies by size and finish. Doors usually leave the house or a protected area while boxes are done in place, and finish needs curing time before normal use. A good estimate explains the sequence rather than quoting a flat promise.',
    },
    {
      q: 'Should I replace instead if my kitchen is in a 1900s house?',
      a: 'Not necessarily. Older solid wood cabinets are often better than modern replacements. Replace if boxes are damaged, the layout does not work or storage is inadequate; refinish if the structure is sound and the look is the issue.',
    },
    {
      q: 'Do I need to remove everything from the cabinets?',
      a: 'Yes, contents come out so doors and frames can be prepped and finished. Plan a temporary place for dishes and food, and expect the kitchen to be limited while doors are off.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the trade-offs between each path.',
    },
    {
      label: 'Interior painting in Amesbury',
      href: '/amesbury/interior-painting',
      note: 'Walls and trim to go with a refinished kitchen.',
    },
    {
      label: 'Cabinet refinishing in Haverhill',
      href: '/haverhill/cabinet-refinishing',
      note: 'The next city up the Merrimack, with its own housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos of your kitchen through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'amesbury/commercial-painting',
  title: 'Commercial Painting in Amesbury, MA: Mill and Storefront',
  description:
    'Commercial painting in Amesbury MA: converted mill offices, Market Square storefronts, occupied-space scheduling and scope questions. Free estimate form.',
  h1: 'Commercial Painting for Amesbury Businesses',
  lede:
    'Storefronts, converted mill offices and light-industrial space, planned around opening hours and the building you actually have.',
  intro: [
    'Amesbury’s commercial buildings tell the town’s history. Brick mill buildings beside the Powow River falls now hold offices, restaurants and condominiums. Storefronts cluster around Market Square, and the Route 110 and Route 150 corridors near the I-95 exits carry a different, more roadside kind of business property. A painting scope that fits one of these will not fit another.',
    'Commercial painting is mostly a scheduling and scoping problem. The coating on a wall matters, but so does when the work happens, who has to move out of the way and what the space is used for the day after. This page lays out how to think through those questions as a business owner, tenant or property manager in Amesbury.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Inside a Converted Mill Without Disrupting the Tenants',
      paragraphs: [
        'Brick mill buildings along the river have tall ceilings, exposed masonry, heavy timber and large windows. Those features are why people like working in them, and they also decide the painting scope. Tall walls and ceilings usually mean lifts or scaffolds, and exposed brick or timber is often left as is, so the real painting happens on plaster partitions, drywall tenant walls, doors, frames and metal.',
        'In a multi-tenant building the shared areas are where coordination counts. Corridors, stairwells and lobbies are used by everyone, so work there is usually sequenced in sections, with signage and a clear path kept open. Ask a painter how they plan to protect floors in shared hallways and how they handle a lift crossing a walkway.',
        'Older buildings can also hide older coatings. If a space has painted surfaces from before 1978 and the work will disturb them, the EPA lead rule discussed below may apply, particularly in buildings that include childcare or residential units.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Four Kinds of Amesbury Commercial Space and What Each One Needs',
      intro: 'The building type drives the schedule, the products and the prep.',
      columns: ['Space', 'Typical work', 'Schedule pressure', 'Key question'],
      rows: [
        ['Market Square storefront', 'Interior walls, trim, door and facade trim', 'Customers walk in daily', 'Can work run before opening or after close?'],
        ['Converted mill office', 'Tenant suites, corridors, doors and frames', 'Shared by several tenants', 'Who coordinates access and lift use?'],
        ['Restaurant or café', 'Walls, ceilings, kitchen-adjacent surfaces', 'Closed days are costly', 'Which finishes survive steam and cleaning?'],
        ['Light industrial or flex space', 'Walls, floors, steel, loading areas', 'Production or deliveries continue', 'What traffic crosses the work area?'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping an Amesbury Shop or Office Open While It Gets Painted',
      intro: 'A sequence that keeps trading or tenants running while work proceeds.',
      steps: [
        {
          title: 'Walk the space at its busiest and quietest',
          desc: 'Seeing the space during use shows where customers queue, where deliveries arrive and which areas can be closed off.',
        },
        {
          title: 'Agree on the work windows',
          desc: 'Evenings, early mornings, a closed day or phased zones. The window decides how many people are needed and how fast materials must dry.',
        },
        {
          title: 'Choose coatings for the use',
          desc: 'Low-odor products near food or offices, harder-wearing finishes in corridors, moisture-resistant coatings in restrooms and kitchens.',
        },
        {
          title: 'Protect, mark and contain',
          desc: 'Fixtures, counters and floors are covered, wet-paint signs go up and work areas are separated from walkways.',
        },
        {
          title: 'Paint in zones',
          desc: 'Finishing one zone at a time keeps most of the space usable and makes touch-ups easier to check.',
        },
        {
          title: 'Inspect, punch list, reopen',
          desc: 'A walk-through with the owner or manager catches missed edges and scuffs before the space returns to full use.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Surfaces That Cost Business Owners Money When Skipped',
      items: [
        {
          title: 'Entry doors and frames',
          text: 'The first thing a customer touches. Hand wear, weather and salt show quickly, and the surface needs a coating that cleans well.',
        },
        {
          title: 'High-touch corridor walls',
          text: 'Carts, bags and shoulders scuff lower walls. A scrubbable finish and a repaired base hold up better than flat paint.',
        },
        {
          title: 'Restroom and kitchen-adjacent walls',
          text: 'Moisture and grease break down standard wall paint. Matching the coating to the room matters more than the color.',
        },
        {
          title: 'Metal railings, doors and steel',
          text: 'Rust bleeds through topcoats. Wire brushing and a rust-inhibiting primer come before the finish.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Mixed-Use Buildings and Older Coatings Downtown',
      paragraphs: [
        'Plenty of older Amesbury buildings combine a ground-floor business with apartments above, or share a roof with a childcare tenant. That mix matters because lead-safe rules are written around housing and child-occupied space, not around the sign on the door. If any part of your building is residential, check how the interior painting page here describes the federal rule and ask your contractor to confirm in writing how it applies.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in Writing Before a Commercial Job Starts',
      intro: 'A clear scope protects both the business and the painter.',
      items: [
        'Exact areas included, with room names or a marked floor plan.',
        'Work hours, access arrangements and who holds the keys.',
        'Surfaces to be prepared and the products proposed for each.',
        'How shared hallways, entrances and parking are kept clear.',
        'Cleanup expectations and daily end-of-shift condition.',
        'How extra work found mid-job is approved before it starts.',
        'Whether the building owner or the tenant is responsible for the work.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can an Amesbury storefront be painted without closing for days?',
      a: 'Often yes, when work is phased by zone or done in off-hours. The practical limit is drying and smell, so low-odor products and a plan for which areas are blocked matter more than a total shutdown.',
    },
    {
      q: 'Does the tenant or landlord cover repainting a leased Amesbury unit?',
      a: 'That depends on the lease. Many leases require the tenant to return the space in a stated condition, while the landlord handles shared areas. Read the lease and ask the landlord before approving a color or scope.',
    },
    {
      q: 'Should exposed brick in an old mill space be painted?',
      a: 'Usually not. Brick breathes, and paint can trap moisture and be hard to undo. Most owners paint the walls, doors and trim around the brick and leave the masonry alone.',
    },
    {
      q: 'What finish works best for a busy restaurant or café wall?',
      a: 'Satin or semi-gloss in a washable, moisture-tolerant coating is common near kitchens and dining areas, with flatter finishes on ceilings. Ask the painter how the product handles grease and repeated scrubbing.',
    },
    {
      q: 'Does the lead paint rule apply to commercial work?',
      a: 'EPA’s RRP Rule covers pre-1978 homes, childcare facilities and preschools. A purely commercial space may fall outside it, but a building with apartments or a childcare tenant may not. Ask any contractor to confirm how the rule applies to your property.',
    },
    {
      q: 'How do I compare quotes for a multi-suite building?',
      a: 'Break each quote down by area, coats, prep, access requirements and cleanup. A lower total that leaves out lifts, off-hour labor or corridor protection is rarely cheaper once those are added back.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A broader guide to planning and scoping business painting.',
    },
    {
      label: 'Exterior painting in Amesbury',
      href: '/amesbury/exterior-painting',
      note: 'Facade, trim and entry work in river-town weather.',
    },
    {
      label: 'Commercial painting in Haverhill',
      href: '/haverhill/commercial-painting',
      note: 'The next downtown up the Merrimack, with its own mill buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and your hours through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const amesburyHub: LocalPage = {
  key: 'amesbury',
  title: 'Painting Contractor in Amesbury, MA | Mass Painters Pro',
  description:
    'Painting in Amesbury MA: interior, exterior, cabinet and commercial work shaped by mill-era houses and river air. Request a free estimate online.',
  h1: 'Painting in Amesbury, Massachusetts',
  lede:
    'Four painting services, each explained for a town of mill buildings, wood-frame houses and two rivers.',
  intro: [
    'Amesbury sits on the Merrimack River in Essex County, with the Powow River cutting through the middle on its way down from the mill falls. The city earned the nickname Carriagetown for its carriage-making past, and the same history left a mix of buildings that few Massachusetts towns can match: brick mills, wood-frame houses, mill-era multi-families and later ranches and capes.',
    'Painting is shaped by all of it. Old plaster, layered trim, river humidity and freeze-thaw winters each make different demands. This page is a map of what painting in Amesbury involves and where to read more about each service. Mass Painters Pro serves Massachusetts, and you can request a free estimate with the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Makes Painting in Carriagetown Different',
      paragraphs: [
        'The town’s oldest surfaces were put up when its mills and carriage shops were growing. Houses near downtown tend to have plaster walls, wide wood trim and many layers of paint, and some of it is lead-based, since homes built before 1978 may contain it. That makes prep, not color, the real work.',
        'The weather adds its own chapter. The Merrimack forms the southern edge of town, the Powow runs through the center, and Lake Gardner, Tuxbury Pond and Lake Attitash sit nearby, so shaded walls stay damp. Winters then freeze and thaw every joint on the house.',
        'Amesbury also has a National Register district, the Amesbury and Salisbury Mills Village Historic District, listed in 1985. Listing alone does not set color rules for private owners, but it is a good reason to ask the town about your address before choosing exterior colors.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Matched to Amesbury Buildings',
      intro: 'Each page below covers one service in detail.',
      items: [
        {
          title: 'Plaster rooms and wide casings',
          text: 'Plaster repair, trim restoration and lead-safe prep in older homes, plus drywall rooms in later houses. See /amesbury/interior-painting.',
        },
        {
          title: 'Siding in river humidity',
          text: 'Wood clapboard, shingle and trim in river-valley humidity, with notes on season windows. See /amesbury/exterior-painting.',
        },
        {
          title: 'Doors, frames and drawer fronts',
          text: 'Refinish-versus-replace thinking for compact older kitchens and builder-grade newer ones. See /amesbury/cabinet-refinishing.',
        },
        {
          title: 'Shops, offices and flex space',
          text: 'Storefronts, converted mill offices and flex space, scheduled around occupied use. See /amesbury/commercial-painting.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Where to Start in an Amesbury Property',
      intro: 'If you are not sure which service you need first, this is a reasonable order.',
      columns: ['Situation', 'Start with', 'Why'],
      rows: [
        ['Peeling paint on a wood house', 'Exterior', 'Moisture gets in through failed paint and joints.'],
        ['Cracked plaster and worn trim', 'Interior', 'Repairs and prep come before color.'],
        ['Kitchen finish tired, layout fine', 'Cabinets', 'Cheaper than replacing sound boxes.'],
        ['Shop or office needs a refresh', 'Commercial', 'Scheduling decides the plan.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Calendar for the Merrimack Valley Edge',
      items: [
        {
          title: 'March to May',
          text: 'Wood is drying out and exteriors can be washed and scraped once nights warm. Interior work fills the gaps on wet days.',
        },
        {
          title: 'June to August',
          text: 'Best for most outdoor coatings, though high humidity slows interior and cabinet curing.',
        },
        {
          title: 'September to November',
          text: 'Cooler, drier days suit exterior finishing before the freeze, and are good for kitchens before the holidays.',
        },
        {
          title: 'December to February',
          text: 'Interior work and planning. A good time to collect estimates for spring exterior jobs.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Older Housing Near the Mills and What It Means for Prep',
      paragraphs: [
        'Much of the housing closest to the river predates 1978, and that shapes how any scraping or sanding gets planned. Each service page explains where the lead-safe rule comes into play and what to ask a contractor, so it is covered where it matters rather than repeated here.',
        'A practical habit is to find out the year your building went up, then ask every painter you talk to how they would handle prep. The way they answer tells you more than the color chart they bring.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request an Amesbury Painting Estimate',
      intro: 'A few details make an estimate more accurate.',
      items: [
        'The year your building was constructed, or your best guess.',
        'Photos of each wall, room or surface to be painted.',
        'Whether the property is owner-occupied, rented or commercial.',
        'Your preferred season and any date you need to meet.',
        'Any known leaks, soft wood or water stains.',
        'Whether your street is in a district with local review.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Amesbury?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting are all offered for Amesbury properties. Each has its own page on this site with details specific to the town.',
    },
    {
      q: 'How do I request an estimate for an Amesbury property?',
      a: 'Use the online form on the contact page. Add the address, the type of work, the age of the building if you know it and a few photos. The form and the site chat are the ways to reach us.',
    },
    {
      q: 'Is Amesbury’s older housing likely to have lead paint?',
      a: 'Homes built before 1978 may. EPA says lead-based paint was banned for homes in 1978 and that many older homes still contain some. If your house is older, ask about lead-safe practices before any sanding or scraping.',
    },
    {
      q: 'Do I need permission to repaint the outside of my Amesbury house?',
      a: 'Repainting is generally not something a private owner needs a permit for, but local historic review can differ by property. Check with the town about your address, especially if you are near the downtown mill district.',
    },
    {
      q: 'When is the best time of year to paint a house in Amesbury?',
      a: 'Exterior work is usually best from late spring through early fall, when surfaces are dry and temperatures stay in the range coatings need. Interior and cabinet work can run any time of year.',
    },
    {
      q: 'Can one contractor handle both my home and my business?',
      a: 'Yes, in principle, since the services overlap in prep and finishing. The scheduling is very different, so each project should be scoped and estimated on its own.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Amesbury',
      href: '/amesbury/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Amesbury',
      href: '/amesbury/exterior-painting',
      note: 'Siding and trim in river weather.',
    },
    {
      label: 'Cabinet refinishing in Amesbury',
      href: '/amesbury/cabinet-refinishing',
      note: 'A new look for sound kitchen boxes.',
    },
    {
      label: 'Commercial painting in Amesbury',
      href: '/amesbury/commercial-painting',
      note: 'Storefronts and mill-building offices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to reach us.',
    },
  ],
};

export const amesburyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
