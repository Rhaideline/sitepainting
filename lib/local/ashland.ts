import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * ASHLAND, MA — local content.
 *
 * Sources actually opened or returned by search: EPA RRP program page
 * (epa.gov/lead/renovation-repair-and-painting-program); Ashland Dam and
 * Spillway (NRHP) and Ashland State Park entries for the reservoir; Ashland
 * Historical Society pages on the mills and the Sudbury River; NPS listing of
 * the Ashland Downtown Historical District. No local historic district rule is
 * cited because the town pages could not be opened.
 */

const LEAD_RRP_INTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program',
  rules: [
    'EPA’s rule says anyone paid to disturb painted surfaces in housing or child-occupied facilities built before 1978 must be certified in lead-safe work practices, and that includes sole proprietors.',
    'Workers on those jobs must be trained, either as certified renovators or on the job under one, in lead-safe work practices.',
    'Massachusetts is one of the states EPA lists as running its own authorized program, so confirm the state’s current requirements for the firm you hire.',
    'The rule generally does not cover a homeowner working on their own house, but it does reach rental units, childcare use and house flipping.',
  ],
};

const LEAD_RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program',
  rules: [
    'Scraping, sanding or power-washing old exterior paint on a house built before 1978 is work that disturbs painted surfaces, so the certification rule applies to the firm doing it.',
    'EPA publishes a firm locator so an owner can look up whether a contractor is certified before signing anything.',
    'Property managers who hire out this work on pre-1978 rentals are expected to use a lead-safe certified firm.',
    'An owner doing the work on their own owner-occupied home is generally outside the rule, though the same dust hazard to children and neighbors still exists.',
  ],
};

export const ashlandProfile: CityProfile = {
  slug: 'ashland',
  county: 'Middlesex County',
  zips: ['01721'],
  areas: ['Ashland Center (Main Street downtown)', 'Cordaville', 'Pleasant Street', 'Union Street'],
  housing:
    'Ashland grew up around its mills on the Sudbury River and Cold Spring Brook, so the oldest houses cluster near the downtown and Cordaville, with later subdivision colonials, ranches and capes spread through the rest of town and newer construction filling in over recent decades.',
  ground:
    'Water defines the town: the Sudbury River crosses it, and the Ashland Reservoir, built in 1885 by impounding part of Cold Spring Brook, sits at the north end of Ashland State Park. Boston’s water works took roughly 640 acres of Ashland land, so a large share of the town’s edge is open woodland and water, which keeps shade and moisture on nearby houses.',
  landmarks: [
    'Ashland State Park and the Ashland Reservoir',
    'Ashland Dam and Spillway',
    'Sudbury River',
    'Cordaville mill sites',
    'Ashland Downtown Historical District (NPS listing)',
    'Ashland commuter rail station',
  ],
  roads: ['Route 135 (Main Street, on the Boston Marathon route)', 'Route 126', 'Pleasant Street', 'Union Street', 'Cordaville Road', 'Interstate 90 (Mass Pike)'],
  permits: [LEAD_RRP_INTERIOR, LEAD_RRP_EXTERIOR],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'ashland/interior-painting',
  title: 'Interior Painting in Ashland, MA: Old Mill Homes & New',
  description:
    'Interior painting for Ashland, MA homes: plaster and trim in mill-era houses, drywall in newer colonials, and lead-safe prep when 1978 paint is disturbed.',
  h1: 'Interior Painting for Ashland Homes, Old and New',
  lede:
    'Walls, ceilings and trim painted to suit what Ashland houses are actually made of, from mill-era plaster to newer drywall.',
  intro: [
    'Ashland is a town that grew in layers. The earliest neighborhoods formed around the mills on the Sudbury River and Cold Spring Brook, in and around the downtown and Cordaville. Later came subdivisions of colonials, capes and ranches, and then newer construction on whatever land was left. That layering is why two Ashland homes a mile apart can need completely different interior painting, even when the owners ask for the same thing.',
    'A mill-era house tends to have plaster walls with decades of paint on them, wide trim with many coats, and ceilings that have moved a little with every winter. A newer colonial has flat drywall, factory-primed trim and large open rooms where the paint finish does most of the visual work. This page walks through how each one is handled, what to ask before work begins, and where lead-safe practices come into it.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster Walls and Drywall: Two Ashland Painting Jobs',
      paragraphs: [
        'If your house is near Main Street, in Cordaville or on one of the older streets off Pleasant Street or Union Street, there is a good chance some of the walls are plaster. Plaster is hard and cold-looking when it is sound, but it shows every hairline crack, and it was usually painted many times. The first question on those walls is not color; it is whether the existing paint is bonded. Peeling, alligatored or chalky layers have to come off or be sealed, otherwise a fresh topcoat will lift with them.',
        'Drywall in later houses is easier, but it has its own habits. Taped seams and screw heads telegraph through a flat finish under side light, especially in two-story entries and long hallways. Fixing that means skim work or a properly chosen primer before the topcoat, not just more paint. A sheen choice matters here too: the shinier the finish, the more every flaw shows.',
        'We look at the walls in daylight and again with a work light held at a low angle. That tells you which rooms need patching, which need skim coating and which can simply be cleaned, primed and painted.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work in Pre-1978 Ashland Houses',
      intro:
        'Much of Ashland’s older housing is the kind of building where old lead paint can sit under newer coats. The federal rule is short and worth knowing before you hire anyone.',
      permit: LEAD_RRP_INTERIOR,
    },
    {
      kind: 'cards',
      heading: 'Where Ashland Interiors Show Wear First',
      intro: 'Patterns that come up in a town with both mill-era and suburban stock.',
      items: [
        {
          title: 'Trim that has lost its edges',
          text: 'Older casings and baseboards carry so many layers that the crisp profile has softened into rounded lumps. Careful stripping or filling brings the shadow lines back before a new coat is applied.',
        },
        {
          title: 'Ceiling cracks above stairwells',
          text: 'Plaster ceilings move with the seasons and crack where a stair opening or wall change concentrates stress. Fill, tape and prime them, or they will reopen through the new paint by the next winter.',
        },
        {
          title: 'Mudroom and entry walls that take the abuse',
          text: 'Commuters coming and going through a side door scuff the same wall every day. A washable, harder-wearing finish on that wall is a better use of money than repainting it in a soft one every year.',
        },
        {
          title: 'Basement and below-grade walls',
          text: 'Houses near the river and the brooks can get damp walls. Paint will not fix moisture; find the source first, then use a masonry-appropriate coating if the wall is dry.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Painted, Wall by Wall',
      intro: 'The order matters more than the brand of paint in the can.',
      steps: [
        {
          title: 'Walk the room and mark every flaw',
          desc: 'Cracks, nail pops, water stains, loose trim and glossy patches get marked before anything is moved, so nothing is discovered halfway through.',
        },
        {
          title: 'Protect floors, furniture and fixtures',
          desc: 'Heavy pieces are moved to the center and covered. Hardwood is covered with something that will not stick, and outlets and fixtures are masked or removed.',
        },
        {
          title: 'Repair, then sand and dust off',
          desc: 'Patches are allowed to dry fully. Sanding happens before priming, and the dust is wiped or vacuumed so it does not end up in the finish.',
        },
        {
          title: 'Prime where the surface needs it',
          desc: 'Bare plaster, patches, stains and dark-to-light color changes get primer. Skipping this step is the usual reason a new coat looks blotchy.',
        },
        {
          title: 'Cut in and roll in a consistent order',
          desc: 'Ceilings first, then walls, then trim, keeping a wet edge so lap marks do not show in side light.',
        },
        {
          title: 'Walk the finished room with you',
          desc: 'Touch-ups are marked and done before the room is put back together.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Finish to Room in an Ashland House',
      columns: ['Room', 'Typical finish', 'Why it fits'],
      rows: [
        ['Living room with plaster walls', 'Flat or matte', 'Hides the waves that old plaster has; shinier paint would highlight them.'],
        ['Kitchen and bathrooms', 'Satin or semi-gloss', 'Wipes clean after steam and splatter, and handles humidity better than flat.'],
        ['Trim, doors and window casings', 'Semi-gloss', 'Takes handling and cleaning, and shows off the profile of older millwork.'],
        ['Kids’ rooms and hallways', 'Washable eggshell', 'Takes scuffs without the sheen exaggerating drywall seams.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Ashland Interior Job Starts',
      items: [
        'Was my house built before 1978, and how will lead-safe practices be handled if paint is disturbed?',
        'Which walls are plaster and which are drywall, and is the prep different for each?',
        'Will you prime the patched areas and any dark color I am covering?',
        'How will you protect floors, stair treads and furniture?',
        'Do I get to approve a color sample on the wall in my own light before the full room?',
        'How are trim, doors and ceilings priced compared with the walls?',
        'What happens if you find rot or moisture behind the paint?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Ashland house is older. Do I need to worry about lead paint before repainting inside?',
      a: 'If the house was built before 1978, yes, it is worth asking. EPA’s rule requires firms paid to disturb painted surfaces in those homes to be certified in lead-safe work practices. Sanding or scraping old paint is what creates the hazard, so how the prep is done matters more than the final coat.',
    },
    {
      q: 'Can you paint over wallpaper in a mill-era house?',
      a: 'Sometimes, but it is usually better to take it down. Wallpaper over plaster can hide patched cracks, and its adhesive may react to water-based primer. It is worth testing a small area before deciding.',
    },
    {
      q: 'Why do my ceiling cracks come back after painting?',
      a: 'Because paint does not stop movement. If a crack is just filled and painted, the next season of expansion and contraction opens it again. Taping the joint and using flexible filler lasts longer on plaster ceilings.',
    },
    {
      q: 'What sheen should I use in an open-plan Ashland colonial?',
      a: 'Flat or matte on large walls to keep light reflections even, satin where cleaning matters, and semi-gloss on trim. Big wall areas with windows on one side will show any shiny flaws sooner than small rooms.',
    },
    {
      q: 'What should I clear out of an Ashland room before the painting crew shows up?',
      a: 'Clear shelves, take down pictures and curtains, and empty the area near the walls. Heavy furniture can usually be left in the middle of the room to be covered, and the crew handles masking and floor protection.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Ashland',
      href: '/ashland/exterior-painting',
      note: 'If the siding is peeling too, here is how outside work is handled.',
    },
    {
      label: 'Cabinet refinishing in Ashland',
      href: '/ashland/cabinet-refinishing',
      note: 'The kitchen is often the next project after the walls.',
    },
    {
      label: 'Interior painting in Framingham',
      href: '/framingham/interior-painting',
      note: 'The larger neighbor with a different mix of older housing.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what the pre-1978 rules mean for an owner.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'ashland/exterior-painting',
  title: 'Exterior House Painting in Ashland, MA | Mass Painters Pro',
  description:
    'Exterior painting in Ashland, MA: siding prep for river and reservoir dampness, freeze-thaw cycles, lead-safe scraping on older homes, best seasons.',
  h1: 'Exterior Painting for Ashland Houses and Their Weather',
  lede:
    'Scraping, priming and finishing siding and trim that has to survive a damp, shaded, freeze-thaw corner of MetroWest.',
  intro: [
    'Paint outside is a coating fighting water. In Ashland, water is never far: the Sudbury River crosses town, the Ashland Reservoir sits at the north end of Ashland State Park, and the land around them is wooded. Shade and moisture mean algae and mildew on north walls, slow drying after rain and paint that fails from the bottom up rather than from the top down.',
    'Add the usual New England winter and you get repeated freezing and thawing of any water that has got behind the film. The point of this page is to explain what exterior work in Ashland actually involves, what the main surfaces demand and when in the year the work goes best.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Living Beside the Reservoir, River and Woods',
      paragraphs: [
        'Boston’s water works took around 640 acres of Ashland land, and much of that edge of town is now woodland and water instead of lawns. Houses close to it live in more shade and more humidity than houses on open hilltops. The sunny side of a house may look fine while the north side has green film and soft trim.',
        'That does not mean paint is wasted there. It means cleaning matters more, because mildew left under a new coat will grow through it. It also means the trim at the bottom of walls, the sills and the corner boards get extra attention, since they stay wet longest.',
        'On sunnier hillsides and in the open subdivisions, the issue changes: stronger UV chalks the paint and fades dark colors on the south and west faces first. A house can need two different treatments on opposite sides.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'An Exterior Painting Calendar for Ashland',
      intro: 'Paint cures properly only inside a temperature and moisture window.',
      items: [
        {
          title: 'Ashland’s late-April thaw',
          text: 'Ground and siding are finally drying out. Good for washing and repairs, with painting once nights stay reliably above the minimum on the can.',
        },
        {
          title: 'The dependable summer stretch',
          text: 'The most dependable stretch. Watch for dew in the morning and schedule the shaded walls for the warmest part of the day.',
        },
        {
          title: 'Cool, dry October days',
          text: 'Cool, dry air is good for paint if the day stays warm enough. Short days and late dew shorten the working window quickly.',
        },
        {
          title: 'Winter planning months, exterior side',
          text: 'Exterior coating is mostly off the table. This is the time to plan, pick colors and book the spring.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Ashland House',
      intro:
        'Exterior prep is the dustiest part of any painting job, and old Ashland houses may have lead in lower layers.',
      permit: LEAD_RRP_EXTERIOR,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Around Ashland and What Each Needs',
      intro: 'The surface decides the prep, the primer and how long the job lasts.',
      columns: ['Siding', 'Common on', 'Main weakness', 'Prep that matters'],
      rows: [
        ['Wood clapboard', 'Older houses near downtown and Cordaville', 'Soft spots at lower courses and butt joints', 'Scrape, spot-prime bare wood, caulk joints that move.'],
        ['Cedar shingles', 'Capes and shore-style houses', 'Mildew in shade, absorbent surface', 'Wash, let dry fully, then apply a penetrating stain or primer.'],
        ['Vinyl', 'Many later colonials and ranches', 'Cannot be painted in dark colors without heat issues', 'Usually cleaned, not painted; confirm before assuming.'],
        ['Fiber cement or composite', 'Newer construction', 'Cut edges and fasteners', 'Seal exposed edges, use compatible primer.'],
        ['Trim and fascia boards', 'Every house', 'Water at joints and end grain', 'Prime all sides where possible, caulk, then two finish coats.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Prep Sequence for an Ashland Exterior',
      steps: [
        {
          title: 'Inspect from a ladder, not the lawn',
          desc: 'Soft wood, open joints and failed caulk are only visible up close. Rot gets repaired or replaced before painting; paint will not hold it.',
        },
        {
          title: 'Wash with the right method',
          desc: 'Low-pressure wash with a cleaner that kills mildew, then time to dry. High pressure can drive water behind the siding.',
        },
        {
          title: 'Scrape and sand loose paint',
          desc: 'Only failing paint is removed, with dust controlled on pre-1978 houses.',
        },
        {
          title: 'Spot-prime and caulk',
          desc: 'Bare wood gets primer. Joints and gaps get exterior-grade caulk that stays flexible.',
        },
        {
          title: 'Apply the finish in good conditions',
          desc: 'Two coats, applied when surface and air temperatures fit the manufacturer’s range, not squeezed in before rain.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Spring Walkaround for Ashland Homeowners',
      items: [
        'Check the bottom course of siding on the north side for green film or soft spots.',
        'Press a screwdriver gently into window sills and corner boards to test for rot.',
        'Look for peeling at the tops of door and window casings, where water enters.',
        'See whether gutters overflow onto a wall that is now stained.',
        'Look for bare wood or cracked caulk where trim meets siding.',
        'Check shrubs and branches touching the house, which keep walls wet.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the paint on the north side of my Ashland house fail first?',
      a: 'It stays wet. Shade from trees, humidity from nearby water and woods, and little direct sun mean mildew and slow drying. Cleaning thoroughly before painting and trimming back plants helps it last.',
    },
    {
      q: 'Is it safe to scrape paint on a house built before 1978?',
      a: 'Only with lead-safe practices. EPA’s rule requires paid firms working in pre-1978 homes to be certified, and the practices cover containment and cleanup so dust does not spread.',
    },
    {
      q: 'What temperature does exterior paint need?',
      a: 'It depends on the product, but most acrylic exteriors have a minimum surface and air temperature printed on the can, and nights near freezing are a problem. Check the label rather than assuming.',
    },
    {
      q: 'Should I repaint or replace siding that has begun to soften?',
      a: 'Soft spots in a few boards can be repaired. If rot has spread across a wall, replacement is usually the lasting answer, because paint cannot restore wood fibers.',
    },
    {
      q: 'Can the vinyl siding on my Ashland colonial be painted without warping?',
      a: 'It can be, but only with colors close to the original shade, because dark paint can make vinyl warp from heat. In many cases cleaning is a better first step.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Ashland',
      href: '/ashland/interior-painting',
      note: 'Inside work pairs well with an outside refresh.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'The longer comparison of exterior coatings.',
    },
    {
      label: 'Exterior painting in Framingham',
      href: '/framingham/exterior-painting',
      note: 'A neighboring town with different siding mixes.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your house and surfaces.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'ashland/cabinet-refinishing',
  title: 'Cabinet Refinishing in Ashland, MA: Refinish or Replace?',
  description:
    'Kitchen cabinet refinishing for Ashland, MA homes: what to ask about door and box prep, finishes, hardware and whether your cabinets are worth keeping.',
  h1: 'Kitchen Cabinet Refinishing in Ashland',
  lede:
    'A practical look at which Ashland kitchens suit refinishing, what the finish involves and when replacement makes more sense.',
  intro: [
    'In a mixed housing stock like Ashland’s, kitchens come in very different shapes. Houses built when the mills were running often have small, closed-off kitchens with a few cabinet runs. Later suburban houses tend to have bigger kitchens, an island or peninsula and builder-grade oak or laminate boxes. Many are structurally sound and only look tired.',
    'Refinishing keeps the existing boxes and replaces the surface. It is a good fit when the layout works and the wood is solid, and a poor fit when the layout is the real complaint. Below is how to tell which one you have and what to look for in a refinishing job.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: An Ashland Kitchen Comparison',
      intro: 'Three paths with different results, and different disruption to your house.',
      columns: ['Option', 'What changes', 'What stays', 'Best when'],
      rows: [
        ['Refinish', 'Paint or finish on doors, drawer fronts and boxes', 'Boxes, layout, hardware holes', 'Layout works and the wood is sound.'],
        ['Reface', 'New doors and veneer on box fronts', 'Box structure and layout', 'Doors are damaged beyond surface repair.'],
        ['Replace', 'Everything, including layout', 'Nothing', 'Boxes are water-damaged or the plan is wrong.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Cabinets You Already Have',
      paragraphs: [
        'The most common kitchens we would expect in Ashland are oak-faced cabinets from the later suburban era, painted wood in older houses and thermofoil or laminate in some remodels. Each reacts differently. Oak has an open grain that shows through paint unless it is filled. Painted wood may have decades of layers that need to be cleaned back. Thermofoil is the hard one, since the vinyl skin can peel and needs special bonding primer or removal.',
        'A quick test is to open each door and look at the back and edges. If the core is solid wood or plywood and the boxes are tight, refinishing is realistic. If the base cabinet under the sink has swollen particleboard, replacement of that one unit may be needed first.',
        'Hinges and pulls matter too. Old exposed hinges can be swapped for soft-close ones at the same time, and new hardware may need the old holes filled if the spacing changes.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Is Done Properly',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered so they return to the right opening, and hardware is kept with each door.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Kitchen cabinets hold years of cooking film. Paint over it and the finish will peel at the edges where hands touch.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dents, old hinge holes and open oak grain are filled, then the surface is sanded to give the primer something to grip.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or stained surfaces keeps tannins in oak from bleeding through.',
        },
        {
          title: 'Spray or brush the finish in coats',
          desc: 'Thin coats with light sanding between give a smooth, hard surface. Cure time before reinstalling matters.',
        },
        {
          title: 'Rehang, adjust and check alignment',
          desc: 'Doors are adjusted so gaps are even and the finished kitchen opens and closes cleanly.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices That Work for a Busy Ashland Kitchen',
      items: [
        {
          title: 'Satin cabinet enamel',
          text: 'A durable, wipeable surface that hides fingerprints better than gloss. A good default for family kitchens.',
        },
        {
          title: 'Semi-gloss on doors, matte on boxes',
          text: 'Some owners pick a higher sheen on door fronts, which take the most hand contact, and a duller one for the inside of cabinets.',
        },
        {
          title: 'Stain-and-clear for sound wood',
          text: 'If the oak is in good condition, a new stain with clear coat can modernize without hiding the grain.',
        },
        {
          title: 'Two-tone upper and lower',
          text: 'A darker color on bases and lighter on uppers can make a small kitchen feel larger and hides floor-level scuffs.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Vetting a Refinisher for Your Ashland Cabinets',
      items: [
        'Ask whether doors are sprayed off-site or in the house, and how dust and overspray are controlled.',
        'Ask how they handle thermofoil or laminate surfaces, if you have them.',
        'Ask what primer and topcoat system they use and how long it cures.',
        'Ask whether the cabinet interiors and the sides of the boxes are included.',
        'Decide on hardware before work starts so holes can be filled once.',
        'Find out where you will cook while the kitchen is out of use.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around the Year in Ashland',
      items: [
        { title: 'April and May, windows cracked', text: 'Windows can open for ventilation while coatings cure, a real advantage for spray finishes.' },
        { title: 'Humid July kitchen downtime', text: 'Warm, but high humidity can slow cure time. Good for cooking outdoors while the kitchen is down.' },
        { title: 'Pre-holiday autumn booking', text: 'Dry, cooler air is helpful. Book before the holidays if you cook for a crowd.' },
        { title: 'Sealed-up January cure times', text: 'Closed windows make ventilation harder. Plan for slower cure time and keep the house warm.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is cabinet refinishing worth it for a 1990s Ashland kitchen?',
      a: 'Often yes, if the boxes are solid and you like the layout. The oak boxes common in that era are usually sturdy, and the main cost of a full replacement is the labor and the countertops that come with it.',
    },
    {
      q: 'Will the open oak grain on my Ashland kitchen cabinets telegraph through new paint?',
      a: 'It will unless the grain is filled first. Some owners like the texture, but if you want a smooth look, grain filler is a necessary step.',
    },
    {
      q: 'How long should cabinets stay out of use after painting?',
      a: 'Coatings feel dry quickly but take longer to harden. Gentle use is usually fine after a few days, with full hardness taking longer. Ask about the specific product.',
    },
    {
      q: 'Can you change cabinet hardware at the same time?',
      a: 'Yes. Replacing pulls and hinges is best done during refinishing so any old holes are filled and sanded before the finish goes on.',
    },
    {
      q: 'Does refinishing fix water-damaged cabinets?',
      a: 'No. Swollen or crumbling particleboard needs to be replaced. Refinishing is a surface treatment and cannot restore a damaged core.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Ashland',
      href: '/ashland/interior-painting',
      note: 'Repaint the walls and trim to match the new cabinet color.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the two paths.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'A nearby town with larger newer kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and measurements through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'ashland/commercial-painting',
  title: 'Commercial Painting in Ashland, MA: Offices & Retail',
  description:
    'Commercial painting for Ashland, MA businesses: occupied-space scheduling, downtown storefronts on Main Street, office and light-industrial interiors.',
  h1: 'Commercial Painting for Ashland Businesses',
  lede:
    'Interior and exterior painting for storefronts, offices and light-industrial space, planned around the hours you operate.',
  intro: [
    'Ashland’s commercial life has several faces. Main Street downtown has older storefronts and offices, some in buildings from the town’s mill era. Route 135 and Route 126 carry traffic past retail and service businesses, and the proximity of Interstate 90 and the commuter rail station keeps office and light-industrial space in demand. Each building type asks something different of a painting contractor.',
    'The common thread is that the business keeps running. Customers still need to enter, employees still need desks and a half-painted lobby loses sales. This page explains how commercial painting is planned for that reality, with the questions an owner or property manager should ask.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types in Ashland and What They Need',
      items: [
        {
          title: 'Older downtown frontages on Main Street',
          text: 'Older commercial buildings downtown often have wood trim, signage boards and brick or clapboard faces. Work is visible to pedestrians all day, so tidy staging and quick turnaround matter.',
        },
        {
          title: 'Professional suites with carpet and drop ceilings',
          text: 'Drywall interiors with carpet and drop ceilings. Painting happens around desks and equipment, so evenings or weekends are common.',
        },
        {
          title: 'Retail on the Route 135 and Route 126 corridors',
          text: 'Larger floor areas, high ceilings and merchandising to protect. Work often happens in sections or overnight.',
        },
        {
          title: 'Block-wall warehouse and shop space',
          text: 'Concrete block walls, metal doors and steel. Coatings are chosen for abrasion and washdown rather than looks alone.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Space That Stays Open',
      intro: 'A sequence built around people still using the building.',
      steps: [
        {
          title: 'Walk the space with the manager',
          desc: 'Agree on areas, access, parking, noise limits and which rooms can be closed and when.',
        },
        {
          title: 'Phase the work',
          desc: 'Divide the floor into zones so only one is out of use at a time, with the rest of the business operating normally.',
        },
        {
          title: 'Protect equipment and finished surfaces',
          desc: 'Counters, displays, computers and flooring are covered or moved before any prep begins.',
        },
        {
          title: 'Use low-odor products where people work',
          desc: 'Product choice matters in occupied offices and food-service areas.',
        },
        {
          title: 'Hand each zone back clean',
          desc: 'Tools, tape and debris are removed daily so staff and customers can use the area again the next morning.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Ashland Commercial Surface',
      columns: ['Surface', 'Coating approach', 'Reason'],
      rows: [
        ['Office drywall', 'Washable eggshell or matte', 'Looks clean, touches up easily.'],
        ['High-traffic corridors and lobbies', 'Scrubbable satin', 'Takes cart scuffs and cleaning.'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Holds up to handling and prevents rust.'],
        ['Masonry and block walls', 'Block filler plus a masonry coating', 'Fills pores and makes walls easier to clean.'],
        ['Exterior storefront trim', 'Exterior-grade acrylic after scraping and priming', 'Handles sun, rain and winter.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Exterior Work on Commercial Frontages',
      paragraphs: [
        'Storefront paint is a sign of how a business takes care of itself. Peeling trim, a faded sign board or stained masonry under a canopy sends the wrong message. On Main Street, where older buildings share walls and sidewalk space, exterior work needs a plan for ladders and lifts, pedestrian safety and any shared-wall access.',
        'Weather windows are the same as for houses, but a business cannot wait for a perfect week. Good scheduling picks the dry days, protects landscaping and entries, and sets up so the front door stays usable through most of the job.',
        'Where a building is leased, it helps to settle who approves colors and who pays before anything starts. A short written scope avoids arguments afterward.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager in Ashland Should Pin Down First',
      items: [
        'Which hours the space can be worked in, and whether weekends are allowed.',
        'Whether the lease requires specific colors or landlord approval.',
        'How access will be controlled if the building has keycards or alarms.',
        'Who is responsible for moving furniture and equipment.',
        'Whether the building was built before 1978 and old paint will be disturbed.',
        'What the plan is for odor control in food service or medical areas.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Commercial Work Across the Ashland Year',
      items: [
        { title: 'Ashland’s quiet-season interior work', text: 'Interior work is steady. Retail slows after the holidays, which opens up floor space.' },
        { title: 'First dry spring weeks for frontages', text: 'Exterior work starts as temperatures allow, with wash and repairs first.' },
        { title: 'Long-daylight storefront months', text: 'The best months for storefronts, with long daylight and dry surfaces.' },
        { title: 'Before the cold nights return', text: 'Finish exterior work before cold nights, and book interior refreshes before the holiday rush.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can an Ashland business stay open while it is being painted?',
      a: 'Usually, yes. Work is phased by zone, scheduled for off-hours where possible and planned with the owner so customers and staff can still use most of the space.',
    },
    {
      q: 'How do I choose paint for a busy retail floor?',
      a: 'A scrubbable satin or eggshell in the main areas, semi-gloss on trim and doors, and a coating suited to the substrate on any masonry. Sheen affects how often walls can be wiped.',
    },
    {
      q: 'Do commercial painting jobs need different products than homes?',
      a: 'Often, yes. Commercial coatings can be made for higher traffic, more frequent cleaning or specific surfaces like metal and block, and low-odor options exist for occupied spaces.',
    },
    {
      q: 'What should be in a written scope for a commercial paint job?',
      a: 'Areas to be painted, prep to be done, products and colors, working hours, access arrangements, protection of equipment and what is excluded. It keeps both sides aligned.',
    },
    {
      q: 'Can storefront signs and trim be repainted without removing them?',
      a: 'In many cases yes, with careful masking, cleaning and priming. Damaged or rotted boards should be repaired first so the paint has something sound to stick to.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A longer guide to planning a project.',
    },
    {
      label: 'Exterior painting in Ashland',
      href: '/ashland/exterior-painting',
      note: 'How exterior surfaces are prepared for the local weather.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A larger commercial market nearby.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const ashlandPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const ashlandHub: LocalPage = {
  key: 'ashland',
  title: 'Painting Contractor in Ashland, MA: Four Services',
  description:
    'Painting in Ashland, MA: interior, exterior, cabinet refinishing and commercial work, with notes on mill-era houses, river dampness and the local season.',
  h1: 'Painting in Ashland, Massachusetts',
  lede:
    'A town overview of what painting looks like here, with links to each of the four services we offer.',
  intro: [
    'Ashland sits in Middlesex County on the Sudbury River, with a reservoir and state park at its north end and a downtown on Main Street. The mills that once ran on Cold Spring Brook and the river shaped where the oldest houses stand, and the later subdivisions fill much of the rest of town.',
    'That mix gives painters in Ashland a few recurring themes: older plaster and trim, damp wooded lots, commuters using side doors and a downtown with storefronts to maintain. This page outlines them and points to the right service page for each.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'How Ashland’s Mill Origins Show Up in Paint Jobs',
      paragraphs: [
        'The Ashland Historical Society describes mills along the river and Cordaville Road, such as the Bigelow Mills, which sold their water rights in 1869, and a later mill built by Alvah Metcalf about a mile west of the center in 1870. Housing grew around that industry, which is why the oldest buildings in town are concentrated near the center and the villages.',
        'For a homeowner, that history translates into wood clapboards, plaster interiors and trim with many layers. Houses of this kind reward careful prep and punish shortcuts, since each old coat can hide a problem.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Water, Woods and Commuter Routes: What Shapes a Paint Job Here',
      paragraphs: [
        'The Ashland Reservoir was built in 1885 by impounding part of Cold Spring Brook, and it now sits at the north end of Ashland State Park. Combined with the Sudbury River and the land Boston’s water works took, that gives the town a lot of open water and woodland. Houses near it live with shade and humidity, which is why a north wall can look worn years before the south wall does.',
        'Main Street is Route 135, which is also part of the Boston Marathon route, so downtown storefronts and houses along it are seen by a lot of people each year. Route 126, Pleasant Street and Union Street carry the rest of the traffic through the older neighborhoods, and the Ashland commuter rail station and the Mass Pike nearby mean many owners are away during the day. That affects scheduling: access, parking and quiet hours are practical questions worth settling up front.',
        'None of this changes the basic advice. Prepare surfaces properly, fix moisture before covering it, and choose finishes that match how each room or wall is used. The service pages below go into the specifics for each kind of job.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Painting Services at a Glance',
      items: [
        { title: 'Walls, ceilings and casings', text: 'Plaster repair, drywall finishing, trim and ceilings. See the interior painting page for room-by-room detail.' },
        { title: 'Siding, sills and fascia', text: 'Washing, scraping, priming and finishing siding and trim in a damp, shaded setting.' },
        { title: 'Refinishing doors, drawer fronts and boxes', text: 'Refinishing doors and boxes when the layout works and the wood is sound.' },
        { title: 'Business properties', text: 'Storefronts, offices and light-industrial space painted around operating hours.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Painting Year in Ashland',
      items: [
        { title: 'Early-spring planning window', text: 'Plan, choose colors and begin interior projects while it is still cold outside.' },
        { title: 'The core exterior months', text: 'The core exterior window, with morning dew as the main thing to watch.' },
        { title: 'Last exterior push before frost', text: 'A final push for exterior work before cold nights.' },
        { title: 'Deep-winter indoor schedule', text: 'Interior work, cabinet projects and commercial refreshes.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Requesting an Estimate in Ashland',
      items: [
        'Note the approximate age of your house, since pre-1978 paint changes how prep is done.',
        'Photograph the areas that concern you in daylight.',
        'List what is in scope: rooms, siding, cabinets or a commercial space.',
        'Decide whether you have a preferred timing or deadline.',
        'Gather any color ideas or samples you already like.',
        'Think about access, pets, parking and hours.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Form to Finished Wall',
      steps: [
        { title: 'Send the estimate form', desc: 'Describe your property and the work through the online form on the site.' },
        { title: 'Review the written scope', desc: 'Check what is covered, what is excluded and how the surfaces will be prepared.' },
        { title: 'Pick colors and finishes', desc: 'Test samples on the wall in your own light before committing.' },
        { title: 'Work, then walkthrough', desc: 'Prep, prime and paint, followed by a final check of the finished surfaces.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Ashland Property Needs Which Service First',
      columns: ['Situation', 'Start with', 'Why'],
      rows: [
        ['Peeling siding on a shaded lot', 'Exterior painting', 'Moisture damage grows if it is left through another winter.'],
        ['Cracked plaster and tired trim', 'Interior painting', 'Repairs should come before color.'],
        ['Good cabinet boxes with worn finish', 'Cabinet refinishing', 'Cheaper than replacing and less disruptive.'],
        ['Faded storefront on Main Street', 'Commercial painting', 'A visible frontage affects first impressions.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What kind of painting is most common in Ashland?',
      a: 'It varies with the house. Older properties near the center and the villages tend to need prep-heavy interior and exterior work, while later subdivisions often need refreshes, trim and cabinets.',
    },
    {
      q: 'Does Ashland’s location near water affect exterior paint?',
      a: 'It can. With the river, reservoir and wooded land close by, many houses stay damp and shaded, which encourages mildew and slows drying. Cleaning and proper priming are important.',
    },
    {
      q: 'How do I request an estimate for a project in Ashland?',
      a: 'Use the online form on the site. The site works through a form and chat, so describe your property, the scope and any timing needs there.',
    },
    {
      q: 'If my Ashland house needs both, which side gets painted first?',
      a: 'If water is entering the house, outside comes first. Otherwise start where the need is greatest, since the two are mostly independent.',
    },
    {
      q: 'Are there rules on painting older Ashland houses?',
      a: 'For houses built before 1978, EPA’s lead-safe rule applies to paid contractors who disturb painted surfaces. Ask any firm you consider about their certification.',
    },
  ],
  links: [
    { label: 'Interior painting in Ashland', href: '/ashland/interior-painting', note: 'Plaster, drywall and trim.' },
    { label: 'Exterior painting in Ashland', href: '/ashland/exterior-painting', note: 'Siding and trim in a damp setting.' },
    { label: 'Cabinet refinishing in Ashland', href: '/ashland/cabinet-refinishing', note: 'Refinish or replace.' },
    { label: 'Commercial painting in Ashland', href: '/ashland/commercial-painting', note: 'Storefronts, offices and light industrial.' },
    { label: 'Painting in Framingham', href: '/framingham', note: 'The larger neighboring city.' },
  ],
};
