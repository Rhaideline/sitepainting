import type { CityProfile, LocalPage } from './types';

/*
 * HOLLISTON, MA.
 *
 * Sources opened or returned by search for this town:
 *  - Town of Holliston Historical Commission page (townofholliston.us/node/3931):
 *    commission administers the Demolition Delay By-law. Not a painting rule, so no permit
 *    section is used.
 *  - National Register nominations: East Holliston Historic District (Washington Street / Route 16
 *    spine, most properties 19th century, oldest ca. 1750) and Thomas Hollis Historic District
 *    (civic and commercial core).
 *  - Town incorporated 1724, named for Thomas Hollis.
 *  - Basic town data from lib/data.ts (avg home age 1960s-1990s, Colonial/Cape/Ranch/Antique).
 */

export const hollistonProfile: CityProfile = {
  slug: 'holliston',
  county: 'Middlesex County',
  zips: ['01746'],
  areas: ['Holliston Center', 'East Holliston'],
  housing:
    'Holliston was incorporated in 1724, and its oldest surviving buildings date to the mid-1700s along Washington Street. Most properties in the East Holliston Historic District are 19th century. Beyond the old village streets, much of the housing is postwar: Colonials, Cape Cods and ranches, mostly from the 1960s through the 1990s, with antique houses mixed in.',
  ground:
    'The town sits along the upper Charles River, so some lots are low and damp, and every property faces the New England freeze-thaw cycle that works on paint, caulk and exposed wood.',
  landmarks: [
    'Thomas Hollis Historic District (civic and commercial center)',
    'East Holliston Historic District',
    'Holliston Historical Society, Washington Street',
    'Charles River',
  ],
  roads: ['Route 16 (Washington Street)', 'Route 126'],
  permits: [],
};

const interior: LocalPage = {
  key: 'holliston/interior-painting',
  title: 'Interior Painting in Holliston, MA | Mass Painters Pro',
  description:
    'Interior painting for Holliston homes, from 1750s farmhouses to 1980s colonials: prep, trim, plaster repair and lead-safe habits. Request a free estimate.',
  h1: 'Interior Painting for Holliston Homes, Old and Newer',
  lede:
    'A farmhouse on Washington Street and a 1985 colonial need different prep. Here is what indoor painting involves in a town with that range.',
  intro: [
    'Holliston was incorporated in 1724, and some of its houses along Washington Street are older than that date suggests, with the oldest in the East Holliston district going back to around 1750. Walk a few streets out and the housing changes character completely: Colonials, Capes and ranches, mostly built between the 1960s and the 1990s. Interior painting in the same town can mean scraping horsehair plaster or simply rolling fresh walls over decent drywall.',
    'That spread is the first thing worth understanding before you pick colors. The age of the house decides how much preparation sits behind a good paint job, whether lead-safe practices apply, and how much of the budget goes to repairing surfaces instead of covering them. This page walks through the rooms, the trim, and the questions to ask, using Holliston housing as the reference point.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Walls Under One Zip Code',
      paragraphs: [
        'In the antique houses near the center and out along Route 16, walls are often plaster over lath, sometimes with decades of wallpaper beneath the latest coat. Plaster is dense and holds a beautiful finish, but it cracks along stress lines, and old skim coats can chalk. A painter working there spends real time on patching, bonding or priming loose areas, and sanding to a surface that will not telegraph every flaw once light hits it from a side window.',
        'In a 1970s or 1980s colonial or ranch, the walls are usually drywall, and the issues are different: taped seams that show through flat paint, nail pops where framing has dried and moved, and builder-grade paint that was applied in a single thin coat. Prep here is faster, but it still decides whether a new color looks smooth or blotchy.',
        'Knowing which kind of wall you have, and sometimes finding both in one house after an addition, makes any estimate you receive easier to read.',
      ],
    },
    {
      kind: 'steps',
      heading: 'A Room-by-Room Order That Prevents Rework',
      intro: 'The sequence matters more than the speed. This is the order that avoids touching up finished surfaces.',
      steps: [
        { title: 'Walk the house and mark defects', desc: 'Cracks, stains, loose tape, peeling trim and ceiling marks are flagged before anyone opens a can, so repairs are scoped, not discovered midway.' },
        { title: 'Protect floors, stairs and fixtures', desc: 'Old pine and oak floors common in older Holliston houses scratch and stain, so heavy drop cloths and masked hardware go in first.' },
        { title: 'Repair and prime', desc: 'Patches, stain-blocking spots and bare plaster get primer so the finish coats cure evenly instead of showing patch outlines.' },
        { title: 'Ceilings, then walls, then trim', desc: 'Working top down keeps drips off finished work. Trim is last so crisp lines are not marred.' },
        { title: 'Final walk with light on the walls', desc: 'Defects show under raking light, so the last check happens with lamps and daylight at different angles.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trim, Doors and Windows in Houses With History',
      intro: 'In older Holliston homes, trim carries as much character as the walls.',
      items: [
        { title: 'Layered paint buildup', text: 'Decades of coats can fill the crisp edges of moldings and make doors stick. Heavy buildup is sometimes scraped back instead of painted over.' },
        { title: 'Wide pine baseboards', text: 'Antique baseboards and window casings are often thick, with shadow lines that need careful caulking and brush work instead of spraying.' },
        { title: 'Sash windows', text: 'Painted-shut sashes are common. Freeing them before painting means they can be opened again afterward.' },
        { title: 'Newer hollow-core doors', text: 'Doors in 1980s houses take a smooth sprayed or rolled finish well, and they usually need only a scuff and a bonding primer.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Know If Your House Predates 1978',
      intro: 'Lead paint was used in homes built before 1978, which covers every antique house and some earlier postwar ones in Holliston.',
      items: [
        'Ask whether the painter follows lead-safe work practices when disturbing painted surfaces in older homes.',
        'Expect plastic sheeting, wet sanding or scraping and HEPA vacuums where old paint is disturbed, not dry sanding.',
        'Keep children and pregnant family members out of the work area until cleanup is finished.',
        'Ask how debris and dust will be contained and cleaned, room by room.',
        'Read the state guidance in our article on lead paint in older Massachusetts homes before work begins.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choice by Room',
      intro: 'Sheen changes how every flaw reads. This table is a starting point, not a rule.',
      columns: ['Room', 'Common choice', 'Why it fits'],
      rows: [
        ['Living and dining rooms', 'Matte or eggshell', 'Hides plaster waves and minor patch work.'],
        ['Kitchens', 'Satin', 'Wipes clean after cooking splatter.'],
        ['Bathrooms', 'Satin or semi-gloss', 'Resists humidity from showers.'],
        ['Bedrooms and halls', 'Flat or eggshell', 'Soft look, easy touch-ups.'],
        ['Trim and doors', 'Semi-gloss', 'Takes scuffs and cleaning better.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Indoor Work Around a New England Year',
      items: [
        { title: 'Heated Holliston rooms in January', text: 'Dry heated air helps paint cure, though low humidity can cause lap marks on large walls, so working in sections helps.' },
        { title: 'Spring indoors', text: 'Humidity returns, and open windows matter for ventilation. Damp basements in lower lots may be best left until later.' },
        { title: 'Summer indoors', text: 'Heat and humidity slow drying. Run air conditioning or dehumidifiers if the house is closed up.' },
        { title: 'Fall indoors', text: 'A comfortable season for opening windows and finishing before the holidays.' },
      ],
    },
  ],
  faqs: [
    { q: 'My Holliston house has plaster walls that crack every winter. Can paint hide them?', a: 'Paint alone rarely hides cracks that keep moving. Typically cracks are cut open, filled with a flexible compound or reinforced with tape, primed, and then painted. Some hairline cracks may return as the house moves with the seasons.' },
    { q: 'Do I need to move out while the inside of the house is painted?', a: 'Most families stay, though it helps to keep one or two rooms free. Strong odors fade with low-VOC products and ventilation, and moving out is more common when lead-safe work or heavy repair is involved.' },
    { q: 'How do I know if the paint in my older home contains lead?', a: 'Homes built before 1978 may have it. A test kit or lab sample can confirm it, and it is wise to test before sanding or scraping anything.' },
    { q: 'Should I paint ceilings the same color as the walls in a low-ceilinged antique house?', a: 'Many people use a slightly lighter shade of the wall color on ceilings. In rooms with low beams, painting everything one tone can make the space feel larger.' },
    { q: 'Is it worth repainting trim in a newer Holliston ranch or colonial?', a: 'If trim is chipped, yellowed or scuffed, a fresh coat sharpens a whole room. Builder-grade trim in newer homes often takes a bonding primer and two coats well.' },
    { q: 'What questions should I ask before approving an interior estimate?', a: 'Ask what prep is included, how many coats, how furniture and floors will be protected, and what happens if hidden damage turns up behind wallpaper or old paint.' },
  ],
  links: [
    { label: 'Exterior painting in Holliston', href: '/holliston/exterior-painting', note: 'For siding, trim and the outside of the house' },
    { label: 'Kitchen cabinet refinishing in Holliston', href: '/holliston/cabinet-refinishing', note: 'If the kitchen is the next project' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading for pre-1978 houses' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form' },
  ],
};

const exterior: LocalPage = {
  key: 'holliston/exterior-painting',
  title: 'Exterior Painting in Holliston, MA | Siding and Trim',
  description:
    'Exterior painting in Holliston MA: wood clapboard, trim and shingle care, freeze-thaw prep and season windows near the Charles River. Free estimate online.',
  h1: 'Exterior Painting in Holliston: Built for Freeze-Thaw',
  lede:
    'Clapboard colonials, shingled Capes and 1980s vinyl-trimmed houses all weather differently. Here is how to plan outside painting in Holliston.',
  intro: [
    'Most of Holliston faces the same weather pattern as the rest of eastern Massachusetts: hot humid summers, wet springs, and winters that cycle across freezing dozens of times. Water gets into small gaps, freezes, expands and pries paint off. The town also sits along the upper Charles River, and low, shaded lots hold moisture longer than open hilltop ones, which shows up as mildew and peeling on north walls.',
    'Houses range from antique wood-frame buildings along Washington Street to Capes and colonials from the second half of the twentieth century. This page covers how siding type, exposure and season shape an exterior job, and what to ask before you agree to one.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Holliston Houses Fail First',
      intro: 'Paint rarely fails evenly. These are the spots to inspect before a painter does.',
      items: [
        { title: 'Shade-side mildew on north walls', text: 'Slow drying leaves mildew and algae behind trees or near damp ground. Washing and a mildew-resistant coating usually come before paint.' },
        { title: 'Sills and corner boards that hold water', text: 'Horizontal surfaces collect water. Soft wood here needs repair or epoxy filler, not just a new coat.' },
        { title: 'Butt joints and trim ends', text: 'End grain absorbs moisture. Caulk and primer on cut ends slow rot.' },
        { title: 'Southwest walls', text: 'Afternoon sun bakes paint, causing chalking and fading, especially on dark colors.' },
        { title: 'Splash-back at the lowest courses', text: 'Splash-back from rain and snow melt dirties and peels lower courses of siding.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Town and How They Paint',
      columns: ['Siding', 'Typical Holliston age', 'Prep note', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Antique and Colonial-style houses', 'Scrape loose paint, spot-prime bare wood, repair rot', 'Layers of old paint that may contain lead'],
        ['Wood shingles', 'Capes and older cottages', 'Clean, let dry fully, prime absorbent wood', 'Cupped or split shingles'],
        ['Vinyl', 'Many 1980s and 1990s houses', 'Usually cleaned, not painted, though trim around it is painted', 'Fading and heat warping with dark colors'],
        ['Aluminum', 'Older ranches and Capes', 'Clean and use a bonding primer', 'Chalk that must be washed off'],
        ['Fiber cement or composite trim', 'Newer additions', 'Primed at the factory; field coat needed', 'Cut edges need sealing'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Careful Exterior Job Includes',
      steps: [
        { title: 'Wash and rinse', desc: 'Dirt, mildew and chalk keep new paint from bonding. Walls must dry fully before any coating is applied.' },
        { title: 'Scrape, sand and test', desc: 'Loose paint is removed by hand or with controlled tools. Houses built before 1978 call for lead-safe methods.' },
        { title: 'Repair carpentry', desc: 'Soft wood is cut out and replaced or filled so rot does not continue under new paint.' },
        { title: 'Prime bare spots', desc: 'Raw wood and stained areas are spot-primed with an exterior primer suited to the surface.' },
        { title: 'Caulk joints that move', desc: 'Exterior-grade flexible caulk goes at trim joints, not in lap seams where siding must drain.' },
        { title: 'Two finish coats', desc: 'Applied in suitable temperature and dry conditions, which in New England narrows the schedule.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Realistic Painting Calendar in Holliston',
      intro: 'Most exterior coatings need days above about 50 degrees with no rain, so the window is shorter than many owners expect.',
      items: [
        { title: 'Late spring on the siding', text: 'Good once surfaces dry out from winter. Schedules fill early, so planning in winter helps.' },
        { title: 'Summer on the siding', text: 'Dry stretches suit painting, but direct sun on a hot wall can make paint dry too fast. Crews follow the shade.' },
        { title: 'Early fall on the siding', text: 'Cooler nights and lower humidity are good, with the risk that dew lingers on morning surfaces.' },
        { title: 'Winter on the siding', text: 'Exterior painting is generally paused. It is a good time to plan and choose colors.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Antique Houses Along Washington Street',
      paragraphs: [
        'Washington Street, Route 16, is the spine of the East Holliston Historic District, where most buildings are from the 1800s and the oldest dates to about 1750. Houses like these often carry many layers of oil and latex paint, and their wooden siding was never designed with modern vapor barriers. Scraping to sound paint, repairing rather than replacing trim, and using breathable coatings often serves them better than a full strip.',
        'Whether your house is inside a historic district or just old, it is worth checking with the Holliston Historical Commission before any change that goes beyond repainting, such as altering trim profiles. The commission administers the town demolition delay by-law, which is about demolition, not color, but it is the right office for questions about historic buildings.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before You Sign an Exterior Estimate',
      items: [
        'Which surfaces will be scraped, and which will be painted over as is?',
        'Who repairs rotted trim, and how is that priced if it is found mid-job?',
        'How are lead-safe practices handled for a pre-1978 house?',
        'What happens to the schedule if it rains for several days?',
        'How many coats are included, and on which walls?',
      ],
    },
  ],
  faqs: [
    { q: 'How often does a Holliston house need exterior repainting?', a: 'It depends on exposure and prior prep. Shaded wood walls may need attention sooner than sun-facing ones, and quality prep tends to extend the interval. Look for chalking, peeling and exposed wood as signs.' },
    { q: 'Is it a good idea to paint the vinyl siding on a Holliston house from the 1980s?', a: 'It can be done with paint made for vinyl, but dark colors absorb heat and can warp the panels. Many owners just wash vinyl and paint trim, shutters and doors.' },
    { q: 'Is mildew on my north wall a sign of rot?', a: 'Not always. Mildew is surface growth, often from shade and moisture. Rot is soft, crumbling wood. Probe suspect spots with a screwdriver to tell the difference.' },
    { q: 'What temperature is too cold to paint the outside of a house?', a: 'Many exterior paints list a minimum application temperature around 35 to 50 degrees. Check the product label, and remember nights count too.' },
    { q: 'Do I have to strip all the old paint off my antique house?', a: 'Not usually. Loose and flaking paint comes off, and sound layers stay. Full stripping is costly and, for lead paint, creates more hazard than careful scraping.' },
    { q: 'Does the Charles River nearby affect my paint?', a: 'Properties on damp, low or shaded ground tend to stay wetter, which encourages mildew and slower drying. Good drainage and trimming back plantings near walls help.' },
  ],
  links: [
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product and weather guidance' },
    { label: 'Interior painting in Holliston', href: '/holliston/interior-painting', note: 'For the inside of the house' },
    { label: 'Exterior painting in nearby Framingham', href: '/framingham/exterior-painting', note: 'A larger neighbor with similar housing' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form' },
  ],
};

const cabinets: LocalPage = {
  key: 'holliston/cabinet-refinishing',
  title: 'Cabinet Refinishing in Holliston, MA | Kitchen Update',
  description:
    'Cabinet refinishing in Holliston homes: oak boxes from the 1980s, colonial kitchens and older cabinetry. Refinish vs replace, finishes and prep explained.',
  h1: 'Cabinet Refinishing for Holliston Kitchens',
  lede:
    'Many Holliston kitchens still have solid cabinet boxes from decades ago. Refinishing can renew them without a gut renovation.',
  intro: [
    'Holliston has plenty of Colonials, Capes and ranches from the 1960s through the 1990s, and their kitchens often kept original cabinetry. The boxes are frequently real wood or plywood, built better than some modern flat-pack alternatives, even when the finish looks dated: honey oak, orange maple or a worn brown stain.',
    'That makes refinishing a practical question for local homeowners. If the layout works and the boxes are sound, new color on doors, frames and drawer fronts changes the room for far less disruption than demolition. This page explains when that makes sense, what the work involves, and where it does not.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for Dated Holliston Cabinets',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish', 'Doors, frames and drawer fronts get new finish', 'Boxes are sound and layout works', 'Cannot fix a poor layout or broken hardware mounting'],
        ['Reface', 'New door fronts and veneer on frames', 'You want a different door style', 'More cost than paint and slower, with seams in veneer'],
        ['Replace', 'Entire cabinets and often counters', 'Layout, storage or damage must change', 'Highest cost and longest disruption'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How the Work Moves Through a Holliston Kitchen',
      steps: [
        { title: 'Label and remove doors', desc: 'Doors and drawer fronts are numbered, hardware is set aside, and they go to a controlled spot for finishing.' },
        { title: 'Degrease heavily', desc: 'Years of cooking film sit above the stove and near the sink, and paint will not hold without cleaning.' },
        { title: 'Sand and fill', desc: 'Open grain on oak is filled when a smooth painted finish is wanted, since oak grain will otherwise show through.' },
        { title: 'Prime with a bonding primer', desc: 'Old varnish needs a primer made to stick to slick surfaces.' },
        { title: 'Apply durable coats', desc: 'Cabinet-grade enamels cure harder than wall paint. Light sanding between coats gives a smooth feel.' },
        { title: 'Rehang and adjust', desc: 'Hinges are tuned so doors close evenly, and new pulls can be fitted at the same holes or filled.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchens You Find in Holliston Homes',
      items: [
        { title: 'The 1980s oak kitchen', text: 'Raised-panel oak doors with strong grain. Paint needs grain filler, or a stain-and-topcoat refresh can keep the wood look.' },
        { title: 'The ranch galley', text: 'Narrow layouts with limited counter space. Lighter colors help, and swapping to full-overlay pulls can add usability.' },
        { title: 'The antique farmhouse kitchen', text: 'Mixed-era cabinets, sometimes built in place. Repair and match is often better than replacement.' },
        { title: 'The colonial family kitchen', text: 'Large cabinet runs with an island. Heavy use means a durable topcoat matters more than the color.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Kitchen Worth Refinishing?',
      items: [
        'The cabinet boxes are solid, with no sagging shelves or swollen particle board near the sink.',
        'You like the layout and have no plans to move appliances.',
        'Doors are flat or raised-panel and not delaminating.',
        'You can live without the kitchen for the finishing days or set up a temporary spot.',
        'Hardware can be reused or replaced with the same hole spacing.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Finish Choices and How They Wear',
      paragraphs: [
        'Painted enamel is the most common choice for a bright, updated kitchen. It can be satin or semi-gloss, and satin tends to hide fingerprints better. Stained and clear-coated finishes keep the wood look and suit older kitchens where the wood is attractive.',
        'Hard-use areas such as the cabinet under the sink, drawers near the stove and door edges where hands grab will wear first in any finish. A durable top coat and careful curing, which can take days before full hardness, make a difference. Our guide to paint finishes and textures covers sheen in more detail.',
        'One honest limit: if the original cabinets are laminate or thermofoil that is peeling, refinishing is far less reliable and replacement or replacing doors may be a better path.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Notes for Cabinet Work',
      items: [
        { title: 'Winter in the kitchen', text: 'Heated houses stay dry, which helps curing. Doors may be sprayed off site, depending on how the work is set up.' },
        { title: 'Summer in the kitchen', text: 'High humidity slows curing, so cabinet doors may take longer to harden.' },
        { title: 'Before holidays in the kitchen', text: 'Kitchens get heavy use then, so finishing earlier gives finishes time to cure.' },
      ],
    },
  ],
  faqs: [
    { q: 'Will my oak cabinets still show the grain after painting?', a: 'Yes, unless grain filler is used. Oak has deep open pores that show through paint. Filling them gives a smooth look, at the cost of extra prep.' },
    { q: 'How long before I can use my refinished cabinets normally?', a: 'Cabinet enamels often feel dry in hours but take days to weeks to cure fully. Gentle use early on helps avoid dents and sticking.' },
    { q: 'Can cabinets be refinished while we still live in the house?', a: 'Often yes. Doors are removed and finished away from the kitchen, though you will have open boxes for some days.' },
    { q: 'Is refinishing cheaper than replacing cabinets in a Holliston colonial?', a: 'It usually costs less than replacement when the boxes are sound, though specific pricing depends on the job and is confirmed in an estimate.' },
    { q: 'What if my cabinets are particle board that has swollen near the sink?', a: 'Swollen board does not recover, and paint will not hide it. Those pieces may need to be replaced even if the rest is refinished.' },
    { q: 'Can I change the door style without replacing everything?', a: 'Refacing swaps door fronts while keeping the boxes. Refinishing keeps the existing door style and changes only color and finish.' },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A deeper look at the decision' },
    { label: 'Interior painting in Holliston', href: '/holliston/interior-painting', note: 'Walls and trim to match new cabinets' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'Choosing sheen' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form' },
  ],
};

const commercial: LocalPage = {
  key: 'holliston/commercial-painting',
  title: 'Commercial Painting in Holliston, MA | Business Spaces',
  description:
    'Commercial painting for Holliston businesses: Washington Street storefronts, offices and light industrial space, scheduled around open hours.',
  h1: 'Commercial Painting for Holliston Businesses',
  lede:
    'A storefront near the center, an office on Route 126 or a small shop all need painting without losing customers. Here is how that gets planned.',
  intro: [
    'Holliston is a small town, and most of its business activity sits in a few places: the civic and commercial core of the Thomas Hollis Historic District, along Washington Street (Route 16), and along Route 126. Buildings range from historic storefronts to office and light-commercial space, and each has a different paint problem and a different tolerance for disruption.',
    'For a business owner, the question is rarely only color. It is when the work happens, how long a space is unusable, how fumes and dust are handled, and whether the result holds up to foot traffic. This page covers those questions for the kinds of buildings Holliston actually has.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Paint Job Around an Open Business',
      steps: [
        { title: 'Walk the space at business hours', desc: 'Seeing traffic, deliveries and quiet periods shows when work can happen without losing sales.' },
        { title: 'Divide the space into zones', desc: 'Painting one section at a time lets the rest of the business operate.' },
        { title: 'Choose after-hours or weekend windows', desc: 'Evening and weekend crews let a shop open normally the next morning, if products cure fast enough.' },
        { title: 'Select low-odor coatings', desc: 'Low-VOC products reduce smell for customers and staff in enclosed spaces.' },
        { title: 'Protect inventory and equipment', desc: 'Shelves, displays and electronics are covered or moved before surfaces are sanded or sprayed.' },
        { title: 'Sign-off walk-through', desc: 'The owner checks each zone before the crew leaves, so touch-ups happen immediately.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types in Holliston and Their Paint Demands',
      items: [
        { title: 'Historic storefronts', text: 'Older wood facades near the center often need scraping, repair and careful trim work, and may carry lead paint layers.' },
        { title: 'Small office buildings', text: 'Drywall interiors with high-traffic hallways. Scuff-resistant finishes cut touch-up work.' },
        { title: 'Kitchens that serve the public', text: 'Kitchens and prep areas need washable surfaces and good moisture resistance.' },
        { title: 'Shop floors and storage bays', text: 'Large walls, block or metal surfaces, floors and safety lines. Equipment access shapes the schedule.' },
        { title: 'Medical and personal-service offices', text: 'Clean, low-odor, durable finishes and quiet scheduling are priorities.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior Commercial Finishes Compared',
      columns: ['Area', 'Typical finish', 'Reason'],
      rows: [
        ['Lobbies and waiting rooms', 'Eggshell or satin', 'Looks good, cleans easily'],
        ['Corridors', 'Scuff-resistant satin', 'Carts and bags mark walls'],
        ['Restrooms', 'Semi-gloss', 'Moisture and frequent cleaning'],
        ['Back-of-house and storage', 'Flat or satin', 'Cost-effective, simple touch-up'],
        ['Metal doors and rails', 'Direct-to-metal enamel', 'Resists chipping and rust'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager or Owner Should Settle Up Front',
      items: [
        'Which hours work, and what is the latest the space can be closed off?',
        'Is the building a tenant space, and does the lease require landlord approval for colors?',
        'Who moves furniture, merchandise and equipment?',
        'Are there signage, awning or facade rules from the landlord or the town?',
        'How will noise and odor be handled for neighboring tenants?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Holliston Businesses Usually Schedule Painting',
      items: [
        { title: 'Early spring for storefronts', text: 'Quiet periods for some retail make it a practical time for interiors before busy months.' },
        { title: 'Long summer days for storefronts', text: 'Good weather for exteriors and storefronts, with long daylight to extend working hours.' },
        { title: 'Fall for storefronts', text: 'A final exterior window before cold weather limits coatings.' },
        { title: 'Winter for storefronts', text: 'Interior painting continues, and it suits seasonal businesses that slow down.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Exterior Work on a Main-Street Building',
      paragraphs: [
        'A storefront is advertising. Peeling trim, faded signs and stained masonry show to every driver on Route 16. Exterior work usually means washing, scraping, repairing, priming and two finish coats, with scaffolding or lifts for upper floors. Public sidewalks mean safe barriers and short, planned closures.',
        'For a building in the historic core, check with the property owner and the Holliston Historical Commission on anything beyond repainting. The commission administers the town demolition delay by-law and is a useful contact for questions about older buildings. Our article on commercial painting tips for Massachusetts businesses covers general planning.',
      ],
    },
  ],
  faqs: [
    { q: 'Can a Holliston shop stay open while it is being painted?', a: 'Often yes, with phased work in zones and low-odor paint. Some owners prefer evenings or closed days for areas customers use most.' },
    { q: 'If I lease a Holliston storefront, who pays to repaint it?', a: 'It depends on the lease. Many leases require tenants to return space in a certain condition, and some require landlord approval for colors.' },
    { q: 'How do I keep fumes away from customers and neighbors?', a: 'Use low-VOC paints, ventilate, isolate work zones and schedule heavy odors for closed hours.' },
    { q: 'Which sheen survives a high-traffic hallway longest?', a: 'A scuff-resistant satin or semi-gloss is common because it can be washed. Flat finishes mark easily in traffic areas.' },
    { q: 'Do older Holliston storefronts need special care?', a: 'Buildings from before 1978 may have lead paint, so lead-safe practices apply. Wooden trim may also need repair before painting.' },
    { q: 'What should I line up when comparing bids for an office repaint?', a: 'Compare scope, prep, number of coats, schedule, protection of property and cleanup. A lower number may leave out prep.' },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning ideas' },
    { label: 'Exterior painting in Holliston', href: '/holliston/exterior-painting', note: 'Facade and siding specifics' },
    { label: 'Commercial painting in nearby Framingham', href: '/framingham/commercial-painting', note: 'A bigger commercial market next door' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form' },
  ],
};

export const hollistonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const hollistonHub: LocalPage = {
  key: 'holliston',
  title: 'Painting Contractor in Holliston, MA | Mass Painters Pro',
  description:
    'Painting in Holliston, MA: interior, exterior, cabinet refinishing and commercial work for a town of 1700s farmhouses and postwar colonials. Free estimate.',
  h1: 'Painting in Holliston, Massachusetts',
  lede:
    'A town with 1724 roots, a historic center and decades of Cape and colonial housing. Here is how painting there breaks down.',
  intro: [
    'Holliston is a Middlesex County town in the MetroWest area, incorporated in 1724 and named for Thomas Hollis. Its character comes from the mix: antique houses on Washington Street, a historic civic and commercial center, and neighborhoods of Colonials, Capes and ranches added mostly between the 1960s and 1990s.',
    'That mix is why painting here is not one job. A house from the 1800s and a 1985 colonial ask for different preparation, different caution around old paint and different timing. Mass Painters Pro serves Massachusetts with interior painting, exterior painting, cabinet refinishing and commercial painting, and this page connects each service to what makes sense in Holliston.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Services, Seen Through Holliston',
      items: [
        { title: 'Rooms, ceilings and trim in Holliston homes', text: 'Plaster in antique homes, drywall in postwar ones, and trim that deserves slow work. See interior painting.' },
        { title: 'Clapboard, shingle and vinyl', text: 'Clapboard, shingles and vinyl, each facing freeze-thaw and damp, shaded lots. See exterior painting.' },
        { title: 'Kitchen cabinetry', text: 'Solid boxes with dated finishes are good refinishing candidates. See cabinet refinishing.' },
        { title: 'Business spaces', text: 'Storefronts and offices that cannot afford to close. See commercial painting.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Holliston House by Its Age',
      paragraphs: [
        'The oldest buildings here date to the mid-1700s, and the East Holliston Historic District along Washington Street is mostly 19th century. Their wood is old, their paint is layered, and anything that disturbs it deserves lead-safe care. Repair tends to beat replacement.',
        'Most other homes are Colonials, Capes and ranches from the second half of the twentieth century. Their issues are more ordinary: builder-grade paint, moisture on shaded walls, dated cabinets and trim worn by decades of use.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Ask for Any Painting Estimate in Town',
      items: [
        'Know roughly when your house was built, since pre-1978 means lead paint is possible.',
        'Walk the outside and note soft wood, peeling spots and mildewed walls.',
        'Decide what stays and what changes: walls, trim, ceilings, cabinets.',
        'If you live near the historic districts, check whether the Historical Commission has questions about your work.',
        'Take photos so estimates are based on the same facts.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting in Holliston',
      items: [
        { title: 'Winter around town', text: 'Interior projects, planning and color decisions while exteriors wait.' },
        { title: 'Spring around town', text: 'Exterior season opens once surfaces dry. Booking early helps.' },
        { title: 'Summer around town', text: 'Peak for exteriors and commercial facades, with attention to humidity and heat.' },
        { title: 'Fall around town', text: 'A last exterior window and a good time to refresh interiors before the holidays.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Holliston Request Becomes a Scheduled Job',
      steps: [
        { title: 'Send the request form', desc: 'Describe the property and the service you want using the online form.' },
        { title: 'Share photos and age', desc: 'House age, siding type and problem areas help scope the estimate.' },
        { title: 'Review a written scope', desc: 'Check prep, coats, protection and schedule before agreeing.' },
        { title: 'Work is scheduled around you', desc: 'Weather, family life or business hours shape the dates.' },
        { title: 'Walk-through at the end', desc: 'You check the work before the job is closed.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Historic Buildings and Where to Ask Questions',
      paragraphs: [
        'Holliston has two documented historic districts, Thomas Hollis and East Holliston. The Historical Commission, appointed by the Board of Selectmen, administers the town demolition delay by-law. That rule concerns demolition, not paint color, but the commission is the right place to ask when a project touches an old building.',
        'For most owners, plain repainting needs no approval. Still, if you plan changes to trim, windows or facades on an older property, a short question to the town beforehand avoids surprises.',
      ],
    },
  ],
  faqs: [
    { q: 'What kinds of painting do you do in Holliston?', a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting, each described on its own page for the town.' },
    { q: 'Is Holliston paint different from other MetroWest towns?', a: 'The weather is similar, but Holliston has a notable share of antique houses near its historic districts, so lead-safe prep and wood repair come up more often.' },
    { q: 'How do I start a project in Holliston?', a: 'Use the online estimate form on the site. It asks for the property and the service you want.' },
    { q: 'Does a house in a Holliston historic district need approval to be repainted?', a: 'Repainting alone is generally not a demolition matter, but confirm with the Historical Commission or town offices if you plan changes beyond painting.' },
    { q: 'Which time of year is best for exterior work in town?', a: 'Late spring through early fall, when surfaces are dry and temperatures stay above the paint label minimum.' },
    { q: 'Can I combine services, like cabinets and interior walls?', a: 'Yes. Combining related work can reduce disruption, since prep and protection are shared.' },
  ],
  links: [
    { label: 'Interior painting in Holliston', href: '/holliston/interior-painting', note: 'Walls, ceilings and trim' },
    { label: 'Exterior painting in Holliston', href: '/holliston/exterior-painting', note: 'Siding and weather' },
    { label: 'Commercial painting in Holliston', href: '/holliston/commercial-painting', note: 'Storefronts and offices' },
    { label: 'Painting in nearby Framingham', href: '/framingham', note: 'Neighboring MetroWest city' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form' },
  ],
};
