import type { CityProfile, LocalPage } from './types';

/*
 * MELROSE, MA.
 *
 * Research notes: the Massachusetts Historical Commission town report and the
 * city's historic district ordinance (ecode360) refused automated access, so no
 * PermitFact is included: nothing is claimed about local review rules. Facts
 * used come from search results about the city:
 *  - Boston & Maine Railroad stops opened in 1845 at what are now Wyoming Hill,
 *    Melrose/Cedar Park and Melrose Highlands; Melrose became a town in 1850
 *    and a city in 1900 (Wikipedia, Melrose and Melrose Highlands articles).
 *  - Housing: about 56% of units are single-family detached and the stock is
 *    primarily pre-1939 (NeighborhoodScout, Melrose).
 *  - Middlesex Fells Reservation lies on the west side of the city; early Greek
 *    Revival and Gothic estates stood around Ell Pond (MHC survey summary).
 *  - Neighborhoods named by city-data / Homes.com / Redfin: Wyoming, Melrose
 *    Highlands, Cedar Park, Downtown.
 */

export const melroseProfile: CityProfile = {
  slug: 'melrose',
  county: 'Middlesex County',
  zips: ['02176'],
  areas: ['Downtown Melrose', 'Wyoming', 'Melrose Highlands', 'Cedar Park'],
  housing:
    'Melrose grew up along the Boston and Maine rail line, with depots opening in 1845 at what are now Wyoming Hill, Melrose/Cedar Park and Melrose Highlands. It became a town in 1850 and a city in 1900. Roughly 56% of housing units are single-family detached, and the housing is primarily pre-1939 construction, so Victorian-era and early twentieth-century houses sit at the center of the market, alongside later infill.',
  ground:
    'The city sits on the north side of Boston’s inner suburbs, with the Middlesex Fells Reservation on its western edge and Ell Pond near the center. Wooded edges and ponds mean shade and damp on many lots, which affects how exterior paint holds. New England freeze-thaw and humid summers apply everywhere in the city.',
  landmarks: ['Middlesex Fells Reservation (west side)', 'Ell Pond', 'Wyoming Hill, Melrose/Cedar Park and Melrose Highlands commuter rail stops'],
  roads: ['Main Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'melrose/interior-painting',
  title: 'Interior Painting in Melrose, MA: Victorian to Cape',
  description:
    'Interior painters for Melrose MA homes: plaster walls, wide trim and lead-safe prep in pre-1939 houses. Request a free estimate online.',
  h1: 'Interior Painting for Melrose Homes',
  lede:
    'Plaster, layered trim and rooms that have been repainted for a century: how interior painting works in a city built mostly before 1939.',
  intro: [
    'Melrose is an old commuter suburb. The railroad stops at Wyoming Hill, Melrose/Cedar Park and Melrose Highlands opened in 1845, the place became a town in 1850 and a city in 1900, and the housing that filled in around those stations is, by most counts, primarily pre-1939. Roughly 56% of the city’s housing units are single-family detached houses. For anyone painting inside one of them, that history matters more than the paint color.',
    'A house that has stood for a hundred years has usually been painted many times. Walls may be plaster over lath rather than drywall, window and door casings are deep and heavily profiled, and the oldest layers of paint on trim can contain lead. A good interior job in Melrose is mostly about what happens before the first coat: reading the surfaces, repairing them and containing dust. This page walks through what that looks like and what to ask any painter who comes to your door.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a Pre-1939 Melrose House Asks of a Painter',
      paragraphs: [
        'Walk through a typical Melrose Victorian or early twentieth-century house and the same features show up. Ceilings are often higher than in newer homes, which changes the scaffolding and the time needed for cut-in lines. Plaster walls carry hairline cracks that follow the lath, and they move a little with the seasons. Trim is made of several stacked profiles: a backband, a wide flat casing, a molded cap. Each profile has to be sanded or cleaned and coated separately or the paint bridges across them and looks thick.',
        'Rooms near the old chimney lines, stairwells and bathrooms add their own wear. Stairs get scuffed constantly. Bathrooms in these houses were often added later into spaces that were never designed for steam, so ceilings there flake sooner than elsewhere.',
        'None of this makes the work mysterious. It makes it slower than a new-construction repaint, and it is why a quote that skips the inspection should be viewed with caution.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Surface Problems We Look For Room by Room',
      intro: 'These show up again and again in older Melrose interiors. Spotting them before painting decides how long the finish lasts.',
      items: [
        {
          title: 'Scaly layered paint on door casings',
          text: 'Many generations of oil and latex stacked on door casings can crack into a scaly pattern. Painting over it keeps the pattern visible. The surface has to be scraped, feathered and primed first.',
        },
        {
          title: 'Plaster hairlines and loose keys',
          text: 'Fine cracks can be filled and mesh-taped. A bulge that moves when pressed means the plaster has let go of the lath and needs repair before any color goes on.',
        },
        {
          title: 'Ceiling stains from old leaks',
          text: 'A brown ring will bleed through ordinary paint. The leak has to be confirmed as fixed, then the stain sealed with a stain-blocking primer.',
        },
        {
          title: 'Bathroom and kitchen peeling',
          text: 'Steam lifts paint at the corners where walls meet ceiling. Moisture-rated primer and a washable finish, plus an exhaust fan that actually vents, give the paint a chance.',
        },
        {
          title: 'Radiator and stair wear',
          text: 'Painted radiators, banisters and risers take heat and hands. Hard-wearing enamels and careful sanding between coats make these last longer.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Lead-Safe Habits in a House Built Before 1978',
      intro:
        'Federal rules for contractors who disturb paint in pre-1978 homes exist for a reason, and in a city this old most homes are covered. These are the habits that matter, not a legal summary.',
      steps: [
        {
          title: 'Ask the age of the house first',
          desc: 'Anything built before 1978 may have lead paint somewhere. In Melrose that describes a large share of houses, so assume it applies until you know otherwise.',
        },
        {
          title: 'Contain the work area',
          desc: 'Plastic sheeting on floors and doorways, closed vents, and a sealed workspace keep sanding dust from traveling through the house.',
        },
        {
          title: 'Wet-scrape instead of dry-sand',
          desc: 'Misting surfaces and scraping keeps dust down. Open-flame and high-heat removal on old paint are avoided.',
        },
        {
          title: 'Clean with a HEPA vacuum and wet wipes',
          desc: 'Sweeping spreads fine dust. HEPA vacuuming and damp wiping at the end of each day leaves the room usable by family and pets.',
        },
        {
          title: 'Plan around children and pregnancy',
          desc: 'If small children or someone pregnant lives in the house, tell the estimator. Rooms can be sequenced so those family members stay in a clean zone.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Finish for Each Part of a Melrose Home',
      intro: 'Sheen changes how much of a wall’s imperfection shows. Older plaster is less forgiving than flat drywall.',
      columns: ['Surface', 'Usual finish', 'Why it fits', 'Watch out for'],
      rows: [
        ['Plaster living room walls', 'Matte or eggshell', 'Hides small waves in old plaster.', 'Gloss would highlight every ripple.'],
        ['Wide casings and baseboards', 'Satin or semi-gloss', 'Wipes clean and shows the profile detail.', 'Needs thorough prep or old cracks telegraph through.'],
        ['Kitchen and bath walls', 'Eggshell or satin, moisture-rated', 'Handles steam and splatter.', 'Poor ventilation defeats any finish.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and lights.', 'Water stains need sealing first.'],
        ['Stair risers and railings', 'Durable enamel', 'Stands up to feet and hands.', 'Slow dry time; plan which stairs stay in use.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire for a Melrose Interior Job',
      intro: 'A short list worth putting to every painter who gives you an estimate.',
      items: [
        'Does the estimate describe the prep for each room, or just list square footage?',
        'Will they test or treat the paint as possibly lead-containing in a house older than 1978?',
        'How do they handle plaster cracks: fill and tape, or paint over?',
        'Who moves and covers furniture, and what happens to rugs and floors?',
        'How many coats are planned on walls, and is primer part of the scope on repaired areas?',
        'Which rooms stay usable each day if you live in the house during the work?',
        'How is trim handled: brushed and sanded between coats, or sprayed?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Colors and Light in Wyoming, the Highlands and Downtown Condos',
      paragraphs: [
        'Melrose has more than one kind of interior. Houses in the Wyoming and Melrose Highlands neighborhoods tend to be freestanding with windows on several sides, while apartments and condos near the downtown rail stop are often smaller, with one or two exposures. A warm white that glows in a deep-porch house can turn gray in a north-facing condo, so test large samples on two walls and look at them in morning and evening light.',
        'If you plan to sell, remember that Melrose buyers look at these rooms in all weather, including gray winter afternoons. Neutral mid-tones usually photograph more reliably than very dark or very saturated walls. If you plan to stay, go bolder in rooms you use at night, such as a dining room or study.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Melrose house was built in the 1920s. Is the paint inside likely to contain lead?',
      a: 'It is possible. Lead was common in household paint before 1978, and older trim, windows and doors are the usual places to find it. A painter working in a house of that age should follow lead-safe work practices, and you can ask a contractor how they handle it before you sign.',
    },
    {
      q: 'Can plaster walls with hairline cracks just be painted over?',
      a: 'Painting over a crack usually brings it back within a season or two. The better approach is to open the crack slightly, fill it, bridge it with tape or mesh where needed, prime and then paint. Larger or loose areas need plaster repair first.',
    },
    {
      q: 'How do I stay in my Melrose home during an interior repaint?',
      a: 'Most families do. The usual approach is to work room by room, keep sleeping areas available and use low-odor products where practical. Tell the estimator about children, pets or breathing issues so the order of rooms can be planned around them.',
    },
    {
      q: 'Is it worth repainting the trim in a Victorian-era house separately from the walls?',
      a: 'Often yes. Trim takes the most handling and holds the most old paint buildup. Doing it on its own schedule, with proper scraping and sanding, can make a bigger visual difference than a wall color change.',
    },
    {
      q: 'What sheen works best on Melrose plaster walls?',
      a: 'Matte and eggshell are kinder to old plaster because they scatter light and hide waves. Higher gloss on walls tends to reveal every patch. Save semi-gloss for trim and doors.',
    },
  ],
  links: [
    { label: 'Exterior painting in Melrose', href: '/melrose/exterior-painting', note: 'The outside of a pre-1939 house has its own prep and season rules.' },
    { label: 'Cabinet refinishing in Melrose', href: '/melrose/cabinet-refinishing', note: 'Kitchens in older houses often come up alongside an interior repaint.' },
    { label: 'Painting in Melrose, start here', href: '/melrose', note: 'The overview of all four painting services in the city.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'A plain-language read before work begins in a pre-1978 house.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'melrose/exterior-painting',
  title: 'Exterior Painting in Melrose, MA: Siding & Seasons',
  description:
    'Exterior house painting in Melrose MA: shaded lots near the Fells, wood clapboard prep, freeze-thaw and the best season window. Ask for a free estimate.',
  h1: 'Exterior House Painting in Melrose, MA',
  lede:
    'Clapboards, shingles and porch trim on a damp, shaded New England lot: what outdoor painting really depends on.',
  intro: [
    'Exterior paint fails where water gets in, and Melrose gives it plenty of chances. The city sits just east of the Middlesex Fells Reservation, with Ell Pond near its center, and many streets are lined with mature trees that shade the north and east walls of a house for most of the year. Shade keeps wood damp. Damp wood grows mildew and pushes paint off from behind.',
    'Add the housing stock to that. Melrose is primarily pre-1939 housing, and about 56% of its units are single-family detached houses, so a great many exteriors are wood clapboard, wood shingle or old siding that has been painted several times. This page covers what we look for on those exteriors, when the weather allows the work, and which questions are worth asking before you accept a bid.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Painting Calendar for a Melrose Exterior',
      intro: 'Paint needs the right temperature and dry surfaces to cure. New England gives a limited stretch.',
      items: [
        { title: 'Melrose spring dry-out window', text: 'Wood is drying out after winter and the first inspections happen. Cool nights can still limit when primer and finish coats can go on.' },
        { title: 'Summer brushing season on Melrose clapboards', text: 'The most dependable window for brushing and rolling. Watch for humidity and for west walls that heat up quickly in afternoon sun.' },
        { title: 'Crisp-fall second chance for Melrose siding', text: 'Often a good second season, with lower humidity. Short days and heavy dew mean starting later in the morning and stopping earlier.' },
        { title: 'Off-season planning from Thanksgiving to March', text: 'Normally not a time for exterior finish coats. Planning, color choices and scheduling for spring happen here.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Shade, Ponds and Wooded Edges: Why Moisture Rules Melrose Walls',
      paragraphs: [
        'A house near the Fells edge or close to Ell Pond sees more morning dew and slower drying than a house on an open street. The practical effect is that the north side of a Melrose house usually shows trouble first: green film on clapboards, peeling at the bottom edge of boards, and soft spots in sills where water sat.',
        'This is not a reason to avoid painting; it is a reason to prepare differently. Mildew should be washed off before scraping rather than painted over. Trim and lower courses may need extra time to dry after washing. Gutters and downspouts that overflow onto siding deserve repair, because paint cannot hold on a wall that gets soaked every storm.',
        'Tree limbs touching the house add abrasion and keep the surface wet. Trimming them back, where the owner is able to, gives any new paint a better chance of surviving.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Fails First on Older Melrose Exteriors',
      items: [
        { title: 'Sills and bottom sashes holding water', text: 'Water sits on horizontal surfaces. Rot starts here, and paint peels in sheets. Soft wood needs repair or replacement before painting.' },
        { title: 'Porch floors, railings and posts', text: 'Porches on older houses face the weather from several directions. Column bases and rail tops soak up water and need sealing at end grain.' },
        { title: 'Butt joints and corner boards', text: 'Gaps open as wood shrinks and swells through freeze-thaw. Caulk that has cracked lets water behind the siding.' },
        { title: 'Wood shingle and clapboard faces', text: 'Alligatored paint, nail stains and old cracked caulk need scraping, sanding and spot-priming where bare wood shows.' },
        { title: 'Foundation-adjacent boards', text: 'Siding near the ground picks up splash and snow. Keeping a gap above soil and mulch slows decay.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Common in Older Melrose Neighborhoods',
      columns: ['Siding', 'How it holds paint', 'Prep emphasis', 'Typical concern'],
      rows: [
        ['Wood clapboard', 'Good when dry and primed, flexes with seasons', 'Scrape loose paint, sand edges, spot-prime bare wood', 'Rot at lower courses and around windows'],
        ['Wood shingle', 'Absorbs paint heavily; looks uneven if rushed', 'Clean, brush-in coats, back-prime new pieces', 'Moisture trapped behind curved courses'],
        ['Aluminum or vinyl added over wood', 'Aluminum can be painted with a bonding primer; vinyl is limited to light-to-dark color rules', 'Wash chalk, use a suitable primer', 'Faded finish and chalking'],
        ['Stucco or masonry accents', 'Needs breathable coatings', 'Repair cracks, clean efflorescence', 'Trapped moisture if sealed too tightly'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Job Runs, Wall by Wall',
      steps: [
        { title: 'Walk the whole house and note the weak spots', desc: 'Sills, porch bases, shaded walls and gutters are checked first, since they decide what repairs come before paint.' },
        { title: 'Wash the walls', desc: 'Pressure kept low on old wood, with a cleaner for mildew where it shows. The house then needs time to dry.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint comes off, rotten wood is cut out and replaced, and gaps are filled with exterior-grade filler or caulk.' },
        { title: 'Prime bare wood and stains', desc: 'Bare spots, knots and repaired areas get a primer suited to exterior use before any color.' },
        { title: 'Apply finish coats in dry weather', desc: 'Two coats where the surface needs it, with attention to temperature and dew point so the paint cures well.' },
        { title: 'Walk the house together', desc: 'Touch-ups are done in daylight, and the site is cleaned.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Painter Visiting Your Melrose House',
      items: [
        'Will they look at the north and shaded walls specifically, and how will they handle mildew?',
        'Who repairs rotted wood, and is carpentry in the estimate or an add-on?',
        'Is the house older than 1978, and how will lead-safe practices be followed outdoors?',
        'How are bushes, porches and driveways protected?',
        'What temperature and weather conditions will they paint in?',
        'How many coats are planned on each surface type?',
        'What is the plan if rain interrupts work?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint the outside of a house in Melrose?',
      a: 'Late spring through early fall, when daytime temperatures are mild and surfaces stay dry. Many painters aim for June through September, with a second window in early fall when humidity eases.',
    },
    {
      q: 'Why does the north side of my Melrose house peel before the south?',
      a: 'The north wall gets little direct sun, so it stays damp longer. Moisture and mildew work on the paint from behind and on the surface. Washing, drying time and a good primer matter more there than anywhere else.',
    },
    {
      q: 'Can paint be applied over vinyl or aluminum siding that was added to an old house?',
      a: 'Often yes, with cleaning and a suitable primer. Aluminum can usually take a bonding primer and exterior paint. Vinyl has limits on darker colors because it can warp with heat, so ask about the color you have in mind.',
    },
    {
      q: 'Should rotten trim be replaced before painting?',
      a: 'Yes. Paint over soft wood will fail quickly and hides the problem. Cutting out damaged sections and replacing them gives the paint something solid to hold onto.',
    },
    {
      q: 'Does a house near the Middlesex Fells need more frequent repainting?',
      a: 'Not automatically, but tree cover and damp can shorten the life of paint on shaded walls. Cleaning gutters, trimming branches and washing off mildew regularly can extend the time between repaints.',
    },
  ],
  links: [
    { label: 'Interior painting in Melrose', href: '/melrose/interior-painting', note: 'Plaster, trim and lead-safe prep inside the same age of house.' },
    { label: 'Painting in Melrose, overview', href: '/melrose', note: 'The page that ties all four painting services together.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A general guide to what holds up through freeze-thaw.' },
    { label: 'Request a painting estimate', href: '/contact', note: 'Use the online form to describe your house and the work.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'melrose/cabinet-refinishing',
  title: 'Cabinet Refinishing in Melrose, MA: Older Kitchens',
  description:
    'Kitchen cabinet refinishing in Melrose MA: painted old-house cabinets, refinish versus replace, door and drawer prep. Request a free estimate online.',
  h1: 'Kitchen Cabinet Refinishing in Melrose',
  lede:
    'Refinishing instead of replacing: how it works for older Melrose kitchens and when it is the wrong move.',
  intro: [
    'Most Melrose kitchens were built into houses that are older than the cabinets inside them. With the housing primarily pre-1939 and about 56% of units single-family detached, a typical kitchen is a room that has been altered several times: an original layout, a mid-century remodel, a later refresh. The boxes may be solid, while the doors are tired.',
    'That is the situation where refinishing makes the most sense. When the cabinet frames are sound and the layout works, new color and a durable finish can change how the whole room feels without tearing out the kitchen. When the layout does not work, refinishing will not fix it. This page lays out how to tell the two apart.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Melrose Kitchen Comparison',
      intro: 'The right choice depends on what is wrong with the kitchen, not just how it looks.',
      columns: ['Option', 'Best when', 'Disruption', 'Limits'],
      rows: [
        ['Refinish existing cabinets', 'Boxes are solid wood or sturdy plywood and the layout works', 'Doors off site or sprayed in place; kitchen usable in stages', 'Does not change layout, door style or poor hinges'],
        ['Reface with new doors', 'You want a different door profile on good boxes', 'Moderate; new doors made to measure', 'Boxes stay as they are'],
        ['Replace the cabinets', 'Boxes are water-damaged, sagging or the layout is wrong', 'High; demolition and countertop work', 'Higher cost and a longer period without a kitchen'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens in Houses Built Before 1939',
      paragraphs: [
        'Older Melrose kitchens often combine pieces from different decades. You may find original face-frame cabinets with beaded profiles beside 1960s birch, or a pantry cupboard built into a wall that is older than any of it. Face-frame construction with solid-wood doors is generally good news for refinishing, because the wood takes sanding and primer well.',
        'Some kitchens have a back-stair or a pantry that was converted into a kitchen nook, and the cabinets there can be shallow or irregular. Refinishing keeps those quirks intact. If you love the character of the room, that is an argument for keeping the boxes. If the quirks make the room hard to use, consider whether replacement of a few units is the better spend.',
        'Paint on very old cabinets can contain lead. If the kitchen dates before 1978, tell the painter so the work is done with the right containment and wet methods, not dry sanding.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinet Refinishing Is Done, Door by Door',
      steps: [
        { title: 'Label and remove doors and drawer fronts', desc: 'Each piece is numbered with its position so it returns to the same opening. Hinges and pulls are taken off and bagged.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen cabinets carry years of cooking residue, especially near the stove. Paint will not stick to it.' },
        { title: 'Repair and sand', desc: 'Dents, old hardware holes and chips are filled. Surfaces are scuffed so primer bonds.' },
        { title: 'Prime with a bonding primer', desc: 'On stained or previously finished wood, primer is what holds the new coat down.' },
        { title: 'Apply the finish coats', desc: 'A hard, cabinet-grade finish is applied in thin coats with drying time between them. Spraying gives the smoothest result, brushing and rolling can work with care.' },
        { title: 'Cure and rehang', desc: 'Doors are rehung after the finish has hardened enough to handle, and hinges are adjusted so doors close evenly.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Kitchen Problems, and What Refinishing Does About Them',
      items: [
        { title: 'Dark, dated stain', text: 'Painting a deep stain in a light color brightens a room, but the wood grain may show through unless it is filled.' },
        { title: 'Peeling at door edges', text: 'Usually from heat and steam. Proper degreasing and a strong primer address it; location near the dishwasher or range matters.' },
        { title: 'Worn finish around handles', text: 'Hands and oils wear paint first at pulls. A tougher topcoat and hardware changes help.' },
        { title: 'Sagging or warped doors', text: 'Painting will not fix distortion. Warped doors may need replacement or new hinges.' },
        { title: 'Gaps between old and new cabinet runs', text: 'Where remodels mixed styles, painting everything one color pulls a mismatched room together.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ask These Before Agreeing to a Cabinet Refinishing Quote',
      items: [
        'Will the doors be sprayed in a controlled space or painted in your kitchen?',
        'What products form the primer and topcoat system, and are they made for cabinets?',
        'How will the work area and your appliances be protected?',
        'Are drawer boxes and interiors included, or only visible faces?',
        'How long must doors stay closed and unloaded while the finish cures?',
        'What happens if a door has a crack or loose joint?',
        'Is hardware replacement included or separate?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Around the Calendar',
      items: [
        { title: 'Closed windows in a Melrose January', text: 'Windows stay closed, so ventilation is limited. Good for planning and ordering new hardware.' },
        { title: 'Open-window weeks in April and October', text: 'Mild weather lets you open windows and keeps humidity moderate for curing.' },
        { title: 'Muggy July afternoons and curing', text: 'Damp air slows drying. Air conditioning or a dehumidifier helps finishes harden.' },
        { title: 'Finish dates ahead of Thanksgiving hosting', text: 'Build in buffer time, since cured finishes are tougher than freshly dried ones.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is refinishing kitchen cabinets cheaper than replacing them in Melrose?',
      a: 'In general, refinishing costs much less than a full replacement because the boxes, countertops and layout stay. Costs depend on the number of doors and the condition of the wood, so a walk-through is the only way to get a real figure.',
    },
    {
      q: 'My Melrose kitchen cabinets are from the 1950s. Are they worth keeping?',
      a: 'If the boxes are sturdy and the doors are intact, usually yes. Older cabinets were often built of solid wood and hold up well. Refinishing keeps that material and updates the finish.',
    },
    {
      q: 'Do repainted Melrose kitchen cabinets nick at the edges?',
      a: 'Any painted surface can chip at edges and around handles. A cabinet-grade finish applied over proper prep resists chipping far better than ordinary wall paint, and touch-ups are straightforward.',
    },
    {
      q: 'Can you change cabinet colors from dark to white?',
      a: 'Yes, with primer and sufficient coats. Dark stain may need extra primer and grain filling for a smooth look. Test a door first to see the result.',
    },
    {
      q: 'Do I need to empty all my cabinets for refinishing?',
      a: 'Usually the contents of upper and lower cabinets are emptied so that doors can come off and surfaces can be reached. Plan for temporary storage of dishes for a few days.',
    },
  ],
  links: [
    { label: 'Interior painting in Melrose', href: '/melrose/interior-painting', note: 'Walls, trim and ceilings in the same house.' },
    { label: 'Painting in Melrose, overview', href: '/melrose', note: 'The city page covering all four services.' },
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer comparison to read before you choose.' },
    { label: 'Contact for a free estimate', href: '/contact', note: 'Send photos of your kitchen with the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'melrose/commercial-painting',
  title: 'Commercial Painting in Melrose, MA: Shops & Offices',
  description:
    'Commercial painting in Melrose MA for storefronts, offices and multi-unit buildings: occupied-space scheduling and exterior upkeep. Request an estimate.',
  h1: 'Commercial Painting for Melrose Businesses',
  lede:
    'Storefronts, offices and apartment buildings painted around the people who use them every day.',
  intro: [
    'Melrose’s commercial life grew around its rail stops. The Boston and Maine depots that opened in 1845 at Wyoming Hill, Melrose/Cedar Park and Melrose Highlands pulled shops and services toward them, and the downtown area along Main Street is still where most of the city’s storefront buildings sit. Much of the building stock is older, and a good deal of it mixes ground-floor retail with apartments above.',
    'Painting a commercial space is different from painting a house, because the building has to keep working. A restaurant cannot lose its dining room for a week, and a dentist’s waiting room has patients in it by eight. This page is about the practical side: sequencing, protecting what is inside, and what an owner or property manager should expect to settle before work starts.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Settle Before Work Starts',
      intro: 'These items prevent most commercial painting disputes.',
      items: [
        'Which hours work is allowed, and which areas must stay open?',
        'Who approves color and finish choices, and by when?',
        'Is any tenant or neighbor sensitive to odors or noise?',
        'Where can materials be stored and where is cleanup done?',
        'Is any building age concern, such as pre-1978 paint, present?',
        'How will access to loading areas, fire exits and entrances be kept clear?',
        'Who signs off at the end of each phase?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Storefronts and Mixed-Use Buildings Around Main Street',
      paragraphs: [
        'Downtown Melrose reads as a walkable commercial strip, and many buildings combine shops at street level with offices or apartments above. That mix changes the schedule. A shop may need painting before opening hours, while the residents upstairs need the stairwell usable at all times.',
        'Storefront exteriors take a particular kind of wear: cleaning chemicals at the sidewalk, sun on south-facing trim, bumps from delivery carts, and salt in winter. Trim, doors and signage frames benefit from hard-wearing enamels and from regular small touch-ups rather than waiting for a full repaint.',
        'If a building is older, surface prep tends to be the largest part of the job. Layers of paint on window frames and cornices need scraping, and metal needs rust treatment and a rust-inhibiting primer.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Scheduling Models for an Occupied Building',
      columns: ['Approach', 'How it works', 'Suits', 'Trade-off'],
      rows: [
        ['After-hours painting', 'Crews work evenings or overnight', 'Restaurants, retail, clinics', 'Needs odor and drying time managed before opening'],
        ['Phased by area', 'One section closed at a time', 'Offices, multi-unit buildings', 'Longer total duration'],
        ['Weekend work', 'Painting from Friday evening to Monday morning', 'Small shops and offices', 'Tight window; limited drying'],
        ['Full closure', 'The space is empty during work', 'Vacant units, between tenants', 'Fastest, but income is paused'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Walk-Through to Final Sign-Off',
      steps: [
        { title: 'Walk the property with the manager', desc: 'We note surfaces, access, hours and anything that should not be disturbed, such as signage, equipment and displays.' },
        { title: 'Agree on a written scope', desc: 'Areas, coats, colors and finishes are listed so everyone knows what is included.' },
        { title: 'Protect the space', desc: 'Floors, counters, inventory and fixtures are covered, and dust barriers go up where needed.' },
        { title: 'Prepare and prime', desc: 'Patching, sanding, spot-priming and caulking come before finish coats.' },
        { title: 'Paint in the agreed sequence', desc: 'Areas are painted and released in order so the business can re-open parts of the space.' },
        { title: 'Inspect and close out', desc: 'A walk-through with a punch list, and a clean site before handover.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types and What They Need',
      items: [
        { title: 'Ground-floor retail', text: 'High-traffic walls near entries need washable finishes. Window trim and doors need durable exterior enamels.' },
        { title: 'Small offices', text: 'Quiet, low-odor products and after-hours scheduling keep staff working. Conference rooms and lobbies matter most for first impressions.' },
        { title: 'Dining rooms and counter-service spaces', text: 'Kitchen and dining walls need moisture and grease resistant coatings, with timing around health inspections and service.' },
        { title: 'Multi-unit apartment buildings', text: 'Common stairs and hallways are used daily. Phase the work so at least one route remains open.' },
        { title: 'Medical and personal-care spaces', text: 'Low-VOC products, cleanable surfaces and clear coordination with appointments.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Commercial Painting Calendar for Melrose Storefronts',
      items: [
        { title: 'April to June storefronts', text: 'The usual season for exterior storefront work as temperatures rise and surfaces dry out.' },
        { title: 'Long July daylight on sun-facing trim', text: 'Longest daylight for exterior work, but heat can limit how long paint stays workable on sun-facing walls.' },
        { title: 'Beating the first hard frost on storefronts', text: 'A common time to finish exteriors before winter, with attention to cold mornings.' },
        { title: 'Post-holiday lull for interiors', text: 'Interior work moves to the front. Slow retail periods after the holidays can suit repainting.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Melrose shop stay open while it is being painted?',
      a: 'Often it can, with phasing. Work can be done after hours, in sections or on weekends. The right approach depends on the business and how strong the odor and drying needs are.',
    },
    {
      q: 'How do I plan painting for an apartment building with ground-floor stores?',
      a: 'Separate the stores, stairwells and exterior into phases and tell residents and tenants in advance. Keep at least one entry route clear and mark wet-paint areas clearly.',
    },
    {
      q: 'What finish is best for a restaurant dining room?',
      a: 'A washable finish such as satin or semi-gloss near tables and service areas, and a flatter finish on ceilings. Kitchen walls need moisture and grease resistance.',
    },
    {
      q: 'Does painting an older commercial building need special prep?',
      a: 'Often it does. Multiple layers of paint, metal trim with rust, and possible lead in pre-1978 coatings all affect the prep. Ask the painter how they handle those before agreeing on a scope.',
    },
    {
      q: 'How should I compare commercial painting estimates?',
      a: 'Look at the scope in writing: areas, prep, coats, hours and cleanup. A lower number that leaves out prep or after-hours work is not comparable to one that includes them.',
    },
  ],
  links: [
    { label: 'Exterior painting in Melrose', href: '/melrose/exterior-painting', note: 'Trim, siding and weather timing for outside work.' },
    { label: 'Interior painting in Melrose', href: '/melrose/interior-painting', note: 'Plaster walls and trim in older buildings.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'More guidance on planning and scheduling.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Describe the building and hours with the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const melrosePages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const melroseHub: LocalPage = {
  key: 'melrose',
  title: 'Painting Contractor in Melrose, MA: Four Services',
  description:
    'Painting in Melrose MA: interior, exterior, cabinet refinishing and commercial work for a railroad-era city. Request a free estimate with the online form.',
  h1: 'Painting in Melrose, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting for a city of Victorian houses, shaded lots and walkable rail-stop centers.',
  intro: [
    'Melrose is a Middlesex County city of about 29,800 people with a single ZIP code, 02176, and a history tied to the railroad. The Boston and Maine stops that opened in 1845 at Wyoming Hill, Melrose/Cedar Park and Melrose Highlands shaped where homes and shops went. The town incorporated in 1850 and became a city in 1900, and the housing built in those decades is still the heart of the market.',
    'That shapes every painting decision here. Housing is primarily pre-1939, around 56% of units are single-family detached homes, and neighborhoods such as Wyoming, Melrose Highlands, Cedar Park and Downtown each have their own character. Below is how the four services fit this city, with links to the page for each.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Different Melrose Problems',
      items: [
        { title: 'Inside the Victorian', text: 'Plaster walls, deep trim and lead-safe prep for a house that has been repainted for a century. See the interior painting page for room-by-room detail.' },
        { title: 'Outside under the trees', text: 'Clapboards and shingles on shaded lots near the Fells and Ell Pond, with a short New England season. See the exterior page.' },
        { title: 'The old-house kitchen', text: 'Old-house kitchens with solid boxes and tired doors, and when refinishing beats replacing.' },
        { title: 'Open-for-business buildings', text: 'Storefronts and mixed-use buildings painted around business hours and tenants.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A City Built Along the Tracks',
      paragraphs: [
        'Melrose’s layout still follows its rail history. Wyoming, Melrose Highlands and Cedar Park each grew around a depot, and Downtown sits between them. Walk from one to another and the houses change in scale and detail: larger Victorians with porches, smaller capes and bungalows, and in-fill from later decades.',
        'For a painter, each neighborhood implies different habits. Older Victorians usually mean scraping, carpentry and lead-safe practice. Smaller houses can mean faster interiors but still plaster and layered trim. Condos and apartments near the rail stops have shared walls, shared hallways and building rules.',
        'The Middlesex Fells Reservation on the western edge and Ell Pond near the center give the city a lot of tree cover. That is pleasant, and it also keeps many exterior walls damp.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Short Checklist for Any Melrose Painting Project',
      items: [
        'Find out the age of the building; anything before 1978 may have lead paint.',
        'Decide which rooms or walls matter most and which can wait.',
        'Check shaded walls and sills for soft wood before choosing colors.',
        'Photograph problem areas to send with an estimate request.',
        'Ask each painter to describe prep in writing.',
        'Think about the season; exteriors need dry, mild weather.',
        'Plan for where you or your tenants will be during work.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning Painting Across a Melrose Year',
      items: [
        { title: 'Spring inspection walk-around', text: 'Time to inspect exteriors for winter damage and to book the season. Interiors can start any time.' },
        { title: 'Peak outdoor season', text: 'Prime exterior season, with humidity as the main enemy for curing.' },
        { title: 'Second outdoor window and kitchen season', text: 'A second exterior window, and a good time for kitchens before the holidays.' },
        { title: 'Indoor projects while snow falls', text: 'Interior projects, cabinet work and planning for spring.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Among Painters in a Small City',
      paragraphs: [
        'Melrose is compact, so neighbors compare notes. That is useful, but it is no replacement for asking specific questions. Ask what the prep involves, how lead-safe work is handled in an older house, what happens if the weather changes, and who is on site each day.',
        'Ask for the scope in writing and compare it line by line. Two quotes that differ greatly often differ in prep, coats or what is included, not just in price.',
        'To start, describe the work using the online estimate form. The more detail you give about the age of the house, the rooms or walls involved and your timing, the more useful the first conversation will be.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Fits Which Starting Point',
      columns: ['Your situation', 'Start with', 'Why'],
      rows: [
        ['Peeling paint on shaded clapboards', 'Exterior painting', 'Moisture and prep decide how long new paint lasts.'],
        ['Cracked plaster and scuffed trim', 'Interior painting', 'Repairs come before color on old walls.'],
        ['Good cabinet boxes, tired doors', 'Cabinet refinishing', 'Cheaper than replacement when the layout works.'],
        ['Shop or office needing a refresh', 'Commercial painting', 'Scheduling around business hours is the main task.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Melrose, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Melrose with details on prep, timing and questions to ask.',
    },
    {
      q: 'How do I ask for a painting estimate in Melrose?',
      a: 'Use the online estimate form on the site. Describe the building, the age if you know it, what you want painted and your timing. Photos help if you can include them.',
    },
    {
      q: 'Why do so many Melrose homes need extra prep before painting?',
      a: 'Because most of the housing is older. Layers of old paint, plaster walls and wood siding that has weathered for decades all require more preparation than a newer house.',
    },
    {
      q: 'Does Melrose have different painting needs in Wyoming than in the Highlands?',
      a: 'The needs depend more on the age and construction of each house than on the neighborhood name, but both areas are mostly older housing. Tree cover, lot size and exposure change what an exterior needs.',
    },
    {
      q: 'Is it sensible to schedule inside and outside Melrose painting together?',
      a: 'Yes, many homeowners plan them in sequence. Interiors can go on in any season, while exterior work waits for dry, mild weather. Mention both when you request the estimate.',
    },
  ],
  links: [
    { label: 'Interior painting in Melrose', href: '/melrose/interior-painting', note: 'Plaster, trim and lead-safe habits in older houses.' },
    { label: 'Exterior painting in Melrose', href: '/melrose/exterior-painting', note: 'Siding, shade and the paint season.' },
    { label: 'Cabinet refinishing in Melrose', href: '/melrose/cabinet-refinishing', note: 'Kitchens in older homes.' },
    { label: 'Commercial painting in Melrose', href: '/melrose/commercial-painting', note: 'Shops, offices and apartment buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to start.' },
  ],
};
