import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * NATICK, MA.
 *
 * Sources opened for this town:
 *  - EPA Renovation, Repair and Painting program page (epa.gov/lead/renovation-repair-and-painting-program):
 *    pre-1978 rule, Massachusetts listed as an authorized state program.
 *  - Wikipedia "Natick, Massachusetts" (area, water share, elevation, ZIP, village and neighborhood
 *    descriptions, build eras of named subdivisions, Natick Center Cultural District, Route 135 corridor).
 *  - Natick Comprehensive Master Plan, Chapter 6 (natickma.gov), via search result: local historic districts
 *    in the South Natick / John Eliot area. Not used as a permit fact because the district rules were not opened.
 */

const LEAD_SAFE: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'Anyone paid to do work that disturbs painted surfaces in a home built before 1978 must be certified in lead-safe work practices, and that includes sole proprietors.',
    'EPA says about three-quarters of U.S. homes built before 1978 still contain some lead-based paint, and that peeling or worn paint on doors and window sills is where chips and dust form.',
    'The federal rule generally does not cover homeowners working on their own pre-1978 house, but it does cover landlords, anyone who rents out part of the home and house flippers.',
    'Massachusetts is on EPA’s list of states authorized to run their own version of the program, so the state agency, not EPA directly, handles it here.',
  ],
};

export const natickProfile: CityProfile = {
  slug: 'natick',
  county: 'Middlesex County',
  zips: ['01760'],
  areas: [
    'Natick Center',
    'South Natick',
    'West Natick',
    'East Natick',
    'Wethersfield',
    'Little South (Cottage Street)',
    'Sherwood and Pelham',
    'Jennings Pond area',
  ],
  housing:
    'Natick mixes eras more than most MetroWest towns. Eliot Street along the Charles River in South Natick holds some of the oldest houses in town. The post-war boom shows in West Natick (Westfield, Pelham and Sherwood subdivisions, plus a 1948 colonial neighborhood with Robin Hood street names), in the 1950s Campanelli-style slab ranches of Wethersfield north of Route 9, and in the small 1950s capes around Oak Street and Cottage Street. Dense condominium and apartment clusters sit along Route 135 in West Natick near the commuter rail station. Many of the small capes have been enlarged or replaced by much larger homes.',
  ground:
    'About 7 percent of Natick’s 16 square miles is water, mainly Lake Cochituate and Dug Pond, with the Charles River forming the southern edge and Jennings Pond near East Natick. Town elevation is around 181 feet. Paint here deals with lakeside and river-bottom humidity, shaded north walls under mature trees, and the full New England freeze-thaw cycle.',
  landmarks: [
    'Lake Cochituate',
    'Dug Pond',
    'Jennings Pond',
    'Charles River',
    'Natick Common and Natick Center Cultural District (state-designated in 2012)',
    'Morse Institute Library',
    'Natick Mall',
    'Sherwood Plaza',
    'Cochituate Aqueduct Trail',
  ],
  roads: ['Route 9 (Worcester Street)', 'Route 27', 'Route 135 (Central Street)', 'Route 16', 'Oak Street', 'Eliot Street', 'Speen Street'],
  permits: [LEAD_SAFE],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'natick/interior-painting',
  title: 'Interior Painting in Natick, MA: Capes to Colonials',
  description:
    'Interior painting in Natick MA for 1950s capes, slab ranches and South Natick antiques: lead-safe prep, trim repair and room-by-room planning.',
  h1: 'Interior Painting for Natick Homes',
  lede:
    'Walls, ceilings and trim in a town where a 1950s cape, a Wethersfield ranch and a house on Eliot Street can be separated by a few miles and two centuries.',
  intro: [
    'Ask ten Natick homeowners what the inside of their house looks like and you get ten different answers, because the town was built in layers. South Natick, along the Charles River, has houses that go back a very long way. West Natick filled in after the war, with colonials from about 1948 and the Westfield, Pelham and Sherwood subdivisions. North of Route 9, Wethersfield is a 1950s neighborhood of slab ranches. Around Oak and Cottage Streets sit small capes, and many of those have been enlarged with additions that never quite matched the original rooms.',
    'That mix is what makes interior painting here a planning job as much as a brushing job. A repaint can mean skim-coating plaster in an old farmhouse, bridging a seam between a 1950s room and a 2010s addition, or sealing stained ceilings in a ranch with a flat roof section. The notes below are written for people who live in those houses.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Each Natick House Era Does to a Wall',
      intro: 'The surface you are painting changes with the decade, and so does the prep.',
      items: [
        {
          title: 'Plaster over lath in the oldest houses',
          text: 'Eliot Street and parts of Natick Center have plaster walls that move seasonally. Hairline cracks reopen every winter when the heat comes on, so the repair has to flex a little or the line returns by spring.',
        },
        {
          title: 'Early 1950s capes off Cottage and Oak Streets',
          text: 'Small rooms, low ceilings and several layers of paint on the trim. The trim often needs more work than the walls, because decades of coats have softened every crisp edge.',
        },
        {
          title: 'Wethersfield slab ranches',
          text: 'Built without basements, they hold moisture differently. Closets on exterior walls and rooms near the slab edge can show stains or peeling that a simple repaint will not hold.',
        },
        {
          title: 'Additions bolted onto small capes',
          text: 'New drywall meets old plaster, and the two take paint differently. Without proper priming at the joint, a faint ghost line shows in raking afternoon light.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting Inside a Pre-1978 Natick Home: the Federal Lead Rule',
      intro:
        'Most of Natick’s housing predates 1978, so this is not a rare edge case here. It is the default assumption for a paint job.',
      permit: LEAD_SAFE,
    },
    {
      kind: 'steps',
      heading: 'Room-Painting Sequence, from Walkthrough to Touch-Up',
      intro: 'A reasonable sequence, whoever you hire. Use it to read an estimate.',
      steps: [
        {
          title: 'Walk the rooms in daylight',
          desc: 'A bidder should look at each wall in the natural light it actually gets. Raking light from a west window shows dents and patches that a ceiling fixture hides.',
        },
        {
          title: 'Decide what gets repaired, not just painted',
          desc: 'Loose plaster, nail pops, open miters and failed caulk at tubs are listed separately, so you know what is repair and what is paint.',
        },
        {
          title: 'Protect before anything is sanded',
          desc: 'Floors, furniture and vents are covered first. In a pre-1978 house, that step also covers the lead-safe containment described above.',
        },
        {
          title: 'Prime where the surface changed',
          desc: 'Patches, bare wood, stain spots and the seam between an old room and a new addition get primer before color. Skipping this is what causes patchy sheen.',
        },
        {
          title: 'Cut in, roll and check from the doorway',
          desc: 'Ceilings first, then walls, then trim. A second person checking from the doorway catches roller marks while the paint is still workable.',
        },
        {
          title: 'Walk through with the lights on and off',
          desc: 'Touch-ups are marked with tape and handled before the last day, not after the room is back in use.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Natick Rooms That Work Hard',
      intro: 'Sheen is the most underrated decision in an interior repaint.',
      columns: ['Room', 'Typical finish', 'Why', 'Watch out for'],
      rows: [
        ['Kitchen and mudroom off the garage', 'Satin or semi-gloss on trim', 'Wipes clean after wet boots and cooking splatter.', 'High sheen magnifies every patch on a wall that was never skim-coated.'],
        ['Bedrooms in a small cape', 'Matte or eggshell walls', 'Hides slightly wavy plaster and soft light.', 'Matte marks easily near beds and desks if kids are in the room.'],
        ['Bathrooms near a pond-side or damp basement wall', 'Satin with mildew-resistant primer', 'Resists steam and survives frequent cleaning.', 'Poor exhaust fans undo any paint, so address ventilation first.'],
        ['Stairwells and hallways', 'Eggshell or satin', 'Takes scuffs and handprints better than flat.', 'Tall walls need real scaffolding or ladders set properly, a safety question for a bidder.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Trim, Doors and the Details That Age a Natick Interior',
      paragraphs: [
        'In houses from the 1940s and 1950s, original trim has been painted so many times that profiles round over and doors stick. Stripping every piece is rarely worth it, but sanding back to sound paint, filling cracks and caulking gaps changes the way a room looks more than a new wall color does.',
        'In houses with additions, the question is whether the old and new trim should match. Sometimes the answer is to repaint both in one color so the join disappears. Sometimes the original casing stays distinct on purpose. Discuss it before a painter sands, because it is hard to undo.',
        'Window sills deserve particular attention in pre-1978 rooms. The EPA page above singles out friction surfaces like doors and sills as where lead dust forms, and these are the same places paint peels first. Treat them as their own line on the estimate.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick a Painter for a Natick Interior',
      items: [
        'Was your house built before 1978, and has the bidder said how they will handle that on your job?',
        'Is the estimate written room by room, with ceilings, walls and trim shown as separate items?',
        'Who will move and cover furniture, and who is responsible if something gets marked?',
        'How will an addition seam or a patched plaster wall be primed before color?',
        'Does the plan include caulking and nail-hole filling, or only coats of paint?',
        'Which sheen is proposed for the kitchen, baths and hallways, and why?',
        'Is a second coat included, or only if the first looks thin?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Natick house is a 1950s cape with several layers of paint. Is it likely to have lead?',
      a: 'EPA reports that about three-quarters of U.S. homes built before 1978 contain some lead-based paint, so a 1950s cape should be treated as if it may. A test kit or lab check can confirm it. The practical point is that sanding or scraping painted surfaces in a house like that should be done with containment and cleanup, not with a quick dry scrape.',
    },
    {
      q: 'Do I have to move out of my house during an interior repaint in Natick?',
      a: 'Usually no. Most homeowners stay and use the rest of the house. Rooms being worked on are closed off, and ventilation matters more than fumes with current low-odor paints. Families with infants, or anyone sensitive to dust, may want to plan around the sanding days in older houses.',
    },
    {
      q: 'Can paint fix stains on the ceiling of my Wethersfield ranch?',
      a: 'Only after the source is found. A stain from a past roof leak or plumbing drip can be sealed with a stain-blocking primer, but if the leak is still active the mark returns. Fix the cause, let the area dry, prime and then paint.',
    },
    {
      q: 'Should the new addition and the old part of my Natick house be painted the same color?',
      a: 'Often yes, because a shared color hides the seam between different wall materials. If the addition has taller ceilings or a different style, an accent shift at the opening can look deliberate. Look at a sample patch in both rooms at different times of day.',
    },
    {
      q: 'How do I choose between matte and satin for my living room?',
      a: 'Matte hides roller texture and plaster waves, while satin wipes cleaner. In a living room with little traffic, a flat or matte finish looks the most even. For a household with kids or pets, many people use eggshell as a middle point. A small test area on the wall shows more than a color chip.',
    },
  ],
  links: [
    { label: 'Exterior painting in Natick', href: '/natick/exterior-painting', note: 'The same houses seen from the street, and what pond and river humidity do to siding.' },
    { label: 'Cabinet refinishing in Natick', href: '/natick/cabinet-refinishing', note: 'Often scheduled with an interior repaint in the kitchen.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'A longer read on what pre-1978 paint means for a project.' },
    { label: 'Interior painting in Framingham', href: '/framingham/interior-painting', note: 'The neighboring town whose West Natick border shares many 1950s houses.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the form to describe your rooms and house age.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'natick/exterior-painting',
  title: 'Exterior Painting in Natick, MA: Lake & River Air',
  description:
    'Exterior house painting in Natick MA: siding near Lake Cochituate and the Charles, shaded north walls, freeze-thaw prep and the best paint months.',
  h1: 'Exterior House Painting in Natick, Massachusetts',
  lede:
    'Siding, trim and porches that sit near Lake Cochituate, Dug Pond or the Charles River need a different plan from a house on a dry hilltop.',
  intro: [
    'About seven percent of Natick is water. Lake Cochituate and Dug Pond cover a good part of that, the Charles River runs along the southern edge, and Jennings Pond sits near East Natick. For a house, that matters more than the postcard views suggest. Air near open water holds more moisture, shaded walls stay damp longer, and algae and mildew show up on north-facing siding earlier than on houses a mile inland.',
    'The paint also deals with ordinary New England weather: cold snaps in January, a wet April and long humid stretches in August. Natick’s housing stock adds another variable, because 1950s capes, enlarged ranches and much older South Natick houses carry different siding, different layers of old paint and different lead concerns. A good exterior job starts with an honest read of which of these you own.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why a Pondside Wall Fails Sooner Than a Hilltop One',
      paragraphs: [
        'Moisture, not sun, ends most paint jobs in town. Where a wall never gets direct light, damp air and morning dew sit on the surface. Paint film stays soft, mildew feeds on it, and the north side of a house under tall trees can need attention years before the south side does.',
        'Near Lake Cochituate and the pond shores, the effect is stronger. Wood trim at the bottom of a wall, window sills and the bottom edge of clapboards soak up the most water. When those boards are not sealed on every edge, water moves in behind the paint and lifts it from the inside.',
        'A bidder who only looks at the front of the house, on a sunny afternoon, will miss all of this. Ask them to walk the damp side, and ask what they will do about it before paint goes on.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Natick Exterior Paint Calendar',
      intro: 'Surface temperature matters more than air temperature, and most paint labels set a lower limit well above freezing.',
      items: [
        { title: 'Post-thaw weeks, when clapboards dry out', text: 'Wood is still drying out after the thaw. Start with inspection, scraping and repairs, and let the boards dry before the first coat.' },
        { title: 'June, the dependable stretch', text: 'The most reliable window. Days are long, nights are mild and humidity has not peaked yet. Book early, because the best weeks go first.' },
        { title: 'Humid-morning weeks in midsummer', text: 'Good paint weather, with a catch. Humid mornings leave dew on siding, so work usually starts later on shaded walls than on sunny ones.' },
        { title: 'Crisp early-autumn weeks', text: 'Cool, dry days are excellent for film cure. Watch overnight lows, because paint needs dry surfaces and mild temperatures for the first hours.' },
        { title: 'Deep-cold months', text: 'Not a window for most exterior paint. This is the time to line up estimates and choose colors for spring.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Natick and What Each One Asks For',
      columns: ['Siding', 'Where it shows up', 'Prep it needs', 'Common problem'],
      rows: [
        ['Painted wood clapboard', 'Older South Natick and Natick Center houses, many 1950s capes', 'Scrape loose paint, spot-prime bare wood, caulk joints, replace rot', 'Peeling at the bottom edge and around windows'],
        ['Cedar shingles', 'Capes and some custom homes', 'Wash, let dry, brush or spray with the right stain or paint', 'Mildew in shaded areas, and uneven absorption'],
        ['Vinyl', 'Many 1970s and later houses and additions', 'Usually left alone; paint only with a vinyl-safe color and light tones', 'Dark colors can warp the siding in direct sun'],
        ['Fiber cement', 'Newer additions and rebuilt houses', 'Clean, prime cut edges, use a quality exterior paint', 'Edges soak water if left unsealed'],
        ['Brick and trim details', 'Chimneys, steps, accents', 'Repoint before painting; most brick should stay unpainted', 'Painted brick traps moisture if sealed badly'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Proper Exterior Prep Looks Like on a Pre-1978 Natick House',
      intro: 'Most of a paint job’s life is decided before any color goes on.',
      steps: [
        { title: 'Check the age and the test', desc: 'If the house is from before 1978, assume lead may be present in old coats and ask how the contractor plans to contain scrapings and dust.' },
        { title: 'Wash the surface and let it dry', desc: 'Mildew and dirt are removed first. A wet wall is left alone, since paint over trapped moisture blisters.' },
        { title: 'Scrape, sand and feather the edges', desc: 'Loose paint comes off back to a sound edge, so the new coat does not show the outline of old flakes.' },
        { title: 'Repair the wood', desc: 'Soft boards are replaced or filled. Joints and gaps at trim are caulked with a flexible exterior product.' },
        { title: 'Prime bare spots', desc: 'Bare wood and stained areas get primer before the finish coats, spot or full depending on how much is exposed.' },
        { title: 'Two finish coats and a final look', desc: 'The last pass is a walk around the whole house in different light to catch holidays and drips.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Spots on a Natick Exterior That Deserve a Second Look',
      items: [
        { title: 'The lowest board of each wall', text: 'It takes splash from rain and snow melt. Check for soft spots with a screwdriver tip before agreeing to simple repainting.' },
        { title: 'Sills and corner boards where water sits', text: 'Water pools on horizontal surfaces. If the caulk has failed, paint peels first here.' },
        { title: 'Rear decks and porch ceilings', text: 'Shaded, damp and often forgotten. These show mildew and peeling long before the front does.' },
        { title: 'Doors that bake on one side', text: 'Strong sun on one side and shade on the other makes them move and crack paint at the joints.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Booking Exterior Work in Natick',
      items: [
        'Will you inspect the shaded and damp sides of the house, not just the front?',
        'What is the plan for rot and soft wood, and how is that priced when found?',
        'How is a pre-1978 house handled for scraping, dust and cleanup?',
        'What primer and finish are proposed for each type of siding on the house?',
        'What temperature and dry-time limits will stop work on a given day?',
        'Who protects the plantings and the deck, and how?',
        'If part of the house is vinyl, is the color limit discussed before the choice is made?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Color on a Street Where the Houses Differ',
      paragraphs: [
        'Natick does not have one look. A block off Eliot Street may have a 19th-century house next to a 1950s cape. Neighbors are used to variety, so color choice can lean on the house itself: roof color, brick, stonework, and what the trees do in shade.',
        'South Natick includes local historic district areas according to the town’s planning documents. If your house is in one, contact the Natick Historic District Commission before settling on a color or a material change. Outside those areas, nothing special applies, but do test two or three color samples on the wall and look at them in morning and evening light.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Natick house need to be repainted outside?',
      a: 'It depends on exposure, siding and the quality of the last job. Shaded, damp walls near water usually show wear first. A yearly walk around the house, looking at the lowest boards, window sills and caulk lines, tells you more than a fixed number of years.',
    },
    {
      q: 'Is mildew on my siding something paint can fix?',
      a: 'Not by itself. Mildew has to be cleaned off, and the cause, usually shade, poor airflow or a sprinkler spraying the wall, should be reduced. Paint applied over live mildew lets it grow through the new coat.',
    },
    {
      q: 'My Natick house is near Lake Cochituate. Does that change the paint I need?',
      a: 'It makes surface preparation and moisture control more important. Paint choice matters, but sealing every edge of the wood and keeping vegetation off the walls often does more than switching products.',
    },
    {
      q: 'Is it safe to paint the vinyl siding on a Natick addition?',
      a: 'It can, if the color is similar in lightness to the original and a paint made for vinyl is used. Very dark colors absorb heat and can cause warping, which is why many manufacturers restrict them.',
    },
    {
      q: 'Does the house need to be dry for a week before painting?',
      a: 'There is no fixed number. The surface should be dry to the touch and the wood’s moisture should be low, which can take a day or several after a heavy rain. A good contractor checks it, not just the calendar.',
    },
  ],
  links: [
    { label: 'Interior painting in Natick', href: '/natick/interior-painting', note: 'The inside story for the same house eras.' },
    { label: 'Natick painting overview', href: '/natick', note: 'All four services and neighborhoods in one place.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product and climate background for the choices above.' },
    { label: 'Exterior painting in Sudbury', href: '/sudbury/exterior-painting', note: 'A neighboring town with larger lots and more wooded shade.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos of the shaded side of your house with the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'natick/cabinet-refinishing',
  title: 'Cabinet Refinishing in Natick, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Natick MA: small 1950s cape kitchens, ranch layouts and post-addition kitchens, with a clear refinish-versus-replace guide.',
  h1: 'Kitchen Cabinet Refinishing in Natick',
  lede:
    'A practical guide for Natick kitchens: which cabinets are worth refinishing, which are better replaced, and what the finishing work involves.',
  intro: [
    'The typical Natick kitchen was designed for a smaller household than the one living in it. The 1950s capes around Cottage and Oak Streets often have a galley or an L of modest cabinets with a single wall of uppers. Wethersfield ranches have efficient layouts with a back door near the sink. Many houses have been enlarged, so the cabinets in the older half of the kitchen are 70 years old while the island in the new half is ten.',
    'Refinishing sits between a repaint and a remodel. The doors and frames stay, and the surface changes: cleaning, sanding or de-glossing, priming, then a durable coating. Whether it makes sense depends on the boxes, not the doors. This page walks through that decision for the kitchens people actually have here.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What Fits Your Natick Kitchen',
      intro: 'Three paths, each with a different disruption level.',
      columns: ['Option', 'What changes', 'Best when', 'Not a good idea when'],
      rows: [
        ['Refinish', 'Existing doors, drawer fronts and frames get new color', 'Boxes are solid, layout works and hinges can be updated', 'Boxes are sagging, water-damaged or the layout frustrates you daily'],
        ['Reface', 'Frames get veneer; new doors are installed', 'You want a different door style with the same layout', 'Frames are warped or the budget is tight'],
        ['Replace', 'Everything comes out', 'You need a new layout, more storage or new appliances', 'The only complaint is color and wear on the finish'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What We See in Natick Kitchens by Era',
      items: [
        { title: 'Painted wood cabinets from the 1950s', text: 'Often solid boxes with thick old paint. They refinish well after the layers are sanded flat, and the original hardware holes may need filling if you change pulls.' },
        { title: 'Oak and maple from the 1980s and 1990s', text: 'Stained wood with an open grain. It needs filler or a grain-fill primer if you want a smooth painted look, or the oak pattern will show through.' },
        { title: 'Thermofoil and laminate doors', text: 'These peel at the edges near the stove and dishwasher. Many painters will not coat them, because the coating bonds poorly. Replacing the doors is usually the better path.' },
        { title: 'Mixed-age kitchens after an addition', text: 'The old cabinets and new ones are different brands and sizes. A single color can pull them together, but the sheen and color match on different woods need careful testing.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'The Finishing Sequence for a Cabinet Set',
      intro: 'It is slower than painting a wall, mostly because of drying time between steps.',
      steps: [
        { title: 'Number everything and remove it', desc: 'Doors, drawers and hinges come off and are labeled by location, so each one goes back where it belongs.' },
        { title: 'Degrease first', desc: 'Kitchen grease is invisible and stops paint from bonding. The areas near the range and handles get the most attention.' },
        { title: 'Sand and repair', desc: 'Dents, old screw holes and chipped corners are filled. Surfaces are scuffed so primer can grip.' },
        { title: 'Prime with a bonding primer', desc: 'This is the layer that decides whether the finish chips. Stained oak and slick factory coatings need a primer made for them.' },
        { title: 'Spray or brush finish coats', desc: 'Sprayed coatings give a smooth factory-like look. Brushed coatings leave slight texture. Each coat dries before the next.' },
        { title: 'Cure before reinstalling', desc: 'Paint can feel dry well before it is hard. Hanging doors too early leaves marks where they touch the frames.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Kitchens, Specific Problems',
      paragraphs: [
        'A cape kitchen of eight by ten feet means cabinet doors open into a walkway, and the area around the sink and stove takes constant splash. Finish durability matters more there than color. Ask which coating is proposed for the doors nearest the sink, and whether it is a cabinet-grade product rather than wall paint.',
        'In ranch kitchens, the cabinet faces often have a back-door draft or a window right over the sink, so the lower doors see more humidity swing. Solid wood doors move with that, and a finish that is too rigid can crack at the panel edges over time.',
        'If your kitchen was enlarged, the best question is whether the old and new cabinets should match or contrast. An island in a different color is a common choice that hides the age difference.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Commit to Refinishing',
      items: [
        'Open each lower cabinet and look for swelling or soft particleboard near the sink.',
        'Check that drawers slide properly, since refinishing does not fix tired glides.',
        'Decide whether you want new hinges and pulls, which often cost more than people expect.',
        'Look at the countertop and backsplash, because a refinished cabinet beside a worn counter looks off.',
        'Ask how long the kitchen will be without doors, and whether there is a temporary plan for dishes and food.',
        'Ask what the finish is rated for, and how it should be cleaned afterward.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When to Schedule a Cabinet Refinish in Natick',
      items: [
        { title: 'Cold months, doors finished indoors', text: 'Doors are often finished off-site or in a heated space, so cold weather is less of a problem. This is a quiet time for scheduling.' },
        { title: 'Damp spring weeks', text: 'Humidity rises and finish takes longer to cure. Good, but not the fastest season.' },
        { title: 'Muggy-summer scheduling', text: 'Open windows help ventilation, though muggy weeks can slow drying. Plan for a day or two of buffer.' },
        { title: 'Early autumn, before gatherings', text: 'Often the best conditions for curing, and a popular time before holiday gatherings. Start planning in early fall.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets from the 1950s in a Natick cape be painted?',
      a: 'Usually yes. Solid wood boxes from that era handle sanding and priming well, and the original construction is often better than modern builder-grade cabinets. Old coats of paint may contain lead, so sanding should be handled with proper dust control.',
    },
    {
      q: 'How long is my kitchen unusable during refinishing?',
      a: 'The cabinet boxes stay in place, so the kitchen is partly usable. Doors and drawer fronts are off for several days while they are sprayed and cured. Plan for dishes in a separate spot and limited access to upper shelves.',
    },
    {
      q: 'Will refinished cabinets chip near the stove and dishwasher?',
      a: 'Any painted surface can chip with hard impacts. A proper bonding primer and a cabinet-grade topcoat reduce it. Keeping hot pans and steam away from the edges helps.',
    },
    {
      q: 'Should I refinish oak cabinets or replace them?',
      a: 'If the boxes and doors are sound and you like the layout, refinishing works. Oak’s grain shows through paint unless filled. If you want a perfectly smooth look, discuss grain fill before you decide.',
    },
    {
      q: 'Can the island I added and the original cabinets match in color?',
      a: 'They can, but wood species and factory finishes differ, so a color applied to both can look slightly different. A sample on each is the safest way to compare.',
    },
  ],
  links: [
    { label: 'Interior painting in Natick', href: '/natick/interior-painting', note: 'Walls, ceilings and trim around the kitchen, often done in one visit.' },
    { label: 'Kitchen cabinet painting vs. replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'The wider decision guide behind the table above.' },
    { label: 'Natick painting overview', href: '/natick', note: 'The four services side by side.' },
    { label: 'Cabinet refinishing in Framingham', href: '/framingham/cabinet-refinishing', note: 'The next town west, with many similar 1950s kitchens.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Include kitchen photos in your form message.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'natick/commercial-painting',
  title: 'Commercial Painting in Natick, MA: Route 9 & Center',
  description:
    'Commercial painting in Natick MA: Route 9 and 135 retail, Oak Street offices and warehouses, and Natick Center storefronts, planned around hours.',
  h1: 'Commercial Painting for Natick Businesses',
  lede:
    'Retail on Route 9, offices in the Oak Street industrial parks, and storefronts in Natick Center: each type of space asks for a different painting plan.',
  intro: [
    'Natick’s commercial life is spread across a few very different areas. Route 9 carries heavy retail traffic, including the Natick Mall and shopping plazas such as Sherwood Plaza in West Natick. Oak Street holds two industrial parks, with offices on one side and larger warehouse space on the other. Natick Center, around the Common and the Morse Institute Library, has restaurants, banks and small shops in buildings of many ages, and the town’s Center is a state-designated cultural district.',
    'For a business owner, the painting question is rarely only about color. It is about when you can close an area, how fast surfaces cure, how the work looks to customers and what the building needs to last. The sections below break it down by building type.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Commercial Space Around Natick',
      items: [
        { title: 'Route 9 and Route 135 retail', text: 'High-visibility storefronts where the look affects walk-in traffic. Exterior fascia, entry doors and interior showrooms are the main areas.' },
        { title: 'Oak Street office parks', text: 'Low-rise office buildings with corridors, conference rooms and shared lobbies. Work is usually done in sections to keep tenants running.' },
        { title: 'Oak Street warehouse and light industrial', text: 'Large walls, high ceilings, loading areas and safety striping. Lifts and floor coatings come into the plan.' },
        { title: 'Natick Center storefronts and restaurants', text: 'Older buildings, tight footprints and neighbors sharing walls. Many have trim that needs repair before it can be painted.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Repaint Around an Open Business',
      intro: 'Most commercial jobs in town are done while the business keeps operating.',
      steps: [
        { title: 'Walk the space during open hours', desc: 'Seeing where customers, staff and deliveries move shows which areas can close and when.' },
        { title: 'Split the building into zones', desc: 'Each zone is finished and reopened before the next starts, so no part of the business is closed longer than needed.' },
        { title: 'Choose the work window', desc: 'Evenings, early mornings and slow days are common choices. Retail may avoid weekends; offices may prefer them.' },
        { title: 'Pick low-odor, fast-drying products', desc: 'Restaurants and offices need products that cure quickly and do not leave lingering smell.' },
        { title: 'Protect fixtures, stock and floors', desc: 'Shelving, inventory and equipment are covered or moved before surface prep starts.' },
        { title: 'Final walk with the manager', desc: 'Touch-ups are marked and completed before the last zone is released.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Natick Commercial Surface',
      columns: ['Surface', 'Typical coating', 'Reason', 'Consideration'],
      rows: [
        ['Retail interior walls', 'Durable eggshell or satin', 'Wipes clean and handles scuffs from carts and displays', 'Consistent sheen under store lighting'],
        ['Restaurant kitchens and prep areas', 'Washable semi-gloss or specialty coating', 'Resists grease, steam and frequent cleaning', 'Curing time before food prep restarts'],
        ['Office corridors and lobbies', 'Scuff-resistant satin', 'High-touch areas wear fast', 'Quiet work hours to avoid disturbing tenants'],
        ['Warehouse walls and steel', 'Industrial primer and finish', 'Protects metal and gives a clean look', 'Lift access and safe work zones'],
        ['Exterior storefront trim', 'Exterior-grade acrylic', 'Stands up to Natick weather', 'Weather windows and sidewalk safety'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Natick Center: Painting Old Buildings That Are Still Working',
      paragraphs: [
        'The area around the Common mixes historic buildings, churches and newer municipal structures. A restaurant or shop here may occupy a building that has been repainted many times, with layers of old paint on trim and brick. Preparation is often the main cost: scraping, repairing, priming and sealing before any finish goes on.',
        'Because Natick Center is a state-designated cultural district, the street itself matters to the town. That is not a legal rule about paint, but it does mean storefronts are visible and people notice a tired facade. Check with the property owner and, if your building is in a historic area, with the town before changing exterior colors.',
        'Pedestrian traffic is steady. Sidewalk protection, signage and keeping entries open are part of the plan, not an afterthought.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Commercial Painting Bid in Natick',
      items: [
        'Can the work be phased so the business stays open?',
        'Which hours are proposed for noisy or smelly work?',
        'What products are suggested for kitchens, restrooms and high-traffic corridors?',
        'How are customers and staff kept clear of the work area?',
        'If the building is leased, has the landlord approved colors and scope?',
        'Who protects inventory, signs and equipment?',
        'How is touch-up handled after the work is finished?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Across the Natick Year',
      items: [
        { title: 'Before the spring retail rush', text: 'Good for interior projects before the busy retail season, and for planning exterior work.' },
        { title: 'Long-daylight months for storefronts', text: 'Best window for exterior storefronts and warehouse walls. Longer days make evening work easier.' },
        { title: 'Pre-holiday refresh weeks', text: 'Last strong exterior window and a popular time to refresh interiors before the holidays.' },
        { title: 'Interior-only months for Natick shops', text: 'Interiors only. Retail may want work done before or after the holiday rush, and offices often prefer quieter weeks.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a retail store on Route 9 be painted without closing?',
      a: 'Often yes, by working in sections or overnight. The plan depends on layout, merchandise and how much dust or odor the work creates. Discuss it with the bidder before signing.',
    },
    {
      q: 'What should a restaurant in Natick Center know before repainting the dining room?',
      a: 'Cure and odor time matter. Low-odor products help, and the plan should include protecting food areas and keeping health inspection needs in mind.',
    },
    {
      q: 'Who pays for painting in a leased commercial space?',
      a: 'It depends on the lease. Many leases require tenant approval for color changes and may require returning walls to a neutral color at move-out. Read the lease or ask the landlord.',
    },
    {
      q: 'How do I paint a warehouse on Oak Street without disrupting operations?',
      a: 'Work is usually scheduled for off-shift hours and divided into bays. Lifts, floor markings and forklift traffic must be planned so the area is safe.',
    },
    {
      q: 'Does a business need to repaint when a new tenant moves in?',
      a: 'Not always, but a fresh coat is common between tenants. Scuffs, marks and old colors tend to show, and it is easier to paint before furniture moves in.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'More background on scheduling and surfaces.' },
    { label: 'Natick painting overview', href: '/natick', note: 'See the other services and neighborhoods.' },
    { label: 'Commercial painting in Framingham', href: '/framingham/commercial-painting', note: 'The Route 9 corridor continues into the next town.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'Office and light industrial areas along the same region.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your space and hours in the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const natickPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const natickHub: LocalPage = {
  key: 'natick',
  title: 'Painting Contractor in Natick, MA | Mass Painters Pro',
  description:
    'Painting in Natick MA: interior, exterior, cabinet and commercial work, with notes on South Natick, West Natick, Wethersfield and Natick Center.',
  h1: 'Painting Services in Natick, Massachusetts',
  lede:
    'A town guide to painting in Natick, from South Natick’s river-side streets to the retail corridor on Route 9.',
  intro: [
    'Natick covers about 16 square miles, with Lake Cochituate and Dug Pond to the west, the Charles River to the south and several smaller ponds in between. Its neighborhoods read like chapters: South Natick with its old Eliot Street houses, Natick Center around the Common, East Natick along Oak Street, and West Natick beside the Framingham line.',
    'Mass Painters Pro serves Massachusetts and takes estimate requests for Natick through the online form. This page lays out how painting differs across the town and points to a guide for each service.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Natick Neighborhoods and What Their Houses Need',
      items: [
        { title: 'South Natick', text: 'River-side streets with some of the oldest houses in town. Expect old paint layers and, in places, local historic district review.' },
        { title: 'Natick Center', text: 'The Common, the library and a mix of homes, shops and churches. Older buildings, tight lots and visible storefronts.' },
        { title: 'Wethersfield and the 1950s ranches', text: 'Slab-style homes north of Route 9, popular with first-time buyers and often updated room by room.' },
        { title: 'West Natick', text: 'Post-war subdivisions, condos along Route 135 and the retail area around the mall.' },
        { title: 'East Natick and Oak Street', text: 'Small capes, pond cottages and industrial parks along the same road.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'One Town, Several Paint Problems',
      paragraphs: [
        'Painting in Natick varies with where the house sits. A cottage near Jennings Pond deals with damp air. A South Natick antique deals with plaster and layers of old paint. A Wethersfield ranch deals with slab-edge moisture. A retail unit on Route 9 deals with customer traffic and strict hours.',
        'The best first step is to name which of those you have. It tells you what to ask for, what to expect in an estimate and how long the work should take.',
        'Most of the town’s housing was built before 1978, so the lead-safe question comes up often. The service pages explain what it means for each kind of work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Picking the Right Service for the Job',
      steps: [
        { title: 'Rooms that look tired', desc: 'Start with interior painting: walls, ceilings, trim and doors.' },
        { title: 'Peeling siding or faded trim', desc: 'Exterior painting is the answer, ideally during the warm, dry months.' },
        { title: 'Kitchen that works but looks old', desc: 'Cabinet refinishing, if the boxes are sound.' },
        { title: 'Storefront, office or warehouse', desc: 'Commercial painting, planned around operating hours.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through the Natick Year',
      items: [
        { title: 'Spring in town: estimates and interiors', text: 'Estimates and interiors. Exteriors start once siding is dry.' },
        { title: 'Summer: the exterior rush', text: 'Peak exterior season. Book early.' },
        { title: 'Fall: last exterior weeks', text: 'Last good exterior weeks, plus a popular time for interiors and cabinets.' },
        { title: 'Winter: indoor work and planning', text: 'Interiors, cabinets and planning for next season.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request an Estimate in Natick',
      items: [
        'Note the year your house was built, or at least whether it is before 1978.',
        'Take photos of the areas that concern you, including shaded walls.',
        'Decide whether you want only paint, or also repairs to trim and plaster.',
        'Think about when the work would suit your household or business.',
        'If you rent or lease, check with the owner before choosing colors.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Local Review and Safety Checks',
      paragraphs: [
        'South Natick includes local historic district areas according to the town’s planning documents, so a house there may need review before exterior changes. Ask the Natick Historic District Commission about your address.',
        'For homes built before 1978, EPA’s lead rule applies to paid painters, and Massachusetts runs its own authorized version of that program. The interior and exterior pages explain what it changes in practice.',
        'Condominium owners along Route 135 in West Natick have one more step: exterior colors and shared hallways are usually set by the association, so read the master deed or ask the property manager before choosing a color.',
        'Natick Center sits inside a state-designated cultural district, and the Common, the library and the older storefronts around them are the part of town most people see daily. A repaint there is noticed, which is a good reason to plan prep and color with care.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which parts of Natick are most likely to have older houses?',
      a: 'South Natick, especially along Eliot Street, has some of the oldest. Natick Center has older houses and churches. Post-war areas like West Natick and Wethersfield date mostly from the late 1940s and 1950s.',
    },
    {
      q: 'Do you cover the whole town of Natick?',
      a: 'Mass Painters Pro serves Massachusetts, and Natick requests come through the online form. Describe the neighborhood and property and the estimate follows from there.',
    },
    {
      q: 'Should a Natick homeowner schedule inside or outside work first?',
      a: 'It depends on the weather and the need. Exterior work is limited to warm, dry months, so it is often scheduled first. Interior work can happen any time of year.',
    },
    {
      q: 'Does being near Lake Cochituate affect how long paint lasts?',
      a: 'Damp air and shade can shorten the life of exterior paint. Good prep and sealed edges help more than any single product.',
    },
    {
      q: 'Can I combine a kitchen cabinet refinish with painting the kitchen walls?',
      a: 'Yes, and it often makes sense to do both together so colors and finishes are chosen as a set.',
    },
  ],
  links: [
    { label: 'Interior painting in Natick', href: '/natick/interior-painting', note: 'House eras, trim and lead-safe prep.' },
    { label: 'Exterior painting in Natick', href: '/natick/exterior-painting', note: 'Lake and river humidity, siding and season windows.' },
    { label: 'Cabinet refinishing in Natick', href: '/natick/cabinet-refinishing', note: 'Refinish versus replace for local kitchens.' },
    { label: 'Commercial painting in Natick', href: '/natick/commercial-painting', note: 'Route 9, Oak Street and Natick Center.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form, online form only.' },
  ],
};
