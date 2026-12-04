import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * FITCHBURG, MA.
 *
 * Sources actually opened:
 *  - EPA Renovation, Repair and Painting Program:
 *    epa.gov/lead/renovation-repair-and-painting-program
 *  - EPA RRP rules page: epa.gov/lead/lead-renovation-repair-and-painting-program-rules
 *  - Wikipedia, Fitchburg, Massachusetts (ZIP 01420, neighborhood list, Nashua River,
 *    elevation, Brown Hill, Coggshall Park, Fitchburg State University, rail stations)
 * The city website and mass.gov refused connections, so no municipal or state permit
 * claim is made. Readers are told to confirm with the city instead.
 */

const RRP_INTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA says anyone paid to do work that disturbs painted surfaces in a home built before 1978 must be certified in lead-safe work practices, and that covers sole proprietors as well as larger firms.',
    'The federal government banned lead-based paint for use in homes in 1978, and EPA notes that a large share of older housing still has some of it under later coats.',
    'EPA lists Massachusetts among the states it has authorized to run their own version of the program, so confirm current state requirements as well.',
    'For work in your own pre-1978 home, EPA says the RRP rule generally does not apply to the owner doing the job, but it does apply if you rent out part of the building, and EPA recommends hiring a lead-safe certified contractor either way.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'EPA lead-safe certification program for older housing',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program overview',
  rules: [
    'EPA describes this as a certification requirement for firms that work in homes, child care facilities and preschools built before 1978.',
    'The program page says the two lead programs, abatement and renovation work, are separate and need different certifications.',
    'It also advises tenants and landlords that a property manager must follow the rule when work disturbs paint in a pre-1978 rental.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting Rules',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program-rules',
  sourceLabel: 'epa.gov — RRP rules',
  rules: [
    'The lead-safe requirements became fully effective April 22, 2010 for firms working in housing and child-occupied facilities built before 1978.',
    'Firms must be certified, and the work must be done by or under certified renovators who trained with an EPA-accredited provider.',
    'In-house maintenance staff at a rental property fall under the same rule, which matters for owners of the multifamily buildings common in Fitchburg.',
    'The detailed regulation sits at 40 CFR Part 745, Subpart E; ask any painter bidding on a pre-1978 exterior to show their certification before scraping starts.',
  ],
};

export const fitchburgProfile: CityProfile = {
  slug: 'fitchburg',
  county: 'Worcester County',
  zips: ['01420'],
  areas: [
    'Downtown Fitchburg',
    'Cleghorn',
    'The Patch',
    'Upper Common',
    'Crockerville',
    'College Area',
    'East Side',
    'West Fitchburg',
    'North Fitchburg',
    'South Fitchburg',
    'Tar Hill',
    'Waite’s Corner',
    'Prichard-Pleasant Street',
    'Green Acres Village',
  ],
  housing:
    'Fitchburg grew as a mill city on the Nashua River, with paper mills lining the banks, and workers’ housing was built close to the jobs. The result is dense multifamily housing near the river and downtown, including triple-deckers, alongside single-family streets that climb the hills to the north and west. Older mill-era buildings sit next to later houses, so a single block can mix wood-clapboard houses, converted mill space and newer construction.',
  ground:
    'The city sits at about 469 feet in the Nashua River valley and rises to Brown Hill at about 1,210 feet near its northwest corner. Hillside lots catch wind and run-off; valley lots near the river stay damp longer. Winters bring repeated freeze-thaw, which works on any exterior coating.',
  landmarks: [
    'Nashua River',
    'Coggshall Park',
    'Fitchburg State University',
    'Fitchburg Art Museum',
    'Rollstone Hill',
    'Fitchburg Station and Wachusett Station on the MBTA Fitchburg Line',
    'Great Wolf Lodge New England',
  ],
  roads: ['Route 2', 'Route 12 (John Fitch Highway)'],
  permits: [RRP_INTERIOR, RRP_EXTERIOR],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'fitchburg/interior-painting',
  title: 'Interior Painting in Fitchburg, MA: Old Houses',
  description:
    'Interior painting in Fitchburg, MA for mill-era triple-deckers and hillside colonials: plaster prep, trim and lead-safe work in pre-1978 rooms.',
  h1: 'Interior Painting for Fitchburg Homes and Apartments',
  lede:
    'Walls, ceilings and trim in a city of mill-era multifamily buildings and hillside single-families, planned around what is under the old paint.',
  intro: [
    'Fitchburg grew up along the Nashua River, with paper mills on the banks and workers’ housing built within walking distance. That history still decides what an interior painter finds when the first strip of tape comes off: plaster that has been patched for generations, trim with many layers on it, and apartments stacked three floors high where a leak upstairs shows up as a stain downstairs.',
    'So an interior job here starts with questions, not colors. How old is the building, what is under the paint, who lives in it, and which rooms can be closed off while the work goes on? This page walks through what we would look at in a Fitchburg house, from the downtown triple-decker to a quieter street in Crockerville or the College Area, and what you should ask any painter before signing.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Fitchburg Interior Before Choosing a Color',
      paragraphs: [
        'Older Fitchburg buildings were built for people who worked at the mills, and many have been rented, divided and refreshed many times since. The surfaces tell that story. Ceilings hide hairline cracks that have been skimmed over, door casings carry a thick buildup of paint, and radiator walls show where decades of heat have dried out the finish.',
        'Before any color talk, we walk each room and press on suspect spots. Soft plaster, flaking paint around windows and a chalky powder on a wall all call for different prep. Skipping it is why many older repaints peel early.',
        'Rooms also behave differently from floor to floor. Top-floor ceilings in a three-decker can see more temperature swing, kitchens and baths collect moisture, and stairwells shared between units take the most scuffing.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rooms: What EPA Says About Lead-Safe Painting',
      intro:
        'A large share of Fitchburg’s housing was built long before 1978. Federal rules apply to paid work in those buildings, and you should hear about them before the first sanding.',
      permit: RRP_INTERIOR,
    },
    {
      kind: 'steps',
      heading: 'Prep Sequence for a Plaster-and-Trim Room',
      intro: 'The order matters, and each step is easy to skip when nobody is watching.',
      steps: [
        {
          title: 'Test and mask before touching anything',
          desc: 'In a pre-1978 room, painted surfaces are treated as suspect until tested. Floors and furniture get covered, and doorways are sealed so dust stays in the room being worked.',
        },
        {
          title: 'Wet-scrape and feather loose paint',
          desc: 'Loose layers come off with wet methods that keep dust down. Edges are feathered so the repair does not read as a ridge under the new coat.',
        },
        {
          title: 'Patch cracks according to what they are',
          desc: 'A hairline in a ceiling and a moving crack over a door are different problems. Static cracks get patched and primed; moving ones get flagged for you.',
        },
        {
          title: 'Prime stains and bare spots',
          desc: 'Water stains, smoke and bare plaster are sealed before color goes on, otherwise they bleed through within weeks.',
        },
        {
          title: 'Cut in trim, then roll walls',
          desc: 'Trim, casings and baseboards get their own sanding and coats. Walls and ceilings follow so drips do not land on finished woodwork.',
        },
        {
          title: 'Clean up and walk it with you',
          desc: 'Dust is collected with HEPA-grade methods in older rooms, and you walk the finished space in daylight to catch missed spots.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Rooms, Four Different Problems',
      items: [
        {
          title: 'Stairwells in a shared triple-decker',
          text: 'Every tenant and every delivery brushes the walls. A scuff-resistant finish and a plan for touch-ups beat the cheapest flat white.',
        },
        {
          title: 'Kitchens with decades of grease',
          text: 'Cooking residue on a wall repels new paint. It has to be degreased and dulled before primer, or the new coat will crawl and peel.',
        },
        {
          title: 'Baths with a weak exhaust fan',
          text: 'Moisture lifts paint around tubs and above showers. A moisture-resistant finish helps, but a working fan helps more.',
        },
        {
          title: 'Bedrooms under a hot roofline',
          text: 'Upper-floor rooms swing in temperature and show ceiling cracks first. Flexible patching compound and a ceiling-grade paint hold up better.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Room in an Older Fitchburg Home',
      columns: ['Surface', 'Finish worth considering', 'Why it fits', 'Watch out for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides patch marks and uneven plaster', 'Shows stains if not primed first'],
        ['Living room walls', 'Matte or eggshell', 'Forgiving on wavy old plaster', 'Glossier sheens highlight every ripple'],
        ['Kitchen and bath walls', 'Satin', 'Wipes clean and resists moisture', 'Needs a clean, dulled surface to bond'],
        ['Doors, casings, baseboards', 'Semi-gloss', 'Stands up to hands and cleaning', 'Brush marks if the old buildup is not sanded level'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Painter Before a Fitchburg Interior Job',
      items: [
        'Was my building built before 1978, and how will you handle painted surfaces if so?',
        'Can you show a lead-safe certification if the work disturbs old paint?',
        'How will you protect the other units or floors if the building is shared?',
        'What will you do about the patched cracks, stains and soft spots you saw on the walk-through?',
        'Which finish goes on which surface, and why?',
        'Who moves furniture and covers floors, and where does it go?',
        'What does a touch-up visit look like if something shows after a few weeks?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a New England Year',
      items: [
        {
          title: 'Heated-house winter weeks',
          text: 'Heated houses make winter a fine time for interiors, and trades are often less booked. Keep rooms warm enough for paint to cure.',
        },
        {
          title: 'March melt and ice-dam stains',
          text: 'Check ceilings and window walls for water marks left by melt and ice dams before painting over them.',
        },
        {
          title: 'Damp July and August air',
          text: 'Open windows help drying, but damp air slows it. Plan extra time for dark colors and enamels.',
        },
        {
          title: 'Early autumn, before windows shut',
          text: 'Repaint while windows can still stay open.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Fitchburg triple-decker need lead-safe work for an interior repaint?',
      a: 'If the building was built before 1978 and a contractor is paid to disturb painted surfaces, EPA’s rule calls for lead-safe certification and work practices. If you live in it and do the work yourself, the rule generally does not cover you, but EPA recommends hiring a certified contractor. If any part is rented, the rule applies. Ask about it in plain words before you sign.',
    },
    {
      q: 'Can I paint just one unit or one floor in a shared building?',
      a: 'Yes, and many owners do. The practical questions are access, noise, odor and how shared stairwells and hallways will be protected. A good plan seals the work area and tells the other occupants when it will be happening.',
    },
    {
      q: 'Why does new paint crack over my old plaster ceilings?',
      a: 'Usually a moving or unprimed crack underneath, or too thick a patch applied in one pass. Plaster in older buildings flexes slightly with the seasons. Flexible patching compound, proper priming and a ceiling-grade paint help, though a structural crack may still return.',
    },
    {
      q: 'How do I pick a color for a dim room in an older house?',
      a: 'Look at samples on the wall at morning and evening, not just at noon. Small windows and dark woodwork can swallow cool colors. Warm whites and soft mid-tones often behave better, but test first on the actual wall.',
    },
    {
      q: 'What should be sanded and what can be painted over directly?',
      a: 'Glossy trim and thick built-up paint should be scuff-sanded or leveled so the new coat grips. Flat, clean, sound walls may only need washing and primer on repairs. Anything flaking needs scraping first, and in older homes that step should be done with lead-safe practices.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Fitchburg',
      href: '/fitchburg/exterior-painting',
      note: 'The outside of the same older houses, and what freeze-thaw does to them.',
    },
    {
      label: 'Cabinet refinishing in Fitchburg',
      href: '/fitchburg/cabinet-refinishing',
      note: 'If the kitchen is the next room on the list.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading before scraping a pre-1978 room.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'The larger city to the south, with its own mix of older housing.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'fitchburg/exterior-painting',
  title: 'Exterior Painting in Fitchburg, MA: Hills and Freeze',
  description:
    'Exterior painting in Fitchburg, MA: hillside wind and river-valley damp, wood siding and trim prep, lead-safe scraping and the best weather windows.',
  h1: 'Exterior House Painting in Fitchburg, Massachusetts',
  lede:
    'Siding, trim and porches painted for a city that swings from a 469-foot river valley to hills above 1,000 feet.',
  intro: [
    'Fitchburg is not one climate. The downtown and Cleghorn sit low in the Nashua River valley at around 469 feet, where air holds moisture and shaded north walls stay damp. Head northwest and the land climbs to Brown Hill at roughly 1,210 feet, where exposed hillside houses take wind-driven rain and harder winter weather. The same paint behaves differently on each.',
    'Underneath that sits a freeze-thaw cycle that every Massachusetts exterior fights: water gets into a crack, freezes, pushes the coating off, and lets in more. Add the age of much of the housing, which includes older wood-sided houses and multifamily buildings, and an exterior repaint here is mostly a prep and repair job with paint on top.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Fitchburg House',
      intro: 'These are the spots worth checking from the ground before anyone gets on a ladder.',
      items: [
        {
          title: 'North-facing walls near the river valley',
          text: 'Shade keeps boards damp, and mildew and peeling show up here first. They need washing and a mildew-aware coating.',
        },
        {
          title: 'Sills and bottom trim boards',
          text: 'Water sits on horizontal surfaces. Soft wood here needs repair or replacement before paint, not more caulk.',
        },
        {
          title: 'Porch floors, rails and posts',
          text: 'Rain, snow and foot traffic hit them all year. Bare end grain soaks water, so cut ends need priming.',
        },
        {
          title: 'Gable ends on exposed hillsides',
          text: 'Wind-driven rain pushes into joints on the weather side. The side facing the prevailing weather often fails first.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Valley Damp Versus Hilltop Wind',
      paragraphs: [
        'Elevation is not just a number on a map here. A house on a low, wooded lot near the river dries slowly after rain, so moisture stays in the wood longer and paint films get stressed from the inside. A house on an open hill dries fast but takes the beating from wind, sun and driving rain on its exposed sides.',
        'That means two houses in Fitchburg can need different plans. The low house wants thorough cleaning, mildew treatment, and careful priming of any bare wood. The hilltop house wants attention to joints and flashing on the weather side and a coating that tolerates strong sun and temperature swings.',
        'We look at which walls get sun and which do not, where gutters overflow, and where shrubs trap moisture against the siding. Those details change the quote more than square footage does.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping an Older Exterior: The Federal Lead Rule',
      intro:
        'Exterior scraping and sanding on a pre-1978 building is where lead-safe rules matter most, because chips land in the soil and on neighbors’ property.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Common to Older Fitchburg Streets',
      columns: ['Siding', 'Typical prep', 'Where it struggles', 'What to ask'],
      rows: [
        ['Wood clapboard', 'Scrape, spot-prime, replace rot, caulk joints', 'Bottom courses near the ground', 'How many boards will be replaced?'],
        ['Wood shingle', 'Clean, check for cupped shingles, prime bare wood', 'Exposed sides in the wind', 'Will the paint or stain be brushed in?'],
        ['Aluminum or vinyl over old wood', 'Wash and use a bonding primer if painting aluminum', 'Chalking and fading', 'Is painting even the right choice?'],
        ['Brick and masonry trim', 'Clean, repoint if needed, use a breathable coating', 'Trapped moisture', 'What coating lets the wall breathe?'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Hillside Colonial',
      steps: [
        {
          title: 'Wash the house and let it dry',
          desc: 'Dirt, mildew and chalk are removed so primer can bond. The wood should dry before anything else happens.',
        },
        {
          title: 'Scrape and sand with containment',
          desc: 'In an older house, drop cloths, wet methods and cleanup keep chips off the lawn and the neighbor’s yard.',
        },
        {
          title: 'Repair and replace',
          desc: 'Rotted boards and trim are cut out and replaced. Filler is for small defects, not structural rot.',
        },
        {
          title: 'Prime bare wood and stains',
          desc: 'Every patch and bare spot gets primer, with end grain treated carefully.',
        },
        {
          title: 'Caulk the joints that move less',
          desc: 'Joints get sealed where it helps; weep paths and seams that need to breathe stay open.',
        },
        {
          title: 'Two finish coats at the right temperature',
          desc: 'Coats go on within the product’s temperature range, not just whenever the crew shows up.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Fitchburg Painting Calendar',
      intro: 'The workable window is shorter here than in lower-lying parts of the state.',
      items: [
        {
          title: 'May and June, once wood has dried',
          text: 'Wood has dried out from winter and nights are warming. A good start to the season.',
        },
        {
          title: 'July heat on south walls',
          text: 'Longest daily windows, but avoid painting in direct afternoon sun on hot walls.',
        },
        {
          title: 'September, the mild-weather window',
          text: 'Often the best conditions: mild days and lower humidity, before nights drop toward freezing.',
        },
        {
          title: 'Frozen months with the ladders put away',
          text: 'Too cold for most exterior coatings; use the time to plan and book spring work.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Fitchburg House Before Getting Bids',
      items: [
        'Press a screwdriver tip into sill and corner boards to find soft wood.',
        'Look at the north and shaded sides for black or green growth.',
        'Check where gutters overflow and where downspouts discharge.',
        'Note any bare patches that were exposed through a full winter.',
        'Decide if porch steps, rails or the foundation line are part of the job.',
        'Ask whether the house predates 1978 and what that means for scraping.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the best time of year to paint a house exterior in Fitchburg?',
      a: 'Late spring through early fall is the usual window, with early fall often being the most comfortable for drying. Exterior coatings have minimum temperature limits, and the higher hills can cool down sooner than the river valley, so plan around the product label rather than the calendar.',
    },
    {
      q: 'Should I worry about lead when scraping my older Fitchburg house?',
      a: 'If the house was built before 1978, yes, treat it as a possibility. EPA requires certified lead-safe practices for paid work that disturbs paint in such housing. Ask your painter for proof of certification and a description of how chips will be contained and cleaned up.',
    },
    {
      q: 'Why does the north side of my house peel first?',
      a: 'That side gets less sun, so it stays damp longer. Moisture in the wood pushes against the paint from behind. Washing, mildew treatment, repairing leaks and priming bare wood slow the cycle, but shade will always make it the hardest side.',
    },
    {
      q: 'My Fitchburg house has old aluminum siding. Is repainting it sensible?',
      a: 'It can be, with thorough cleaning and a bonding primer, since chalky aluminum sheds paint if it is skipped. Whether it is worth doing depends on dents, fading and the cost compared with other options, and a painter should lay that out before quoting.',
    },
    {
      q: 'How much rotted wood is normal on an older exterior?',
      a: 'More than most owners expect on a house that went years between paint jobs, especially at sills, porch parts and bottom courses. A good bid says how repairs will be counted and priced, and what happens if more is found once the old paint comes off.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Fitchburg',
      href: '/fitchburg/interior-painting',
      note: 'Plaster, trim and the inside of these same older buildings.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle freeze-thaw and humidity.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What to know before scraping begins.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'The same kind of work in a larger city to the south.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos and addresses through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'fitchburg/cabinet-refinishing',
  title: 'Cabinet Refinishing in Fitchburg, MA',
  description:
    'Cabinet refinishing in Fitchburg, MA: old wood and painted kitchens in older homes and apartments, how doors are sprayed, and refinish versus replace.',
  h1: 'Kitchen Cabinet Refinishing in Fitchburg',
  lede:
    'Refreshing existing cabinet boxes in a city where many kitchens sit in older houses and multifamily buildings.',
  intro: [
    'Many Fitchburg kitchens are not new. They sit in older single-family houses, upper floors of triple-deckers and converted mill-era buildings, and the cabinets inside often outlived two or three remodels. Some are solid wood that has simply lost its finish; others are built-in boxes that fit a layout no replacement set would match.',
    'That is the real question for most owners here: is the cabinet structure worth keeping? When doors close, boxes are sound and the layout works, refinishing changes the look without gutting the room. When boxes are swollen, sagging or badly water-damaged, no paint will fix them. This page helps you tell which one you have.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Choice Plays Out',
      intro: 'The deciding factor is nearly always the boxes, not the doors.',
      columns: ['Option', 'Best when', 'Limits', 'Disruption'],
      rows: [
        ['Refinish', 'Boxes are solid and layout works', 'Does not change door style or layout', 'Doors leave the house; boxes are sprayed or brushed on site'],
        ['Reface', 'You want new door fronts as well as new color', 'Boxes stay as they are', 'More involved than paint alone'],
        ['Replace', 'Boxes are damaged or the layout must change', 'Highest effort and cost', 'Kitchen is out of service'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens in Older Fitchburg Buildings',
      paragraphs: [
        'In a mill-era multifamily building, the kitchen is often compact, with cabinets built to fit around a chimney chase, a pantry door or a window. Replacing them with stock cabinets can leave awkward gaps, which is a good reason to keep what is there when it is sound.',
        'Older cabinets also tend to have many layers of paint on them. Hinges and edges carry buildup that makes doors stick. A proper refinish removes or levels that buildup instead of coating over it, which is what separates a lasting job from one that chips in a year.',
        'Landlords and owner-occupants of two- and three-family buildings face a particular tradeoff: a refinish can bring a dated unit up to date between tenants without taking the kitchen out of service for long, though timing should be discussed in advance rather than assumed.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Gets From Tired to Finished',
      steps: [
        {
          title: 'Label, remove and protect',
          desc: 'Doors and drawer fronts are numbered, taken off and moved to a spray area. The kitchen is masked off so nothing else is touched.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Years of cooking residue sit on cabinet faces near the stove. Without removing it, nothing sticks properly.',
        },
        {
          title: 'Sand and fill',
          desc: 'Existing finish is scuffed for bonding, deep dents are filled, and open grain can be filled for a smoother look.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A bonding primer matters on slick factory finishes and on wood that can bleed tannin through.',
        },
        {
          title: 'Spray the finish coats',
          desc: 'Sprayed coats go on in thin layers so the surface cures flat and hard rather than showing brush marks.',
        },
        {
          title: 'Reinstall and adjust',
          desc: 'Doors are rehung, hinges tuned and drawers checked so everything closes without rubbing.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Decides Whether Your Boxes Are Worth Keeping',
      items: [
        {
          title: 'Sagging under the sink',
          text: 'Persistent leaks swell particleboard and plywood. If the base is soft, a paint job will not hold.',
        },
        {
          title: 'Solid wood doors with a tired finish',
          text: 'These are excellent candidates. The wood is stable and takes sanding and new coatings well.',
        },
        {
          title: 'Thermofoil peeling at the edges',
          text: 'The film is not paintable in a lasting way. Doors may need replacing even if the boxes are fine.',
        },
        {
          title: 'Doors that stick or rub',
          text: 'Often paint buildup on the edges or loose hinges, not a failed cabinet. Worth fixing before a new finish.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Commit to a Finish in Your Fitchburg Kitchen',
      items: [
        'Open every door and drawer and check they run square.',
        'Press the bottom of the sink base to check for soft material.',
        'Decide whether the kitchen must stay usable during the work.',
        'Ask how doors will be transported and where the spraying will happen.',
        'Ask what finish system is used and how long it needs before heavy use.',
        'Ask who handles hardware: reusing it, replacing it or drilling new holes.',
        'Pick a color from a sample door, not a printed chip.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasons and Cabinet Finishes',
      items: [
        {
          title: 'Dead of January, kitchen closed up',
          text: 'Heated rooms are fine, but low temperatures slow curing. Keep the house warm while finishes harden.',
        },
        {
          title: 'April refresh before cookouts',
          text: 'A natural moment to refresh before summer entertaining and before moisture levels rise.',
        },
        {
          title: 'Sticky August afternoons',
          text: 'High humidity can slow drying and affect a sprayed finish. Ventilation matters.',
        },
        {
          title: 'October ahead of holiday cooking',
          text: 'Good timing ahead of holiday cooking, with enough time for the finish to harden first.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painted cabinets in an old Fitchburg kitchen be refinished again?',
      a: 'Usually yes, as long as the paint is sound or can be sanded back. The work is in cleaning off grease, leveling thick edges and priming properly. If the paint is peeling in sheets, it has to come off first, and in a pre-1978 building that raises the lead-safe question for older layers.',
    },
    {
      q: 'Is refinishing better than replacing cabinets in a rental unit?',
      a: 'It depends on condition. If boxes are solid, refinishing can update the look between tenants without a long kitchen shutdown. If boxes are water-damaged or the layout is poor, replacement may be the better long-term choice. A walk-through settles it.',
    },
    {
      q: 'Will my cabinet doors stick after painting?',
      a: 'They should not, if buildup on the edges is dealt with and the finish is allowed to cure. Doors that rub afterward usually point to hinge settings or coats that went on too thick. A reinstall visit should include adjusting them.',
    },
    {
      q: 'Can you change the color from dark wood to white?',
      a: 'Yes, though dark open-grain wood like oak can show its grain through a light color unless it is filled. Ask whether that grain will be filled or left as a visible texture, so the result is not a surprise.',
    },
    {
      q: 'How long before I can use the kitchen normally?',
      a: 'Cabinets are usable before a finish is fully cured, but they stay softer for a while. Ask your painter for the finish’s specific guidance on gentle use, and avoid heavy scrubbing or leaving wet items on them in the early weeks.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller comparison of both routes.',
    },
    {
      label: 'Interior painting in Fitchburg',
      href: '/fitchburg/interior-painting',
      note: 'Walls and trim in the same kitchen.',
    },
    {
      label: 'Paint finishes and textures explained',
      href: '/blog/paint-finishes-textures-guide',
      note: 'How sheen choices affect cabinets and walls.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'The same service in a nearby larger city.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Describe your kitchen through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'fitchburg/commercial-painting',
  title: 'Commercial Painting in Fitchburg, MA',
  description:
    'Commercial painting in Fitchburg, MA: downtown storefronts, offices, former mill space and campus-area buildings, scheduled around people who stay open.',
  h1: 'Commercial and Business Painting in Fitchburg',
  lede:
    'Storefronts, offices, restored mill space and institutional buildings painted around the people who use them.',
  intro: [
    'Fitchburg’s commercial buildings are as varied as its history. A paper-mill city on the Nashua River left behind brick industrial buildings, some now reused as apartments or workspaces. Downtown has storefronts and offices, there is a state university in the College Area, an art museum, a hospital, and hospitality on the highway side, including a large indoor water park resort.',
    'A painter working in these places has to think about the people inside as much as the walls. A shop cannot close for a week, an office has staff at desks, and a building that accepts the public has entrances to keep clear. This page sets out how we would plan a commercial job here and what to ask before agreeing to one.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scope Questions for a Fitchburg Business Owner',
      intro: 'Settle these in writing before a start date is picked.',
      items: [
        'Which areas must stay open, and which can be closed completely?',
        'What hours are possible for noisy or smelly work?',
        'Who has keys, alarm codes and access, and when?',
        'Where does furniture, stock or equipment go during the work?',
        'Are any surfaces in a building built before 1978, and does the lead rule apply?',
        'Who approves color changes and touch-ups on the day?',
        'What is the plan if an area is not ready on schedule?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Fitchburg and What They Need',
      items: [
        {
          title: 'Main-street style shops',
          text: 'Narrow spaces with high ceilings and old tin or plaster. Work is usually done in stages so the shop stays open.',
        },
        {
          title: 'Desk-heavy office floors',
          text: 'Staff at desks mean after-hours work, low-odor products and careful masking of electronics and files.',
        },
        {
          title: 'Reused mill buildings',
          text: 'Large open brick or timber spaces. Prep means cleaning masonry, treating metal and planning lifts for high surfaces.',
        },
        {
          title: 'Institutional and campus-area buildings',
          text: 'Corridors, classrooms and waiting areas need durable, washable finishes and work scheduled around term and visiting hours.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Phasing a Job in an Occupied Space',
      steps: [
        {
          title: 'Walk the site at the hours it is busy',
          desc: 'Seeing the space in use shows traffic paths, noise limits and what cannot be blocked.',
        },
        {
          title: 'Divide into zones',
          desc: 'The space is split into sections that can be closed in turn, so no whole floor goes dark at once.',
        },
        {
          title: 'Schedule noisy and smelly steps first',
          desc: 'Sanding, priming and spraying are done during the quietest hours so odor clears before people return.',
        },
        {
          title: 'Finish coats and detail work',
          desc: 'Final coats follow once dust is controlled, with doors, frames and trim handled by hand.',
        },
        {
          title: 'Walk-through and sign-off by zone',
          desc: 'Each zone is checked and released before the next closes, so problems are caught early.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Coatings to Fitchburg Building Surfaces',
      columns: ['Surface', 'What it faces', 'Typical choice', 'Consideration'],
      rows: [
        ['Corridors and lobbies', 'Scuffs, carts, cleaning', 'Durable satin or semi-gloss', 'Needs cleaning without burnishing'],
        ['Offices', 'Light use, low odor needed', 'Low-odor matte or eggshell', 'Schedule after hours'],
        ['Restaurant or food areas', 'Moisture, grease, frequent washing', 'Washable, moisture-resistant finishes', 'Check what suits the health inspector'],
        ['Exposed brick or metal', 'Dust, rust, wear', 'Masonry or metal-appropriate coatings', 'Prep decides how long it lasts'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Fitchburg Commercial Painting Is Not a Generic Job',
      paragraphs: [
        'The city’s economy has shifted from paper and manufacturing toward education, health care, retail, hospitality and reuse of old industrial buildings. Each of those has different expectations of how a painter works. A hospital corridor, a university hall and a retail floor do not forgive the same mistakes.',
        'Seasonal factors matter as well. Entrances see wet boots and salt tracked in all winter, so lower walls and door frames wear faster. Exterior storefront work depends on the same short season as house painting, which makes planning ahead more useful than waiting for a problem.',
        'Commuter rail runs through the city with two stations, so some businesses near them get foot traffic that wears entrances quickly. Ask any contractor how they would treat those high-wear points.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Business Calendar and Painting Windows',
      items: [
        {
          title: 'Quiet retail weeks after the holidays',
          text: 'Many retailers and offices have quieter stretches. Interior work can fit, with heat kept on for curing.',
        },
        {
          title: 'Mud-season planning for storefront exteriors',
          text: 'A good time to plan exterior storefront work as the weather settles.',
        },
        {
          title: 'Warm months for exterior storefronts',
          text: 'Best for exteriors; ventilation helps interior drying but humidity can slow it.',
        },
        {
          title: 'Last outdoor weeks before frost',
          text: 'Exterior window closes; schedule remaining outdoor work before nights get cold.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Fitchburg shop stay open while the interior is painted?',
      a: 'Often yes, with work done in sections or after hours. It depends on the space, how much odor the products produce and whether customers need access to all areas. Ask for a written phasing plan.',
    },
    {
      q: 'Who is responsible for lead-safe practices in an older commercial building?',
      a: 'Federal rules focus on housing and child-occupied facilities built before 1978, so a plain office or shop may fall outside them. Mixed-use buildings with apartments upstairs are different. Ask your painter to confirm in writing how the rule applies to your property.',
    },
    {
      q: 'What finish works best for a busy restaurant or cafe?',
      a: 'A washable, moisture-resistant finish on walls and a more durable one on trim and doors. Kitchens and prep areas have their own requirements, so check any local health rules before choosing.',
    },
    {
      q: 'How should a landlord handle painting between commercial tenants?',
      a: 'A simple scope with clear surfaces, colors and a handover walk-through works best. Neutral colors are easier to re-let, and writing down who owns touch-ups avoids disputes later.',
    },
    {
      q: 'Can reused mill space be painted without damaging the brick?',
      a: 'Yes, but brick needs the right prep and a breathable coating, and some owners prefer to leave it unpainted. If it is already painted, cleaning and testing a small area first shows how the surface will behave.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice before you request quotes.',
    },
    {
      label: 'Exterior painting in Fitchburg',
      href: '/fitchburg/exterior-painting',
      note: 'Building exteriors and the short outdoor season.',
    },
    {
      label: 'Interior painting in Fitchburg',
      href: '/fitchburg/interior-painting',
      note: 'For the residential side of the same city.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The nearest larger commercial market.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const fitchburgHub: LocalPage = {
  key: 'fitchburg',
  title: 'Painting Contractor in Fitchburg, MA',
  description:
    'Painting in Fitchburg, MA: interior, exterior, cabinet and commercial work for mill-era neighborhoods from Cleghorn to the College Area.',
  h1: 'Painting in Fitchburg, Massachusetts',
  lede:
    'A guide to painting in a Nashua River mill city: neighborhoods, building ages and which service fits which problem.',
  intro: [
    'Fitchburg is a city of distinct neighborhoods. Cleghorn, The Patch, Upper Common, Crockerville, Tar Hill and the College Area each have their own character, and the housing in them runs from dense multifamily buildings near the river to single-family streets on the hills. A painting plan that works on one block may not suit the next.',
    'This page is the map. It explains how the city’s history shapes its paint jobs and points to the four services we offer here: interior painting, exterior painting, cabinet refinishing and commercial painting. Pick the one that matches your project and read its page for detail, including what to ask a painter and what the work involves in a house of your age.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Mill City Built Along the Nashua River',
      paragraphs: [
        'Fitchburg developed along the Nashua River and a rail line, with paper mills on the banks. Workers’ housing grew close to the mills, which is why dense multifamily buildings, including triple-deckers, are so common near the river and downtown. Many of those buildings are now a century or more old.',
        'That age shapes almost every painting decision. Layers of old paint, patched plaster and aging wood siding mean prep is usually the largest part of a job, and buildings from before 1978 carry federal lead-safe rules for paid work.',
        'The city also includes Fitchburg State University, which began as a state normal school in 1894, Coggshall Park, the Fitchburg Art Museum and a downtown that has moved from manufacturing toward education, health care and services.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Pick the Service That Matches Your Project',
      items: [
        {
          title: 'Rooms with old plaster and trim',
          text: 'Interior painting covers prep, patching, trim and lead-safe handling in older buildings. See the interior page for the full approach.',
        },
        {
          title: 'Siding that peels or looks tired',
          text: 'Exterior painting deals with valley damp, hilltop wind and freeze-thaw. See the exterior page for the specifics.',
        },
        {
          title: 'A kitchen worth keeping',
          text: 'Cabinet refinishing suits sound boxes with dated doors. The cabinet page explains refinish versus replace.',
        },
        {
          title: 'A shop, office or institutional building',
          text: 'Commercial painting works around people who stay open. The commercial page covers phasing and finishes.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Neighborhood Types and What They Usually Need',
      columns: ['Area type', 'Typical buildings', 'Common painting need', 'Start with'],
      rows: [
        ['Near the river and downtown', 'Multifamily buildings, triple-deckers, reused mill space', 'Exterior repair and repaint, shared hallways', 'Exterior or commercial'],
        ['Hillside single-family streets', 'Older and mid-century houses', 'Wind-exposed siding, trim repair', 'Exterior'],
        ['College Area', 'Mixed housing and institutional buildings', 'Rental turnover, durable interiors', 'Interior or commercial'],
        ['Newer subdivisions', 'Later single-family houses', 'Refreshing finishes, kitchens', 'Interior or cabinets'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Buildings and the Federal Lead Rule',
      intro:
        'Because so much of Fitchburg is older, this is the one rule most owners should know before hiring anyone.',
      permit: RRP_HUB,
    },
    {
      kind: 'steps',
      heading: 'How to Get a Fitchburg Painting Project Moving',
      steps: [
        {
          title: 'Write down what is wrong',
          desc: 'Note peeling, stains, soft wood or sticking doors. Specifics produce better estimates than general requests.',
        },
        {
          title: 'Note the building’s age',
          desc: 'If it predates 1978, say so up front; it changes how prep is done.',
        },
        {
          title: 'Choose the service page that fits',
          desc: 'Read it for what to ask and what the work involves.',
        },
        {
          title: 'Submit the online form',
          desc: 'Describe the property, rooms or surfaces and the timing you have in mind.',
        },
        {
          title: 'Compare scopes, not just totals',
          desc: 'Check what prep, repairs and coats each estimate includes before comparing.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through a Fitchburg Year',
      items: [
        {
          title: 'Cold-season interiors and cabinet projects',
          text: 'Best for interiors, cabinets and planning. Exteriors wait for warmer, drier weather.',
        },
        {
          title: 'Main outdoor stretch, June to August',
          text: 'Main exterior season, with longer days and drier wood.',
        },
        {
          title: 'Crisp-air weeks for exteriors',
          text: 'A strong window for exteriors before cold nights, and for storefront work.',
        },
        {
          title: 'Back indoors as leaves drop',
          text: 'Back to interiors and booking spring work.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Have Ready Before You Request an Estimate',
      items: [
        'Address, building type and approximate age.',
        'Photos of the problem areas, inside or out.',
        'Which rooms or sides of the building are included.',
        'Whether the building is shared, rented or occupied during work.',
        'Any dates you need the work done by.',
        'Questions about color, finish or repairs you want answered.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Fitchburg neighborhoods have the oldest housing?',
      a: 'Areas near the river and downtown, such as Cleghorn and The Patch, grew around the mills and tend to have older multifamily buildings. Specific building dates vary by street, so check your own property’s age rather than assuming from the neighborhood.',
    },
    {
      q: 'Do I need a permit to paint my house in Fitchburg?',
      a: 'Ordinary repainting generally does not require one, but a property in a local historic district may have review rules. Fitchburg has a Historical Commission, so check with the city before changing exterior colors or materials on a historic property.',
    },
    {
      q: 'Where should a first-time Fitchburg homeowner start?',
      a: 'With the problem that worries you most: water stains and rot first, then cosmetic work. Exterior leaks and soft wood cause more damage if left than faded paint does.',
    },
    {
      q: 'Is it worth painting a rental property in Fitchburg between tenants?',
      a: 'Often, since fresh walls help a unit show well. Durable, washable finishes and neutral colors tend to hold up better through turnover than trendy ones.',
    },
    {
      q: 'Do you work on both houses and businesses in Fitchburg?',
      a: 'Yes. The site covers interior, exterior, cabinet and commercial painting, and each has its own page for Fitchburg with details specific to that kind of work. Use the online form to describe whether yours is a house, an apartment building or a business space.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Fitchburg',
      href: '/fitchburg/interior-painting',
      note: 'Plaster, trim and lead-safe prep inside older buildings.',
    },
    {
      label: 'Exterior painting in Fitchburg',
      href: '/fitchburg/exterior-painting',
      note: 'Valley damp, hilltop wind and freeze-thaw on siding.',
    },
    {
      label: 'Cabinet refinishing in Fitchburg',
      href: '/fitchburg/cabinet-refinishing',
      note: 'Refinish or replace, and how the work is done.',
    },
    {
      label: 'Commercial painting in Fitchburg',
      href: '/fitchburg/commercial-painting',
      note: 'Shops, offices and reused mill space.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Start with the online form.',
    },
  ],
};

export const fitchburgPages: LocalPage[] = [interior, exterior, cabinets, commercial];
