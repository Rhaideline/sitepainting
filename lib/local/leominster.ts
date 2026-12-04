import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LEOMINSTER, MA.
 *
 * Sources opened for this file:
 *  - en.wikipedia.org Leominster, Massachusetts (ZIP 01453, area, elevation, Monoosnoc Hills,
 *    Monoosnoc Brook, Nashua River, named neighborhoods, state forest, routes, commuter rail,
 *    retail areas, 2023 flooding, city charter 1915)
 *  - epa.gov Renovation, Repair and Painting program page (RRP rule, Massachusetts authorized program)
 *  - lib/data.ts city entry (home ages and styles)
 * Not opened: the city website and the Massachusetts lead pages, so no local historic-district
 * rule and no state lead statute is stated as fact. Monument Square is only described as a
 * National Register district, which is an honor and not a local review.
 */

const RRP_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program',
  rules: [
    'EPA says anyone paid to do work that disturbs paint in housing built before 1978 must be certified in lead-safe work practices.',
    'The page adds that this covers all firms, even sole proprietorships.',
    'Generally the rule does not reach homeowners working on their own pre-1978 home, but it does apply if you rent all or part of the home or run a childcare center in it.',
    'Renters in a pre-1978 unit can expect the landlord or property management company to follow the rule when work disturbs paint.',
    'Massachusetts is on EPA’s list of states authorized to run their own version of the program.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: RRP_INT.authority,
  sourceUrl: RRP_INT.sourceUrl,
  sourceLabel: RRP_INT.sourceLabel,
  rules: [
    'The trigger is the build date: a pre-1978 house, apartment building or childcare space.',
    'Paid work that disturbs painted surfaces in those buildings is meant for a certified firm.',
    'Massachusetts runs its own authorized program instead of leaving it to EPA.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: RRP_INT.authority,
  sourceUrl: RRP_INT.sourceUrl,
  sourceLabel: RRP_INT.sourceLabel,
  rules: [
    'Scraping, sanding or washing off failing paint on the outside of a house built before 1978 is paid work that disturbs paint, which is what the rule covers.',
    'EPA notes that approximately three-quarters of U.S. homes built before 1978 still contain some lead-based paint.',
    'Workers must be trained, either as certified renovators or on the job by one.',
    'An owner doing the work on their own pre-1978 house is generally outside the rule, unless part of it is rented or used for childcare.',
  ],
};

const RRP_CAB: PermitFact = {
  authority: RRP_INT.authority,
  sourceUrl: RRP_INT.sourceUrl,
  sourceLabel: RRP_INT.sourceLabel,
  rules: [
    'Sanding old finish off cabinet doors and frames is work that disturbs paint, so in a pre-1978 kitchen it falls under the rule when it is paid work.',
    'In an older triple-decker or two-family, the duty sits with the landlord or the property management company when a unit is rented.',
    'EPA recommends that homeowners hire a lead-safe certified contractor for this kind of work.',
  ],
};

const RRP_COM: PermitFact = {
  authority: RRP_INT.authority,
  sourceUrl: RRP_INT.sourceUrl,
  sourceLabel: RRP_INT.sourceLabel,
  rules: [
    'Childcare facilities and preschools in buildings built before 1978 may only have paint-disturbing renovation done by lead-safe certified firms.',
    'Property management companies that perform or offer such work in a pre-1978 residential building must be certified too.',
    'A storefront with apartments above it is a residential building for this purpose if the apartments predate 1978.',
  ],
};

export const leominsterProfile: CityProfile = {
  slug: 'leominster',
  county: 'Worcester County',
  zips: ['01453'],
  areas: [
    'French Hill',
    'North Leominster',
    'Morse Hollow',
    'Rice Hill',
    'the Flats',
    'the Bowery',
    'the West Side',
    'Lincoln Terrace',
    'the Car Barn area on the Fitchburg line',
    'Monument Square downtown',
  ],
  housing:
    'Leominster became a city in 1915 after decades as a comb and plastics manufacturing town, and the housing shows it: triple-deckers on French Hill laid out on numbered streets, worker housing and older two-families near the former mills, and a large postwar layer of capes, ranches and colonials that matches the 1950s to 1970s average home age on file. The 2020 census counted 18,732 housing units. Newer subdivisions sit on the hillier north and west sides.',
  ground:
    'The city sits on a plateau about 404 feet above sea level, above the Nashua River, which runs through the east and then north toward Fitchburg. The North and South Monoosnoc Hills rise in the west, with South Monoosnoc reaching about 1,020 feet, and Monoosnoc Brook runs through the center of the city. Hillside lots catch wind and driving rain, and low ground near the brook and river saw flooding in September 2023, when a state of emergency was declared.',
  landmarks: [
    'Monument Square Historic District (National Register, downtown)',
    'North and South Monoosnoc Hills',
    'Leominster State Forest',
    'Doyle Community Park',
    'Monoosnoc Brook',
    'Nashua River',
    'Barrett Park',
    'Twin City Plaza and the Mall at Whitney Field',
    'North Leominster MBTA station on the Fitchburg Line',
  ],
  roads: ['Route 2', 'Route 12', 'Route 13', 'Route 117', 'I-190'],
  permits: [RRP_INT],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'leominster/interior-painting',
  title: 'Interior Painting in Leominster, MA: Triple-Deckers to Capes',
  description:
    'Interior painters for Leominster MA homes: French Hill triple-deckers, postwar capes and ranches. Plaster repair, trim and lead-safe prep explained.',
  h1: 'Interior Painting for Leominster Homes and Apartments',
  lede:
    'Room-by-room painting for the houses Leominster actually has: old three-deckers, mill-era two-families, and the capes and ranches that fill the hillsides.',
  intro: [
    'Walk through Leominster and the interiors change from street to street. French Hill is known for its triple-deckers on numbered streets, three apartments stacked behind one front door, each with its own kitchen, hallway and set of old painted trim. Away from the former mill districts, much of the city is capes, ranches and colonials from the postwar decades, where the walls are drywall or a mix of drywall and older plaster and the main complaints are scuffed hallways and tired bedrooms.',
    'An interior paint job starts with deciding which of those buildings you are in. A tenant-occupied apartment on French Hill has different priorities than a finished basement in a house near Doyle Community Park, and the prep, the order of rooms and the products all follow from that. This page walks through what to expect and what to ask, using the housing Leominster really has.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Stacked Apartments Behind One Door on French Hill',
      paragraphs: [
        'A triple-decker paint job is really three small jobs sharing a staircase. Each floor usually has a front hall, a kitchen at the back, a run of bedrooms and a back porch door, and the shared stairwell connects them. The stairwell is the tricky part: tall walls, a long ladder reach, and a handrail that has been painted over repeatedly. Owners who live on one floor and rent the other two often paint one apartment at a time as tenants turn over, which means the stairwell color has to be chosen once and still look right years later.',
        'Because these buildings grew with the city in the comb and plastics era, trim and doors tend to carry many coats. Layers of old paint soften profiles and cause doors to stick. Stripping down to a sound surface on the worst doors and sanding and recoating the rest gives a much better result than adding another coat on top, but it also raises the lead-safe question covered below.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Leominster Walls and Ceilings Tend to Hide',
      intro: 'Problems we would look for before opening a can in a house here.',
      items: [
        {
          title: 'Hairline cracks over door frames',
          text: 'Houses settle, and door and window headers show it first. A crack that returns every winter needs flexible patching compound, not another coat of flat paint.',
        },
        {
          title: 'Stains under bathroom and kitchen ceilings',
          text: 'A brown ring on a ceiling below a bathroom is a plumbing or leak history, not a paint problem. Find the source, let it dry, then seal the stain before the topcoat.',
        },
        {
          title: 'Wall sections that sound drummy',
          text: 'In older two-families and mill-era houses, tap the wall. A drummy sound means plaster has pulled away from its lath and may need securing before paint goes on.',
        },
        {
          title: 'Basement walls that chalk or flake',
          text: 'Low ground near Monoosnoc Brook and the Nashua River is where damp basements are most likely. Paint will not hold on a wall that is wicking moisture, so the water issue comes first.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting in a Pre-1978 Leominster House',
      intro:
        'Many of the houses described above were built before 1978, and the federal rule on paint-disturbing work is the one detail owners most often have not heard of.',
      permit: RRP_INT,
    },
    {
      kind: 'steps',
      heading: 'Order of Work for a Whole-Floor Repaint',
      intro: 'A sequence that keeps a lived-in Leominster apartment or house usable.',
      steps: [
        {
          title: 'Walk the rooms and mark the repairs',
          desc: 'Cracks, nail pops, water stains and damaged trim get tagged with tape so nothing is missed once furniture is covered.',
        },
        {
          title: 'Protect floors, then move furniture to the center',
          desc: 'Hardwood and old pine floors get taped paper or canvas; rugs and furniture are grouped and covered rather than carried out.',
        },
        {
          title: 'Patch, sand and spot-prime',
          desc: 'Patches are sanded flush and primed so they do not flash through the finish coat as dull spots.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces. Trim goes last so it can be cut in cleanly against dry walls.',
        },
        {
          title: 'Final walk with a flashlight',
          desc: 'Side light from a window or lamp shows missed spots and roller marks that look invisible at noon. Touch-ups happen before the room is put back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish Goes in Which Leominster Room',
      intro: 'Sheen affects how every wall flaw shows and how easily a surface wipes clean.',
      columns: ['Room', 'Typical choice', 'Why it suits', 'Watch out for'],
      rows: [
        [
          'Triple-decker stairwell and hall',
          'Scrubbable eggshell or satin',
          'Shared hallways take scuffs from groceries, strollers and furniture moves.',
          'Higher sheen shows the uneven plaster that older halls often have.',
        ],
        [
          'Bedrooms in a cape or ranch',
          'Flat or matte',
          'Hides small drywall flaws and gives a soft look in low light.',
          'Marks from touching; keep a little leftover for touch-ups.',
        ],
        [
          'Kitchens and baths',
          'Satin or semi-gloss',
          'Moisture and cooking residue wipe off without damaging the film.',
          'Needs a clean, degreased, dull surface so the coat actually bonds.',
        ],
        [
          'Doors, casings and baseboards',
          'Semi-gloss or satin enamel',
          'Hard, wipeable finish that stands up to hands and vacuum bumps.',
          'Gloss highlights every dent; fill and sand carefully first.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for Rooms in Leominster',
      items: [
        'Was the building built before 1978, and how will the contractor handle sanding and dust in that case?',
        'Who moves and covers furniture, and are floors protected with something other than thin plastic?',
        'Which rooms get two coats, and is primer included on patched areas and bare wood?',
        'Is the stairwell in the quote, and how will the contractor reach the high walls safely?',
        'Are doors painted on both faces and edges, or just the visible side?',
        'How is the schedule planned if people are living in the unit during the work?',
        'What does the estimate say about repairs it finds once the old paint is scraped?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Indoor Work Around a Central Massachusetts Year',
      items: [
        {
          title: 'Indoor work with the heat on',
          text: 'Closed windows mean slower airing out. Choose low-odor products and plan to run a fan, and keep rooms warm enough for the paint to cure properly.',
        },
        {
          title: 'Stains that surface after the melt',
          text: 'Water stains from ice dams and roof leaks appear now. Let them dry fully before sealing and painting over them.',
        },
        {
          title: 'Muggy July and August indoors',
          text: 'Humid days slow drying, especially in basements. Open windows on dry mornings and use a dehumidifier in below-grade rooms.',
        },
        {
          title: 'Fall before the holidays',
          text: 'A popular time for dining rooms and living rooms. Book early if you want the work finished before guests arrive.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Leominster triple-decker need special lead handling if I rent out the other floors?',
      a: 'If the building was built before 1978 and part of it is rented, EPA’s rule applies to paint-disturbing work even when you live there yourself. In general terms, paid work should be done by a lead-safe certified firm. Check the EPA page for current details.',
    },
    {
      q: 'How do I choose a color for a stairwell shared by three apartments?',
      a: 'Pick a mid-tone neutral that works with different floor and trim colors, and a finish you can wipe. Dark colors show scuffs on the wall edges; very light ones show every fingerprint. Test a large swatch at the top and bottom of the stairs, since the light changes.',
    },
    {
      q: 'Can plaster cracks in an older Leominster house be fixed without replacing the wall?',
      a: 'Often yes. Small cracks are cut open slightly, filled with flexible compound and taped. Loose plaster may need securing to the lath first. Wide or moving cracks can point to a structural cause that paint cannot solve.',
    },
    {
      q: 'Is it better to paint over old oil trim or strip it?',
      a: 'It depends on how thick the buildup is. If edges are smooth and the surface is sound, scuff-sanding, priming with a bonding primer and recoating works well. If the paint is flaking or the profiles are lost, stripping selected pieces gives better results.',
    },
    {
      q: 'What should I do about a basement wall that keeps peeling?',
      a: 'Peeling usually means moisture is moving through the wall. Check gutters, grading and any sump or drainage before repainting. Masonry-specific primers can help once the wall is dry, but they do not fix an active leak.',
    },
    {
      q: 'Can interior painting be done while I still live in the house?',
      a: 'Yes, with planning. Work is done room by room, doors can be closed off, and low-odor products help. Expect furniture to be bunched in the middle of each room while it is being painted.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Leominster homes',
      href: '/leominster/exterior-painting',
      note: 'Siding, trim and the hillside exposure that decides how long an exterior coat lasts.',
    },
    {
      label: 'Cabinet refinishing in Leominster',
      href: '/leominster/cabinet-refinishing',
      note: 'The kitchen is usually where an interior update continues.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A deeper read for owners of pre-1978 houses.',
    },
    {
      label: 'Interior painting in Westborough',
      href: '/westborough/interior-painting',
      note: 'A nearby town with a different housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your rooms and the building age through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'leominster/exterior-painting',
  title: 'Exterior House Painting in Leominster, MA: Hills & Weather',
  description:
    'Exterior painting in Leominster MA: hillside wind and rain, clapboard on triple-deckers, vinyl and trim on capes, and when the season allows paint.',
  h1: 'Exterior Painting on Leominster’s Hills and Flats',
  lede:
    'Siding, trim and porches painted with the plateau, the Monoosnoc Hills and the brook valleys in mind.',
  intro: [
    'Exterior paint in Leominster is not exposed to the same weather everywhere. The city sits on a plateau around 404 feet above sea level, with the North and South Monoosnoc Hills rising in the west to about 1,020 feet. Houses on the hillsides and the north and west sides take wind-driven rain and long winter exposure. Houses on low ground near Monoosnoc Brook and the Nashua River deal with damp air, shade and, in September 2023, actual flooding.',
    'The buildings matter as much as the weather. French Hill’s triple-deckers have tall walls, several porch levels and old wood trim. The postwar capes and ranches that fill much of the rest of the city have shorter walls and a mix of wood, vinyl and composite details. Each calls for a different amount of prep and a different way of getting up to the work, and the cost of a job is mostly decided by those two things.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How the Weather Wears Paint Down in Leominster',
      intro: 'The four forces that decide when a Leominster exterior needs attention.',
      items: [
        {
          title: 'Freeze and thaw on wood edges',
          text: 'Water gets into bare end grain and cracks, freezes and pops the paint off. Window sills, porch rails and the bottom edge of clapboards fail first.',
        },
        {
          title: 'Hillside wind and driving rain',
          text: 'Houses on the Monoosnoc slopes are hit harder on their windward sides. Those walls often need repainting years before the sheltered side does.',
        },
        {
          title: 'Shade and damp near the brook',
          text: 'Low lots by Monoosnoc Brook stay wet longer. Mildew grows in shaded corners and on north walls, and paint over it fails quickly unless it is washed first.',
        },
        {
          title: 'Sun on south walls',
          text: 'Long summer exposure chalks and fades paint on southern faces, especially dark colors. A surface that looks dull can often be recoated; one that flakes needs scraping.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reaching Three-Story Walls on French Hill',
      paragraphs: [
        'A triple-decker is mostly height. Each story has its own windows and a porch that stacks over the one below, so the work involves tall ladders or scaffold, careful setup near close neighbors, and attention to what is on the ground. On numbered streets where houses stand close together, access between buildings is narrow, and planning where ladders land is part of the estimate.',
        'The porches deserve special attention. Their floors, rails and posts carry foot traffic and water that sits in joints. A good exterior job on a triple-decker looks at porch floors, post bases and rail tops before deciding what to scrape, prime and paint, because those are the places where wood rots first.',
        'Siding is often original clapboard or an older shingle, sometimes with a later layer over it. That decides prep: bare patches get primed, loose paint is scraped back to a firm edge, gaps are caulked with a flexible exterior caulk, and only then does the finish go on.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Leominster and How Each Takes Paint',
      columns: ['Siding', 'Prep it needs', 'How it ages', 'Notes'],
      rows: [
        [
          'Wood clapboard',
          'Scrape, spot-prime bare wood, caulk joints, replace rotted boards',
          'Cracks at end grain; repaints well when kept up',
          'Common on older triple-deckers and two-families.',
        ],
        [
          'Wood shingle',
          'Wash, scrape, prime; more labor around curves and courses',
          'Absorbs paint evenly but weathers quickly in shade',
          'Often paired with trim in contrasting color.',
        ],
        [
          'Vinyl',
          'Wash only; paint is limited to lighter or similar colors',
          'Fades; dark paint can cause warping from heat',
          'Common on capes and ranches; trim around it can be painted.',
        ],
        [
          'Composite or fiber-cement',
          'Wash, spot-prime cuts, caulk joints',
          'Stable; holds paint well if sealed at cut edges',
          'More often found on newer houses.',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Exterior Paint on a Pre-1978 House',
      intro:
        'Exterior prep is where the most paint dust gets made, which is why lead rules matter most outdoors.',
      permit: RRP_EXT,
    },
    {
      kind: 'seasons',
      heading: 'Exterior Painting Windows on the Leominster Calendar',
      intro: 'Paint needs dry surfaces and mild temperatures, which narrows the usable stretch.',
      items: [
        {
          title: 'Late spring',
          text: 'Once nights stay above freezing and the wood has dried from the thaw, scraping and priming can begin. Early bookings tend to fill this window.',
        },
        {
          title: 'Dry high-summer stretch',
          text: 'The most dependable stretch. Avoid painting in direct sun on hot walls, which makes paint dry too fast and show lap marks.',
        },
        {
          title: 'September and early October on the exterior',
          text: 'Cool, dry days are good for finishing. Dew at night and in the morning means starting later in the day.',
        },
        {
          title: 'Cold months on the exterior',
          text: 'Mostly planning, color selection and booking. Exterior latex and primers need temperatures above their minimum on the label, so cold-season work is limited.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Hillside House',
      steps: [
        {
          title: 'Low-pressure wash and mildew treatment',
          desc: 'Dirt, chalk and mildew come off first. High pressure is avoided on old wood because it forces water behind boards.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint is removed back to a firm edge, rotted trim is replaced, and edges are feathered so they do not telegraph through the new coat.',
        },
        {
          title: 'Prime bare and repaired spots',
          desc: 'Bare wood and patches get an exterior primer so the finish coat seals evenly.',
        },
        {
          title: 'Caulk joints and seams',
          desc: 'Gaps at trim, corners and window casings get a flexible exterior caulk to keep water from reaching the wood.',
        },
        {
          title: 'Two finish coats, trim last',
          desc: 'Siding gets two coats, followed by trim, doors and porch details so edges stay sharp.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Around Questions Before Booking Exterior Work in Leominster',
      items: [
        'Which sides of the house get the worst weather, and does the estimate treat them differently?',
        'Is the house pre-1978, and who is certified for the scraping?',
        'How will the contractor reach upper stories and porch ceilings safely?',
        'Are rotted boards and trim replaced or just painted over?',
        'What happens at the bottom edge of clapboards and window sills where water collects?',
        'How are plants, driveways and neighbor cars protected while painting?',
        'What does the estimate say about weather delays?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house on the Monoosnoc hillside need repainting compared with one in the Flats?',
      a: 'There is no fixed schedule, but exposed hillside walls generally wear faster on the windward side, while shaded, damp lots grow mildew. Inspect each side and repaint the worst one first if you are budgeting in stages.',
    },
    {
      q: 'Can I paint vinyl siding on my Leominster cape?',
      a: 'Sometimes, with a paint made for vinyl and a color not much darker than the original, because dark colors absorb heat and can warp it. Many owners just wash vinyl and paint the trim, doors and shutters.',
    },
    {
      q: 'What causes paint to peel on the bottom of my clapboards?',
      a: 'Moisture from splashing rain, snow piled against the wall and poor drainage. Fix the water source first, replace damaged boards and then prime and repaint.',
    },
    {
      q: 'Is it normal to see mildew on the north side of a house near the brook?',
      a: 'Yes. Shade and damp air are the cause. Washing with a mildew cleaner before painting is essential, since paint over mildew fails fast.',
    },
    {
      q: 'Do I have to move my cars and plants during an exterior paint job?',
      a: 'Cars should be moved away from the work area and plants cut back or covered. On tight lots with houses close together, drop cloths and masking protect neighboring surfaces.',
    },
    {
      q: 'Can exterior painting happen after the September flooding damaged my lower walls?',
      a: 'Only after the wood and masonry are dry and any moisture problem is fixed. Painting over damp material traps water. Have damaged siding or trim repaired first.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Leominster',
      href: '/leominster/interior-painting',
      note: 'The inside of the same buildings, including lead-safe prep in older houses.',
    },
    {
      label: 'Commercial painting in Leominster',
      href: '/leominster/commercial-painting',
      note: 'Storefront and building exteriors along the retail corridors.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'A larger neighboring city with many older triple-deckers.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'leominster/cabinet-refinishing',
  title: 'Cabinet Refinishing in Leominster, MA: Paint vs Replace',
  description:
    'Cabinet refinishing for Leominster MA kitchens: ranch and cape layouts, triple-decker kitchens, door prep, finishes and when to replace instead.',
  h1: 'Kitchen Cabinet Refinishing in Leominster, Massachusetts',
  lede:
    'A factory-style finish on the cabinet boxes you already own, matched to the kitchens that Leominster’s postwar and older housing really has.',
  intro: [
    'Most Leominster kitchens fall into a few families. In capes and ranches from the postwar decades, the kitchen is a modest room with a single wall of cabinets and often a peninsula; the boxes are frequently solid wood or plywood and worth keeping. In triple-deckers on French Hill, each apartment has its own small kitchen, often with older built-ins that are painted many times over. Newer homes in the north and west subdivisions tend toward larger rooms with an island and more cabinet runs.',
    'In nearly all of them, the boxes are sound and the finish is what has failed: yellowed paint, worn edges around handles, and grease built up near the range. Refinishing replaces the finish rather than the cabinets, which keeps the layout, avoids demolition and leaves the kitchen usable for most of the project. Whether it is the right choice depends on the boxes, and this page explains how to tell.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Leominster Kitchen Decision Table',
      intro: 'Three real options, with the conditions that favor each.',
      columns: ['Option', 'Best when', 'What changes', 'Trade-off'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Boxes are solid, doors are flat or shaker, layout works',
          'Color, sheen and surface only',
          'Does not fix a bad layout or damaged boxes.',
        ],
        [
          'Reface',
          'Boxes are sound but you want a new door style',
          'New doors and veneer on frames',
          'More cost than paint and takes more lead time.',
        ],
        [
          'Replace',
          'Boxes are water-damaged, sagging or the layout must change',
          'Everything, including counters and plumbing in some cases',
          'Highest cost and longest disruption.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Postwar Cape or Ranch Kitchen',
      paragraphs: [
        'Many Leominster houses from the postwar decades have kitchens built around a straight run of wall cabinets and a sink under a window. Cabinet doors from that period are often plain slab or simple raised-panel, which are easy to refinish and look clean with a modern color. The boxes behind them were built to last, and a solid plywood or hardwood frame is the main reason refinishing makes sense there.',
        'Checking is simple. Open the doors and look at the bottom of the sink base and the shelf over the dishwasher. Dark staining, softness or a swollen particleboard edge means water has been at work, and replacing that one base cabinet may be worth considering. If shelves are solid and the frame stays square, painting the whole run is reasonable.',
        'Hinges and hardware matter as much as paint. Old hinges that sag make doors hang crooked no matter how good the finish looks, so replacing them with soft-close hinges and new pulls is a common companion step.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Finish Is Built Layer by Layer',
      steps: [
        {
          title: 'Remove doors, drawers and hardware, then label them',
          desc: 'Every door and drawer is numbered with its position so it returns to the same opening.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen grease is the main reason cabinet paint fails. A strong degreaser removes the film near the range and around handles.',
        },
        {
          title: 'Sand and fill',
          desc: 'Old finish is scuffed for adhesion, dents and open grain are filled, and the surfaces are made smooth.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or previously finished surfaces anchors the new coat, and stain-blocking primer handles tannin bleed from oak.',
        },
        {
          title: 'Spray or brush-and-roll the finish coats',
          desc: 'Two or more thin coats of a hard cabinet enamel are applied with light sanding between them for a smooth film.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors are reinstalled only after the finish hardens enough to handle. Bumpers and hinge adjustments finish the job.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Sanding Cabinets in an Older Two-Family or Triple-Decker',
      intro:
        'Cabinet sanding creates fine dust inside living space, and that is exactly the work EPA’s lead rule has in mind for older buildings.',
      permit: RRP_CAB,
    },
    {
      kind: 'cards',
      heading: 'Kitchen Problems We Look for Before Painting Anything',
      items: [
        {
          title: 'Greasy film above the range',
          text: 'Paint will not bond to cooking residue. The upper cabinets near the stove often need a second degreasing pass.',
        },
        {
          title: 'Oak grain that telegraphs',
          text: 'Open-grained oak shows its texture through paint unless grain filler is used. Some owners like the look, others fill it for a smooth surface.',
        },
        {
          title: 'Doors that no longer sit flat',
          text: 'Warped doors stay warped under new paint. Minor warps can be corrected with adjusted hinges; severe ones are better replaced.',
        },
        {
          title: 'Foil-wrapped doors lifting at the edges',
          text: 'Foil-wrapped doors that are lifting at the edges are not good candidates for paint; replacing those doors alone is often the better fix.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Cabinet Refinisher Before Doors Come Off',
      items: [
        'Are doors sprayed or brushed, and where is the finishing done?',
        'What primer is used on oak or on previously glossy cabinets?',
        'How many coats are applied, and how long does the finish cure before doors are rehung?',
        'Are the boxes and drawer interiors included, or only the visible fronts?',
        'Will hinges and pulls be replaced, and who orders them?',
        'How do you protect countertops, floors and nearby rooms from overspray and dust?',
        'If the building is pre-1978, how is sanding dust contained?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Kitchen Work Fits a Leominster Household',
      items: [
        {
          title: 'Before holidays',
          text: 'Autumn is the busiest time for kitchens. A refinish takes the kitchen out of everyday use for a short stretch, so book ahead if guests are coming.',
        },
        {
          title: 'Winter, with windows closed',
          text: 'Spraying and curing need ventilation and moderate temperatures. Heated work areas help the finish harden evenly.',
        },
        {
          title: 'After the heating season',
          text: 'A good time to reset after the winter and to refresh doors that took a beating from heating-season humidity swings.',
        },
        {
          title: 'Slow cure in muggy weather',
          text: 'High humidity slows curing, so expect a little longer before doors are fully hard.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will painted cabinets chip in a busy Leominster family kitchen?',
      a: 'Any painted surface can chip at edges and around handles. A proper cabinet enamel over a bonding primer resists wear far better than wall paint, and keeping a small touch-up bottle helps over the years.',
    },
    {
      q: 'Can the cabinets in my French Hill apartment kitchen be refinished?',
      a: 'Often yes, if the boxes are solid. Older built-ins usually have many layers of paint, so surfaces need careful sanding, and in a pre-1978 building the lead-safe rules apply for paid work.',
    },
    {
      q: 'Is it worth refinishing cabinets from the 1950s or 1960s?',
      a: 'If the boxes are solid wood or good plywood and the layout still works, refinishing is usually worth considering. Check the sink base for water damage first.',
    },
    {
      q: 'How long are my kitchen doors off the cabinets?',
      a: 'Doors and drawers are typically taken away or set up in a work area while finish is applied and cured. The boxes are finished in place. The duration varies with the number of coats and the weather.',
    },
    {
      q: 'Should I choose paint or stain for my cabinets?',
      a: 'Paint hides worn wood and changes color completely. Stain keeps the grain visible but works only if the existing finish can be stripped or matched. Many refinishers recommend paint for older cabinets with mixed wood.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Leominster',
      href: '/leominster/interior-painting',
      note: 'Walls and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A general guide to the decision, beyond one city.',
    },
    {
      label: 'Cabinet refinishing in Shrewsbury',
      href: '/shrewsbury/cabinet-refinishing',
      note: 'A nearby town with larger kitchens in newer houses.',
    },
    {
      label: 'Request a cabinet estimate',
      href: '/contact',
      note: 'Share photos and the age of your home through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'leominster/commercial-painting',
  title: 'Commercial Painting in Leominster, MA: Retail & Industrial',
  description:
    'Commercial painting in Leominster MA: retail plazas on Route 2, former mill buildings, offices and warehouses, with occupied-space scheduling.',
  h1: 'Commercial Painting for Leominster Businesses',
  lede:
    'Storefronts, offices, warehouses and converted mill space painted around your hours, not against them.',
  intro: [
    'Leominster has a layered commercial map. Route 2 and I-190 turned the city into one of Central Massachusetts’ larger retail destinations, with plazas such as Twin City Plaza and the Mall at Whitney Field. Downtown, around Monument Square and Main Street, buildings are older and smaller. And the plastics and comb industries left a legacy of manufacturing and mill buildings, including the former Whitney Carriage Co. complex, plus industrial users that still operate in the city.',
    'Each kind of building is painted differently. A retail suite wants a fast, quiet refresh between closing and opening. An office needs wall and trim work around desks and meeting schedules. An industrial or warehouse building needs durable coatings for floors, steel and block. This page describes how those jobs are planned and which questions matter most to a business owner here.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around a Working Leominster Business',
      intro: 'The point is to keep revenue and operations running while the work happens.',
      steps: [
        {
          title: 'Map your busiest hours first',
          desc: 'We start from when customers or staff are present and plan work for early mornings, evenings, overnights or closed days.',
        },
        {
          title: 'Break the space into zones',
          desc: 'A store, office or shop floor is divided into zones that can be painted and dried one at a time while the rest stays open.',
        },
        {
          title: 'Choose low-odor products where people stay',
          desc: 'Offices, clinics and food-related spaces use low-odor, fast-drying products and ventilation to keep air comfortable.',
        },
        {
          title: 'Protect fixtures, stock and equipment',
          desc: 'Displays, inventory, machinery and computers are covered or moved before any sanding or spraying begins.',
        },
        {
          title: 'Walk the finished zones with the manager',
          desc: 'Each zone is checked with the person who runs the space before it returns to use.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Building Types You See Around Leominster and What Each Needs',
      items: [
        {
          title: 'Retail suites in the Route 2 plazas',
          text: 'Store interiors are repainted for new tenants or refreshed branding. Speed, clean edges and a short closing window matter most.',
        },
        {
          title: 'Downtown brick and storefronts near Monument Square',
          text: 'Older commercial buildings may combine masonry, wood trim and signage. Prep includes washing, repointing checks and coatings that suit brick.',
        },
        {
          title: 'Former mill and manufacturing space',
          text: 'High ceilings, exposed brick, steel and heavy doors call for different coatings than office drywall, and for lifts or scaffold.',
        },
        {
          title: 'Corridors and conference rooms in office suites',
          text: 'Corridors, reception areas and conference rooms need smooth walls, durable finishes and work scheduled around meetings.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Surface in a Leominster Commercial Building',
      columns: ['Surface', 'Typical system', 'Why', 'Consideration'],
      rows: [
        [
          'Office and retail drywall',
          'Acrylic latex, eggshell or satin',
          'Washable, low odor and fast to dry',
          'Match existing sheen to avoid visible patches.',
        ],
        [
          'Exposed brick or block',
          'Masonry primer and breathable coating',
          'Lets moisture escape and grips porous surfaces',
          'Painting brick is hard to reverse; consider the look first.',
        ],
        [
          'Steel doors, rails and beams',
          'Rust-inhibiting primer and enamel',
          'Protects metal from corrosion and wear',
          'Remove rust and loose scale first.',
        ],
        [
          'Warehouse and shop floors',
          'Epoxy or similar floor coating',
          'Resists traffic and chemical spills',
          'Needs clean, dry, profiled concrete and curing time.',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Buildings With Apartments or Childcare Space',
      intro:
        'Some Leominster commercial buildings are not purely commercial, and EPA’s lead rule looks at what a building is used for.',
      permit: RRP_COM,
    },
    {
      kind: 'prose',
      heading: 'Painting Where Flooding Has Reached Before',
      paragraphs: [
        'Leominster saw flooding in September 2023 that led to a state of emergency, and low ground near Monoosnoc Brook and the Nashua River is where owners should be most careful. Commercial painting after water exposure is a drying and diagnosis problem before it is a color problem. Walls, trim and floor edges need to be fully dry, and any damaged drywall or insulation must be removed rather than coated.',
        'For a business, the practical step is to ask for moisture readings before paint goes on and to choose coatings that tolerate damp, such as masonry-grade primers on lower block walls. Finishing lower walls with a washable, moisture-tolerant system makes later cleanup simpler.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Leominster Property Manager Should Ask Before Approving a Bid',
      items: [
        'What hours will the crew work, and how is access arranged for a business that opens early or closes late?',
        'How are customers and staff kept away from wet paint, ladders and equipment?',
        'Which products are used in occupied areas, and what is their odor and drying time?',
        'Who protects stock, fixtures and computers?',
        'Does the bid break out each zone so work can be phased?',
        'If the building is older, is there residential or childcare space that triggers lead-safe rules?',
        'What is the plan for touch-ups after the final walkthrough?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Leominster Business Year Through Paint',
      items: [
        {
          title: 'January and February slowdown',
          text: 'Many retailers are quieter after the holidays, which makes it a practical time for interior repainting of stores and offices.',
        },
        {
          title: 'Spring exterior refresh',
          text: 'Entrances, trim and signage areas are painted once the weather steadies, ahead of busier spring traffic.',
        },
        {
          title: 'Summer for loading areas and exteriors',
          text: 'Dry weather suits block walls, steel doors and parking areas around industrial and retail buildings.',
        },
        {
          title: 'Autumn before the holiday rush',
          text: 'Retail interiors are often refreshed before peak shopping, which means booking early.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a retail suite in a Route 2 plaza be repainted overnight?',
      a: 'Often yes, with planning. Work is divided into zones, fast-drying products are chosen and the crew works after closing. The details depend on the size of the space and what your landlord allows.',
    },
    {
      q: 'Do I need landlord approval to repaint my Leominster commercial lease space?',
      a: 'Many leases require approval for color changes or exterior work. Check your lease and ask your landlord in writing before scheduling.',
    },
    {
      q: 'Is it a good idea to paint exposed brick in an old mill building?',
      a: 'It changes the look permanently and traps moisture if the coating is not breathable. If you do paint it, use a masonry primer and a breathable coating, and test a small area first.',
    },
    {
      q: 'How do you paint a warehouse floor without stopping operations?',
      a: 'The floor is cleaned and coated in sections so forklifts and staff can use other areas. Curing time before traffic returns depends on the coating system.',
    },
    {
      q: 'What if my commercial building has apartments upstairs?',
      a: 'If the apartments were built before 1978, EPA’s rule on paint-disturbing work can apply to the building. Ask any contractor how they handle certification and dust control.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Leominster',
      href: '/leominster/exterior-painting',
      note: 'Building exteriors, trim and weather exposure around the city.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling beyond one city.',
    },
    {
      label: 'Commercial painting in Grafton',
      href: '/grafton/commercial-painting',
      note: 'A smaller town with a different mix of businesses.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Share the size, use and hours of your building through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const leominsterPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const leominsterHub: LocalPage = {
  key: 'leominster',
  title: 'Painting Contractor in Leominster, MA: Homes & Business',
  description:
    'Painting in Leominster MA: French Hill triple-deckers, hillside homes, Route 2 retail and former mills. Interior, exterior, cabinets and commercial.',
  h1: 'Painting in Leominster, Massachusetts',
  lede:
    'A guide to how paint behaves in the Pioneer Plastics City, and to the four kinds of work homeowners and businesses here ask for.',
  intro: [
    'Leominster was chartered as a city in 1915 after growing as a comb and plastics manufacturing center along Monoosnoc Brook and the Nashua River, and its buildings still read like that history. French Hill has triple-deckers on numbered streets, North Leominster and the hillsides hold postwar capes, ranches and colonials, and Route 2 and I-190 brought plazas and a large retail district.',
    'Painting here is shaped by those layers. The weather is different on the plateau, the Monoosnoc Hills and the low ground by the brook. The building age sets the prep. This page is the starting point, with links to the four service pages where each kind of work is covered in detail.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Painting Leominster Owners Ask About',
      intro: 'Each has its own page with local detail.',
      items: [
        {
          title: 'Interior rooms and stairwells',
          text: 'Walls, ceilings and trim in triple-deckers, two-families and single-family homes, with attention to old plaster and lead-safe prep. See the interior page.',
        },
        {
          title: 'Exteriors on hills and flats',
          text: 'Clapboard, shingle, vinyl trim and porches, planned around hillside wind and damp low ground. See the exterior page.',
        },
        {
          title: 'Refinishing existing kitchen boxes',
          text: 'Refinishing of existing boxes in capes, ranches and apartment kitchens, and how to decide against replacing them. See the cabinet page.',
        },
        {
          title: 'Commercial spaces',
          text: 'Retail suites, offices, downtown storefronts and mill-era buildings, scheduled around business hours. See the commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A City Built in Layers: Reading Your Leominster Building',
      paragraphs: [
        'The 2020 census counted 18,732 housing units in Leominster, and the city’s average home age on file points to the 1950s through the 1970s. That puts a large share of houses in the postwar group: capes, ranches and colonials with simple trim and drywall. Alongside them are older multi-family buildings from the manufacturing era, especially the triple-deckers on French Hill.',
        'Neighborhood names help orient a project: North Leominster, Morse Hollow, Rice Hill, the Flats, the Bowery, the West Side and Lincoln Terrace each have their own character. Without claiming more than we know, it is fair to say that older neighborhoods tend toward multi-family wood buildings with layered old paint, while the hillsides toward the Monoosnoc Hills and the northern and western edges tend toward newer single-family houses.',
        'When you ask for an estimate, the three facts that help most are the age of the building, its siding or wall material and who occupies it. Those decide prep, equipment and schedule.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule That Applies Across Older Leominster Buildings',
      intro: 'It is the same everywhere in the city, and it depends only on the build date.',
      permit: RRP_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Leominster’s Painting Calendar at a Glance',
      items: [
        {
          title: 'Leominster in April and May',
          text: 'Wood is drying out, and water stains from winter show up indoors. A good time to inspect and plan.',
        },
        {
          title: 'Leominster in July and August',
          text: 'The main exterior window, as long as walls are dry and not baking in direct sun.',
        },
        {
          title: 'Leominster in October',
          text: 'Cool dry days finish exterior work, and interiors fill up before the holidays.',
        },
        {
          title: 'Leominster from December to March',
          text: 'Interior work, cabinet refinishing and commercial repainting during slower business months.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Details to Gather Before Asking Any Leominster Painter for a Price',
      items: [
        'The year the building was built, or at least whether it predates 1978.',
        'Which neighborhood it is in and whether the lot is on a hillside or low ground.',
        'The wall or siding material: clapboard, shingle, vinyl, plaster, drywall or masonry.',
        'Whether the building is owner-occupied, rented or mixed use.',
        'Photos of problem spots such as peeling trim, stains or cracked plaster.',
        'Your preferred timing and whether anyone will be home during the work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting an Estimate Through the Online Form',
      steps: [
        {
          title: 'Open the contact page',
          desc: 'The estimate request is an online form, so there is no queue to wait in.',
        },
        {
          title: 'Describe the building and the work',
          desc: 'Tell us the address area, building type, which service you want and what bothers you most.',
        },
        {
          title: 'Add photos and timing',
          desc: 'Photos of the worst areas and your preferred weeks help the estimate match reality.',
        },
        {
          title: 'Compare scope, not just totals',
          desc: 'When you read estimates, compare prep, number of coats, repairs and cleanup, since those differ more than the paint.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Where in Leominster do painting needs differ most?',
      a: 'Older multi-family neighborhoods such as French Hill have layered old paint and tall walls, while hillside and newer areas have more exposure to wind and rain. Low ground near the brook adds damp conditions.',
    },
    {
      q: 'Does Leominster have a local historic district that affects exterior colors?',
      a: 'We did not verify a local rule. Monument Square is a National Register district, which is an honor and does not by itself limit what owners paint. If your property is downtown, ask the city before changing exterior colors.',
    },
    {
      q: 'Should a Leominster house get its exterior or its interior done first?',
      a: 'It depends on the season and what is failing. Exterior wood damage should be handled first because water gets in, and interiors can fill winter months.',
    },
    {
      q: 'How do I know if my Leominster house was built before 1978?',
      a: 'City records, a deed or the assessor’s property card usually list the year built. If you cannot find it, assume an older house until proven otherwise.',
    },
    {
      q: 'Can a business and a homeowner use the same painter in Leominster?',
      a: 'The services here cover both homes and commercial spaces, but the planning differs. Businesses need schedules around hours, and homes need protection of furniture and living space.',
    },
    {
      q: 'What should I compare between two painting estimates here?',
      a: 'Look at prep steps, number of coats, repairs included, protection of floors and plants, and how lead-safe rules are handled for older buildings. A lower number often means less prep.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Leominster',
      href: '/leominster/interior-painting',
      note: 'Rooms, stairwells, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Leominster',
      href: '/leominster/exterior-painting',
      note: 'Siding, porches and weather exposure.',
    },
    {
      label: 'Cabinet refinishing in Leominster',
      href: '/leominster/cabinet-refinishing',
      note: 'Refinish or replace, and how it is done.',
    },
    {
      label: 'Commercial painting in Leominster',
      href: '/leominster/commercial-painting',
      note: 'Retail, office and mill-era buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to reach us.',
    },
  ],
};
