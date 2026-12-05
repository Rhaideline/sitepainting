import type { CityProfile, LocalPage } from './types';

/*
 * ROCKPORT, MA.
 *
 * Research notes: the town website, the mass.gov lead-safe renovation page and
 * the Massachusetts Historical Commission town report could not be opened
 * during research (403 / connection refused), so `permits` is intentionally
 * empty and no ordinance is stated as fact in the pages. Village history
 * (Pigeon Cove, Sandy Bay, Halibut Point, Babson Farm Quarry closed 1929,
 * 60+ quarries worked from the mid-1800s to about 1930) comes from published
 * town and state park histories found in web search.
 */

export const rockportProfile: CityProfile = {
  slug: 'rockport',
  county: 'Essex County',
  zips: ['01966'],
  areas: ['Dock Square and Bearskin Neck', 'Sandy Bay', 'Pigeon Cove', 'Folly Cove', 'Halibut Point'],
  housing:
    'A fishing and granite town on the tip of Cape Ann, with a lot of housing from the 1800s through the early 1900s: Capes, Colonials, Victorians and small maritime cottages, many of them close together on narrow lots near the harbor. Newer houses sit on the roads running out of the villages.',
  ground:
    'Cape Ann is granite bedrock with thin soil, surrounded on three sides by the Atlantic. Houses near Sandy Bay, Bearskin Neck and Pigeon Cove take salt air, wind-driven rain and fog, and the shaded, damp lots between ledge outcrops stay wet long after a storm.',
  landmarks: [
    'Bearskin Neck and Motif No. 1',
    'Dock Square',
    'Sandy Bay',
    'Pigeon Cove',
    'Halibut Point State Park (former Babson Farm Quarry, closed 1929)',
    'Folly Cove',
  ],
  roads: ['Route 127', 'Route 127A', 'Main Street', 'Granite Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'rockport/interior-painting',
  title: 'Interior Painting in Rockport, MA | Mass Painters Pro',
  description:
    'Interior painting for Rockport, MA homes: old plaster, narrow Cape rooms, trim, and lead-safe prep for pre-1978 houses. Request a free estimate online.',
  h1: 'Interior Painting for Rockport Homes',
  lede:
    'Walls, ceilings and trim in the Capes, Victorians and fishermen’s cottages of Cape Ann, prepared for the damp air that comes with living beside the ocean.',
  intro: [
    'Rooms in Rockport rarely look like the open rectangles in a paint brochure. A lot of the housing here dates from the 1800s and early 1900s, so you get low ceilings, slanted walls under the roof, plaster that has been patched a dozen times and wide trim that has collected a century of coats. Painting those rooms well is mostly about what happens before the first can is opened.',
    'The setting adds its own wrinkle. Cape Ann is surrounded by the Atlantic, and houses near Sandy Bay, Bearskin Neck and Pigeon Cove live with fog, salt and humidity through most of the year. Interior paint in a seaside house has to go over surfaces that have been damp, and a good estimate accounts for that rather than guessing.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Rooms That Were Built Before Drywall',
      paragraphs: [
        'Plaster over wood lath behaves differently from drywall. It moves with the seasons, it cracks along the lines of the lath, and old repairs can sit slightly proud of the wall. Rolling paint straight over that gives you a finish that highlights every ripple. Skim coats, flexible fillers and a primer that bonds to chalky old paint are what make an older Rockport room read as smooth instead of tired.',
        'Many Capes and cottages here also have sloped knee walls, built-in cupboards, beadboard and deep window casings. Each of those is a separate surface with its own prep. A fair way to compare bids is to ask how each of these features is handled, not just how many square feet of wall there are.',
        'Ceilings deserve the same attention. Water stains from a past roof or window leak will bleed through ordinary paint, so the source has to be confirmed dry and the stain sealed before color goes on.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Damp-Air Problems Inside a Seaside House',
      intro: 'These are the signs that show up most in houses close to the water. Each one changes the prep.',
      items: [
        {
          title: 'Mildew in north-facing corners',
          text: 'Corners and closets that never get sun can grow a gray film. It has to be cleaned off and the cause addressed, otherwise it returns through fresh paint.',
        },
        {
          title: 'Peeling around windows',
          text: 'Condensation runs down old sash windows and soaks the casing paint below. Scraping to sound edges, sanding and priming bare wood matter more than the topcoat.',
        },
        {
          title: 'Small baths with a window and no fan',
          text: 'Small older bathrooms often have a window and no fan. A moisture-resistant finish helps, but so does fixing the airflow.',
        },
        {
          title: 'Salt haze on glass and metal',
          text: 'Even indoors, a fine film can settle on window hardware and sills near the harbor. Washing before sanding keeps it from being ground into the surface.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Your Rockport Walls Get Painted',
      intro: 'A short list worth going through with whoever gives you an estimate.',
      items: [
        'Was the house built before 1978, and has anyone tested the paint that will be sanded or scraped?',
        'Which rooms have plaster, and how will cracks and old patches be repaired?',
        'Are there active leaks or stains, and has the source been fixed?',
        'How will floors, built-ins and furniture be protected in rooms that are already tight?',
        'Which trim is being painted, and is it being sanded between coats or only wiped down?',
        'What sheen is planned for each room, and why?',
        'If the house is a seasonal or rental property, when can the work happen without guests?',
      ],
    },
    {
      kind: 'steps',
      heading: 'Lead-Safe Prep in a Pre-1978 Rockport House',
      intro:
        'With so much older housing in town, lead paint is a real possibility on trim, doors and window casings. This is the general shape of careful work.',
      steps: [
        {
          title: 'Find out what is there',
          desc: 'Homes built before 1978 may have lead paint under newer coats. Testing the surfaces to be disturbed removes the guesswork.',
        },
        {
          title: 'Contain the work area',
          desc: 'Plastic sheeting, sealed vents and a clear path in and out keep dust in the room being worked on.',
        },
        {
          title: 'Wet-scrape and wet-sand',
          desc: 'Keeping surfaces damp holds dust down. Dry sanding and open flame on old paint are the practices to avoid.',
        },
        {
          title: 'Clean with a HEPA vacuum',
          desc: 'Ordinary household vacuums can spread fine dust. Wipe-downs and HEPA cleaning finish the room.',
        },
        {
          title: 'Prime and coat',
          desc: 'Once the surface is stable, primer locks the old layers down and the finish coats go on.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Finish for Rockport Rooms',
      intro: 'Sheen changes how a room looks and how it wears. Here is a plain guide.',
      columns: ['Room or surface', 'Common sheen', 'Why it fits'],
      rows: [
        ['Living room and bedroom walls', 'Flat or matte', 'Hides the waviness of old plaster better than glossier finishes.'],
        ['Kitchens and bathrooms', 'Satin or eggshell', 'Wipes clean and stands up to steam from cooking and showers.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Takes knocks and cleaning, and shows crisp edges against the wall color.'],
        ['Ceilings', 'Flat', 'Keeps glare down and helps hide small imperfections overhead.'],
        ['Staircases and hallways', 'Satin', 'High-traffic spots that get scuffed and handled daily.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Color in Rooms With Small Windows and Ocean Light',
      paragraphs: [
        'Light on Cape Ann changes quickly. A bright morning off the water can turn into fog by afternoon, and a room with one small window will look very different at each end of the day. Test colors on the wall and watch them across a full day before committing.',
        'In older houses with low ceilings, lighter ceiling and trim colors help a room feel taller, while deeper wall colors can make a small room feel cozy instead of cramped. If you are painting a vacation home, think about how it reads in winter light as well as summer.',
        'You can request a free estimate through the form on this site and describe the rooms, the age of the house and any problem areas you already know about.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does paint peel on the inside of my Rockport house when the room looks dry?',
      a: 'Coastal humidity gets into plaster, wood and old paint layers even when a room feels dry to the touch. If the surface was painted over dust, wax or a glossy old coat without proper prep, moisture finds the weak bond and lifts it. Cleaning, scuff-sanding and priming are the usual remedy.',
    },
    {
      q: 'Does lead paint matter when painting inside an older Cape Ann home?',
      a: 'It can. Houses built before 1978 may contain lead paint, and sanding or scraping disturbs it. Massachusetts and federal rules cover paid renovation work in those homes, so ask any painter how they handle lead-safe practices before they start.',
    },
    {
      q: 'Can you paint over wallpaper in a century-old house?',
      a: 'Sometimes, but old wallpaper often hides plaster damage and may have layers beneath it. Removing it, repairing the wall and priming usually gives a more lasting result than painting over the seams.',
    },
    {
      q: 'How do I choose between flat and eggshell for a small room?',
      a: 'Flat hides surface flaws and softens light, which suits older walls. Eggshell cleans more easily, so it is a better call for rooms that get handled a lot, such as a mudroom or kitchen.',
    },
    {
      q: 'What should I do if I rent my place to summer guests?',
      a: 'Plan the work for the off-season or a gap in bookings, and tell the painter about key dates up front. Low-odor products and good ventilation help the rooms be usable sooner.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Rockport',
      href: '/rockport/exterior-painting',
      note: 'Siding, trim and salt-air wear on the outside of the same house.',
    },
    {
      label: 'Cabinet refinishing in Rockport',
      href: '/rockport/cabinet-refinishing',
      note: 'Kitchens in older houses often need cabinets handled with the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A closer read on what pre-1978 paint means for a renovation.',
    },
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'Another North Shore town with a lot of older housing.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'rockport/exterior-painting',
  title: 'Exterior Painting in Rockport, MA: Salt-Air Siding',
  description:
    'Exterior house painting in Rockport, MA: salt air, fog, wind-driven rain and wood siding on Cape Ann, with prep and season timing explained.',
  h1: 'Exterior House Painting in Rockport, Massachusetts',
  lede:
    'Clapboards, shingles and trim on a granite point surrounded by the Atlantic, where weather decides how long a paint job lasts.',
  intro: [
    'Few Massachusetts towns put paint through more than Rockport does. Cape Ann juts into the Atlantic, so houses near Sandy Bay, Pigeon Cove, Folly Cove and Bearskin Neck face salt spray, driving rain, fog banks and winter wind. A paint job that would last a long time inland can chalk, blister or peel noticeably sooner on the water side of the street.',
    'That is why exterior work here is judged by prep and timing more than by the paint can. The weather can be cold and damp for long stretches, wood siding holds moisture, and many houses sit in the shade of ledge, trees and their neighbors. The sections below cover what that means for your siding, trim and schedule.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Finding the Painting Window on Cape Ann',
      intro: 'Exterior coatings need dry surfaces and mild temperatures. On the coast those conditions are narrower than inland.',
      items: [
        {
          title: 'Late-spring fog mornings',
          text: 'Wood is drying out from winter and the days are lengthening. Fog still rolls in, so mornings can be too damp to start.',
        },
        {
          title: 'Summer dew and haze',
          text: 'The most dependable stretch, but dew and humidity near the water can still delay the start of the day. Tourist traffic also affects access near the harbor.',
        },
        {
          title: 'September temperature drops',
          text: 'Cooler nights bring dew and falling temperatures. Many labels set a minimum temperature for application, so the window closes earlier than people expect.',
        },
        {
          title: 'Winter inspection months',
          text: 'Not a painting season outdoors. It is a good time to inspect for damage, order materials and plan a spring schedule.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Salt Air Does to a Painted Surface',
      paragraphs: [
        'Salt attracts moisture, and moisture is the enemy of paint adhesion. On houses close to the shore, a thin film of salt settles on siding, sills and railings, and if it is painted over without washing it can trap water under the coating. Blisters and peeling often start there.',
        'Wind-driven rain pushes water into joints, behind trim and under the lower edge of clapboards. The first places to fail are usually the bottom courses, window sills, corner boards and the horizontal faces of trim, where water sits.',
        'Because of this, careful exterior work on Cape Ann starts with a thorough wash, followed by scraping, sanding and spot-priming bare wood. Skipping those steps to save time is the usual reason a coast paint job fails early.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Rockport and How They Take Paint',
      intro: 'Different surfaces need different prep and different coatings.',
      columns: ['Siding', 'What to watch', 'Typical approach'],
      rows: [
        ['Wood clapboard', 'Cracked lower edges, loose paint, soft spots near the ground', 'Scrape, sand, spot-prime, caulk joints, two finish coats'],
        ['Cedar shingles', 'Weathering, mildew and uneven absorption', 'Clean, let dry, then stain or paint with a product made for shingles'],
        ['Vinyl or aluminum', 'Fading and chalking; limited color change allowed', 'Wash, then use a coating rated for those surfaces'],
        ['Trim and fascia', 'Water traps on horizontal faces, rot at joints', 'Repair or replace rot first, then prime and coat'],
        ['Masonry and foundation', 'Efflorescence and salt damage', 'Clean, treat, then use a masonry coating if painting at all'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Cape Ann House',
      items: [
        {
          title: 'South and east exposures',
          text: 'Sun and ocean wind together dry out and chalk the paint on these sides sooner than the sheltered back of the house.',
        },
        {
          title: 'Sills and sashes by the sea',
          text: 'Water sits on sills and wicks into joints. Rot here goes unnoticed until it is deep.',
        },
        {
          title: 'Porch decks and rails',
          text: 'Horizontal wood takes the most water. Porch paint needs a floor-grade coating and open end grain sealed.',
        },
        {
          title: 'Houses on ledge with shade',
          text: 'Cold, damp spots under trees and against rock grow mildew on siding. Washing and, if needed, a mildew-resistant coat help.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Rockport Exterior',
      steps: [
        {
          title: 'Look at the house with water in mind',
          desc: 'An inspection should note rot, failed caulk, missing flashing and gutters that dump water against the wall.',
        },
        {
          title: 'Wash away salt and mildew',
          desc: 'Low-pressure washing with a suitable cleaner, then enough drying time before anything else is applied.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off to a sound edge, rotted wood is replaced and holes are filled.',
        },
        {
          title: 'Prime bare spots and caulk joints',
          desc: 'Spot-priming bare wood keeps the topcoat from soaking in unevenly, and flexible caulk seals gaps.',
        },
        {
          title: 'Apply finish coats in good weather',
          desc: 'Two coats on dry surfaces, with attention to forecasts for dew, fog and overnight temperature.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Estimate in Rockport',
      items: [
        'Does the estimate include washing, scraping, sanding and priming, or only painting?',
        'How will rotted trim and sills be handled, and is carpentry included or priced separately?',
        'Was the house built before 1978, and if so, how will lead-safe practices be followed?',
        'Which products are intended for coastal exposure, and what do their labels say about application conditions?',
        'How will the crew deal with shrubs, gardens and neighboring property on a tight lot?',
        'If the house sits in a historic area, has anyone checked whether color or material changes need town review?',
        'What happens if fog or rain interrupts the schedule?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near the water in Rockport need repainting?',
      a: 'There is no single number. Exposure, color, siding and prep quality all matter. Houses facing the ocean usually need attention sooner than sheltered ones, and a yearly look at sills, corners and lower courses helps you catch problems early.',
    },
    {
      q: 'Does my house need town approval to be repainted?',
      a: 'Same-color repainting often does not, but local rules can differ by location, especially in historic areas. Check with the town’s building or historic officials before changing colors or materials.',
    },
    {
      q: 'Why does paint blister on my south-facing wall?',
      a: 'Blisters usually mean moisture got behind the coating, either from wood that was damp when painted or from water entering through gaps. Heat and sun then push the film away. The fix is to find and stop the moisture, then recoat.',
    },
    {
      q: 'Can cedar shingles be painted, or should I stain them?',
      a: 'Both are done. Stain lets the grain show and is usually easier to renew, while paint gives a solid color but needs more upkeep on the edges. Which is better depends on the shingle condition and the look you want.',
    },
    {
      q: 'What can I do between paint jobs to protect my siding?',
      a: 'Rinse salt off with a garden hose, keep shrubs trimmed back from walls, fix gutter leaks and recaulk joints that open. Small repairs now are far cheaper than rot repair later.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Rockport',
      href: '/rockport/interior-painting',
      note: 'The inside of the same older house, from plaster to trim.',
    },
    {
      label: 'Commercial painting in Rockport',
      href: '/rockport/commercial-painting',
      note: 'Storefronts and harbor-side buildings take the same weather.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product types and what to expect from each.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'A coastal neighbor with many older wood-sided houses.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'rockport/cabinet-refinishing',
  title: 'Cabinet Refinishing in Rockport, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Rockport, MA: old Cape and cottage kitchens, painted wood doors, factory finishes, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Rockport',
  lede:
    'New color and a hard finish for the cabinets in Cape Ann’s older kitchens, without tearing out boxes that still work.',
  intro: [
    'Kitchens in Rockport tend to be small. In Capes, cottages and converted fishermen’s houses the room often sits against an outside wall, has one window and a run of cabinets that someone installed decades ago. The boxes are frequently solid and well fitted to odd walls, which is a good reason to keep them and change only the surface.',
    'Refinishing is a good fit for that situation. New doors can be costly and may not match a crooked wall, while a properly prepared and sprayed or brushed finish gives a fresh look in the existing footprint. The details below explain how to judge your cabinets and what a decent job involves.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'From Greasy Doors to Hard Finish: The Sequence',
      intro: 'Cabinet finishing is mostly preparation, and the steps cannot be rushed.',
      steps: [
        {
          title: 'Number and remove doors',
          desc: 'Doors, drawer fronts and hardware come off and are labeled so they return to the same openings.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Years of cooking vapor leave a film that blocks adhesion. A strong cleaner comes before any sanding.',
        },
        {
          title: 'Repair and sand',
          desc: 'Dings, old hinge holes and open grain are filled, then surfaces are scuffed so primer can grip.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'This layer matters most on glossy factory finishes and on wood that can bleed tannins.',
        },
        {
          title: 'Apply the finish coats',
          desc: 'Thin, even coats with light sanding between them, then curing time before doors are hung.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace Your Rockport Cabinets',
      intro: 'The right call depends on the condition of the boxes and what you want from the room.',
      columns: ['Option', 'Good when', 'Trade-off'],
      rows: [
        ['Refinish', 'Boxes are sound and the layout works', 'The door style and layout stay as they are'],
        ['Reface', 'You want new door styles on existing boxes', 'More cost than refinishing and still limited by the old layout'],
        ['Replace', 'Boxes are damaged, water-stained or the layout fails', 'Highest disruption, and fitting to old crooked walls can be difficult'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Kitchen You Actually Have',
      paragraphs: [
        'An older Rockport house often carries more than one era of kitchen at once. You may find original painted wood cabinets under a later coat, a 1960s or 1970s run of stained doors, and a 1990s laminate addition. Each takes finish differently. Solid wood paints well, laminate needs a special primer and veneer can lift if it was exposed to water.',
        'Sea air adds a practical test. Cabinets beside a window that is opened often, or near a back door, can show swelling at the bottom rails. If wood has swelled or delaminated, repair comes first, and in some cases replacing a single door or panel is cleaner than trying to hide the damage.',
        'Look closely at the cabinet box under the sink, too. A past leak leaves stains and soft particleboard that no paint will fix.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Decide How a Cabinet Finish Wears',
      items: [
        {
          title: 'Doors beside the stove',
          text: 'Heat and grease hit these hardest. Cleaning and a durable finish matter most here.',
        },
        {
          title: 'Edges and corners',
          text: 'These are where chips begin. A well-built finish wraps all the way around edges rather than stopping at a visible line.',
        },
        {
          title: 'Hardware holes',
          text: 'Changing pulls to a different size means filling and redrilling. Decide on hardware before finishing, not after.',
        },
        {
          title: 'Humidity near the water',
          text: 'Kitchens in damp seaside houses benefit from finishes that cure hard and resist moisture, plus decent ventilation over the range.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire Someone to Finish Your Cabinets',
      items: [
        'Are the doors solid wood, veneer, laminate or a mix, and how will each be prepared?',
        'Will drawers and the insides of doors be done, or only the faces?',
        'Is the finish brushed, rolled or sprayed, and where will the doors be finished?',
        'How long will the kitchen be partly out of use, and where will the doors dry?',
        'What does the estimate say about repairs, such as swollen or cracked parts?',
        'Was the house built before 1978, and could the kitchen walls disturb old paint during prep?',
        'Are new hinges or soft-close hardware part of the plan?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Through a Cabinet Job in a Small Kitchen',
      paragraphs: [
        'Because Rockport kitchens are compact, the logistics matter. Doors need flat space to dry, and a spare room, garage or enclosed porch is useful. Ask how the work will be staged so you are not cooking around wet doors for a week.',
        'If you rent the house in summer, schedule cabinets for a gap between bookings. Curing continues after the finish feels dry, so gentle use for the first couple of weeks helps it last.',
        'To start, send a request for a free estimate through the form on the site and mention the age of the kitchen and its materials.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painted cabinets in an old Rockport kitchen really look new?',
      a: 'If the boxes are sound and the prep is thorough, the difference can be dramatic. Good results come from cleaning, repairing and priming correctly; the color itself is the easy part.',
    },
    {
      q: 'Will cabinet paint chip where I touch it most?',
      a: 'Wear happens at edges, pulls and the area around the stove. A hard, properly cured finish resists it, but no finish is chip-proof. Touch-up is part of normal ownership.',
    },
    {
      q: 'Is it worth refinishing laminate cabinets?',
      a: 'Sometimes. Laminate needs a primer made to bond to slick surfaces, and swollen or peeling laminate should be repaired or replaced first. Ask how the painter will test adhesion.',
    },
    {
      q: 'How do I pick a color for a kitchen with one small window?',
      a: 'Sample on a door and look at it morning, noon and evening. Lighter colors bounce light around, while deeper tones can work well if the room has good artificial lighting.',
    },
    {
      q: 'Should the dishes come out of the cupboards before refinishing starts?',
      a: 'Usually the contents are cleared so doors and frames can be reached and dust kept off dishes. Ask what the painter expects so you can plan where food and dishes go.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Rockport',
      href: '/rockport/interior-painting',
      note: 'Walls and trim in the kitchen often get done alongside the cabinets.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller comparison of cost and disruption.',
    },
    {
      label: 'Cabinet refinishing in Salem',
      href: '/salem/cabinet-refinishing',
      note: 'Another North Shore town with older kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the kitchen and its materials in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'rockport/commercial-painting',
  title: 'Commercial Painting in Rockport, MA: Shops & Inns',
  description:
    'Commercial painting in Rockport, MA: Dock Square shops, harbor-side buildings, inns and galleries, scheduled around seasonal trade and tourist traffic.',
  h1: 'Commercial Painting for Rockport Businesses',
  lede:
    'Storefronts, galleries, restaurants and inns on Cape Ann, painted around the tourist calendar so your doors stay open when customers arrive.',
  intro: [
    'Rockport’s economy runs on visitors. Dock Square, Bearskin Neck and the harbor draw crowds through spring, summer and fall, and the shops, galleries, restaurants and inns that serve them are judged in part by how they look from the sidewalk. Peeling paint on a storefront or a tired sign board is noticed immediately.',
    'The calendar is the hard part. The months best for outdoor painting are also the months when you can least afford to close or block an entrance. Good planning means picking work windows, staging around opening hours and choosing finishes that cope with salt and foot traffic.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types That Make Up the Rockport Commercial Mix',
      items: [
        {
          title: 'Small harbor shops',
          text: 'Narrow wood-framed storefronts close to the water take salt and spray, and often have little room for scaffolding.',
        },
        {
          title: 'Galleries and studios',
          text: 'Interior color and wall condition matter for display. Clean, even walls help artwork look right.',
        },
        {
          title: 'Dining rooms and takeout counters',
          text: 'Kitchens and dining rooms need washable finishes and work that fits around cleaning schedules and health standards.',
        },
        {
          title: 'Inns and guest houses',
          text: 'Rooms and common areas are painted in sections so part of the property can stay in use.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Where the Sidewalk Is the Work Site',
      paragraphs: [
        'Many Rockport businesses sit directly on narrow streets and walkways. Ladders, drop cloths and wet paint near a public path need clear barriers and signs. Ask how the crew plans to protect pedestrians, keep entrances open and clean up each day.',
        'Because of the tight spaces, deliveries and equipment are also an issue. Early starts, off-hours work and phased sections help reduce disruption to neighbors and customers.',
        'Exterior color on a commercial building may also involve the landlord, a sign permit or town review in some areas. It is worth confirming those points before a color is chosen.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around Rockport’s Visitor Year',
      items: [
        {
          title: 'Late winter to early spring',
          text: 'Quiet months for interior projects such as dining rooms, galleries and guest rooms.',
        },
        {
          title: 'Spring before the crowds',
          text: 'A strong window for exteriors, once weather settles and before the busy weekends.',
        },
        {
          title: 'Peak season',
          text: 'Best kept for touch-ups that do not block entrances. Large jobs here mean lost trade.',
        },
        {
          title: 'Fall after the rush',
          text: 'Another outdoor window, with shorter days and cooling temperatures to watch.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Pin Down Before a Commercial Job Starts',
      items: [
        'Which hours can the crew work, and which areas must stay open?',
        'Is the building owned or leased, and who must approve colors and work?',
        'What finishes are planned for high-touch areas such as counters, doors and restrooms?',
        'How will fumes and dust be kept away from food service and guests?',
        'Is the exterior wood, brick, stone or metal, and how will each be prepped?',
        'Is any signage, awning or lighting being removed and reinstalled?',
        'How is access handled if the work area is on a public sidewalk?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices for Commercial Surfaces on the Coast',
      columns: ['Surface', 'Typical need', 'Consideration'],
      rows: [
        ['Exterior wood storefronts', 'Weather and salt resistance', 'Wash, prime bare wood and recoat on a regular cycle'],
        ['Interior dining and retail walls', 'Washable, low-odor finish', 'Satin or eggshell is common for cleaning'],
        ['Doors and handrails', 'Impact and hand-oil resistance', 'Durable enamels and good cure time'],
        ['Metal railings and fixtures', 'Rust control near salt air', 'Remove rust, prime with a rust-inhibiting product, then topcoat'],
        ['Floors and stairs', 'Slip resistance and wear', 'Use coatings made for foot traffic'],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Workable Plan for Painting an Occupied Rockport Business',
      steps: [
        {
          title: 'Walk the property together',
          desc: 'Note surfaces, access, hours and the areas that cannot close.',
        },
        {
          title: 'Set phases and dates',
          desc: 'Split the job by area so part of the business stays running.',
        },
        {
          title: 'Protect people and goods',
          desc: 'Barriers, covers and clear signage go up before work begins.',
        },
        {
          title: 'Paint and cure',
          desc: 'Respect drying times so doors and counters are not used too soon.',
        },
        {
          title: 'Final walkthrough',
          desc: 'Check edges, touch-ups and cleanup before the area reopens.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a shop in Dock Square stay open while it is being painted?',
      a: 'Often yes, with planning. Painting in phases, working off-hours and keeping the main entrance clear are common ways to keep trade going. The details depend on the building.',
    },
    {
      q: 'Who decides the exterior color of a rented storefront in Rockport?',
      a: 'The landlord usually has a say, and local rules may apply depending on the location. Confirm approvals in writing before any color is purchased.',
    },
    {
      q: 'How do restaurants handle painting without closing?',
      a: 'Most work is scheduled for slow days or overnight, with low-odor products and careful containment. Food areas get extra protection and cleanup.',
    },
    {
      q: 'What finish is best for a busy gallery wall?',
      a: 'A smooth, matte or low-sheen finish on well-prepared walls shows art without glare. Scuff-resistant formulas help in areas where people brush past.',
    },
    {
      q: 'Does salt air affect commercial paint schedules?',
      a: 'Yes. Exposed exteriors near the harbor may need washing, rust treatment and recoating more often than inland buildings, so build that into a maintenance plan.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Rockport',
      href: '/rockport/exterior-painting',
      note: 'The weather and siding side of coastal buildings.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and choosing finishes.',
    },
    {
      label: 'Commercial painting in Salem',
      href: '/salem/commercial-painting',
      note: 'Another North Shore business district.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about the building and trading hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const rockportPages: LocalPage[] = [interior, exterior, cabinets, commercial];

/* ────────────────────────────────────────────────────────────────────────── */

export const rockportHub: LocalPage = {
  key: 'rockport',
  title: 'Painting Contractor in Rockport, MA | Mass Painters Pro',
  description:
    'House and business painting in Rockport, MA: granite-point weather, older homes, village notes, plus links to our four painting services.',
  h1: 'Painting in Rockport, Massachusetts',
  lede:
    'A guide to painting in a granite town at the end of Cape Ann: the villages, the weather, the housing and the four kinds of work available.',
  intro: [
    'Rockport sits at the tip of Cape Ann in Essex County, with a harbor, a village center at Dock Square and Bearskin Neck, and smaller communities such as Pigeon Cove, Sandy Bay and Folly Cove. It grew on fishing and on granite; the quarries around Halibut Point were worked into the early twentieth century, and the town’s housing still reflects those decades.',
    'Painting here means working with that history and that coastline. Older houses, salty air, fog, tight lots and a heavy visitor season all shape what a good paint job looks like. This page explains how, and points to the four services Mass Painters Pro offers for Rockport homes and businesses.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Shaped by Granite and Water',
      paragraphs: [
        'Cape Ann is built on bedrock, and Rockport’s granite industry once shipped stone from dozens of quarries. Pigeon Cove grew as a quarrying and fishing village, while Sandy Bay developed as the commercial and residential core. Halibut Point, home of the former Babson Farm Quarry, is now a state park.',
        'That history left a town with older housing packed onto narrow, rocky lots. Walls, trim and siding have been repainted many times, which affects how new work should be prepared.',
        'Today the main roads, including Route 127 and Route 127A, connect the villages and carry visitors to the harbor, so businesses and homes on them see a lot of eyes.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Four Different Rockport Questions',
      intro: 'Each service has its own page with local detail.',
      items: [
        {
          title: 'Lath-and-plaster rooms, century-old casings',
          text: 'Plaster walls, sloped ceilings and lead-safe prep in older houses. See the interior page for how those rooms are handled.',
        },
        {
          title: 'Siding against the Atlantic',
          text: 'Salt, fog and wind-driven rain on wood siding. The exterior page covers prep and timing.',
        },
        {
          title: 'Small kitchens, keep the boxes',
          text: 'Small older kitchens where keeping the boxes makes sense. The cabinet page explains refinish versus replace.',
        },
        {
          title: 'Shops, galleries and inns',
          text: 'Shops, galleries, restaurants and inns that cannot close in summer. The commercial page covers scheduling.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Starting a Painting Project in Rockport',
      steps: [
        {
          title: 'Decide what is wrong and what you want',
          desc: 'Peeling, fading, a dated kitchen or a business refresh each call for different work.',
        },
        {
          title: 'Check the age of the building',
          desc: 'Houses built before 1978 may have lead paint, which changes how prep is done.',
        },
        {
          title: 'Check local review where it might apply',
          desc: 'If you plan color or material changes, ask the town whether your location needs review.',
        },
        {
          title: 'Request an estimate',
          desc: 'Use the online form to describe the property and the work.',
        },
        {
          title: 'Plan around the weather and the season',
          desc: 'Exterior work needs dry, mild days, and businesses need to avoid peak weekends.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'What the Rockport Calendar Means for Painting',
      items: [
        {
          title: 'April to June at the harbor',
          text: 'Good for exterior planning and for interior work before summer guests arrive.',
        },
        {
          title: 'July and August crowds',
          text: 'Dependable weather but busy streets, so work near the harbor needs careful staging.',
        },
        {
          title: 'The October stretch',
          text: 'A second outdoor window, closing as temperatures drop.',
        },
        {
          title: 'Rockport off-season interior weeks',
          text: 'Interiors, cabinets and planning for the next season.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Rockport Property Types to a Painting Service',
      columns: ['Property', 'Likely service', 'Main concern'],
      rows: [
        ['Older Cape or cottage', 'Interior and exterior painting', 'Plaster, old paint layers and salt air'],
        ['Harbor-side house', 'Exterior painting', 'Salt, wind and moisture behind siding'],
        ['Dated kitchen in a sound house', 'Cabinet refinishing', 'Keeping boxes, changing the finish'],
        ['Shop or gallery', 'Commercial painting', 'Staying open and keeping sidewalks safe'],
        ['Inn or guest house', 'Interior and commercial painting', 'Phasing around bookings'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request a Rockport Estimate',
      items: [
        'Approximate age of the building and any known lead paint testing.',
        'Which surfaces need work: siding, trim, walls, cabinets or all of them.',
        'Any leaks, rot or mildew you already know about.',
        'Whether the property is seasonal, rented or occupied year-round.',
        'Photos of problem areas to describe in the form.',
        'Preferred timing and any dates that must be avoided.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which parts of Rockport do you serve?',
      a: 'The listed work covers Rockport as a whole, including the village center, Pigeon Cove, Sandy Bay and Folly Cove. Describe your address in the estimate form and the details can be confirmed.',
    },
    {
      q: 'Why are painting jobs in Rockport different from inland towns?',
      a: 'Salt air, fog, wind-driven rain and older wood buildings all raise the importance of prep and timing. Inland houses are usually less exposed.',
    },
    {
      q: 'How do I request an estimate?',
      a: 'Use the online form on this site. It is free, and you can describe the property, the work and your timing there.',
    },
    {
      q: 'Does Rockport have rules about house colors?',
      a: 'Rules can vary by location, and some areas have review of exterior changes. Check with the town before changing colors or materials, and keep any approval in writing.',
    },
    {
      q: 'Can you paint a rental or vacation home between bookings?',
      a: 'Planning around bookings is a normal part of estimating. Share your calendar in the form so work can be scheduled for a quiet window.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Rockport',
      href: '/rockport/interior-painting',
      note: 'Plaster, trim and older rooms.',
    },
    {
      label: 'Exterior painting in Rockport',
      href: '/rockport/exterior-painting',
      note: 'Siding and salt-air prep.',
    },
    {
      label: 'Cabinet refinishing in Rockport',
      href: '/rockport/cabinet-refinishing',
      note: 'Small kitchens and refinish versus replace.',
    },
    {
      label: 'Commercial painting in Rockport',
      href: '/rockport/commercial-painting',
      note: 'Shops, galleries and inns.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send your project details through the form.',
    },
  ],
};
