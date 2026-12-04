import type { CityProfile, LocalPage } from './types';

/*
 * SHARON, MA.
 *
 * Facts come from the Wikipedia article on Sharon (settlement and
 * incorporation dates, Lake Massapoag, Canoe River, historic districts,
 * population growth, climate, Route 27, Providence/Stoughton Line). The
 * Massachusetts Historical Commission report and town/mass.gov pages returned
 * 403 and were not read, so no PermitFact is claimed: pages tell owners to
 * confirm district and lead-safe rules with the town and the state.
 */

export const sharonProfile: CityProfile = {
  slug: 'sharon',
  county: 'Norfolk County',
  zips: ['02067'],
  areas: ['Sharon Center and Post Office Square', 'Lake Massapoag area', 'Caryville', 'Chestnut Hill', 'Cobb’s Tavern and Bay Road area'],
  housing:
    'Sharon was settled in the 1600s, incorporated in 1775 as Stoughtonham and renamed in 1783. Its population stayed small for generations, about 2,500 in 1920, then jumped to roughly 10,000 by 1960 and about 17,400 by 2000. That curve means a thin layer of very old houses around the center and Bay Road, early summer-resort cottages near Lake Massapoag, and a large majority of mid-century and later suburban houses.',
  ground:
    'Sharon sits at about 249 feet of elevation, with a lot of conservation land and Lake Massapoag at its heart. The lake drains south through the Canoe River and north through Massapoag Brook. Humid continental climate, about 49 inches of precipitation a year, so paint here deals with damp, shade and freeze-thaw, not salt air.',
  landmarks: [
    'Lake Massapoag',
    'First Historic District (North Main Street, Post Office Square to School Street; local district since 1970)',
    'Cobb’s Tavern, 41 Bay Road',
    'Moose Hill Wildlife Sanctuary',
    'Borderland State Park',
    'Sharon station on the MBTA Providence/Stoughton Line',
  ],
  roads: ['Route 27 (through the center)', 'Route 1 (reached via Route 27)', 'Bay Road', 'Main Street', 'North Main Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'sharon/interior-painting',
  title: 'Interior Painting in Sharon, MA | Mass Painters Pro',
  description:
    'Interior painting for Sharon, MA homes: Center-era plaster, lakeside cottages and postwar colonials, with lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting in Sharon, Massachusetts',
  lede:
    'Walls, ceilings and trim in a town where a Bay Road antique, a Lake Massapoag cottage and a 1960s split-level share the same zip code.',
  intro: [
    'Sharon grew in a very uneven way. The town counted roughly 2,500 people in 1920 and about 10,000 forty years later, so most of its houses went up in the postwar decades, while a much smaller group dates from the 1700s and 1800s near the Center and along Bay Road. Lake Massapoag added its own layer: the lake made Sharon a summer resort, and modest cottages from that era have often been winterized and expanded over the years.',
    'Each of those houses asks something different from an interior painter. This page walks through the rooms: what plaster, old trim and newer drywall each need, where humidity near the lake causes trouble, and how lead-safe work applies when a house predates 1978. It is written in general terms so you can judge any estimate you collect. To start one, use the free estimate form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Walls of a Sharon House Before You Choose a Color',
      paragraphs: [
        'In the oldest houses near Sharon Center, walls are often plaster that has been patched and repainted for generations. Hairline cracks run from door corners and along ceiling lines because the house has moved with a hundred winters. The sound method is to cut out loose plaster, bridge cracks with tape or a flexible fill, spot-prime every repair, and only then paint. Painting straight over patches is why walls show dull blotches when the afternoon light rakes across them.',
        'Postwar capes, ranches and colonials, the bulk of the town, usually have drywall, but the surfaces are rarely brand new. Nail pops, old wallpaper glue, smoke staining around a fireplace and layers of flat builder paint all need dealing with. A good estimate says how those will be handled instead of promising a single quick coat.',
        'Ask any painter who visits to touch the walls, open closets and look at the ceilings in the corners. Two minutes of that tells more than any quote form.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Sharon Rooms That Cost More Time Than They Look',
      intro: 'These come up again and again in houses of the kind this town is full of.',
      items: [
        {
          title: 'The lakeside bathroom with no fan',
          text: 'Near Lake Massapoag, humid air settles in small rooms. Ceiling paint that blisters or mildew that returns usually points to ventilation, and the paint choice and a proper cleaning step both matter.',
        },
        {
          title: 'The cape with a knee-wall bedroom',
          text: 'Upstairs bedrooms under the roof have sloped ceilings, low walls and many angles. Cutting in all that edge work takes far longer than the floor area suggests.',
        },
        {
          title: 'The two-story foyer in a newer colonial',
          text: 'Tall walls and a stair window need staging or a lift. Ask whether access equipment is included before you compare totals.',
        },
        {
          title: 'The basement rec room',
          text: 'Walls near a foundation can carry moisture. Painting over damp drywall fails; find the source first, then prime with a product suited to the surface.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'One Sharon Room, Start to Finish',
      intro: 'A sensible order of work, whatever the age of the house.',
      steps: [
        { title: 'Walk the rooms and list the repairs', desc: 'Cracks, nail pops, water stains, peeling spots and trim damage get written down so they are priced rather than discovered later.' },
        { title: 'Protect what stays', desc: 'Floors, built-ins and furniture are covered or moved to the middle of the room, and vents and outlets are masked or removed.' },
        { title: 'Repair, sand and spot-prime', desc: 'Patches are filled, sanded smooth and primed, so they dry to the same sheen as the surrounding wall.' },
        { title: 'Ceilings first, then walls, then trim', desc: 'Working top to bottom keeps drips off finished surfaces. Trim goes last so it stays crisp.' },
        { title: 'Check in daylight, touch up, clean', desc: 'Surfaces are checked in natural light, small misses fixed, tape pulled at the right time and the room put back in order.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Any Painter Who Quotes a Sharon Interior',
      intro: 'The answers separate a thorough bid from a quick one.',
      items: [
        'How will the cracks in my plaster be repaired, and is spot-priming included?',
        'Is my house older than 1978, and if so how will lead-safe practices be handled?',
        'Who moves furniture, and what is covered if something gets marked?',
        'How many coats are planned on trim and on walls in a color change?',
        'How are tall stair walls and sloped ceilings reached?',
        'What is the plan if a wall turns out to be damp?',
        'How will the work be sequenced so we can keep living in the house?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for the Rooms of a Sharon Home',
      intro: 'A short guide; the finishes blog has the full version.',
      columns: ['Room', 'Common choice', 'Why', 'Watch for'],
      rows: [
        ['Living room and bedrooms', 'Matte or eggshell', 'Hides small wall flaws and softens light.', 'Flat finishes mark more easily when scrubbed.'],
        ['Kitchens and baths near the lake', 'Satin or semi-gloss', 'Wipes clean and tolerates humidity better.', 'Gloss shows every patch, so prep must be careful.'],
        ['Trim, doors, window casings', 'Semi-gloss', 'Takes constant touching and cleaning.', 'Old oil trim needs proper sanding and primer before a water-based coat.'],
        ['Ceilings', 'Flat', 'Hides roller marks and imperfections.', 'Stains need a stain-blocking primer first.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'If Your House Went Up Before 1978',
      paragraphs: [
        'A large share of Sharon’s houses went up before 1978, which is the cutoff for the federal lead-safe work rules for paid renovators. Sanding or scraping old paint in those homes is regulated work, and Massachusetts has its own lead law as well. We did not retrieve the official pages for this site, so confirm the current requirements with the EPA and with Massachusetts before work starts, and ask any painter for proof of their lead-safe training.',
        'In practice it changes how a job looks: plastic sheeting, wet sanding, HEPA vacuums and a careful cleanup instead of dry scraping and a broom. The blog on lead paint in older Massachusetts homes explains the basics in plain language.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Inside Work Around the Sharon Year',
      items: [
        { title: 'Cold months indoors', text: 'A good season for interiors since the weather outside does not matter. Dry heated air helps paint cure, though you may need to open windows briefly for ventilation.' },
        { title: 'Mud-season damp', text: 'Damp weeks can slow drying in humid rooms and basements. Schedule bathrooms and lower levels with that in mind.' },
        { title: 'Windows-open weeks in July', text: 'Windows open, fast drying, but lake-area humidity can still stretch recoat times on a muggy day.' },
        { title: 'Before the guests arrive in December', text: 'Popular before the holidays. Book early if you want a room finished before guests arrive.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do Sharon homes near Lake Massapoag need special paint in the bathrooms?',
      a: 'Humid rooms do better with mildew-resistant, washable finishes and with a working exhaust fan. Paint cannot fix a room that never dries out, so a good painter will ask about ventilation and about any past mold before choosing a product.',
    },
    {
      q: 'How do I know if my Sharon house has lead paint?',
      a: 'If it was built before 1978, assume it might. A certified inspector or test kit can confirm it. Whatever the test shows, a paid contractor disturbing old paint in a pre-1978 home is expected to follow lead-safe practices.',
    },
    {
      q: 'Can plaster cracks in an older Sharon house be fixed permanently?',
      a: 'Small hairline cracks can be repaired and will often stay quiet, but houses keep moving, so some may return. Flexible fillers and tape reduce the chance, and a skim coat gives the smoothest result on badly cracked walls.',
    },
    {
      q: 'Should I paint my Sharon rooms before or after selling?',
      a: 'It depends on the timeline and the condition. Neutral, clean walls and fresh trim in the most visible rooms usually help a house show well. Describe the situation on the estimate form and ask for a priority list.',
    },
    {
      q: 'Is it realistic to keep living in a Sharon house during an interior repaint?',
      a: 'Usually yes, with some planning. Painting one floor at a time, ventilating well and picking low-odor products make it livable, though you may want the bedrooms ready on the same day work finishes.',
    },
  ],
  links: [
    { label: 'Cabinet refinishing in Sharon', href: '/sharon/cabinet-refinishing', note: 'A fresh kitchen to go with fresh walls.' },
    { label: 'Exterior painting in Sharon', href: '/sharon/exterior-painting', note: 'Plan the outside while the inside is fresh in mind.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Plain-language background for pre-1978 houses.' },
    { label: 'Interior painting in Needham', href: '/needham/interior-painting', note: 'A different town with its own housing mix, for comparison.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the rooms and add photos.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'sharon/exterior-painting',
  title: 'Exterior House Painting in Sharon, MA: Damp & Shade',
  description:
    'Exterior painting in Sharon, MA: lake-area humidity, shaded wooded lots, wood and vinyl siding, and the best season windows. Free estimate online.',
  h1: 'Exterior House Painting in Sharon, Massachusetts',
  lede:
    'Siding, trim, doors and decks painted for a town of tall trees, a big lake and about 49 inches of precipitation a year.',
  intro: [
    'Paint on a Sharon house is not fighting salt air. It is fighting dampness. The town has a humid continental climate with about 49 inches of precipitation a year, a lot of conservation land and wooded lots, and Lake Massapoag at its center. North-facing walls under old trees stay wet long after a rain, and that is where mildew, peeling and soft trim show up first.',
    'The other pressure is the calendar. Winters bring freeze-thaw cycles that open hairline gaps at joints, so trim and window sills take a beating. This page explains what a thorough exterior job looks like in those conditions, which siding types are common here, and when the weather helps. It speaks in general terms so you can compare estimates fairly.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Sharon Exterior',
      intro: 'Look at these spots before you walk anyone around the house.',
      items: [
        { title: 'Shaded north-side walls', text: 'Sun never dries them. Green film, mildew and early peeling appear here years before the sunny side needs work, and it often means a wash and a mildew-resistant coat.' },
        { title: 'Window sills and bottom trim', text: 'Water sits on horizontal surfaces. Soft wood, open joints and failed caulk let moisture in behind the paint.' },
        { title: 'Boards behind overflowing gutters', text: 'Overflowing or clogged gutters stain and rot the board behind them. Fix the gutter before painting the board.' },
        { title: 'Decks, rails and porch floors', text: 'Horizontal wood takes direct weather and foot traffic and needs a product built for it, not wall paint.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lake, Woods and the Moisture They Bring',
      paragraphs: [
        'Lake Massapoag drains south through the Canoe River and north through Massapoag Brook, and much of the town sits among conservation land, woods and wet ground. For a house, that means more humidity, more leaves in gutters, more shade and more algae than a bare suburban lot. Homes in the lake area may also have older cottage siding that was never meant for year-round weather.',
        'None of this means paint cannot last. It means prep carries more of the load: washing off mildew, letting the wood dry, replacing rot rather than covering it, and trimming back branches that keep a wall in permanent shade. A bid that skips the drying and repair steps is a bid for repainting too soon.',
        'Ask when the last time the siding was washed and caulked was. If nobody remembers, plan on that being part of the work.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding on Sharon Houses and What Each Wants From a Painter',
      columns: ['Siding', 'Typical homes', 'Prep it needs', 'Watch for'],
      rows: [
        ['Painted wood clapboard', 'Older homes near the Center and Bay Road; older cottages', 'Scrape loose paint, replace rot, prime bare wood, caulk joints.', 'Lead paint in layers on pre-1978 houses.'],
        ['Cedar shingles', 'Capes and shingle-style homes', 'Clean, dry, allow to take stain or paint evenly.', 'Mildew in shaded areas; shingles that curl.'],
        ['Vinyl', 'Many postwar and later houses', 'Wash well; paint only with suitable colors and products.', 'Dark colors can warp vinyl in the sun.'],
        ['Fiber cement or composites', 'Newer additions and recent builds', 'Clean, spot-prime cut edges.', 'Edges and nail heads where water gets in.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Weather Windows for Painting Outside in Sharon',
      intro: 'Paint needs dry surfaces and mild temperatures to cure properly.',
      items: [
        { title: 'After the thaw dries out', text: 'Once wood has dried after the thaw and rain. Busy season, so booking early helps.' },
        { title: 'Long steady June days', text: 'Long days and steady warmth, but morning dew and a muggy week can still delay a start.' },
        { title: 'Dry September air', text: 'Often the most dependable stretch: dry air, cooler nights and less humidity.' },
        { title: 'Cold damp months', text: 'Mostly planning and quotes. Cold, damp days are not good for most exterior coatings.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job in Order, Starting With the Hose',
      steps: [
        { title: 'Wash and let it dry', desc: 'Dirt, mildew and chalky residue come off first, then the house gets a dry spell before anything goes on.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint is removed, rotted boards or trim are replaced or consolidated, and joints are re-caulked with a flexible product.' },
        { title: 'Prime the bare spots', desc: 'Raw wood and patches take a primer suited to the substrate so topcoats do not flash or peel.' },
        { title: 'Apply two coats of exterior finish', desc: 'Trim and siding are coated in dry weather, with attention to edges, bottoms of boards and the underside of sills.' },
        { title: 'Walk the finished house', desc: 'Touch-ups, a cleaned site and a look at gutters and downspouts close the job.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick a Painter for the Outside of a Sharon House',
      items: [
        'Does the quote include washing, scraping and replacing rotted trim, or only painting?',
        'Is the house older than 1978, and how will lead-safe rules be handled?',
        'Which products are planned for primer and topcoat, and how many coats?',
        'How will shaded or mildew-prone walls be treated?',
        'Is caulking included, and with what type?',
        'What happens if rain interrupts the work?',
        'Are shutters, doors, gutters and deck included or priced separately?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Color, Trim and the Historic Area Around the Center',
      paragraphs: [
        'North Main Street between Post Office Square and School Street is a local historic district, set up in 1970, and Cobb’s Tavern on Bay Road has its own historic designation. If your house is in a district, exterior changes such as color or materials may need approval before work starts. Confirm your address with the town’s historic district commission; we could not open the official district pages for this site, so we state no specific rule.',
        'Outside the districts, the practical standard is still to match the house. A color that suits an 1800s farmhouse looks different on a 1960s split-level, and a contrast trim color shows every flaw in the wood beneath it.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house in Sharon need exterior painting?',
      a: 'There is no single answer, since it depends on exposure, siding and the quality of the last job. Shaded north walls and trim fail sooner, and a washed, caulked and well-primed house lasts longer. Look at the trim and the north side to decide when to book.',
    },
    {
      q: 'Why is there green growth on the north side of my Sharon house?',
      a: 'Algae and mildew thrive where walls stay shaded and damp, which describes many wooded Sharon lots. It should be washed off before painting, and trimming back branches can help the wall dry between rains.',
    },
    {
      q: 'Is it too wet near Lake Massapoag to paint a house?',
      a: 'No, but timing matters. Painting needs dry surfaces and mild days, so painters pick weather windows and let the house dry after rain. Heavy morning dew can delay the start of the day.',
    },
    {
      q: 'Can vinyl siding on my Sharon house be painted?',
      a: 'Sometimes. The paint has to be made for vinyl, and darker colors can cause warping in sun. Ask the painter which products and colors they would use and why.',
    },
    {
      q: 'Does a house in the historic district around Sharon Center need approval for a new color?',
      a: 'It may. The area along North Main Street is a local district. Check with the town’s historic district commission before choosing a color or changing materials.',
    },
  ],
  links: [
    { label: 'Interior painting in Sharon', href: '/sharon/interior-painting', note: 'Winter work when the weather outside stops painting.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How coatings handle freeze-thaw and damp.' },
    { label: 'Sharon painting overview', href: '/sharon', note: 'All four painting services in one place.' },
    { label: 'Exterior painting in Quincy', href: '/quincy/exterior-painting', note: 'A coastal comparison, where salt air changes the plan.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'sharon/cabinet-refinishing',
  title: 'Kitchen Cabinet Refinishing in Sharon, MA | Mass Painters',
  description:
    'Cabinet refinishing for Sharon, MA kitchens: postwar wood boxes, cottage layouts and 1980s oak. Refinish or replace, explained. Free online estimate.',
  h1: 'Cabinet Refinishing for Sharon, MA Kitchens',
  lede:
    'Painted and refinished cabinets for the capes, ranches and colonials that make up most of Sharon, with an honest look at refinish versus replace.',
  intro: [
    'Most kitchens in Sharon belong to houses built after the town’s population took off in the mid-1900s. The boxes in them are often solid and well made, and what has aged is the finish: yellowed varnish, worn edges around the sink, and door styles that read as dated. That is exactly the case where refinishing can make sense.',
    'Not every kitchen is a candidate. Water damage, sagging shelves or a layout that no longer works change the answer. This page explains how to tell, what the work involves and what to ask, in general terms. To start an estimate, use the form on the site.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Sharon Kitchen Decision Table',
      intro: 'Three paths, with the situations where each tends to win.',
      columns: ['Path', 'Best when', 'What you keep', 'Limits'],
      rows: [
        ['Refinish (paint or color the existing doors and boxes)', 'Boxes are sound and the layout works.', 'Everything structural and the existing layout.', 'Cannot change door style or fix real damage.'],
        ['Reface (new doors and drawer fronts on existing boxes)', 'You want a new door profile but the boxes are good.', 'The cabinet frames.', 'More cost than refinishing; frames still show.'],
        ['Replace', 'Layout is wrong, boxes are swollen or failing, or you are remodeling the room.', 'Nothing, a fresh start.', 'Highest cost and longest disruption.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Sharon Kitchens Tend to Look Like Under the Paint',
      paragraphs: [
        'Houses from the postwar growth years often have a modest, boxy kitchen with a window over the sink, a short run of upper cabinets and a pantry or broom closet. The wood is commonly birch, maple or oak veneer on plywood boxes, finished with an old varnish that has darkened. Those boxes are worth keeping if they are dry and straight.',
        'Cottage-era houses near Lake Massapoag can have older built-in cabinets, sometimes painted many times and sometimes made from site-built lumber. They can take paint well after proper cleaning and sanding, but old paint layers on pre-1978 pieces call for lead-safe handling.',
        'Newer colonials may have raised-panel oak with a honey stain and a large island. The big surface area makes color changes dramatic, and the grain pattern of oak needs filling if you want a smooth painted look.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Cabinet Door to Cured Finish',
      steps: [
        { title: 'Inspect and agree on repairs', desc: 'Loose hinges, split panels and chipped edges are listed and repaired first.' },
        { title: 'Label and remove doors and hardware', desc: 'Each door and drawer front is numbered so it returns to its own opening.' },
        { title: 'Degrease and sand', desc: 'Kitchen grease is the main enemy of adhesion. Surfaces are cleaned thoroughly before any sanding.' },
        { title: 'Prime with a bonding primer', desc: 'A primer made for slick or stained wood goes on, with grain filler where oak needs it.' },
        { title: 'Spray or brush the finish coats', desc: 'Thin, even coats of a hard cabinet-grade finish, with drying time between each.' },
        { title: 'Cure, rehang and adjust', desc: 'Doors go back after the finish has hardened enough to handle, hardware is reinstalled and hinges are adjusted.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Surprises Under Sharon Cabinet Finishes',
      items: [
        { title: 'Swollen bottoms under the sink', text: 'Years of small leaks soften particleboard. Paint will not fix this; the section may need replacing.' },
        { title: 'Old wax or polish buildup', text: 'It blocks adhesion and has to be removed fully, or the new finish peels.' },
        { title: 'Doors that have warped', text: 'Warping near the stove or dishwasher can be hard to correct, and a new door may be the better answer.' },
        { title: 'Hardware holes that no longer match', text: 'Changing pulls means filling and re-drilling, so choose hardware before the work begins.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing a Color That Suits a Sharon Kitchen’s Light',
      paragraphs: [
        'Many Sharon kitchens face a wooded back yard, so natural light is filtered and often cool. A white or pale cabinet can look gray there, while a warmer off-white or a soft green holds its color better. Test large samples on a door and look at them morning and evening before committing.',
        'Dark cabinets look rich but show dust, fingerprints and small chips on the edges, which means more upkeep. Mid-tone colors tend to be forgiving. Whatever you choose, match the countertop and floor undertones, since those are not changing.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Before Hiring for Your Sharon Cabinets',
      items: [
        'Will doors be removed and finished off site, or painted in place?',
        'How is grease removed, and what primer is used?',
        'Which finish is planned, and how hard does it cure?',
        'How long until I can use the kitchen normally?',
        'How are drawer boxes and interiors handled?',
        'What do you do about oak grain if I want a smooth painted look?',
        'Is the house older than 1978, and does that affect the prep?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When a Sharon Kitchen Is Easiest to Do Without Cooking',
      items: [
        { title: 'Winter without a kitchen', text: 'Doors can be finished indoors regardless of weather. Plan meals around a microwave and a cooler.' },
        { title: 'Humid spring days', text: 'Humid days slow drying. Fans and patience help.' },
        { title: 'Grilling season', text: 'Grilling outdoors makes it easy to live without the kitchen, though humidity near the lake can stretch cure time.' },
        { title: 'Kitchen back for a gathering', text: 'Book early if you need the kitchen back by a gathering.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing the cabinets in my Sharon house?',
      a: 'If the boxes are dry, straight and in a layout you like, usually yes. If they are swollen, water-damaged or the layout does not work, replacing is the better spend. Photos on the estimate form help judge it.',
    },
    {
      q: 'Will the grain of my old oak Sharon cabinets show through paint?',
      a: 'Yes, but oak has an open grain that shows through paint unless it is filled. Ask whether grain filler is part of the plan.',
    },
    {
      q: 'How well does a refinished cabinet finish hold up to daily kitchen use?',
      a: 'It depends on prep, the finish used and how the kitchen is used. Good cleaning, a proper primer and a hard finish matter more than anything else.',
    },
    {
      q: 'Do I have to move out while my cabinets are refinished?',
      a: 'No. Doors are often removed and finished separately, so the kitchen is partly usable, though you will not have normal access for some days.',
    },
    {
      q: 'Can you change cabinet color from dark wood to white?',
      a: 'Yes. It needs thorough cleaning, sanding and a bonding primer, and may need more coats. The wood stain can bleed through, so a stain-blocking primer helps.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Interior painting in Sharon', href: '/sharon/interior-painting', note: 'Match the kitchen walls to the new cabinet color.' },
    { label: 'Cabinet refinishing in Braintree', href: '/braintree/cabinet-refinishing', note: 'A South Shore comparison.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send kitchen photos with the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'sharon/commercial-painting',
  title: 'Commercial Painting in Sharon, MA | Mass Painters Pro',
  description:
    'Commercial painting for Sharon, MA: Post Office Square shops, Route 27 offices, medical suites and houses of worship, scheduled around open hours.',
  h1: 'Commercial Painting in Sharon, Massachusetts',
  lede:
    'Storefronts, offices, studios and community buildings painted around the hours a Sharon business actually keeps.',
  intro: [
    'Sharon’s business life is small-scale and spread out. There is the village-style core around Post Office Square and North Main Street, the commuter rail station on the Providence/Stoughton Line, offices and shops along Route 27, and a long list of schools, churches and community buildings. The town also has one of New England’s larger mosques, and many houses of worship overall.',
    'Painting these buildings is mostly a scheduling problem. The walls are easy; the hard part is doing them while people work, pray, study or shop. This page covers how occupied-space painting is usually planned, what to ask, and what changes by building type. It speaks in general terms so you can judge any proposal.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting a Business That Cannot Close',
      intro: 'A typical plan for keeping the doors open.',
      steps: [
        { title: 'Walk the space at its busiest and quietest', desc: 'Seeing both tells a painter where the traffic is and which hours are free.' },
        { title: 'Split the space into zones', desc: 'One office suite, one dining area or one corridor at a time, so only part of the business is affected.' },
        { title: 'Choose low-odor products and plan ventilation', desc: 'Low-odor coatings and fans reduce disruption to staff and customers.' },
        { title: 'Work after hours or on weekends where needed', desc: 'High-traffic zones are often done evenings or Sundays so Monday opens normally.' },
        { title: 'Reset the space before opening', desc: 'Furniture back, floors cleaned, signs and wet-paint notices in place.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Kinds of Sharon Building, Four Kinds of Schedule',
      items: [
        { title: 'Shops around the village core', text: 'Customers expect clean walls and open doors. Short, zoned sessions and early-morning starts work best.' },
        { title: 'Offices and professional suites on Route 27', text: 'Evenings and weekends usually suit best, with attention to ceilings, trim and doors in common corridors.' },
        { title: 'Treatment rooms and waiting rooms', text: 'Odor, dust and scheduling around appointments matter. Smooth, washable finishes are typical for treatment rooms.' },
        { title: 'Churches, a mosque and community halls', text: 'The calendar of services and events sets the schedule. High ceilings and large wall areas may need lifts.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Appearance Matters Near Post Office Square',
      paragraphs: [
        'The center of Sharon sits within a historic district along North Main Street. A business in or near that area is judged against the look of old churches, a library and a town green. That does not mean a business must change anything, but it does mean peeling trim or tired doors stand out.',
        'If your building is inside a local historic district, exterior color or material changes may need approval first. We could not open the official district pages for this site, so confirm with the town before choosing exterior colors.',
        'Inside the building, the standard is simpler: the wall finish should survive cleaning, and trim and doors should handle daily contact.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes by Commercial Surface',
      columns: ['Surface', 'Typical finish', 'Why', 'Caution'],
      rows: [
        ['Office walls', 'Eggshell or matte, washable', 'Hides flaws and cleans reasonably well.', 'Heavy-traffic corridors may want a tougher finish.'],
        ['Doors and frames', 'Semi-gloss enamel', 'Withstands hands and carts.', 'Needs proper sanding and primer on metal.'],
        ['Restrooms and kitchens', 'Satin or semi-gloss, mildew-resistant', 'Tolerates moisture and washing.', 'Humidity must be controlled during cure.'],
        ['Exterior storefront trim', 'Exterior-grade enamel', 'Handles sun, rain and freeze-thaw.', 'Needs dry weather and proper prep.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Sharon Property Manager or Owner to Settle First',
      items: [
        'When is the space empty, and for how many hours at a time?',
        'Does any area need to stay fully usable, such as an entry or treatment room?',
        'Is the building older than 1978, and do tenants include childcare or schools?',
        'Who approves colors: owner, landlord, tenant or a historic commission?',
        'Where can the crew park and store materials?',
        'Are there any noise or odor limits?',
        'Who signs off on the finished work and when?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Commuter Rail, Lake Traffic and the Reality of Access',
      paragraphs: [
        'Sharon has a station on the MBTA Providence/Stoughton Line, and Route 27 runs through the center of town. Businesses near the station or on that road deal with commuter traffic, tight parking and deliveries at fixed times. A painting crew needs somewhere to park and stage ladders, drop cloths and paint without blocking customers.',
        'Summer brings people to Lake Massapoag, and shops and eateries near the center can be busier on warm weekends. Mention those peaks when you describe the job. A painter who knows your busy days can schedule around them rather than discover them mid-project.',
        'Ask about daily setup and cleanup, how wet-paint areas will be marked, and who is on site as your contact. Small logistics decide whether a commercial job goes quietly.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Business Rhythms Around the Sharon Calendar',
      items: [
        { title: 'Quiet weeks after New Year’s', text: 'Interior work is most straightforward, and quiet weeks after the holidays suit retail.' },
        { title: 'Spring exterior prep', text: 'Exterior prep starts when the ground dries; good for planning storefront refresh.' },
        { title: 'School’s-out summer', text: 'School buildings and some community spaces are emptier, which opens up scheduling.' },
        { title: 'Crowded last window', text: 'Last good exterior window, and a crowded one. Book early.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Sharon shop be painted without closing for a day?',
      a: 'Often yes. Painting in zones, using low-odor products and working early or late can keep a store open. Describe your hours on the estimate form so the plan can be shaped around them.',
    },
    {
      q: 'How is painting scheduled for a church or community hall in Sharon?',
      a: 'Around the calendar of services and events. High ceilings and large wall areas usually need lifts or scaffolding, so access is part of the planning.',
    },
    {
      q: 'Do medical offices need a special type of paint?',
      a: 'They usually want smooth, washable, low-odor finishes, and the work is scheduled around patient hours. The suite’s own cleaning rules should be shared with the painter.',
    },
    {
      q: 'What should a landlord in Sharon do before painting between tenants?',
      a: 'Check the age of the building, document the condition of walls and trim, and decide on a neutral color. If the building predates 1978, ask about lead-safe practices.',
    },
    {
      q: 'Will painting a storefront near the historic center need approval?',
      a: 'It may if the property is in a local district. Confirm with the town’s historic district commission before choosing exterior colors.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning, scheduling and finishes.' },
    { label: 'Sharon painting overview', href: '/sharon', note: 'The full set of Sharon services.' },
    { label: 'Exterior painting in Sharon', href: '/sharon/exterior-painting', note: 'For storefront trim and siding.' },
    { label: 'Commercial painting in Needham', href: '/needham/commercial-painting', note: 'Another town’s business district, for comparison.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us about hours and access.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'sharon',
  title: 'Painting Services in Sharon, MA | Mass Painters Pro',
  description:
    'Painters for Sharon, MA: interior, exterior, cabinet refinishing and commercial painting, with notes on the town’s housing and weather. Free estimate.',
  h1: 'Painting in Sharon, Massachusetts',
  lede:
    'A town built around a lake, a small historic center and decades of postwar growth, and what that means for a painting project.',
  intro: [
    'Sharon sits about 17 miles southwest of Boston in Norfolk County, with Lake Massapoag at its center and a lot of conservation land around it. The town was settled in the 1600s, incorporated in 1775 as Stoughtonham and renamed Sharon in 1783. Its population climbed from about 2,500 in 1920 to roughly 10,000 in 1960, which explains why most of its houses are postwar while a small older core survives near Sharon Center.',
    'That history shapes every kind of paint job here. This page is an overview with links to the four services, each with its own page for the town. To start, use the free estimate form on the contact page.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Quick Portrait of Sharon for Anyone Planning Paint',
      paragraphs: [
        'The center of town runs along North Main Street, where the First Historic District includes the library and two historic churches. Cobb’s Tavern on Bay Road is a National Historic Landmark. Around these sit neighborhoods of capes, ranches and colonials, the cottages near Lake Massapoag that began as summer places, and villages such as Caryville and Chestnut Hill.',
        'The climate is humid continental, with about 49 inches of precipitation a year. Woods and water mean shade and dampness, which show up in paint as mildew, peeling and soft trim.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Painting Services, Matched to Sharon',
      items: [
        { title: 'Plaster, drywall and humid rooms', text: 'Plaster in the oldest houses, drywall in the postwar majority, and humid rooms near the lake. The interior page covers repairs, lead-safe prep and sheen choices room by room.' },
        { title: 'Siding and shade', text: 'Shaded north walls, wood and vinyl siding and weather windows. See the exterior page.' },
        { title: 'Kitchen boxes', text: 'Postwar kitchens with sound boxes and tired finishes. See the cabinet page.' },
        { title: 'Shops and suites', text: 'Village shops, Route 27 offices, medical suites and houses of worship. See the commercial page.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Message to a Finished Wall in Sharon',
      steps: [
        { title: 'Describe the job on the form', desc: 'Rooms or surfaces, age of the building and a few photos.' },
        { title: 'Get a written scope', desc: 'Prep, products, coats and what is excluded should all be written out.' },
        { title: 'Pick the timing', desc: 'Interiors can run any month; exteriors need a dry, mild window.' },
        { title: 'Do the work and walk it', desc: 'A final walkthrough catches touch-ups before the job closes.' },
        { title: 'Plan the next project', desc: 'Owners often list what comes next, such as cabinets after walls, so the sequence makes sense and colors work together.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Things to Check Before You Say Yes to Any Sharon Painter',
      items: [
        'Is the house older than 1978, and is lead-safe work part of the plan?',
        'Does the scope include repairs and prep, not just paint?',
        'Is your property in a local historic district?',
        'Are products and number of coats named?',
        'How will rain or humidity delays be handled?',
      ],
    },
    {
      kind: 'prose',
      heading: 'How Lake Massapoag and the Woods Change the Job',
      paragraphs: [
        'The lake drains south through the Canoe River and north through Massapoag Brook, and conservation land covers a large part of town, including trail systems and places like Moose Hill Wildlife Sanctuary and Borderland State Park. For a homeowner, the practical effect is shade, leaves and moisture. Houses surrounded by trees dry slowly after rain.',
        'That is why prep gets so much attention in this area. Washing, drying and repairing before painting counts for more than which can goes on the wall. The exterior page goes into this in detail.',
        'Inside, the same dampness shows up in basements, bathrooms and closets on the north side of a house. A painter should ask about it and look for its source before coating anything.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Neighboring Towns and Where to Look Next',
      paragraphs: [
        'Sharon borders Stoughton and Canton to the east, Mansfield and Easton to the south, Foxborough to the west and Walpole and Norwood to the north. Houses and weather change slightly in each direction, but the questions about prep and timing stay the same.',
        'If you own property elsewhere in Massachusetts, the same four services are covered in other cities, each with a page of its own. Start with the estimate form and describe each building separately.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Center, Postwar Streets: Reading Your Own House',
      paragraphs: [
        'Start by guessing the era of your house. If it sits on or near North Main Street or Bay Road, it may be one of the older buildings in town, with plaster walls, wide trim and several generations of paint. If it is a cape, ranch or colonial on a residential street, it probably dates from the postwar growth that took Sharon from about 2,500 people in 1920 to about 10,000 in 1960 and about 17,400 by 2000.',
        'Era tells you what to expect: lead-safe rules for anything before 1978, plaster or drywall, and wood or vinyl siding. Share that on the estimate form and the quote will be more accurate. Photos of trim, ceilings and the north side of the house help even more.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Sharon Service Fits Which Problem',
      columns: ['Problem', 'Start with', 'Why'],
      rows: [
        ['Peeling trim on a shaded wall', 'Exterior painting', 'Moisture and prep decide the result.'],
        ['Dated but solid kitchen boxes', 'Cabinet refinishing', 'Keeps the layout and updates the finish.'],
        ['Cracked plaster in an older house', 'Interior painting', 'Repair comes before color.'],
        ['A shop that looks tired', 'Commercial painting', 'Scheduling around hours is the key.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Sharon',
      items: [
        { title: 'Winter, for indoor jobs', text: 'Interiors and cabinets. Plan exterior work.' },
        { title: 'Spring, wait for dry wood', text: 'Wait for dry wood, then start exteriors.' },
        { title: 'Summer, for outdoor jobs', text: 'Good exterior weather, with the occasional humid delay.' },
        { title: 'Fall, last exterior window', text: 'Last exterior window and holiday-ready interiors.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting services are offered in Sharon, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting, each with a page written for the town.',
    },
    {
      q: 'How do I request a painting estimate in Sharon?',
      a: 'Use the free estimate form on the site. Describe the job, mention the age of the building and add photos.',
    },
    {
      q: 'Is Sharon’s housing mostly old or new?',
      a: 'Mostly postwar. The population grew fast from the mid-1900s, so capes, ranches and colonials dominate, with a smaller older core near the center.',
    },
    {
      q: 'Does the weather around Lake Massapoag affect paint?',
      a: 'Humidity and shade do, especially on north walls and trim. Prep and drying time matter as much as the paint.',
    },
    {
      q: 'Can interior and exterior work be combined in Sharon?',
      a: 'Yes. Many owners do exteriors in warm months and interiors or cabinets in winter, and the estimate form lets you describe both.',
    },
  ],
  links: [
    { label: 'Interior painting in Sharon', href: '/sharon/interior-painting', note: 'Rooms, plaster and lead-safe prep.' },
    { label: 'Exterior painting in Sharon', href: '/sharon/exterior-painting', note: 'Damp, shade and siding.' },
    { label: 'Cabinet refinishing in Sharon', href: '/sharon/cabinet-refinishing', note: 'Kitchens that keep their layout.' },
    { label: 'Commercial painting in Sharon', href: '/sharon/commercial-painting', note: 'Shops, offices and community buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The form is the way to start.' },
  ],
};

export const sharonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const sharonHub: LocalPage = hub;
