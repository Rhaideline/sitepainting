import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WEYMOUTH, MA.
 *
 * Sources opened for this file:
 *  - Weymouth Historical Society, Villages: weymouthhistoricalsociety.org/villages/
 *    (four villages that roughly mirror the four ZIP codes, with their centers)
 *  - Wikipedia, Weymouth, Massachusetts (geography, routes, rail stations,
 *    Town Hall 1928, former naval air base, 22,573 housing units in 2010)
 *  - NeighborhoodScout / Homes.com listings: 55.8% single-family detached,
 *    median year built about 1952 (marketing-level data, used only as a rough guide)
 *  - EPA Renovation, Repair and Painting Program: epa.gov/lead/renovation-repair-and-painting-program
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. Environmental Protection Agency, RRP Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained in lead-safe work practices.',
    'The rule covers all firms, including sole proprietorships, and landlords doing the work themselves in a pre-1978 rental.',
    'In general the rule does not apply to homeowners doing their own projects in their own pre-1978 home, but it does apply if any part of the home is rented or used as a childcare center.',
    'EPA notes that about three-quarters of pre-1978 homes still contain some lead-based paint, and that Massachusetts runs its own authorized RRP program, so the state page is the one to check for local detail.',
  ],
};

export const weymouthProfile: CityProfile = {
  slug: 'weymouth',
  county: 'Norfolk County',
  zips: ['02188 (Weymouth Landing)', '02189 (East Weymouth)', '02190 (South Weymouth)', '02191 (North Weymouth)'],
  areas: [
    'Weymouth Landing',
    'East Weymouth (Jackson Square)',
    'South Weymouth (Columbian Square)',
    'North Weymouth (Bicknell Square)',
    'Weymouth Heights',
    'Union Point',
  ],
  housing:
    'Single-family detached homes are the most common type, at roughly 56% of units, and a large block of apartment buildings makes up roughly 31%. Listing data puts the median year built near 1952, so Capes, ranches and small post-war colonials dominate, with a deep layer of older Victorian and colonial revival houses around the village squares and small bungalows close to the water. The 2010 count was 22,573 housing units, 64% owner-occupied.',
  ground:
    'About a fifth of the town’s area is water. The Weymouth Fore River and Back River both run into Hingham Bay, and Whitman’s Pond sits in East Weymouth with the Herring Run linking it to the Back River. Homes on the North Weymouth peninsula and along the tidal rivers take salt air and wind-driven spray; inland neighborhoods get the same freeze-thaw cycles as the rest of Norfolk County.',
  landmarks: [
    'Weymouth Town Hall (1928, a replica of the Old State House in Boston)',
    'Whitman’s Pond',
    'Great Esker Park',
    'Webb Memorial State Park',
    'Weston Park, Weymouth Landing',
    'Weymouth Back River and Fore River',
    'South Shore Hospital',
    'Union Point, the redeveloped former naval air base',
  ],
  roads: ['Route 3', 'Route 3A', 'Route 18', 'Route 53', 'Route 58', 'Route 139'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'weymouth/interior-painting',
  title: 'Interior Painting in Weymouth, MA: Capes and Ranches',
  description:
    'Interior painting for Weymouth, MA homes: post-war Capes, ranches, Victorians near the village squares, and lead-safe prep for pre-1978 walls.',
  h1: 'Interior Painting for Weymouth Homes, Room by Room',
  lede:
    'Plaster in a Landing Victorian, plaster-board in a South Weymouth ranch, and the compact rooms of a post-war Cape each ask for different prep.',
  intro: [
    'Weymouth is a town of small rooms. Listing data puts the median house here at about 1952, and single-family homes make up well over half of the housing, so a typical interior job is a Cape with a stair hall, a ranch with a long hallway, or a small colonial where the kitchen, dining room and living room all open onto one another. Compact rooms make color decisions louder: a dark shade in a 10-by-11 bedroom reads very differently than it does on a paint card.',
    'Older neighborhoods around Weymouth Landing, Jackson Square and Columbian Square add another layer, with Victorian and colonial revival houses that carry decades of paint on trim, banisters and plaster. That mix, newer drywall beside century-old woodwork, is what decides how long prep takes and what the job should cost you in effort before the first coat goes on.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a 1950s Weymouth Cape Asks of a Painter',
      paragraphs: [
        'The classic Cape has a steep stair to a finished half-story, knee walls, sloped ceilings and dormer returns. Every one of those is an extra edge to cut, and the sloped planes are where roller lines show most under a window. Painters working these rooms tend to plan the order carefully: ceilings and slopes first, walls second, trim last, so drips never land on finished work.',
        'Ranches are the opposite problem. Long runs of wall in a hallway and open living area show lap marks if the roller dries before the next pass. Keeping a wet edge, cutting in small sections ahead of the roller and choosing a finish with a little sheen tolerance matters more than the brand on the can.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Surfaces You Will Meet Inside Weymouth Houses',
      intro: 'Houses from different decades hide different walls. A quick look at yours tells you what the prep list will be.',
      items: [
        {
          title: 'Plaster over lath in the village squares',
          text: 'Victorian and revival houses near the Landing and Jackson Square often have original plaster. Hairline cracks are normal; loose, hollow-sounding patches are not and need to be re-secured or skimmed before paint.',
        },
        {
          title: 'Gypsum board from mid-century remodels',
          text: 'Many Weymouth kitchens and finished attics were redone in drywall. Taped seams can telegraph through flat paint, so a skim of compound and a good primer coat help.',
        },
        {
          title: 'Wood paneling in basements and dens',
          text: 'Paneled rec rooms from the 1960s and 70s can be painted, but the grooves need to be filled or the finish needs primer made for slick surfaces.',
        },
        {
          title: 'Layered trim and banisters',
          text: 'Old woodwork with many coats has soft, rounded edges. Scraping, spot priming and sanding between coats gets sharper lines back without stripping everything.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Weymouth Walls',
      intro:
        'With the median house here built around 1952, most Weymouth interiors predate the 1978 ban on lead-based paint. The federal rule below affects anyone paid to disturb that paint.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'How an Interior Job Is Sequenced in a Small House',
      intro: 'A room-by-room order keeps furniture moving to a minimum in homes where there is no spare space.',
      steps: [
        {
          title: 'Walk it with a flashlight',
          desc: 'Raking light across walls shows nail pops, patched cracks and sanded-through spots that normal light hides.',
        },
        {
          title: 'Clear one room at a time',
          desc: 'In a Cape or ranch, furniture from the room being painted goes into the room that is finished, not into a garage that may not exist.',
        },
        {
          title: 'Repair and prime',
          desc: 'Patch compound, spot primer on repairs and a stain-blocking coat over water marks, which are common under bathrooms and around old radiators.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Top-down order keeps edges clean. Trim goes last so that doors and baseboards are not touched by roller spatter.',
        },
        {
          title: 'Check and touch up in daylight',
          desc: 'Walk each room in morning and evening light before the tape comes off all the way.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Weymouth Room Types',
      intro: 'Sheen is a practical choice as much as a style choice, especially in rooms that see steam or sticky hands.',
      columns: ['Room', 'Typical sheen', 'Why it fits'],
      rows: [
        ['Ceilings in low Cape bedrooms', 'Flat', 'Hides roller marks on sloped planes'],
        ['Kitchens and bathrooms', 'Satin or semi-gloss', 'Wipes clean and handles steam from older exhaust fans'],
        ['Stair halls and hallways', 'Eggshell or satin', 'Takes scuffs from bags and hands without looking shiny'],
        ['Trim and doors', 'Semi-gloss', 'Hard-wearing and easy to dust, shows crisp lines'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before Interior Painting Starts in Your Weymouth Home',
      items: [
        'Was the house built before 1978, and if so, how will dust be contained and cleaned?',
        'Which walls are plaster and which are drywall, and how will each be repaired?',
        'Who moves and covers furniture in rooms where space is tight?',
        'Which sheen goes in each room, and has a sample been checked in both morning and evening light?',
        'How will trim, stair spindles and radiator covers be prepped?',
        'What is the plan for ceilings with old water stains?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Weymouth house was built in the 1950s. Do I have to worry about lead paint?',
      a: 'It is worth taking seriously. Homes built before 1978 may contain lead-based paint, and EPA notes that roughly three-quarters of them still do somewhere. Sanding, scraping or demolition can create dust, so the work should be done with lead-safe practices, and paid contractors in older homes have to follow the federal RRP rule.',
    },
    {
      q: 'Can a Cape Cod stairwell be painted without scaffolding?',
      a: 'Often yes. Many stairwells are handled with extension tools and a stable platform, but a tall open stair hall with a high ceiling may need staging. It depends on the height and the stair geometry, which is something to check in person.',
    },
    {
      q: 'How do I deal with cracked plaster in an older home near Weymouth Landing?',
      a: 'Small hairline cracks can be filled and primed. Larger cracks, bulges or hollow areas suggest loose plaster, which should be re-secured or patched properly first. Painting over it only hides the problem for a short time.',
    },
    {
      q: 'Do I have to move out of the house during interior painting?',
      a: 'Usually not. Rooms are typically done in sequence, and good ventilation plus low-odor products make living in the house workable. Bedrooms and nurseries are worth scheduling carefully.',
    },
    {
      q: 'What color works in a small Weymouth bedroom or kitchen?',
      a: 'Light to mid-tone shades with a warm or neutral undertone tend to open small rooms, but test large samples on the actual wall. Windows that face the water or a neighbor’s siding can change how a color reads through the day.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Weymouth houses',
      href: '/weymouth/exterior-painting',
      note: 'The outside of a coastal-town house has different prep than the inside.',
    },
    {
      label: 'Cabinet refinishing in Weymouth kitchens',
      href: '/weymouth/cabinet-refinishing',
      note: 'If the kitchen is being repainted, the cabinets are worth considering at the same time.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what to know before disturbing old paint.',
    },
    {
      label: 'Interior painting across the Fore River in Braintree',
      href: '/braintree/interior-painting',
      note: 'The neighboring town, with a similar mix of post-war housing.',
    },
  ],
};

const exterior: LocalPage = {
  key: 'weymouth/exterior-painting',
  title: 'Exterior Painting in Weymouth, MA: Salt Air and Siding',
  description:
    'Exterior house painting in Weymouth, MA: salt spray off Hingham Bay, shingles and clapboard, freeze-thaw prep, and the best weather windows to paint.',
  h1: 'Exterior Painting for a Town Wrapped Around the Water',
  lede:
    'From the North Weymouth peninsula to the streets above Whitman’s Pond, paint here is dealing with wind, damp air and a long freeze-thaw season.',
  intro: [
    'About a fifth of Weymouth’s area is water. The Fore River and Back River both empty into Hingham Bay, Whitman’s Pond sits in East Weymouth, and North Weymouth runs out toward the harbor on a peninsula. A house on one of those edges takes wind-driven spray and damp air for most of the year, and the paint film is the first thing to show it: chalking, mildew in shaded corners and blistering where moisture gets behind the coating.',
    'Inland blocks in South Weymouth and Weymouth Landing escape the worst of the spray but not the freeze-thaw cycles every Norfolk County house goes through. Water enters small cracks in November, freezes and widens them by March. Good exterior work here is mostly about stopping that cycle before it starts: sound wood, tight caulk joints and a coating that can flex.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Exposure Street by Street',
      paragraphs: [
        'Not every Weymouth house sees the same weather. A shingled bungalow near the water has constant humidity and salt, and its south and west faces take the hardest sun and wind. A colonial a few blocks up from Jackson Square is more sheltered but may be shaded by mature trees, which keeps the north side damp and prone to mildew.',
        'That difference changes the specification. Near the water, salt residue should be rinsed off before painting, fasteners should be corrosion-resistant, and mildew-resistant primers are worth discussing. Inland and shaded, the bigger issue is usually moisture trapped in wood that never fully dries.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Paint Calendar for the South Shore Coast',
      intro: 'Exterior coatings need dry surfaces and moderate temperatures. Weymouth’s season is shorter than most people expect.',
      items: [
        {
          title: 'March and April walk-around',
          text: 'Walk the house after the snow melts and note peeling, split caulk and soft trim. Wood needs time to dry before painting, and cool damp mornings can shorten the day.',
        },
        {
          title: 'May and June, the prime window',
          text: 'Often the best window: lower humidity than August, moderate temperatures and long days. It is also when painters book up.',
        },
        {
          title: 'August fog and dew on the bay side',
          text: 'Warm and dry, but dew and sea fog can linger on shaded and waterside walls into mid-morning. Start later on those faces.',
        },
        {
          title: 'September into early October',
          text: 'A second good window before nights drop below the range most exterior paints need. Leaves and early dew need watching.',
        },
        {
          title: 'Off-season planning for Weymouth owners',
          text: 'Exterior repainting is generally paused. This is the time to plan, pick colors and order materials.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Weymouth and How They Take Paint',
      columns: ['Siding', 'Where it turns up', 'Prep that matters'],
      rows: [
        ['Wood clapboard', 'Older houses near the village squares', 'Scrape loose paint, replace soft boards, caulk joints, prime bare wood'],
        ['Cedar shingles', 'Bungalows and Capes near the water', 'Rinse salt, let wood dry, prime or stain end grain'],
        ['Aluminum or vinyl', 'Post-war houses re-sided in later decades', 'Wash chalk, use paint formulated for the substrate and color'],
        ['Trim, fascia and soffits', 'Nearly every house', 'The first place rot shows; repair before any coating'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Prep Work That Decides How Long a Weymouth Paint Job Lasts',
      steps: [
        {
          title: 'Wash and rinse',
          desc: 'Remove dirt, mildew and, near the water, salt film, then allow the walls to dry fully.',
        },
        {
          title: 'Scrape and sand failing paint',
          desc: 'On a house built before 1978, scraping and sanding trigger lead-safe practices and containment.',
        },
        {
          title: 'Repair wood and replace rot',
          desc: 'Probe the trim near the ground, around windows and under gutters with a screwdriver. Soft wood is cut out, not painted.',
        },
        {
          title: 'Caulk and prime',
          desc: 'Flexible exterior caulk at joints, spot primer on bare wood, full primer where the old coat failed.',
        },
        {
          title: 'Two finish coats in dry weather',
          desc: 'Applied within the paint’s temperature and humidity limits, with attention to dew in the late afternoon.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Failure Signs Weymouth Homeowners Should Spot Early',
      items: [
        { title: 'Chalky film on the south wall', text: 'A white powder that rubs off means the binder is breaking down from sun and weather. Repaint before it reaches the wood.' },
        { title: 'Blisters under trim', text: 'Moisture is pushing the paint off. Look for a leak or a missing drip cap.' },
        { title: 'Black or green streaks on the north side', text: 'Mildew in shade and damp air. It can be washed, but the cause is often a lack of sun and airflow.' },
        { title: 'Cracked caulk around windows', text: 'The cheapest repair on the house and the one that does the most to stop water.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Exterior Painter Quoting a Weymouth House',
      items: [
        'How will you deal with salt or mildew on the siding before painting?',
        'What is your plan for rotted trim, and who repairs it?',
        'Is the house pre-1978, and what lead-safe containment will be used?',
        'How many coats are included, and what primer goes on bare wood?',
        'How do you handle morning dew on shaded and waterfront sides?',
        'Are gutters, shutters and doors part of the scope?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near Hingham Bay need repainting?',
      a: 'There is no fixed number. Exposure, color, siding and the quality of prep all matter. Waterside houses generally weather faster than sheltered ones, and dark colors fade faster on sunny faces, so inspecting every spring is a better guide than the calendar.',
    },
    {
      q: 'Does salt air really damage exterior paint?',
      a: 'It speeds up several problems: salt residue holds moisture against the surface, can corrode fasteners and may undermine adhesion if it is not rinsed off. Rinsing and using suitable primers help.',
    },
    {
      q: 'When is the best time to paint a house in Weymouth?',
      a: 'Late spring through early fall, when it is dry and temperatures stay within the paint’s labeled range. Within that window, morning fog and dew are worth planning around.',
    },
    {
      q: 'Can vinyl or aluminum siding be painted?',
      a: 'Yes, if it is clean and sound and a paint made for that surface is used. Dark colors on vinyl can cause warping from heat, so the color has to be chosen with the manufacturer’s limits in mind.',
    },
    {
      q: 'Should I paint before or after replacing gutters?',
      a: 'Usually before or at the same time, so new gutters are not splattered and fascia boards are repaired first. Coordinate the order so no work has to be redone.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Weymouth',
      href: '/weymouth/interior-painting',
      note: 'Inside work can be scheduled in the months when exterior painting is not possible.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A general guide to coatings that handle freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Quincy',
      href: '/quincy/exterior-painting',
      note: 'The next coastal city north, with a similar exposure to the water.',
    },
    {
      label: 'Painting in Weymouth overview',
      href: '/weymouth',
      note: 'All four services in one place.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'weymouth/cabinet-refinishing',
  title: 'Cabinet Refinishing in Weymouth, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Weymouth, MA: small Cape and ranch kitchens, oak and maple boxes, spray finishes, and when replacing makes more sense.',
  h1: 'Cabinet Refinishing for Weymouth Kitchens',
  lede:
    'In a town of compact post-war kitchens, refinishing the cabinets you have often changes the room more than any layout change would.',
  intro: [
    'Many Weymouth kitchens were built into small footprints: a galley on one wall of a Cape, an L-shape in a ranch, or a narrow kitchen at the back of an older colonial. The cabinet boxes in them are often solid and well-fitted, even if the finish is dark, yellowed or worn around the handles. That combination is where refinishing makes the most sense.',
    'Replacement means demolition, new countertops in many cases, plumbing and electrical changes and weeks without a kitchen. Refinishing keeps the layout, the boxes and the counters, and changes the surface. Whether it is the right call depends on the condition of the doors and boxes, not on the age of the house.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why the Boxes Matter More Than the Doors',
      paragraphs: [
        'A kitchen that has been in a Weymouth house since the 1970s or 80s typically has cabinet boxes of plywood or solid wood face frames, which hold up well. The things that fail are the doors, the hinges and the finish. Grease from years of cooking builds up near the stove, and hands wear through the finish around pulls.',
        'If the boxes are square, dry and free of swelling, a refinish gives them another long stretch of life. If the particleboard is swollen near the sink, or a base cabinet has water damage, that part is replaced or rebuilt rather than painted.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Three Compare in a Small Kitchen',
      columns: ['Option', 'What changes', 'Best when'],
      rows: [
        ['Refinish', 'Finish and color; hardware optional', 'Boxes and layout are sound'],
        ['Reface', 'New door fronts over existing boxes', 'You want a new door style'],
        ['Replace', 'Everything, including layout', 'Boxes are damaged or the layout does not work'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Cabinet on the Way to a New Finish',
      intro: 'Most of the work is preparation. The final coat is the shortest step.',
      steps: [
        { title: 'Remove and label doors', desc: 'Doors, drawer fronts and hinges are numbered so that everything goes back where it came from.' },
        { title: 'Degrease', desc: 'Kitchen grease prevents adhesion. A strong cleaner is used on every surface, especially near the range.' },
        { title: 'Sand and fill', desc: 'Scuff sanding gives the primer something to grip; open oak grain can be filled for a smoother look.' },
        { title: 'Prime with a bonding coat', desc: 'A bonding primer is used on glossy or stained surfaces.' },
        { title: 'Apply the finish in thin coats', desc: 'Spraying generally gives a smoother result than brushing, with light sanding between coats.' },
        { title: 'Cure before reassembly', desc: 'Finishes take time to harden; rehanging too early leaves marks.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Layouts Common Around Weymouth and Their Quirks',
      items: [
        { title: 'Galley in a Cape', text: 'Cabinets face each other in a narrow space, so there is little room to work and doors need to be stored elsewhere during the job.' },
        { title: 'L-shaped ranch kitchen', text: 'The corner cabinet is the hardest to finish evenly and the one most likely to have swollen edges.' },
        { title: 'Older colonial with a pantry', text: 'Built-in cabinets may be painted wood with many coats; stripping is rarely needed but heavy sanding is.' },
        { title: 'Condo and apartment kitchens', text: 'With a large share of Weymouth housing in apartment buildings, shared-wall ventilation and association rules may affect when spraying can happen.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Hardware, Hinges and Small Fixes That Come Along With Refinishing',
      paragraphs: [
        'Old European-style hinges can often be adjusted rather than replaced, and a door that has sagged for years may just need its screws reset into a filled hole. Soft-close hinges and new drawer glides can be added without touching the boxes, which is a practical upgrade in a tight kitchen where a drawer hits the opposite counter.',
        'Hardware swaps are also the moment to fix other irritations: a wobbly pull, a gap beside the refrigerator, a toe kick that has water damage. Listing these before painting starts avoids discovering them with a sprayer in hand.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire for Cabinet Work',
      items: [
        'Are the doors and boxes in good enough shape to refinish?',
        'Will doors be sprayed off-site or in the house, and how is the rest of the kitchen protected?',
        'What primer is used, and is it rated for glossy or oak surfaces?',
        'How long until the doors can be rehung and used normally?',
        'Is hardware replacement included?',
        'How will the finish be protected around the sink and stove?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Finishes and Colors That Work in Low-Light Kitchens',
      paragraphs: [
        'Smaller kitchens with a single window get less daylight, so very dark cabinets can make the room feel closed in. Lighter whites and soft greys are common, but a warm off-white often looks better with the yellow tone of older flooring and counters. Satin finishes balance durability and a not-too-glossy look.',
        'Hardware changes the look as much as color does. Moving from oak-style pulls to simple bars or knobs, and filling old holes properly if the pull spacing changes, are details worth deciding before the work starts.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I keep my oak cabinets and just change the color?',
      a: 'Yes. Oak has an open grain that shows through paint unless it is filled, so decide whether you want texture or a smooth finish. Both are possible with the right prep.',
    },
    {
      q: 'Will a refinished cabinet chip easily?',
      a: 'It can, if the prep was poor. Good adhesion comes from cleaning, sanding and a bonding primer. Even then, edges and corners take the most wear, so a durable topcoat matters.',
    },
    {
      q: 'Is refinishing cheaper than replacing my kitchen cabinets?',
      a: 'In general it costs less, because there is no demolition or new cabinetry, but the best way to compare is to get written scopes for both. Condition of the boxes can change the answer.',
    },
    {
      q: 'How long am I without a kitchen?',
      a: 'The cabinets stay in place, so the kitchen can often still be partly used, but doors and drawers are off for a stretch. Cure time matters; ask what to avoid and for how long.',
    },
    {
      q: 'Do I need to remove the countertops?',
      a: 'No. The countertops stay, and the work is protected with masking. Edges and backsplashes are taped carefully.',
    },
  ],
  links: [
    {
      label: 'Interior painting for the rest of the house',
      href: '/weymouth/interior-painting',
      note: 'Walls and trim around a refinished kitchen are worth coordinating.',
    },
    {
      label: 'Cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the decision.',
    },
    {
      label: 'Cabinet refinishing in Quincy',
      href: '/quincy/cabinet-refinishing',
      note: 'The neighboring city to the north.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your kitchen.',
    },
  ],
};

const commercial: LocalPage = {
  key: 'weymouth/commercial-painting',
  title: 'Commercial Painting in Weymouth, MA Business Districts',
  description:
    'Commercial painting in Weymouth, MA: storefronts at the village squares, offices on Route 18 and 3, occupied-space scheduling and apartment common areas.',
  h1: 'Commercial Painting Around Weymouth’s Four Village Centers',
  lede:
    'Storefronts in Jackson Square, offices along the main routes and apartment buildings all need painting plans that fit around people still using the space.',
  intro: [
    'Weymouth’s commercial life is spread across its four village centers: The Landing, Jackson Square, Columbian Square and Bicknell Square, plus the corridors of Route 18, Route 53, Route 3A and Route 139. A storefront in a village square is looked at daily by the people who walk by, and a worn facade or scuffed interior is noticed. An office on a route has a different set of concerns: parking, access and tenants.',
    'The town also has a large rental sector. Roughly three in ten housing units are in larger apartment buildings, which means lobbies, corridors and stairwells that see heavy wear. Commercial painting in these settings is less about color and more about scheduling, coatings that tolerate traffic and minimal disruption.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Place While It Stays Open',
      paragraphs: [
        'Most commercial work in Weymouth happens in spaces that cannot close. Restaurants, medical offices, retailers and property managers want the work done with as little downtime as possible. That usually means night, early morning or weekend work, phased sections and a clear plan for where staff and customers can go.',
        'Smell and drying time need to be planned too. Low-odor coatings, ventilation and a defined cure time before reopening keep customers and tenants comfortable.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Across Weymouth',
      items: [
        { title: 'Village-square storefronts', text: 'Older brick and wood-frame buildings with mixed trim, signage and windows. Prep varies from masonry cleaning to wood repair.' },
        { title: 'Route-side offices and strip plazas', text: 'Larger flat facades, metal trim and shared parking. Work is often done in sections to keep entrances open.' },
        { title: 'Apartment buildings', text: 'Lobbies, corridors, stairwells and exterior railings, where durable finishes and tenant notices matter.' },
        { title: 'Medical and institutional spaces', text: 'With a hospital in South Weymouth and schools across town, nearby medical and educational buildings have strict cleanliness and noise needs.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Commercial Job From Walkthrough to Reopening',
      steps: [
        { title: 'Walkthrough and scope', desc: 'Surfaces, heights, access points and existing conditions are recorded, with photos.' },
        { title: 'Schedule around operations', desc: 'Work windows are set with the manager, tenants or owners, including deliveries and busy hours.' },
        { title: 'Protect and contain', desc: 'Floors, fixtures, inventory and equipment are covered; dust and fumes are kept out of operating areas.' },
        { title: 'Prep and paint in phases', desc: 'Areas are completed in sequence so that part of the space is always usable.' },
        { title: 'Inspect and close out', desc: 'A walkthrough with a punch list ensures touch-ups are done before the final sign-off.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings for Different Commercial Surfaces',
      columns: ['Surface', 'Typical coating approach', 'Reason'],
      rows: [
        ['Corridors and lobbies', 'Durable eggshell or satin', 'Resists scuffs and cleans easily'],
        ['Restaurant kitchens and restrooms', 'Washable, moisture-resistant finish', 'Grease and humidity are constant'],
        ['Exterior masonry', 'Breathable masonry coating', 'Allows moisture to escape'],
        ['Metal doors and rails', 'Rust-inhibiting primer and enamel', 'Exposure to weather and salt air near the water'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Apartment Corridors, Stairwells and the Wear They Take',
      paragraphs: [
        'In a building with dozens of units, the common areas take the abuse: moving days scrape corners, strollers mark baseboards and entry doors get touched hundreds of times a day. Painters working in these spaces typically recommend corner guards or a tougher enamel on high-contact surfaces, and a color that hides scuffs better than a bright white.',
        'Tenant communication is half the job. Notices that say which stairwell is closed on which day, when the smell will be gone and where to park avoid complaints that have nothing to do with the paint itself. Property managers who share a calendar with the crew rarely run into conflicts with deliveries or move-ins.',
        'Fire-rated doors, exit signs and sprinkler heads must not be painted over, and a careful crew masks them. Ask whoever bids the work how they handle these items, since a coat of paint on a sprinkler head can be a code problem.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Storefronts at the Landing and Jackson Square: Facade Notes',
      paragraphs: [
        'Older village-square buildings often combine brick, wood trim, metal awnings and large glass. Each takes a different primer, and masking the glass and signage takes real time. Painting the wood trim and cornices is where most of the effort goes, because rot hides behind old paint at joints and sills.',
        'Facades facing the weather, especially anything near the Fore River or the harbor side of town, benefit from rinsing to remove salt and grime first. A dirty wall painted over will not hold, and the repaint shows it within a season or two.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Weymouth Property Manager Should Confirm',
      items: [
        'Which hours the work can happen, and how entrances stay open?',
        'Is the building pre-1978, and will lead-safe practices be used?',
        'How are tenants or customers notified?',
        'What is the cure time before areas return to service?',
        'Who is responsible for permits or association approvals if exterior changes are made?',
        'How will touch-ups be handled after sign-off?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Through the Year',
      items: [
        { title: 'February and March for interiors', text: 'Interior projects in quieter retail and office periods before spring traffic.' },
        { title: 'April through June for facades', text: 'The main window for exterior facades, once surfaces are dry.' },
        { title: 'July and August facade work', text: 'Good for exteriors if morning dew is managed; schools and some offices are quieter.' },
        { title: 'October push before cold weather', text: 'A second exterior push before cold weather, with interiors resuming for the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painting be done after hours at a Weymouth business?',
      a: 'Often yes. Evening and weekend work is common for occupied commercial spaces, though access, noise and building rules should be agreed in advance.',
    },
    {
      q: 'Does a landlord or tenant arrange the painting?',
      a: 'That depends on the lease. Many leases assign interior painting to tenants and exterior work to landlords, so check yours before requesting an estimate.',
    },
    {
      q: 'How do I keep a restaurant open while it is repainted?',
      a: 'Work is phased, usually starting with dining areas at closing time and kitchens during slow periods. Paint cure time and odor have to be accounted for before service resumes.',
    },
    {
      q: 'Will the commercial painter need access to a roof or lift?',
      a: 'For taller storefronts and plazas, lifts or scaffolding may be required. Access, sidewalk use and safety fencing are worth discussing early.',
    },
    {
      q: 'What should I prepare before asking for a commercial estimate?',
      a: 'Square footage or number of rooms, building age, the surfaces to paint, preferred hours and any access limits. Photos help a great deal.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners and managers.',
    },
    {
      label: 'Exterior painting in Weymouth',
      href: '/weymouth/exterior-painting',
      note: 'How salt air and freeze-thaw affect facade coatings.',
    },
    {
      label: 'Commercial painting in Braintree',
      href: '/braintree/commercial-painting',
      note: 'Across the Fore River, a neighbor with its own business corridors.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

const hub: LocalPage = {
  key: 'weymouth',
  title: 'House Painters in Weymouth, MA | Mass Painters Pro',
  description:
    'Painting in Weymouth, MA: interior, exterior, cabinet refinishing and commercial work, shaped by four villages, coastal air and post-war housing.',
  h1: 'Painting in Weymouth, Massachusetts',
  lede:
    'A coastal Norfolk County town with four village centers, many post-war homes and plenty of water. Here is how that shapes a painting project.',
  intro: [
    'Weymouth is organized around four villages that roughly follow its four ZIP codes: North Weymouth (02191) around Bicknell Square, Weymouth Landing (02188), East Weymouth (02189) around Jackson Square, and South Weymouth (02190) around Columbian Square. Each has its own character, from the dense streets of North Weymouth to the redeveloped former naval air base in the south.',
    'Housing is mostly single-family, with a median build year near 1952, plus a large share of apartment buildings. That means a lot of Capes and ranches, some older Victorians near the squares, and many properties where the paint underneath predates 1978. This page is the starting point for the four painting services Mass Painters Pro offers here.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'One Town, Four Villages, Four Different Painting Problems',
      paragraphs: [
        'North Weymouth sits on a peninsula, and its houses meet the weather head-on. Weymouth Landing, at the head of the Fore River, mixes older buildings with apartments and storefronts. East Weymouth, with Town Hall and Whitman’s Pond, is largely residential. South Weymouth has newer development alongside older streets near the hospital and high school.',
        'Knowing which village you are in gives a first clue to your exposure, building age and likely prep.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services and Who Each Fits',
      items: [
        { title: 'Rooms, ceilings and trim', text: 'Walls, ceilings and trim for Capes, ranches, colonials and condos. Prep depends on plaster, drywall and lead history.' },
        { title: 'Siding, shingles and trim', text: 'Siding, shingles and trim exposed to salt air, damp and freeze-thaw. Timing is limited to the warm months.' },
        { title: 'Kitchen and bath cabinets', text: 'A new finish on kitchen and bath cabinets, useful when layouts work but surfaces are tired.' },
        { title: 'Shops, offices and lobbies', text: 'Storefronts, offices and apartment common areas, scheduled around the people who use them.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Weymouth’s Villages Side by Side',
      columns: ['Village', 'Center', 'ZIP', 'What it means for painting'],
      rows: [
        ['North Weymouth', 'Bicknell Square', '02191', 'Waterfront exposure, dense housing'],
        ['Weymouth Landing', 'The Landing', '02188', 'Older buildings, mixed commercial and residential'],
        ['East Weymouth', 'Jackson Square', '02189', 'Residential streets near Whitman’s Pond'],
        ['South Weymouth', 'Columbian Square', '02190', 'Mix of older streets and newer development'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why the Age of Your House Comes First in Weymouth',
      paragraphs: [
        'Before color, before schedule, the first question on most jobs here is when the house was built. A median near 1952 means the bulk of Weymouth’s single-family homes carry paint from before the 1978 lead ban, and so do many of the older apartment buildings and storefronts around the four squares. That shapes how scraping and sanding are done, how dust is contained and who is allowed to do the work.',
        'The same age question explains the wood. Houses of that era often have original window trim, porch posts and clapboard with decades of paint layers, and these are repaired rather than replaced where possible. A good estimate lists those repairs in plain terms so that nobody is surprised halfway through the job.',
        'Condition varies a great deal from one street to the next. Two Capes built the same year can need very different work, depending on how well gutters were maintained, how close the house is to the water and whether past paint jobs were prepped properly. That is why a walkthrough beats a guess from a description every time, and why photos with your form request help.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Project Typically Gets Started',
      steps: [
        { title: 'Describe the job', desc: 'Use the online estimate form to give the address, the rooms or surfaces, and approximate age of the house.' },
        { title: 'Walk the property', desc: 'The scope depends on what is found: peeling, rot, plaster or cabinet condition.' },
        { title: 'Agree the plan', desc: 'Written scope, prep steps, sheen and color, schedule.' },
        { title: 'Paint and inspect', desc: 'Work is done in sequence, followed by a walkthrough.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'What the Calendar Does to Painting Plans Near the Bay',
      intro: 'Interior work moves with your schedule. Exterior work moves with the weather.',
      items: [
        { title: 'Winter is for rooms and cabinets', text: 'Heated interiors can be painted all year, and kitchens or bedrooms are a good use of the cold months.' },
        { title: 'Spring is for inspection', text: 'Check trim, caulk and shaded siding once the thaw ends and book exterior work early.' },
        { title: 'Summer is exterior season', text: 'Long days and dry surfaces, with morning dew still an issue near water.' },
        { title: 'Fall is the last exterior window', text: 'Mild days and cooler nights; schedule before the weather turns.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Facts to Gather Before Requesting Weymouth Painting Quotes',
      items: [
        'The approximate year your house was built.',
        'Whether you are close enough to the water for salt exposure.',
        'Which surfaces are plaster, drywall, wood or masonry.',
        'Whether you rent any part of the property.',
        'Which rooms or sides of the house matter most.',
        'Any deadlines, such as a sale, a rental turnover or a family event.',
        'Photos of peeling paint, stains or damaged trim, since they speed up a scope.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Weymouth ZIP codes does Mass Painters Pro cover?',
      a: 'The service area includes all of Weymouth: 02188, 02189, 02190 and 02191. Use the online form with your address to confirm details.',
    },
    {
      q: 'Is Weymouth a good place to paint in winter?',
      a: 'Interior work continues year-round, while exterior painting is generally limited to the milder months when surfaces are dry and temperatures are within the paint’s range.',
    },
    {
      q: 'Are most Weymouth houses old enough to have lead paint?',
      a: 'Many are. With a median build year near 1952, a large share of the town’s homes predate the 1978 ban, so lead-safe practices are a normal part of planning.',
    },
    {
      q: 'Does living near Whitman’s Pond or the Back River change the paint choice?',
      a: 'Damp air and shade can encourage mildew, so mildew-resistant products and proper drying time matter more near water.',
    },
    {
      q: 'How do I request an estimate for a Weymouth home or business?',
      a: 'Fill out the free estimate form on the contact page with the property type, the work wanted and any timing needs.',
    },
  ],
  links: [
    { label: 'Interior painting in Weymouth', href: '/weymouth/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'Exterior painting in Weymouth', href: '/weymouth/exterior-painting', note: 'Salt air, siding and season windows.' },
    { label: 'Cabinet refinishing in Weymouth', href: '/weymouth/cabinet-refinishing', note: 'Kitchen cabinets without a full remodel.' },
    { label: 'Commercial painting in Weymouth', href: '/weymouth/commercial-painting', note: 'Storefronts, offices and apartment buildings.' },
    { label: 'Painting in nearby Milton', href: '/milton', note: 'A neighbor inland from the bay.' },
  ],
};

export const weymouthPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const weymouthHub: LocalPage = hub;
