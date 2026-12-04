import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BEVERLY, MA.
 *
 * Sources opened for this file:
 *  - en.wikipedia.org Beverly, Massachusetts (ZIPs 01915 and 01965, land/water area, neighborhoods,
 *    harbor, Danvers and Bass rivers, Wenham Lake, islands, beaches, landmarks, routes, rail stations)
 *  - epa.gov Renovation, Repair and Painting program page (RRP rule; Massachusetts runs its own program)
 *  - lib/data.ts city entry (home ages)
 * The city site and mass.gov could not be opened, so no local historic district rule and no state lead
 * statute detail is stated as fact.
 */

const RRP_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program',
  rules: [
    'Anyone paid to disturb painted surfaces in a home, childcare facility or preschool built before 1978 must be certified, and the workers must be trained.',
    'EPA says this covers every firm, sole proprietors included.',
    'The rule generally leaves out owners working on their own pre-1978 home, but it applies when you rent all or part of that home.',
    'In a pre-1978 rental, the landlord or property management company is responsible for following the rule when work disturbs paint.',
    'EPA lists Massachusetts among the states authorized to run their own version of the program.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: RRP_INT.authority,
  sourceUrl: RRP_INT.sourceUrl,
  sourceLabel: RRP_INT.sourceLabel,
  rules: [
    'Scraping and sanding old siding, trim and window sash on a house built before 1978 is paid work that disturbs painted surfaces, so it falls under the EPA rule.',
    'EPA notes that about three-quarters of American homes built before 1978 still contain some lead-based paint.',
    'The firm must be certified and its workers trained; EPA recommends owners hire a lead-safe certified contractor.',
    'Massachusetts is one of the states EPA has authorized to operate its own program.',
  ],
};

export const beverlyProfile: CityProfile = {
  slug: 'beverly',
  county: 'Essex County',
  zips: ['01915 (Beverly)', '01965 (Prides Crossing)'],
  areas: ['Downtown Beverly', 'Beverly Farms', 'Prides Crossing', 'Beverly Cove', 'Ryal Side', 'North Beverly', 'Centerville', 'Montserrat'],
  housing:
    'Beverly counted 17,887 housing units in the 2020 census, and the site\'s city record puts typical home age in the 1920s to 1960s. Expect Victorian and early twentieth-century houses near downtown and Ryal Side, mid-century capes and ranches in the inland neighborhoods, and a handful of colonial-era houses such as the John Balch House (c. 1679).',
  ground:
    'About a third of the city\'s 22.6 square miles is water. Beverly Harbor sits at the mouth of the Danvers River, the Bass River empties into it, and the city holds a large part of Wenham Lake plus Great and Little Misery Islands and five beaches. Coastal and harbor-side houses take salt air and wind-driven spray, while inland streets deal mostly with humidity, shade and freeze-thaw.',
  landmarks: [
    'Lynch Park and Beaches (Cove)',
    'The Cabot (Cabot Street)',
    'Larcom Theatre (1912)',
    'John Balch House (c. 1679)',
    'John Cabot House (1781)',
    'Montserrat College of Art',
    'Endicott College',
    'Beverly Hospital',
    'Beverly Harbor and the Bass River',
    'Wenham Lake',
  ],
  roads: ['Route 128', 'Route 1A (Rantoul and Cabot Streets area)', 'Route 22', 'Route 127', 'Route 62', 'Route 97'],
  permits: [RRP_INT],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'beverly/interior-painting',
  title: 'Interior Painting in Beverly, MA | Mass Painters Pro',
  description:
    'Interior painters for Beverly, MA homes: plaster walls, old trim, lead-safe prep in pre-1978 houses. Request a free estimate with the online form.',
  h1: 'Interior Painting for Beverly, Massachusetts Homes',
  lede:
    'Walls, ceilings and woodwork in a city where the houses run from a 1679 first-period house to mid-century capes, so the prep changes door by door.',
  intro: [
    'A Beverly interior is rarely a clean slate. Houses near downtown and Ryal Side date from the Victorian and early twentieth-century decades, and the city\'s own housing record puts a typical home in the 1920s to 1960s. That means plaster over lath, many layers of oil-based trim paint, and rooms that were added or reshaped more than once. A paint job there is mostly a preparation job.',
    'Beverly also sits on the water. Roughly a third of the city is harbor, river, lake and marsh, and damp air finds its way indoors in basements, bathrooms and north-facing rooms. This page explains what interior painting involves in a house like yours and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Lath and Layers: What Older Beverly Walls Hide',
      paragraphs: [
        'Plaster walls in houses from the early 1900s are hard and cold to the touch, and they crack along the lines where the house has settled. A hairline crack that reappears every winter is usually movement, not a paint failure. Good preparation means widening the crack slightly, bridging it with tape or a flexible compound and priming the patch so it does not flash through the finish coat.',
        'Mid-century houses on the inland streets tend to have gypsum board over a plaster-like skim or full drywall. Those walls are easier, but nail pops, taped seams that have shrunk and old wallpaper residue show up quickly under a satin or eggshell finish. We look at the walls with a raking light before anything is quoted, because shadows reveal what flat daylight hides.',
        'Layered trim is the third issue. Door casings and baseboards in an older house can carry a thick build of paint that has softened every crisp edge. Stripping everything is rarely necessary, but sanding to a sound surface and filling chipped edges is what makes new paint look sharp rather than lumpy.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Beverly Houses and the Lead Rule',
      intro:
        'If your house was built before 1978, the first question for any paid painter is how the old paint will be handled. This is the federal rule, quoted from EPA.',
      permit: RRP_INT,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Walkthrough for a Beverly Estimate',
      intro: 'What the visit usually covers, so you can compare quotes on the same basis.',
      steps: [
        {
          title: 'Date the house and the paint',
          desc: 'Build year decides whether lead-safe work practices apply. Knowing whether the trim was ever painted with oil-based enamel also decides the primer.',
        },
        {
          title: 'Walk wall surfaces in raking light',
          desc: 'Cracks, patches, nail pops and uneven plaster are marked on the spot so the scope on paper matches the rooms you see.',
        },
        {
          title: 'Check for moisture before painting over it',
          desc: 'Stains on a ceiling below a bath, bubbling near a window or a chalky white bloom on a basement wall are moisture signs. Paint hides them for a month and they return.',
        },
        {
          title: 'Agree on the order of rooms',
          desc: 'Occupied homes are done in sequence so a bedroom or kitchen is never out of use longer than needed, with furniture moved to the room next door.',
        },
        {
          title: 'Settle sheen room by room',
          desc: 'Flat on ceilings, a washable finish in halls and kids\' rooms, semi-gloss on trim. Samples go on the wall, not just a card, and are checked at morning and evening light.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish Fits Which Room in a Coastal-Climate House',
      intro: 'Humidity near the harbor and rivers pushes some choices toward more washable finishes.',
      columns: ['Room', 'Typical finish', 'Why it suits Beverly'],
      rows: [
        ['Kitchen and bath', 'Satin or semi-gloss, mildew-resistant', 'Steam plus summer humidity from the water keeps these walls damp longer than inland homes.'],
        ['Living and dining rooms', 'Eggshell', 'Hides plaster waviness better than glossier sheens and cleans acceptably.'],
        ['Ceilings', 'Flat', 'Hides roller marks and the unevenness of old patched plaster.'],
        ['Trim and doors', 'Semi-gloss or satin enamel', 'Stands up to hands and cleaning on casings with deep profiles.'],
        ['Basements and mudrooms', 'Masonry-rated primer, then washable coat', 'Concrete and stone foundations here sweat; a breathable primer is needed first.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Beverly Houses and What Each Needs',
      intro: 'Four housing types you will see across the city and the interior issue that comes with each.',
      items: [
        {
          title: 'Victorian and early-1900s houses near downtown',
          text: 'Tall ceilings, picture rails and deep casings mean more cutting-in and more scaffold time. Plaster patching dominates the prep.',
        },
        {
          title: 'Mid-century capes and ranches',
          text: 'Low ceilings and many small rooms. Painting is quick per room, but closets, hall stairs and older ceiling paint add up.',
        },
        {
          title: 'Beverly Farms and Prides Crossing homes',
          text: 'Larger, often older houses on the water side, where wood paneling, built-ins and high-ceiling stair halls are common.',
        },
        {
          title: 'Condos and apartments near the commuter rail',
          text: 'Association rules on work hours and elevators matter, and a single shared wall may need matching an existing color exactly.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the Painters Arrive',
      intro: 'A short list to make the first day productive.',
      items: [
        'Choose colors from samples tried on two walls, and look at them in the evening too.',
        'Clear wall hangings, curtain rods and anything breakable from the rooms being painted.',
        'Tell the contractor if anyone in the house is pregnant, has a young child, or a respiratory condition.',
        'Point out leaks, past water stains and any wall that feels damp.',
        'Ask in writing what primer goes on stained plaster and bare wood.',
        'Confirm how much of the house stays usable each day.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Beverly house was built in the 1940s. Do I need to worry about lead before painting inside?',
      a: 'Possibly. Homes built before 1978 may contain lead-based paint, and EPA says about three-quarters of them still do somewhere. If a contractor is paid to sand or scrape old paint, the firm must be certified and its workers trained. Ask to see how dust will be contained and cleaned.',
    },
    {
      q: 'Why does the paint on my plaster ceiling peel in the bathroom?',
      a: 'Usually moisture and an unsuitable earlier coat. Steam from showers lifts paint that was applied over an unprimed or glossy surface. A fix typically means removing loose film, priming with a stain-blocking primer and using a bathroom-rated finish plus adequate ventilation.',
    },
    {
      q: 'How do I pick a white that works in a dark north-facing room?',
      a: 'Test several whites on the wall itself, because north light makes cool whites look gray. Warmer undertones often read cleaner in those rooms. View the samples at several times of day before committing.',
    },
    {
      q: 'Can rooms be painted while we are living in the house?',
      a: 'Yes, most interior work happens in occupied homes. Painting room by room, with furniture shifted and ventilation planned, keeps daily life workable. Ask for the sequence upfront so you know which rooms are unavailable and when.',
    },
    {
      q: 'Do I need to remove the old wallpaper first in my Ryal Side house?',
      a: 'Painting directly over wallpaper often fails because seams lift and moisture from the paint loosens the glue. Removal, washing off residue and priming is the dependable route, and you may find plaster damage underneath that needs patching.',
    },
    {
      q: 'What sheen hides imperfections in old walls best?',
      a: 'Flat and matte finishes diffuse light and hide waviness. Eggshell is a compromise when the room needs light cleaning. Glossier finishes highlight every ripple, so they suit trim, not wavy plaster.',
    },
  ],
  links: [
    { label: 'Exterior painting in Beverly', href: '/beverly/exterior-painting', note: 'Harbor air, siding and trim outside the same house.' },
    { label: 'Cabinet refinishing in Beverly', href: '/beverly/cabinet-refinishing', note: 'Kitchen work that often pairs with new wall color.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'General background on prep and products.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What owners of pre-1978 houses should know.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'beverly/exterior-painting',
  title: 'Exterior House Painting in Beverly, MA Coastal Homes',
  description:
    'Exterior painting for Beverly, MA houses: salt air near the harbor, shaded wood siding, trim rot repair and season windows. Free estimate by form.',
  h1: 'Exterior House Painting in Beverly, Massachusetts',
  lede:
    'A third of Beverly is water, and your paint feels it: spray off the harbor, humidity off the Bass River and hard freezes in between.',
  intro: [
    'Few Massachusetts cities put as many houses next to open water. Beverly Harbor sits at the mouth of the Danvers River, the Bass River runs into it, and the city\'s shoreline includes five beaches, two islands and a big piece of Wenham Lake. Houses in Beverly Cove, Beverly Farms and Prides Crossing live with wind-driven salt, while those in North Beverly and Centerville see more shade and mildew than spray.',
    'That split is the starting point of this page: exposure decides how an exterior is prepared, which coating is chosen and how often it needs attention. Below is how to read your own house, and what a thorough exterior estimate covers.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Salt, Damp and Frost Do to Paint Here',
      intro: 'Three forces, three kinds of failure you can spot from the sidewalk.',
      items: [
        {
          title: 'Salt and wind on the harbor side',
          text: 'Salt deposits hold moisture against the surface and speed up corrosion on nails and railings. Paint on south and east faces near the water often chalks and fades first.',
        },
        {
          title: 'Humidity and shade inland',
          text: 'Streets under old trees stay damp. Look for green or black mildew on north walls and for peeling that starts at lower clapboards.',
        },
        {
          title: 'Freeze-thaw on every house',
          text: 'Water that enters a hairline gap freezes, widens it and lifts the paint around it. Sills, door bottoms and window heads are the usual victims.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting a North Shore House',
      intro: 'Dates shift every year; temperatures and dryness matter more than the month.',
      items: [
        { title: 'Beverly in late May and June', text: 'Surfaces have dried from winter. Repair rot, wash mildew and prime bare wood before the humid months start.' },
        { title: 'July and August on the water', text: 'Long days, but dew and sea fog can slow drying on the water side. Schedule shaded walls for afternoon and sunny walls for morning.' },
        { title: 'Dry weeks before the first frost', text: 'Often the best stretch: lower humidity and mild nights. Booking tends to fill, so ask early.' },
        { title: 'January through March', text: 'Exterior work mostly pauses; this is the time for estimates, color choices and interior projects.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Beverly House',
      intro: 'Exterior prep is the stage where lead rules matter most, because sanding and scraping create the dust. This is what EPA states.',
      permit: RRP_EXT,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Beverly and How Each Is Painted',
      columns: ['Siding', 'Where you see it', 'What the repaint involves'],
      rows: [
        ['Wood clapboard', 'Victorian and colonial-style houses near downtown and Ryal Side', 'Scrape loose paint, replace split boards, caulk joints, prime bare wood, two finish coats.'],
        ['Cedar shingles', 'Shore houses in Beverly Farms and Prides Crossing', 'Gentle wash, spot prime or stain; avoid sealing shingles so tightly that they cannot dry.'],
        ['Aluminum or vinyl', 'Mid-century capes and ranches', 'Cleaning and a specialty coating on aluminum; vinyl needs light-reflective colors only.'],
        ['Trim and fascia', 'Every style', 'Most common site of rot; carpentry repairs come before paint.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on Salt-Exposed Walls',
      steps: [
        { title: 'Rinse the salt off', desc: 'A low-pressure wash with a mildew treatment where needed. Salt left on the surface weakens adhesion of any coating.' },
        { title: 'Probe wood for soft spots', desc: 'Awl or screwdriver on sills, corners and under windows. Soft areas are repaired or replaced before paint.' },
        { title: 'Scrape and feather edges', desc: 'Only loose paint comes off; the sound edge is sanded smooth so no ridges telegraph through the new coat.' },
        { title: 'Spot prime and caulk', desc: 'Bare wood gets primer first; joints that move get flexible exterior caulk, not rigid filler.' },
        { title: 'Apply two finish coats', desc: 'Back-brushed on wood so the paint works into the grain. Wait for dry weather, and for surfaces to be dry in the morning.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Questions Beverly Owners Should Ask About Historic Houses',
      paragraphs: [
        'Beverly has houses dating back to the late seventeenth century, including the John Balch House (c. 1679) and the John Cabot House (1781). If yours is old, check with the city\'s planning office whether it lies in a local historic district or carries a preservation restriction. We have not verified Beverly\'s district rules, so do not assume that color changes are or are not reviewed. Massachusetts guidance notes that many local districts exempt paint color, while some regulate it.',
        'Even outside any district, matching the period of an old house pays off: narrow clapboard exposure, wide corner boards and proper window trim details all affect how paint wears and how the house reads from the street.',
        'Ask any contractor which parts of your house will be repaired, not only painted, and request that rot repair be listed as a separate line.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check Your House Before Calling It Done',
      items: [
        'Walk the perimeter and photograph peeling areas for the estimate.',
        'Press on sills and trim with a screwdriver to find soft wood.',
        'Trim shrubs back at least a foot from the walls so they dry faster.',
        'Note which wall faces the water; it usually weathers fastest.',
        'Confirm in writing how many coats and what primer are included.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near Beverly Harbor need repainting?',
      a: 'There is no single interval. Exposed, south-facing walls near salt water tend to wear sooner than shaded inland walls, and the quality of preparation matters as much as the paint. Inspect annually and touch up trouble spots early.',
    },
    {
      q: 'Is it okay to paint cedar shingles in Beverly Farms?',
      a: 'Many owners leave them to weather or use a semi-transparent stain, since solid paint can trap moisture. If the shingles are already painted, the surface needs a careful wash and a breathable coating.',
    },
    {
      q: 'Why does mildew keep coming back on the north side of my house?',
      a: 'Shade, tree cover and humidity from nearby water prevent the wall from drying. Cleaning, a mildew-resistant finish and trimming back vegetation slow it, but it may recur.',
    },
    {
      q: 'Can you paint over peeling paint without scraping?',
      a: 'It rarely lasts. New paint follows the failing layer underneath and peels with it. Removing loose film and priming bare spots is the dependable way to get long wear.',
    },
    {
      q: 'What temperature is too cold to paint outside?',
      a: 'Check the label of the specific product; many acrylic paints need surface and air temperatures above roughly 35 to 50 degrees Fahrenheit and dry weather for the first day. Evening dips matter as well as daytime highs.',
    },
    {
      q: 'Does the city need to approve my exterior color?',
      a: 'Only if the property sits in a regulated district or has a preservation restriction. Ask the city planning office before choosing colors if your house is old or close to downtown.',
    },
  ],
  links: [
    { label: 'Interior painting in Beverly', href: '/beverly/interior-painting', note: 'Indoor prep for plaster and trim.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product choices for freeze-thaw and humidity.' },
    { label: 'Exterior painting in Salem', href: '/salem/exterior-painting', note: 'The neighboring harbor city across the river.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share photos and addresses through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'beverly/cabinet-refinishing',
  title: 'Cabinet Refinishing in Beverly, MA Kitchens',
  description:
    'Kitchen cabinet refinishing for Beverly, MA homes: older wood boxes, degreasing, brushed or sprayed finishes, and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Beverly, Massachusetts',
  lede:
    'Sound cabinet boxes from the 1950s through the 1990s can look new again, if the finish is chosen and applied for the kitchen they live in.',
  intro: [
    'In Beverly, many kitchens belong to houses from the 1920s to the 1960s that were updated once or twice since. The result is a mix: solid wood cabinets from a mid-century remodel, a 1980s oak set, or a builder\'s laminate and particleboard arrangement in a condo. Each calls for a different decision.',
    'This page looks at kitchens in the city\'s typical homes and at the decision that matters most: whether to refinish what is there or replace it. It also explains how the finish itself is prepared, because adhesion in a steamy, greasy room is where many refinishes succeed or fail.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Decision Table for Beverly Kitchens',
      intro: 'The right answer depends on the boxes and the layout, not the door style.',
      columns: ['Situation', 'Lean toward', 'Reason'],
      rows: [
        ['Solid wood boxes, sound joints, layout you like', 'Refinish', 'The expensive part, the structure, is intact and only the surface is dated.'],
        ['Water-damaged sink base or swollen particleboard', 'Replace that unit', 'Paint cannot restore crumbling substrate.'],
        ['Layout that blocks the work triangle or lacks counter space', 'Replace', 'A new finish will not fix how the room functions.'],
        ['Oak with heavy grain and dated panels', 'Refinish with a filler step', 'Grain can be filled, or accepted as texture.'],
        ['Thermofoil or laminate doors peeling', 'Replace doors or boxes', 'Plastic skins are poor paint substrates.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Anatomy of a Brushed or Sprayed Cabinet Finish',
      steps: [
        { title: 'Remove doors and hardware', desc: 'Doors and drawer fronts are numbered, taken off and finished flat, while frames are masked in place.' },
        { title: 'Degrease completely', desc: 'Cooking residue is invisible and defeats adhesion. Areas around the range and hood get repeated cleaning.' },
        { title: 'Sand and repair', desc: 'Scuff the old finish, fill dents and holes, and decide how to treat open grain.' },
        { title: 'Prime with a bonding coat', desc: 'A primer made for slick or previously finished surfaces locks everything down and blocks wood tannin stains.' },
        { title: 'Apply durable topcoats', desc: 'Two coats of a hard-curing cabinet enamel, with light sanding between coats. Doors then rest until the finish hardens.' },
        { title: 'Reinstall and adjust', desc: 'Hinges are tuned, bumpers added and hardware replaced or filled and redrilled if you change the pulls.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchens You Find in Beverly and Their Typical Quirks',
      items: [
        { title: 'Narrow galley kitchens in older houses', text: 'Little counter space and tight doors. Door swing and light color choices matter more here than anywhere.' },
        { title: 'Mid-century ranch kitchens', text: 'Flat-panel birch or maple boxes, often well built. Good refinishing candidates.' },
        { title: '1980s-90s oak kitchens', text: 'Pronounced grain and raised panels; refinishing changes the look sharply when the grain is filled.' },
        { title: 'Small condo kitchens near the depot', text: 'Small and often particleboard. Check substrate condition before committing.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Humidity Near the Water Matters for Cabinets',
      paragraphs: [
        'Wood moves with seasons. In a city where harbor, river and lake air raises summer humidity, door panels swell and shrink, and a rigid, thick coating can crack at the panel edges. A good finish system allows for that, and the prep lists above are not optional extras.',
        'Kitchens near the range and sink collect steam and grease at the same time. Choose a finish rated for wipe-down cleaning, and run the hood fan while cooking so the film stays intact.',
        'If your kitchen is in a house built before 1978, remember that sanding old cabinet finishes is paid work that disturbs paint. EPA\'s rule on that is covered in our interior page for Beverly; you can also read it in the lead-paint article below.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When in the Year Cabinet Work Fits Best',
      intro: 'Finishes cure slower in cold or damp rooms, so timing helps.',
      items: [
        { title: 'Dry stretches of spring', text: 'Doors can be finished in a heated, ventilated space and cure at a steady pace.' },
        { title: 'Humid midsummer weeks', text: 'Damp air near the water slows curing, so doors stay off the frames longer.' },
        { title: 'Before holiday cooking', text: 'Many households want the kitchen back before November, so book ahead of that season.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions That Separate a Careful Refinish from a Quick One',
      items: [
        'Are doors removed and finished off the frame?',
        'What primer is used, and is it rated for slick surfaces?',
        'How many topcoats, and what is the cure time before hanging doors?',
        'Is the finish sprayed or brushed, and what does each leave?',
        'What will you do about open oak grain?',
        'Where will the doors be stored while drying?',
        'What happens if hinges or hardware need replacing?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my 1960s Beverly kitchen cabinets be refinished?',
      a: 'Often yes. Solid wood boxes from that era are usually well built, and the finish is the dated part. A hands-on check of joints, hinges and any water damage tells you whether to refinish.',
    },
    {
      q: 'How long are kitchen cabinets out of service during refinishing?',
      a: 'It depends on the scope, but expect doors and drawer fronts to be off for several days while coats dry and cure. Ask for a schedule and for how the kitchen will function in the meantime.',
    },
    {
      q: 'Do refinished kitchen cabinets in a busy Beverly household hold up to chipping?',
      a: 'Any finish can chip at edges and near handles. Proper degreasing, bonding primer and a hard-curing topcoat reduce the risk. Gentle cleaners help keep it intact.',
    },
    {
      q: 'Can you change oak grain to look smooth?',
      a: 'Yes, with grain filler applied before priming. It takes extra steps, and some owners prefer to keep a visible grain under a painted finish.',
    },
    {
      q: 'Is it worth refinishing laminate or thermofoil?',
      a: 'Usually not. Those surfaces lift at edges and tend to peel under paint. Replacing the doors is generally more durable.',
    },
    {
      q: 'Should I choose white for a small kitchen?',
      a: 'Light colors reflect light and make tight rooms feel larger, but they show grease more. Soft off-whites and warm grays are common compromises. Test a painted door in place first.',
    },
  ],
  links: [
    { label: 'Interior painting in Beverly', href: '/beverly/interior-painting', note: 'Wall color to match the new cabinets.' },
    { label: 'Painting vs replacing kitchen cabinets', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A broader look at cost and durability trade-offs.' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'How sheen affects cleaning and look.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send kitchen photos with the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'beverly/commercial-painting',
  title: 'Commercial Painting in Beverly, MA for Local Businesses',
  description:
    'Commercial painting in Beverly, MA: downtown storefronts, offices, clinics and light-industrial space, planned around open hours. Free estimate by form.',
  h1: 'Commercial Painting for Beverly, Massachusetts Businesses',
  lede:
    'From Cabot Street storefronts to offices and light-industrial buildings, work scheduled around how the space is actually used.',
  intro: [
    'Beverly\'s commercial mix is wider than most North Shore cities. Downtown around Cabot Street and the Beverly Depot has storefronts, restaurants and a historic theater scene that includes The Cabot and the Larcom Theatre. Beyond that, Route 128 and Route 1A carry offices, medical buildings and employers such as Beverly Hospital, Endicott College and Axcelis Technologies.',
    'Each building type puts different constraints on a painting contractor. A restaurant has hours that cannot be lost, a clinic has infection-control rules, and a landlord with several tenants has lease clauses about finishes. This page covers those questions, not a generic checklist.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types Around Beverly and the Painting Each Needs',
      items: [
        { title: 'Cabot Street and downtown shopfronts', text: 'Exterior trim, signage areas and doors take daily weather and foot traffic. Work is often done on early mornings or in off-hours.' },
        { title: 'Beverly restaurant floors and hood walls', text: 'Washable finishes and kitchens that must pass inspection. Painting around hood systems and grease takes extra cleaning.' },
        { title: 'Offices and medical suites', text: 'Quiet, low-odor products and a plan for after-hours work so appointments continue.' },
        { title: 'Light-industrial and warehouse space', text: 'Large walls, floors and steel. Surface prep for existing coatings drives the work.' },
        { title: 'Multi-tenant and residential-over-retail', text: 'Common hallways and stairs, with notice to tenants and attention to fire-rated doors.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around an Occupied Building',
      intro: 'Sequence matters more than speed when the doors stay open for customers.',
      steps: [
        { title: 'Map the busy hours', desc: 'Find when foot traffic, deliveries and meetings peak, and keep the heaviest work outside that window.' },
        { title: 'Divide the space into zones', desc: 'Painting zone by zone lets the rest of the business run, with signs and barriers marking the finished area.' },
        { title: 'Choose low-odor products where needed', desc: 'Medical, food and office users generally want low-VOC coatings so air quality is acceptable the next morning.' },
        { title: 'Protect fixtures and inventory', desc: 'Merchandise, equipment and floors are covered or moved before any sanding or priming.' },
        { title: 'Sign off before the doors open', desc: 'Walk the finished zone with the manager, list touch-ups and complete them before the next business day.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Commercial Coatings Compared by Use',
      columns: ['Surface', 'Usual coating', 'Consider'],
      rows: [
        ['Interior walls in offices', 'Acrylic eggshell', 'Scuff resistance and ability to touch up.'],
        ['Restaurant and bath walls', 'Semi-gloss or scrubbable satin', 'Frequent washing and humidity.'],
        ['Exterior storefront trim', 'Exterior acrylic enamel', 'Coastal humidity and daily wear.'],
        ['Metal doors and rails', 'Direct-to-metal or rust-inhibiting enamel', 'Rust on salt-exposed buildings.'],
        ['Warehouse floors', 'Epoxy or urethane floor coating', 'Forklift traffic and moisture in the slab.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Downtown Beverly Property Owners Should Check First',
      paragraphs: [
        'If your building is old, in or near the Cabot Street area, confirm with the city whether it is in a local historic district or is subject to a preservation restriction, because that can govern exterior changes. We have not verified Beverly\'s specific district rules.',
        'Ask your landlord or lease about exterior color, signage and finishes. Many leases reserve those decisions to the owner, and a repaint that ignores them can mean repainting again.',
        'Look at the building envelope as well: flaking paint around gutters, peeling storefront windows and rust staining on steel lintels often point to water issues that paint alone will not solve.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Through the Business Year',
      items: [
        { title: 'Post-holiday lull', text: 'Retail and restaurants may have quieter weeks after the holidays, a natural window for interior work.' },
        { title: 'Before beach season', text: 'Exterior work resumes as temperatures stabilize; storefronts are often refreshed before the summer visitor season.' },
        { title: 'Visitor weekends', text: 'Tourism and beach traffic bring busy weekends; plan exterior work for weekdays.' },
        { title: 'Pre-frost weeks', text: 'Often ideal for exteriors before frost; interiors can be done before the holiday rush.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Information to Bring to a Commercial Estimate',
      items: [
        'Square footage and ceiling height of each zone.',
        'Business hours and any days when work cannot occur.',
        'Existing finishes, if known, and areas with damage.',
        'Lease or landlord requirements about color and materials.',
        'Any inspection, health or safety rules for the space.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Cabot Street shop stay open while it is being painted?',
      a: 'Often yes, with zoning of the space and off-hours work. The right plan depends on the layout and on how much dust and odor your customers will tolerate. Discuss it at the walkthrough.',
    },
    {
      q: 'Does a restaurant need special paint?',
      a: 'Kitchens and dining rooms benefit from washable, moisture-resistant finishes. Check with your inspector or health department on any requirements for food areas.',
    },
    {
      q: 'Who decides the color on a leased space in Beverly?',
      a: 'Check the lease. Many landlords require approval or reserve exterior colors, and some require returning interior walls to a neutral color at move-out.',
    },
    {
      q: 'What are the quiet-hour options for offices and clinics?',
      a: 'Evenings, weekends and early mornings, using low-odor coatings so the space is usable at opening time. The exact window is agreed at the estimate.',
    },
    {
      q: 'How do I get a commercial estimate on a large warehouse?',
      a: 'Send dimensions, photos and a description of existing finishes through the contact form. Big spaces are usually quoted after a site visit, since access and surface condition vary.',
    },
    {
      q: 'Will repainting storefront trim stop rot?',
      a: 'Paint protects sound wood but cannot repair rot. Soft areas should be repaired or replaced first, then primed and painted.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning guidance for business owners.' },
    { label: 'Exterior painting in Beverly', href: '/beverly/exterior-painting', note: 'Weather and salt exposure outside.' },
    { label: 'Commercial painting in Salem', href: '/salem/commercial-painting', note: 'Neighboring harbor-city downtown.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your space through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const beverlyPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const beverlyHub: LocalPage = {
  key: 'beverly',
  title: 'Painting Contractor in Beverly, MA | Mass Painters Pro',
  description:
    'Painting in Beverly, MA: interior, exterior, cabinet refinishing and commercial work, shaped by harbor air, older houses and downtown buildings.',
  h1: 'Painting in Beverly, Massachusetts',
  lede:
    'A coastal city of villages, from Beverly Farms to North Beverly, where the water and the age of the housing both shape every paint job.',
  intro: [
    'Beverly has more shoreline than most cities its size. The 2020 census counted 42,670 residents, and roughly a third of the city\'s 22.6 square miles is water. There are two ZIP codes, 01915 and 01965, and neighborhoods with distinct personalities: Beverly Farms and Prides Crossing along the shore, Beverly Cove with Lynch Park, Ryal Side and Montserrat near the rail line, and North Beverly and Centerville inland.',
    'Painting here is shaped by those differences. This page is a map of how the four services we offer apply in Beverly, with links to a page for each. Use it to decide where to start.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Painting Work, Four Beverly Pages',
      items: [
        { title: 'Beverly rooms, walls and woodwork', text: 'Plaster, layered trim and moisture in older rooms. The interior page covers prep and lead-safe questions for pre-1978 homes.' },
        { title: 'Beverly siding, trim and shoreline exposure', text: 'Salt, humidity and freeze-thaw, siding types and the best seasons. See the exterior page.' },
        { title: 'Beverly kitchen boxes and doors', text: 'Refinish or replace for the kitchens common in Beverly homes. See the cabinet page.' },
        { title: 'Shops, offices and clinics', text: 'Work scheduled around business hours in downtown and along the main roads. See the commercial page.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A City Built Around Water, Rail and Old Streets',
      paragraphs: [
        'Beverly Harbor lies at the mouth of the Danvers River, and the Bass River flows into the Danvers inside city limits. Wenham Lake is partly in Beverly, and Great and Little Misery Islands belong to the city too. That much water explains the salty, damp air that painters and homeowners deal with.',
        'Route 128 crosses the city, Route 1A runs through downtown, and the Newburyport/Rockport commuter rail line stops at Beverly Depot, North Beverly, Montserrat and Beverly Farms. Houses and businesses cluster along these lines, and so do the oldest buildings.',
        'The city\'s past is visible in its buildings, from the John Balch House of about 1679 to the Larcom Theatre of 1912. Owners of old buildings should expect older materials under the paint, which is why preparation takes up so much of any estimate.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Neighborhood Snapshot for Painting Questions',
      columns: ['Area', 'Typical concern', 'Page to read'],
      rows: [
        ['Beverly Farms and Prides Crossing', 'Shingles, salt spray, larger older homes', 'Exterior'],
        ['Beverly Cove', 'Wind and spray near Lynch Park and the harbor', 'Exterior'],
        ['Downtown and Ryal Side', 'Plaster, layered trim, storefronts', 'Interior or commercial'],
        ['North Beverly and Centerville', 'Mid-century capes, shade and mildew', 'Exterior and cabinets'],
        ['Condos near the depot', 'Association rules, small kitchens', 'Interior and cabinets'],
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead Rule for Pre-1978 Beverly Property',
      intro: 'A large share of Beverly\'s housing stock predates 1978. This is the rule that applies to hired painting work.',
      permit: {
        authority: RRP_INT.authority,
        sourceUrl: RRP_INT.sourceUrl,
        sourceLabel: RRP_INT.sourceLabel,
        rules: [
          'A build date before 1978 is the trigger for hired work that disturbs painted surfaces.',
          'The rule also applies to childcare facilities and preschools in such buildings.',
          'Owners working on their own homes are generally exempt, unless part of the property is rented.',
        ],
      },
    },
    {
      kind: 'steps',
      heading: 'Getting a Beverly Painting Estimate Started',
      steps: [
        { title: 'Pick the service page closest to your job', desc: 'Each page lists the details a contractor needs for that job type.' },
        { title: 'Gather the basics', desc: 'Address, year built if known, rooms or surfaces involved and any problems you have noticed.' },
        { title: 'Submit the online form', desc: 'The online form is the way to request a free estimate; the site works through the form and chat.' },
        { title: 'Compare scopes, not only totals', desc: 'Prep, primer, coats and repairs should be itemized so quotes can be compared fairly.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Beverly-Specific Things to Ask Any Painter',
      items: [
        'How will you handle old paint if my house was built before 1978?',
        'What do you do about salt and mildew before painting outside?',
        'Is my property in a local historic district, and who confirms that?',
        'How will you protect my floors, furniture or inventory?',
        'What is included in the repair line items?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Where in Beverly does paint wear out fastest?',
      a: 'Usually on wind-exposed faces near the water, such as Beverly Cove and the shore side of Beverly Farms, where salt and spray accelerate chalking and peeling.',
    },
    {
      q: 'Do you cover Beverly Farms and Prides Crossing as well as downtown?',
      a: 'Mass Painters Pro serves Massachusetts and requests come through the online form. Mention your neighborhood in the message so the right details can be gathered.',
    },
    {
      q: 'How do I know if my Beverly house is in a historic district?',
      a: 'Ask the city\'s planning office or historic commission. Owners of very old houses should check before choosing exterior colors or replacing materials.',
    },
    {
      q: 'Are there lead concerns for Beverly houses built in the 1950s?',
      a: 'Any house built before 1978 may have lead-based paint. Hired work that disturbs painted surfaces should be done by a certified firm with trained workers.',
    },
    {
      q: 'Which service should I do first, inside or outside?',
      a: 'Exterior repairs that stop water getting in usually come first, since moisture damages interiors. Then interior and cabinet work can follow in colder months.',
    },
    {
      q: 'What can I send to speed up an estimate?',
      a: 'Photos of the problem areas, rough measurements and the year built. The contact form accepts a description of the job.',
    },
  ],
  links: [
    { label: 'Interior painting in Beverly', href: '/beverly/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Beverly', href: '/beverly/exterior-painting', note: 'Salt, damp and frost on siding.' },
    { label: 'Cabinet refinishing in Beverly', href: '/beverly/cabinet-refinishing', note: 'Refinish or replace for older kitchens.' },
    { label: 'Commercial painting in Beverly', href: '/beverly/commercial-painting', note: 'Downtown and highway-corridor businesses.' },
    { label: 'Painting in Salem', href: '/salem', note: 'The harbor city across the Danvers River.' },
  ],
};
