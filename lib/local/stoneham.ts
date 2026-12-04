import type { CityProfile, LocalPage } from './types';

/*
 * STONEHAM, MA — research sheet.
 *
 * Sources consulted: stoneham-ma.gov (About Stoneham; Commercial Improvement
 * Program Guidelines), National Register nomination for the Central Square
 * Historic District (npgallery.nps.gov), NPS Middlesex Fells Reservation page,
 * NeighborhoodScout and Homes.com for approximate housing-age shares.
 * No permit facts are listed because no official Stoneham rule on paint was
 * opened and confirmed.
 */

export const stonehamProfile: CityProfile = {
  slug: 'stoneham',
  county: 'Middlesex County',
  zips: ['02180'],
  areas: ['Central Square', 'Stoneham Center', 'Colonial Park', 'Lindenwood', 'Bear Hill', 'Spot Pond shoreline'],
  housing:
    'About half of Stoneham’s homes are single-family detached. Commercial housing-data sites put roughly a quarter of the stock before 1939, about a third in a mid-century wave (capes and ranches), and about 28% between 1970 and 1999. Late-1800s houses from the shoe-manufacturing era sit near the center, while larger newer homes appear in Lindenwood, Bear Hill and Colonial Park.',
  ground:
    'Roughly one-third of the town lies inside the Middlesex Fells Reservation, and Spot Pond sits almost entirely within Stoneham. Lots near the reservation edge are wooded and shaded, which keeps siding damp longer, while the center around Main and Central Streets is a built-up crossroads.',
  landmarks: [
    'Middlesex Fells Reservation',
    'Spot Pond',
    'Stone Zoo',
    'Central Square Historic District (National Register)',
    'Stoneham Town Common',
  ],
  roads: ['Route 28 (Main Street)', 'Interstate 93', 'Central Street', 'Franklin Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'stoneham/interior-painting',
  title: 'Interior Painting in Stoneham, MA: Capes & Colonials',
  description:
    'Interior painting for Stoneham MA homes: 1940s capes, ranches, late-1800s houses. Lead-safe prep, trim, plaster repair and room-by-room planning.',
  h1: 'Interior Painting for Stoneham Homes',
  lede:
    'Walls, ceilings and trim in the capes, ranches and older houses around Stoneham Center, planned room by room and prepped for the age of the home.',
  intro: [
    'Walk through Stoneham and the housing tells you what an interior paint job will involve. Roughly a quarter of the homes in town were built before 1939, many during the shoe-manufacturing decades, and about a third come from the mid-century wave of capes and ranches. The rest is newer, from 1970 onward, with bigger houses toward Lindenwood and Bear Hill. Each era brings its own wall surfaces, its own trim, and its own surprises under the last coat.',
    'This page is about the inside of those houses: what a painter should look at before opening a can, which rooms in a Stoneham home tend to need the most attention, and how to compare estimates. To request a free estimate, use the online form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Each Stoneham Era Hides Under the Paint',
      intro: 'The age of the house decides the prep, so start by placing yours.',
      items: [
        {
          title: 'Late-1800s houses near the center',
          text: 'Plaster over lath, wide casings and many layers of old paint. Cracks that have been painted over for decades are common, and the oldest coats may contain lead.',
        },
        {
          title: 'Stoneham capes and ranches from the 1940s to 1960s',
          text: 'Smaller rooms, plaster or early gypsum board, and stock trim with many coats of oil-based enamel. Closets and knee-wall attic rooms on capes add cutting-in time.',
        },
        {
          title: 'Homes from the 1970s through the 1990s',
          text: 'Drywall walls, often with textured ceilings and builder-grade flat paint that scuffs. Paneling and wallpaper borders from the period are frequent removal jobs.',
        },
        {
          title: 'Newer and renovated houses',
          text: 'Taller ceilings, open plans and big wall runs where lap marks show. Planning the order of work matters more than the number of coats.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Plaster, Drywall and the Cracks You Keep Seeing',
      paragraphs: [
        'A hairline crack that returns every winter in a Stoneham cape is usually seasonal movement, not a failing wall. Heating season dries the house and the framing shifts a little; plaster and taped joints show it first. A patch that is only skim-coated and painted will often reopen. Better prep means cutting the crack open slightly, bridging it with mesh or tape, filling in thin layers and priming the repair so it does not flash through the finish coat.',
        'Water is the other cause. Older houses close to the wooded edge of the Middlesex Fells, where shade keeps exterior walls damp, can show brown stains or peeling paint on ceilings and exterior walls inside. Painting over a stain without finding the leak just hides it for a season. A good estimate includes a question about where the stain came from.',
        'Drywall rooms have their own tell: visible tape seams and nail pops. Those are fixed before priming, otherwise raking light from a window will show every one of them once the room is painted.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Lead-Safe Preparation in a Pre-1978 Stoneham House',
      intro:
        'Federal rules apply to paid work that disturbs paint in homes built before 1978, and a large share of Stoneham homes qualify. These are the practical steps to expect.',
      steps: [
        {
          title: 'Ask the age of the house first',
          desc: 'Any painter working on a pre-1978 home should ask, and should explain how lead paint will be handled if it is likely present.',
        },
        {
          title: 'Contain the work area',
          desc: 'Plastic sheeting on floors, doors closed, vents covered, and furniture removed or wrapped before sanding or scraping.',
        },
        {
          title: 'Avoid dry sanding and open flame',
          desc: 'Wet scraping, HEPA-vacuum sanders and chemical strippers keep dust down. Heat guns above a safe temperature and dry power sanding are the methods to rule out.',
        },
        {
          title: 'Clean to a visible standard',
          desc: 'HEPA vacuuming and wet wiping of floors, sills and trim at the end of the day, not just a sweep.',
        },
        {
          title: 'Keep children and pregnant family members out',
          desc: 'Rooms under prep should be off limits until cleanup is finished.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Finishes for Stoneham Rooms',
      intro: 'Sheen is a practical decision before it is a style one.',
      columns: ['Room', 'Common sheen', 'Why it fits', 'Watch for'],
      rows: [
        ['Cape bedrooms and dens', 'Flat or matte walls', 'Hides small wall waves in older plaster.', 'Scuffs easily near doors and headboards.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and tolerates steam.', 'Glossier sheens reveal patching, so prep has to be thorough.'],
        ['Stair halls and entries', 'Eggshell or satin', 'Handles hands and shoes along a narrow path.', 'Hard to touch up after the first year if sheen differs.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Durable and easy to clean on busy surfaces.', 'Gloss telegraphs dents and old drips; sand and fill first.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides roller marks.', 'Dark stains need a stain-blocking primer.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Stoneham Interior Estimate',
      intro: 'Bring these to any painter walking your house.',
      items: [
        'Do you ask when my house was built, and what is your plan if lead paint is likely?',
        'Which cracks, nail pops and stains will you repair, and how?',
        'Is primer included on patched areas and on any bare wood?',
        'How many coats will walls, ceilings and trim receive?',
        'How will furniture, floors and stairs be protected?',
        'Who is on site each day, and what is the daily cleanup routine?',
        'What happens if you find damaged plaster behind wallpaper?',
        'How are paint colors tested on my walls before the full room is done?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Stoneham Year',
      items: [
        {
          title: 'February and March, dry-air season',
          text: 'Dry heated air makes cracks visible. It is a quiet time to book, but ventilation for fumes is limited with windows shut.',
        },
        {
          title: 'Open-window weeks in May and June',
          text: 'Open windows help drying and odor. Humidity rises, so allow cure time before moving furniture back.',
        },
        {
          title: 'Humid July and August near the Fells',
          text: 'Heavy humidity near the Fells and Spot Pond slows drying of some coatings, particularly in baths and basements.',
        },
        {
          title: 'September and October before the heat comes on',
          text: 'Good drying conditions, and finishing before the heating season avoids dust and fumes circulating through the vents.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Stoneham cape was built in the 1940s. Does it need lead-safe painting?',
      a: 'Homes built before 1978 are covered by the federal rule for paid work that disturbs paint, and a 1940s cape qualifies. That usually means containment, wet methods and thorough cleanup rather than dry sanding. Ask any painter how they handle it before signing.',
    },
    {
      q: 'Should I fix plaster cracks before painting or just paint over them?',
      a: 'Repair first. Painting directly over a crack usually brings it back within a heating season. Cracks are normally opened slightly, bridged and filled in thin layers, then primed.',
    },
    {
      q: 'Can interior trim in an older house be painted without stripping it?',
      a: 'Often yes. If the old paint is stable, the trim is cleaned, sanded smooth with lead-safe methods, spot-primed and recoated. Stripping is reserved for heavy buildup, peeling, or detail that is clogged.',
    },
    {
      q: 'How long should a bedroom take to paint in a small cape?',
      a: 'It depends on prep, ceiling height and trim, so the answer varies by room. Planning for patching and drying time between coats is more realistic than assuming a single day.',
    },
    {
      q: 'Is it safe to stay in the house while rooms are painted?',
      a: 'Most people do, with ventilation and with prepped rooms closed off. In pre-1978 houses, children and pregnant family members should stay away from the work area until cleanup is complete.',
    },
    {
      q: 'What causes brown stains on my ceiling near an exterior wall?',
      a: 'Usually water from a roof, flashing or gutter problem, or condensation. The source should be found and fixed first; stain-blocking primer then keeps the mark from showing through.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Stoneham homes',
      href: '/stoneham/exterior-painting',
      note: 'Siding, trim and shade from the Fells edge, seen from the outside.',
    },
    {
      label: 'Cabinet refinishing in Stoneham',
      href: '/stoneham/cabinet-refinishing',
      note: 'Kitchens in capes and ranches are often painted along with the rooms.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer explanation of what the rules and risks mean in practice.',
    },
    {
      label: 'Interior guide for Massachusetts homes',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'Surface prep and paint choices beyond one town.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'stoneham/exterior-painting',
  title: 'Exterior House Painting in Stoneham, MA',
  description:
    'Exterior painting in Stoneham MA: wood and vinyl siding, shaded lots near the Fells, spring-to-fall scheduling and the prep that makes paint last.',
  h1: 'Exterior Painting for Stoneham Houses',
  lede:
    'Siding, trim, porches and doors on Stoneham homes, from shaded wooded lots by the Fells to older streets near Central Square.',
  intro: [
    'Stoneham is unusual for an inner-suburb town because about a third of it lies in the Middlesex Fells Reservation, and Spot Pond sits almost entirely inside its borders. Houses at the reservation edge live under tall trees. Shade means slower drying after rain, algae on north-facing walls and trim that stays damp. Houses on open streets nearer Main Street see more direct sun, which fades color and dries out wood faster.',
    'That mix means one exterior plan does not fit all of Stoneham. The sections below cover what exposure does to paint, how to read your siding, when the weather allows good work, and what to ask before agreeing to an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Shade, Sun and the Fells: Reading Your Lot’s Exposure',
      paragraphs: [
        'Walk around your house in the morning after a rain. The walls still wet at ten o’clock are where paint will fail first. On lots backing up to the Fells or shaded by old maples and pines, that is often the whole north side, plus the lower courses of siding where splash-back and leaf litter hold moisture against the wall.',
        'On the south and west sides the opposite problem shows up: ultraviolet light breaks down the binder in paint, which chalks and fades, and wood trim cracks along the grain. Window sills and horizontal surfaces take the worst of it because they face the sky.',
        'A sound exterior plan treats those sides differently: more cleaning and mildew treatment where it is damp, extra attention to sealing end grain and horizontal surfaces where it is sunny, and gutters that actually carry water away from walls.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Stoneham Houses',
      intro: 'Each surface needs its own preparation.',
      columns: ['Siding', 'Where it shows up', 'Prep that matters', 'Common failure'],
      rows: [
        ['Painted wood clapboard', 'Late-1800s houses and many capes', 'Scrape loose paint, sand edges, prime bare wood, caulk joints.', 'Peeling at butt joints and the lowest courses.'],
        ['Wood shingles', 'Capes and shingle-style homes', 'Careful cleaning, back-priming not possible, so thorough coverage.', 'Mildew and thin coating on rough surfaces.'],
        ['Vinyl or aluminum, painted', 'Mid-century homes that were resided', 'Clean and use a coating made for that substrate.', 'Fading, and warping if very dark colors are chosen on vinyl.'],
        ['Fiber-cement and composite trim', 'Newer homes and renovations', 'Prime cut edges, follow manufacturer guidance.', 'Edge swelling where water sits.'],
        ['Brick or masonry trim', 'Steps, chimneys, foundation bands', 'Dry fully, use breathable masonry coatings.', 'Trapped moisture causing blisters.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'When the Weather Allows Good Exterior Work Here',
      intro: 'Paint cures chemically, so air and surface temperature matter as much as dryness.',
      items: [
        {
          title: 'Late April to early June',
          text: 'Walls have dried from winter, nights are warming, and pollen is the main nuisance. A strong window for scraping and priming.',
        },
        {
          title: 'June to September',
          text: 'The longest reliable run, though shaded walls near the Fells may need an extra drying day after storms and heat-day coatings can dry too fast on sun-facing sides.',
        },
        {
          title: 'Dew-point watch, late September into October',
          text: 'Cooler, steadier weather and less humidity. Watch overnight lows and morning dew, which can leave a film on surfaces.',
        },
        {
          title: 'Winter lull for planning and ice checks',
          text: 'Generally not the time for painting siding. It is a good time to plan color, book a spot and inspect for ice damage.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Good Exterior Prep Looks Like on a Stoneham House',
      steps: [
        {
          title: 'Wash and treat mildew',
          desc: 'Gentle washing and a mildew treatment on north walls, then enough drying time. Pressure that is too high can drive water behind clapboards.',
        },
        {
          title: 'Scrape and sand feathered edges',
          desc: 'Loose paint comes off down to a sound edge. On pre-1978 homes, lead-safe work practices apply, with ground protection and cleanup.',
        },
        {
          title: 'Repair rot and loose boards',
          desc: 'Soft wood at sills, corner boards and porch posts is replaced or repaired before painting; coating over rot only hides it.',
        },
        {
          title: 'Prime bare spots and caulk joints',
          desc: 'Bare wood gets primer. Gaps at trim and siding joints are sealed with flexible exterior caulk, not left open.',
        },
        {
          title: 'Apply finish coats in suitable weather',
          desc: 'Two coats of exterior paint, applied when temperatures and dew point fall within the label’s range.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Stoneham Exterior Problems Worth Spotting Early',
      items: [
        {
          title: 'Algae film on shaded Stoneham walls',
          text: 'Algae and mildew from shade and damp. Cleaning and a mildew-resistant finish help, and trimming back branches helps more.',
        },
        {
          title: 'Peeling at the bottom courses',
          text: 'Moisture rising or splashing from the ground. Check grading, gutters and splash from the roof edge.',
        },
        {
          title: 'Cracked paint across sills and rake boards',
          text: 'Sun and weather exposure on horizontal surfaces. Often needs sanding and a heavier build of primer.',
        },
        {
          title: 'Dark streaks below gutters',
          text: 'Overflowing or leaking gutters. Fix the gutter first or new paint will streak within a season.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Agree to an Exterior Estimate',
      items: [
        'How will you handle pre-1978 paint on my house?',
        'Which sides will get mildew treatment or extra priming?',
        'Is rot repair or carpentry in the estimate or listed separately?',
        'What temperature and weather conditions do you work within?',
        'How many coats and what kind of primer will be used?',
        'How will you protect shrubs, walks and the driveway?',
        'If my house is on or near Central Square, have you checked whether review of exterior colors applies?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Stoneham?',
      a: 'Generally late spring through early fall, when daytime temperatures suit the paint label and walls are dry. Shaded walls near the Fells can need extra drying time after rain.',
    },
    {
      q: 'Why does the north side of my Stoneham house keep turning green?',
      a: 'Shade and trapped moisture encourage algae and mildew. Cleaning, a mildew-resistant coating, trimmed branches and working gutters all reduce it.',
    },
    {
      q: 'Is it okay to paint my vinyl siding in Stoneham?',
      a: 'It can, using paint formulated for vinyl and a color not much darker than the original, since dark colors absorb heat and can warp panels. Check manufacturer guidance.',
    },
    {
      q: 'Do I need approval to repaint my house near Central Square?',
      a: 'Central Square is a National Register historic district, but National Register listing alone does not control private paint choices. Whether local review applies to your address is a question for the town, so confirm with Stoneham before choosing colors.',
    },
    {
      q: 'How do I know if the peeling on my older house contains lead?',
      a: 'If the house predates 1978, assume it might. A test kit or certified testing can confirm, and paid contractors disturbing paint on such homes must follow federal lead-safe work practices.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Stoneham',
      href: '/stoneham/interior-painting',
      note: 'The inside story for the same houses.',
    },
    {
      label: 'Commercial painting in Stoneham',
      href: '/stoneham/commercial-painting',
      note: 'Storefronts and offices along Main and Central Streets.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle freeze-thaw and humidity.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What to know before scraping an old house.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'A denser, older housing stock with different issues.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'stoneham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Stoneham, MA | Kitchen Update',
  description:
    'Cabinet refinishing for Stoneham MA kitchens: cape and ranch layouts, oak and maple doors, spray vs brush, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Stoneham',
  lede:
    'Repainting and refinishing cabinet boxes and doors in Stoneham’s capes, ranches and older houses, without tearing out the kitchen.',
  intro: [
    'Many Stoneham kitchens are small and fixed. A mid-century cape or ranch often has a galley or L-shaped room with the sink under a window, the refrigerator in a set alcove and cabinets that were built to fit exactly. Replacing them means resizing countertops, redoing flooring edges and sometimes moving plumbing. For a lot of homeowners that makes refinishing the practical choice, as long as the cabinet boxes are sound.',
    'This page covers how to judge your cabinets, what refinishing involves, how the finish choices compare, and which questions are worth asking. Request a free estimate with the online form when you are ready for someone to look at your kitchen.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Stoneham Kitchen Decision',
      intro: 'The right answer depends on the boxes, not on the doors.',
      columns: ['Option', 'Good when', 'Not great when', 'Disruption'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid, layout works, doors are intact.', 'Doors are warped, swollen or water-damaged.', 'Doors off for several days; kitchen usable with care.'],
        ['Reface', 'You want new door styles on the same boxes.', 'Box faces are damaged or the layout is the problem.', 'More than refinishing, less than replacing.'],
        ['Replace', 'Layout, storage or structure no longer works.', 'The kitchen is small and fixed and the budget is tight.', 'Highest: demolition, counters, flooring, possibly plumbing.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Types You See Around Stoneham',
      items: [
        {
          title: 'Galley and L-shape kitchens in 1940s to 1960s capes',
          text: 'Painted wood or early plywood cabinets, often with many coats of old enamel. Heavy buildup is common and needs careful sanding.',
        },
        {
          title: 'Ranch kitchens with long wall runs',
          text: 'Long uppers and lowers in oak or birch veneer. Wood grain fills well when a paint finish is chosen.',
        },
        {
          title: 'Older houses with kitchens renovated decades ago',
          text: 'Laminate-faced or thermofoil doors need specific bonding primers; some thermofoil peels and cannot be refinished well.',
        },
        {
          title: 'Newer homes with custom or semi-custom cabinets',
          text: 'Good boxes with a finish that has dated. Often a straight repaint or restain.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'The Refinishing Sequence for a Stoneham Kitchen',
      steps: [
        {
          title: 'Inspect and label',
          desc: 'Doors and drawer fronts are numbered, hardware is removed and bagged, and damaged edges or hinge holes are noted.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Kitchen cabinets collect cooking residue. Skipping a true degreasing is the main reason new finishes peel near the stove.',
        },
        {
          title: 'Sand, fill and prime',
          desc: 'Surface sanding for adhesion, wood filler on damage, and a bonding primer suited to the cabinet material.',
        },
        {
          title: 'Spray or brush and roll the finish',
          desc: 'Cabinet-grade enamel in thin coats with light sanding between them, for a smooth, durable surface.',
        },
        {
          title: 'Cure before reinstalling',
          desc: 'Doors need time to harden before being rehung, or the finish can dent and stick at the edges.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Spray, Brush or Roll: What Shows in the Finished Doors',
      paragraphs: [
        'A sprayed finish usually looks smoother, with no brush marks, and covers edges and profiles evenly. It also needs masking, ventilation and a controlled space, which can be hard in a small cape. Brushed and rolled finishes are more forgiving in a tight house, with a slightly visible texture that some people like on traditional painted cabinets.',
        'Door style matters too. Flat slab doors show every imperfection in a glossy finish. Raised-panel doors hide minor flaws but have grooves where paint can pool and drip if applied too heavily.',
        'Color is the other half. White and off-white cover many sins and brighten small rooms, but show grease and hand marks sooner. Mid-tone grays, greens and navy hide wear better. Test a swatch on a door in the actual light of your kitchen, since a north-facing window changes color a lot.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Cabinet Set a Candidate for Refinishing?',
      items: [
        'The boxes are solid wood or sound plywood, not swollen near the sink.',
        'Doors are flat and square, with no deep cracks at the joints.',
        'Drawers slide, and the hardware can be replaced or tightened.',
        'The layout still fits how you cook and store things.',
        'You are comfortable with a few days without doors.',
        'Any thermofoil or laminate has been checked for peeling.',
        'Old finish has been checked for lead if it predates 1978; ask the painter how it will be handled.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around a Stoneham Household',
      items: [
        {
          title: 'Cold-month cabinet jobs with closed windows',
          text: 'Cabinet work is indoor, but closed windows limit ventilation, so schedule around heating and fume control.',
        },
        {
          title: 'April and May curing conditions',
          text: 'Moderate humidity and open windows help curing. A good time before summer cooking and gatherings.',
        },
        {
          title: 'Sticky-finish risk in a humid Stoneham July',
          text: 'High humidity slows curing and can leave a tacky finish. Air conditioning or dehumidifiers matter.',
        },
        {
          title: 'Finishing a kitchen ahead of Thanksgiving',
          text: 'Allow a margin of weeks, not days, if you want a finished kitchen for company.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my 1950s Stoneham cape cabinets be refinished instead of replaced?',
      a: 'Often yes, if the boxes are sound and the layout works. Painted wood cabinets from that era usually take a new finish well after proper degreasing, sanding and priming. Water-damaged boxes under the sink are the usual exception.',
    },
    {
      q: 'Will paint chip on cabinets the way it does on old trim?',
      a: 'A properly prepped cabinet-grade finish resists chipping far better than a single wall coat. Edges and areas around handles take the most wear, so thorough sanding and primer matter.',
    },
    {
      q: 'Will laminate or thermofoil doors in my Stoneham kitchen take paint?',
      a: 'Some can, with a bonding primer. Thermofoil that is peeling or heat-damaged near the oven usually cannot be fixed reliably and may need new doors.',
    },
    {
      q: 'How long will my kitchen be without cabinet doors?',
      a: 'Doors and drawer fronts are typically removed for several days to a couple of weeks, depending on prep, coats and cure. Boxes are often finished in place.',
    },
    {
      q: 'Do I have to move everything out of the cabinets?',
      a: 'Yes, emptying cabinets and drawers is normally required, and you should plan temporary storage for dishes and food while the work is underway.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Stoneham',
      href: '/stoneham/interior-painting',
      note: 'Walls and trim that go with a new cabinet finish.',
    },
    {
      label: 'Cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader comparison with cost factors and lifespan.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'How sheen affects scrubbing and appearance.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'Another nearby town with a different mix of kitchen ages.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'stoneham/commercial-painting',
  title: 'Commercial Painting in Stoneham, MA',
  description:
    'Commercial painting for Stoneham MA businesses: Central Square storefronts, Main Street offices, after-hours scheduling and low-odor coatings.',
  h1: 'Commercial Painting Around Central Square and Main Street',
  lede:
    'Storefronts, offices, medical suites and multi-unit buildings in Stoneham, scheduled so the business keeps running.',
  intro: [
    'Stoneham’s commercial life concentrates where Main Street meets Central Street, at the crossroads the National Register nomination for Central Square describes as the heart of the town. Around it are older mixed-use buildings with apartments over shops, office suites in converted houses, and newer one- and two-story commercial blocks. Route 28 carries a steady flow of customers past many of them, and Interstate 93 is close.',
    'Painting a business is different from painting a home: the building has to stay open, the schedule has to fit around customers, and the finish must handle wear. This page lays out what that planning involves.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Keeping a Stoneham Business Open While It Is Painted',
      steps: [
        {
          title: 'Walk the site at business hours',
          desc: 'Seeing customer flow, deliveries and peak times shows which areas can be worked first and which must wait.',
        },
        {
          title: 'Divide the space into zones',
          desc: 'Work moves one section at a time, with signs, barriers and a clear path for staff and visitors.',
        },
        {
          title: 'Choose a shift',
          desc: 'Evenings, early mornings and weekends for retail and restaurants; weekends for offices with weekday traffic.',
        },
        {
          title: 'Control odor and dust',
          desc: 'Low-VOC coatings, ventilation and sealed work areas, especially near food, patients or sensitive equipment.',
        },
        {
          title: 'Open on time',
          desc: 'Rooms are cleaned and checked before the next business day, with fresh paint kept away from traffic.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types in Stoneham’s Business Districts',
      items: [
        {
          title: 'Shops with apartments overhead',
          text: 'Exterior work has to coordinate with residents, and interior hallways are shared space with different needs from the storefront.',
        },
        {
          title: 'Storefronts near Central Square',
          text: 'Trim, window frames, awnings and signage bands in view of the street. Surface condition and color coordination are the main goals.',
        },
        {
          title: 'Office suites and converted houses',
          text: 'Old plaster walls, many doors and trim runs. Interior work often requires working around desks and records.',
        },
        {
          title: 'Newer commercial blocks',
          text: 'Large drywall areas, metal doors and frames, exposed ceilings in some spaces.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Color and Condition at the Street Edge',
      paragraphs: [
        'The town’s Commercial Improvement Program guidelines say exterior colors should be coordinated and appropriate to a building’s style and its neighbors, and that historic buildings should use era-appropriate colors. Those are guidelines for that program, not a promise of what every address needs, but they show what the town considers good practice at the street.',
        'In practice that points to a restrained palette. Choose a base color and one or two trim colors and keep them consistent across trim, doors and shutters. Dark colors on south-facing storefronts fade faster, and color that fights a neighbor’s building can draw comment.',
        'If your building is in or near the Central Square district, ask the town whether any review applies before ordering paint. National Register listing by itself does not control paint, but local rules vary.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Stoneham Commercial Surface',
      columns: ['Surface', 'Coating type', 'Why', 'Note'],
      rows: [
        ['Interior walls in retail', 'Washable acrylic, eggshell or satin', 'Scuff resistance without glare.', 'Test color under store lighting.'],
        ['Kitchen and restaurant areas', 'Durable epoxy or semi-gloss', 'Frequent cleaning and moisture.', 'Odor and cure time matter.'],
        ['Metal doors and rails', 'Direct-to-metal or primed enamel', 'Adhesion and rust control.', 'Treat rust before coating.'],
        ['Exterior wood or fiber-cement trim', 'Exterior acrylic', 'Flexible with temperature swings.', 'Prime bare wood.'],
        ['Exposed ceilings and ducts', 'Sprayed flat coating', 'Fast coverage and uniform look.', 'Masking and cleanup are major tasks.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Stoneham Business Owner Should Confirm First',
      items: [
        'Which hours the work will happen and which areas will be closed.',
        'Whether you own the building or need landlord approval for color and work.',
        'How odor will be controlled around customers and staff.',
        'The plan for protecting inventory, fixtures and equipment.',
        'Whether tenants above or beside you need notice.',
        'The sequence if exterior and interior work both take place.',
        'How touch-ups and future color matching will be handled.',
        'How final walk-through and sign-off work.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Timing for Stoneham Commercial Work',
      items: [
        {
          title: 'Late winter and early spring',
          text: 'Interior work in slower retail months. Exterior surfaces are still too cold for most coatings.',
        },
        {
          title: 'May to September',
          text: 'The main exterior season along Main and Central Streets, balanced against summer events and busy periods.',
        },
        {
          title: 'October',
          text: 'Last dependable weeks outdoors before nights turn cold.',
        },
        {
          title: 'Stay out of the December retail rush',
          text: 'Retail and restaurants usually avoid construction. Plan around it.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Stoneham store stay open while its interior is painted?',
      a: 'Often yes, with zoned work, low-odor coatings and off-hours shifts. The plan depends on the layout, how customers move through it and what is sold.',
    },
    {
      q: 'Does a storefront on Central Square have to follow historic color rules?',
      a: 'Not automatically. Central Square is a National Register district, which does not itself control private paint. Check with the town about local review, and note the town’s improvement guidelines favor era-appropriate colors on historic buildings.',
    },
    {
      q: 'What paint is best for an office with heavy foot traffic?',
      a: 'A washable acrylic in eggshell or satin on walls, and semi-gloss on doors and trim, handles scuffs and cleaning well.',
    },
    {
      q: 'Who decides the color when I rent a Stoneham storefront?',
      a: 'Usually the lease controls it. Many landlords require written approval for exterior colors, so get that before ordering paint.',
    },
    {
      q: 'How is painting a mixed-use building with apartments upstairs handled?',
      a: 'Residents typically get notice, work areas are separated, and shared hallways and stairs are scheduled so people can still reach their homes safely.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Stoneham',
      href: '/stoneham/exterior-painting',
      note: 'Weather and surface issues that also apply to buildings.',
    },
    {
      label: 'Interior painting in Stoneham',
      href: '/stoneham/interior-painting',
      note: 'Residential rooms and trim, if the building has apartments.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and coating selection in more depth.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'A much denser commercial market, for comparison.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Use the online form to describe the space.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const stonehamPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const stonehamHub: LocalPage = {
  key: 'stoneham',
  title: 'Painters in Stoneham, MA | Mass Painters Pro',
  description:
    'Painting in Stoneham MA: interior, exterior, cabinet refinishing and commercial work, explained by house age, shade near the Fells and Central Square.',
  h1: 'Painting in Stoneham, Massachusetts',
  lede:
    'A town guide to painting a Stoneham home or business: what the housing stock, the Fells and Central Square mean for each project.',
  intro: [
    'Stoneham is small, but its buildings come from several different periods. There are late-1800s houses from the shoe-manufacturing era near the center, a large mid-century band of capes and ranches, a later run of homes from 1970 to 1999, and bigger newer houses toward Lindenwood, Bear Hill and Colonial Park. Roughly half the homes are single-family detached.',
    'The setting adds its own variables. About a third of the town is inside the Middlesex Fells Reservation, Spot Pond sits almost entirely within the town, and Stone Zoo is on its shore. Wooded edges mean damp, shaded walls, while Central Square is a built-up crossroads with older commercial buildings.',
    'Mass Painters Pro is a painting contractor serving Massachusetts. This page ties the local facts to four services; use the online form for a free estimate.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Matched to How Stoneham Is Built',
      items: [
        {
          title: 'Rooms inside Stoneham homes',
          text: 'Plaster and drywall rooms in capes, ranches and older houses, with lead-safe preparation for pre-1978 homes. See the interior page.',
        },
        {
          title: 'Clapboard, shingle and trim on Stoneham exteriors',
          text: 'Siding and trim that deal with shade near the Fells and sun on open streets. See the exterior page.',
        },
        {
          title: 'Tight cape and ranch kitchens in Stoneham',
          text: 'Compact cape and ranch kitchens where replacement is disruptive. See the cabinet page.',
        },
        {
          title: 'Downtown storefronts and offices',
          text: 'Storefronts, offices and mixed-use buildings around Main and Central Streets. See the commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town Shaped by the Fells and Spot Pond',
      paragraphs: [
        'Looking at a map of Stoneham, the green area on the south and west edges stands out. The Middlesex Fells is among the earliest reservations created by the Metropolitan Parks Commission, and a third of Stoneham sits inside it. Homes along that boundary live with trees, leaf litter and shade.',
        'For paint, that is a real effect. Shade keeps siding wet after storms, so algae shows up on north-facing walls and moisture works at the lowest courses of clapboard. A home on a sunny open street faces fading and cracked trim instead.',
        'Stone Zoo and the walking trails bring visitors to town, but the everyday reality for most owners is simply maintenance: how long a coat lasts depends on the lot more than the calendar.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painter’s Calendar for Stoneham',
      items: [
        {
          title: 'January through March: rooms and cabinets first',
          text: 'Interior rooms, cabinets and planning. Outdoor paint is not suitable for most coatings in the cold.',
        },
        {
          title: 'Spring thaw and exterior prep',
          text: 'Exterior inspection, scraping and priming as surfaces dry and warm.',
        },
        {
          title: 'Peak summer for exterior work',
          text: 'Peak exterior time, with attention to humidity near the Fells and heat on sunny walls.',
        },
        {
          title: 'October and November',
          text: 'Last exterior jobs, then interiors before the holidays.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Short Checklist Before You Start Any Stoneham Project',
      items: [
        'Find out roughly when the building was built; before 1978 changes how prep is done.',
        'Note any water stains, peeling or soft wood so they are part of the estimate.',
        'Decide whether trim or cabinets are included, not only walls.',
        'Ask how rooms, plants and floors will be protected.',
        'If you are near Central Square, ask the town about any local review of exterior colors.',
        'Collect two or three written estimates with matching scope.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Request to Finished Room',
      steps: [
        {
          title: 'Send the online form',
          desc: 'Describe the property, the rooms or surfaces, and what you want changed.',
        },
        {
          title: 'Site visit and scope',
          desc: 'Someone looks at the surfaces, condition and access to scope the work.',
        },
        {
          title: 'Review the written estimate',
          desc: 'Compare scope line by line, not only the total.',
        },
        {
          title: 'Schedule around your life or business',
          desc: 'Work is slotted into suitable weather or off-hours.',
        },
        {
          title: 'Walk through at the end',
          desc: 'Check finish, edges and cleanup before the job is closed.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Central Square and the Town Center',
      paragraphs: [
        'The Central Square Historic District is listed on the National Register of Historic Places and sits at the crossroads of Main and Central Streets. The nomination notes alteration over time rather than demolition, so older buildings remain in daily use as shops, offices and apartments.',
        'Listing on the National Register does not by itself regulate what private owners paint. Whether any local review applies to a specific address is a question for the town. The Commercial Improvement Program guidelines on the town website do express a preference for coordinated, era-appropriate colors on historic buildings.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What should I know about painting an older house in Stoneham?',
      a: 'If it was built before 1978, expect lead-safe preparation: containment, wet methods and careful cleanup. Plaster repair and rot repair usually come before any new paint.',
    },
    {
      q: 'Does living near the Middlesex Fells affect exterior paint?',
      a: 'It can. Shaded, wooded lots stay damp longer, which encourages mildew and peeling on lower walls, so cleaning, priming and drainage matter more.',
    },
    {
      q: 'Do you serve both homes and businesses in Stoneham?',
      a: 'Mass Painters Pro offers interior, exterior, cabinet and commercial painting across Massachusetts. The online form is the way to ask about a specific Stoneham property.',
    },
    {
      q: 'Is it better to paint rooms in winter or summer in Stoneham?',
      a: 'Interiors can be done year-round. Cooler months are quieter for scheduling, while spring and fall let windows stay open for ventilation and drying.',
    },
    {
      q: 'How do I get a quote for a Stoneham project?',
      a: 'Use the free estimate form on the site, describe the work and send photos if you can. It gives the painter what is needed to plan a visit.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Stoneham',
      href: '/stoneham/interior-painting',
      note: 'Rooms, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Stoneham',
      href: '/stoneham/exterior-painting',
      note: 'Siding and shade.',
    },
    {
      label: 'Cabinet refinishing in Stoneham',
      href: '/stoneham/cabinet-refinishing',
      note: 'Kitchens in capes and ranches.',
    },
    {
      label: 'Commercial painting in Stoneham',
      href: '/stoneham/commercial-painting',
      note: 'Storefronts and offices.',
    },
    {
      label: 'Free estimate form',
      href: '/contact',
      note: 'Start here.',
    },
  ],
};
