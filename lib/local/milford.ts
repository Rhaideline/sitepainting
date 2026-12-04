import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * MILFORD, MA: research notes.
 *
 * Sources opened for this town:
 *  - Wikipedia, Milford, Massachusetts (ZIP 01757, 14.9 sq mi, Charles River
 *    drainage, Mill River, I-495 plus routes 16, 85, 109 and 140, Milford pink
 *    granite quarried until about 1940, 1854 Town Hall, Memorial Hall,
 *    Ted's Diner on the National Register, 10,713 housing units in 2000).
 *  - EPA Renovation, Repair and Painting Program pages (epa.gov/lead).
 * The Massachusetts lead-law page could not be opened, so no state lead
 * rule is stated as fact here.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program-contractors',
  sourceLabel: 'epa.gov: RRP program for contractors',
  rules: [
    'Anyone paid to perform work that disturbs paint in housing built before 1978 must be certified under the RRP rule, and that includes sole proprietorships.',
    'Minor repair and maintenance that disturbs six square feet or less of paint per room inside, or 20 square feet or less on the outside of a building, falls under a small-job exemption.',
    'Window replacement and demolition of painted surfaces are covered regardless of square footage.',
    'Paint testing is not required by the rule, but unless there is documentation that the paint is not lead-based, the rule applies to pre-1978 work.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA RRP rule, exterior work',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program-contractors',
  sourceLabel: 'epa.gov: RRP program for contractors',
  rules: [
    'Scraping or sanding old paint on a house built before 1978 is work the EPA covers once it disturbs more than 20 square feet of exterior paint.',
    'The rule applies to every firm paid for the work, not only large companies, so an unlicensed handyman scraping a porch is not exempt.',
    'The EPA states that paint testing is optional, but without documentation that the paint is lead-free the pre-1978 requirements apply.',
    'Housing built in 1978 or later is outside the rule.',
  ],
};

export const milfordProfile: CityProfile = {
  slug: 'milford',
  county: 'Worcester County',
  zips: ['01757'],
  areas: ['Downtown Milford and Main Street', 'Plains Park area', 'Lincoln Square', 'Route 16 and Route 109 corridors'],
  housing:
    'Milford was incorporated in 1780 and grew on quarrying: Milford pink granite was discovered in 1870 and fueled the local economy until about 1940. That left an older core of nineteenth and early twentieth century housing close to Main Street, surrounded by postwar capes, ranches and colonials. The 2000 census counted 10,713 housing units in a town of about 14.9 square miles, and the site data lists multi-family houses alongside single-family colonials, ranches and capes.',
  ground:
    'Milford is drained by the Charles River, and the Mill River runs through town. Elevation at the center is about 308 feet. Low ground near the rivers stays damp in spring, which feeds mildew on shaded north walls, while hillside lots shed water but catch wind and sun.',
  landmarks: [
    'Memorial Hall (Milford granite, home of the Milford Historical Commission)',
    'Milford Town Hall (1854)',
    'Ted’s Diner (National Register of Historic Places, 2000)',
    'St. Mary’s Cemetery round tower, built of local granite',
    'Plains Park',
    'Milford Regional Medical Center',
    'NEMBA trail network',
  ],
  roads: ['Interstate 495', 'Route 16', 'Route 85', 'Route 109', 'Route 140'],
  permits: [RRP, RRP_EXTERIOR],
};

/* ──────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'milford/interior-painting',
  title: 'Interior Painting in Milford, MA: Granite-Era Homes',
  description:
    'Interior painters for Milford MA homes: plaster walls in granite-era houses, postwar capes and ranches, and lead-safe prep when the house predates 1978.',
  h1: 'Interior Painting in Milford, Massachusetts',
  lede:
    'Room-by-room repainting for Milford houses, from nineteenth century plaster near Main Street to the capes and ranches built after the quarries closed.',
  intro: [
    'Milford is a granite town. The pink stone quarried here was discovered in 1870 and powered the local economy until about 1940, and the houses that went up around those quarries are still standing in the older part of town. Inside them you tend to find plaster over wood lath, tall baseboards, thick door casings and many decades of paint layered on top of each other. A paint job in that kind of room is mostly a preparation job.',
    'Around that core sits a second Milford: the postwar capes, ranches and colonials that spread out along the routes once Interstate 495 opened in 1969. Those rooms are drywall, flat walls and builder-grade trim, and they ask different questions. This page walks through both, and what a homeowner here should have settled before a crew opens the first can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Drywall and Skim Coats in a Town With Two Housing Eras',
      paragraphs: [
        'Start by knocking on the wall. A solid, cold, slightly gritty surface is usually plaster, and plaster over lath is common in the older houses near downtown. It rarely fails all at once. It develops hairline cracks over door heads, a ridge where a patch was feathered badly in 1985, and loose sections near a long-ago roof leak. Paint will hide none of it for long, so cracks get opened, filled and tape-reinforced before primer.',
        'Drywall rooms in the postwar capes and ranches have the opposite habit. The surface is perfectly flat, but the seams telegraph through flat paint under a window with raking light, and nail pops show where the framing dried and moved. Those get set, filled and spot-primed so they do not flash through the final coats.',
        'Many Milford houses have both: an original plaster core and a later addition or finished basement in drywall. Expect the two surfaces to take paint differently, and ask whoever is estimating how they plan to seal the transition so the sheen reads even from the hallway.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Painter Opens a Can in Your Milford House',
      intro: 'A short list that prevents most of the mid-job surprises.',
      items: [
        'Was the house built before 1978, and has anyone documented that the paint is lead-free?',
        'Which walls are plaster and which are drywall, and how will each be primed?',
        'Who moves the furniture, and which rooms will be unavailable on which days?',
        'What sheen is going on ceilings, walls and trim, and is it written into the estimate?',
        'How will cracks over doors and windows be treated so they do not return by next winter?',
        'Will old wallpaper or glued-on paneling be removed first, and by whom?',
        'What happens to stained ceiling patches, and is the stain-blocking primer named?',
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead Rule When the House Predates 1978',
      intro:
        'A lot of Milford housing was built long before 1978. If paint will be sanded, scraped or cut out, this EPA rule decides how the job has to be done.',
      permit: RRP,
    },
    {
      kind: 'cards',
      heading: 'Four Room Types That Show Up in Milford Estimates',
      intro: 'Where the extra prep hours usually go.',
      items: [
        {
          title: 'The front parlor with ten-foot ceilings',
          text: 'Older houses near the center often have tall ceilings and plaster cornice. Scaffold time and careful cutting at the cornice take longer than the walls do.',
        },
        {
          title: 'The kitchen that never dries out',
          text: 'Steam, grease and a range hood that vents nowhere leave a film on walls. It has to be cleaned and de-glossed before paint, or the new coat peels in sheets.',
        },
        {
          title: 'The finished basement',
          text: 'Walls near the foundation can carry efflorescence or damp. Paint is the last step, after the moisture source is found. Masonry primer comes first.',
        },
        {
          title: 'Bedrooms in a multi-family house',
          text: 'Rentals and two-family houses turn over, and scuffed walls need washable paint in a durable sheen. Tenants and schedules shape the order of rooms.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Single Room Gets Painted, From Floor Cover to Walkthrough',
      steps: [
        {
          title: 'Protect before anything else',
          desc: 'Floors get rosin paper or drop cloths taped down, outlets and fixtures are masked, and furniture is gathered in the middle of the room.',
        },
        {
          title: 'Repair and sand',
          desc: 'Nail holes, cracks and dings are filled, sanded smooth and wiped down. In pre-1978 rooms this step changes to wet methods and containment.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Bare patches, stains and any switch from glossy to flat get a primer matched to the problem.',
        },
        {
          title: 'Trim, ceilings, then walls',
          desc: 'Working top to bottom keeps drips from landing on finished surfaces. Two coats on walls is normal unless a color change is mild.',
        },
        {
          title: 'Walk it in daylight',
          desc: 'Touch-ups are marked with the lights off and a window open, because that is when roller marks and holidays appear.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Common Milford Rooms',
      intro: 'A guide to what usually fits, not a rule.',
      columns: ['Room', 'Typical wall sheen', 'Trim', 'Reason'],
      rows: [
        ['Living room, plaster', 'Eggshell or matte', 'Satin or semi-gloss', 'Matte hides a wavy plaster surface better than a glossier finish.'],
        ['Kitchen', 'Satin', 'Semi-gloss', 'Surfaces get wiped, so a harder, cleaner sheen helps.'],
        ['Bathroom', 'Satin', 'Semi-gloss', 'Humidity needs a mildew-resistant, scrubbable film.'],
        ['Hallway in a busy house', 'Satin or eggshell', 'Semi-gloss', 'Scuffs from bags and shoulders favor a harder surface.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my old Milford house need lead-safe painting rules?',
      a: 'If the house was built before 1978 and the work will disturb painted surfaces, the EPA rule for paid contractors applies unless the paint is documented lead-free. Small jobs under six square feet per room are exempt, but window work and demolition are not. Ask any painter whether they are certified for this work before you sign.',
    },
    {
      q: 'Why do cracks keep coming back over my doorways?',
      a: 'In plaster houses the door and window heads are where the structure flexes most, so cracks return when they are simply painted over. Opening the crack, bridging it with tape or fabric and filling in layers holds much longer than a quick coat of caulk.',
    },
    {
      q: 'Can you paint over wallpaper in a Milford colonial?',
      a: 'Sometimes, but it often shows through or lifts at the seams. Removing it, washing off the paste and priming gives the most reliable result. A painter can test one corner before deciding.',
    },
    {
      q: 'How do I protect furniture and floors when rooms are being painted?',
      a: 'Move small items out, and cluster larger pieces in the room center under plastic. Floors should be covered with paper or canvas rather than thin plastic, which slips and tracks paint.',
    },
    {
      q: 'What paint finish works on walls in a rental unit?',
      a: 'A satin or washable eggshell takes scrubbing better than flat paint. Choose a neutral color so touch-ups between tenants blend in without repainting a full room.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Milford',
      href: '/milford/exterior-painting',
      note: 'The outside of the same house, with granite foundations and river humidity in mind.',
    },
    {
      label: 'Milford cabinet refinishing',
      href: '/milford/cabinet-refinishing',
      note: 'Kitchens often get refinished at the same time as the walls around them.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on why pre-1978 paint needs special handling.',
    },
    {
      label: 'Interior painting in Grafton',
      href: '/grafton/interior-painting',
      note: 'A neighboring town with its own mix of older mill housing.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe the rooms and the age of the house.',
    },
  ],
};

/* ──────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'milford/exterior-painting',
  title: 'Exterior Painting in Milford, MA: Wood, Vinyl, Trim',
  description:
    'Exterior painters for Milford MA: river-valley humidity, wind on hillside lots, siding prep, season windows and lead rules for pre-1978 houses.',
  h1: 'Exterior House Painting in Milford, Massachusetts',
  lede:
    'Washing, scraping, priming and finishing the outside of Milford houses, planned around where your lot sits between the Charles and Mill Rivers.',
  intro: [
    'The outside of a Milford house deals with three things the interior never sees: a river valley that holds humidity, hillside lots that take wind and low sun, and New England freeze-thaw. Milford is drained by the Charles River, the Mill River flows through the middle of town, and the town center sits at roughly 308 feet. A north-facing wall in the damp low ground and a west-facing wall on a hill can age very differently on the same street.',
    'Milford also has a long list of older houses that predate 1978, which changes how scraping and sanding must be done. Combine that with a short, unpredictable painting season and the sensible plan is to inspect first, schedule second, and choose paint last.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Reading the Weather Damage on a Milford Exterior',
      intro: 'Four patterns that tell you what the house needs.',
      items: [
        {
          title: 'Green film on the north side',
          text: 'Mildew and algae thrive where the sun does not reach, which is common near the river valleys. It has to be washed with a cleaner, not simply painted over, or it returns through the new coat.',
        },
        {
          title: 'Alligatored paint on the south wall',
          text: 'Cracked, scaly paint where afternoon sun hits is the sign of too many layers and heat cycling. Those areas need scraping back to sound paint.',
        },
        {
          title: 'Peeling at the bottom of the clapboards',
          text: 'Splash from the ground and snow piled against the siding keep the lower boards wet. Painting the back and bottom edges when they are replaced is cheap insurance.',
        },
        {
          title: 'Open joints at windows and corner boards',
          text: 'Gaps let wind-driven rain behind the trim. Caulk and flashing details matter more here than the paint brand.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Milford House',
      intro:
        'Older Milford houses are exactly where this rule bites. It decides whether the crew uses dry scraping and a leaf blower or contained, wet methods.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Milford and How Each Takes Paint',
      intro: 'The material decides the prep, not the color.',
      columns: ['Siding', 'Prep it needs', 'Typical repaint interval', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Scrape, sand, spot-prime, caulk, two finish coats', 'Roughly every seven to ten years', 'Rot at lower courses and window sills.'],
        ['Cedar shingle', 'Wash, let dry fully, then stain or paint', 'Varies with exposure', 'Moisture trapped behind shingles on shaded sides.'],
        ['Aluminum or vinyl', 'Wash, use a primer made for that surface if painting', 'Painted vinyl needs light colors', 'Dark colors can warp vinyl in sun.'],
        ['Brick or granite foundation', 'Usually left alone or treated with a breathable sealer', 'Rarely needs paint', 'Never seal damp masonry with a film-forming coat.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'When the Outside of a Milford House Can Actually Be Painted',
      items: [
        {
          title: 'Thaw weeks, late April into May',
          text: 'The wood is finally drying out, and temperatures climb. Washing and repairs happen now, and painting starts once nights hold above the manufacturer minimums.',
        },
        {
          title: 'Midsummer on Milford houses',
          text: 'The most dependable window. Follow the shade around the house so paint does not flash-dry in direct sun.',
        },
        {
          title: 'Cool dry days after Labor Day',
          text: 'Cool, dry days are excellent for finishing coats, but morning dew and early dark cut the working day short.',
        },
        {
          title: 'Deep winter on Milford siding',
          text: 'Exterior painting stops for most coatings. This is the season for estimates, color decisions and booking the next spring.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Milford House, Top to Bottom',
      steps: [
        {
          title: 'Inspect and mark the rot',
          desc: 'Probe sills, corner boards and lower clapboards with an awl and mark what needs carpentry before any paint is bought.',
        },
        {
          title: 'Wash the whole house',
          desc: 'A low-pressure wash with cleaner lifts mildew and chalk. The wood then needs to dry fully, often a day or two.',
        },
        {
          title: 'Scrape, sand and prime bare wood',
          desc: 'Loose paint comes off back to a firm edge, and every bare spot is primed the same day so rain does not catch it.',
        },
        {
          title: 'Caulk and fill',
          desc: 'Gaps at trim, butt joints and nail holes are sealed with a flexible exterior caulk that is paintable.',
        },
        {
          title: 'Two finish coats',
          desc: 'Trim and doors usually go last, so the crisp lines are not damaged by ladder work.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Estimate on a Milford Exterior',
      items: [
        'Is the house older than 1978, and how will lead-safe work practices be handled?',
        'Which boards will be replaced before painting, and who does the carpentry?',
        'What is the plan for the north wall where mildew keeps returning?',
        'How many coats are included, and on which surfaces?',
        'How are the shrubs, gutters and windows protected?',
        'What happens if rain interrupts a coat?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Color, Stone and the Milford Streetscape',
      paragraphs: [
        'Milford is built partly out of its own rock. Memorial Hall and the round tower at St. Mary’s Cemetery are made of local granite, and plenty of older houses sit on granite foundations or steps. A pinkish gray stone base asks for trim and siding colors that sit well beside it: warm whites, muted greens, deep blues and charcoals tend to look at home next to that tone.',
        'Color choices also affect upkeep. Very dark colors absorb heat on south and west walls, and they show chalking and fading sooner. On a house that bakes in afternoon sun, a mid-tone lasts longer than a near-black.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the best time of year to paint a house exterior in Milford?',
      a: 'Late spring through early fall is the realistic window for most exterior paints, with June to early September the most reliable. Painting depends on dry surfaces and temperatures above the minimum printed on the can, so a cold, damp April or October can lose days.',
    },
    {
      q: 'Why does the north side of my house turn green every year?',
      a: 'North walls stay shaded and damp, especially near rivers and wooded lots, which suits mildew and algae. Washing with a mildew cleaner before painting, trimming back shrubs and choosing a mildew-resistant finish all help, though the film can return in a few seasons.',
    },
    {
      q: 'Can vinyl siding on a Milford home be painted?',
      a: 'It can, using paint made for vinyl and light colors that do not absorb heat. Dark colors on vinyl risk warping in strong sun, so a color change should go lighter or stay close to the original.',
    },
    {
      q: 'Do I need to worry about lead paint on my old house exterior?',
      a: 'For houses built before 1978, scraping or sanding more than 20 square feet of exterior paint falls under the EPA rule for paid contractors unless the paint is documented lead-free. Ask any painter for their certification and how they contain debris.',
    },
    {
      q: 'How do I tell if my clapboards need replacing or just painting?',
      a: 'Press an awl into the wood at the bottom edge and around windows. Soft, spongy wood that crumbles needs replacement, while hard wood with peeling paint only needs scraping and priming.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Milford',
      href: '/milford/interior-painting',
      note: 'Plaster rooms and lead-safe prep inside the same house.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How different paint types hold up through freeze-thaw.',
    },
    {
      label: 'Painting in Milford: the town overview',
      href: '/milford',
      note: 'All four painting services in one place.',
    },
    {
      label: 'Exterior painting in Shrewsbury',
      href: '/shrewsbury/exterior-painting',
      note: 'A comparison for lots farther north in the county.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'milford/cabinet-refinishing',
  title: 'Cabinet Refinishing in Milford, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Milford MA: how to judge boxes and doors, degreasing, spray versus brush, and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Milford, MA',
  lede:
    'Decide whether the cabinets you have are worth refinishing, and what a proper job involves in a Milford kitchen.',
  intro: [
    'Most Milford kitchens fall into one of two groups. In the older houses closer to downtown, the cabinets are often site-built, painted many times, and sized to the room rather than to a catalog. In the capes, ranches and colonials from the postwar decades, they are usually factory boxes in oak, maple or thermofoil. Both can be refinished, and the question is which of them are actually worth it.',
    'Refinishing keeps the boxes and changes the surface, so the layout stays exactly as it is. That is its limit and its strength: a workable layout with tired finishes is a good candidate, while a layout that does not work is not fixed by paint.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'A Ten-Minute Test of Whether Your Milford Cabinets Are Worth Saving',
      intro: 'Go through these before asking anyone for numbers.',
      items: [
        'Are the boxes solid wood or plywood, not swollen particleboard around the sink?',
        'Do the doors close square, with hinges that still hold screws?',
        'Is the layout one you could live with for another ten years?',
        'Is the finish worn but intact, rather than thermofoil that is peeling off the doors?',
        'Is there enough counter space and drawer depth for how you cook?',
        'Are you keeping the countertops, or replacing them in the same project?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Three Cabinet Paths for a Milford Kitchen and What Each One Keeps',
      columns: ['Option', 'What stays', 'What changes', 'Best when'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes, doors, layout, hardware holes', 'Color and surface finish', 'The structure is sound and only the look is tired.'],
        ['Reface', 'Boxes only', 'New doors and drawer fronts, new veneer on frames', 'You want a different door style and the boxes are good.'],
        ['Replace', 'Nothing', 'Layout, storage, everything', 'The boxes are damaged or the room needs a new plan.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Careful Cabinet Refinish Looks Like Day by Day',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered, taken off and moved to a work area. Hinges and pulls are bagged by position.',
        },
        {
          title: 'Degrease the surface',
          desc: 'Cabinets near the range carry a film of cooking oil. Without a degreaser, paint will not bond, however good the primer.',
        },
        {
          title: 'Sand and fill',
          desc: 'Oak grain can be filled for a smooth painted look or left visible. Dings are filled and sanded flush.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A primer made for slick or stained surfaces holds the finish coats and blocks tannin bleed from oak and maple.',
        },
        {
          title: 'Apply finish coats with cure time between',
          desc: 'Sprayed or brushed and rolled, the cabinet coating needs days to harden. Rushing the reinstall causes prints in the finish.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Problems That Come With Different Milford House Ages',
      items: [
        {
          title: 'Layers of old paint on site-built cabinets',
          text: 'Older kitchens near the center may carry many coats, and in a pre-1978 house those layers could contain lead. Sanding is handled with lead-safe methods, or the doors are stripped off site.',
        },
        {
          title: 'Thermofoil on 1990s doors',
          text: 'The vinyl film peels near the stove and dishwasher. Paint will not hold on a failing foil, so those doors usually need replacing.',
        },
        {
          title: 'Oak with heavy grain',
          text: 'Common in postwar kitchens. Painted without a grain filler, the grain still shows, which some owners like and others do not.',
        },
        {
          title: 'Soffits and the gap above the uppers',
          text: 'Many kitchens have a boxed-in space above the cabinets that gets painted as part of the same job, so it matches rather than yellows next to new cabinets.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Color and Hardware in a Milford Kitchen',
      paragraphs: [
        'White and off-white remain the safe choices, but a lot of Milford kitchens are small and lit by a single window, so a very bright white can feel cold. A warmer cream or a soft gray-green often reads better in low light and sits well with granite or butcher block countertops.',
        'New hardware is the cheapest visual upgrade in the project. If you change the pull size, say so before refinishing, because old screw holes have to be filled and redrilled. Soft-close hinges can often be added to existing doors at the same time.',
        'Ask how finished doors are cured and stored. A good shop keeps them flat and dust-free in a separate space until they are fully hard.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Life in Milford',
      items: [
        {
          title: 'Done before Thanksgiving',
          text: 'Kitchens are used hardest from Thanksgiving through the new year. A finish needs about a week to harden, so finishing in October or early November avoids having wet doors in a cooking season.',
        },
        {
          title: 'Warm weeks with Milford windows cracked',
          text: 'Open windows help with ventilation and drying, which makes warm months the easier time for spraying and curing.',
        },
        {
          title: 'Humid days',
          text: 'High humidity slows curing and can cloud some finishes, so a rainy week in July is not ideal.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak cabinets from a 1980s Milford house be painted smooth?',
      a: 'Yes, with a grain filler applied before primer. Without it, the open grain of oak remains visible under paint. Some owners prefer that texture, so ask to see a sample board.',
    },
    {
      q: 'How long do refinished kitchen cabinets last?',
      a: 'It depends on prep, the coating and how hard the kitchen is used. Cabinets near the stove and sink wear fastest. A hard, cured finish with proper degreasing and priming holds up far better than a quick brush coat.',
    },
    {
      q: 'Will refinishing cabinets work if my doors are thermofoil?',
      a: 'Usually not, if the foil is peeling or bubbled. Paint does not bond reliably to failing vinyl, and the better answer is replacement doors on the existing boxes.',
    },
    {
      q: 'Is lead a concern when refinishing cabinets in an older Milford house?',
      a: 'Possibly. Painted cabinets in a house built before 1978 may carry old lead paint. The EPA rule for paid contractors covers sanding paint in such homes, so ask how the work will be contained or whether doors are handled off site.',
    },
    {
      q: 'Can I stay in my house during cabinet refinishing?',
      a: 'Most people do, but the kitchen is out of use for a few days and sprayed finishes have an odor. Plan for a temporary setup for the fridge and microwave elsewhere in the house.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the costs and trade-offs.',
    },
    {
      label: 'Interior painting in Milford',
      href: '/milford/interior-painting',
      note: 'Walls and trim around the kitchen.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'The larger city nearby, with a different housing mix.',
    },
    {
      label: 'Ask for a cabinet estimate',
      href: '/contact',
      note: 'Describe the layout and the cabinet material in the form.',
    },
  ],
};

/* ──────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'milford/commercial-painting',
  title: 'Commercial Painting in Milford, MA: Retail & Offices',
  description:
    'Commercial painting in Milford MA: retail near I-495 and Route 109, downtown storefronts, offices, medical suites and work done around business hours.',
  h1: 'Commercial Painting in Milford, Massachusetts',
  lede:
    'Painting for Milford storefronts, offices, medical suites and retail space, planned around when the doors are open.',
  intro: [
    'Business in Milford is spread across several different settings. Interstate 495 reached town in 1969 with exits on Route 85 and Route 109, and many major retailers opened along those corridors afterward. Downtown, around Main Street and Lincoln Square, older brick and wood buildings house smaller shops and offices. Milford Regional Medical Center and corporate employers such as Waters Corporation add clinical and technical space to the mix.',
    'Each of these settings has different painting needs. A big-box retail unit has long wall runs and a fixed reset schedule. A downtown storefront has a street-facing facade and a landlord. A medical suite needs low-odor products and surfaces that can be cleaned. The first job is to find out which situation applies.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Where the Public Walks: Route 109, Route 85 and Downtown',
      paragraphs: [
        'Retail on the highway corridors usually has fixed hours, sale seasons and a corporate brand standard. Paint colors are specified by the tenant, and the work often happens after closing, with the store ready to open the next morning. That means furniture and fixtures need to be covered or moved, and the crew needs to leave dry surfaces by the opening shift.',
        'Downtown Milford looks different. Smaller shops and offices share older buildings, and a facade repaint may involve a landlord, the neighbors on either side and street-level access. Staging for upper floors matters, and so does protecting the sidewalk below.',
        'Either way, a walkthrough with the person who controls the schedule comes first, because that conversation decides when work can safely happen.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Space That Stays Open: A Sequence That Works',
      intro: 'A general order of work for an occupied business.',
      steps: [
        {
          title: 'Agree a zone plan',
          desc: 'The space is divided into areas that can be closed in turn, so customers or staff always have a clear route.',
        },
        {
          title: 'Schedule noisy and smelly work after hours',
          desc: 'Sanding, spraying and strong-odor primers are timed for evenings or weekends when no one is present.',
        },
        {
          title: 'Protect inventory, fixtures and flooring',
          desc: 'Shelving, registers and displays are covered with plastic or moved, and floors are covered with paper or runner.',
        },
        {
          title: 'Paint in coats with clear dry times',
          desc: 'Each coat has to be dry before the next goes on and before anyone leans against a wall.',
        },
        {
          title: 'Walk and punch list before reopening',
          desc: 'Touch-ups are marked and finished before the space goes back to customers.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'What Each Milford Building Type Asks of the Coating',
      columns: ['Building type', 'Main concern', 'Typical coating approach', 'Timing'],
      rows: [
        ['Retail unit in a plaza', 'Brand colors, long walls, quick turnover', 'Roll-applied washable finishes in tenant-specified colors', 'Overnight or between sale periods'],
        ['Downtown storefront', 'Street-facing facade, older masonry or wood', 'Breathable coatings on brick, scraped and primed wood trim', 'Dry-season weekdays with sidewalk protection'],
        ['Office suite', 'Low odor, minimal disruption', 'Low-VOC wall paint, quick-dry trim', 'Evenings and weekends'],
        ['Medical or clinical space', 'Cleanability and odor', 'Durable, wipeable finishes in cleanable sheens', 'Coordinated with clinical hours'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager in Milford Should Ask a Painting Contractor',
      items: [
        'Who is on site, and how are they identified to building staff?',
        'What hours will work happen, and what is the plan if a space cannot be closed?',
        'Which coating types are being used, and what are their odor and dry-time characteristics?',
        'How are fire-rated doors, sprinkler heads and fixtures protected?',
        'What happens if the landlord or neighbor needs access during the work?',
        'Is lead a concern, because the building predates 1978?',
        'How will touch-ups be handled after the final walkthrough?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Mixed-Use Blocks Near Lincoln Square and the Federal Lead Rule',
      intro:
        'Commercial space is not treated like housing, but the EPA rule still reaches some pre-1978 buildings where children are present. Know what applies.',
      permit: {
        authority: 'U.S. EPA RRP Program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov: RRP program overview',
        rules: [
          'The EPA rule covers paid work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978.',
          'Contractors working in those facilities must be certified, and their employees trained in lead-safe work practices.',
          'A downtown building that holds a daycare or preschool, or apartments over a storefront, can fall inside the rule even if the ground floor is a shop.',
          'Massachusetts is listed on the EPA page among states with authorized programs, so confirm which program applies to your building.',
        ],
      },
    },
    {
      kind: 'cards',
      heading: 'Four Milford Painting Situations and How They Differ',
      items: [
        {
          title: 'Apartments above a Main Street shop',
          text: 'Mixed-use buildings have a commercial ground floor and residential units overhead, so scheduling and lead questions can be different on each floor.',
        },
        {
          title: 'A medical office near the hospital',
          text: 'Waiting rooms and exam rooms need low odor and a cleanable surface. Work is often sequenced one suite at a time.',
        },
        {
          title: 'A warehouse or light-industrial bay',
          text: 'Block walls, high ceilings and steel need coatings suited to abrasion and equipment, and lifts or scaffolds matter more than color.',
        },
        {
          title: 'A restaurant kitchen and dining room',
          text: 'Grease and steam require washable coatings in the kitchen, and dining rooms often change color to refresh the space.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painting be done at night at a Milford business?',
      a: 'Often, yes. Many commercial jobs are scheduled after closing so the space is ready in the morning. Ask about dry times and odor so that the opening shift does not walk into wet walls.',
    },
    {
      q: 'What paint is best for a busy retail space?',
      a: 'A washable finish in satin or eggshell takes scuffs and cleaning better than flat. The tenant brand standard may dictate colors, but sheen is worth discussing with the painter.',
    },
    {
      q: 'Do I need to close my restaurant to repaint it?',
      a: 'Not always, but the kitchen and dining room usually need separate closures. Plan a day or two for each, with coatings that dry quickly and are food-safe once cured.',
    },
    {
      q: 'Who handles the exterior of a downtown Milford building I lease?',
      a: 'That depends on the lease. Many landlords control the facade and sign, while tenants handle the interior. Check the lease before getting a quote so the right person approves the work.',
    },
    {
      q: 'Does a commercial building need lead-safe work?',
      a: 'Not as a rule, but the EPA program covers childcare facilities and housing built before 1978, so a building with apartments or a daycare can be included. Confirm the use of each space before scheduling.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for occupied spaces.',
    },
    {
      label: 'Exterior painting in Milford',
      href: '/milford/exterior-painting',
      note: 'For facades, trim and signage walls.',
    },
    {
      label: 'Commercial painting in Westborough',
      href: '/westborough/commercial-painting',
      note: 'Another I-495 corridor town with a similar mix of retail and offices.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe the building type and your open hours.',
    },
  ],
};

/* ──────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'milford',
  title: 'Painting Contractor in Milford, MA | Mass Painters Pro',
  description:
    'Painting in Milford MA: interior, exterior, cabinet refinishing and commercial work for granite-era houses, postwar neighborhoods and Route 109 retail.',
  h1: 'Painting Services in Milford, Massachusetts',
  lede:
    'A guide to painting in Milford, with links to interior, exterior, cabinet and commercial pages written for this town.',
  intro: [
    'Milford sits in Worcester County along the Charles River, with Upton, Hopkinton, Holliston, Hopedale, Medway and Bellingham as neighbors. The town was incorporated in 1780, and its pink granite, discovered in 1870, shaped both its economy and its buildings until about 1940. Interstate 495 and routes 16, 85, 109 and 140 later tied it to the rest of the region.',
    'Mass Painters Pro serves Massachusetts and does four kinds of work: interior painting, exterior painting, cabinet refinishing and commercial painting. This page is the overview for Milford. Each service has its own page, written around a different part of what makes painting in this town particular.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built Partly of Its Own Stone',
      paragraphs: [
        'Milford granite went into Memorial Hall, the round tower at St. Mary’s Cemetery and other civic buildings, and it also appears in foundations and steps around town. The 1854 Town Hall and landmarks such as Ted’s Diner, listed on the National Register in 2000, give the center a mix of eras.',
        'For painting, that history matters in two ways. Older houses carry layers of paint that need careful removal, and masonry needs to be treated differently from wood. Newer neighborhoods have simpler surfaces but their own questions about sun, siding and age of trim.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Milford Page Fits the Job You Have in Mind',
      intro: 'Each page looks at Milford from a different angle.',
      items: [
        {
          title: 'Rooms and walls',
          text: 'The interior page covers plaster versus drywall, kitchens and basements, and lead-safe prep. See interior painting in Milford.',
        },
        {
          title: 'Siding, trim and weather',
          text: 'The exterior page covers river-valley humidity, siding types and the painting season. See exterior painting in Milford.',
        },
        {
          title: 'Kitchens',
          text: 'The cabinet page covers refinish, reface and replace, and what careful prep involves.',
        },
        {
          title: 'Businesses',
          text: 'The commercial page covers retail near I-495, downtown storefronts and working around open hours.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting Projects Around Milford',
      items: [
        {
          title: 'Winter: plan and prepare',
          text: 'Interior painting continues, and cabinets can be refinished in a heated shop. Exterior work is quoted and colors are chosen.',
        },
        {
          title: 'Spring: wash and repair',
          text: 'Once the ground thaws, siding is inspected for rot and mildew before paint goes on.',
        },
        {
          title: 'Mid-year: the Milford outdoor stretch',
          text: 'The main window for outside work, with shade-following sequences for hot walls.',
        },
        {
          title: 'Fall: finish before the cold',
          text: 'Finishing coats are done before nights stay below the minimum temperature, and kitchens are finished before the holidays.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Where Milford Painting Work Tends to Come From',
      paragraphs: [
        'Because the town stretches about 14.9 square miles and is crossed by a major interstate, painting demand here comes from several different directions at once. Homeowners in the older streets around Main Street usually want plaster repaired and woodwork saved. Families in the postwar neighborhoods tend to want a refresh: new colors, a kitchen that looks less dated, siding that stops chalking.',
        'Business owners along Route 109 and Route 85 have a different question, which is how to repaint without losing a day of sales. Landlords with downtown buildings often care most about how the facade reads from the sidewalk. The service pages linked below take these cases one at a time instead of lumping them together.',
        'If your project does not fit neatly into one of them, the estimate form lets you describe it in your own words, and the chat on the site is another way to ask a question.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Things to Know Before Hiring a Painter in Milford',
      items: [
        'Find out whether your house was built before 1978. If it was, ask about lead-safe work practices.',
        'Ask how surfaces will be prepared, not just which paint will be used.',
        'Get the number of coats and the sheen in writing.',
        'Check how furniture, floors, landscaping and fixtures will be protected.',
        'Ask what happens if weather or a surprise repair delays the work.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Why the Age of a Milford House Shapes the Painting Plan',
      intro: 'Plenty of local jobs involve houses from well before the late 1970s.',
      permit: {
        authority: 'U.S. EPA lead renovation program',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov: RRP program overview',
        rules: [
          'The EPA says work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 calls for certified firms and trained workers.',
          'Those workers must use lead-safe work practices that limit how much dust the occupants are exposed to.',
          'The EPA lists Massachusetts among the states with an authorized program of its own, so the state version may apply to local firms.',
        ],
      },
    },
    {
      kind: 'steps',
      heading: 'Getting a Milford Painting Job From Form to Walkthrough',
      steps: [
        {
          title: 'Send the project details',
          desc: 'Use the online form to describe the rooms or exterior, the age of the house and what you want changed.',
        },
        {
          title: 'Review the scope',
          desc: 'Look over what is included in each stage, the surfaces being prepped and the finish being used.',
        },
        {
          title: 'Choose colors and sheen',
          desc: 'Test samples on the actual wall and look at them morning and evening before committing.',
        },
        {
          title: 'Work and walkthrough',
          desc: 'After the work, walk the rooms or the exterior and point out anything that needs touching up.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro do in Milford?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Milford with the details that matter in this town.',
    },
    {
      q: 'How do I ask for an estimate for a Milford home?',
      a: 'Use the free estimate form on the site. Describe the rooms or exterior surfaces, roughly when the house was built and any problem areas you know about.',
    },
    {
      q: 'Is Milford granite a factor when painting an older house?',
      a: 'Often, yes. Granite foundations, steps and trim stone should not be sealed with film-forming paint, because that can trap moisture, so painters usually work around the stone rather than coating it.',
    },
    {
      q: 'Which season is best for painting in Milford?',
      a: 'Interiors can be done any time, while exteriors are mostly a late spring to early fall job. Cabinets are best finished away from the holidays.',
    },
    {
      q: 'Does the house age change how it should be painted?',
      a: 'It can. A house built before 1978 may have lead paint, which changes how scraping and sanding are done. Older plaster also needs different repair than newer drywall.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Milford',
      href: '/milford/interior-painting',
      note: 'Plaster, drywall and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Milford',
      href: '/milford/exterior-painting',
      note: 'Siding, humidity and the season window.',
    },
    {
      label: 'Cabinet refinishing in Milford',
      href: '/milford/cabinet-refinishing',
      note: 'Refinish, reface or replace.',
    },
    {
      label: 'Commercial painting in Milford',
      href: '/milford/commercial-painting',
      note: 'Retail, offices and occupied spaces.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The form is the way to start.',
    },
  ],
};

export const milfordPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const milfordHub: LocalPage = hub;
