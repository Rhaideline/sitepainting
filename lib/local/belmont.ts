import type { CityProfile, LocalPage } from './types';

/*
 * BELMONT, MA.
 *
 * Research notes (belmont-ma.gov could not be opened from this environment, so
 * no PermitFact is included; local review is described only as "check with the
 * town" and never as a quoted rule):
 *  - Housing age: published housing data puts Belmont's median year built near
 *    1938, with more than half of the homes built before 1939; Homes.com lists
 *    a median of 1934 for the Belmont Center area.
 *  - The town has a Historic District Commission that reviews exterior changes
 *    visible from a public way inside its local districts (search listing of
 *    belmont-ma.gov, Chapter 40C).
 */

export const belmontProfile: CityProfile = {
  slug: 'belmont',
  county: 'Middlesex County',
  zips: ['02478'],
  areas: ['Belmont Center', 'Waverley Square', 'Cushing Square', 'Payson Park', 'Winn Brook', 'Belmont Hill'],
  housing:
    'Belmont is an early streetcar suburb of Boston and Cambridge, and the housing shows it. Published housing data puts the median year built near 1938, with more than half of the homes dating from before 1939; around Belmont Center the median is closer to 1934. That means a town of Colonials, Tudors, Victorians, bungalows and a good share of two-family houses, most of them with plaster walls, original wood trim and exterior paint layers that start well before 1978.',
  ground:
    'Belmont sits on the rolling land between the Charles River basin and the Mystic watershed, with Belmont Hill rising on the west side and wooded reservation land along Beaver Brook. Tree cover is heavy on many streets, which keeps north and east walls damp and slow to dry, and leaf litter and shade feed mildew on siding and trim.',
  landmarks: [
    'Belmont Hill',
    'Beaver Brook Reservation',
    'Mass Audubon Habitat Education Center and Wildlife Sanctuary',
    'Belmont Center commuter rail station on the Fitchburg line',
    'Waverley Square',
    'Cushing Square',
  ],
  roads: ['Route 60 (Pleasant Street)', 'Trapelo Road', 'Concord Avenue', 'Common Street', 'Belmont Street', 'Route 2'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'belmont/interior-painting',
  title: 'Interior Painting in Belmont, MA: Plaster & Old Trim',
  description:
    'Interior painters for Belmont MA homes built before 1939: plaster repair, lead-safe prep on old trim, and finish choices that suit Tudors and Colonials.',
  h1: 'Interior Painting for Belmont Homes',
  lede:
    'Plaster walls, built-in cabinetry and a century of trim paint: how interior work is planned in a town where most houses predate 1939.',
  intro: [
    'Belmont is known as the Town of Homes, and the numbers behind that nickname matter to anyone repainting inside one. Published housing data puts the median home here at about 1938, and more than half of the houses were built before 1939. Walk into a typical Belmont living room and you are standing in a room with plaster walls, a picture rail or deep crown, and woodwork that has been painted many times by many owners.',
    'That changes what a good interior paint job looks like. The color is the last ten percent. The first ninety is deciding which cracks are cosmetic, which are moving, what is under the trim paint, and how the dust from sanding will be kept out of the rest of the house. This page walks through those decisions for the kinds of rooms Belmont homeowners actually have.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a 1930s Belmont Interior Is Made Of',
      paragraphs: [
        'Around Belmont Center, Cushing Square and the streets running toward Waverley Square, the typical house went up in the first decades of the twentieth century. Walls are usually plaster on wood lath, finished with a skim coat that has hairline cracks at every window corner and where the wall meets the ceiling. Those cracks follow seasonal movement of the frame, and they come back if they are only filled and painted over.',
        'Plaster behaves differently from drywall under paint. It is harder, it holds old layers of oil-based and latex paint, and it can be patchy in how it absorbs primer. A repaint that skips spot-priming over repaired plaster shows the patches as dull blotches in raking light, especially in the long afternoon sun of a west-facing Belmont Hill living room.',
        'Woodwork is the other half of the story. Original baseboards, door casings, window stools and built-in china cabinets often carry a hard, glossy enamel. Fresh paint will not bond to that without sanding or a bonding primer, which is why the trim usually takes more of the schedule than the walls.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Lead-Safe Questions for a Pre-1978 Belmont House',
      intro:
        'Nearly every Belmont house older than 1978 may have lead in some layer of its paint. These are the questions worth asking any painter before sanding starts.',
      items: [
        'Will the work disturb more than a small area of painted surface in a house built before 1978, and how will that be handled under the federal EPA renovation rule?',
        'Who on the crew is trained in lead-safe work practices, and can they show it?',
        'How will the work area be sealed from the rest of the house, including floors and vents?',
        'Will sanding be wet or done with a HEPA-vacuum attachment instead of dry power sanding?',
        'Is a child under six or someone pregnant living in the house, and does that change the plan?',
        'What is the cleanup method at the end, and will it include HEPA vacuuming and wet wiping?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Room-by-Room Problems in Belmont’s Older Houses',
      intro: 'The same houses produce the same repaint headaches. Here is where they usually show up.',
      items: [
        {
          title: 'Stairwell and second-floor ceilings',
          text: 'Tall plaster ceilings with decades of water stains from old leaks. Stain-blocking primer goes on before paint, and any active leak gets found first.',
        },
        {
          title: 'Built-in bookcases and window seats',
          text: 'Shelves are often oil-painted and slightly tacky. They need a thorough degloss and a hard-curing enamel so books do not stick to them.',
        },
        {
          title: 'Kitchen walls near the stove in two-family houses',
          text: 'A lot of Belmont’s two-families have kitchens that were never ventilated. Grease film has to be washed off before any primer will hold.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Plaster Repaint Moves from Cracks to Final Coat',
      intro: 'The sequence below is the one that keeps hairline cracks from reappearing within a season or two.',
      steps: [
        {
          title: 'Map the cracks and soft spots',
          desc: 'Tap the walls and ceiling to find plaster that has come away from the lath. Loose sections get reattached or cut out; they are not skimmed over.',
        },
        {
          title: 'Open and fill the moving cracks',
          desc: 'Cracks that reopen every winter are cut into a V, taped with mesh or paper tape and set with compound, which tolerates a little movement.',
        },
        {
          title: 'Skim the rough areas',
          desc: 'Where decades of paint have built up ridges, a thin skim coat evens the surface so a roller does not show texture changes.',
        },
        {
          title: 'Prime with the right primer',
          desc: 'Bare plaster and patches get a primer sealer; glossy trim gets a bonding primer. Skipping this step causes flashing in the finish.',
        },
        {
          title: 'Cut in trim before rolling walls',
          desc: 'Doing woodwork first lets each coat cure so taping against it later does not lift paint.',
        },
        {
          title: 'Two finish coats, then a walk-through',
          desc: 'Walls get two coats with light checked from the window side. Touch-ups happen before furniture goes back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Sheen for Plaster Walls and Painted Wood',
      intro: 'Sheen decides how much of the wall’s history shows. Matte hides, gloss reveals.',
      columns: ['Surface', 'Sheen to consider', 'Why in an older Belmont house', 'Watch out for'],
      rows: [
        ['Plaster walls with ripples', 'Flat or matte', 'Absorbs light and softens uneven surfaces.', 'Scuffs more easily in hallways and kids’ rooms.'],
        ['Hallways and stairwells', 'Eggshell or satin', 'Can be wiped clean without showing every roller stroke.', 'Higher sheen highlights patches.'],
        ['Baseboards, casings and doors', 'Satin or semi-gloss', 'Takes repeated cleaning and hides less, so prep matters.', 'Imperfections in old wood show clearly.'],
        ['Ceilings', 'Flat', 'Hides roller marks and minor stains once primed.', 'Bright gloss makes old cracks visible.'],
        ['Built-ins and cabinetry', 'Satin enamel', 'Resists sticking and wear on shelves.', 'Needs full cure time before use.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Interior Work Around a Belmont Year',
      intro: 'Interior painting is less weather-bound than exterior work, but the calendar still matters.',
      items: [
        {
          title: 'Winter plaster and trim work',
          text: 'Closed windows mean slower ventilation and drying. Good time for rooms that can be isolated, but plan for longer cure times and low-odor products.',
        },
        {
          title: 'Spring stain check indoors',
          text: 'Open windows help drying, but humid days slow curing. Look for stains that appeared after the snowmelt before painting over them.',
        },
        {
          title: 'Summer humidity and enamel trim',
          text: 'Humidity can make oil-based enamels sticky. Run dehumidification in basements and shaded rooms before finishing woodwork.',
        },
        {
          title: 'Fall room-by-room booking',
          text: 'A popular time before holidays. Book early; mild days make it easy to ventilate.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Belmont house was built in the 1920s. Is it safe to repaint the trim myself?',
      a: 'Painted trim in a house of that age may contain lead in older layers. Small touch-ups with wet scraping are different from sanding whole rooms. Federal rules cover paid work that disturbs paint in pre-1978 housing, so ask any contractor how they handle it, and consider testing before DIY sanding.',
    },
    {
      q: 'Why do the cracks in my plaster ceiling come back after I paint?',
      a: 'Because the house moves with the seasons and the cracks were only filled, not reinforced. Cutting the crack open, taping it and setting it with compound lets it flex without reopening as quickly, though no repair of a moving house is permanent.',
    },
    {
      q: 'Can plaster walls be painted with the same paint as drywall?',
      a: 'Usually yes, but primer matters more. Plaster absorbs unevenly, so patched areas need sealing first. Otherwise the finish can look blotchy under side light.',
    },
    {
      q: 'How do I tell if a stain on my ceiling is old or still active?',
      a: 'Check whether it is damp, grows after heavy rain, or has a fresh ring at the edge. Paint will not stop a leak, so find and fix the source first, then prime with a stain-blocking primer.',
    },
    {
      q: 'Should I paint the built-in cabinets in my dining room the same color as the trim?',
      a: 'It is a common choice because it keeps the room cohesive, but a slightly different tone can make the built-ins stand out. Whichever you choose, use a hard-curing enamel since built-ins get touched often.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Belmont houses',
      href: '/belmont/exterior-painting',
      note: 'The outside of the same old house, with its own prep and weather issues.',
    },
    {
      label: 'Cabinet refinishing in Belmont',
      href: '/belmont/cabinet-refinishing',
      note: 'Kitchens in 1930s houses and what refinishing involves.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading before any sanding starts.',
    },
    {
      label: 'Interior painting in Cambridge',
      href: '/cambridge/interior-painting',
      note: 'Next door, with a similar mix of older plaster and multi-family homes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'belmont/exterior-painting',
  title: 'Exterior Painting in Belmont, MA: Shade, Wood & Slate',
  description:
    'Exterior house painting in Belmont MA: shaded north walls, old clapboard and stucco, lead-safe scraping and the months that suit Belmont Hill weather.',
  h1: 'Exterior House Painting in Belmont, Massachusetts',
  lede:
    'Clapboard, shingle, stucco and trim on Belmont’s tree-covered streets, with prep set by what is under the paint and how fast each wall dries.',
  intro: [
    'Exteriors in Belmont age unevenly. A south-facing gable on Common Street can bake and chalk, while the north wall of the same house, shaded by maples and a neighbor’s garage, stays damp for most of the year and grows green. Belmont is heavily wooded, with Belmont Hill on the west side and Beaver Brook Reservation woods along its edge, and that tree cover is the first thing to account for when planning a repaint.',
    'The second is age. With the median house built around 1938, many Belmont exteriors carry paint layers older than 1978, and some of those layers are thick enough to crack in alligator patterns. Scraping, sanding and washing such a house is a different job from repainting a 1990s subdivision home, and the way the prep is done matters for the family and for the neighbors.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Belmont Houses Fail First',
      intro: 'Before looking at color, find the spots where the finish is already giving up.',
      items: [
        {
          title: 'North and east walls under trees',
          text: 'Shade keeps moisture in the paint film, and the result is mildew, soft clapboard bottoms and peeling that starts at the lowest courses.',
        },
        {
          title: 'Sills, stools and lower sash',
          text: 'Horizontal wood with open joints collects water. Rot starts where paint has cracked at the corners, and caulk alone will not rescue a soft sill.',
        },
        {
          title: 'Porch ceilings and columns',
          text: 'Front porches on older Belmont houses often have beadboard ceilings and turned posts. Water runs down the columns and into their bases.',
        },
        {
          title: 'Gutters and fascia',
          text: 'Overflowing gutters under leaf-heavy trees send water behind the trim boards. Paint failure on the fascia is often a gutter problem first.',
        },
        {
          title: 'Stucco and half-timbering on Tudors',
          text: 'Belmont has Tudor Revival houses with stucco panels between timbers. Hairline cracks at the timber edges let water in unless they are sealed with a flexible product.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Exterior Prep for a House with a Century of Paint',
      intro: 'On an older Belmont house, preparation is most of the labor and nearly all of the durability.',
      steps: [
        {
          title: 'Test and plan before touching the paint',
          desc: 'Ask whether paint chips have been tested, and plan containment such as ground cover and a clean perimeter for a house built before 1978.',
        },
        {
          title: 'Wash, then scrape what is loose',
          desc: 'Gentle washing removes mildew and chalk. Scraping is limited to failed paint, since forcing it off sound layers causes more damage.',
        },
        {
          title: 'Repair wood before it is primed',
          desc: 'Soft sill sections, split trim and failed corners are cut out and replaced or filled with a wood-repair product that stays flexible.',
        },
        {
          title: 'Spot-prime bare wood, prime stucco',
          desc: 'Bare areas get an exterior primer; chalky stucco is sealed first so the topcoat grips.',
        },
        {
          title: 'Caulk only where movement allows',
          desc: 'Joints between trim and siding get flexible exterior caulk, but gaps at the bottom of clapboard are left open so the wall can breathe.',
        },
        {
          title: 'Finish in two coats and check each elevation',
          desc: 'The shaded sides often need the closest look for sheen and coverage once the paint is dry.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types on Belmont Streets and How They Take Paint',
      intro: 'Different houses in town need different handling even when the paint can is the same.',
      columns: ['Siding', 'Where it shows up', 'Paint behavior', 'Typical concern'],
      rows: [
        ['Wood clapboard', 'Colonials and Victorians near Belmont Center', 'Takes oil-modified primer and acrylic topcoat well.', 'Rot at lower courses and window corners.'],
        ['Cedar shingles', 'Bungalows and Arts and Crafts houses', 'Stain or paint both work, but prep is slow.', 'Paint bridging the gaps between shingles.'],
        ['Stucco', 'Tudor Revival and some Mediterranean-style houses', 'Needs masonry primer and flexible paint.', 'Hairline cracks letting water in behind.'],
        ['Brick', 'Some Colonial Revivals and apartment buildings', 'Usually left unpainted, or breathable mineral coating if painted.', 'Trapped moisture if painted with film-forming paint.'],
        ['Vinyl or aluminum', 'Added to many older two-families', 'Special paints exist, but color range is limited.', 'Heat warping with dark colors.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Outdoor Painting Works Around Belmont Hill Weather',
      intro: 'Boston-area weather leaves a few clean windows each year. Here is how to use them.',
      items: [
        {
          title: 'Late April to mid-May, first washing',
          text: 'Good for washing and repairs once the wood has dried out. Overnight temperatures must stay above the minimum on the label before topcoat goes on.',
        },
        {
          title: 'Summer months, shaded walls lag',
          text: 'The most reliable stretch, though shaded walls dry slowly after storms. Avoid painting a sunny wall in direct afternoon heat.',
        },
        {
          title: 'Late September to mid-October',
          text: 'Cooler, steady days suit finish coats. Leaf fall begins, so gutters and eaves are cleared before painting begins.',
        },
        {
          title: 'Winter months, booking and color samples',
          text: 'Not a painting season outside. Use it to book work, choose colors and walk the house for repairs.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Exterior Color and the Local Historic Districts',
      paragraphs: [
        'Belmont has a Historic District Commission, and the town’s published materials describe review of exterior changes visible from a public way within its local historic districts. Whether your street is inside one of them is something to confirm with the town before ordering paint, because a change of color can be a reviewed change while repainting in the same color generally is treated as routine maintenance. We could not open the town’s pages while preparing this guide, so treat that as a reason to ask rather than as a statement of the rule.',
        'Outside any district, color is a neighborhood conversation more than a legal one. On Belmont’s older streets, houses of different eras sit side by side, so a color that suits a Colonial may look severe on a bungalow next door. A good approach is to look at samples on the shaded side and the sunny side of the house, since the same paint reads differently on each.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Quote in Belmont',
      items: [
        'Does the written scope say how many layers of old paint will be scraped and how failed areas are defined?',
        'How will lead-safe practices be handled on a house built before 1978?',
        'Are rotted sills, trim and fascia repaired as a separate line item, or left out?',
        'What primer is planned for bare wood, stucco and previously oil-painted surfaces?',
        'How are shrubs, window wells and the neighbor’s driveway protected?',
        'What happens if rain interrupts the work on a half-finished wall?',
        'Who confirms whether your property sits in a local historic district?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Belmont house need to be repainted outside?',
      a: 'There is no single interval. Sunny walls can chalk and fade first, while shaded walls fail from moisture and mildew. Looking at the north side tells you more about timing than the front does, and a good test is whether paint flakes when you rub it.',
    },
    {
      q: 'The paint on my north wall keeps turning green. Is that mold in the wood?',
      a: 'It is usually mildew on the paint surface, common on shaded Belmont walls. Washing removes it, but if the wood below is soft, repair is needed before repainting. Trimming back branches and cleaning gutters also helps the wall dry.',
    },
    {
      q: 'Do I have to check with the town before repainting my house in Belmont?',
      a: 'Only if the house is in a local historic district, where exterior changes visible from the street can be reviewed. Ask the Belmont Historic District Commission about your address before choosing a new color.',
    },
    {
      q: 'Can stucco on a Tudor-style house be painted?',
      a: 'Yes, with a masonry primer and a flexible, breathable paint. Cracks along the timber lines need sealing first, because water entering behind stucco is the main cause of peeling.',
    },
    {
      q: 'What should I do about lead paint when scraping an older Belmont house?',
      a: 'Assume layers older than 1978 may contain lead. Use wet scraping, avoid open flame and dry sanding, protect the ground, and ask any contractor how they follow the federal renovation rule for pre-1978 housing.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Belmont',
      href: '/belmont/interior-painting',
      note: 'Plaster, trim and lead-safe prep once the outside is done.',
    },
    {
      label: 'Belmont painting overview',
      href: '/belmont',
      note: 'All four services for Belmont on one page.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint chemistry copes with freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Neighboring city, similar older wood-frame houses on tighter lots.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'belmont/cabinet-refinishing',
  title: 'Cabinet Refinishing in Belmont, MA: Old Kitchens',
  description:
    'Kitchen cabinet refinishing for Belmont MA homes: 1930s wood boxes, 1980s oak and builder lines, when refinishing beats replacing, and how to prep.',
  h1: 'Kitchen Cabinet Refinishing in Belmont',
  lede:
    'Refinishing for the kitchens Belmont actually has: small prewar rooms, an updated 1980s layer and the odd newer renovation.',
  intro: [
    'Kitchens in Belmont rarely match a showroom floor plan. With most houses built before 1939, many kitchens are modest rooms tucked at the back of the house, remodeled once or twice and fitted around old chimney chases, back stairs and plaster walls that are not square. The cabinets inside are often a mix: an original built-in hutch, a 1960s run of painted wood, and a 1980s oak wall that someone added.',
    'Refinishing suits that kind of room well. If the boxes are solid and the layout works, new finish on the existing doors and frames changes the room without opening walls that may hide old wiring or plaster you would rather not disturb. This page covers what that work involves and when replacing is the smarter choice.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Belmont Kitchen Decision Table',
      intro: 'The right answer depends on the layout, the box condition and what else the room needs.',
      columns: ['Option', 'Best when', 'Leaves alone', 'Main drawback'],
      rows: [
        ['Refinish existing cabinets', 'Boxes are sound wood and the layout works', 'Walls, counters and floor', 'Cannot change door style or add storage.'],
        ['Reface with new doors', 'Frames are good but door style is dated', 'Boxes and layout', 'Needs new door sets and still keeps old interior.'],
        ['Replace cabinets', 'Layout fails or boxes are water-damaged', 'Nothing, since walls and counters are disturbed', 'Opens plaster and utility work, adds time.'],
        ['Refinish and replace partially', 'One wall is damaged, others fine', 'Most of the existing room', 'Matching new to old finish takes care.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Three Kitchen Eras You Find in Belmont Houses',
      paragraphs: [
        'The first is the prewar kitchen: built-in glass-front cabinets, wide paneled doors and flat-panel drawers, usually painted white or cream many times. These cabinets are often better made than anything sold today, built from solid wood with dovetailed drawers, and they hold paint well once the old glossy finish is deglossed and primed.',
        'The second is the mid-century update. Painted plywood boxes with simple slab doors, often with metal pulls, show up in kitchens remodeled in the 1950s and 1960s. They refinish easily, although the plywood edges soak up primer and need a sealer coat.',
        'The third is the 1980s oak update, with raised-panel doors and a clear finish. Open-grain oak shows through paint unless the grain is filled, so the choice is between filling it for a smooth look or letting a little grain show on purpose.',
        'Knowing which era you are looking at tells you how much prep, which primer, and whether the result will look like an original or a deliberate update.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Doors, Frames and Drawers',
      intro: 'A refinishing job follows the same order whether the cabinets are 1935 or 1985.',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Each door and drawer front is numbered to its opening so hinges line up on return. Hardware is bagged and kept with its door.',
        },
        {
          title: 'Degrease the kitchen finish',
          desc: 'Years of cooking film sit on surfaces near the stove and sink. It has to be removed fully or the primer will fail.',
        },
        {
          title: 'Sand, fill and repair',
          desc: 'Dings, old hinge holes and open grain are filled. Loose joints in frames are glued and clamped.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A high-adhesion primer locks the surface for the topcoat, and a stain-blocker is used where old stains might bleed through.',
        },
        {
          title: 'Spray or brush the topcoat',
          desc: 'Doors are finished flat for an even look. Frames on the wall are masked and finished in place with a hard-curing enamel.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors are rehung only once the finish has hardened enough to avoid imprints, then adjusted for even gaps.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems Specific to Older Belmont Kitchens',
      items: [
        {
          title: 'Doors that never quite fit the frame',
          text: 'Walls and floors settle over decades, so doors may have uneven reveals. Hinge adjustment, not paint, is what evens them out.',
        },
        {
          title: 'Layers of paint on hinges and edges',
          text: 'Several repaints leave thick buildup that stops doors from closing. Stripping those spots is part of the prep.',
        },
        {
          title: 'Lead in old finishes',
          text: 'Prewar cabinets painted before 1978 may have lead in older layers. Sanding them needs the same containment and cleaning questions as other trim.',
        },
        {
          title: 'Water damage under the sink',
          text: 'Old plumbing leaks swell the bottom of the box. Refinishing will not hide a bad base, so repair or replace that section first.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before You Commit to Refinishing',
      intro: 'A short list helps you separate a real refinish from a quick paint job.',
      items: [
        'Are the doors removed and finished off the wall, or only painted in place?',
        'What primer is used on glossy old paint and on oak with open grain?',
        'How are the inside edges and the cabinet interiors handled?',
        'How long before doors can be closed without sticking?',
        'Is replacing hardware included, and will hinge holes be filled if the pattern changes?',
        'Which cabinets, if any, are too damaged to refinish?',
        'How is lead handled if the cabinets predate 1978?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Living Through a Kitchen Refinish in Each Season',
      items: [
        {
          title: 'Winter kitchen refinishing',
          text: 'Finishes cure more slowly in a cold house. Keep the room heated and the air moving, and expect a longer wait before heavy use.',
        },
        {
          title: 'Spring door and drawer cure',
          text: 'Open a window on dry days and keep humidity low so the topcoat hardens without clouding.',
        },
        {
          title: 'Summer cure and humidity in the kitchen',
          text: 'High humidity makes enamels slow to cure. Air conditioning or a dehumidifier helps.',
        },
        {
          title: 'Fall before holiday cooking',
          text: 'Moderate temperatures are easier for curing, and many families aim to finish before holiday cooking.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the original built-in cabinets in my Belmont dining room or kitchen be refinished?',
      a: 'Usually yes. Prewar built-ins are often solid wood and hold a new finish well once old gloss is removed. The main concern is lead in older layers, so containment and cleanup matter.',
    },
    {
      q: 'Will oak cabinets from the 1980s look good painted?',
      a: 'They can, but oak’s open grain shows through unless filled. Decide whether you want a smooth painted look, which needs grain filler, or a visible grain texture.',
    },
    {
      q: 'How do I know if my cabinets are worth refinishing instead of replacing?',
      a: 'Check the boxes: if they are sturdy, dry and square enough, refinishing is a reasonable option. If the layout is the problem or the bases are rotted, replacing makes more sense.',
    },
    {
      q: 'Will refinishing leave my kitchen unusable for long?',
      a: 'Doors and drawers come off and are finished away from the room, so the kitchen is partly usable, though the cabinets themselves are out of service while the finish cures. Ask for a day-by-day plan.',
    },
    {
      q: 'Can you change the color of cabinets that have a dark stain?',
      a: 'Dark stain can be painted over after degreasing, sanding and priming with a stain-blocking primer. Skipping primer is the usual reason for blotches and peeling on stained doors.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Belmont',
      href: '/belmont/interior-painting',
      note: 'Repainting the plaster walls around your refinished cabinets.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of your kitchen through the online form.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'Similar prewar kitchens one town over.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'belmont/commercial-painting',
  title: 'Commercial Painting in Belmont, MA: Village Storefronts',
  description:
    'Commercial painting for Belmont MA businesses: village storefronts, offices and multi-unit buildings painted around open hours, tenants and parking.',
  h1: 'Commercial Painting for Belmont Businesses',
  lede:
    'Storefronts, offices and apartment buildings in Belmont’s small business squares, scheduled around customers, tenants and deliveries.',
  intro: [
    'Belmont’s commercial life is concentrated in a few compact squares: Belmont Center, Cushing Square and Waverley Square, plus stretches along Trapelo Road, Concord Avenue and Pleasant Street. These are small-scale districts with shopfronts close to the sidewalk, apartments above, and very little room for a lift, a dumpster or a closed lane.',
    'That scale shapes the painting plan more than the square footage does. A shop that loses its entrance for a day loses its customers for a day. A building with tenants upstairs needs notice, clear stairwells and no strong fumes at night. This page is about planning those constraints, not about the paint itself.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting a Storefront Without Closing the Door',
      intro: 'A sequence that keeps an entrance open and the sidewalk clear.',
      steps: [
        {
          title: 'Walk the building at opening time',
          desc: 'Seeing where customers, deliveries and staff actually enter shows which areas can be worked first and which must wait.',
        },
        {
          title: 'Split the facade into zones',
          desc: 'Trim, signboard, door and wall are scheduled in sections, so only one part is wet or masked at a time.',
        },
        {
          title: 'Mark and sign the working area',
          desc: 'Cones, wet-paint signs and a defined path keep pedestrians away from ladders and tools on a busy sidewalk.',
        },
        {
          title: 'Do noisy or smelly steps outside open hours',
          desc: 'Sanding, power washing and solvent-based coatings are placed in early mornings or evenings where possible.',
        },
        {
          title: 'Finish entrance elements last',
          desc: 'Door frames and handrails are painted when foot traffic is lowest and left to dry before reopening.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You See Around Belmont’s Squares',
      intro: 'Each building type has its own painting concerns.',
      items: [
        {
          title: 'Mixed-use blocks with apartments above',
          text: 'Common in village centers. The shop below and tenants above share a stairwell, so notice, odor control and clear egress are part of the plan.',
        },
        {
          title: 'Small office suites',
          text: 'Walls, doors and corridors can be painted floor by floor or suite by suite, often on evenings and weekends to avoid disturbing staff.',
        },
        {
          title: 'Painted brick fronts',
          text: 'Painted brick needs breathable coatings and correct prep, since trapped moisture lifts film-forming paint.',
        },
        {
          title: 'Multi-family and rental buildings',
          text: 'Many Belmont two-family and three-family houses are rentals. Hallways, porches and exteriors are scheduled around tenants’ comings and goings.',
        },
        {
          title: 'Medical, dental and service offices',
          text: 'Waiting rooms and treatment rooms need low-odor products and a schedule that avoids patient hours.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Four Ways to Schedule Painting in a Working Building',
      intro: 'Pick the model that costs your business the least downtime.',
      columns: ['Model', 'Works for', 'Advantage', 'Trade-off'],
      rows: [
        ['After-hours only', 'Shops, restaurants, offices', 'No disruption to customers or staff.', 'Longer overall schedule, possible overtime labor.'],
        ['Weekend burst', 'Offices closed on weekends', 'Entire space done in two days.', 'Needs everything cleared in advance.'],
        ['Zone by zone', 'Mixed-use and multi-tenant', 'Only part of the space is out of use at once.', 'Requires careful masking and coordination.'],
        ['Full closure', 'Small retail with a quiet week', 'Fastest and cleanest work.', 'Lost revenue during the closure.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Belmont’s Older Buildings Need More Than a Fresh Coat',
      paragraphs: [
        'Much of Belmont’s building stock predates 1939, and the commercial blocks in the older squares are no exception. Walls may be plaster, brick or old stucco; trim may be wood with many layers of paint; and storefront windows may have wood frames that have not been replaced in decades. Paint applied without addressing the substrate usually fails first at the corners and sills.',
        'Interior tenant spaces face the same age issue. Plaster ceilings, radiator pipes and old stair rails need patching and priming before a finish coat. For buildings built before 1978, painted surfaces that will be sanded or scraped bring the federal lead-safe work rule into play, and a property owner should ask how a contractor will handle it, particularly where residents or customers share the building.',
        'Signs, awnings and exterior lighting may also be affected. The town has a Historic District Commission that reviews exterior changes in its local districts, so a business owner or landlord should confirm whether the building is inside one before changing the color of a facade or sign.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Belmont Landlord or Shop Owner Should Put in Writing',
      items: [
        'Working hours, and which parts of the building stay open each day.',
        'How tenants or customers will be notified, and how far ahead.',
        'Where materials are stored and where the crew parks without taking customer spaces.',
        'How wet surfaces, stairs and entrances will be marked and protected.',
        'The plan for lead-safe handling if the building predates 1978.',
        'Whether the facade is in a local historic district and who will check.',
        'Cleanup expectations for stairwells, sidewalks and shared areas.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Season for Commercial Work in Belmont',
      items: [
        {
          title: 'Winter in a shop or office',
          text: 'A good period for interior work in quieter retail months, but exterior painting is limited by temperature.',
        },
        {
          title: 'Spring facade restart',
          text: 'Exterior work resumes once the weather settles, and sidewalk activity picks up in village squares.',
        },
        {
          title: 'Summer sidewalk and patio traffic',
          text: 'Best exterior conditions, though outdoor seating and foot traffic increase and require tighter site control.',
        },
        {
          title: 'Fall facade finish coats and holiday prep',
          text: 'Mild days suit facade finish coats, and many businesses want interiors refreshed before the holiday rush.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Belmont shop be repainted without closing during business hours?',
      a: 'Often, yes. Work can be split into zones or done before opening and after closing, and odor-conscious products help. Whether it is practical depends on the layout and how much of the space customers use.',
    },
    {
      q: 'Who tells my tenants about painting in a mixed-use building?',
      a: 'Usually the owner or property manager, with the painter supplying dates and a plain description of what will be affected. Written notice a few days ahead is common practice.',
    },
    {
      q: 'Does my storefront facade need review before I change its color?',
      a: 'It might. Belmont has a Historic District Commission that reviews exterior changes in its local districts, so ask the town whether your address is covered before choosing a new color or sign.',
    },
    {
      q: 'What paint is suitable for painted brick on an older commercial building?',
      a: 'A breathable coating designed for masonry is typically used, because ordinary film-forming paint can trap moisture. Surface cleaning and repair of loose mortar come first.',
    },
    {
      q: 'Should an office near Trapelo Road be painted at night?',
      a: 'It depends on staff and tenants. Evening or weekend work avoids disruption, and low-odor paints let the space reopen the next morning. Ask for a plan that covers ventilation and cure times.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and coating choices for working buildings.',
    },
    {
      label: 'Exterior painting in Belmont',
      href: '/belmont/exterior-painting',
      note: 'How exposure and old siding shape facade work.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building and hours through the online form.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'The larger neighboring market, with denser mixed-use streets.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const belmontPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const belmontHub: LocalPage = {
  key: 'belmont',
  title: 'Painting Contractor in Belmont, MA: Four Services',
  description:
    'Painting in Belmont MA: interiors in prewar plaster houses, exteriors under heavy tree cover, cabinet refinishing and commercial work in village squares.',
  h1: 'Painting in Belmont, Massachusetts',
  lede:
    'A guide to painting a town of early twentieth-century houses, wooded streets and small village squares, with links to each service.',
  intro: [
    'Belmont’s housing data tells most of the story. The median house was built around 1938, more than half of the homes predate 1939, and the streets climb from the flat land near Cushing Square up Belmont Hill. A painter’s job here starts with age, tree shade and the fact that so many properties are a few feet from the next.',
    'Mass Painters Pro offers four services in Belmont: interior painting, exterior painting, cabinet refinishing and commercial painting. You request a free estimate through the form on the site. Below is how each service fits the town, so you can see which page matches your project.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built Around Its Squares and Hills',
      paragraphs: [
        'Belmont grew as a streetcar suburb, and the pattern is still visible: Belmont Center, Cushing Square and Waverley Square each anchor a cluster of older streets, with Payson Park, Winn Brook and Belmont Hill filling in the residential map. Houses range from Colonials and Tudors to bungalows and two-family homes, many with the original woodwork still in place.',
        'The land adds its own demands. Beaver Brook Reservation and the Habitat sanctuary bring woodland to the town’s edges, and tree cover on many streets keeps walls and trim damp. Pleasant Street (Route 60), Trapelo Road, Concord Avenue and Common Street carry the traffic past those homes and businesses, and road dust and salt spray reach the streetside walls.',
        'Put together, those conditions explain why the same four services look different here than in a newer suburb. A bedroom repaint means plaster rather than drywall. A porch repaint means checking the lowest boards for softness before anyone opens a can. A kitchen update often means working with cabinets that are older than the people living with them, and a storefront job means working within a few feet of a busy sidewalk.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Belmont Service Page Fits Your Project',
      intro: 'Each service has its own page written around Belmont conditions.',
      items: [
        {
          title: 'Plaster rooms and old trim',
          text: 'Interior painting covers plaster repair, lead-safe prep and finishes for houses built before 1939. See the interior page for the full walkthrough.',
        },
        {
          title: 'Shaded siding and stucco',
          text: 'Exterior painting deals with mildew, soft sills, Tudor stucco and the months that suit local weather.',
        },
        {
          title: 'Prewar and 1980s kitchens',
          text: 'Cabinet refinishing explains how built-ins, painted boxes and oak update kitchens are handled, and when replacing is smarter.',
        },
        {
          title: 'Squares, offices and rentals',
          text: 'Commercial painting covers storefronts, mixed-use blocks and occupied buildings scheduled around tenants and customers.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Things Every Belmont Painting Project Should Settle First',
      items: [
        'The age of the house and whether any painted surface to be disturbed predates 1978.',
        'Whether your street lies inside a local historic district, which you can ask the town about.',
        'What is wrong with the substrate: cracked plaster, soft wood, damp walls or failed caulk.',
        'Where shade, trees and gutters leave moisture sitting against the house.',
        'Who is in the building during the work: family, tenants, staff or customers.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting in Belmont',
      intro: 'The two halves of the year suit different work.',
      items: [
        {
          title: 'Late spring through early fall',
          text: 'Exterior painting, facade work and anything that needs dry, mild days. Shaded walls still dry slowly.',
        },
        {
          title: 'Fall into winter',
          text: 'Interior rooms, cabinets and offices, where heat and ventilation can be controlled.',
        },
        {
          title: 'Early spring inspection walk',
          text: 'Inspection time: look for stains, peeling and cracks that appeared over winter and plan the year’s work.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Photos to a Finished Room: Requesting an Estimate',
      steps: [
        {
          title: 'Describe the project on the form',
          desc: 'Say which service you need, the age of the house or building and any concerns such as peeling, stains or tenants.',
        },
        {
          title: 'Add photos if you can',
          desc: 'Pictures of the worst wall, the trim and the kitchen help the estimate reflect what is actually there.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check that prep, repairs, primer and lead-safe handling are described, not just the number of coats.',
        },
        {
          title: 'Confirm any town review',
          desc: 'If your house may be in a local historic district, confirm with the town before color is chosen.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Where Belmont Painting Costs Time Rather Than Money',
      intro: 'Some jobs run longer for reasons that have little to do with paint.',
      columns: ['Situation', 'Why it takes time', 'What helps'],
      rows: [
        ['Plaster with many cracks', 'Repairs must dry before priming.', 'Start with a crack survey.'],
        ['Shaded north wall', 'Wood stays damp after rain.', 'Wait for dry stretches and trim branches.'],
        ['Occupied mixed-use building', 'Work is split into zones and hours.', 'Notify tenants early.'],
        ['Glossy old cabinet finish', 'Degloss and primer need cure time.', 'Plan a kitchen workaround.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting projects do Belmont homeowners ask about most?',
      a: 'In a town of older houses, interior plaster repair and trim, exterior repainting of shaded walls and kitchen cabinet refinishing are the common requests. Small business owners also ask about storefront and office work.',
    },
    {
      q: 'Why do so many painting questions in Belmont come back to house age?',
      a: 'Because most Belmont houses date from before 1939, which means plaster, original wood trim and old paint layers that may contain lead. Age sets the prep, the safety plan and often the schedule.',
    },
    {
      q: 'How do I request an estimate for a painting job in Belmont?',
      a: 'Use the free estimate form on the site, describe the project and attach photos if you have them. The site is built around that form and an online chat.',
    },
    {
      q: 'Is it better to paint in summer or fall in Belmont?',
      a: 'Exterior work usually favors late spring through early fall when it is dry and mild. Interior work can go any time of year, though ventilation and drying are easier in milder months.',
    },
    {
      q: 'Do I need to tell the town before repainting a house in Belmont?',
      a: 'Only if the house is in a local historic district, where exterior changes can be reviewed. Contact the town’s Historic District Commission to ask about your address.',
    },
  ],
  links: [
    { label: 'Interior painting in Belmont', href: '/belmont/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Belmont', href: '/belmont/exterior-painting', note: 'Shaded siding, stucco and season windows.' },
    { label: 'Cabinet refinishing in Belmont', href: '/belmont/cabinet-refinishing', note: 'Prewar and 1980s kitchens.' },
    { label: 'Commercial painting in Belmont', href: '/belmont/commercial-painting', note: 'Squares, offices and rentals.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to start.' },
  ],
};
