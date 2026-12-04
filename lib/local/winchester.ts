import type { CityProfile, LocalPage } from './types';

/*
 * WINCHESTER, MA. Research sheet and page content.
 *
 * Sources consulted: Massachusetts Historical Commission town report for
 * Winchester (sec.state.ma.us), National Register listing for the Winchester
 * Center Historic District (NPS), Winchester Housing Production Plan
 * 2025-2029 (mass.gov), NeighborhoodScout / City-data housing summaries,
 * Mass.gov Upper Mystic Lake page. No permit facts are recorded because no
 * official rule page was opened and verified for painting.
 */

export const winchesterProfile: CityProfile = {
  slug: 'winchester',
  county: 'Middlesex County',
  zips: ['01890'],
  areas: ['Winchester Center', 'Wedgemere', 'Winchester Highlands', 'The Flats', 'Symmes Corner', 'West Side'],
  housing:
    'Single-family detached homes make up about 71% of Winchester’s housing units. Estimates put the median build year in the early 1950s, and roughly 38 to 39% of homes predate 1940, with a second large block from 1940 to 1969. Winchester Highlands mixes late nineteenth-century houses, twentieth-century colonials, ranches and two-families, plus a few recent builds.',
  ground:
    'The town sits in a valley at the head of the Mystic Lakes, fed by the Aberjona River and Horn Pond Brook. The eastern wall of the valley is the rocky ledge of the Middlesex Fells. Wedge Pond, Winter Pond and Upper Mystic Lake add open water and damp air to the low ground.',
  landmarks: [
    'Upper Mystic Lake and Shannon Beach',
    'Wedgemere commuter rail station',
    'Winchester Center Historic District (National Register)',
    'Middlesex Fells Reservation',
    'Aberjona River',
    'Wedge Pond and Winter Pond',
  ],
  roads: ['Main Street (Route 38)', 'Washington Street', 'Church Street', 'Mystic Valley Parkway'],
  permits: [],
};

/* ── Interior ── */

const interior: LocalPage = {
  key: 'winchester/interior-painting',
  title: 'Interior Painting in Winchester, MA: Older Homes',
  description:
    'Interior painting for Winchester MA houses built before 1940 and after: plaster repair, trim, lead-safe prep and room-by-room planning. Free estimate.',
  h1: 'Interior Painting for Winchester, Massachusetts Homes',
  lede:
    'Plaster walls, wide trim, stair halls and 1950s ranches: how interior painting is planned for the houses Winchester actually has.',
  intro: [
    'Winchester is mostly a town of single-family houses, about seven in ten housing units by recent estimates, and a large share of them are old. Somewhere around 38 to 39 percent were built before 1940, and the median build year is usually put in the early 1950s. That mix decides how an interior paint job should go. A 1910 house near Winchester Center has plaster walls, layers of oil-based trim paint and possibly lead. A 1955 ranch off the Highlands has smoother drywall or skim-coated plaster and flat doors that need a very different kind of attention.',
    'This page covers the questions a Winchester homeowner should settle before choosing a painter: what condition the walls are in, how the trim has been painted over the decades, which rooms to do first, and what lead-safe preparation means in a house this age.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What the Age of a Winchester House Does to Its Walls',
      paragraphs: [
        'With so much of the housing stock predating 1940, plaster is the surface a painter meets most often here. Old plaster over wood lath moves with the seasons. It shows hairline cracks at door heads and where walls meet ceilings, and it can bulge where the keys that hold it to the lath have let go. Painting straight over those cracks hides them for a few months. They come back through the new coat, usually in the first winter when the heat dries the house out.',
        'Houses from the 1940s through the 1960s often have rock lath or early gypsum board, and the walls are flatter but the joints can ghost through. Later renovations add another layer: a kitchen opened to a dining room, a bathroom added over a closet, a drywall patch that does not match the plaster beside it. A careful estimate walks every wall with a raking light, because a flat paint shows every difference in surface texture.',
        'Humidity matters as well. The town lies in a valley at the head of the Mystic Lakes, with the Aberjona River, Wedge Pond and Winter Pond close to many streets. Basements and first floors near that low ground run damp in summer, which affects what goes on stairwell walls, laundry rooms and any wall backing an exterior corner.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Room-by-Room Questions Before You Sign',
      intro: 'Ask each bidder to answer these for your house specifically, not in general.',
      items: [
        'Are the walls plaster or drywall, and how will cracks be treated rather than just covered?',
        'Which rooms have oil-based trim under the current paint, and how will the new coat bond to it?',
        'Is the stair hall tall enough to need scaffolding or a ladder rig, and is that part of the estimate?',
        'How will furniture, rugs and floors be protected between coats?',
        'What sheen is planned for walls, trim, doors and ceilings, and why?',
        'If the house predates 1978, how is lead-safe preparation handled?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Trim, Doors and Millwork in Pre-War Winchester Houses',
      intro: 'In an older house the woodwork often takes more skilled hours than the walls do.',
      items: [
        {
          title: 'Deep casings and picture rail',
          text: 'Colonials and Tudors from the early twentieth century carry deep casings and sometimes picture rails. Dust, built-up paint and caulk lines all show in satin or semi-gloss, so trim gets sanded and filled before it is painted.',
        },
        {
          title: 'Paneled doors with heavy paint buildup',
          text: 'Doors painted five or six times lose the crisp edge of their panels. Where buildup is thick, the choice is careful sanding and smoothing, not another coat on top of the soft edges.',
        },
        {
          title: 'Radiator covers and built-ins',
          text: 'Older homes often have built-in bookcases, window seats and radiators. These need heat-tolerant, durable paint and a plan for working around them without moving what cannot be moved.',
        },
        {
          title: 'Flat 1950s slab doors and hollow-core trim',
          text: 'Ranches and capes from mid-century have simpler woodwork. Here the work is mostly about a smooth finish on flat surfaces and consistent sheen from room to room.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Occupied Winchester House Gets Painted Room by Room',
      intro: 'Most owners stay in the house. A workable sequence keeps one floor usable at all times.',
      steps: [
        {
          title: 'Walk the house and pick the order',
          desc: 'Rooms with the most wear or the most visibility, such as the entry hall and kitchen, usually go first. Bedrooms follow, so the household is never without a working bathroom and bedroom.',
        },
        {
          title: 'Protect and prepare',
          desc: 'Floors are covered, furniture is grouped and wrapped, and fixtures are masked or removed. Sanding and patching are done with dust control in mind, especially around older finishes.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Stained plaster, bare patches and glossy trim get primer so the finish coat has something to grip. Skipping primer on repaired plaster is the most common cause of flashing.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top down keeps drips from ruining finished surfaces. Trim and doors come last so edges stay sharp.',
        },
        {
          title: 'Walk-through with a punch list',
          desc: 'Together with the owner, the crew checks each room in daylight and again with lamps on, since many Winchester houses have dark stair halls where flaws show differently.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen for Older Winchester Rooms',
      intro: 'Imperfect walls and heavy use point to different sheens. This is a general guide, not a product recommendation.',
      columns: ['Surface', 'Sheen that tends to work', 'Why', 'Watch for'],
      rows: [
        ['Old plaster walls with minor waves', 'Flat or matte', 'Low sheen hides small surface variations.', 'Scuffs show more; touch-up is easier than washing.'],
        ['Kitchen and bath walls', 'Satin or eggshell', 'Wipes clean without highlighting every dent.', 'Poor ventilation will undermine any finish.'],
        ['Trim, casings and doors', 'Semi-gloss or satin', 'Hard, cleanable, and defines edges.', 'Gloss amplifies poor sanding on old paint buildup.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides roller marks.', 'Water stains need sealing first or they bleed back.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Through the Winchester Year',
      intro: 'Interiors can be painted any time, but the season changes how the paint behaves.',
      items: [
        { title: 'Radiators on, plaster moving', text: 'Dry heated air speeds drying but opens new plaster cracks. It is a good time to repaint rooms where cracks have already appeared, since you can see them.' },
        { title: 'Damp spring near the lakes', text: 'Humidity near the lakes slows curing. Keep windows cracked and expect longer recoat times in basements and first-floor rooms.' },
        { title: 'Hot upper floors in July', text: 'Open windows help ventilation, but allow for heat and humidity in upper floors, which can leave paint tacky for longer than expected.' },
        { title: 'Finished ahead of Thanksgiving', text: 'Popular for finishing a house before guests arrive. Book early enough that the last coat has days to cure before furniture goes back.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know whether my Winchester house has lead paint?',
      a: 'Any house built before 1978 may have it, and in a town where roughly four in ten homes predate 1940 the odds are high on original trim, windows and doors. A lead test kit or a certified inspector can confirm it. Painters working in pre-1978 homes should explain how they contain dust, which is the real hazard.',
    },
    {
      q: 'Can plaster cracks in an old Winchester colonial just be painted over?',
      a: 'Hairline cracks usually need to be opened slightly, filled with a flexible compound, taped where appropriate and primed before painting. Simply rolling over them often brings them back within a season of heating.',
    },
    {
      q: 'Is it worth repainting trim in a house with decades of built-up paint?',
      a: 'Often yes, but how much prep it needs depends on the buildup. When edges and profiles are lost, sanding and filling before the new coat helps restore crisp lines. Heavy chipping may call for stripping in small areas instead.',
    },
    {
      q: 'What should I move out of a room before painters arrive?',
      a: 'Fragile items, rugs and anything on walls. Furniture is usually grouped in the room center and covered, but the more cleared in advance, the faster the prep goes.',
    },
    {
      q: 'Do dark Winchester stair halls need special paint choices?',
      a: 'Dark halls make colors read deeper and show roller texture more, so a durable satin on lower walls and good lighting during the walk-through help. Test samples on the wall at different times of day.',
    },
  ],
  links: [
    { label: 'Exterior painting in Winchester', href: '/winchester/exterior-painting', note: 'The outside of the same pre-war houses, with lakeside humidity in mind.' },
    { label: 'Cabinet refinishing in Winchester', href: '/winchester/cabinet-refinishing', note: 'Often done with a kitchen repaint to keep the finish consistent.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What owners of pre-1978 houses should understand before work starts.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send room details and photos through the form.' },
  ],
};

/* -- Exterior -- */

const exterior: LocalPage = {
  key: 'winchester/exterior-painting',
  title: 'Exterior Painting in Winchester, MA: Valley Damp',
  description:
    'Exterior house painting in Winchester MA: wood clapboard, shingles and trim in a lakeside valley. Moisture, freeze-thaw, prep and season windows explained.',
  h1: 'Exterior House Painting in Winchester, MA',
  lede:
    'Clapboard, shingle and trim painting for a town set in a damp valley at the head of the Mystic Lakes.',
  intro: [
    'Winchester sits in a valley where the Aberjona River and Horn Pond Brook run toward the Mystic Lakes, with the rocky ledge of the Middlesex Fells forming the eastern wall. Upper Mystic Lake, Wedge Pond and Winter Pond add open water to a town already crossed by streams. For exterior paint that means moisture. Morning dew, shaded north walls and slow-drying lawns near the water all keep wood damp longer than it would stay on a dry hilltop.',
    'The houses themselves are mostly older single-family homes in wood. When roughly four in ten predate 1940, a paint job is rarely a fresh start on new siding. It is a decision about how much old paint can stay, how much must come off, and what has to be repaired first. Here is what that looks like on a Winchester street.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Moisture Gets Into Winchester Exteriors First',
      intro: 'Paint fails where water gets behind it. These are the usual entry points on valley houses.',
      items: [
        { title: 'North and shaded elevations', text: 'Walls that rarely see sun stay damp, grow mildew and lose paint first. They often need washing, mildew treatment and extra drying time before priming.' },
        { title: 'Sills, stools and bottom trim boards', text: 'Horizontal surfaces collect water. Soft spots and open joints here are common on older houses and should be repaired, not just coated.' },
        { title: 'Gutter overflows on clapboard', text: 'A clogged gutter spills down the same strip of siding every storm, peeling a vertical band of paint beneath it.' },
        { title: 'Porch posts and columns', text: 'End grain at the base of a post wicks water. Painting the bottom edge and keeping the post off wet ground slows rot.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Preparing a Pre-War Winchester House for Paint',
      intro: 'Preparation decides how long the finish lasts, and in an old house it is most of the work.',
      steps: [
        { title: 'Wash and let it dry', desc: 'Dirt, pollen and mildew are removed first. The wall must then dry fully, which can take a couple of days in shaded corners.' },
        { title: 'Scrape and sand to a sound edge', desc: 'Loose paint comes off back to a firm edge. In a house built before 1978 this step needs lead-safe methods, including containment and cleanup.' },
        { title: 'Repair the wood', desc: 'Rotted boards, sills or trim pieces are patched or replaced. Fillers cover small defects, but they do not fix soft wood.' },
        { title: 'Spot-prime bare areas', desc: 'Exposed wood and repaired spots get primer before any finish coat, so the topcoat does not absorb unevenly.' },
        { title: 'Caulk the joints that move', desc: 'Flexible caulk goes at trim joints and around windows, but not along clapboard bottoms, which need to breathe.' },
        { title: 'Two coats of finish', desc: 'Two coats, applied in dry weather and given time between, form the film that actually sheds water.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Winchester and How They Take Paint',
      columns: ['Siding', 'Typical house', 'Painting notes', 'Main risk'],
      rows: [
        ['Wood clapboard', 'Pre-1940 colonials and Victorians', 'Takes paint well when prepped; repainting cycles are shorter on shaded walls.', 'Rot at lower courses and trim.'],
        ['Wood shingles', 'Shingle-style and cottage houses', 'Absorbent; often primed first and sometimes stained instead of painted.', 'Moisture held between shingles.'],
        ['Stucco on Tudor-style houses', 'Early twentieth-century revivals', 'Needs crack repair and breathable masonry paint.', 'Cracks that let water into the wall.'],
        ['Aluminum or vinyl', '1950s to 1970s renovations', 'Can be painted with the right primer, though many owners leave it.', 'Fading and chalking.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Windows Around Winchester Weather',
      intro: 'Exterior paint needs dry surfaces and mild temperatures. New England gives you a limited run of them.',
      items: [
        { title: 'Dew-heavy May mornings', text: 'Once wood dries out from the thaw, May and early June offer mild days. Dew is still heavy, so crews often start later in the morning.' },
        { title: 'Chasing shade around the house in July', text: 'Reliable weather, but direct sun can dry paint too quickly on south walls. Work follows the shade around the house.' },
        { title: 'Cool nights, stable days in September', text: 'September and early October offer stable days and cool nights. Watch overnight lows, which slow curing and add dew.' },
        { title: 'Booking spring dates in January', text: 'Not a painting season outdoors. This is when owners plan, compare estimates and book spring dates.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead, Historic Character and What Owners Should Confirm',
      paragraphs: [
        'Winchester has a National Register historic district around the center, roughly between Mount Vernon and Washington Streets, Waterfield Road, and Church and Main Streets. Listing on the National Register recognizes a place but does not by itself control what private owners paint. Rules that do apply are set by the town, so if your house is near the center, check with the town before committing to a color change or material swap.',
        'The more universal concern is lead. Many houses here still carry original oil paint under the later coats, and exterior scraping creates paint chips and dust in the soil. Ask any painter how they lay drop cloths, how far they extend them, and what they do with debris. The federal rule for pre-1978 homes, and the Massachusetts guidance linked from our blog, are written for exactly this situation.',
        'Color is the other choice that matters. Older Winchester houses often use a body color with contrasting trim, and many owners keep to a restrained palette that suits their street. Painting a large sample board and viewing it in morning and afternoon light costs little and avoids regret.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Around Your House Before You Request an Estimate',
      items: [
        'Look at the lowest clapboard courses on every side for soft spots.',
        'Press a screwdriver tip into window sills and corner boards to test for rot.',
        'Check the north side for green mildew growth.',
        'Note where gutters overflow and which siding they stain.',
        'Photograph peeling areas close up and from across the street.',
        'Check whether shutters, rails and railings are wood or composite.',
        'Think about which colors you want to keep or avoid on the existing house.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Winchester house need exterior repainting?',
      a: 'It varies with exposure and the earlier prep. Shaded, damp elevations tend to fail sooner than sunny ones, and a well-prepped job with two coats generally lasts longer than a quick one-coat refresh. Inspect every spring and touch up small failures early.',
    },
    {
      q: 'Why does paint peel on the north side of my house first?',
      a: 'North walls stay damp, mildew grows and moisture moves through the wood. Without good washing, drying and primer, new paint loses adhesion fast on those faces.',
    },
    {
      q: 'Do I need approval to change my exterior color if I live near Winchester Center?',
      a: 'National Register listing does not by itself restrict private paint choices, but local rules can apply. Contact the town before changing colors or materials on a house in the center area.',
    },
    {
      q: 'Should rotted trim be replaced before painting?',
      a: 'Yes. Paint and filler over soft wood will fail and the rot continues underneath. Replace or repair the damaged piece, prime it, then paint.',
    },
    {
      q: 'Can stucco on a Tudor-style house be repainted?',
      a: 'Usually, after cracks are repaired and the surface is cleaned. Use a breathable paint made for masonry so moisture can still leave the wall.',
    },
  ],
  links: [
    { label: 'Interior painting in Winchester', href: '/winchester/interior-painting', note: 'The inside of the same older houses, with plaster and trim in focus.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Background on how paint holds up to freeze-thaw and humidity.' },
    { label: 'Exterior painting in Framingham', href: '/framingham/exterior-painting', note: 'A comparison town west of Boston with a different mix of siding.' },
    { label: 'Free estimate request', href: '/contact', note: 'Share photos of problem areas via the form.' },
  ],
};

/* -- Cabinets -- */

const cabinets: LocalPage = {
  key: 'winchester/cabinet-refinishing',
  title: 'Cabinet Refinishing in Winchester, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Winchester MA: older wood boxes, 1950s steel and laminate, finishes, refinish vs replace and what the process involves.',
  h1: 'Kitchen Cabinet Refinishing in Winchester, MA',
  lede:
    'Painted and refinished cabinets for Winchester kitchens, from pre-war pantries to 1950s ranches and recent renovations.',
  intro: [
    'Kitchens in Winchester come from very different eras. A house from before 1940 may have a pantry with built-in cabinets, glass-front uppers and thick doors. A mid-century ranch may have plain flat-panel boxes. Something renovated in the last twenty years may have solid construction but a finish that has yellowed, chipped or gone out of style.',
    'That mix is exactly why refinishing is worth considering. Cabinet boxes in an older house are often sturdier than what replaces them, and the layout is usually fixed by walls and plumbing. Whether refinishing makes sense, and how, depends on what you have.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Winchester Kitchen Comparison',
      intro: 'No option is always right. The condition of the boxes and what you want to change decide it.',
      columns: ['Option', 'Best when', 'What stays', 'Limits'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are sound, layout works, finish is worn or dated', 'All boxes, doors and hardware locations', 'Cannot change door style or layout.'],
        ['Reface', 'Boxes are sound but you want new door styles', 'Boxes only', 'Cost approaches replacement for large kitchens.'],
        ['Replace', 'Boxes are damaged, layout must change, or storage is inadequate', 'Nothing', 'Longest disruption and demolition.'],
        ['Partial refinish', 'Only visible faces are worn', 'Everything, with selected doors redone', 'Colors must match across parts.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Winchester Kitchen Eras Mean for Refinishing',
      items: [
        { title: 'Pre-1940 built-ins and pantries', text: 'Solid wood doors with decades of paint. They usually refinish well, but old finishes may need careful removal and attention to lead before sanding.' },
        { title: '1950s and 1960s wood boxes', text: 'Flat-panel birch or oak, often with greasy buildup near the stove. Degreasing is the first step, and the grain may need filling for a smooth painted look.' },
        { title: 'Thermofoil faces, a poor candidate', text: 'These need special primers and are less reliable to refinish. A painter should say plainly if the surface is a poor candidate.' },
        { title: 'Renovated kitchens with dated color', text: 'Honey oak or dark cherry from earlier remodels can be repainted in a lighter color on solid boxes with good hardware.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Cabinets, Door by Door',
      intro: 'Sequence matters because the kitchen stays in use for as little time as possible.',
      steps: [
        { title: 'Label, remove and bag the hardware', desc: 'Every door and drawer front is numbered so it returns to its original opening.' },
        { title: 'Degrease and deglaze', desc: 'Kitchens collect cooking film. Without removing it, paint will not stick.' },
        { title: 'Sand, fill and repair', desc: 'Dents, open grain and old hardware holes are filled and sanded flat.' },
        { title: 'Prime with a bonding primer', desc: 'Matched to the surface, whether solid wood, veneer or laminate.' },
        { title: 'Finish with a hard-wearing coat', desc: 'Multiple thin coats cure to a durable surface, and doors are often finished off-site or in a controlled space.' },
        { title: 'Rehang and adjust', desc: 'Hinges are aligned and doors checked for gaps before hardware goes back on.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Layouts That Winchester Owners Often Keep',
      paragraphs: [
        'In many older Winchester houses the kitchen cannot grow without moving a wall, and the position of the sink and stove is set by pipes and chimneys. When the layout works, new cabinets add cost without improving the room, while repainting does change how it looks and feels.',
        'Some owners combine a refinish with small changes: swapping cabinet pulls, adding under-cabinet lighting or replacing a counter. These alone can alter a kitchen noticeably while keeping the existing boxes.',
        'Hardware is the other quiet decision. Pre-war doors often have hinge mortises and pull holes that do not match modern hardware, and covering old holes cleanly takes filler and patience. Decide on pulls and hinges before painting begins so the holes are right the first time.',
        'Where boxes are water damaged near the sink, or where drawers have failed, replace those pieces and refinish the rest so the color and sheen read as one.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ten Things to Ask Before a Winchester Kitchen Job',
      items: [
        'Are doors painted on site or taken to a separate space?',
        'What primer is used on my specific surface?',
        'How many coats are planned, and how long between them?',
        'What is the curing period before doors are in heavy use?',
        'How will existing hardware holes be handled if I change pulls?',
        'Will inside box faces be painted or only the visible fronts?',
        'What happens if the surface is not suitable for refinishing?',
        'How is the kitchen protected from dust during sanding?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Time of Year for a Kitchen Refinish',
      items: [
        { title: 'Dust control with a closed house', text: 'Dry indoor air helps curing, and a closed house keeps dust out, but ventilation is limited during spraying.' },
        { title: 'Slow cures as the thaw humidity rises', text: 'Humidity rises with the thaw, which can slow curing, so allow longer recoat intervals.' },
        { title: 'Windows open, fans running', text: 'Open windows help fumes leave but humidity can cloud some finishes. A fan and dehumidifier help.' },
        { title: 'Cured before the big family dinner', text: 'Many owners aim for completion ahead of large gatherings. Leave a week of curing before heavy use.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the painted cabinets in my old Winchester house be refinished instead of replaced?',
      a: 'Usually, if the boxes are solid and doors are not warped or water damaged. Older solid wood cabinets often take refinishing better than recent particleboard ones.',
    },
    {
      q: 'Is lead a concern when sanding old cabinet paint?',
      a: 'In houses built before 1978, old paint layers may contain lead. Ask how the painter tests for it and contains dust before any sanding begins.',
    },
    {
      q: 'How well does a refinished cabinet finish wear around a stove?',
      a: 'It depends on prep, coating quality and how the kitchen is used. Well-prepared cabinets with a hard finish can stay in good shape for years, but high-touch areas near the stove and sink wear first.',
    },
    {
      q: 'Will dark stained cabinets in my Winchester kitchen take a white finish?',
      a: 'Yes, with proper priming. Dark stain and open grain will show through thin coats, so more primer and filler may be needed for a smooth white finish.',
    },
    {
      q: 'Do I need to empty the cabinets?',
      a: 'Usually the doors and drawer fronts are removed and the boxes are painted from the outside, but emptying the cabinets makes interior masking easier.',
    },
  ],
  links: [
    { label: 'Interior painting in Winchester', href: '/winchester/interior-painting', note: 'Walls and trim around the kitchen are often repainted together.' },
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller look at the decision.' },
    { label: 'Cabinet refinishing in Natick', href: '/natick/cabinet-refinishing', note: 'A nearby town with its own kitchen eras.' },
    { label: 'Free estimate request', href: '/contact', note: 'Send kitchen photos with the form.' },
  ],
};

/* -- Commercial -- */

const commercial: LocalPage = {
  key: 'winchester/commercial-painting',
  title: 'Commercial Painting in Winchester, MA Businesses',
  description:
    'Commercial painting in Winchester MA: shops, offices and clinics near the Center, after-hours scheduling in occupied spaces, and storefront exteriors.',
  h1: 'Commercial Painting for Winchester, MA Businesses',
  lede:
    'Storefronts, offices and professional suites painted around business hours, in a town where most commercial space is small and close to homes.',
  intro: [
    'Winchester’s business life is concentrated around Winchester Center and along Main Street (Route 38), with smaller clusters near Wedgemere station and elsewhere in town. Many of these are small ground-floor shops, restaurants, offices and professional suites sitting in older buildings, often with residents or other tenants overhead or next door.',
    'That shapes commercial painting here. The question is rarely how to paint an empty warehouse. It is how to repaint an occupied space with minimal disruption, quiet and clean, while the owner keeps serving customers or patients.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around a Working Main Street Business',
      paragraphs: [
        'Small commercial buildings near the center share walls, entrances and sidewalks. A paint job has to account for foot traffic, deliveries and the neighbors. Fumes, drop cloths and ladders all affect them as well as you.',
        'Usually the best answer is to work in sections. Painting one dining area, one treatment room or one retail zone at a time lets the rest of the business run. Evening and weekend work reduces conflict, and can be priced and planned in advance.',
        'Tell the contractor who else shares your entrance, what hours you must keep and which areas customers see first. That determines the schedule more than the square footage does.',
        'Owners who rent should also read the lease before choosing anything. Many leases require landlord sign-off on colors, signage and exterior changes, and some require the space to be returned in its original color. Getting that in writing first prevents a repaint of the repaint.',
        'Older buildings add their own surprises: plaster ceilings with stains from past leaks, wood trim with many coats, and walls that were patched without matching the texture. A walk-through before pricing, with someone who will actually run the job, surfaces these early.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Paint in an Occupied Winchester Space',
      steps: [
        { title: 'Define zones and hours', desc: 'Agree which areas can close, when, and for how long, including back-of-house areas that still need access.' },
        { title: 'Protect inventory and equipment', desc: 'Shelves, counters, displays and electronics are covered or moved before any prep begins.' },
        { title: 'Prep after hours', desc: 'Sanding and patching create dust, so they are done when the space is empty.' },
        { title: 'Paint with low-odor products', desc: 'Product choice matters for clinics, restaurants and shared offices where smell lingers.' },
        { title: 'Ventilate and cure before reopening', desc: 'Surfaces must be dry enough to touch, and the air clear enough for customers.' },
        { title: 'Final walk-through before opening', desc: 'The owner inspects under normal lighting, before the next business day begins.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find in a Suburban Town Center',
      items: [
        { title: 'Ground-floor retail in older mixed-use buildings', text: 'Storefronts under apartments. Painting needs to protect the tenants above from fumes and noise.' },
        { title: 'Professional offices in converted houses', text: 'Older houses used as offices keep plaster, trim and stairs. They need residential-style prep with commercial scheduling.' },
        { title: 'Cafes and restaurants on Main Street', text: 'Grease, steam and heavy cleaning mean durable, washable finishes on walls and trim.' },
        { title: 'Clinic and salon suites', text: 'Quiet hours, low odor and clean-room discipline matter more than speed.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes by Commercial Area',
      columns: ['Area', 'Finish', 'Reason', 'Maintenance'],
      rows: [
        ['Customer-facing walls', 'Eggshell or satin', 'Cleanable and hides minor flaws.', 'Touch up quickly after scuffs.'],
        ['Kitchens and prep areas', 'Semi-gloss, washable', 'Handles steam, grease and scrubbing.', 'Needs regular washing.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides imperfections.', 'Seal stains first.'],
        ['Storefront exteriors', 'Exterior-grade enamel', 'Weather resistant and cleanable.', 'Inspect trim yearly.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With a Contractor Before Work Begins',
      items: [
        'Which hours the space can be closed and how that is written down.',
        'Who is responsible for moving fixtures and equipment.',
        'How shared entrances and neighbors are protected.',
        'What products are used, especially for odor-sensitive businesses.',
        'Whether a landlord must approve colors or finishes.',
        'How trash and materials are stored and removed each day.',
        'What the plan is if surface problems are discovered mid-job.',
        'Who is your single point of contact on site.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Timing for Winchester Businesses',
      items: [
        { title: 'The quiet stretch after New Year', text: 'Retail and restaurants often have a quieter stretch after the holidays, a useful interior window.' },
        { title: 'Storefront trim in April and May', text: 'Storefront trim and signs can be painted once the weather settles.' },
        { title: 'July humidity in older buildings', text: 'Good for exteriors, but humidity can slow interior curing in older buildings.' },
        { title: 'Last exterior window before frost', text: 'A last good exterior window before cold, and a chance to refresh interiors before the holiday season.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Winchester shop stay open while it is being painted?',
      a: 'Often yes, if work is done in sections and low-odor products are used. Evening and early morning work reduces the impact on customers.',
    },
    {
      q: 'Who decides the color of my storefront if I rent?',
      a: 'The lease and landlord often control exterior changes. Get written approval before you commit to a color.',
    },
    {
      q: 'How do painters avoid disturbing the apartments above a ground-floor business?',
      a: 'By choosing low-odor products, ventilating properly and scheduling noisy prep at reasonable hours. Telling the upstairs tenants in advance also helps.',
    },
    {
      q: 'Should a restaurant use different paint from an office?',
      a: 'Yes. Kitchens and dining areas need washable, durable finishes that handle grease and cleaning, while offices can use softer sheens.',
    },
    {
      q: 'How do I prepare my space before painters arrive?',
      a: 'Clear counters and shelves, protect or move electronics and inventory, and agree on access times in writing. The more is cleared, the faster the work moves.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning advice for occupied spaces.' },
    { label: 'Exterior painting in Winchester', href: '/winchester/exterior-painting', note: 'Storefront and building exteriors in the same town.' },
    { label: 'Commercial painting in Cambridge', href: '/cambridge/commercial-painting', note: 'A denser city with different building types.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your space and hours in the form.' },
  ],
};

/* -- Hub -- */

export const winchesterHub: LocalPage = {
  key: 'winchester',
  title: 'Painting Contractor in Winchester, MA',
  description:
    'Painting in Winchester MA: interior, exterior, cabinet and commercial work in a valley town of older houses. Request a free estimate.',
  h1: 'Painting Services in Winchester, Massachusetts',
  lede:
    'A guide to painting in Winchester: what the town’s houses, lakes and center mean for each kind of job.',
  intro: [
    'Winchester is a Middlesex County town of about 22,970 people, built in a valley at the head of the Mystic Lakes. Its neighborhoods include Winchester Center, Wedgemere near Upper Mystic Lake, Winchester Highlands, The Flats, Symmes Corner and the West Side. Single-family houses dominate, and a large share of them are old: estimates put about four in ten homes before 1940 and the median build year in the early 1950s.',
    'Whether you own a Tudor-style house near the lake, a 1950s ranch in the Highlands or a shop on Main Street, the first step is working out what the surfaces are and what has already been done to them. Mass Painters Pro serves Massachusetts with interior painting, exterior painting, cabinet refinishing and commercial painting. Winchester owners request a free estimate through the form on this site. The sections below explain how the town’s character shapes each service, with a link to the full page for each.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Jobs, Seen From Winchester',
      intro: 'Each service has its own page with local detail. This is the short version.',
      items: [
        { title: 'Wedgemere plaster and Main Street storefronts', text: 'Plaster, heavy trim and lead-safe prep dominate. The full discussion is on the interior painting page.' },
        { title: 'Outside in a damp valley', text: 'Moisture near the lakes and streams drives prep and timing. See the exterior painting page.' },
        { title: 'Kitchens from several eras', text: 'Pre-war pantries to mid-century ranches decide whether to refinish. See cabinet refinishing.' },
        { title: 'Shops and offices near the Center', text: 'Small occupied spaces need careful scheduling. See commercial painting.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town Shaped by Water and Ledge',
      paragraphs: [
        'Winchester lies in a valley fed by the Aberjona River and Horn Pond Brook. To the east the rocky ledge of the Middlesex Fells rises along the town edge, and Upper Mystic Lake, Wedge Pond and Winter Pond add open water. People know the area for Shannon Beach on the lake and the commuter rail stop at Wedgemere.',
        'The housing around those streets is mostly single-family and mostly older, with a second wave of building from 1940 to 1969 and a small amount of newer construction. Winchester Highlands in particular mixes nineteenth-century houses with ranches, colonials and two-families, so one street can hold three different painting problems.',
        'For a painter this geography matters in practical ways. Low ground and shaded streets hold moisture, which shortens exterior paint life and slows curing indoors. Houses on higher streets drain and dry faster. Neither is better or worse, but each calls for different prep.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Winchester Neighborhood Feels Which Painting Issue',
      intro: 'A rough guide, not a rule. Any street can differ house to house.',
      columns: ['Area', 'Typical character', 'Likely painting focus', 'Reason'],
      rows: [
        ['Winchester Center', 'Older houses and shops near Main Street', 'Trim, plaster and storefronts', 'Older construction and mixed use.'],
        ['Wedgemere', 'Residential area near the lake and rail stop', 'Exterior moisture and wood care', 'Proximity to water.'],
        ['Winchester Highlands', 'Mix from nineteenth century to recent', 'Both interior and exterior, case by case', 'Wide range of ages.'],
        ['The Flats and West Side', 'Residential, west of the center', 'Siding and repainting cycles', 'Mostly older single-family houses.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Get an Estimate for a Winchester Property',
      steps: [
        { title: 'Gather photos and rough measurements', desc: 'Interior rooms, exterior elevations or kitchen layout, whichever job you have in mind.' },
        { title: 'Note the age and condition of the house', desc: 'Known repairs, previous paint types and any water issues all help a painter plan.' },
        { title: 'Submit the online form', desc: 'The form on this site is the way to request a free estimate.' },
        { title: 'Compare scope, not only totals', desc: 'Look at prep, coats and repairs included in each written estimate. Two numbers that look alike can cover very different amounts of sanding, priming and repair.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Things Worth Knowing Before Hiring Any Painter in Winchester',
      items: [
        'Ask how lead-safe practices apply if your house was built before 1978.',
        'Ask what repairs are included before paint goes on.',
        'Confirm what happens if hidden rot or plaster damage turns up.',
        'Find out how many coats are planned and what primer is used.',
        'If you live near the center, check with the town about any local review.',
        'Ask how the work will be scheduled around your household or business.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Winchester Owners',
      items: [
        { title: 'January to March: interiors and planning', text: 'Interior work, kitchens and planning for spring exterior dates.' },
        { title: 'April and May: post-thaw siding check', text: 'Inspect siding after the thaw and book exterior work once the wood dries.' },
        { title: 'June to August: main exterior months', text: 'The main exterior window, with attention to sun and humidity.' },
        { title: 'September to November: last coats of the year', text: 'A last exterior window and a good time for interiors before the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro offer in Winchester?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local detail for Winchester.',
    },
    {
      q: 'How do I request an estimate for my Winchester home?',
      a: 'Use the online form on this site. Describe the job, the age of the house and attach photos if you can.',
    },
    {
      q: 'Why does lead paint come up so often for Winchester houses?',
      a: 'Because many homes here predate 1978, and about four in ten predate 1940. Old oil paint often remains under later coats, so safe preparation matters.',
    },
    {
      q: 'Does living near the lakes change how a house should be painted?',
      a: 'Often, yes. Damp air and shaded ground keep wood wet longer, so washing, drying time and primer matter more on those streets.',
    },
    {
      q: 'Are there other towns nearby where you work?',
      a: 'Mass Painters Pro serves Massachusetts, including Cambridge, Natick and Framingham, which have their own pages on this site.',
    },
  ],
  links: [
    { label: 'Interior painting in Winchester', href: '/winchester/interior-painting', note: 'Plaster, trim and lead-safe prep in older houses.' },
    { label: 'Exterior painting in Winchester', href: '/winchester/exterior-painting', note: 'Moisture, siding and season windows.' },
    { label: 'Cabinet refinishing in Winchester', href: '/winchester/cabinet-refinishing', note: 'Kitchens from pre-war to recent.' },
    { label: 'Commercial painting in Winchester', href: '/winchester/commercial-painting', note: 'Shops and offices near the Center.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to reach us.' },
  ],
};

export const winchesterPages: LocalPage[] = [interior, exterior, cabinets, commercial];
