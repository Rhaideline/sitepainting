import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * NEEDHAM, MA — local content.
 *
 * Sources actually opened for this file:
 *  - EPA Renovation, Repair and Painting program page (epa.gov), read Dec 2026
 *  - Wikipedia "Needham, Massachusetts": ZIP codes, Charles River boundaries,
 *    elevations, Needham Heights / Charles River Village history, rail stops
 *  - NeighborhoodScout Needham real-estate page (2023 housing-age shares, via search result)
 *  - Town of Needham single-parcel historic district study (search result summary:
 *    no local historic districts of any size; two National Register districts)
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to perform work that disturbs paint in housing built before 1978 must be certified in lead-safe work practices, and that includes sole proprietorships.',
    'The rule also covers child-occupied facilities such as childcare centers and preschools built before 1978.',
    'EPA says the rule generally does not apply to homeowners doing their own work in their own pre-1978 home, but it does apply to rentals and to flippers.',
    'Massachusetts is listed among the states authorized to run its own version of the program, so ask any painter which certification they hold.',
  ],
};

const RRP_INT: PermitFact = {
  authority: 'EPA RRP Rule: interior work',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'For a paid interior job in a house built before 1978, EPA expects the firm doing the sanding, scraping or demolition prep to hold lead-safe certification.',
    'Sole proprietors are not excused, so a one-person painter needs the same credential as a larger company.',
    'If you are the owner and you do the work yourself in your own home, EPA says the rule generally does not reach you.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: 'EPA RRP Rule: exterior work',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'EPA’s program page says that disturbing painted surfaces on pre-1978 housing for pay requires certification in lead-safe work practices.',
    'Exterior clapboard, trim and porch scraping counts as disturbing paint, which is why wet scraping and ground covers are part of the plan on older houses.',
    'Rental owners and house flippers are covered by the rule even when they hire no outside firm.',
  ],
};

const RRP_CAB: PermitFact = {
  authority: 'EPA RRP Rule: cabinet sanding',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'The federal rule is about work that disturbs paint in homes built before 1978, so sanding old cabinet finishes is within its reach.',
    'Certified firms follow containment and cleanup steps meant to keep dust from settling in a kitchen where food is prepared.',
    'Massachusetts runs its own authorized version of the program, per EPA’s page, so ask which certification your contractor holds.',
  ],
};

const RRP_COM: PermitFact = {
  authority: 'EPA RRP Rule: older commercial and childcare spaces',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'EPA’s rule names child-occupied facilities, including childcare centers and preschools built before 1978, alongside houses.',
    'A converted older building with a tutoring center or daycare tenant can therefore trigger it even though the rest of the building is commercial.',
    'The certification requirement applies to every paid firm, including sole proprietorships.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'EPA lead-safe rule, town overview',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'EPA says anyone paid to disturb paint in pre-1978 housing must be certified in lead-safe practices.',
    'The agency lists Massachusetts among authorized states that run their own programs.',
  ],
};

export const needhamProfile: CityProfile = {
  slug: 'needham',
  county: 'Norfolk County',
  zips: ['02492 (Needham)', '02494 (Needham Heights)'],
  areas: ['Needham Heights', 'Needham Center', 'Needham Junction', 'Hersey', 'Charles River Village', 'Birds Hill'],
  housing:
    'About 77% of Needham’s housing units are single-family detached. NeighborhoodScout’s 2023 figures put roughly 37% of homes in the 1940 to 1969 band, about 19% before 1939, around 21% from 1970 to 1999 and close to 23% from 2000 on. The newest share is mostly teardown replacements, and the town has regulated large new houses for years, so it is common to find a 1950s cape next to a brand-new colonial.',
  ground:
    'The Charles River forms nearly all of the southern and northeastern town line. Land climbs from about 85 feet above sea level at Rosemary Meadows to roughly 180 feet at Needham Square and 300 feet at Birds Hill, so low riverside streets and the hilltop streets see different moisture and wind.',
  landmarks: [
    'Needham Town Hall (dedicated 1903) and the Needham Town Hall Historic District on Great Plain Avenue',
    'Cutler Park along the Charles River',
    'Rosemary Lake, former mill site in Needham Heights',
    'Charles River Village, site of the 1891 Walker-Gordon dairy plant',
    'Birds Hill',
  ],
  roads: ['Route 135', 'I-95 / Route 128', 'Great Plain Avenue'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'needham/interior-painting',
  title: 'Interior Painting in Needham, MA: Capes to Colonials',
  description:
    'Interior painting for Needham MA homes: mid-century capes, pre-1939 houses and new builds. Lead-safe prep, trim work and a free online estimate.',
  h1: 'Interior Painting for Needham Homes',
  lede:
    'Walls, ceilings and trim for the 1950s capes, prewar colonials and teardown replacements that sit side by side in Needham.',
  intro: [
    'Needham is mostly single-family houses: roughly three of every four housing units are detached homes. What makes the interiors interesting is the spread of ages on a single street. By NeighborhoodScout’s 2023 numbers, about 37% of the town’s homes date from 1940 to 1969 and about 19% from before 1939, with the remainder split between 1970 to 1999 and the 2000s. A painter walking into a Needham living room might be facing 1955 plaster, a 1990 drywall addition or a new open-plan kitchen in the same afternoon.',
    'That mix is the point of this page. Interior painting in town is rarely one uniform job. It is a series of decisions about what is under the old finish, how much repair the walls need first, and how to blend a freshly built great room with an older hall and staircase. Below is how those decisions usually play out, and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Ages of Wall Under One Needham Roof',
      paragraphs: [
        'Houses from before the war, usually have plaster over wood lath. Plaster develops hairline cracks along door heads and where the house has moved over decades, and years of paint can fill the profile of the trim until the edges look soft. Those surfaces need scraping, patching and a bonding primer before color.',
        'The mid-century cape and ranch, the biggest age group in town, tends to carry plaster or early gypsum board, narrow hallways and lots of small rooms with their own doors and trim. Cutting in around six-panel doors, picture-rail style molding and built-in cabinets is slow work, and it explains why a small house can take longer than its square footage suggests.',
        'Newer houses and additions bring smooth drywall, tall ceilings and big wall planes where roller marks, flashing and sheen differences show up under raking light. The prep there is about taping joints cleanly, spot-priming patches so they do not flash, and choosing a finish that hides imperfections rather than highlighting them.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Needham Interiors',
      intro:
        'A large part of Needham’s housing was built before lead paint was banned from homes in 1978. That changes how sanding and demolition prep should be done.',
      permit: RRP_INT,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Order of Work in an Occupied House',
      intro: 'Most Needham households stay in the house during painting, so the sequence matters.',
      steps: [
        {
          title: 'Walk-through with a repair list',
          desc: 'Every crack, nail pop, water stain and loose trim joint gets noted before pricing, so repairs are part of the scope and not a surprise later.',
        },
        {
          title: 'Move, cover, mask',
          desc: 'Furniture is gathered to the room center, floors are covered with taped paper or drop cloths, and outlets, fixtures and hardware are protected or removed.',
        },
        {
          title: 'Patch, sand and spot-prime',
          desc: 'Fill, sand smooth, wipe off dust and prime the repairs. In pre-1978 rooms, this is the stage that uses lead-safe containment and wet methods.',
        },
        {
          title: 'Ceilings first, then walls',
          desc: 'Working top-down keeps drips and spatter off finished surfaces. Two coats are normal when changing color.',
        },
        {
          title: 'Trim, doors and windows last',
          desc: 'Semi-gloss or satin on trim goes on after walls so edges are crisp. Doors are left open or propped until tacky-dry to avoid sticking.',
        },
        {
          title: 'Final inspection with you',
          desc: 'Walk each room in daylight and again with the lights on, mark touch-ups, and put the room back together.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Needham Rooms That Need Extra Thought',
      intro: 'A few spaces in local houses cause most of the surprises.',
      items: [
        {
          title: 'Stairwells in tall colonials',
          text: 'Two-story stair halls need scaffolding or a ladder platform and a plan for reaching the high wall by the landing. They are also where a different crew member should do the cut-in, not a homeowner on a step stool.',
        },
        {
          title: 'Finished basements near the river',
          text: 'Homes close to the Charles River corridor sometimes have damp lower levels. Paint will not fix moisture; the cause has to be found first, then a mildew-resistant primer can go on dry masonry or drywall.',
        },
        {
          title: 'Windowless baths and steamed ceilings',
          text: 'Steam is the usual reason for peeling ceilings. A moisture-rated finish and a working fan matter more than the color.',
        },
        {
          title: 'Kitchen-to-family-room additions',
          text: 'Old and new walls meet at a seam. Painting both the same color and sheen without a visible joint often means skim coating or priming the transition.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen by Room',
      columns: ['Room', 'Sheen to consider', 'Why it fits'],
      rows: [
        ['Hallways and stairs', 'Eggshell or satin', 'Wipes clean after backpacks and hands; hides some wall waviness.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides small drywall flaws.'],
        ['Kids’ rooms', 'Satin', 'Scrubbable without the shine of semi-gloss.'],
        ['Trim and doors', 'Semi-gloss', 'Hard, cleanable edge that stands apart from the walls.'],
        ['Baths', 'Satin or semi-gloss', 'Handles steam and splashes better than flat.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Before Hiring for a Needham Interior',
      items: [
        'Was my house built before 1978, and how will the crew handle lead-safe prep?',
        'Are plaster repairs, skim coats and trim caulking in the quote?',
        'How many coats are planned, and is primer separate from them?',
        'How will furniture and floors be protected through the job?',
        'Can the work be staged room by room so we can live in the house?',
        'Who touches up after the final walk-through?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Needham house is a 1950s cape. Is lead paint a worry for interior repainting?',
      a: 'Any house built before 1978 may have lead in older layers of paint. EPA’s rule says people paid to disturb paint in those homes must be certified in lead-safe practices. If your cape has original trim that has been painted many times, ask the painter how they will contain dust when scraping or sanding.',
    },
    {
      q: 'Can you paint around furniture while we live here?',
      a: 'Painters generally work room by room, moving furniture toward the center and covering it. It helps to clear closets, shelves and walls ahead of time, and to pick which rooms you can empty first.',
    },
    {
      q: 'How do I match the color of an old wall that has faded?',
      a: 'A paint store can scan a chip from the wall, but faded paint rarely matches fresh paint exactly. For a single wall, painting the entire wall corner to corner is usually safer than spot touch-ups.',
    },
    {
      q: 'What is the best time of year to repaint a Needham interior?',
      a: 'Any time works because the work is indoors, but open windows speed drying and help with odor in spring and fall. Winter heating dries walls quickly; summer humidity can slow latex curing.',
    },
    {
      q: 'Do new-construction Needham homes need repainting soon after the builder’s paint?',
      a: 'Builder paint is often a single spray coat in a flat finish chosen for speed. Many owners repaint high-traffic areas and trim for durability within the first few years.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Needham',
      href: '/needham/exterior-painting',
      note: 'Siding, trim and the river-valley weather that shapes the outside of the house.',
    },
    {
      label: 'Cabinet refinishing in Needham',
      href: '/needham/cabinet-refinishing',
      note: 'Often done alongside a kitchen repaint.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading for pre-1978 houses.',
    },
    {
      label: 'Interior painting in Wellesley',
      href: '/wellesley/interior-painting',
      note: 'The neighboring town to the northwest.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'needham/exterior-painting',
  title: 'Exterior House Painting in Needham, MA',
  description:
    'Exterior painting in Needham MA: prep, siding and trim for hilltop and Charles River streets, lead-safe scraping on older homes. Free online estimate.',
  h1: 'Exterior Painting for Needham Houses',
  lede:
    'Siding, trim, doors and decks painted for a town that runs from river meadow to a 300-foot hill.',
  intro: [
    'The Charles River forms nearly all of Needham’s southern and northeastern boundary, and the ground rises from about 85 feet above sea level at Rosemary Meadows to around 180 feet at Needham Square and 300 feet at Birds Hill. For a painter that is a useful map. A house on a low street near the river corridor sits in damper air and holds morning dew longer. A house on the hilltop takes more wind and sun on exposed faces. Both then go through the same Massachusetts freeze-thaw winters.',
    'Needham also has a lot of paint that has been there a while. Roughly 56% of homes date from before 1970 by NeighborhoodScout’s estimate, so many exteriors carry several old coats, some of them lead-based. This page covers how exterior work is prepared and sequenced here, the weather and siding issues that matter, and what to look at on your own house before asking for estimates.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Needham Weather Wears Paint Down',
      intro: 'Four patterns show up on local exteriors.',
      items: [
        {
          title: 'North walls that never dry',
          text: 'Faces shaded by trees or neighboring houses stay damp, and mildew and algae show up as gray or green streaking. Washing and a mildew-treating step belong before primer.',
        },
        {
          title: 'South and west blistering',
          text: 'Direct afternoon sun bakes dark colors and can open blisters if the siding was damp when painted. Light colors and cured wood help.',
        },
        {
          title: 'Ice wedging at corner boards',
          text: 'Water gets into cracks at corner boards, window casings and butt joints, freezes, and pries the paint film away. Caulk and flashing repairs last longer than extra paint.',
        },
        {
          title: 'Bottom-course rot',
          text: 'Siding near the ground and behind shrubs wicks moisture. Replace boards that are soft to a screwdriver before painting; paint will not hold on rot.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Needham Exterior',
      intro:
        'Exterior scraping and sanding on older houses is where the most lead dust is created, so the rule below applies directly to this job.',
      permit: RRP_EXT,
    },
    {
      kind: 'compare',
      heading: 'Needham Siding Types and What Each Needs',
      intro: 'Houses here are mostly single-family, with a mix of older wood and later materials.',
      columns: ['Siding', 'Typical condition', 'Prep that matters'],
      rows: [
        ['Wood clapboard', 'Many coats, possible cracking at lap lines', 'Scrape loose paint, sand edges, prime bare wood, caulk joints.'],
        ['Wood shingles', 'Weathered, absorbent', 'Back-priming and a coating that breathes; take care with paint that fills the gaps between shingles.'],
        ['Vinyl or aluminum', 'Chalky or faded color', 'Wash, then use a paint made for the substrate; some colors absorb heat and can warp vinyl.'],
        ['Fiber-cement or composite', 'Newer houses and additions', 'Often factory-primed; cut ends need priming and caulk at joints.'],
        ['Brick or stucco accents', 'Chimneys, foundations, porch bases', 'Let masonry dry fully and use masonry primer.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Season Windows for Painting a Needham Exterior',
      intro: 'Paint needs dry surfaces and moderate temperatures to cure.',
      items: [
        {
          title: 'May into early June',
          text: 'After the wood dries out from winter and before summer heat. Good time for scraping and priming.',
        },
        {
          title: 'July heat and long days',
          text: 'Longest daylight, but follow the sun around the house so you are not painting hot surfaces and avoid days with afternoon thunderstorms.',
        },
        {
          title: 'September and early October',
          text: 'Cooler, drier air and stable temperatures. Watch for heavy morning dew near the Charles River low spots.',
        },
        {
          title: 'Dead of winter on the Charles',
          text: 'Not for exterior paint on most products because surfaces and air must stay above the minimum on the label. Use the season for planning, color choices and booking.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on an Older Needham House',
      steps: [
        {
          title: 'Inspect and mark',
          desc: 'Walk the house with a screwdriver and tape, flagging rot, failed caulk, loose trim, open joints and areas of peeling.',
        },
        {
          title: 'Protect landscaping and set up containment',
          desc: 'Drop cloths under the work area and plastic ground covers where lead-safe practices apply. Shrubs are tied back, not trimmed away.',
        },
        {
          title: 'Wash and scrape',
          desc: 'Remove dirt, chalk and mildew, then scrape only what is loose, using wet methods or vacuum-attached tools on older paint.',
        },
        {
          title: 'Repair carpentry and caulk',
          desc: 'Replace or consolidate bad wood, fill nail holes, caulk joints that move less than seams that need flexible sealant.',
        },
        {
          title: 'Prime spots, then full coat',
          desc: 'Prime bare wood and repairs. Apply two finish coats on siding, then trim and doors in a more durable sheen.',
        },
        {
          title: 'Clean up and walk the property',
          desc: 'Magnet sweep for nails, remove tape and coverings, and review touch-ups with the owner.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Hilltop Wind and Riverside Damp: Reading Your Street',
      paragraphs: [
        'On the higher streets toward Birds Hill, faces that point to the open sky dry quickly after rain, which is good for paint, but they also take wind-driven rain and the hardest sunlight. Look at whether your worst paint failure is on the weather side of the house, and ask the painter to describe what they will change there rather than repeating the same system.',
        'Closer to the Charles and to the low meadows, trouble more often starts with moisture. Check gutters, grading and downspouts, and keep shrubs back from the siding. A freshly painted wall that stays wet from a clogged gutter will fail again in a few seasons regardless of product.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Exterior Estimates on a Needham Property',
      items: [
        'Is my home pre-1978, and will the crew follow lead-safe practices when scraping?',
        'How much wood repair is included, and how are extra repairs priced if found?',
        'What primer and finish system is proposed for each surface?',
        'Which sides will be done first and how will weather delays be handled?',
        'Will gutters, shutters and light fixtures be removed or masked?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Needham house need exterior repainting?',
      a: 'There is no single number. It depends on the siding, the color, how much sun and shade each wall gets and how well the last job was prepped. Walk the house every spring and look for chalking, peeling at joints and bare wood.',
    },
    {
      q: 'Is it okay to paint over peeling paint if it is just a small area?',
      a: 'Paint does not stick to loose paint. Scrape and sand back to a firm edge, spot-prime, and then repaint. On houses built before 1978, remember that this is exactly the work the lead-safe rules cover.',
    },
    {
      q: 'Why does the north side of my house turn green?',
      a: 'That is typically mildew or algae feeding on shaded, damp siding. Trimming back branches, washing with a suitable cleaner and using a mildew-resistant paint reduce it.',
    },
    {
      q: 'Can I repaint a Needham house with vinyl siding?',
      a: 'Yes, vinyl can be painted with products made for it, but darker colors than the original can absorb heat and cause warping. Ask the paint supplier about the light reflectance value of the color you choose.',
    },
    {
      q: 'Should the deck and porch be painted at the same time as the house?',
      a: 'Often they are scheduled together so one crew handles setup, though decks use stains or porch-and-floor coatings rather than siding paint. Ask for each surface to be listed separately in the estimate.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'What goes on inside once the outside is done.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product choice interacts with freeze-thaw.',
    },
    {
      label: 'Exterior painting in Wellesley',
      href: '/wellesley/exterior-painting',
      note: 'The next town along the Charles River.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'needham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Needham, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Needham MA: painted wood cabinets in capes and colonials, prep, finishes and how refinishing compares to replacement.',
  h1: 'Cabinet Refinishing for Needham Kitchens',
  lede:
    'Painted or refinished cabinet doors and frames for kitchens in 1950s capes, prewar houses and later remodels.',
  intro: [
    'With about 37% of Needham’s homes built between 1940 and 1969, a great many kitchens in town still have the boxes of the original cabinets, or the ones installed in a 1980s or 1990s remodel. The cabinet frames are often solid and well proportioned, while the finish has yellowed, chipped around the handles or soaked up decades of cooking grease. Refinishing speaks to that situation directly.',
    'Cabinet work is as much a logistics job as a painting job, because the kitchen is out of service while it happens. The sections below describe what refinishing involves, how it compares to replacing, and what questions to put to a contractor.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace in a Needham Kitchen',
      columns: ['Option', 'What changes', 'Best when'],
      rows: [
        ['Refinish (paint or stain)', 'Finish and color only; layout and hardware stay', 'Boxes are sound and the layout works for you.'],
        ['Reface', 'New door fronts and veneer on the frames', 'You want a different door style but keep the boxes.'],
        ['Replace', 'New boxes, doors and often layout', 'Water damage, poor layout, or you are renovating the whole room.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Doors and Frames During Refinishing',
      steps: [
        {
          title: 'Label and remove',
          desc: 'Doors, drawer fronts and hinges are numbered so they go back exactly where they came from.',
        },
        {
          title: 'Degrease and scuff',
          desc: 'Kitchen cabinets carry a film of cooking oil, and paint will not adhere to it. A degreaser followed by sanding gives the primer something to hold.',
        },
        {
          title: 'Repair and fill',
          desc: 'Old hardware holes, dents and open grain on oak are filled when a smooth finish is wanted.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A bonding primer suited to the existing finish keeps tannin and old varnish from bleeding through.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Thin coats with light sanding between give a harder, smoother surface than a thick coat.',
        },
        {
          title: 'Cure, reinstall and adjust',
          desc: 'Let the finish harden before hanging doors, then adjust hinges and bumpers.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Layouts and Eras You See in Needham Homes',
      items: [
        {
          title: 'Mid-century galley and L-shape kitchens',
          text: 'Narrow rooms with simple flat or shaker-like doors on solid face frames. Refinishing keeps the proportion while brightening a dark room.',
        },
        {
          title: '1980s and 1990s oak remodels',
          text: 'Open oak grain shows through paint unless it is filled. Choose between a filled, smooth painted look or a stain refresh.',
        },
        {
          title: 'Prewar kitchens with built-ins',
          text: 'Glass-front uppers and pantry cabinets may be worth saving. Old paint layers are a reason to confirm lead-safe handling before sanding.',
        },
        {
          title: 'Open-plan additions',
          text: 'New kitchens in extensions often pair with an older hall. A refinished set of older cabinets can be color-matched to the new room.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Old Paint on Cabinets in Pre-1978 Needham Kitchens',
      intro:
        'Cabinets in older houses may have been painted several times. Sanding them is paint disturbance, which the EPA rule treats seriously.',
      permit: RRP_CAB,
    },
    {
      kind: 'prose',
      heading: 'Living Without a Kitchen for a Week or Two',
      paragraphs: [
        'Most refinishing is done in the home for frames and in a spray area for doors, but the kitchen is still disrupted for the duration. Set up a temporary coffee and microwave station, empty the cabinets before the team arrives, and ask how long finishes need before dishes can go back in. Cure times are often longer than dry-to-touch times.',
        'Ask for realistic expectations about the finish. Painted cabinets can chip at edges where hands and pots touch them, and a catalyzed or waterborne enamel resists that better than ordinary wall paint. You can also reduce wear by adding bumpers and soft-close hardware.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Hardware, Hinges and the Details That Age a Kitchen',
      paragraphs: [
        'Cabinet doors rarely look dated because of their shape alone. Worn brass pulls, painted-over hinges and doors that no longer close flush make a refinished kitchen look unfinished, even with a perfect coat of enamel. New pulls usually need the old holes filled or a template that matches the existing spacing, and hinges are worth replacing while the doors are off.',
        'Inside the boxes, shelf liners, scuffed shelf edges and sticky drawer glides are easy to address at the same time. Ask whether the interior of the boxes is part of the scope, because that changes how long the kitchen stays out of service.',
        'If the kitchen is going to change soon, say so. Painting over cabinets that will later be removed is money spent twice, while painting cabinets you plan to keep for another decade is usually well spent.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire for Needham Cabinets',
      items: [
        'Do you spray doors in a controlled area or on site, and how is dust handled?',
        'What primer and enamel system is proposed, and how long before normal use?',
        'Are hinges, pulls and soft-close hardware replaced, and who supplies them?',
        'How are inside cabinet boxes handled?',
        'Is the house pre-1978, and how will old paint be handled?',
        'What touch-up service follows the first weeks of use?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing cabinets in a Needham house that is going to be remodeled eventually?',
      a: 'If the remodel is years away, refinishing refreshes the kitchen for a modest fraction of replacement. If a full renovation is planned within a year or two, the money may go further toward the new kitchen.',
    },
    {
      q: 'Can oak cabinets from the 1990s be painted smooth?',
      a: 'Oak has a deep grain that shows through paint. A grain filler before priming can smooth it, or you can choose a stain finish that works with the grain.',
    },
    {
      q: 'Do painted kitchen cabinet edges wear through near the pulls?',
      a: 'Any painted finish can chip at edges and around handles with heavy use. A hard enamel with proper prep resists it better than wall paint.',
    },
    {
      q: 'How do I know if my cabinet boxes are good enough to keep?',
      a: 'Look for sagging shelves, water-swollen particleboard under the sink and loose face frames. Solid wood or plywood boxes in good shape are usually worth keeping.',
    },
    {
      q: 'Can we stay in the house while the kitchen cabinets are being done?',
      a: 'Usually not, but you will not be able to use the kitchen normally. Plan for temporary meals and ask where doors will be sprayed.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader comparison of the two routes.',
    },
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'Walls and trim to match the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Brookline',
      href: '/brookline/cabinet-refinishing',
      note: 'Neighboring town with a different housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos and kitchen dimensions with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'needham/commercial-painting',
  title: 'Commercial Painting in Needham, MA | Offices & Retail',
  description:
    'Commercial painting in Needham MA: shops around Needham Center, offices and light-industrial space off Route 128. Off-hours scheduling, free estimate.',
  h1: 'Commercial Painting for Needham Businesses',
  lede:
    'Storefronts, offices, medical suites and light-industrial space, scheduled around the way your business actually operates.',
  intro: [
    'Needham’s commercial life is split into two very different settings. Around Needham Center and Great Plain Avenue the town has a traditional downtown with street-level shops, restaurants and services in older buildings, and the town’s 1903 Town Hall anchors the area. North of the I-95 and Route 128 beltway, the town has long hosted light industry and office space in much newer buildings. Painting each one is a different job.',
    'Commuters add a third layer: four rail stops on the Needham Line, at Needham Heights, Needham Center, Needham Junction and Hersey, put foot traffic near several small business clusters. A tired storefront or a scuffed office lobby is noticed by the same people every day. This page explains how commercial painting is typically planned in that setting.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scoping a Commercial Paint Job Before Anyone Quotes',
      intro: 'Facts to collect so every bid covers the same work.',
      items: [
        'Square footage of walls and ceilings, and ceiling height.',
        'Which areas are open to the public and which are back-of-house.',
        'Hours you can be closed, and any quiet-hour restrictions in the building lease.',
        'Surfaces: drywall, block, metal doors, exposed ceiling, wallcovering.',
        'Tenant or landlord requirements for paint color, sheen and low-odor products.',
        'Who is responsible for moving shelves, displays and equipment.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Needham Business Painting',
      items: [
        {
          title: 'Slow retail weeks after the holidays',
          text: 'Retail slow weeks. Good for interior shopfronts before spring openings.',
        },
        {
          title: 'Storefront weather in April and May',
          text: 'Exterior storefront work picks up as temperatures stabilize. Entry doors and trim often come first.',
        },
        {
          title: 'Quieter summer weeks for offices',
          text: 'Office and school-adjacent tenants sometimes have quieter periods, and long days help exterior crews.',
        },
        {
          title: 'Pre-holiday push for restaurants and shops',
          text: 'Pre-holiday refresh for restaurants and retailers; plan exterior work before cold nights.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around Customers in Needham Center',
      paragraphs: [
        'Needham Center, Needham Junction and Hersey are all stops on the Needham Line, so a small shop or office near a station sees the same commuters every morning. Fresh paint on a doorway, trim and entry vestibule is the part those people notice first, and it is usually the first area worth scoping.',
        'Downtown buildings are older and tight. Many storefronts share walls with neighbors, have limited loading space and sit on streets where parking is shared with customers. That affects how materials arrive, how long a lift or ladder can sit on the sidewalk, and when the crew can start.',
        'Interior work in a shop or restaurant can often be done after closing, with the space handed back before opening. Plan for products with low odor so the room is usable the next morning, and ask the contractor how they will keep dust off merchandise, food-prep surfaces and electronics.',
        'For exterior storefronts, ask about masking glass and signs, protecting sidewalk pavers or entry mats, and what happens when rain interrupts a day.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Offices and Light-Industrial Space Near the Beltway',
      paragraphs: [
        'North of the I-95 and Route 128 beltway the town hosts light industry and offices in later buildings. Surfaces there are more often block, metal doors, painted ceilings and concrete floors than plaster. Wall paint is the easy part; floors, safety striping and metal primers are what separate a quick refresh from a durable result.',
        'Tenants in that kind of building commonly share loading docks and hallways with neighbors. Confirm with the property manager when elevators and docks are free, what notice other tenants get, and who signs off on color changes.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types and Their Paint Needs',
      columns: ['Space', 'Common surface', 'What to specify'],
      rows: [
        ['Downtown retail and restaurants', 'Plaster or drywall, wood trim', 'Scrubbable finish near counters and seating; durable trim enamel.'],
        ['Professional offices', 'Drywall, glass partitions, painted doors', 'Low-odor, fast-recoat products and after-hours scheduling.'],
        ['Medical and dental suites', 'Smooth walls, cleanable doors', 'Washable finishes and a plan for patient hours.'],
        ['Light-industrial and warehouse', 'Block, metal, concrete floors', 'Primers for metal, floor coatings, safety markings.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Phased Job Runs in an Occupied Building',
      steps: [
        {
          title: 'Site walk with the manager',
          desc: 'Confirm access, elevators, utilities, alarm codes and which rooms can be closed at which times.',
        },
        {
          title: 'Phase the floor plan',
          desc: 'Divide the space into zones so only one area is out of service at a time.',
        },
        {
          title: 'Protect and prep after hours',
          desc: 'Cover fixtures and flooring, patch, sand and prime before the finishing pass.',
        },
        {
          title: 'Paint with ventilation',
          desc: 'Use low-VOC products where staff and customers return the next day and keep air moving.',
        },
        {
          title: 'Inspect and reopen each zone',
          desc: 'Review with the manager, mark touch-ups, and return furniture before opening.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Buildings, Childcare and Lead-Safe Rules',
      intro:
        'Not every commercial building is exempt from lead rules. Some Needham commercial spaces are in older converted buildings, and the rule covers childcare facilities directly.',
      permit: RRP_COM,
    },
  ],
  faqs: [
    {
      q: 'Can a Needham business be painted entirely after hours?',
      a: 'Many interior jobs can be, especially offices and shops. Large jobs may need several nights, and a few steps such as drying time and odor still affect the next morning, so plan the order of rooms.',
    },
    {
      q: 'Do I need landlord approval to repaint my leased space?',
      a: 'Often yes. Many leases specify colors, sheens or restoration to the original, so check the lease or ask the property manager before ordering paint.',
    },
    {
      q: 'What finish works best for a restaurant or café?',
      a: 'A scrubbable satin or semi-gloss on walls near kitchens and seating, and a hard enamel on trim and counters. Ask about moisture and grease near the kitchen.',
    },
    {
      q: 'How do I keep patients or customers from smelling paint?',
      a: 'Use low-odor, low-VOC products, work in zones, and ventilate. Ask the contractor about when each area can safely reopen.',
    },
    {
      q: 'Can warehouse or industrial floors near Route 128 be painted?',
      a: 'Yes, with floor-specific coatings after cleaning, grinding and moisture testing. The right system depends on traffic, chemicals and forklifts.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners and managers.',
    },
    {
      label: 'Needham painting overview',
      href: '/needham',
      note: 'All four services in town.',
    },
    {
      label: 'Commercial painting in Wellesley',
      href: '/wellesley/commercial-painting',
      note: 'The next town northwest of Needham Center.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and your hours with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'needham',
  title: 'Painting Contractor in Needham, MA | Mass Painters Pro',
  description:
    'Painting in Needham MA: interior, exterior, cabinet refinishing and commercial services, with notes on local housing, villages and lead-safe work.',
  h1: 'Painting Services in Needham, Massachusetts',
  lede:
    'Four painting services for a Norfolk County town of hills, river meadows, a classic center and a mix of 20th-century houses.',
  intro: [
    'Needham sits in Norfolk County with two ZIP codes, 02492 for most of the town and 02494 for Needham Heights. The Charles River marks nearly all of its southern and northeastern edge, and the land climbs from low meadow to Birds Hill. Needham Center, Needham Junction and Hersey are rail stops on the Needham Line, and Needham Heights has a knitting-mill past around Rosemary Lake.',
    'Mass Painters Pro serves Massachusetts, and Needham is one of the towns where the housing stock shapes the work. About 77% of units are single-family detached; by NeighborhoodScout’s 2023 estimates, around 37% were built between 1940 and 1969, and about 19% before 1939. This page is the starting point, with a link to a detailed page for each service.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Services Available in Needham',
      items: [
        {
          title: 'Rooms, ceilings and trim indoors',
          text: 'Walls, ceilings and trim in capes, colonials and new builds. See the interior page for how plaster, drywall and additions are handled differently.',
        },
        {
          title: 'Siding, trim and doors outdoors',
          text: 'Siding, trim and doors, with prep for river-valley damp and hilltop wind. The exterior page covers siding types and season windows.',
        },
        {
          title: 'Kitchen and bath cabinet finishes',
          text: 'Kitchen and bath cabinets refinished in place. That page compares refinishing with reface and replacement.',
        },
        {
          title: 'Shops, offices and light-industrial space',
          text: 'Shops, offices and light-industrial space, planned around occupied hours. See the commercial page for building types.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Needham Villages and What They Mean for Paint',
      paragraphs: [
        'Needham is not a single neighborhood. Needham Center and Great Plain Avenue form the traditional core, with the 1903 Town Hall and a National Register district around it. Needham Heights has its own ZIP code and a history tied to knitting mills near Rosemary Lake. Charles River Village grew around the Walker-Gordon dairy plant established in 1891. Birds Hill is the highest ground in town.',
        'Each area tends to have its own house ages and exposures. That does not mean every house there is the same, but it is a good reason to have an estimate based on your own walls and siding rather than a town average.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work in a Town With Many Pre-1978 Houses',
      intro:
        'With more than half the housing stock built before 1970, lead-safe practices come up on a large share of Needham jobs.',
      permit: RRP_HUB,
    },
    {
      kind: 'steps',
      heading: 'Getting an Estimate for a Needham Property',
      steps: [
        {
          title: 'Decide the scope',
          desc: 'List rooms, exterior faces, cabinets or commercial areas you want done, and any repairs you already know about.',
        },
        {
          title: 'Send the online form',
          desc: 'Describe the property and what you need. The site is form and chat only, so everything starts there.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check that prep, repairs, coats and cleanup are spelled out the same way across any bids you collect.',
        },
        {
          title: 'Confirm the schedule',
          desc: 'Agree on start dates, weather contingencies and access before work begins.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a Needham Estimate Starts With Your Own Address',
      paragraphs: [
        'Needham mixes hilltop streets near Birds Hill, low streets near the Charles River, older houses around the center and large new builds on teardown lots. Wind, damp, wall material and old paint layers all differ among them, so a general price for the town would mean little. Describing your own house, rooms and problems in the request form gives a contractor something concrete to scope.',
        'It also helps to say which parts are urgent. Peeling siding or a water-stained ceiling usually comes before a color change, and a good estimate lists repairs separately from painting so you can see what each piece covers.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Start Planning a Needham Paint Project',
      items: [
        'Find out when your house was built.',
        'Walk the exterior and note rot, peeling and failed caulk.',
        'Decide which rooms matter most this year.',
        'Take photos of kitchen cabinets, ceilings and trim.',
        'Check lease or HOA rules if they apply.',
      ],
    },
    {
      kind: 'prose',
      heading: 'What Stays the Same From Needham Center to the Heights',
      paragraphs: [
        'Whatever the street, good paint work starts with surface preparation. Washing, scraping, patching and priming take more time than the coats themselves, and they decide how long the finish lasts. When you compare written estimates, look at how much of the scope is prep and how repairs are described.',
        'Whatever the building, schedule and access matter too. Occupied homes need room-by-room staging, shops need work around opening hours, and exteriors need dry days. A contractor who asks about these things before quoting is thinking about your actual project.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Fits Which Problem',
      columns: ['Situation', 'Likely service', 'Where to read more'],
      rows: [
        ['Faded or scuffed rooms in a 1950s cape', 'Interior painting', 'Needham interior page'],
        ['Peeling siding on a shaded wall', 'Exterior painting', 'Needham exterior page'],
        ['Good cabinet boxes, tired finish', 'Cabinet refinishing', 'Needham cabinet page'],
        ['Storefront or office refresh', 'Commercial painting', 'Needham commercial page'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Which ZIP codes in Needham do you serve?',
      a: 'Painting requests in Needham cover 02492 and 02494 (Needham Heights). Use the online form to confirm your address.',
    },
    {
      q: 'How do I request an estimate for a house in Needham?',
      a: 'Fill out the free estimate form on the site with your address, the type of work and a short description. The site works through the form and chat.',
    },
    {
      q: 'Does Needham have local historic district rules for exterior colors?',
      a: 'A town study summary says Needham has no local historic districts of any size, though it has National Register districts that do not by themselves limit private exterior work. Check with the town about any parcel-specific designation.',
    },
    {
      q: 'Are most Needham houses old enough to have lead paint?',
      a: 'Many are. Roughly 56% of homes were built before 1970 according to NeighborhoodScout, and homes before 1978 may have lead in older layers.',
    },
    {
      q: 'Can one painter handle both the inside and the outside of my house?',
      a: 'Painting services generally can be combined into one project. Ask for separate lines for interior, exterior and cabinets so each scope is clear.',
    },
  ],
  links: [
    { label: 'Interior painting in Needham', href: '/needham/interior-painting', note: 'Plaster, drywall and trim by house age.' },
    { label: 'Exterior painting in Needham', href: '/needham/exterior-painting', note: 'Siding, damp and wind exposure.' },
    { label: 'Cabinet refinishing in Needham', href: '/needham/cabinet-refinishing', note: 'Kitchens from mid-century to remodels.' },
    { label: 'Commercial painting in Needham', href: '/needham/commercial-painting', note: 'Downtown shops and office space.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to start.' },
  ],
};

export const needhamPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const needhamHub: LocalPage = hub;
