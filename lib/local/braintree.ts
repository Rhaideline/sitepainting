import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BRAINTREE, MA.
 *
 * Sources opened for this file:
 *  - Wikipedia, Braintree, Massachusetts: ZIP codes 02184/02185, borders (Quincy,
 *    Randolph along the Cochato River, Holbrook, Weymouth), village history
 *    (Braintree and South Braintree separate in 1888), census counts from 1940
 *    (16,378) to 1960 (31,069), 48.63 in annual precipitation and 61.1 in of
 *    snowfall, Red Line access, I-93/US 1, Routes 3, 37 and 53
 *  - Census-based housing summaries (City-Stats, Point2Homes): median year built
 *    about 1956-1957, roughly two thirds single-family homes
 *  - EPA Renovation, Repair and Painting Program: epa.gov/lead/renovation-repair-and-painting-program
 *    (opened; Massachusetts is listed as an EPA-authorized state program)
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'A painter paid to disturb paint in a home built before 1978 has to hold lead-safe certification, and this includes one-person firms.',
    'The same requirement applies to child-occupied facilities, which EPA defines as childcare centers and preschools in pre-1978 buildings.',
    'EPA says the rule generally does not reach a homeowner working on their own pre-1978 house, but it does reach anyone who rents out part of the home, runs a childcare center in it, or buys, renovates and resells houses.',
    'Massachusetts appears on EPA’s list of states running their own authorized RRP program, so a Braintree owner hiring out the work can ask any bidder for proof of certification.',
  ],
};

export const braintreeProfile: CityProfile = {
  slug: 'braintree',
  county: 'Norfolk County',
  zips: ['02184', '02185'],
  areas: ['Braintree Town Center', 'South Braintree', 'East Braintree', 'Braintree Highlands'],
  housing:
    'Census-based summaries put the median Braintree home at about 1956 and roughly two thirds of homes as single-family houses, with the rest in multi-family buildings and apartments. The town grew from 16,378 people in 1940 to 31,069 in 1960, so Capes, ranches and small post-war colonials fill most streets, layered over older houses near the original village centers (Braintree and South Braintree were separate villages in 1888) and followed by split-levels and newer condominiums.',
  ground:
    'Braintree averages roughly 48.6 inches of precipitation and about 61 inches of snow a year, with a humid continental climate that swings from freezing winters to humid summers. The Monatiquot River and the Cochato River (the line with Randolph) drain the town, Sunset Lake and Pond Meadow Park hold wet ground, and the Blue Hills Reservation lies just north, so shaded wooded lots stay damp and mildew-prone while open streets near the highways take road spray and exhaust film.',
  landmarks: [
    'South Shore Plaza',
    'Thayer Academy, East Braintree',
    'Pond Meadow Park',
    'Sunset Lake',
    'Blue Hills Reservation',
    'Braintree MBTA Red Line station',
    'Monatiquot River',
  ],
  roads: ['I-93 / US 1', 'Route 3', 'Route 37', 'Route 53', 'Washington Street'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'braintree/interior-painting',
  title: 'Interior Painting in Braintree, MA: Capes & Ranches',
  description:
    'Interior painting for Braintree MA homes: post-war Capes, ranches and older village houses, with lead-safe prep for pre-1978 paint. Free estimate form.',
  h1: 'Interior Painting for Braintree Homes',
  lede:
    'Walls, ceilings and trim in the Capes, ranches and split-levels that make up most of Braintree, prepared for the paint that is already on them.',
  intro: [
    'Housing data for Braintree points to a median build year around 1956, and the population doubled between 1940 and 1960. The result is a town of compact post-war houses: Capes with knee walls under the roof, ranches with one long hallway, small colonials with a front-to-back living room. Rooms in these houses are modest, which means trim and doors make up a bigger share of the visible surface than in a newer open plan, and tired trim is what makes a freshly painted room still look old.',
    'Houses that old also mean layers. Plaster walls that have been skim-coated, patched drywall from a 1980s update, wallpaper under paint in a back bedroom, and in many cases lead-containing paint on the original woodwork. An interior job here starts with reading what is on the wall, not with choosing a color. The sections below explain what that looks like in a Braintree house and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Fifty-Year-Old Braintree Walls Are Hiding',
      paragraphs: [
        'Plaster over wood lath is common in Braintree houses from before the 1960s, and it behaves differently from drywall. It cracks along old stress lines, sounds hollow where the keys have let go, and drinks primer unevenly where past patches were made with different compounds. Painting straight over those cracks means seeing them again by the second winter, when the heating season dries the house and the lines reopen.',
        'Ranches and Capes from the boom years were often finished with drywall on the new additions and plaster in the original rooms, so one house can have two wall surfaces that need two different preparations. Basements converted into family rooms add a third condition: masonry or paneled walls that need moisture checked before anything is rolled on.',
        'Humidity matters here too. With about 48 inches of precipitation a year and a damp wooded edge near the Blue Hills Reservation and Pond Meadow Park, bathrooms and north-facing bedrooms collect moisture. Mildew-resistant primer and a finish that tolerates scrubbing belong in those rooms.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms That Need Extra Care in a Braintree Cape or Ranch',
      intro: 'The room list is short, but each item below has its own trap.',
      items: [
        {
          title: 'The Cape’s sloped upstairs bedrooms',
          text: 'Knee walls, dormer cheeks and angled ceilings mean many cut lines and small surfaces. Sheen and color choices matter, because a dark color on a sloped ceiling makes the room feel lower.',
        },
        {
          title: 'The ranch hallway and its six doors',
          text: 'One long corridor with a bedroom door on each side is the most-touched trim in the house. Door edges, casings and the paint beside light switches wear first and benefit from a harder enamel.',
        },
        {
          title: 'Basement family rooms',
          text: 'Many Braintree finished basements have paneled or block walls and a slab that has seen water. Check for efflorescence and stains before choosing a masonry primer.',
        },
        {
          title: 'The kitchen-to-dining pass-through',
          text: 'Original post-war kitchens often open to a dining room through a wide arch, so the two rooms share a sightline. Matching sheen and sampling color in both lights avoids a visible seam.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Braintree Houses',
      intro:
        'With a median build year in the 1950s, most Braintree interiors fall under the federal rule below. It protects the household and shapes how prep is done.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'How an Interior Repaint Unfolds Room by Room',
      intro: 'A sequence for an occupied Braintree house, so you know where the furniture goes and when.',
      steps: [
        {
          title: 'Walk the house before choosing anything',
          desc: 'Look at wall condition, trim layers, ceiling stains and the age of the paint. This is also when anything built before 1978 is flagged for lead-safe handling.',
        },
        {
          title: 'Protect floors and move the furniture to the center',
          desc: 'Original hardwood under old carpet is common in these houses and worth covering properly. Furniture is grouped and draped rather than carried out.',
        },
        {
          title: 'Repair before primer',
          desc: 'Cracks are opened and filled, loose plaster is secured or cut out, nail pops are reset, and glossy old trim is scuffed or de-glossed so new paint can grip.',
        },
        {
          title: 'Prime where the surface asks for it',
          desc: 'Stained ceilings, patched plaster, bare wood and any switch from oil to latex get primer. Skipping it is the usual reason for flashing and peeling.',
        },
        {
          title: 'Cut in, roll and finish trim last',
          desc: 'Ceilings first, then walls, then trim, so drips land on surfaces that have not been finished yet. Doors are painted open and left until dry.',
        },
        {
          title: 'Walk it again in daylight',
          desc: 'Touch-ups are easier to see in a window light than under lamps, so the final review happens before the room goes back to normal.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Small Braintree Rooms',
      intro: 'Sheen changes how a room reads more than color does, especially in rooms with modest ceilings.',
      columns: ['Room', 'Finish', 'Why it fits', 'Watch out for'],
      rows: [
        ['Cape bedrooms', 'Matte or eggshell', 'Softens the angles of sloped ceilings and hides plaster ripples.', 'Matte marks easily near beds and desks.'],
        ['Ranch hallway', 'Satin walls, semi-gloss trim', 'Wipes clean after years of hands and backpacks.', 'Higher sheen exaggerates uneven patching.'],
        ['Bathrooms', 'Satin or semi-gloss with mildew resistance', 'Handles steam in houses with a single small window.', 'Needs the exhaust fan to actually work.'],
        ['Basement family room', 'Eggshell over masonry primer', 'Keeps a damp-prone room washable.', 'Painting over active moisture just hides it briefly.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking a Braintree Painter Before the Walls Are Touched',
      items: [
        'Was my house built before 1978, and how will you handle sanding or scraping on the original trim?',
        'Can you show proof of lead-safe certification if my work will disturb old paint?',
        'How do you repair plaster cracks so they do not reopen in the dry winter months?',
        'Which rooms will you prime, and with what product type?',
        'How will you protect the original hardwood or stairs?',
        'Are doors, casings and baseboards included, or is it walls and ceilings only?',
        'What is the plan for the basement walls if I see staining or a white powder?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Braintree house was built in the 1950s. Does lead paint matter for a repaint?',
      a: 'It can. Paint made before 1978 may contain lead, and sanding or scraping it makes dust. EPA’s rule requires lead-safe certification for paid contractors who disturb paint in pre-1978 homes, so it is reasonable to ask any bidder whether they hold it and how they contain dust.',
    },
    {
      q: 'Why do the cracks in my plaster ceiling keep coming back after painting?',
      a: 'Plaster moves with the seasons, and a crack that was only painted over will usually reopen. A lasting repair opens the crack, bridges it with tape or fabric, fills it in coats and primes it before the finish coat.',
    },
    {
      q: 'Can you paint around furniture in a small Cape or ranch?',
      a: 'Most occupied-house repaints work that way: furniture is moved to the center of the room and covered. Small rooms make it tight, so painting one room at a time is a common way to keep the house livable.',
    },
    {
      q: 'What sheen should I pick for a ranch hallway with lots of doors?',
      a: 'Satin on the walls and semi-gloss on the trim is a common pairing. The trim takes the most contact, and a harder sheen wipes clean. Higher sheens show surface flaws, so patching has to be careful.',
    },
    {
      q: 'Is it worth painting a finished basement that feels damp?',
      a: 'Only after the source of the moisture is understood. Paint over active dampness peels or blisters. If the wall is dry and only stained, a masonry primer and washable finish are reasonable choices.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Braintree houses',
      href: '/braintree/exterior-painting',
      note: 'The outside of the same Capes and ranches, with road spray and humidity in mind.',
    },
    {
      label: 'Cabinet refinishing in Braintree',
      href: '/braintree/cabinet-refinishing',
      note: 'The kitchen is where post-war layouts show their age first.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in neighboring Quincy',
      href: '/quincy/interior-painting',
      note: 'North of Braintree, with a denser mix of two- and three-family buildings.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'braintree/exterior-painting',
  title: 'Exterior Painting in Braintree MA: Weather & Siding',
  description:
    'Exterior painting for Braintree MA houses: siding, trim and roadside grime, with season windows for a humid, snowy climate. Free estimate by online form.',
  h1: 'House Painting and Exterior Finishes in Braintree',
  lede:
    'Siding, trim, doors and decks painted with the town’s weather in mind: damp wooded streets, highway spray and a long freeze-thaw season.',
  intro: [
    'Braintree takes about 48 inches of precipitation and roughly 61 inches of snow in an average year, and it sits in a humid continental climate where winters freeze and summers get sticky. For an exterior finish, that means two kinds of stress: months of freezing and thawing that open hairline gaps in caulk and wood, and humid months that feed mildew on any surface that stays shaded.',
    'The town’s geography changes the picture from street to street. Houses near Pond Meadow Park, Sunset Lake and the edge of the Blue Hills Reservation sit under trees and stay damp. Houses along Route 37, Route 53 or close to the I-93 and Route 3 corridors collect road film and exhaust on lower siding. A single paint plan does not suit both, and the notes below explain how the work changes.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Braintree Paint Calendar, Week by Week of the Year',
      intro: 'Exterior coatings cure properly only inside a temperature and moisture range, so timing is half the job.',
      items: [
        {
          title: 'Late March and April: inspection weeks',
          text: 'Snowmelt shows where water got in. Walk the house for peeling at corners, soft trim and open caulk lines. Painting is usually too cold and wet yet, but this is when to book work and fix the list.',
        },
        {
          title: 'May and June: the first real window',
          text: 'Days are mild and dry enough for most coatings. Wood that dried out after winter takes primer well. This window fills quickly because many Braintree homeowners wait for it.',
        },
        {
          title: 'July and August: humidity and heat',
          text: 'Dew can sit on siding into late morning, and surfaces in direct sun get hot enough to flash-dry paint. Good crews follow the shade around the house and wait for surfaces to dry.',
        },
        {
          title: 'September and October: the second window',
          text: 'Cooler nights, lower humidity and less pollen. Many painters consider this the best finish quality of the year, as long as the work finishes before overnight temperatures fall below the coating’s minimum.',
        },
        {
          title: 'November through early March',
          text: 'Mostly off-season for exterior latex. Interior work, estimating and ordering happen now so the spring schedule is ready.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Shade, Spray and Road Film: Three Braintree Exposures',
      paragraphs: [
        'Wooded side streets near Pond Meadow Park and the Blue Hills Reservation keep siding shaded for much of the day. Green algae and mildew show up first on north walls, under overhangs and behind shrubs. Washing and a mildew-resistant approach to the paint matter more there than on an open lot, and trimming back shrubs does as much as any coating.',
        'Streets near Route 37, Route 53 and the highway interchanges carry traffic all day. Fine grime from the road settles on lower siding and window sills, and a paint job over unwashed film will not bond well. Cleaning comes first, and it is not an optional step.',
        'Neighborhoods like East Braintree, South Braintree and the Highlands have different lot patterns, but one thing is shared: many houses are 60 to 70 years old, with several coats of paint already on them. The question is whether to scrape back to sound paint or to strip further, and a close look at adhesion decides it.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Braintree Houses and How Each Takes Paint',
      intro: 'Most blocks mix several kinds of siding, sometimes on the same house.',
      columns: ['Siding', 'Typical Braintree house', 'Prep that matters', 'Common problem'],
      rows: [
        ['Wood clapboard', 'Older village homes and early Capes', 'Scrape loose paint, sand, spot prime bare wood, caulk joints.', 'Peeling at lower courses where water splashes.'],
        ['Wood shingle', 'Capes and cottages', 'Wash, let dry fully, prime, brush into the texture.', 'Mildew and uneven absorption.'],
        ['Aluminum or vinyl', 'Many 1960s to 1980s homes', 'Wash well and use a coating made for the surface.', 'Chalking and fading; vinyl can warp under dark colors.'],
        ['Brick and masonry trim', 'Foundations, steps and chimneys', 'Check mortar and moisture before coating.', 'Trapped moisture causes peeling coatings.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots We Look for on a Braintree Exterior',
      items: [
        {
          title: 'Window sills and lower casings',
          text: 'Water sits on horizontal surfaces. Soft wood and open joints here are the first sign of rot behind the paint.',
        },
        {
          title: 'Fascia boards behind overflowing gutters',
          text: 'Overflowing gutters soak the board behind them. Repainting before fixing the gutter simply repeats the failure.',
        },
        {
          title: 'The front door and storm door',
          text: 'South-facing doors in direct sun fade and blister fastest. A good primer and an exterior-grade enamel make a difference.',
        },
        {
          title: 'Deck and porch rails',
          text: 'Horizontal wood weathers quickly in a snowy climate. Stains and paints behave differently, and old film must be removed first.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Verify Before an Exterior Job Starts in Braintree',
      items: [
        'Has the house been checked for rot at sills, corners and the bottom of the clapboards?',
        'Will the siding be washed and left to dry before priming?',
        'Is the house older than 1978, and how will paint chips be contained on the ground?',
        'What caulk will be used at joints and trim, and is it paintable and flexible?',
        'Who decides whether a day is too humid or too cold to paint?',
        'Is it a two-coat system over primer on bare spots?',
        'If your street is within a local historic district, has the town been asked about color or material limits?',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Walk-Around on a Braintree House',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Low-pressure washing removes road film, algae and loose chalk. Surfaces dry before any scraping starts.',
        },
        {
          title: 'Scrape and sand to sound paint',
          desc: 'Failing paint comes off down to a stable edge, with feathering so the repair does not telegraph through.',
        },
        {
          title: 'Repair wood and replace what is rotten',
          desc: 'Soft spots are cut out and patched or replaced. Gaps are caulked with a flexible product.',
        },
        {
          title: 'Prime bare and patched areas',
          desc: 'Spot priming protects wood and evens out absorption before the topcoat.',
        },
        {
          title: 'Apply finish coats in the right weather',
          desc: 'Coats go on when surfaces are dry and temperatures are in range, working away from direct sun.',
        },
        {
          title: 'Check, touch up and clean up',
          desc: 'A final walk in daylight catches misses. Drop cloths come up and the site is swept.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Braintree?',
      a: 'Late spring and early fall are generally the most dependable windows for exterior latex in eastern Massachusetts. Summer works with attention to morning dew and afternoon heat, and winter is usually too cold. Specific weather decides each day.',
    },
    {
      q: 'Why is my shaded north wall green every spring?',
      a: 'Shaded siding stays damp, and algae and mildew grow on damp surfaces. Washing helps, trimming shrubs and overhanging branches helps more, and a mildew-resistant coating slows the return.',
    },
    {
      q: 'Does road grime from Route 37 or Route 53 really affect paint?',
      a: 'Fine road film settles on lower siding and sills and can keep paint from bonding. Cleaning the surface before any coating is the answer, and houses near busy roads tend to need it most.',
    },
    {
      q: 'Should aluminum or vinyl siding be painted in Braintree?',
      a: 'Aluminum can be repainted after cleaning with a coating made for it. Vinyl needs lighter colors or special paint, because dark colors absorb heat and can warp it. Replacement is sometimes the better choice if the siding is brittle.',
    },
    {
      q: 'How do I know if my Braintree street has historic district rules?',
      a: 'Ask the town’s planning or historical office whether your address sits in a local historic district before choosing colors or materials. Where a district applies, exterior changes visible from the street may need approval first.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Braintree',
      href: '/braintree/interior-painting',
      note: 'The inside of the same houses, from plaster repair to trim.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings are chosen for freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Weymouth',
      href: '/weymouth/exterior-painting',
      note: 'East of Braintree, with more salt air from the tidal rivers.',
    },
    {
      label: 'Exterior painting in Milton',
      href: '/milton/exterior-painting',
      note: 'North of Braintree, with older and larger homes near the Blue Hills.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'braintree/cabinet-refinishing',
  title: 'Cabinet Refinishing in Braintree, MA: Kitchen Update',
  description:
    'Cabinet refinishing for Braintree MA kitchens built in the post-war boom: when to refinish, when to replace, and how a sprayed finish is prepared.',
  h1: 'Kitchen Cabinet Refinishing in Braintree',
  lede:
    'Refinishing for the oak, birch and painted-wood kitchens in Braintree’s mid-century houses, and an honest look at when replacement makes more sense.',
  intro: [
    'Most Braintree kitchens were laid out between the 1950s and the 1980s, a stretch that covers the median home in town. Typical layouts are a galley or L-shape tucked at the back of a Cape, a ranch kitchen with a wall oven and a pass-through, or a split-level kitchen one half-flight up from the entry. The boxes in these rooms are often solid and well fastened, even when the doors have yellowed, chipped at the edges or collected a century of cooking film.',
    'That is the case for refinishing: keep the cabinet boxes that fit the room, and change the doors, drawer fronts and finish. It is also a project with limits. A kitchen where the layout does not work, or where boxes have swelled from a leak under the sink, is a candidate for replacement instead. This page explains how to tell the difference in a Braintree house.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'The Path a Braintree Kitchen Takes from Worn to Refinished',
      intro: 'A refinish is mostly preparation. Here is the order, which also explains why it takes longer than painting a wall.',
      steps: [
        {
          title: 'Number, remove and label every door',
          desc: 'Doors and drawer fronts come off and are marked so they return to the right opening. Hinges and pulls are removed and bagged.',
        },
        {
          title: 'Degrease before anything else',
          desc: 'Years of cooking vapor leave a film, especially around the range. Paint over it fails, so a strong degreaser pass comes before sanding.',
        },
        {
          title: 'Repair dents, holes and old hardware marks',
          desc: 'Old pull holes are filled if the hardware is changing, and chips and dings are patched and sanded flush.',
        },
        {
          title: 'Scuff-sand and prime with a bonding primer',
          desc: 'Slick factory finishes need a bonding primer so the topcoat grips. Open-grain oak may also take a grain filler if a smooth look is wanted.',
        },
        {
          title: 'Spray or brush the finish in coats',
          desc: 'Thin coats with light sanding between them produce a smoother result than one heavy coat. Doors cure flat and off the boxes.',
        },
        {
          title: 'Rehang, adjust and replace soft-close hardware if wanted',
          desc: 'Doors are rehung and aligned. Newer hinges can be fitted at this stage if the old ones are worn.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace in a Post-War Braintree Kitchen',
      intro: 'Three routes with different results. The right one depends on the boxes and the layout.',
      columns: ['Route', 'What changes', 'Works best when', 'Limits'],
      rows: [
        ['Refinish', 'Finish color on existing doors and boxes', 'Boxes are sound and the layout works.', 'Cannot fix a poor layout or damaged boxes.'],
        ['Reface', 'New doors and veneer over existing boxes', 'You want a different door style.', 'Still reuses the old box dimensions.'],
        ['Replace', 'Everything, including layout', 'Boxes are water-damaged or the room needs reworking.', 'Largest scope, with plumbing and electrical coordination.'],
        ['Refinish plus new hardware', 'Color and pulls', 'You want a visible update with limited disruption.', 'Old hinges and drawer slides remain unless replaced.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Cabinets You Already Own',
      paragraphs: [
        'Braintree kitchens from the 1950s and 1960s often have painted birch or maple cabinets that were enameled on site, while houses updated in the 1970s and 1980s often have oak with a clear finish and thick door profiles. Each takes a refinish differently. Painted wood usually refinishes cleanly after degreasing and sanding. Open-grain oak shows its texture through paint unless filler is used, and some owners like the visible grain while others do not.',
        'A refinish cannot hide a failing box. Look under the sink and beside the dishwasher for swelling, softened particleboard or dark staining. Those are signs that moisture has been there, and no coating makes a swollen box sound again. Solid wood frames, by contrast, are very forgiving and can be refinished more than once.',
        'Layout is the other test. If you cannot open the dishwasher and a drawer at the same time, or the aisle between the range and the sink is too tight, a new finish will still leave you with the same kitchen. Think about the work triangle before spending on color.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Problems We See Behind Braintree Cabinet Doors',
      items: [
        {
          title: 'Yellowed clear finish on oak',
          text: 'Older varnish ambers over decades. A white or soft-colored paint finish changes the look completely.',
        },
        {
          title: 'Worn edges around the pulls',
          text: 'Hands wear the finish at pulls and around the range. Sanding and re-coating restores it.',
        },
        {
          title: 'Warped doors and loose hinge screws',
          text: 'Warped doors and loose hinge screws are common and are fixed before finishing.',
        },
        {
          title: 'Peeling from heat above the oven',
          text: 'Cabinets beside a range take heat and steam. A durable primer and finish help, and keeping the hood fan working helps more.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Before Cabinet Doors Leave Your Braintree Kitchen',
      items: [
        'Where will the doors be finished, and where are they stored while they cure?',
        'What primer is used over my existing finish, and is it a bonding type?',
        'Will the boxes be refinished inside as well, or only the visible faces?',
        'How will old hardware holes be handled if I change the pulls?',
        'How many coats are applied, and is there sanding between them?',
        'Can I keep a working sink and fridge during the job?',
        'What does the finish need in the first weeks, such as avoiding harsh cleaners?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Braintree Kitchen Refinish Around the Calendar',
      items: [
        {
          title: 'Holiday months',
          text: 'Many households want the kitchen finished before big family meals, so the weeks before that fill first.',
        },
        {
          title: 'Humid summer weeks',
          text: 'Finishes cure more slowly in damp air. Air conditioning or a dehumidifier in the work area helps.',
        },
        {
          title: 'Dry heating season',
          text: 'Low indoor humidity helps curing, though wood may shrink slightly and reveal door gaps.',
        },
        {
          title: 'Spring',
          text: 'A good time for refinishing with windows open for ventilation, as long as temperatures are mild.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is refinishing worth it for a 1960s Braintree kitchen?',
      a: 'If the boxes are solid and the layout works, usually yes. Many cabinets from that era are sturdy, and refinishing keeps them out of the landfill. If boxes are water-damaged or the layout is cramped, replacement is more sensible.',
    },
    {
      q: 'Can oak cabinets be painted so the grain does not show?',
      a: 'Yes, with a grain filler before priming, but it adds steps. Some owners prefer to leave a little grain visible for texture. A sample door shows what to expect.',
    },
    {
      q: 'Does my Braintree household have to leave while the kitchen doors are being finished?',
      a: 'Usually not. Doors are taken off and finished elsewhere, and the kitchen is out of use for part of the work. Plan for limited access to the sink and counters on some days.',
    },
    {
      q: 'What causes cabinet paint to peel near the stove?',
      a: 'Heat, steam and grease. Proper degreasing and a bonding primer help, and so does running the range hood during cooking.',
    },
    {
      q: 'How do I clean newly refinished cabinets?',
      a: 'Wait for the finish to harden fully, then use a soft cloth with mild soap and water. Strong solvents and abrasive pads can damage a new finish in its first weeks.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Braintree',
      href: '/braintree/interior-painting',
      note: 'Walls and trim around the new cabinet finish.',
    },
    {
      label: 'Cabinet refinishing in Quincy',
      href: '/quincy/cabinet-refinishing',
      note: 'Neighboring city with older two-family kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your kitchen.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'braintree/commercial-painting',
  title: 'Commercial Painting in Braintree, MA for Local Business',
  description:
    'Commercial painting in Braintree MA: offices, retail, medical suites and multi-family buildings near Route 37 and I-93, scheduled around occupied space.',
  h1: 'Commercial Painting for Braintree Businesses',
  lede:
    'Offices, storefronts, medical suites and apartment buildings painted around the people who use them every day.',
  intro: [
    'Braintree has an unusual mix for a suburban town: the large retail draw of South Shore Plaza, office and service space along the I-93, Route 3 and Route 37 corridors, a commuter hub at the Braintree Red Line station, and village centers in South Braintree and East Braintree with older storefronts. Each building type asks for a different schedule and a different coating.',
    'Commercial painting is mostly logistics. Customers, tenants and staff are still there, and an area closed for a day has to reopen on time. The pages below describe what to settle with any contractor before work starts, from after-hours access to low-odor products, and what each kind of Braintree property tends to need.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Property Types Around Braintree and What Each Needs',
      items: [
        {
          title: 'Retail and restaurant space',
          text: 'High-traffic walls need scrubbable finishes, and work often has to happen overnight so the store opens normally.',
        },
        {
          title: 'Office suites near the highway corridors',
          text: 'Cubicle and conference walls, reception areas and corridors. Low-odor paints and phased floors keep tenants working.',
        },
        {
          title: 'Medical and dental suites',
          text: 'Cleanable finishes, careful odor control and minimal downtime between patients.',
        },
        {
          title: 'Multi-family buildings',
          text: 'Hallways, stairwells and unit turnovers. Pre-1978 buildings bring lead-safe rules into the plan.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around a Working Braintree Business',
      paragraphs: [
        'The first question for an occupied building is when the space can be empty. A shop at South Shore Plaza may only be accessible after closing, while a professional office may prefer weekends. A good plan names the hours, the areas closed each day and when each zone returns to use.',
        'Odor and ventilation come next. Low-VOC and low-odor coatings let a dental office or a day-care area reopen sooner, and a plan for airflow keeps fumes out of shared spaces. Tenants in the same building should know in advance which corridor or stairwell will be closed.',
        'Access matters too. Elevators, loading docks and parking rules in a multi-tenant building limit when materials move in and out. Asking the property manager about these early prevents delays.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for the Property Manager and the Painter Before the Schedule Is Set',
      items: [
        'Which hours can the space be closed, and which zones must stay open?',
        'Do tenants or customers need notice about odors or blocked corridors?',
        'Are low-odor or low-VOC products specified for this building?',
        'Is the building older than 1978, and does that affect prep?',
        'What are the loading, parking and elevator rules for contractors?',
        'Who signs off on color and sheen before the first coat?',
        'What is the plan if a tenant needs access in a closed zone?',
      ],
    },
    {
      kind: 'steps',
      heading: 'A Phased Repaint of a Multi-Tenant Braintree Building',
      steps: [
        {
          title: 'Survey and color approval',
          desc: 'Walk every area, note substrates and agree on colors and sheens on site in the building’s own light.',
        },
        {
          title: 'Zone the building',
          desc: 'Divide it into areas that can close for a short time and map the order so tenants always have a way in.',
        },
        {
          title: 'Protect and prepare',
          desc: 'Cover floors, fixtures and furniture, patch walls and mask edges. Dust control matters in offices and medical suites.',
        },
        {
          title: 'Prime and paint in each zone',
          desc: 'Coats go on in the agreed hours, with ventilation running and signs at the edges.',
        },
        {
          title: 'Inspect, touch up and hand back the zone',
          desc: 'A walk-through with the manager confirms the area is ready before the next one starts.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices for Common Commercial Surfaces',
      intro: 'The right product depends on traffic, cleaning and the substrate.',
      columns: ['Surface', 'Typical coating', 'Why', 'Consideration'],
      rows: [
        ['Corridor walls', 'Durable satin or eggshell', 'Takes scuffs and wipes clean.', 'Patch dents before painting.'],
        ['Restroom walls', 'Semi-gloss, mildew-resistant', 'Handles moisture and frequent cleaning.', 'Ventilation needs to work.'],
        ['Exterior metal doors and rails', 'Direct-to-metal enamel', 'Resists rust and weather.', 'Remove rust and prime bare spots.'],
        ['Storefront trim and frames', 'Exterior enamel', 'Holds up to sun and road spray.', 'Works best after washing off road film.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Commercial Work Across the Braintree Year',
      items: [
        {
          title: 'Retail holiday season',
          text: 'Shops avoid disruption in the busy weeks, so interior work often shifts to January through early fall.',
        },
        {
          title: 'Exterior months',
          text: 'Storefront and building exterior work follows the same weather limits as homes, with spring and fall the usual windows.',
        },
        {
          title: 'Winter slow period',
          text: 'A common time for interior repaints of offices and common areas, when occupancy and traffic are lower.',
        },
        {
          title: 'Lease turnovers',
          text: 'Unit repaints in apartment and office buildings tend to cluster around lease end dates.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Braintree retail space be painted without closing the store?',
      a: 'Often with overnight or early-morning work and sectioned areas. The plan depends on the size of the space and how much can be closed at once. Ask the contractor to map it before agreeing to a schedule.',
    },
    {
      q: 'What paint is best for a medical or dental office?',
      a: 'Low-odor, washable coatings are a common choice, with semi-gloss in rooms that need frequent cleaning. Ask about drying time and ventilation so the suite can reopen quickly.',
    },
    {
      q: 'Do lead-safe rules apply to a commercial building?',
      a: 'EPA’s rule covers pre-1978 housing and child-occupied facilities such as childcare centers and preschools, so apartment buildings and day-care spaces built before 1978 are included. Other commercial buildings are not covered by that rule, but prep should still control dust.',
    },
    {
      q: 'How do I coordinate painting in a building with several tenants?',
      a: 'Work through the property manager. Notify tenants of closed areas, agree on the order of zones and set a single point of contact for access issues.',
    },
    {
      q: 'Can exterior metal doors and railings be repainted instead of replaced?',
      a: 'In many cases, yes, if rust is surface-level. Removing rust, priming and applying a direct-to-metal enamel extends their life. Heavily corroded parts may need replacement.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and coatings for working buildings.',
    },
    {
      label: 'Exterior painting in Braintree',
      href: '/braintree/exterior-painting',
      note: 'Weather and exposure notes that also apply to storefronts.',
    },
    {
      label: 'Commercial painting in Quincy',
      href: '/quincy/commercial-painting',
      note: 'Next city north, with a dense downtown and office towers.',
    },
    {
      label: 'Ask about a commercial estimate',
      href: '/contact',
      note: 'Describe the building and schedule through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const braintreePages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const braintreeHub: LocalPage = {
  key: 'braintree',
  title: 'Painting Contractor in Braintree, MA | Mass Painters Pro',
  description:
    'Painting in Braintree MA: interior, exterior, cabinet refinishing and commercial work for a post-war town on the South Shore. Request a free estimate.',
  h1: 'Painting Services in Braintree, Massachusetts',
  lede:
    'A town built mostly in the post-war boom, with villages, wooded streets and highway corridors, each asking something different of paint.',
  intro: [
    'Braintree was colonized in 1635 and incorporated in 1640, and in 1888 the villages of Braintree and South Braintree were still separate communities. The town then grew fast: from about 16,000 people in 1940 to about 31,000 in 1960. Census-based housing data puts the median home at around 1956, which is why painters here spend so much time on Capes, ranches and small colonials with decades of paint on them.',
    'Mass Painters Pro serves Braintree with four services: interior painting, exterior painting, cabinet refinishing and commercial painting. This page maps the town’s neighborhoods and weather to the work, and links to each service in more detail. Estimates are requested through the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Four Villages, Four Kinds of Paint Job',
      paragraphs: [
        'Braintree Town Center and South Braintree are the oldest parts of town, with older houses, multi-family buildings and village storefronts. Paint there has often been through many coats, and prep decides how long the new one lasts.',
        'East Braintree, home to Thayer Academy and Pond Meadow Park, is the largest neighborhood by population and mixes older homes with post-war streets. Braintree Highlands is more suburban and leafy, with Capes, ranches and split-levels under mature trees.',
        'Because the town spans I-93, Route 3, Route 37 and Route 53, exterior work near the roads has to deal with film from traffic, while interior work in the older houses has to deal with plaster and lead-era paint.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Braintree Service Fits Which Problem',
      items: [
        {
          title: 'Tired rooms and old trim',
          text: 'Interior painting handles plaster repair, trim layers and lead-safe prep in the town’s older houses. See the interior page for the room-by-room detail.',
        },
        {
          title: 'Peeling siding and damp north walls',
          text: 'Exterior painting deals with washing, scraping and timing in a climate with about 61 inches of snow a year.',
        },
        {
          title: 'A kitchen that works but looks dated',
          text: 'Cabinet refinishing keeps sound boxes and changes the finish, a good fit for post-war kitchens.',
        },
        {
          title: 'Shops, suites and apartment buildings',
          text: 'Commercial painting is planned around occupied space and the building type.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Braintree Areas Compared by Typical Paint Needs',
      columns: ['Area', 'Typical housing', 'Common exterior issue', 'Common interior issue'],
      rows: [
        ['Braintree Town Center', 'Older houses and small multi-family', 'Many layers of old paint', 'Plaster cracks and old trim'],
        ['South Braintree', 'Village homes and storefronts', 'Road film and tight lots', 'Older wiring-era patching'],
        ['East Braintree', 'Mix of older and post-war', 'Shade near parks', 'Basement and trim wear'],
        ['Braintree Highlands', 'Capes, ranches, split-levels', 'Algae under tree cover', 'Hallway and kitchen wear'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Start a Painting Project in Braintree',
      steps: [
        {
          title: 'Decide what is bothering you most',
          desc: 'Peeling outside, tired rooms, or a dated kitchen. This sets which service page to read first.',
        },
        {
          title: 'Check the age of the house',
          desc: 'If it was built before 1978, plan for lead-safe handling of old paint.',
        },
        {
          title: 'Send the request through the form',
          desc: 'Describe the property, rooms or surfaces and your timing.',
        },
        {
          title: 'Review the scope in writing',
          desc: 'Confirm prep, coats, products and who protects floors and landscaping.',
        },
        {
          title: 'Plan the season',
          desc: 'Exterior work follows weather windows, while interior work can go through the year.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Braintree Homeowner’s Pre-Estimate Checklist',
      items: [
        'Walk the exterior after the spring thaw and note peeling, soft wood and open caulk.',
        'Photograph ceilings and walls with cracks or stains.',
        'Find out the year your house was built.',
        'Check whether your street falls inside a local historic district before choosing exterior colors.',
        'Decide which rooms must stay usable during the work.',
        'List kitchen problems: peeling, warped doors or a layout that no longer works.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Braintree Painting Through the Year',
      items: [
        {
          title: 'After the Braintree snowmelt',
          text: 'Time to inspect and book. Exterior work starts when it is dry and mild.',
        },
        {
          title: 'July and August on the South Shore',
          text: 'Good for exterior work with attention to dew and heat, and for open-window interior work.',
        },
        {
          title: 'Crisp October weeks',
          text: 'Cool, dry weeks make a second exterior window before winter.',
        },
        {
          title: 'Deep January and February',
          text: 'Interior painting, cabinet refinishing and commercial repaints in quieter periods.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What services does Mass Painters Pro offer in Braintree?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with details for Braintree properties.',
    },
    {
      q: 'How do I get an estimate for a Braintree painting job?',
      a: 'Use the online request form on the site and describe the property, the work and your timing. The form and the site chat are the ways to reach the team.',
    },
    {
      q: 'Are Braintree houses likely to have lead paint?',
      a: 'Homes built before 1978 may. With a median build year around the mid-1950s, many Braintree houses fall in that group. EPA’s lead-safe rule applies to paid work that disturbs paint in those homes.',
    },
    {
      q: 'Which Braintree neighborhoods tend to need the most exterior prep?',
      a: 'Older areas like Braintree Town Center and South Braintree often have many paint layers, and shaded streets near parks and the Blue Hills edge deal with algae. Each house is different, and a visit settles it.',
    },
    {
      q: 'Can I combine interior and exterior work in one project?',
      a: 'Often yes, and many owners schedule exterior work in spring or fall and interior work when the weather turns. Describe both in your request so the plan covers them.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Braintree',
      href: '/braintree/interior-painting',
      note: 'Plaster, trim and lead-safe prep for post-war houses.',
    },
    {
      label: 'Exterior painting in Braintree',
      href: '/braintree/exterior-painting',
      note: 'Siding, shade and road film.',
    },
    {
      label: 'Cabinet refinishing in Braintree',
      href: '/braintree/cabinet-refinishing',
      note: 'Refinish or replace in a mid-century kitchen.',
    },
    {
      label: 'Commercial painting in Braintree',
      href: '/braintree/commercial-painting',
      note: 'Retail, offices and multi-family buildings.',
    },
    {
      label: 'Painting in Weymouth',
      href: '/weymouth',
      note: 'The neighboring town to the east.',
    },
  ],
};
