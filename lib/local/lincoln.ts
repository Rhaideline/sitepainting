import type { CityProfile, LocalPage } from './types';

/*
 * LINCOLN, MA.
 *
 * Research notes: the Lincoln town website (lincolntown.org) refused the
 * connection during research, so `permits` is intentionally empty and no
 * bylaw is stated as fact on the pages. Web search confirmed that a Lincoln
 * Historic District Commission exists and issues Certificates of
 * Appropriateness for exterior changes visible from a public way, but not
 * whether repainting needs one, so the pages tell owners to ask the town.
 * Modernist housing facts (Gropius House, 68 Baker Bridge Road, finished 1938,
 * National Historic Landmark 2000; Woods End Road group of 1938-39; more than
 * 100 custom modern homes) come from Historic New England, Harvard Magazine
 * and Boston.com coverage found in search.
 */

export const lincolnProfile: CityProfile = {
  slug: 'lincoln',
  county: 'Middlesex County',
  zips: ['01773'],
  areas: ['Lincoln Center', 'Lincoln Station', 'South Lincoln', 'Baker Bridge'],
  housing:
    'A small, wooded, mostly residential town of about 7,000 people with an unusual mix: 18th- and 19th-century farmhouses and Colonials around the center, a famous group of modernist houses that began with Walter Gropius’s own house of 1938 and the Woods End Road group of 1938-39, and mid-century and later custom homes on large lots. Reporting puts the number of custom modern houses in town above 100.',
  ground:
    'Rolling, heavily wooded land with a lot of conservation open space, ponds and wetlands. Many houses sit under tall trees, so shade, leaf litter and slow-drying siding are the usual exposure problems rather than salt air. Flat roofs, large glass walls and deep overhangs on modern houses add their own moisture and sun issues.',
  landmarks: [
    'Gropius House (68 Baker Bridge Road, National Historic Landmark)',
    'Woods End Road modernist group',
    'Lincoln Center',
    'Lincoln Station commuter rail stop',
    'Minute Man National Historical Park (Battle Road)',
    'Hanscom Field',
  ],
  roads: ['Route 2', 'Route 126 (Lincoln Road)', 'Trapelo Road', 'Baker Bridge Road', 'Sandy Pond Road'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'lincoln/interior-painting',
  title: 'Interior Painting in Lincoln, MA | Mass Painters Pro',
  description:
    'Interior painting for Lincoln, MA homes: old farmhouse plaster, modernist glass and wood, trim, and lead-safe prep before 1978. Request a free estimate.',
  h1: 'Interior Painting for Lincoln Homes',
  lede:
    'Walls, ceilings and trim in Lincoln’s farmhouses, Colonials and modernist houses, with prep matched to what each room is actually made of.',
  intro: [
    'Lincoln does not have one kind of interior. Around the center and along the older roads you find farmhouses and Colonials with plaster walls, wide boards and trim that has been painted many times over. A few miles away, on roads like Baker Bridge and Woods End, sit houses designed in the late 1930s and after by modernist architects, with flat planes, wood paneling, built-ins and walls of glass.',
    'Those two groups need different painters’ thinking. An old plaster room needs patching, sanding and the right primer. A modern room often has clear-finished wood you may not want painted at all, ceilings at odd heights and white walls that show every roller mark. This page walks through what a Lincoln homeowner should know before asking for estimates.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster Rooms in Lincoln’s Farmhouses and Colonials',
      paragraphs: [
        'Plaster on lath moves with the seasons. Hairline cracks open along the lath lines in winter when the heat is on and close up in humid weather, and older patches can sit a little proud of the wall. Rolling paint straight over that shows every ripple under a raking window light. Good prep means cutting out loose areas, setting patches, skim-coating where needed and using a primer that bonds to chalky old paint.',
        'Trim in a house that old has usually collected many coats. Doors and window casings can have softened profiles and flaking edges. Scraping to a sound edge, sanding, filling and priming each piece is what keeps the crisp lines. Ask any bidder how they handle trim separately from walls.',
        'Ceilings in big old rooms often carry stains from a past roof or chimney leak. The source must be confirmed dry first, then the stain sealed, or it will bleed through new paint within weeks.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Painting Inside a Modernist House: Four Things to Settle First',
      intro:
        'Lincoln is known for its modern houses. Interior painting in them raises questions an ordinary Colonial never does.',
      items: [
        {
          title: 'Wood you should leave alone',
          text: 'Paneling, beams and built-ins in mid-century houses were often meant to show their grain. Decide with your painter which wood gets cleaned and re-coated clear, and which gets painted. Painting over clear finish is hard to undo.',
        },
        {
          title: 'Big white walls',
          text: 'Wide, unbroken planes under strong daylight show lap marks and patching. Flat or matte finishes, careful lighting during the work and keeping a wet edge matter more than they do in a broken-up room.',
        },
        {
          title: 'Heights and spans',
          text: 'Double-height living rooms, clerestory walls and long ceiling runs mean scaffolding or tall ladders. Ask how access is planned and whether it is part of the estimate.',
        },
        {
          title: 'Original color intent',
          text: 'Some owners of landmark-quality houses want colors true to the original design. Bring any records or photos you have so the palette can be discussed from facts, not guesses.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Lead-Safe Prep for a Lincoln House Built Before 1978',
      intro:
        'A large share of the homes in town predate 1978, which is the cutoff for lead-based paint concerns. This is general guidance, not a legal opinion; confirm current rules on mass.gov and epa.gov.',
      steps: [
        {
          title: 'Find out the age of the surfaces',
          desc: 'Ask when the house was built and whether the rooms were ever stripped. Old coats can sit under newer ones.',
        },
        {
          title: 'Ask who is certified',
          desc: 'For work that disturbs paint in older housing, federal rules expect lead-safe practices. Ask the contractor to explain exactly how they follow them, and ask for documents you can verify.',
        },
        {
          title: 'Contain the room',
          desc: 'Plastic sheeting, sealed vents, covered floors and a closed door keep dust where it belongs. Children and pregnant household members should stay out.',
        },
        {
          title: 'Wet-scrape, do not dry-sand',
          desc: 'Dry sanding and heat guns spread fine dust. Wet methods and HEPA vacuums are the usual approach.',
        },
        {
          title: 'Clean to a standard',
          desc: 'Wet-wipe every flat surface and vacuum with a HEPA unit before the family moves back in.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish Where: A Lincoln Room-by-Room Guide',
      intro: 'Sheen changes how a room reads and how it ages. This is general guidance, so adjust for your own rooms.',
      columns: ['Room or surface', 'Common sheen', 'Why it works', 'Watch for'],
      rows: [
        ['Old plaster walls', 'Matte or eggshell', 'Low sheen hides small waves in the wall.', 'High gloss would exaggerate every patch.'],
        ['Farmhouse trim and doors', 'Satin or semi-gloss', 'Wipes clean and shows the crisp profile.', 'Needs sound, primed wood underneath.'],
        ['Modern white walls', 'Flat or matte', 'Reduces glare from large windows.', 'Marks easily; ask about washable options.'],
        ['Kitchens and baths', 'Eggshell or satin', 'Handles steam and splashes.', 'Ventilation matters as much as the paint.'],
        ['Ceilings', 'Flat', 'Hides roller marks and light imperfections.', 'Stains need sealing first.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Hiring a Painter in Lincoln',
      items: [
        'How will you handle plaster cracks and old patches in my house?',
        'My house was built before 1978. How do you work lead-safe, and what documents can you show?',
        'Which wood surfaces should be painted and which should stay clear-finished?',
        'How will you reach high walls and ceilings, and is that in the estimate?',
        'Will you test a sample patch of color in my own light before the full job?',
        'Who moves furniture, and how are floors and built-ins protected?',
        'What is the plan for cleanup and for fumes in a house that may be tightly sealed?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Interior Work Fits the Lincoln Calendar',
      intro: 'Inside work is less weather-bound than outside work, but the season still matters.',
      items: [
        { title: 'Winter heating season indoors', text: 'Dry heated air helps paint cure, though old plaster may show new cracks. A good time to book before spring rush.' },
        { title: 'Spring thaw and open windows', text: 'Open windows help ventilation, but humidity can slow drying in wooded, shaded rooms.' },
        { title: 'Summer with the house open', text: 'Warm, open houses dry quickly. Fine for ceilings and big rooms; avoid sticky humid days.' },
        { title: 'Rooms ready before Thanksgiving guests', text: 'Popular before the holidays. Schedule early if you want rooms ready by a particular date.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can interior walls in a Lincoln modernist house be repainted without hurting the design?',
      a: 'Usually yes, but it takes planning. Check which surfaces were meant to stay as natural wood, test colors in the room’s own light and ask whether any records of the original palette exist. A painter should be willing to sample a small area first.',
    },
    {
      q: 'Is it safe to paint over old plaster in a house from the 1800s?',
      a: 'It is a normal job, but the prep decides the result. Loose plaster should be repaired, cracks set and the surface primed with a product that bonds to old paint. If the house was built before 1978, lead-safe practices apply.',
    },
    {
      q: 'Do I have to move out while rooms are being painted?',
      a: 'Often not, though it depends on the room, the paint and how sensitive your household is to odors. Lead-safe containment in older homes is a stronger reason to keep children and pregnant family members away during prep.',
    },
    {
      q: 'Why does my paint peel in a shaded Lincoln bathroom?',
      a: 'Moisture is the usual cause. Poor ventilation, a missing fan or a hidden leak lets humidity get behind the paint. Fix the moisture source first, then prime and repaint with a product made for damp rooms.',
    },
    {
      q: 'How do I compare interior painting estimates fairly?',
      a: 'Ask each bidder to list what is included for patching, priming, trim, ceilings and coats. Estimates that look similar in total often cover very different amounts of prep, so compare the scope line by line.',
    },
  ],
  links: [
    { label: 'Exterior painting in Lincoln', href: '/lincoln/exterior-painting', note: 'Shaded wooded lots and old clapboards need a different plan outside.' },
    { label: 'Cabinet refinishing in Lincoln', href: '/lincoln/cabinet-refinishing', note: 'Kitchens often get redone together with the surrounding walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More detail on what pre-1978 houses involve.' },
    { label: 'Interior painting in Framingham', href: '/framingham/interior-painting', note: 'A larger neighbor with a different mix of housing.' },
    { label: 'Complete guide to interior painting in Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'Finishes, prep and planning in more depth.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'lincoln/exterior-painting',
  title: 'Exterior House Painting in Lincoln, MA | Mass Painters Pro',
  description:
    'Exterior painting for Lincoln, MA: shaded wooded lots, old clapboards and modern cedar and flat-roof houses. Know the season window. Free estimate.',
  h1: 'Exterior Painting for Lincoln Houses',
  lede:
    'Clapboard farmhouses, cedar-clad modern homes and everything in between, painted with the shade, moisture and freeze-thaw of a wooded New England town in mind.',
  intro: [
    'Lincoln’s exposure problem is not salt air. It is shade and moisture. Much of the town is wooded, with a lot of conservation land, ponds and wetlands, and many houses sit under tall trees that keep siding damp long after a rain. Damp wood grows mildew and holds moisture behind paint, which is why north walls and ground-level boards often fail first.',
    'The houses themselves vary widely. Older Colonials and farmhouses are usually clapboard or wood shingle. Many of the modernist houses the town is known for use vertical cedar, flat or low-slope roofs and large expanses of glass, each with its own paint and stain needs. What follows is what a homeowner should check and ask.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Exterior Paint Calendar for a Lincoln Property',
      intro: 'Paint needs dry surfaces and moderate temperatures. Lincoln’s shade pushes the usable window later in the day.',
      items: [
        { title: 'May on a shaded Lincoln wall', text: 'Wait until siding is truly dry after the thaw. Shaded walls can stay damp into May.' },
        { title: 'Sun-baked south and west faces', text: 'The most reliable window, but watch for midday sun on south and west faces drying paint too fast.' },
        { title: 'September dry spell', text: 'Often the best conditions: dry air, mild days. Plan to finish before overnight temperatures drop.' },
        { title: 'Inspection months', text: 'Not painting season outdoors. Use it to inspect, plan and book.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Tall Trees Do to a Painted House',
      paragraphs: [
        'On a wooded Lincoln lot, a house can spend most of the day in shade. Algae and mildew show up as green or black film on north and east walls, and leaves packed against the foundation hold water against the lowest boards. Washing alone does not solve it; the cause is limited sun and airflow.',
        'Practical steps include trimming branches back from the roofline, keeping beds and leaf litter off siding, fixing gutters that overflow onto walls and using a mildew-resistant coating on the shaded sides. A painter should look at these causes during the estimate, not just at the paint.',
        'Moisture also gets behind paint through failed caulk, missing flashing and open joints. Paint over these and it blisters within a season or two, which is why repair comes before color.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Lincoln and How Each Takes Paint',
      columns: ['Siding', 'Where you see it', 'Prep it needs', 'Typical issue'],
      rows: [
        ['Wood clapboard', 'Farmhouses and Colonials', 'Scrape, sand, spot-prime, caulk joints', 'Peeling at lower courses and corners'],
        ['Wood shingle', 'Older cottages and outbuildings', 'Wash, repair loose shingles, prime bare wood', 'Cupping and mildew in shade'],
        ['Vertical cedar boards', 'Many modernist houses', 'Clean, decide between stain and paint', 'Grey weathering and joints opening'],
        ['Plywood or panel siding', 'Mid-century houses', 'Check edges for swelling, seal cut edges', 'Delamination at the bottom edge'],
        ['Fiber-cement or composite', 'Newer houses and additions', 'Wash and prime as the maker advises', 'Caulk failure at butt joints'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Failure Patterns on Lincoln Exteriors',
      items: [
        { title: 'Lifting paint on the lowest boards', text: 'Splashback and leaf litter keep the lowest boards wet. The paint lifts in sheets. Fix the grade and gutters, then repaint.' },
        { title: 'Flat-roof edges and parapets', text: 'On modern houses, water sits at roof edges and stains the wall below. Paint cannot repair a drainage problem, so roofing comes first.' },
        { title: 'Large window frames', text: 'Wide wood frames around big glass take sun and moisture on both faces. Joints open and paint cracks at the corners.' },
        { title: 'Mildew on north walls', text: 'It looks like dirt but returns until light and airflow improve and a mildew-resistant coating is used.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Quote in Lincoln',
      items: [
        'Is my house before 1978, and how will lead-safe practices be followed during scraping?',
        'How much of the quote is repair, and how are rotted boards handled?',
        'How is mildew on shaded walls treated before priming?',
        'Is the property in a local historic district, and have I asked the town whether a repaint needs approval?',
        'Which coats go on, and is bare wood spot-primed first?',
        'How are plants, windows and walks protected?',
        'What happens if rain interrupts the schedule?',
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Walkaround to Final Touch-Up',
      steps: [
        { title: 'Inspect in dry weather', desc: 'Walk every wall, look at corners, sills and the lowest boards, and press suspect wood with a screwdriver tip.' },
        { title: 'Repair before paint', desc: 'Replace soft wood, reset loose shingles, fix gutters and renew caulk.' },
        { title: 'Wash and treat', desc: 'Remove mildew and chalk. Let the house dry fully.' },
        { title: 'Scrape, sand and prime', desc: 'Bare wood gets primer; sound old paint is feathered smooth.' },
        { title: 'Apply the finish coats', desc: 'Two coats on most surfaces, brushed and back-rolled as the siding demands.' },
        { title: 'Walk it together', desc: 'Check trim lines and touch up before the staging comes down.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need approval from the town to repaint my Lincoln house a new color?',
      a: 'It depends on the property. Lincoln has a Historic District Commission that reviews exterior changes visible from a public way, and some districts regulate color while others do not. Ask the Building Department or the commission before you pick a new color if your house is old or near the center.',
    },
    {
      q: 'Should my modern cedar house be stained or painted?',
      a: 'Both can work. Stain keeps the grain and is easier to refresh, while paint gives more color choice and a thicker film. The right choice depends on the condition of the wood and the look the house was designed for.',
    },
    {
      q: 'How often does a shaded house need repainting?',
      a: 'There is no fixed number. Shaded and damp walls usually need attention sooner than sunny ones, and good prep and fixing moisture sources can extend the life of the coat. A yearly walk-around catches problems early.',
    },
    {
      q: 'Is the green film on my north wall harmful?',
      a: 'It is usually mildew or algae. It stains and can hold moisture against the wood, so it is worth cleaning and treating. Long-term, more light and airflow help most.',
    },
    {
      q: 'What time of year is best to paint a house exterior in Lincoln?',
      a: 'Late spring through early fall, once siding is dry and temperatures are moderate. Early fall often offers the most stable weather, but good painters book up, so ask early.',
    },
  ],
  links: [
    { label: 'Interior painting in Lincoln', href: '/lincoln/interior-painting', note: 'Plaster, trim and modernist rooms inside the same houses.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How coatings handle freeze-thaw and moisture.' },
    { label: 'Exterior painting in Sudbury', href: '/sudbury/exterior-painting', note: 'A nearby wooded town with a similar mix of older housing.' },
    { label: 'Lincoln painting overview', href: '/lincoln', note: 'All four services in one place.' },
  ],
};


/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'lincoln/cabinet-refinishing',
  title: 'Kitchen Cabinet Refinishing in Lincoln, MA',
  description:
    'Cabinet refinishing for Lincoln, MA kitchens: farmhouse additions, mid-century built-ins and custom modern cabinetry. Refinish or replace? Get an estimate.',
  h1: 'Cabinet Refinishing for Lincoln Kitchens',
  lede:
    'Painted and refinished cabinet doors, frames and built-ins for Lincoln’s old farmhouse kitchens, mid-century galleys and custom modern interiors.',
  intro: [
    'A Lincoln kitchen can be almost anything. In a farmhouse or Colonial near the center it may be a later addition grafted onto a 1700s or 1800s core, with stock cabinets from the 1980s or 1990s. In a mid-century or modernist house it may be a galley with flat-panel wood doors and built-ins designed along with the rest of the house. Each calls for a different decision.',
    'Refinishing means cleaning, sanding or de-glossing, priming and applying a durable finish to the cabinets you already have. Done well it changes a kitchen without demolition. Whether it is the right move depends on the construction of the boxes, the condition of the doors and what the house is.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Three Lincoln Kitchens and What Each Usually Needs',
      items: [
        { title: 'The farmhouse kitchen addition', text: 'Often builder-grade oak or maple doors from a later remodel. The boxes may be solid, so refinishing the doors and frames can modernize the room without new layouts.' },
        { title: 'The mid-century galley', text: 'Flat-panel doors, simple pulls and sometimes plywood boxes. These respond well to a smooth, low-sheen finish, but some owners prefer to keep the original wood look.' },
        { title: 'The custom modern kitchen', text: 'Cabinetry built with the house, in veneer or solid wood with precise reveals. Handle with care: ask whether touching up or re-coating clear is better than painting.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Moves Through Your Lincoln Kitchen',
      intro: 'A typical order of work. Details vary with the cabinets and the finish chosen.',
      steps: [
        { title: 'Inventory and label', desc: 'Doors, drawer fronts and hinges are numbered so everything goes back where it came from.' },
        { title: 'Degrease and sand', desc: 'Years of cooking residue stop paint from bonding. Surfaces are cleaned and scuff-sanded.' },
        { title: 'Repair and fill', desc: 'Dings, old hardware holes and open grain are filled where the design calls for a smooth finish.' },
        { title: 'Prime for adhesion', desc: 'A bonding primer matters most on glossy factory finishes and on wood that bleeds tannins.' },
        { title: 'Finish in thin coats', desc: 'Sprayed or carefully brushed coats with drying time between them build a hard surface.' },
        { title: 'Reinstall and adjust', desc: 'Doors are rehung, aligned and checked for clearance before the kitchen is handed back.' },
        { title: 'Plan the first weeks of use', desc: 'New finishes keep hardening after they feel dry. Go easy with heavy pots, adhesive hooks and harsh cleaners at first.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Deciding in a Lincoln Kitchen',
      columns: ['Option', 'Best when', 'Limits', 'Disruption'],
      rows: [
        ['Refinish', 'Boxes are sound and the layout works', 'Does not change door style or storage', 'Low; kitchen stays mostly intact'],
        ['Reface', 'You want new door styles on sound boxes', 'Still uses the existing box sizes', 'Moderate'],
        ['Replace', 'Layout is wrong or boxes are failing', 'Highest cost and longest wait', 'High; demolition and rebuild'],
        ['Refinish clear', 'Original wood is the point of the design', 'Cannot hide damage as paint can', 'Low to moderate'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Matching Cabinet Color to an Old Lincoln House',
      paragraphs: [
        'In an older house, kitchen cabinets are the largest block of color you will look at every day. Warm whites, soft greens and grays have long histories in New England kitchens. The right choice depends on the light, which in a wooded town like Lincoln can be dim and green-tinted under tall trees.',
        'Test samples on a door, not a card, and look at them morning and evening. A color that looks crisp in a showroom can read cold or muddy in a shaded kitchen.',
        'Hardware is the other half of the look. Old holes may need filling and new pulls must line up. Decide on hardware before painting so holes are filled once.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Refinish Cabinets in Lincoln',
      items: [
        'Are the boxes solid, or is the particleboard swelling near the sink?',
        'Do I want a painted look, or should original wood stay visible?',
        'Is the finish sprayed, brushed or both, and where does it happen?',
        'What primer is used over my current finish?',
        'How long until doors can be closed without sticking?',
        'Is the house pre-1978, and are old paint layers on trim involved?',
        'Where do doors go during the work, and how is the kitchen sealed from dust?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Lincoln Weather',
      items: [
        { title: 'Heavy air on August cabinet days', text: 'Slow drying can leave finishes tacky. Dehumidifiers and good airflow help.' },
        { title: 'Dry winter air', text: 'Finishes cure well, but ventilation is harder with windows shut.' },
        { title: 'Spring mud season', text: 'Doors painted off-site avoid tracked-in dirt, but humidity swings still matter.' },
        { title: 'Cabinets done before holiday cooking', text: 'Plan so the kitchen is usable before big gatherings and give finishes time to harden.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the cabinets in a Lincoln modernist house be painted?',
      a: 'They can, but it deserves thought. Some were designed to show wood grain and painting is hard to reverse. Ask whether a clear re-coat or careful touch-up would serve you better before choosing paint.',
    },
    {
      q: 'How do I know if my old kitchen cabinets are worth refinishing?',
      a: 'Check the boxes. Solid frames and sturdy drawers are usually worth refinishing. Swollen particleboard, broken drawer slides and a layout you dislike point toward replacement.',
    },
    {
      q: 'Do refinished kitchen cabinets in Lincoln hold up to daily use?',
      a: 'Any finish can chip at edges and handles with heavy use. Good prep, bonding primer and hardened coats reduce it, and touch-ups are part of normal care.',
    },
    {
      q: 'Can I keep using my kitchen while cabinets are refinished?',
      a: 'Usually the kitchen is limited for several days because doors come off and finishes need drying time. Plan temporary meals and ask how the work is staged.',
    },
    {
      q: 'Do old paint layers on a 1950s cabinet matter?',
      a: 'They can. In a house built before 1978, earlier coats may contain lead, so sanding needs lead-safe methods. Ask a painter how they handle that.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller look at the refinish-or-replace decision.' },
    { label: 'Interior painting in Lincoln', href: '/lincoln/interior-painting', note: 'Walls and trim around the new cabinets.' },
    { label: 'Cabinet refinishing in Natick', href: '/natick/cabinet-refinishing', note: 'A nearby town with more postwar kitchens.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos of your kitchen through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'lincoln/commercial-painting',
  title: 'Commercial Painting in Lincoln, MA | Offices & Shops',
  description:
    'Commercial painting in Lincoln, MA: small shops, offices, institutions and farm buildings, scheduled around occupied spaces. Free estimate online.',
  h1: 'Commercial Painting in Lincoln, Massachusetts',
  lede:
    'Painting for small businesses, offices, institutional buildings and agricultural structures in a town where commercial space is limited and neighbors notice.',
  intro: [
    'Lincoln is not a town of big commercial strips. Business here is small and spread out: shops and services near Lincoln Center and the Lincoln Station area, offices tucked into converted buildings, and institutional and agricultural properties on the town’s wooded roads. Nearby Hanscom Field also draws aviation and office activity across town lines.',
    'That shapes commercial painting. Buildings are often older, smaller and shared with neighbors, tenants or visitors who keep using them during the work. A good plan treats scheduling, access and cleanup as part of the painting, not extras.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scope Questions for a Lincoln Commercial Property',
      intro: 'Settle these with any contractor before the estimate.',
      items: [
        'Is the space occupied during work, and which hours are available?',
        'Which surfaces are included: walls, ceilings, doors, frames, exterior trim?',
        'Is any building older than 1978, and does that affect trim and doors?',
        'Does the landlord, tenant or town need to approve colors or signage areas?',
        'How are customers or visitors routed around wet paint?',
        'What happens with furniture, displays and equipment?',
        'Who signs off on completion?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Small-Town Commercial Space Brings Its Own Constraints',
      paragraphs: [
        'In a small business district, one painted storefront affects a whole streetscape. Neighbors, landlords and visitors see the work, so tidy staging, protected walkways and prompt cleanup matter more than they do in a large complex.',
        'Many commercial buildings here are converted houses, barns or older institutional structures. They bring plaster, old trim and sometimes lead-containing paint, so the same prep rules as older homes apply to many projects.',
        'Parking and access can be tight. Ask how materials and ladders will be staged without blocking entrances, and where lifts or scaffolding will stand.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Hanscom Field Traffic, Route 2 Commuters and Your Storefront',
      paragraphs: [
        'Most people see a Lincoln business from a car. Route 2 and Route 126 carry commuters through town, and Lincoln Station draws rail riders on foot, so entrances, doors and signage areas are the surfaces visitors judge first. Durable exterior trim paint on doors and frames matters more than a perfect color on a back wall.',
        'Because many properties are small and owner-managed, decisions are usually made quickly by one person. That is an advantage: a clear written scope, a start date and a named person who approves color samples keep a small job from dragging.',
        'If your building is shared, ask whether the lease assigns exterior painting to the landlord. Many small-town leases do, and your contractor can coordinate with the owner instead of duplicating work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Working Business Without Stopping It',
      steps: [
        { title: 'Walk the site with the manager', desc: 'Identify rooms in use, quiet hours and areas that cannot close.' },
        { title: 'Phase the work', desc: 'Break the building into zones so a few rooms are down at a time.' },
        { title: 'Protect and contain', desc: 'Cover floors and fixtures, seal dust from open areas and mark wet surfaces.' },
        { title: 'Work after hours when needed', desc: 'Evenings or weekends reduce disruption, with ventilation planned for the next morning.' },
        { title: 'Inspect each zone', desc: 'Hand zones back one by one with touch-ups before moving on.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Lincoln',
      items: [
        { title: 'Converted houses and barns', text: 'Mixed surfaces, older paint and low ceilings. Prep matters more than square footage.' },
        { title: 'Small retail and service space', text: 'Short work windows. Durable, washable finishes on high-touch walls and doors.' },
        { title: 'Offices and studios', text: 'Quiet, clean work with limited odor. Ceilings and conference rooms often come first.' },
        { title: 'Farm and institutional buildings', text: 'Large exteriors, weathered wood and seasonal schedules around events and animals.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Lincoln Business Interiors',
      columns: ['Area', 'Finish', 'Reason', 'Note'],
      rows: [
        ['Reception and offices', 'Eggshell', 'Cleans easily with a soft look', 'Good for repeat touch-ups'],
        ['Hallways and entries', 'Satin', 'Takes scuffs and cleaning', 'Corner guards help'],
        ['Restrooms and kitchens', 'Semi-gloss', 'Handles moisture and wiping', 'Check ventilation'],
        ['Ceilings', 'Flat', 'Hides imperfections', 'Seal stains first'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Commercial Work Through a Lincoln Year',
      items: [
        { title: 'January and February slow weeks', text: 'Good for interior work when business is slower.' },
        { title: 'Spring openings', text: 'Exterior trim and signage areas before busy months.' },
        { title: 'Summer outdoor work', text: 'Best weather for large exteriors, with hot-day timing in mind.' },
        { title: 'Year-end deadline push', text: 'Finish before year-end events and deadlines.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Lincoln business stay open while the space is painted?',
      a: 'Often yes, if the work is phased by zone and done in quiet hours. Ask how fumes, dust and wet-paint areas will be handled for customers.',
    },
    {
      q: 'Do commercial buildings in Lincoln have lead paint concerns?',
      a: 'Older converted houses and institutional buildings can. If a building predates 1978, ask how disturbed paint is handled before sanding or scraping begins.',
    },
    {
      q: 'Who approves exterior colors on a commercial property?',
      a: 'Usually the owner or landlord, and sometimes the town if the property is in a historic district. Check with the Building Department before choosing new colors.',
    },
    {
      q: 'What belongs on a written painting scope for a Lincoln shop or office?',
      a: 'Surfaces covered, number of coats, prep, protection, schedule and cleanup. Compare line by line, because totals can hide very different scopes.',
    },
    {
      q: 'How do I plan painting for a seasonal farm or event property?',
      a: 'Work around the busiest periods and keep exterior jobs to dry weather. Agree early on timing, access and animal or visitor safety.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling in more depth.' },
    { label: 'Exterior painting in Lincoln', href: '/lincoln/exterior-painting', note: 'Older wood buildings and wooded sites.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'A larger commercial market nearby.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'lincoln',
  title: 'Painting Contractor in Lincoln, MA | Mass Painters Pro',
  description:
    'Painting in Lincoln, MA: interior, exterior, cabinet refinishing and commercial work for farmhouses, modernist homes and small businesses. Free estimate.',
  h1: 'Painting Services in Lincoln, Massachusetts',
  lede:
    'A guide to painting in a wooded Middlesex County town of old farmhouses, famous modernist houses and quiet roads.',
  intro: [
    'Lincoln, in Middlesex County, is a small town of about 7,000 people with a great deal of conservation land. Houses sit on large wooded lots, and the building stock ranges from farmhouses and Colonials to the modernist houses that made the town known, beginning with the Gropius House of 1938 at 68 Baker Bridge Road and the Woods End Road group.',
    'Mass Painters Pro serves Massachusetts and offers four services here: interior painting, exterior painting, cabinet refinishing and commercial painting. Requests start with the free estimate form on the site. This page explains how each one fits Lincoln’s houses and where to read more.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Makes Painting in Lincoln Different',
      paragraphs: [
        'Two things set Lincoln apart. The first is the mix of houses. A single street can hold an eighteenth-century farmhouse and a flat-roofed modern house by a noted architect, and they need nothing like the same treatment. The second is the setting: shade, ponds and wetlands keep many houses damp, so moisture is a bigger concern than salt or heavy industrial air.',
        'The practical result is that estimates should start with looking at the house, not with a price per square foot. Age, siding, trees and original design all change the scope.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Seen Through Lincoln’s Houses',
      items: [
        { title: 'Inside: plaster, wood and white walls', text: 'Plaster and trim in older homes, wood and big white walls in modern ones. Lead-safe prep before 1978. See the interior page for details.' },
        { title: 'Outside: shade and damp clapboard', text: 'Shade, mildew and moisture on clapboard, shingle and cedar. See the exterior page for the season window.' },
        { title: 'Kitchens: three eras of cabinetry', text: 'Farmhouse additions, mid-century galleys and custom cabinetry. See the cabinet page for refinish-or-replace thinking.' },
        { title: 'Business: small shops and farm buildings', text: 'Small shops, offices, converted buildings and farm or institutional property. See the commercial page.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Lincoln House Types and the Painting Questions They Raise',
      columns: ['House type', 'Interior question', 'Exterior question', 'Extra thing to know'],
      rows: [
        ['Farmhouse or Colonial', 'Plaster repair and trim prep', 'Clapboard scraping and caulk', 'Likely pre-1978, so lead-safe work'],
        ['Modernist house', 'Keep wood clear or paint it', 'Cedar stain versus paint', 'Original design intent may matter'],
        ['Mid-century ranch or split', 'Paneling and flat walls', 'Panel siding edges', 'Check for earlier paint layers'],
        ['Newer custom home', 'Large rooms and high ceilings', 'Fiber-cement or composite', 'Access and staging cost more'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Lincoln by Its Roads and Villages',
      paragraphs: [
        'Lincoln Center holds much of the oldest housing and the town’s civic buildings. Lincoln Station, near the commuter rail stop, is where small businesses and apartments gather. South Lincoln and the Baker Bridge area lean toward wooded residential lots, with the Gropius House as the best-known address. Route 2 and Route 126 tie the town to its neighbors, and Minute Man National Historical Park runs along its northern side.',
        'Why does that matter for paint? Because location predicts conditions. A house deep in the woods fights shade and damp, a roadside property takes dust and splash from traffic, and a commercial space near the station needs durable, washable surfaces. Mention your area of town when you request an estimate.',
        'Neighbors are close in a different way here: lots are large, but the community is small and design-conscious. Many owners care about keeping a house looking like itself, which is a good starting point for any color or material decision.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting Started With a Lincoln Painting Project',
      steps: [
        { title: 'Decide what the job really is', desc: 'Repainting, repair plus paint, or a change of look each have different scopes.' },
        { title: 'Gather facts', desc: 'House age, siding, photos and any town questions such as historic district review.' },
        { title: 'Request an estimate', desc: 'Use the form on the site and describe the rooms, surfaces and timing.' },
        { title: 'Compare scopes', desc: 'Line up prep, coats and cleanup, not only totals.' },
        { title: 'Plan the season', desc: 'Outside work waits for dry weather; inside work is flexible.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Lincoln',
      items: [
        { title: 'Cold months at the drawing board', text: 'Inspect, choose colors and book interior work.' },
        { title: 'Waiting for Lincoln siding to dry', text: 'Wait for siding to dry, then start repairs.' },
        { title: 'Summer and early autumn exteriors', text: 'The main window for outside painting in shade-heavy yards.' },
        { title: 'Late-year interiors', text: 'Good time for rooms and cabinets before the holidays.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Lincoln Owners Should Ask Any Painter',
      items: [
        'How do you prepare older plaster, wood and trim?',
        'How do you follow lead-safe practices in a house built before 1978?',
        'Have I checked with the town about historic district review?',
        'How do you handle moisture and mildew on shaded walls?',
        'Do you advise on keeping original wood in a modern house?',
        'What is covered in cleanup and protection?',
        'What exactly is in the written scope?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Lincoln, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with details for Lincoln’s houses and buildings.',
    },
    {
      q: 'How do I get an estimate for painting in Lincoln?',
      a: 'Use the free estimate form on the site. Describe the surfaces, the age of the house and your timing, and add photos if you can.',
    },
    {
      q: 'Is a historic district likely to affect my paint job in Lincoln?',
      a: 'Possibly. The town has a Historic District Commission that reviews exterior changes visible from a public way. Ask the Building Department whether your address is covered and whether a repaint needs approval.',
    },
    {
      q: 'Do Lincoln’s modern houses need special painting care?',
      a: 'Often. Wood may be meant to stay natural, glass walls show every flaw and original colors may matter. Discuss these before choosing a scope.',
    },
    {
      q: 'Should I do the exterior or the interior first?',
      a: 'If the exterior has moisture damage, address it first so water does not harm new interior paint. Otherwise follow the season: outside in dry months, inside whenever suits you.',
    },
  ],
  links: [
    { label: 'Interior painting in Lincoln', href: '/lincoln/interior-painting', note: 'Plaster, trim and modernist rooms.' },
    { label: 'Exterior painting in Lincoln', href: '/lincoln/exterior-painting', note: 'Shade, moisture and siding types.' },
    { label: 'Cabinet refinishing in Lincoln', href: '/lincoln/cabinet-refinishing', note: 'Refinish or replace.' },
    { label: 'Commercial painting in Lincoln', href: '/lincoln/commercial-painting', note: 'Small business and institutional space.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};

export const lincolnPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const lincolnHub: LocalPage = hub;
