import type { CityProfile, LocalPage } from './types';

/*
 * MILTON, MA — research sheet.
 *
 * Sources consulted: Milton Historical Society "Milton Neighborhoods"
 * (miltonhistoricalsociety.org/milton-neighborhoods), town history page
 * (miltonma.gov/609/History), National Register listings for Milton Hill,
 * Brush Hill, Milton Village and Railway Village, and the Massachusetts
 * Historical Commission demolition-delay slides (Milton, 24 months, 2017).
 * No permit fact is listed because no official rule page was opened for
 * this file; the permits array is intentionally empty.
 */

export const miltonProfile: CityProfile = {
  slug: 'milton',
  county: 'Norfolk County',
  zips: ['02186'],
  areas: ['Milton Hill', 'Brush Hill', 'Milton Village', 'Milton Centre', 'East Milton', 'Railway Village'],
  housing:
    'Milton is the first town south of the Boston line, and its housing runs from large 19th-century country houses and estates on Milton Hill and Brush Hill to early 19th-century workers’ housing, Colonial Revival and New Englander houses around Milton Centre, and denser streets of two-families and capes closer to the Neponset River and East Milton. Several of these areas are National Register historic districts, and stone boundary walls are common across town.',
  ground:
    'The Neponset River runs along the northern and eastern edge of town and the Blue Hills rise to the south, so lots range from tidal-river lowland near Milton Village to rocky, wooded hillside near the reservation. Heavy tree cover shades many north faces, and low ground near the river stays damp.',
  landmarks: [
    'Blue Hills Reservation',
    'Neponset River',
    'Milton Hill Historic District',
    'Brush Hill Historic District',
    'Milton Village Historic District',
    'Railway Village Historic District',
    'Milton Academy',
    'Curry College',
  ],
  roads: ['Adams Street', 'Brush Hill Road', 'Randolph Avenue (Route 28)', 'Blue Hill Avenue (Route 138)', 'Canton Avenue', 'Eliot Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'milton/interior-painting',
  title: 'Interior Painting in Milton, MA: Old Plaster & Trim',
  description:
    'Interior painting for Milton MA homes: plaster walls, wide trim and lead-safe prep in pre-1978 houses, from Milton Hill estates to East Milton capes.',
  h1: 'Interior Painting for Milton, Massachusetts Homes',
  lede:
    'Plaster repair, trim work and careful prep for the older houses that define Milton, from large Hill estates to compact East Milton capes.',
  intro: [
    'A painter walking through Milton houses sees the whole range of New England housing in a few miles. Milton Hill and Brush Hill hold a relatively small number of large estate houses on big lots. Around Milton Centre you find Colonial Revival and New Englander houses, some from the 1800s. Near the Neponset River and in Railway Village there are tighter streets and early workers’ houses. Each of those has different walls, different trim and different surprises under the paint.',
    'The common thread is age. Most of what stands in Milton was built long before 1978, so interior painting here is rarely just a color change. It means checking plaster, looking at how many coats are already on the woodwork, and deciding how to prepare surfaces without making dust. This page explains what that preparation involves and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Inside a House That Predates Drywall',
      paragraphs: [
        'Many Milton rooms still have plaster over wood lath, and plaster behaves differently from drywall. It is hard and dense, but it develops hairline cracks as a house settles, and old patches sometimes sound hollow when you tap them. Painting straight over those cracks only hides them until the first dry January, when they come back along the same lines.',
        'A sound repair starts by cutting back loose material, bridging cracks with the right tape or fabric, skim-coating where needed and priming the repair so it does not flash through the finish coat. On a ceiling with a long crack, the fix may need a skim over the whole run so the line does not telegraph in raking light from a window.',
        'In larger Hill-area rooms with tall ceilings, access matters as much as technique. Staging, drop cloths over good floors and protection for built-ins are part of the job before any scraping begins.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Milton Rooms Before You Ask for an Estimate',
      intro: 'Ten minutes of looking gives any painter more to quote from, and gives you a list to compare bids against.',
      items: [
        'Note every ceiling stain, and decide whether the leak that caused it is fixed before anyone paints over it.',
        'Press along cracks in plaster walls and mark any that move or sound hollow.',
        'Look at window sills and door edges for thick, chipped, layered paint, which signals many old coats.',
        'Check closets, stair walls and the back of doors, because those are the surfaces that get skipped in rushed jobs.',
        'Decide whether trim and doors should be repainted along with the walls or left alone.',
        'Photograph any wallpaper or old sticky residue, since removal changes the plan.',
        'List furniture that cannot be moved and rooms where pets or children need a clear path.',
        'Write down the finish you have now on trim, whether it is glossy and worn or flat and chalky.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Milton Room Types and What Each Needs',
      intro: 'Where a house sits in town often predicts the work its rooms need.',
      items: [
        {
          title: 'Estate-scale rooms on Milton Hill and Brush Hill',
          text: 'High ceilings, deep crown moulding, paneling and built-in cabinetry. The work is mostly staging, careful masking and long runs of detailed trim, where the painter’s patience shows.',
        },
        {
          title: 'Colonial Revival rooms near Milton Centre',
          text: 'Symmetrical rooms with chair rails, wainscoting and multi-pane window sashes. Cutting in around small panes and moulding takes time and decides how the finished room reads.',
        },
        {
          title: 'Workers’ houses and two-families in Railway Village and Milton Village',
          text: 'Smaller rooms, narrow stairwells and often many generations of paint on doors and baseboards. Preparation outweighs finish coats here.',
        },
        {
          title: 'Mid-century capes and ranches in East Milton',
          text: 'Flatter walls, simpler trim and ceilings that sometimes carry texture. The work is faster, and the choice of sheen and color usually takes more of the time.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Look to Walk-Through in an Older Milton House',
      intro: 'The order matters more than the speed, particularly when old coatings are involved.',
      steps: [
        {
          title: 'Confirm what is on the surfaces',
          desc: 'In a house built before 1978, the plan assumes old lead-containing coatings may be present on trim, doors and windows until a test says otherwise.',
        },
        {
          title: 'Contain the work area',
          desc: 'Plastic sheeting, sealed vents and protected floors keep dust in one room instead of the whole house.',
        },
        {
          title: 'Repair before you prime',
          desc: 'Cracks, nail pops, loose plaster and water-stained ceilings are fixed and spot-primed first, so stains do not bleed through.',
        },
        {
          title: 'Prime and sand in the right sequence',
          desc: 'Bare wood and patches get primer, then a light sanding with a vacuum attached, before the first finish coat goes on.',
        },
        {
          title: 'Paint ceilings, then walls, then trim',
          desc: 'Working top to bottom stops drips and spatter from landing on finished surfaces.',
        },
        {
          title: 'Inspect with the lights on and off',
          desc: 'Walk each room with daylight from the window and again with lamps lit, because different light shows different flaws.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Milton Walls, Ceilings and Woodwork',
      intro: 'A finish should suit the surface it covers and how the room is used.',
      columns: ['Surface', 'Common sheen', 'Why it fits', 'Watch out for'],
      rows: [
        ['Plaster walls in living rooms', 'Flat or matte', 'Softens the slight waviness old plaster often has.', 'Marks easily, so it is a poor choice for hallways with traffic.'],
        ['Stairwells and hallways', 'Eggshell or satin', 'Wipes clean after hands, bags and pets pass by.', 'Higher sheen shows every patch and roller mark.'],
        ['Kitchen and bath walls', 'Satin', 'Handles steam and splatter better than flat paint.', 'Needs good ventilation or it can still peel at ceiling corners.'],
        ['Trim, doors and wainscoting', 'Semi-gloss or satin', 'Hard enough to resist scuffs and easy to clean.', 'Gloss reveals poor sanding, so surface prep decides how it looks.'],
        ['Ceilings', 'Flat', 'Hides roller lines and small imperfections.', 'Not ideal in bathrooms without a moisture-resistant formula.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead-Safe Habits for Houses Built Before 1978',
      paragraphs: [
        'Federal rules under the EPA’s Renovation, Repair and Painting program apply to contractors who disturb painted surfaces in homes built before 1978, and Massachusetts has its own lead law for older housing. A contractor working in a Milton house of that age should be able to describe how they contain dust, clean up and handle debris, without hand-waving.',
        'As a homeowner, ask whether the plan includes containment, wet methods or HEPA-vacuum sanding, and a final cleaning that goes beyond sweeping. Keep children and pregnant family members out of the work area until it has been cleaned. Our blog covers the topic in more depth on its lead paint page.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need to move out while my Milton house is painted inside?',
      a: 'Usually not. Most rooms can be painted while a family lives in the rest of the house, with the work area closed off. Moving out is more likely to be worth considering when lead-safe prep covers many rooms, when a household member is sensitive to fumes, or when floors are being refinished at the same time.',
    },
    {
      q: 'How do I know if the plaster in my older house is worth repairing instead of replacing?',
      a: 'If it is firmly attached to the lath, repair is nearly always more sensible than tearing it out. Hairline cracks, small holes and even large patched areas can be rebuilt. Plaster that sags, crumbles or has lost its key to the lath in large sections is the case that needs a plasterer or drywall replacement.',
    },
    {
      q: 'Should I paint trim and walls in the same project?',
      a: 'Often yes, because new wall color tends to make tired trim look worse. Trim also has the longest list of prep steps, so doing it at the same time avoids setting up masking and drop cloths twice. If the budget is tight, ask for the trim in the rooms people see most to be done first.',
    },
    {
      q: 'Can paint cover stains left by an old roof or pipe leak?',
      a: 'Only after the source is fixed and dry. The stain itself needs a stain-blocking primer, because ordinary paint lets the brown show through within weeks. If a stain keeps coming back after priming, the leak is still active and painting again is wasted effort.',
    },
    {
      q: 'What should I ask a painter about wallpaper in an old Milton home?',
      a: 'Ask how they remove it, and what they do about the glue and any damage to the plaster beneath. Layers of old wallpaper, sometimes with paint on top, are common in houses of this age. Removal can reveal cracks that need repair, so the quote should include a skim or patching step.',
    },
  ],
  links: [
    { label: 'Exterior painting in Milton', href: '/milton/exterior-painting', note: 'Matching the outside of the house to the work done inside.' },
    { label: 'Cabinet refinishing in Milton', href: '/milton/cabinet-refinishing', note: 'Kitchen and bath cabinets are often painted in the same visit.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on pre-1978 coatings and safer work habits.' },
    { label: 'Interior painting in Quincy', href: '/quincy/interior-painting', note: 'The next city along the Neponset, with a different mix of housing.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'milton/exterior-painting',
  title: 'Exterior Painting in Milton MA: Shade, Wood & Frost',
  description:
    'Exterior house painting in Milton MA: clapboard and shingle prep, damp Neponset-side lots, wooded Blue Hills shade and the best weather windows.',
  h1: 'Exterior House Painting in Milton, MA',
  lede:
    'Scraping, priming and repainting for Milton’s clapboard, shingle and trim, planned around shade, river damp and New England weather.',
  intro: [
    'Milton’s houses face unusually varied conditions for one town. Down by the Neponset River in Milton Village the ground is low and air stays damp. Up near the Blue Hills, lots are wooded and rocky, with tall trees that keep north walls shaded and wet for much of the year. In between, large Hill and Brush Hill properties have long runs of clapboard, many windows and carriage houses that all age at different speeds.',
    'That variety is why one exterior painting formula does not work across town. A house under oaks on a hillside may need mildew treatment before a single brush stroke, while a sunny south wall near Milton Centre needs more attention to chalking and cracked caulk. This page covers what exterior work involves in Milton and how to judge a bid.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Weather Does to Paint on a Milton House',
      intro: 'Four forces do most of the damage, and each hits a different part of the house.',
      items: [
        {
          title: 'Freeze and thaw at joints',
          text: 'Water gets into the gap where trim meets siding, freezes and pries the paint film loose. Cracked caulk and open joints are where peeling usually begins.',
        },
        {
          title: 'Damp near the Neponset',
          text: 'Houses on low ground by the river and in Milton Village stay humid longer after rain, which favors mildew on lower clapboards and sills.',
        },
        {
          title: 'Shade under the tree cover',
          text: 'North-facing walls on wooded streets near the Blue Hills dry slowly. Green film on siding is often algae or mildew rather than dirt, and it needs treating before painting.',
        },
        {
          title: 'Sun on south and west faces',
          text: 'Direct sun bakes dark colors, dries out the paint binder and leaves a chalky surface. Sills and railings facing the sun fail first.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Milton Clapboard House',
      intro: 'What the crew should do, in sequence, before a finish coat ever goes on.',
      steps: [
        {
          title: 'Wash the house',
          desc: 'Gentle pressure and a mildew-killing cleaner remove dirt, algae and chalk, so new paint has something clean to grip. Stripping paint with high pressure damages old wood.',
        },
        {
          title: 'Scrape and sand failing areas',
          desc: 'Loose paint is removed down to a firm edge, and rough edges are feathered. Houses built before 1978 call for lead-safe methods for this step.',
        },
        {
          title: 'Repair or replace rotted wood',
          desc: 'Sills, corner boards, lower clapboards and porch parts are probed with a screwdriver. Soft wood is patched or replaced, not painted over.',
        },
        {
          title: 'Spot-prime bare wood',
          desc: 'Every patch and bare area gets primer the same day, since raw wood absorbs moisture quickly.',
        },
        {
          title: 'Caulk the right joints',
          desc: 'Gaps around windows, doors and trim are sealed with flexible caulk. Horizontal clapboard seams are left open so the wall can breathe.',
        },
        {
          title: 'Two finish coats',
          desc: 'Applied with brush and roller or sprayer back-brushed into the surface, with attention to edges, end grain and the bottoms of boards.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing Your Painting Months in Milton',
      intro: 'Paint needs dry surfaces and mild temperatures to cure properly.',
      items: [
        {
          title: 'Late spring, once Milton wood has dried',
          text: 'Once the ground has dried and nights stop dropping near freezing, wood has shed winter moisture. This is a good time to begin, and a good time to book before the summer rush.',
        },
        {
          title: 'Summer shade-chasing',
          text: 'Long days and dry stretches help, though painting in direct afternoon sun can make paint dry too quickly. Crews often follow the shade around the house.',
        },
        {
          title: 'Early fall on the Hill',
          text: 'Cooler, drier air and lower humidity produce some of the best conditions. Check the forecast for overnight lows, because late-season dew can ruin a fresh coat.',
        },
        {
          title: 'Winter estimates and color choices',
          text: 'Not a season for exterior paint. Winter is better used for estimates, color decisions and scheduling, along with interior projects.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Milton and How They Take Paint',
      columns: ['Siding', 'Where you see it', 'Prep that matters', 'Typical trouble'],
      rows: [
        ['Wood clapboard', 'Hill and Brush Hill estates, Milton Centre, older streets', 'Scrape, sand, prime bare wood, caulk trim joints', 'Rot at lower courses and window sills'],
        ['Wood shingles', 'Capes, cottages and carriage houses', 'Cleaning, back-brushing into the texture', 'Cupped shingles hold water and mildew'],
        ['Aluminum or vinyl over old wood', 'Many mid-century and modernized houses', 'Wash and use a bonding primer if painting aluminum', 'Fading and chalk rather than peeling'],
        ['Trim and porch parts', 'Every house type', 'Check for soft wood before priming', 'End grain absorbs water first and fails first'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around Stone Walls, Old Porches and Large Properties',
      paragraphs: [
        'Stone boundary walls are common across Milton, and they matter to a painter because they mark where ladders can stand and where plantings crowd the house. Shrubs against clapboard hold moisture on the wall, so trimming them back before painting helps the finish and the wood.',
        'On large properties, the work often includes porches, columns, railings, shutters and outbuildings. Each has its own prep. Porch floors and steps need floor-rated paint, and column bases tend to rot where they meet the deck. A good estimate lists these separately so nothing is quietly left out.',
        'Several parts of town sit in National Register historic districts. National Register listing by itself does not control what private owners paint, but if you want to change a color or material, it is sensible to check with the town about any local review before ordering paint.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Any Milton Exterior Painter',
      items: [
        'How will you treat mildew and algae on the shady sides before painting?',
        'Which wood repairs are included, and how is extra rot priced if found?',
        'Is the house pre-1978, and what lead-safe practices will the crew follow?',
        'How many coats are planned, and do they include priming bare areas?',
        'What happens if rain or cold interrupts the schedule?',
        'How will shrubs, gardens and stone walls be protected?',
        'Who cleans up paint chips and debris from the ground at the end of each day?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why is paint peeling on the north side of my Milton house?',
      a: 'The north side stays damp longest, especially on wooded lots. Moisture pushes against the paint from behind or sits on the surface and grows mildew. The usual remedy is cleaning, scraping, priming bare wood and addressing the water source, such as a gutter overflow or shrubs against the wall.',
    },
    {
      q: 'How often should a Milton house be repainted outside?',
      a: 'There is no fixed number. Sunny walls can need attention sooner than shaded ones, and quality of prep matters more than the calendar. Look for chalking, cracked caulk, bare wood on sills and peeling at joints rather than counting years.',
    },
    {
      q: 'Is it okay to paint over old lead paint on an exterior?',
      a: 'If the existing paint is intact, encapsulating it with new paint can be acceptable, but any scraping or sanding in a pre-1978 house should follow lead-safe work practices. Ask the contractor to explain how they contain debris and clean the ground afterward.',
    },
    {
      q: 'Can I change my house color freely in a Milton historic area?',
      a: 'National Register listing alone does not limit private owners, but local rules may apply in some places. Because rules can change by address, it is worth contacting the town’s building or historical offices before choosing a dramatic color or changing materials.',
    },
    {
      q: 'What causes the green film on siding near the Blue Hills?',
      a: 'Usually algae or mildew thriving in shade and humidity. It can often be washed off with the right cleaner, but it will return quickly if paint is applied over it. Pruning trees to let light in helps slow regrowth.',
    },
  ],
  links: [
    { label: 'Interior painting in Milton', href: '/milton/interior-painting', note: 'Plaster, trim and lead-safe prep inside the same house.' },
    { label: 'Weather and exterior paint in New England', href: '/blog/best-exterior-paint-new-england-weather', note: 'How paint types hold up through freeze and thaw.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What to know before scraping a pre-1978 exterior.' },
    { label: 'Exterior painting in Braintree', href: '/braintree/exterior-painting', note: 'South of Milton, with its own mix of siding and exposure.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send the form with photos of the sides you are most worried about.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'milton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Milton, MA: Old Kitchens',
  description:
    'Kitchen cabinet refinishing in Milton MA: painted or sprayed doors on older wood cabinets, built-ins and butler pantries, and refinish-vs-replace advice.',
  h1: 'Cabinet Refinishing for Milton Kitchens and Built-Ins',
  lede:
    'Refinishing kitchen, bath and built-in cabinets in Milton houses where the boxes are sound and the finish is tired.',
  intro: [
    'Milton kitchens are rarely new. Many sit in houses that are decades old, and their cabinets reflect it: solid wood doors on sturdy boxes in older houses, painted face-frame cabinets from mid-century renovations, and the occasional butler’s pantry or built-in china cabinet in larger homes. Often the structure is better than anything sold today, and only the finish has failed.',
    'That makes refinishing a practical option in town. A good refinish can turn dark, worn or yellowed cabinets into something that looks new without ripping out walls, moving plumbing or waiting weeks for a custom order. This page explains where refinishing makes sense, what the process involves and when replacement is the more honest answer.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Choice Plays Out in Milton',
      intro: 'The right choice depends on the boxes, the layout and what bothers you about the kitchen.',
      columns: ['Option', 'Best when', 'What it does not fix', 'Disruption'],
      rows: [
        ['Refinish (paint or spray)', 'Boxes and doors are solid, layout works, finish is dated or worn', 'Awkward layout, failing hinges or drawer boxes', 'Low. Kitchen stays usable most days.'],
        ['Reface (new doors, veneer)', 'Boxes are sound but you want different door styles', 'Damaged boxes, sagging shelves', 'Moderate. New doors are ordered and fitted.'],
        ['Replace', 'Water damage, sagging boxes or a layout you want to change', 'Nothing structural, but cost and delay are greater', 'High. Demolition, plumbing and electrical coordination.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Older Milton Cabinets Are Often Worth Keeping',
      paragraphs: [
        'In houses from earlier decades, cabinet boxes were commonly built from solid lumber or thick plywood, with dovetailed or well-fastened drawers. Those boxes outlast modern particleboard by a wide margin. If a cabinet door still hangs straight and the drawers slide, replacing it for the sake of a new look often throws away good material.',
        'Painted wood cabinets in particular accumulate coats. Years of kitchen grease, hand oils and repeated touch-up leave a surface that new paint will not hold unless it is cleaned and degreased first. In a house built before 1978 there is also the question of what is under those coats, so sanding should be approached with care.',
        'A refinish done properly addresses all of this: deep cleaning, sanding, filling, a bonding primer and durable finish coats, ideally cured off the boxes in a controlled space so dust and drips do not settle in the finish.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Moves Through Your Milton Kitchen',
      intro: 'Doors and drawer fronts often leave the house while the boxes are finished in place.',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Each door and drawer front is numbered so it returns to the exact opening, with hinges and pulls bagged and tracked.',
        },
        {
          title: 'Degrease and clean everything',
          desc: 'Kitchen grease is the main enemy of adhesion. Surfaces are scrubbed with a degreaser and rinsed until they stop feeling slick.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dents, old hardware holes and open grain are filled, and the surface is sanded to a uniform profile.',
        },
        {
          title: 'Mask the kitchen',
          desc: 'Counters, appliances, floors and walls are covered so overspray and dust stay off them.',
        },
        {
          title: 'Prime and finish',
          desc: 'A bonding primer goes on first, then two or more coats of a cabinet-grade enamel, sanded lightly between coats.',
        },
        {
          title: 'Cure, reinstall and adjust',
          desc: 'Doors are rehung only once the finish is firm enough to handle, then hinges are adjusted so reveals line up.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Milton Kitchen Layouts and What They Mean for Refinishing',
      items: [
        {
          title: 'Closed kitchens in older houses',
          text: 'Many older Milton kitchens are smaller, separate rooms with lots of door-and-drawer fronts packed into a small footprint. Refinishing keeps the character and avoids the cost of reconfiguring plumbing.',
        },
        {
          title: 'Butler’s pantries and built-ins',
          text: 'Larger houses on the Hill sometimes have glass-front cabinets, serving counters and pantry shelving that cannot be bought off the shelf. These are the strongest reason to refinish rather than replace.',
        },
        {
          title: 'Mid-century kitchens in capes and ranches',
          text: 'Flat-panel or simple raised-panel doors on face-frame boxes. They refinish cleanly and often only need new pulls and a fresh color to feel up to date.',
        },
        {
          title: 'Bathroom vanities and linen cabinets',
          text: 'Damp rooms need a moisture-tolerant finish. They are often included with the kitchen so colors and sheens stay consistent through the house.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve a Cabinet Refinishing Quote in Milton',
      items: [
        'Are the doors, drawers and boxes sprayed or brushed, and where is spraying done?',
        'What primer is used, and is it rated for glossy or previously finished surfaces?',
        'How many days will the kitchen be without doors, and what is the plan for dishes and food?',
        'Will drawer interiors and shelves be finished, or only the visible faces?',
        'What happens to old hardware, and are new hinges or soft-close upgrades included?',
        'Is the house pre-1978, and how will old coatings be handled during sanding?',
        'How long should the finish cure before heavy use?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around the Milton Year',
      items: [
        {
          title: 'Winter kitchens, indoors',
          text: 'A good time for cabinet work because it happens indoors. Keep the house warm enough for finishes to cure, and avoid severe cold snaps that slow drying.',
        },
        {
          title: 'Spring booking, ahead of exterior season',
          text: 'Humidity rises and windows open again. Painters often schedule cabinets before busy exterior season, so booking early helps.',
        },
        {
          title: 'Humid July cabinet curing',
          text: 'Humid days slow curing. Dry days help, and air conditioning keeps the finish consistent.',
        },
        {
          title: 'Done before Thanksgiving hosting',
          text: 'If you host in November or December, schedule cabinets early enough that the finish has fully hardened before heavy use.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will refinished cabinets in my Milton kitchen chip like old paint?',
      a: 'A properly prepared and cured refinish resists chipping far better than ordinary wall paint, but no painted surface is chip-proof. Corners, door edges near the dishwasher and spots around handles take the most wear. Careful prep and a hard enamel finish make the biggest difference.',
    },
    {
      q: 'Will my dark oak kitchen cabinets look good in a light color?',
      a: 'Yes, in most cases. Stained wood needs thorough cleaning, sanding, and a primer that blocks tannin bleed, which can otherwise stain the paint yellow or brown. Open-grain woods like oak may show grain through the paint unless a filler is used.',
    },
    {
      q: 'Is it worth refinishing builtin cabinets in a large older house?',
      a: 'Usually, because built-ins are expensive to reproduce and often fit their spaces exactly. If the wood is sound and the glass and hardware are intact, refinishing preserves something replacement cannot match.',
    },
    {
      q: 'How do I decide between paint and a new door style?',
      a: 'If the existing doors have a style you like and only the finish bothers you, paint or spray is enough. If the door profile itself feels dated, such as heavy arches, replacing the doors and refinishing the boxes is a middle path between a full replacement and a refinish.',
    },
    {
      q: 'Do cabinet hinges and pulls need to be replaced during refinishing?',
      a: 'Not always. Sound hinges can be cleaned and reused, but old, worn or painted-over hinges are better replaced while the doors are off. Pulls are the easiest and cheapest way to change the look of a kitchen along with the finish.',
    },
  ],
  links: [
    { label: 'Interior painting in Milton', href: '/milton/interior-painting', note: 'Walls, ceilings and trim around the new cabinet finish.' },
    { label: 'Painting or replacing kitchen cabinets', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A wider look at the cost and disruption trade-offs.' },
    { label: 'Cabinet refinishing in Quincy', href: '/quincy/cabinet-refinishing', note: 'Neighboring city with many smaller kitchens.' },
    { label: 'Cabinet refinishing in Needham', href: '/needham/cabinet-refinishing', note: 'Another close-by town with older kitchens.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'milton/commercial-painting',
  title: 'Commercial Painting in Milton, MA: Occupied Spaces',
  description:
    'Commercial painting for Milton MA businesses: shops in East Milton and Milton Village, offices and schools, scheduled around open hours and tenants.',
  h1: 'Commercial Painting for Milton Businesses',
  lede:
    'Interior and exterior painting for Milton storefronts, offices and institutional buildings, planned around the hours your doors are open.',
  intro: [
    'Commercial space in Milton is more spread out than a single downtown. There are small shops and eateries in East Milton and Milton Village, offices and medical buildings along the main roads such as Randolph Avenue and Blue Hill Avenue, and larger institutions like Milton Academy and Curry College that run on a school calendar. Each of these settings has its own constraint on when painting can happen.',
    'For a business owner the question is rarely only price. It is how to repaint without losing customers, how to keep fumes and dust away from employees and how to finish before the next lease inspection or reopening. This page explains how commercial work is typically planned, what to specify in writing and what a property manager in Milton should ask first.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Painting Job Around a Milton Business Schedule',
      intro: 'Most delays in commercial work come from unclear access and unclear sequence.',
      steps: [
        {
          title: 'Walk the space with the decision-maker',
          desc: 'The person who approves colors and schedule should be there, so surprises are caught before the crew arrives.',
        },
        {
          title: 'Decide when the space is available',
          desc: 'Evenings, weekends or a short closure each change the labor plan. State the real hours in writing.',
        },
        {
          title: 'Pick coatings for use, not just looks',
          desc: 'Entry corridors, break rooms, restrooms and back-of-house areas each call for different durability and cleanability.',
        },
        {
          title: 'Stage by zone',
          desc: 'Painting one area at a time lets the rest of the business keep running and gives staff a clear map of what is closed.',
        },
        {
          title: 'Ventilate and protect',
          desc: 'Low-odor coatings, fans and sealed doors help keep fumes away from people and from stock or equipment.',
        },
        {
          title: 'Inspect and sign off by area',
          desc: 'A punch list at the end of each zone avoids a pile of small corrections at the very end.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find in Milton and What Each Needs',
      items: [
        {
          title: 'Street-front shops in East Milton and Milton Village',
          text: 'Older commercial blocks with wood or masonry fronts and signage. Painting involves exterior trim, doors, window frames and sometimes upper stories reached by lift or scaffold.',
        },
        {
          title: 'Professional offices and clinic suites',
          text: 'Painted drywall, reception areas and corridors. Work often happens after hours so appointments continue.',
        },
        {
          title: 'School and campus buildings',
          text: 'Institutions such as Milton Academy and Curry College run on academic calendars, so large interior work usually falls in summer or breaks.',
        },
        {
          title: 'Multi-family and mixed-use buildings',
          text: 'Common hallways, stairwells and exteriors where tenants need clear notice and access to their doors throughout.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Daytime, Evening and Closure Scheduling Compared',
      intro: 'Each approach trades speed, cost and disruption differently.',
      columns: ['Approach', 'Works well for', 'Trade-off', 'Ask the contractor'],
      rows: [
        ['Daytime in occupied space', 'Back rooms, storage and quiet offices', 'Odors and noise near staff and customers', 'Which low-odor products will be used and where the crew will stage tools'],
        ['Evenings and weekends', 'Retail, restaurants and clinics', 'Crew availability and sometimes higher labor cost', 'Can the space be ready by opening and who locks up'],
        ['Short full closure', 'Open spaces and large repaints', 'Lost revenue during the closure', 'How many working days are really needed'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What the Exterior of a Milton Commercial Building Faces',
      paragraphs: [
        'Commercial exteriors on main roads take more abuse than a quiet residential street. Road spray carries grit and de-icing salt to lower walls, door frames and window sills, and traffic fumes leave grime on surfaces facing the street. Doors and entries are touched constantly, so they wear faster than everything else.',
        'The same freeze-and-thaw cycle that affects houses affects storefronts, particularly at wood trim, sign boards and masonry joints. Prep includes washing, scraping, priming and sealing joints so water does not get behind the finish.',
        'Because signs, awnings and window graphics have to be protected or removed, the quote should say who handles those items. Leaving them out of the scope is a common cause of friction when painting starts.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in Writing Before a Milton Commercial Job Starts',
      items: [
        'The exact areas to be painted and areas excluded, including ceilings, doors, frames and signs.',
        'Working hours, site access and who provides keys or alarm codes.',
        'Products by type and sheen, and any requirement for low-odor or washable finishes.',
        'How furniture, stock and equipment will be moved and protected.',
        'Daily cleanup expectations and trash removal.',
        'Who communicates with tenants, staff or neighbors about disruptions.',
        'How touch-ups after final inspection are handled.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Commercial Painting Fits the Milton Calendar',
      items: [
        {
          title: 'Summer break for campus buildings',
          text: 'The natural window for school and campus work, with students gone and buildings quiet.',
        },
        {
          title: 'March refresh for shops',
          text: 'Interior work before exterior season starts, useful for shops that want a refreshed look as customers return.',
        },
        {
          title: 'September storefront exteriors',
          text: 'Good weather for exteriors and a chance to finish before winter closes the window on outdoor work.',
        },
        {
          title: 'Slow-season repaints for restaurants',
          text: 'Interior-only. Restaurants and retailers with a slower season can use it to repaint.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Milton shop be painted without closing for a day?',
      a: 'Often yes, by working in zones or after hours. The practical answer depends on how much of the space is open to customers and how strongly odors carry. Low-odor coatings and good ventilation help.',
    },
    {
      q: 'Who is responsible for painting a commercial unit, tenant or landlord?',
      a: 'That is set by the lease, not the painter. Check the lease for wording on repainting at move-out and on exterior or common-area work. If it is unclear, ask the property manager before ordering anything.',
    },
    {
      q: 'What paint is best for a busy entrance or corridor?',
      a: 'A scuff-resistant, washable finish in satin or semi-gloss is common for high-traffic zones, with a primer suited to the existing surface. Flat finishes mark easily where people brush against walls.',
    },
    {
      q: 'Do commercial painters need to work around my business signs?',
      a: 'Signs, awnings and window graphics should be covered or removed by agreement, and the quote should state who does it. Painting around a sign without protection risks overspray, and removal without a plan risks damage.',
    },
    {
      q: 'How do I get my Milton office painted without disrupting appointments?',
      a: 'Split the office into zones and schedule louder or smellier work for hours when the zone is empty. Share a simple map with staff so they know which rooms are off-limits each day.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning, access and coating choices explained.' },
    { label: 'Exterior painting in Milton', href: '/milton/exterior-painting', note: 'Weather and prep issues that also affect storefronts.' },
    { label: 'Commercial painting in Quincy', href: '/quincy/commercial-painting', note: 'Larger commercial districts just across the river.' },
    { label: 'Ask about your building', href: '/contact', note: 'Use the free estimate form and describe your hours and space.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const miltonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const miltonHub: LocalPage = {
  key: 'milton',
  title: 'Painters in Milton, MA: Homes and Businesses',
  description:
    'Painting in Milton MA: interior, exterior, cabinet and commercial work for Hill estates, village streets and East Milton. Free estimate form.',
  h1: 'Painting Services in Milton, Massachusetts',
  lede:
    'A guide to painting in a town of old estates, river-edge villages and hillside streets, with all four services in one place.',
  intro: [
    'Milton sits just south of Boston, between the Neponset River and the Blue Hills, and its neighborhoods read like separate small towns. Milton Hill and Brush Hill are known for large estates on big lots. Milton Centre has Colonial Revival and New Englander houses, some from the 1800s. Milton Village and Railway Village sit nearer the river with denser streets, and East Milton has its own shops and smaller houses.',
    'Painting needs differ across those areas, and this page is the starting point. It explains how age, setting and use change the work, then points you to the service page that matches what you are planning.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Which Milton Painting Service Fits Your Project',
      intro: 'Each service has its own page with Milton-specific detail.',
      items: [
        {
          title: 'Rooms, stairs and woodwork',
          text: 'Plaster repair, trim, ceilings and lead-safe prep in houses that predate 1978. Start with the interior page if your project is rooms, stairs or woodwork.',
        },
        {
          title: 'Clapboard, shingle and trim outside',
          text: 'Washing, scraping, priming and finish coats for clapboard and shingle, with attention to shade and river dampness.',
        },
        {
          title: 'Older cabinets and built-ins',
          text: 'Painted or sprayed finishes on sound older cabinets, built-ins and vanities, as an alternative to replacement.',
        },
        {
          title: 'Shops, offices and campuses',
          text: 'Shops, offices and institutional buildings, scheduled around hours of operation and tenants.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town of Several Villages, Several Kinds of Houses',
      paragraphs: [
        'Milton’s own historical society describes Milton Village as one of the town’s ten National Register historic districts, and says Milton Hill and Brush Hill together make up two more, with a relatively small number of large estate homes on large lots. The town’s history page adds that many 19th-century country houses and early 19th-century workers’ housing remain, and that stone boundary walls are common.',
        'For painting that means no single price, method or schedule fits the whole town. A large Hill house with long clapboard runs and many windows is a different project from a compact worker’s house with a single coat of paint worn down over decades.',
        'Age matters too. In older houses, painters assume that old coatings can contain lead until tested, and plan containment and cleanup to match.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Milton Painting Calendar From Thaw to Snow',
      items: [
        { title: 'Thaw weeks, March into April', text: 'Estimates, color choices and interior work while the ground thaws and exteriors stay too cold and wet.' },
        { title: 'Late May into June', text: 'Exterior season opens. Wood has dried, nights are mild, and booking early helps.' },
        { title: 'High summer, July to mid-August', text: 'Dry stretches suit exteriors, though crews chase shade. Humid days slow interior curing.' },
        { title: 'Late September and early October', text: 'Cool, dry weather produces some of the best exterior results, with a closing window before frost.' },
        { title: 'Deep winter, indoors only', text: 'Interior projects, cabinets and planning, with exterior work off the schedule.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Painting Project Started in Milton',
      steps: [
        { title: 'Decide what is in scope', desc: 'List rooms, sides of the house or areas of a building, and note any repairs you already know about.' },
        { title: 'Take photos', desc: 'Pictures of peeling, stains, cracks or rot let the estimate begin with real information.' },
        { title: 'Send the free estimate form', desc: 'The online form on this site is how requests start. Include your address and any access issues.' },
        { title: 'Compare scopes, not just totals', desc: 'Line up what each bid includes for prep, repairs, coats and cleanup.' },
        { title: 'Confirm the schedule in writing', desc: 'Dates, weather plans and who to contact should all be recorded before work begins.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What Every Milton Homeowner Should Settle First',
      items: [
        'Whether the house was built before 1978 and how old coatings will be handled.',
        'Which repairs, such as plaster or rotted wood, must happen before painting.',
        'Whether the property sits in a historic district and if any town review applies to changes.',
        'Where ladders, staging and drop cloths can go around stone walls and plantings.',
        'How trim, doors and cabinets will be coordinated with wall colors.',
        'What daily cleanup and communication to expect.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Four Milton Areas Compared by Painting Needs',
      columns: ['Area', 'Typical buildings', 'Main painting concern', 'Starting service page'],
      rows: [
        ['Milton Hill and Brush Hill', 'Large estate houses and outbuildings', 'Scale, detail and scaffold access', 'Exterior and interior'],
        ['Milton Centre', 'Colonial Revival and New Englander houses', 'Trim, multi-pane windows and wood repair', 'Exterior and cabinet refinishing'],
        ['Milton Village and Railway Village', 'Workers’ houses and denser streets', 'Many old coats and damp river air', 'Interior and exterior'],
        ['East Milton', 'Shops and smaller houses', 'Storefront trim and compact rooms', 'Commercial and interior'],
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I request a painting estimate in Milton?',
      a: 'Use the free estimate form on the contact page and describe the rooms or exterior sides, the age of the house and any problems you have noticed. Photos help. The form and chat are how requests are made on this site.',
    },
    {
      q: 'Is painting different in a Milton historic district?',
      a: 'National Register listing by itself does not restrict private owners, but towns can apply local review in some places. If you plan to change colors or materials on a historic property, confirm with the town before ordering paint.',
    },
    {
      q: 'Which should I paint first, the inside or the outside?',
      a: 'Exteriors depend on weather, so they are scheduled for the warm, dry months. Interiors can be done any time of year, which makes them a good winter project. Many owners book the exterior first and fill the cold months with interior work.',
    },
    {
      q: 'What does a pre-1978 house change about a paint job?',
      a: 'It means treating old coatings as possibly containing lead until tested, using containment, wet or HEPA-vacuum methods and thorough cleanup. Federal rules apply to contractors who disturb painted surfaces in such homes.',
    },
    {
      q: 'Do you paint for Milton businesses as well as homes?',
      a: 'Yes. Commercial painting is one of four services, and it covers shops, offices and institutional spaces. Scheduling around business hours is a central part of the plan.',
    },
  ],
  links: [
    { label: 'Interior painting in Milton', href: '/milton/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Milton', href: '/milton/exterior-painting', note: 'Weather, shade and siding care.' },
    { label: 'Cabinet refinishing in Milton', href: '/milton/cabinet-refinishing', note: 'Refinish or replace, explained.' },
    { label: 'Commercial painting in Milton', href: '/milton/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Painting in Quincy', href: '/quincy', note: 'The neighboring city across the Neponset.' },
  ],
};
