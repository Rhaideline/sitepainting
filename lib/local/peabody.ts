import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * PEABODY, MA.
 *
 * Sources opened for this file:
 *  - peabody-ma.gov Conservation Commission page (wetlands buffers, local ordinance)
 *  - epa.gov Renovation, Repair and Painting program page (RRP rule)
 *  - en.wikipedia.org Peabody, Massachusetts (ZIP codes, neighborhoods, rivers, landmarks, history)
 *  - lib/data.ts city entry (housing eras and styles)
 */

const WETLANDS: PermitFact = {
  authority: 'Peabody Conservation Commission',
  sourceUrl: 'https://www.peabody-ma.gov/conservation%20commission.html',
  sourceLabel: 'peabody-ma.gov, Conservation Commission',
  rules: [
    'The Commission protects wetland resource areas under the Massachusetts Wetlands Protection Act and the Peabody Wetlands Ordinance, which is Chapter 32 of the city code.',
    'The city page says anyone planning work within the 100-foot buffer zone of a resource area, or within 200 feet of a waterway, must get the necessary permits from the Commission.',
    'Protection extends 100 feet from the edge of wetlands and from vernal pools, and 200 feet from rivers and most brooks and streams.',
    'The local rules can set a No Disturb Zone where no grading, planting, site work, construction or storage of materials is allowed.',
    'The page does not say whether repainting is covered, so a homeowner near water should ask the Conservation Agent before staging or washing begins.',
  ],
};

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program',
  rules: [
    'Anyone paid to do work that disturbs painted surfaces in a pre-1978 home, childcare facility or preschool must be certified, and their employees must be trained in lead-safe work practices.',
    'The rule generally does not cover a homeowner working on their own pre-1978 home, but it does apply if the owner rents all or part of the home or runs a childcare center there.',
    'If you rent a pre-1978 home, your landlord or property manager must follow the rule when work disturbs paint.',
    'EPA recommends that homeowners planning this kind of work in a pre-1978 home hire a lead-safe certified contractor.',
    'EPA runs the program in most states, but Massachusetts is authorized to run its own program.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: RRP.authority,
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'Paint-disturbing work for pay in homes built before 1978 calls for a certified firm under EPA’s program.',
    'Owners working on their own older house are generally outside that requirement, with exceptions for rentals and home childcare.',
    'Massachusetts runs its own authorized version of the program instead of leaving it to EPA.',
  ],
};

const RRP_CAB: PermitFact = {
  authority: RRP.authority,
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'EPA’s page ties the rule to paid work that disturbs paint in older housing, which includes sanding painted cabinet frames and doors.',
    'Workers on such a job must be trained in lead-safe methods, either as certified renovators or under one.',
    'Landlords and property managers carry the duty when the older home is rented to tenants.',
  ],
};

const WET_HUB: PermitFact = {
  authority: WETLANDS.authority,
  sourceUrl: WETLANDS.sourceUrl,
  sourceLabel: WETLANDS.sourceLabel,
  rules: [
    'Permits from the Commission are needed for work inside a 100-foot buffer around a resource area.',
    'Waterways get a wider ring of 200 feet, and the city counts most brooks and streams along with rivers.',
    'A No Disturb Zone, where set, bars grading, planting, site work, construction and material storage.',
  ],
};

export const peabodyProfile: CityProfile = {
  slug: 'peabody',
  county: 'Essex County',
  zips: ['01960', '01961'],
  areas: ['Peabody Square', 'South Peabody', 'West Peabody', 'Proctor', 'North River', 'Brooksby'],
  housing:
    'Peabody’s city record lists homes from roughly the 1930s through the 1970s, in Colonial, Cape Cod and Ranch styles plus a lot of multi-family buildings. West Peabody was mostly farm land until the 1950s, so it is largely postwar suburban housing, while the area around the city center grew up around the tanneries and the immigrant families who worked in them.',
  ground:
    'The northwest edge of the city follows the Ipswich River, with brooks feeding it, and the Waters River drains the northeast. Several ponds and part of Suntaug Lake lie inside the city lines, and Crystal Lake is a conservation area in the Ipswich River watershed. Roughly 16 of the city’s 17 square miles are land, but water is close to a surprising number of lots.',
  landmarks: [
    'Brooksby Farm (275-acre working farm and conservation area)',
    'Northshore Mall (opened 1958 as an outdoor shopping center)',
    'Centennial Park industrial park',
    'Peabody Institute Library',
    'Independence Greenway rail-trail',
    'Ipswich River and Waters River',
    'Crystal Lake conservation area',
  ],
  roads: ['Route 1', 'Route 128', 'Route 114', 'Route 129', 'Interstate 95'],
  permits: [WETLANDS, RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'peabody/interior-painting',
  title: 'Interior Painting in Peabody, MA for Older Homes',
  description:
    'Interior painting for Peabody MA homes, from capes and ranches to multi-family buildings: prep, lead-safe rules for pre-1978 paint, and a free estimate.',
  h1: 'Interior Painting for Peabody Homes and Multi-Families',
  lede:
    'Rooms, stairwells and trim in Peabody’s capes, ranches and multi-family buildings, prepped for the plaster, old paint and shared walls you actually have.',
  intro: [
    'Peabody is not one kind of house. The city’s own housing record points to homes from the 1930s through the 1970s, and it names Colonials, Capes, Ranches and a large number of multi-family buildings. Walk from West Peabody, which was mostly farm land until the 1950s, toward the city center near Peabody Square and the interiors change completely. Out west you find drywall, hollow-core doors and open ranch layouts. Closer in you find plaster, tall baseboards, narrow stairwells and layers of paint that go back to the tannery era.',
    'That mix is why one interior painting approach does not fit the whole city. A ranch living room built in the 1950s and a second-floor flat in a multi-family near the old leather district both need a clean, even finish, but the work to get there is different. This page walks through what the work involves in Peabody, which rooms cause the most trouble, and what to ask before anyone opens a can of paint in your home.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'West Peabody Ranches Versus Plaster Near the Center',
      paragraphs: [
        'A postwar ranch in West Peabody usually has drywall walls, flat ceilings and builder-grade doors. The paint work there is mostly about cleaning up decades of touch-ups, filling nail pops along the seams, and fixing the places where a living room wall meets a hallway at an awkward angle. Ceilings in these houses are often a single bright white that has gone yellow near the kitchen, and fresh ceiling paint changes how the whole room reads.',
        'Closer to the center, homes from the earlier part of the city’s range often have plaster over wood lath. Plaster develops hairline cracks as a house settles, and in a building that shakes a little when trucks pass on a main road those cracks reopen. A good painter treats them with the right patching material and fabric tape rather than a swipe of spackle, because spackle alone tends to let the same crack show through within a season or two.',
        'Neither type is better. They simply call for different prep, and a fair estimate should say which one the painter thinks you have after looking at your walls in person.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Through Notes Before You Book an Interior Painter in Peabody',
      intro: 'Take ten minutes with this list so the estimate visit covers the things that actually change the work.',
      items: [
        'Note the year your house was built, or your best guess; anything before 1978 changes how sanding and scraping must be handled.',
        'Mark every crack, stain and bubbling patch with a sticky note so nothing gets missed at the estimate.',
        'Decide whether trim and doors are being painted or only walls; trim is often more of the labor than the walls.',
        'Check ceilings for water stains and ask whether the source of any past leak was fixed before repainting.',
        'List which rooms must stay usable, such as a kitchen or the only bathroom in a two-flat.',
        'Find out whether the building is a rental; tenant and landlord roles affect who has to follow lead-safe rules.',
        'Pick a few colors and look at them on the wall in morning and evening light before committing.',
        'Ask how furniture, floors and stair railings will be protected and who moves what.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Paint and the EPA Lead-Safe Rule in Peabody',
      intro:
        'Because so much of Peabody’s housing dates from the 1930s through the 1970s, older paint on walls and trim is the rule, not the exception. The federal rule below applies to paid work that disturbs it.',
      permit: RRP,
    },
    {
      kind: 'cards',
      heading: 'Rooms That Cause the Most Trouble in Peabody Homes',
      intro: 'Some spaces take more care than the square footage suggests.',
      items: [
        {
          title: 'Stairwells in two- and three-family buildings',
          text: 'Narrow, tall and usually shared. Reaching the upper wall safely takes planning, and every scuff from moving furniture shows in the finish, so the stairwell is often painted last.',
        },
        {
          title: 'Bathrooms with no real ventilation',
          text: 'Older bathrooms with a small window and no fan hold moisture. Paint peels around the tub and ceiling, and a mildew-resistant primer matters more than the topcoat color.',
        },
        {
          title: 'Kitchens with years of grease film',
          text: 'Walls near the stove carry a film that makes new paint fish-eye or peel. Degreasing is a real step, not a quick wipe.',
        },
        {
          title: 'Finished basements in ranches and capes',
          text: 'Painted block or paneled walls below grade need a moisture check first. Paint over damp masonry only hides the problem for a short while.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Peabody Room Gets From Tired to Finished',
      intro: 'The order matters more than most homeowners expect.',
      steps: [
        {
          title: 'Protect, then look closely',
          desc: 'Floors, built-ins and furniture are covered, then walls are checked under a work light that shows ridges, dents and flaking that daylight hides.',
        },
        {
          title: 'Scrape, sand and patch',
          desc: 'Loose paint is removed, holes are filled, and cracks in plaster are bridged. On a pre-1978 home this is the step where lead-safe practices matter most.',
        },
        {
          title: 'Spot-prime what needs it',
          desc: 'Patches, stains and bare wood get primer so they do not flash through the topcoat as dull or shiny islands.',
        },
        {
          title: 'Cut in and roll',
          desc: 'Edges and corners are brushed first, then walls are rolled in sections while the edges are still wet so there are no lap marks.',
        },
        {
          title: 'Trim last',
          desc: 'Doors, casings and baseboards get a harder, smoother finish after the walls are done, so wall splatter never lands on fresh trim.',
        },
        {
          title: 'Walk it with you',
          desc: 'You look at the finished rooms in daylight and evening light, and small touch-ups are marked before tape and drop cloths are gone.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Sheens Compared for Peabody Rooms',
      intro: 'A glossier finish hides less and wipes clean more easily.',
      columns: ['Sheen', 'Where it fits', 'What it shows', 'Cleaning'],
      rows: [
        ['Flat or matte', 'Ceilings, low-traffic bedrooms', 'Hides wavy plaster and patches best', 'Marks if rubbed hard'],
        ['Eggshell', 'Living rooms, hallways in capes and ranches', 'Soft glow, moderate forgiveness', 'Wipes with a damp cloth'],
        ['Satin', 'Kitchens, kids’ rooms, stairwells', 'Shows roller texture and wall flaws more', 'Handles regular washing'],
        ['Semi-gloss', 'Trim, doors, bathrooms', 'Shows every flaw, so prep must be good', 'Easiest to scrub'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around Tenants, Landlords and Shared Walls',
      paragraphs: [
        'Peabody has a large share of multi-family buildings, and painting inside one is a coordination job as much as a paint job. A landlord repainting a unit between tenants wants speed and durable finishes. An owner-occupant living on the first floor of a two-family wants quiet hours respected and the shared hallway done properly. Because the EPA lead rule applies when a renovator is paid and the home is a rental, the landlord’s role matters when the building is older.',
        'Practical details decide how smoothly it goes: which entrance the crew uses, where paint is stored overnight, and how long a unit can be unusable. Ask for those answers in the estimate conversation instead of discovering them on day one.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Peabody house need lead-safe painting practices?',
      a: 'If it was built before 1978 and a paid contractor will disturb painted surfaces, the EPA’s renovation rule generally applies and the contractor must be certified and trained. Much of Peabody’s housing falls in the 1930s to 1970s range, so ask about it directly.',
    },
    {
      q: 'Can plaster cracks in an older Peabody home be fixed before painting?',
      a: 'Usually yes. Cracks can be opened slightly, filled with a suitable compound and bridged with mesh or fabric tape. Without that step they often show through again, particularly if the house moves a bit with seasonal changes.',
    },
    {
      q: 'How do I paint a unit in a Peabody two-family without disrupting the other tenants?',
      a: 'Agree in advance on working hours, which entrance and stairwell the crew uses, and where materials are kept. Low-odor products and covering shared hallway floors help. Painting the shared stairwell is often scheduled separately.',
    },
    {
      q: 'Why does paint keep peeling in my bathroom?',
      a: 'Usually moisture. A bathroom with a small window and no fan holds humidity, and paint lets go near the tub and on the ceiling. Improving ventilation and using a primer and paint made for damp rooms is the long-term fix.',
    },
    {
      q: 'What color should I choose for a ranch with small rooms in West Peabody?',
      a: 'Lighter, warmer neutrals usually help small rooms feel larger, and carrying one color through connected rooms reduces visual breaks. Test large samples on the wall and look at them at different times of day before deciding.',
    },
    {
      q: 'Do I have to leave the house during interior painting?',
      a: 'Most people stay, especially with low-odor products and a plan for which rooms are closed off. If anyone in the household is sensitive to fumes or very young, talk about ventilation and room order beforehand.',
    },
  ],
  links: [
    {
      label: 'Refinishing Peabody kitchen cabinets',
      href: '/peabody/cabinet-refinishing',
      note: 'If the walls are being redone, the cabinets are the next thing the eye lands on.',
    },
    {
      label: 'Exterior painting in Peabody',
      href: '/peabody/exterior-painting',
      note: 'Siding, trim and the weather questions that go with them.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide for owners of pre-1978 houses.',
    },
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'The neighboring city, with an older housing stock and different trim details.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your rooms and timing.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'peabody/exterior-painting',
  title: 'Exterior House Painting in Peabody, MA: Siding & Trim',
  description:
    'Exterior painting in Peabody MA: how rivers, ponds and freeze-thaw wear siding and trim, the best seasons to paint, and the wetlands buffer to know about.',
  h1: 'Exterior House Painting in Peabody, Massachusetts',
  lede:
    'Siding, trim, porches and doors painted to handle damp air off the Ipswich River, freeze-thaw cycles and the road spray along Peabody’s main routes.',
  intro: [
    'A Peabody house takes weather from several directions. The city sits inland from the open ocean, but water is everywhere on the map: the Ipswich River runs along the northwest edge with brooks feeding it, the Waters River drains the northeast, and several ponds and part of Suntaug Lake sit within city limits. Damp air hangs around low ground, shaded north walls stay wet longer, and every winter the freeze-thaw cycle works on any gap in the paint film.',
    'Add traffic and you have a second wear pattern. Homes along Route 1, Route 114 and Route 129 collect road grime and salt spray that dull finishes faster than a quiet side street would. This page explains what that means for prep, timing and materials, so you can judge an estimate for a Peabody exterior with specifics rather than guesses.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Peabody House',
      intro: 'The same spots break down again and again, and each has a different cause.',
      items: [
        {
          title: 'The north wall under the trees',
          text: 'Shade keeps the siding damp for hours after rain, so mildew grows and paint softens. This wall often needs washing, a mildew treatment and extra care with primer.',
        },
        {
          title: 'Trim corners and window sills',
          text: 'Water sits on horizontal surfaces and gets behind the paint at joints. When the caulk cracks, the wood underneath absorbs moisture and the film lifts in sheets.',
        },
        {
          title: 'Porch decks and rails underfoot',
          text: 'Foot traffic, standing water and snow melt abrade the coating. Floor-grade paint and sealed end grain help; ordinary wall paint does not hold.',
        },
        {
          title: 'Foundation line and lower courses',
          text: 'Splash back from rain and plowed snow soak the bottom board. Chalky, flaking paint low on the wall often points to a gutter or grading problem, not a paint problem.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting a Peabody Exterior',
      intro: 'Paint needs the right temperature and a dry surface, which narrows the usable months.',
      items: [
        {
          title: 'Late spring: dry-out and prep',
          text: 'Wood has dried out from winter and nights are warming. A strong window for scraping and priming, as long as you avoid days when morning dew lingers on the siding.',
        },
        {
          title: 'Midsummer: follow the sun',
          text: 'The most dependable weather. Painters follow the sun around the house so that no wall is painted while it is baking in direct heat, which can cause blistering.',
        },
        {
          title: 'Early fall on a Peabody exterior',
          text: 'Cooler, drier days are good for adhesion. The deadline is the first cold nights, since most exterior paints specify a minimum temperature for application and curing.',
        },
        {
          title: 'January to March exteriors',
          text: 'Mostly planning season. Exterior painting is generally off the table, though it is a good time to book spring work and choose colors.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Around Peabody and What They Need',
      intro: 'The material under the paint decides the prep.',
      columns: ['Siding', 'Typical prep', 'Watch for', 'Repaint rhythm'],
      rows: [
        ['Wood clapboard', 'Scrape, sand, spot-prime, caulk joints', 'Rot at lower courses and window sills', 'Needs attention before bare wood shows'],
        ['Wood shingles', 'Wash, brush off loose paint, prime bare areas', 'Cupping and cracks that hold water', 'Stain or paint, both need dry shingles'],
        ['Aluminum or vinyl', 'Wash thoroughly, light scuff where needed', 'Chalking and fading; some colors limit what is safe', 'Less often than wood, check manufacturer limits'],
        ['Brick or masonry', 'Clean, repair mortar, masonry primer', 'Moisture trapped by non-breathing coatings', 'Long intervals if left breathable'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting Near Water: Peabody’s Wetlands Buffer',
      intro:
        'With a river, brooks and ponds inside the city, a fair number of lots sit close to a protected resource area. Ordinary house painting is a small matter, but the city’s buffer rules are worth knowing before staging, washing or site work begins.',
      permit: WETLANDS,
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Peabody Exterior',
      steps: [
        {
          title: 'Walk the house and probe the wood',
          desc: 'Every board suspected of rot gets pressed with an awl. Soft spots are marked for repair before any paint goes on.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Dirt, mildew and chalk are washed off, and the siding is allowed to dry completely. Near a brook or pond the wash water must be handled carefully so it does not run into the resource area.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Failed paint comes off back to a sound edge, rot is cut out and replaced, and nail holes and gaps are filled.',
        },
        {
          title: 'Prime bare and patched areas',
          desc: 'Bare wood gets an exterior primer. Skipping this is the most common reason that a new paint job looks patchy after a year.',
        },
        {
          title: 'Caulk, then two finish coats',
          desc: 'Joints get flexible exterior caulk, then two coats go on, brushed and back-rolled where needed so the paint is pushed into the surface.',
        },
        {
          title: 'Final walk and cleanup',
          desc: 'You check the corners, trim and doors, touch-ups are done, and drop cloths and debris are removed from the yard.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Road Spray and Traffic Along the Main Routes',
      paragraphs: [
        'Route 1, Route 114 and Route 129 cut through Peabody, and Interstate 95 and Route 128 sit close by. Houses and small businesses near those roads see more grit, more salt in winter and more exhaust film on the lower walls. That film does not always look like dirt; sometimes it looks like a gray haze on the paint that never quite washes away.',
        'It matters for painting because paint does not bond well to a contaminated surface. A thorough wash before painting is more important on a house by a busy road than on one in a quiet subdivision, and the lower four feet of wall often wear out first. Talk to your estimator about washing, and ask whether the lower trim should get an extra coat.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask About Before an Exterior Job Starts in Peabody',
      items: [
        'How will rotted trim be repaired, and is the wood replaced or filled?',
        'Is my house older than 1978, and how will paint chips be contained?',
        'Does any part of my lot sit within 100 feet of a wetland or 200 feet of a stream?',
        'Where will wash water and paint rinse go?',
        'How many coats are planned on siding and on trim?',
        'What happens if rain interrupts the schedule?',
        'How will shrubs, windows and the driveway be protected?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Peabody?',
      a: 'Late spring through early fall, when it is dry and the temperature stays above what the paint label allows. Summer is dependable, and early fall can be excellent as long as nights have not turned cold.',
    },
    {
      q: 'Does living near the Ipswich River or a pond affect my paint?',
      a: 'It can. Damp air and shade hold moisture on siding, so mildew and peeling show up sooner, especially on north-facing walls. Washing, mildew treatment and good primer matter more near water.',
    },
    {
      q: 'Do I need Conservation Commission approval to paint my house?',
      a: 'The city page does not say that ordinary repainting needs it. It does say work within 100 feet of a resource area or 200 feet of a waterway requires permits from the Commission, so ask the Conservation Agent if your project involves more than painting, such as staging on the bank or site work.',
    },
    {
      q: 'Why did my paint peel after only a few years?',
      a: 'Usually moisture or poor prep. Paint applied to damp wood, over dirt or on bare areas without primer will let go early. Gutters that overflow onto walls can cause the same pattern.',
    },
    {
      q: 'Can aluminum or vinyl siding be painted?',
      a: 'Often yes, with proper cleaning and a paint made for that surface, but color choice is limited because dark paint on vinyl can cause warping. Check the siding manufacturer’s guidance before committing.',
    },
    {
      q: 'How long does a house repaint take in Peabody?',
      a: 'It depends on the size, the amount of repair and the weather. Washing and drying, prep, priming and two coats all take their own time, and rain days add delay, so a good estimate explains the sequence rather than promising a date.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Peabody',
      href: '/peabody/interior-painting',
      note: 'Pair an exterior refresh with the rooms inside.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'Coastal exposure next door brings salt and wind into the picture.',
    },
    {
      label: 'Ask for an exterior estimate',
      href: '/contact',
      note: 'Describe your siding and trim in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'peabody/cabinet-refinishing',
  title: 'Cabinet Refinishing in Peabody, MA: Kitchens & Baths',
  description:
    'Kitchen and bath cabinet refinishing in Peabody MA: layouts in capes, ranches and multi-families, finish options, refinish versus replace, and prep.',
  h1: 'Cabinet Refinishing for Peabody Kitchens',
  lede:
    'Painted and refinished cabinet doors, frames and drawer fronts for the kitchens found in Peabody’s postwar ranches, capes and multi-family flats.',
  intro: [
    'Kitchens in Peabody tend to be small, hard-worked and not often rebuilt. Homes from the 1930s through the 1970s, the range the city’s housing record points to, usually have compact layouts, a single-wall or galley run of cabinets and a lot of years of cooking behind them. In a multi-family building the same kitchen may have been repainted by several different tenants, which means layers of paint on top of old varnish.',
    'Cabinet refinishing sits in the space between a quick coat of wall paint and a full remodel. It keeps your existing boxes and layout, and changes the doors, frames and drawer fronts. This page explains how that works in the kitchens common here, when it makes sense, and what to ask a contractor.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Choosing for a Peabody Kitchen',
      intro: 'Each route suits a different situation.',
      columns: ['Option', 'Good when', 'Not great when', 'Disruption'],
      rows: [
        ['Refinish', 'Boxes are solid and layout works', 'Doors are warped, water-damaged or the layout is wrong', 'A few days with doors off'],
        ['Reface', 'You want new door styles on existing boxes', 'Frames are damaged or you want a layout change', 'More involved than painting'],
        ['Replace', 'Boxes are failing, or you need a new layout', 'The only issue is color and wear', 'Largest, with demolition and install'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Peabody Kitchen Layouts Make Easy and Hard',
      paragraphs: [
        'Single-wall and galley kitchens in capes and ranches usually have uniform box cabinets and plain door profiles. That is good news for refinishing: flat or simple shaker-style doors take paint evenly and can be sprayed with a smooth result. A kitchen with an arched or raised-panel door takes more labor because the profile has to be sanded and finished by hand.',
        'In two- and three-family buildings the kitchen may be tucked into an older space with a shared wall or a chimney chase, and the cabinets may have been built in place rather than bought as units. Built-in cabinets can still be refinished, but the work happens on site and needs more masking and ventilation than doors that travel off site.',
        'The practical question is usually how much of the kitchen has to stay usable. A refinishing plan should say which days the doors are off, where the cooking will happen and how long the finish needs before cabinets can take normal use.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Greasy Doors to a Hard Painted Finish',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Every door and drawer gets a number so it goes back in the same spot, and hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease twice',
          desc: 'Kitchen cabinets carry a film of cooking grease that no paint will stick to. A strong cleaner goes on first, then a rinse.',
        },
        {
          title: 'Scuff-sand and repair',
          desc: 'The old finish is dulled so primer can grip, dings are filled, and loose veneer or open joints are fixed.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A bonding primer seals old varnish and keeps tannins in wood such as oak from bleeding through white paint.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Two coats of a cabinet-grade enamel go on with light sanding between them for a smooth surface.',
        },
        {
          title: 'Cure, reinstall and adjust',
          desc: 'Doors are rehung after the paint has hardened enough to handle, then hinges are adjusted so gaps are even.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems Older Peabody Cabinets Show Up With',
      items: [
        {
          title: 'Oak grain that shows through paint',
          text: 'Open-grain oak, common in kitchens updated decades ago, can telegraph its pattern through a coat of paint. Grain filler gives a smoother look when you want a sleek finish.',
        },
        {
          title: 'Layers of old paint on built-ins',
          text: 'In older buildings, cabinets can carry several coats from different decades. If the building is pre-1978, sanding that paint falls under lead-safe rules for paid work.',
        },
        {
          title: 'Swollen doors beside the sink',
          text: 'Doors and frames near a leaky sink or dishwasher swell and delaminate. Those need repair or replacement; paint cannot fix them.',
        },
        {
          title: 'Sticky, worn hinge and pull areas',
          text: 'Hands wear the finish at the edges first. A hard enamel, a proper cure and soft-close bumpers slow that wear.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Sanding Old Cabinet Paint in a Pre-1978 Peabody Home',
      intro:
        'Cabinets in a house or flat from the 1930s through the 1970s may carry old lead-based paint under the top coat. The EPA rule below covers paid work that disturbs that paint.',
      permit: RRP_CAB,
    },
    {
      kind: 'checklist',
      heading: 'Questions That Separate a Careful Cabinet Refinish From a Quick One',
      items: [
        'Are doors removed and finished off site or in a controlled space?',
        'Is the cleaner a true degreaser, and is the surface rinsed?',
        'Which primer is used, and does it suit my wood type?',
        'Is the finish a cabinet-grade enamel, and how many coats?',
        'How long until I can use the kitchen normally?',
        'Will you refinish the boxes and frames, or only the doors?',
        'How will you handle old paint if my building was built before 1978?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Hardware, Hinges and the Small Details',
      paragraphs: [
        'Most of what makes a refinished kitchen feel new is small. Replacing worn hinges with soft-close versions, swapping dated pulls for a simple bar style and filling the old screw holes cleanly make cabinets look like a different set. Because Peabody kitchens are often compact, the hardware sits at eye level and gets noticed.',
        'If you change pull styles, tell the painter before the doors are prepped. Old holes can be filled and redrilled, and the template takes minutes, but it is far harder to correct after the finish has hardened.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is refinishing cabinets worth it in an older Peabody kitchen?',
      a: 'If the boxes are solid and the layout works, usually yes. Refinishing changes the look and the finish without the disruption of a remodel. If the boxes are water-damaged or the layout is the problem, replacement may be the better route.',
    },
    {
      q: 'Can cabinets in a Peabody two-family be refinished without the tenant moving out?',
      a: 'Often yes, with planning. Doors can be removed and finished elsewhere, while frames are done on site. Agree in advance how many days the kitchen is limited and where cooking will happen.',
    },
    {
      q: 'Will oak cabinets look good painted?',
      a: 'They can, but oak’s open grain shows through paint unless it is filled first. Decide whether you want a smooth modern look or are happy with some grain texture.',
    },
    {
      q: 'Do old cabinets in a 1950s Peabody house have lead paint?',
      a: 'They might. Homes built before 1978 can have lead-based paint under later coats. A contractor paid to sand or scrape it must follow EPA lead-safe rules, and a test kit or lab test can tell you what is there.',
    },
    {
      q: 'How long does a refinished cabinet finish last?',
      a: 'It depends on prep, the coating and how hard the kitchen is used. Careful degreasing, a bonding primer and a cabinet-grade enamel make the biggest difference, so ask about those rather than relying on a promise.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the decision and what to weigh.',
    },
    {
      label: 'Interior painting in Peabody',
      href: '/peabody/interior-painting',
      note: 'Walls, ceilings and trim to go with the new cabinets.',
    },
    {
      label: 'Cabinet refinishing in Salem',
      href: '/salem/cabinet-refinishing',
      note: 'Older kitchens in the city next door.',
    },
    {
      label: 'Request a cabinet estimate',
      href: '/contact',
      note: 'Send a photo-based description through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'peabody/commercial-painting',
  title: 'Commercial Painting in Peabody, MA: Shops & Offices',
  description:
    'Commercial painting in Peabody MA for retail, offices, medical suites and industrial buildings near Route 1, Northshore Mall and Centennial Park.',
  h1: 'Commercial Painting for Peabody Businesses',
  lede:
    'Retail units, offices, medical suites and warehouse space painted around business hours in the commercial corridors of Peabody.',
  intro: [
    'Peabody’s commercial map has distinct pieces. Northshore Mall opened in 1958 as an outdoor shopping center and anchors a large retail area. Centennial Park, an industrial park in the middle of the city, has attracted medical and technology companies. Along Route 1 and Route 114 sit stand-alone shops and restaurants, and the downtown around Peabody Square carries older storefronts with a long leather-industry history behind them.',
    'Each of these building types needs a different painting plan. A shop that cannot close and a warehouse that can be emptied for a weekend have little in common, and neither does a medical suite that must stay clean. This page describes how commercial work is planned in Peabody and what a business owner should ask.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Peabody Building Types and What Each Needs',
      intro: 'The kind of space sets the schedule, products and prep.',
      items: [
        {
          title: 'Retail units near Northshore Mall',
          text: 'Painting often happens overnight or before opening so customers never see it. Low-odor products and fast recoat times keep downtime short.',
        },
        {
          title: 'Medical and technology offices in Centennial Park',
          text: 'Clean rooms, quiet hours and low odor matter. Phased work, one suite at a time, keeps the rest of the floor working.',
        },
        {
          title: 'Older storefronts near Peabody Square',
          text: 'Brick, wood trim and signage areas need exterior-grade prep. Old paint layers may mean extra scraping and, on older buildings, lead-safe care.',
        },
        {
          title: 'Warehouses and light industrial space',
          text: 'High walls, steel and concrete floors call for lifts, durable coatings and floor-marking paint that can handle forklift traffic.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Painting Job Around a Working Peabody Business',
      steps: [
        {
          title: 'Walk the space during business hours',
          desc: 'Seeing the place when it is busy shows where customers, staff and deliveries move, and which areas are impossible to block.',
        },
        {
          title: 'Choose the work window',
          desc: 'Options include nights, early mornings, weekends or section-by-section during the day. Each has trade-offs in speed and disruption.',
        },
        {
          title: 'Phase the building',
          desc: 'Work moves in zones, so a restaurant, for example, can keep the kitchen or a dining wing in use while another area is painted.',
        },
        {
          title: 'Protect inventory and equipment',
          desc: 'Shelving, product, computers and fixtures are moved or covered before any sanding or spraying begins.',
        },
        {
          title: 'Paint with recoat times in mind',
          desc: 'Products are chosen so the space is usable by opening time, with ventilation planned for odor.',
        },
        {
          title: 'Inspect and punch-list together',
          desc: 'A walk with the owner or manager catches missed spots and scuffs while the crew is still on site.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Scheduling Models for Occupied Commercial Space',
      intro: 'No option is best for every business.',
      columns: ['Model', 'Works for', 'Upside', 'Downside'],
      rows: [
        ['Overnight', 'Retail, restaurants, offices', 'Customers never see work', 'Odor must clear by morning'],
        ['Weekend', 'Offices, clinics', 'Large areas finished at once', 'Needs staff access arranged'],
        ['Phased by zone', 'Large or mixed-use buildings', 'Business stays open', 'Takes more calendar days'],
        ['Full closure', 'Warehouses, vacant units', 'Fastest and simplest', 'Revenue loss if the space is active'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Exteriors, Signs and Curb Appeal on the Main Routes',
      paragraphs: [
        'Businesses on Route 1 and Route 114 are seen by thousands of drivers a day, and a faded or peeling exterior reads as neglect. Road grime and winter salt dull finishes on lower walls, so washing before painting matters. Metal doors, railings and trim near the road benefit from rust treatment and a coating made for metal.',
        'Before painting a sign band, canopy or storefront facade, check with your landlord and the city’s sign and design rules. Peabody’s Community Development pages list downtown design documents for areas such as Main Street and Washington Street, so confirm whether any apply to your building before changing a visible exterior color.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Peabody Business Owner Should Confirm Up Front',
      items: [
        'Who authorizes the work if you rent, you or your landlord, and who chooses the colors?',
        'What hours can painters work without hurting customers or staff?',
        'Which areas must stay open at all times, such as exits, restrooms and loading docks?',
        'How will the crew keep dust and odor out of occupied areas?',
        'What products suit your use, for example washable finishes in a kitchen or clinic?',
        'Does the building predate 1978, and how will old paint be handled?',
        'Do exterior changes need approval from a landlord, association or the city?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Old Paint in Child-Care and Pre-1978 Commercial Spaces',
      intro:
        'Most commercial painting in Peabody is not covered by special rules, but older buildings and child-focused spaces are different.',
      permit: {
        authority: RRP.authority,
        sourceUrl: RRP.sourceUrl,
        sourceLabel: RRP.sourceLabel,
        rules: [
          'EPA’s rule covers work that disturbs painted surfaces in pre-1978 homes, childcare facilities and preschools.',
          'Renovation of a child-occupied facility in a pre-1978 building may be performed only by lead-safe certified renovation firms, according to the EPA page.',
          'Paid workers must be trained, either as a certified renovator or on the job by a certified renovator.',
          'If you run a day-care or preschool in an older Peabody building, confirm this with any contractor before scheduling.',
        ],
      },
    },
  ],
  faqs: [
    {
      q: 'Can a Peabody store be repainted without closing?',
      a: 'Often yes. Overnight work or phased sections let a shop stay open. The right choice depends on how much odor, noise and dust your customers would tolerate and how quickly the paint cures.',
    },
    {
      q: 'What paint is best for a medical or office suite in Centennial Park?',
      a: 'Low-odor, washable finishes are typical, with a durable sheen in high-touch areas such as corridors and reception. Ask about ventilation and which products are used near patients or sensitive equipment.',
    },
    {
      q: 'Do I need landlord approval to repaint my rented commercial space?',
      a: 'Usually your lease says. Many leases require approval of colors and contractors, and some require returning the space to its original color at the end of the term. Check before ordering paint.',
    },
    {
      q: 'How do you paint a warehouse with high ceilings?',
      a: 'With lifts or scaffolding, plus coatings suited to metal and concrete. Floors that carry forklifts and pallets may need a different epoxy or floor paint from walls.',
    },
    {
      q: 'Are there rules about exterior colors for downtown Peabody buildings?',
      a: 'The city’s Community Development page lists downtown design documents for areas such as Main Street and Washington Street. I did not open them, so ask the city whether they affect your specific building and exterior color choice.',
    },
    {
      q: 'What should I look for in a commercial painting estimate?',
      a: 'Scope by area, how the work is scheduled around your hours, the products and coat counts, how occupied areas are protected, and how punch-list items are handled. Vague estimates tend to lead to disputes later.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and product choices in more detail.',
    },
    {
      label: 'Exterior painting in Peabody',
      href: '/peabody/exterior-painting',
      note: 'Siding and trim questions for buildings with older facades.',
    },
    {
      label: 'Commercial painting in Salem',
      href: '/salem/commercial-painting',
      note: 'Downtown and waterfront businesses next door.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe your space and operating hours in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const peabodyPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const peabodyHub: LocalPage = {
  key: 'peabody',
  title: 'Painting Contractor in Peabody, MA | Mass Painters Pro',
  description:
    'Mass Painters Pro paints Peabody MA homes and businesses: interior, exterior, cabinet and commercial work, with local notes on housing and weather.',
  h1: 'Painting Services in Peabody, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting for a city of ponds, rivers, postwar suburbs and tannery-era streets.',
  intro: [
    'Peabody, in Essex County, uses the ZIP codes 01960 and 01961 and is known as the Leather City. Tanneries once lined the streets near the center, and the industry, which the city’s history calls a linchpin of its economy into the second half of the twentieth century, shaped the neighborhoods around Peabody Square and South Peabody. West Peabody was mostly farm land until the 1950s, and the Proctor area sits between it and the center.',
    'That history left a varied city: Capes, Ranches and Colonials from the 1930s through the 1970s, plenty of multi-family buildings, and commercial areas that range from Northshore Mall to the Centennial Park industrial park. This page gives an overview of how painting differs across those places and points you to the page for each service.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Different Peabody Questions',
      intro: 'Each service has its own page with local detail.',
      items: [
        {
          title: 'Inside: plaster, drywall and shared stairs',
          text: 'Plaster near the center, drywall in West Peabody, and shared stairwells in multi-families. See the interior page for prep and lead-safe notes.',
        },
        {
          title: 'Outside: damp air and road spray',
          text: 'Damp air near the Ipswich River and ponds, freeze-thaw cycles and road spray on the main routes. The exterior page covers seasons and siding.',
        },
        {
          title: 'Kitchens: compact runs of cabinets',
          text: 'Compact kitchens in capes, ranches and flats, with refinish-versus-replace guidance on the cabinet page.',
        },
        {
          title: 'Business: mall, park and storefront',
          text: 'Retail, offices, medical suites and warehouses scheduled around operating hours, described on the commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Peabody by Neighborhood',
      paragraphs: [
        'Peabody Square and the surrounding center hold the older part of the housing stock, closer to the tannery history and the city’s older streets. South Peabody lies to the south of that center, and West Peabody, where the high school sits, is the more suburban part of the city.',
        'The Proctor neighborhood lies between West Peabody and the center, separated from them by highways. Brooksby, a historic name for part of the city, now lives on mostly through Brooksby Farm, a 275-acre working farm and conservation area. The city’s planning pages also mention a North River neighborhood.',
        'For painting, the practical point is simple: a house’s era matters more than its street name. A pre-1978 home needs lead-safe handling for paid work wherever it sits, and a house near water needs more care about moisture.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Peabody',
      items: [
        {
          title: 'Cold months in Peabody: work indoors',
          text: 'Interior work and cabinet refinishing can go on while the weather is cold. It is also the time to book spring exterior work.',
        },
        {
          title: 'Spring thaw: inspect the shell',
          text: 'Check siding and trim for winter damage, and schedule repairs while the wood dries out.',
        },
        {
          title: 'Warm months: the exterior push',
          text: 'The most dependable weather for siding and trim, and for commercial exteriors.',
        },
        {
          title: 'Autumn: beat the first cold nights',
          text: 'A good window for adhesion until nights turn cold, then back indoors.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Two Rules Worth Knowing in Peabody',
      intro: 'One federal, one local, both from official pages.',
      permit: RRP_HUB,
    },
    {
      kind: 'permit',
      heading: 'Peabody’s Rules Near Wetlands and Waterways',
      intro: 'Rivers, brooks and ponds are part of the city, so this rule reaches more lots than you might expect.',
      permit: WET_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Getting Started With a Peabody Painting Project',
      items: [
        'Decide which service you need, or whether two should be combined.',
        'Note the age of the building and whether it is a rental or owner-occupied.',
        'Take photos of problem areas such as peeling trim, cracked plaster or worn cabinets.',
        'Note whether the property is near water.',
        'List your timing limits, including work hours for a business.',
        'Use the online form to request a free estimate.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which areas of Peabody do you serve?',
      a: 'Mass Painters Pro serves Massachusetts, including Peabody and its neighborhoods such as West Peabody, South Peabody and the area around Peabody Square. Use the form on the site to confirm your address.',
    },
    {
      q: 'Why is Peabody called the Leather City?',
      a: 'The city was a major center of New England’s leather industry, with tanneries that remained central to the economy into the second half of the twentieth century. Nicknames include Tanner City and the Leather City.',
    },
    {
      q: 'How do I request a free painting estimate in Peabody?',
      a: 'Fill out the online form on the site with your address, the type of work and any timing needs. The site works by form and chat only.',
    },
    {
      q: 'Does Peabody have special rules for painting near ponds or rivers?',
      a: 'The Conservation Commission’s page describes permits for work within 100 feet of a resource area or 200 feet of a waterway. It does not say painting alone is covered, so ask the Conservation Agent if you are unsure.',
    },
    {
      q: 'Can I combine interior and cabinet painting in one project?',
      a: 'Many people do. Combining them lets the work be planned in one sequence, with cabinets and walls coordinated in color and schedule, though each has its own prep.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Peabody',
      href: '/peabody/interior-painting',
      note: 'Plaster, drywall, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Peabody',
      href: '/peabody/exterior-painting',
      note: 'Siding, trim and the seasons that suit them.',
    },
    {
      label: 'Cabinet refinishing in Peabody',
      href: '/peabody/cabinet-refinishing',
      note: 'Refinish, reface or replace.',
    },
    {
      label: 'Commercial painting in Peabody',
      href: '/peabody/commercial-painting',
      note: 'Painting around business hours.',
    },
    {
      label: 'Painting in Salem, next door',
      href: '/salem',
      note: 'The neighboring city’s own page.',
    },
  ],
};
