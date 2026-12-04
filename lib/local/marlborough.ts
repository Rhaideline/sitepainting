import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * MARLBOROUGH, MA.
 *
 * Sources used:
 *  - Wikipedia, Marlborough, Massachusetts (geography: Lake Williams, Millham Reservoir,
 *    Fort Meadow Reservoir shared with Hudson, Assabet River in the northwest corner;
 *    I-495, US 20, Route 85, eastern end of I-290; Boyd shoe shops from 1836)
 *  - Marlborough Center Historic District and West Main Street Historic District,
 *    National Register listings (npgallery.nps.gov)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov), which lists
 *    Massachusetts as an EPA-authorized state program
 *  - Basic city data in lib/data.ts (typical home age 1970s-80s)
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The federal government banned lead-based paint for use in homes in 1978, and EPA says roughly three-quarters of U.S. homes built before 1978 still contain some.',
    'The RRP rule requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with employees trained in lead-safe work practices.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of the property.',
    'Massachusetts is one of the states EPA has authorized to run its own version of the program, so ask the contractor which certification covers the job.',
  ],
};

export const marlboroughProfile: CityProfile = {
  slug: 'marlborough',
  county: 'Middlesex County',
  zips: ['01752'],
  areas: [
    'Downtown / Marlborough Center',
    'West Main Street',
    'Lake Williams',
    'Fort Meadow Reservoir',
    'Millham Reservoir',
    'Assabet River corner (northwest)',
  ],
  housing:
    'Marlborough grew from a Boston Post Road stop into a shoe-manufacturing city after Samuel and Joseph Boyd opened their first shoe shop in 1836, so the center carries 19th-century commercial blocks and older frame houses. City data puts the typical home in the 1970s and 1980s, with colonials, capes, split-levels and contemporaries making up most of the suburban streets.',
  ground:
    'Three large water bodies sit inside the city limits: Lake Williams, Millham Reservoir and Fort Meadow Reservoir (shared with Hudson). The Assabet River crosses the northwest corner. Houses near the water see more humidity, shade and mildew on north-facing walls, while the winters bring regular freeze-thaw cycles.',
  landmarks: [
    'Lake Williams',
    'Millham Reservoir',
    'Fort Meadow Reservoir (shared with Hudson)',
    'Marlborough Center Historic District (National Register, 1998)',
    'West Main Street Historic District',
    'The bell tower at Route 85 and Main Street',
  ],
  roads: ['Interstate 495', 'Interstate 290 (eastern end)', 'U.S. Route 20', 'Route 85', 'Main Street'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'marlborough/interior-painting',
  title: 'Interior Painting in Marlborough, MA | Mass Painters Pro',
  description:
    'Interior painting for Marlborough, MA homes: 1970s and 80s colonials, older shoe-era houses, plaster and drywall repair, trim, and lead-safe prep.',
  h1: 'Interior Painting for Marlborough Homes',
  lede:
    'Walls, ceilings and trim in the capes, colonials and older frame houses that make up Marlborough, prepared for the way each one was built.',
  intro: [
    'Walk through enough Marlborough houses and a pattern shows up. City data puts the typical home in the 1970s and 1980s, so there are a great many colonials, capes and split-levels with drywall walls, builder-grade flat ceilings and hollow-core doors. Closer to Main Street and along West Main, the houses go back to the shoe-making era that began here in 1836, and their rooms tell a different story: plaster, wide casings, and many decades of paint layered on trim.',
    'This page is about the inside of those houses. It covers what each era needs before a roller touches the wall, which rooms in a Marlborough home tend to cause trouble, and what to ask whoever you hire. Exterior work, cabinets and commercial jobs are covered on their own pages, linked below.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Walls Behind the Same Front Door',
      paragraphs: [
        'A 1980s Marlborough colonial and a 19th-century house near the center look similar once the furniture is in. The walls are not similar at all. Drywall from the 1970s and 80s is usually flat, uniform and forgiving, and its problems are seams that show through thin paint, nail pops where framing dried, and patches that flash because the primer was skipped. Those are fixable with joint compound, spot primer and a second coat over the whole wall instead of just the repair.',
        'Plaster over lath, common in older houses near the center, behaves differently. It develops hairline map cracks, loose sections over lath that has let go, and ceilings that sag slightly where the keys holding the plaster have broken. A good painter treats these as repairs first: cutting out failed plaster, bridging cracks with fabric or mesh, and skim-coating where needed. Painting over them only hides a problem for one winter.',
        'The practical advice is to tell your painter early which kind of wall you have. If you are unsure, tap on it. A hollow, papery sound means drywall; a hard, dense sound usually means plaster.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rooms: What the EPA Lead Rule Says',
      intro:
        'A large share of Marlborough housing predates the 1978 ban on lead paint for homes, so the rule below matters for interior work too, especially sanding, scraping and window trim.',
      permit: LEAD_RRP,
    },
    {
      kind: 'cards',
      heading: 'Room by Room in a Typical Marlborough House',
      intro: 'Where the surprises tend to be, and how they usually get handled.',
      items: [
        {
          title: 'Kitchens and the cabinet wall',
          text: 'Grease film on walls and ceilings blocks paint from sticking. It has to be degreased and rinsed before primer, otherwise the new coat peels in sheets within a year.',
        },
        {
          title: 'Bathrooms with a weak fan',
          text: 'Older bathrooms often vent poorly. Mildew shows up on the ceiling first. Treating the stain, priming with a stain-blocking product and using a bath-rated finish keeps it from coming back.',
        },
        {
          title: 'Finished basements near the lakes',
          text: 'Houses close to Lake Williams, Millham Reservoir or Fort Meadow Reservoir can have damp lower levels. Paint will not fix moisture, so the source gets sorted out before any coating goes on.',
        },
        {
          title: 'Stairwells and tall entry walls',
          text: 'Two-story foyers in the colonials of the 1980s need scaffolding or a tall ladder system. It is the single biggest reason a painting quote for a colonial runs higher than for a ranch.',
        },
        {
          title: 'Ceilings with old textured finishes',
          text: 'Some homes from this era carry sprayed or stippled ceilings. They can be painted, but they soak up product and are hard to patch invisibly, so they are worth a conversation before work starts.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Occupied-House Painting Job Runs From Day One',
      intro: 'Most Marlborough homeowners stay in the house while the work goes on. This is the sequence that keeps that livable.',
      steps: [
        {
          title: 'Walk-through and sample patches',
          desc: 'Rooms are looked at in daylight and evening light. Sample patches go on the wall so you see the color next to your actual floors and furniture, not a card.',
        },
        {
          title: 'Protect and move',
          desc: 'Floors are covered with breathable drop cloths, outlets and fixtures are masked, and furniture is pushed to the room center rather than carried out.',
        },
        {
          title: 'Repair and sand',
          desc: 'Holes, cracks and dings get filled and sanded. In pre-1978 rooms, the lead-safe work practices described above control dust and cleanup.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Stains, bare patches and glossy old trim get primer. Skipping this step is why a new color can look blotchy.',
        },
        {
          title: 'Cut in, roll, and recoat',
          desc: 'Ceilings first, then walls, then trim. Two finish coats are standard for a real color change.',
        },
        {
          title: 'Final walk and touch-ups',
          desc: 'Tape comes off while the paint is still slightly soft so edges stay sharp, and you check each room before anything is signed off.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Marlborough Rooms',
      intro: 'The finish matters as much as the color, and the right one depends on the room.',
      columns: ['Room or surface', 'Common sheen', 'Why it fits'],
      rows: [
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Hides small wall flaws and gives a soft look in drywall rooms.'],
        ['Kitchens and baths', 'Satin', 'Wipes clean and resists moisture without looking glossy.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Takes scrubbing and shows off the profile of older millwork.'],
        ['Ceilings', 'Flat', 'Hides roller marks and light reflections, particularly in kitchens.'],
        ['Hallways with kids and pets', 'Scrubbable satin or washable matte', 'Handles scuffs near the front door and stair rail.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ask Before You Hire Someone for the Inside of Your House',
      intro: 'These questions separate a careful interior job from a fast one.',
      items: [
        'Is my house older than 1978, and if so how will lead-safe practices be handled during sanding or scraping?',
        'Will you repair cracks and nail pops before painting, or just paint over them?',
        'How many coats are included for the color I picked, and is primer part of the scope?',
        'Which rooms are being painted in what order, and where will furniture go?',
        'Does the scope include trim, doors and closets, or only walls?',
        'What happens if you find damp, mildew or a bad patch hidden behind a wall?',
        'How will you protect hardwood floors and carpet at doorways?',
        'Who is on site each day, and when does daily cleanup happen?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Marlborough Year',
      items: [
        {
          title: 'Heated-house months, January to March',
          text: 'Heated houses are dry, so paint cures well, and it is the slow season for many tradespeople. Ventilation is limited, so low-odor products are the sensible choice.',
        },
        {
          title: 'Thaw season, April',
          text: 'A good time to look at ceiling stains from a rough winter and fix the leak first. Then repaint.',
        },
        {
          title: 'Humid stretch, July and August near the lakes',
          text: 'Open windows help drying, but humidity near the lakes can slow cure time. Plan for longer recoat waits on muggy days.',
        },
        {
          title: 'Pre-holiday booking, October and November',
          text: 'Popular before the holidays. Booking early helps if you want rooms finished before guests arrive.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does painting inside a Marlborough house built in the 1970s need lead precautions?',
      a: 'Lead paint was banned for homes in 1978, so a house built in the 1970s may or may not have it, depending on the year and the paint used. If the work disturbs paint on a pre-1978 home, a certified firm should use lead-safe practices. Testing a small area is the way to know.',
    },
    {
      q: 'How do I tell if my walls are plaster or drywall?',
      a: 'Knock on them. Drywall sounds hollow and light, while plaster over lath feels dense and solid. Houses near Marlborough center that go back to the shoe era are likelier to have plaster, and 1970s and 80s subdivisions are nearly all drywall.',
    },
    {
      q: 'Why does my new paint look patchy where the walls were repaired?',
      a: 'Joint compound absorbs paint differently than the surrounding wall, which causes a dull spot called flashing. Priming the patch, and sometimes the whole wall, solves it.',
    },
    {
      q: 'Can you paint over wallpaper in an older home?',
      a: 'Sometimes, if it is tightly stuck and has a smooth surface. Usually removal is better, because seams and texture ghost through. The wall underneath has to be washed and primed afterward.',
    },
    {
      q: 'Is it OK to paint a damp basement near one of the lakes?',
      a: 'Not before finding the moisture source. Paint over active dampness blisters and peels. Once the cause is fixed and the wall is dry, a masonry-rated primer and coating can go on.',
    },
    {
      q: 'How many days should I plan for a few rooms?',
      a: 'It depends on size, repairs and the number of coats, so any firm answer should come after someone has seen the rooms. Ask for the schedule in writing with the estimate.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Marlborough',
      href: '/marlborough/exterior-painting',
      note: 'Siding, trim and the weather questions that come with lakeside lots.',
    },
    {
      label: 'Cabinet refinishing in Marlborough',
      href: '/marlborough/cabinet-refinishing',
      note: 'Often done in the same project as kitchen wall repainting.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what to expect when painting pre-1978 rooms.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and room details with the online form.',
    },
  ],
};

const exterior: LocalPage = {
  key: 'marlborough/exterior-painting',
  title: 'Exterior House Painting in Marlborough, MA',
  description:
    'Exterior painting for Marlborough, MA: lakeside humidity, freeze-thaw, siding and trim prep, and the season window for painting outside here.',
  h1: 'Exterior House Painting in Marlborough, Massachusetts',
  lede:
    'Siding, trim and doors prepared for lakeside humidity, winter freeze-thaw and the sun-baked south walls of Marlborough houses.',
  intro: [
    'Paint outside a house in Marlborough has to get through a long list of weather. Winters here bring repeated freezing and thawing, which pries at any gap in the film. Summers are humid, and three large water bodies sit inside the city limits: Lake Williams, Millham Reservoir and Fort Meadow Reservoir, the last shared with Hudson. Houses near that water often hold moisture longer on shaded walls, and mildew follows.',
    'The goal on an exterior job is not a nice-looking weekend. It is a coating that still has its seal in year seven. That depends far more on prep, drying conditions and the order of work than on the color on the can. This page walks through what that looks like for Marlborough houses, from the clapboard near Main Street to the vinyl-sided colonials built in the 1970s and 80s.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Painting Window Outdoors in Central Massachusetts',
      intro: 'Exterior coatings need dry surfaces and moderate temperatures. Here is how a Marlborough year breaks down.',
      items: [
        {
          title: 'Late April to mid-June',
          text: 'Wood has dried out from winter and the air is not yet muggy. Good for scraping and priming bare areas, which then have time to cure before summer.',
        },
        {
          title: 'High summer, with dew near the water',
          text: 'Workable, but morning dew on shaded walls near the lakes can delay starts. Direct sun on a south wall can flash-dry paint, so crews work around the sun.',
        },
        {
          title: 'September to mid-October',
          text: 'Often the best conditions of the year: lower humidity and cooler nights. Overnight lows still need watching as the weeks go by.',
        },
        {
          title: 'Cold months, planning only',
          text: 'Generally not for repainting, since most latex products have minimum application temperatures. Winter is better used to plan, pick colors and book spring dates.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Humidity, Shade and the Lakeside Mildew Problem',
      paragraphs: [
        'Mildew is not dirt. It is a living growth that feeds on the film and on dust, and it comes back through a new coat if it is not killed first. Houses within sight of Lake Williams, Millham Reservoir or Fort Meadow Reservoir tend to see it on north walls, under deep eaves and behind shrubs that block airflow.',
        'The fix runs in a set order. Wash with a cleaner that kills the growth, rinse, let the surface dry fully, then spot-prime and coat. Trimming back shrubs so the wall dries faster after rain does as much good as the paint itself.',
        'It also helps to look at where water is coming from before choosing a color. A downspout dumping against the foundation or a gutter overflowing onto the siding will blister paint on the same spot every year, whatever product goes on.',
      ],
    },
    {
      kind: 'compare',
      heading: 'What Each Siding Type in Town Needs Before Paint',
      intro: 'Marlborough has a mix of materials, and each one asks for different prep.',
      columns: ['Siding', 'Typical prep', 'Watch for'],
      rows: [
        [
          'Wood clapboard (older houses)',
          'Scrape loose paint, sand edges, prime bare wood, caulk joints, then two coats.',
          'Soft rot at the bottom courses and around windows. Rotted boards should be replaced, not painted.',
        ],
        [
          'Wood shingles or cedar',
          'Wash, let dry, prime or stain, and coat both faces where reachable.',
          'Cupped or split shingles that let water in behind.',
        ],
        [
          'Vinyl siding',
          'Wash only. Paint, if used at all, has to be a vinyl-safe color of similar or lighter shade.',
          'Dark colors on vinyl can warp it from absorbed heat.',
        ],
        [
          'Aluminum siding',
          'Remove chalking by washing, prime with a metal-bonding primer, then coat.',
          'Dents and chalk residue that stops paint from gripping.',
        ],
        [
          'Fiber cement and engineered wood',
          'Light wash, prime any cut edges, then coat.',
          'Edges and butt joints, where moisture first gets in.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'Prep Order on a Marlborough Exterior, Wall by Wall',
      steps: [
        {
          title: 'Look at the weak points first',
          desc: 'Window sills, corner boards, door thresholds and the bottom of the siding are where rot starts. They are checked before anyone talks about color.',
        },
        {
          title: 'Wash and kill growth',
          desc: 'Dirt, chalk and mildew come off so the primer can bond. The house then gets time to dry.',
        },
        {
          title: 'Scrape, sand and feather',
          desc: 'Failed paint is taken back to sound edges. On pre-1978 houses, this is where lead-safe practices apply.',
        },
        {
          title: 'Repair carpentry',
          desc: 'Soft boards are cut out and replaced, nail holes filled, and loose trim reset.',
        },
        {
          title: 'Prime bare spots and caulk',
          desc: 'Raw wood gets primer. Gaps between trim and siding get a flexible exterior caulk that moves with the seasons.',
        },
        {
          title: 'Two finish coats',
          desc: 'Applied when surface temperature, dew point and forecast all agree. The second coat is what gives the film its depth.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a New England House',
      items: [
        {
          title: 'Sun-facing walls take the film first',
          text: 'Direct sun cooks the film. Chalking and fading show here years before the shaded walls.',
        },
        {
          title: 'Horizontal surfaces',
          text: 'Window sills and porch rails hold water. Peeling starts at these spots and spreads up.',
        },
        {
          title: 'Garage doors and entry doors',
          text: 'They expand, contract and take the most touching. A flexible, high-quality door finish helps.',
        },
        {
          title: 'Under gutters',
          text: 'Overflow from clogged gutters streaks and blisters the wall below. Clean gutters protect fresh paint.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Anyone Puts a Ladder on Your Marlborough House',
      items: [
        'Has the contractor walked the whole exterior, including the north side and the back?',
        'Does the estimate list scraping, priming, caulking and coats as separate items?',
        'How will lead-safe practices be handled if the house was built before 1978?',
        'Which rotted boards are included, and what happens if more turn up?',
        'What are the minimum temperature and dry-time rules for the products?',
        'Is your house in a local historic district? Check with the city before choosing materials or colors.',
        'How are plants, windows and the driveway protected?',
        'Who decides when weather means a day is skipped?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Downtown Houses and the Historic Districts',
      paragraphs: [
        'Marlborough has a National Register district covering the civic and commercial center and a separate West Main Street Historic District to the west. National Register listing on its own does not restrict what an owner paints. The city also has a Historic District Commission set up under Chapter 40C of the Massachusetts General Laws, and a local district can review exterior changes visible from the street.',
        'If your property sits near Main Street or West Main Street, ask the city whether it falls in a locally regulated district before you commit to a color change or a different material. It is a short question that can save a repaint.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the best time of year to paint a house exterior in Marlborough?',
      a: 'Late spring and early fall usually give the best mix of dry surfaces, moderate temperatures and lower humidity. Summer works with good scheduling, while winter is generally off the table for latex products.',
    },
    {
      q: 'Why does the north side of my house near the lake keep turning green?',
      a: 'That is mildew, helped by shade and slow drying. Washing with a growth-killing cleaner, letting the wall dry, and trimming back shrubs reduce it. Painting over it without cleaning only buries it.',
    },
    {
      q: 'Can vinyl siding be painted?',
      a: 'It can, but only with a color similar to or lighter than the original. Dark colors absorb heat and can warp the panels. Many owners instead wash vinyl and paint only the trim.',
    },
    {
      q: 'How do I know if clapboard needs replacing and not just repainting?',
      a: 'Press a screwdriver into the board near the bottom or around windows. If it sinks in or feels spongy, the wood is rotted and should be replaced. Solid wood can be sanded and primed.',
    },
    {
      q: 'Is my Marlborough house inside a historic district?',
      a: 'Check with the city. The downtown National Register district and the West Main Street district are listed, but local review rules are separate. Owners near Main Street should ask before changing visible exterior colors or materials.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Marlborough',
      href: '/marlborough/interior-painting',
      note: 'Walls, plaster, drywall and trim inside the same houses.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How products compare for freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Hudson',
      href: '/hudson/exterior-painting',
      note: 'The neighbor across Fort Meadow Reservoir, with similar lakeside conditions.',
    },
    {
      label: 'Painting in Marlborough overview',
      href: '/marlborough',
      note: 'All four services and how they fit this city.',
    },
    {
      label: 'Free estimate form',
      href: '/contact',
      note: 'Describe the house and send photos.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'marlborough/cabinet-refinishing',
  title: 'Cabinet Refinishing in Marlborough, MA Kitchens',
  description:
    'Cabinet refinishing for Marlborough, MA kitchens: 1970s oak and 80s laminate, degreasing, finish choices, and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Marlborough, MA',
  lede:
    'New color and a hard finish on the cabinets already in your Marlborough kitchen, without gutting the room.',
  intro: [
    'The typical Marlborough home dates to the 1970s and 1980s, and so do many of its kitchens. That usually means solid oak or maple doors with heavy grain, thermofoil or laminate boxes, and brass hardware that has seen better days. The layouts are often sound, with a workable triangle and good bones, and the cabinets are the part that looks dated.',
    'Refinishing works when the boxes are solid and the layout is right. Plenty of Marlborough owners also find that a small change, like swapping brass pulls for modern ones and lightening the door color, makes the room feel years newer. It costs less than new cabinets and keeps the kitchen usable for most of the project. This page explains which kitchens suit it, how the work is done, and where replacement is the better choice.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Which Fits Your Kitchen',
      intro: 'Each route fits a different starting point.',
      columns: ['Option', 'Best when', 'Trade-off'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are sturdy and the layout works.', 'Does not change door style or the room layout.'],
        ['Reface (new doors, veneer boxes)', 'You want a new door style on the same boxes.', 'Costs more than refinishing and still keeps the old layout.'],
        ['Replace', 'Boxes are water-damaged, sagging or the layout is wrong.', 'Highest cost and longest disruption, with possible wall and flooring repairs.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a 1970s or 1980s Marlborough Kitchen',
      paragraphs: [
        'Solid oak doors from this period have deep, open grain. Paint over them without filling the grain and it telegraphs through as a texture. Some owners like that look; others fill the grain for a smooth finish. It is a decision worth making before the work begins.',
        'Laminate and thermofoil faces are a different story. Thermofoil can peel at corners and edges, and once it lifts it is hard to coat over. Laminate takes a bonding primer but the edges are the weak spot. A reputable refinisher will tell you if a door cannot be saved.',
        'The area around the sink and dishwasher gets special attention. Swollen particleboard there is a sign of past leaks, and swollen material does not recover. Replace those pieces, and refinish the rest.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Doors to Cured Finish',
      steps: [
        {
          title: 'Number and remove doors',
          desc: 'Doors and drawer fronts come off and are labeled so they return to the exact spot. Hinges and pulls come off with them.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Decades of cooking film are the main cause of peeling. A strong degreaser and a clean rinse come before any sanding.',
        },
        {
          title: 'Sand and fill',
          desc: 'Surfaces are scuffed for bond. Dings and, if chosen, grain are filled.',
        },
        {
          title: 'Bonding primer',
          desc: 'A primer made for slick or previously finished surfaces gives the topcoat something to grip.',
        },
        {
          title: 'Sprayed or brushed topcoats',
          desc: 'Thin, even coats with sanding between give a harder, smoother finish than a single heavy coat.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors rest until the finish hardens, then go back on with hinges adjusted so gaps are even. Gentle use for the first couple of weeks helps.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems We Look for Before Quoting a Kitchen',
      items: [
        {
          title: 'Warped doors',
          text: 'A door that will not sit flat will not hang right after painting. It is better to replace it than to fight it.',
        },
        {
          title: 'Greasy cabinets next to the range',
          text: 'The cabinets above and beside the stove carry the thickest film. They need extra cleaning cycles.',
        },
        {
          title: 'Loose or stripped hinge holes',
          text: 'Old screws strip out of particleboard. The holes are repaired before the doors go back on.',
        },
        {
          title: 'Mismatched wood tones',
          text: 'Cabinets in older kitchens were often replaced piecemeal. Paint evens out the mismatch, which stain cannot.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Anyone Quoting Your Cabinets',
      items: [
        'Are doors sprayed or brushed, and where does the work happen: on site or in a shop?',
        'What primer and topcoat system is being used, and why?',
        'How is the oak grain handled: filled or left visible?',
        'What happens to the kitchen during the job: is there a usable sink and fridge?',
        'Are new hinges and pulls part of the scope, or reused?',
        'How are the boxes protected from overspray and dust?',
        'How long before the finish is hard enough for normal use?',
        'What is covered if the finish chips in the first year?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Kitchen Work Through the Year',
      items: [
        {
          title: 'Dry heated weeks, midwinter',
          text: 'Heated houses are dry and steady, which suits curing. Closed windows mean low-odor finishes are the sensible pick.',
        },
        {
          title: 'Early spring before cookouts',
          text: 'Good for finishing before summer entertaining. Humidity is still moderate.',
        },
        {
          title: 'Muggy afternoons slow the cure',
          text: 'Muggy air slows cure on waterborne coatings. Air conditioning helps keep the room stable.',
        },
        {
          title: 'The Thanksgiving rush',
          text: 'The most requested slot. Booking weeks ahead is wise if you want a finished kitchen by Thanksgiving.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I paint my oak kitchen cabinets from the 1980s?',
      a: 'Yes. Oak takes paint well with proper degreasing, sanding and a bonding primer. The open grain will show unless it is filled, so decide whether you want that texture.',
    },
    {
      q: 'Will paint peel off cabinets near the stove?',
      a: 'Only if grease was left on the surface. Thorough degreasing before sanding is the most important step, and the area by the range needs the most attention.',
    },
    {
      q: 'Can thermofoil cabinet doors be refinished?',
      a: 'Sometimes. If the foil is tight and unbroken, a bonding primer can work. If it is peeling or bubbled, the doors are usually replaced.',
    },
    {
      q: 'Do I need to move out of my Marlborough kitchen during refinishing?',
      a: 'Not normally. Doors are removed and finished off the boxes, and the kitchen stays partly usable. Expect some days without cabinet doors and a few weeks of careful use afterward.',
    },
    {
      q: 'When is replacing cabinets smarter than refinishing?',
      a: 'When the boxes are water-damaged, sagging or structurally unsound, or when you want to change the layout. Refinishing is about color and finish, not structure.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the decision.',
    },
    {
      label: 'Interior painting in Marlborough',
      href: '/marlborough/interior-painting',
      note: 'Repainting kitchen walls and trim to match the new cabinets.',
    },
    {
      label: 'Cabinet refinishing in Framingham',
      href: '/framingham/cabinet-refinishing',
      note: 'The larger neighbor to the east, with similar mid-century kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of the kitchen and a rough room size.',
    },
  ],
};

const commercial: LocalPage = {
  key: 'marlborough/commercial-painting',
  title: 'Commercial Painting in Marlborough, MA Businesses',
  description:
    'Commercial painting for Marlborough, MA: downtown storefronts, offices and industrial space near I-495, scheduled around tenants, staff and customers.',
  h1: 'Commercial Painting for Marlborough Businesses',
  lede:
    'Storefronts on Main Street, offices and warehouses along the highways, painted around the people who use the building.',
  intro: [
    'Marlborough has a commercial map that is easy to read. The older core runs along Main Street, where 19th-century brick and frame blocks from the shoe-making years now hold shops, restaurants and offices. The city is also crossed by Interstate 495, U.S. Route 20 and Route 85, and the eastern end of Interstate 290 is here, so offices, light industrial space and service buildings cluster near those roads.',
    'A painting job in each kind of building is a different project. A storefront has to be done without losing customers. An office has to be finished before Monday. A warehouse needs coatings that stand up to forklifts. This page covers how that scheduling and surface choice works, and what a property manager or owner should ask for.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Painting Job Around an Open Business',
      intro: 'The paint is the easy part. Keeping the business running is the real assignment.',
      steps: [
        {
          title: 'Site visit during business hours',
          desc: 'Seeing the space while people are working shows traffic patterns, noise limits and where staff cannot be disturbed.',
        },
        {
          title: 'Choose the work window',
          desc: 'Nights, weekends and slow days are the usual choices. Retail may prefer early mornings; offices often prefer weekends.',
        },
        {
          title: 'Zone the space',
          desc: 'Work moves section by section so part of the building stays usable, with clear signage and taped-off walkways.',
        },
        {
          title: 'Select low-odor products',
          desc: 'Low-VOC coatings let people return to the space sooner and reduce complaints from tenants and customers.',
        },
        {
          title: 'Protect inventory and equipment',
          desc: 'Shelves, counters, desks and machinery are covered or moved before surfaces are touched.',
        },
        {
          title: 'Close out with a punch list',
          desc: 'A final walk with the manager catches missed spots before the crew leaves.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find in Marlborough',
      items: [
        {
          title: 'Brick and frame blocks on Main Street',
          text: 'Older storefronts mix masonry, wood trim and cornices. Painting brick needs breathable coatings, and wood trim needs rot repair first.',
        },
        {
          title: 'Office buildings near the highways',
          text: 'Large corridors, lobbies and stairwells with long runs of drywall. Efficient scheduling matters more than detail work.',
        },
        {
          title: 'Block-wall warehouses and service bays',
          text: 'Block walls, steel beams and floors that take hard use. Coatings are picked for abrasion and cleanability.',
        },
        {
          title: 'Marlborough dining rooms and back-of-house kitchens',
          text: 'Kitchens need washable, moisture-resistant finishes. Dining rooms are often done overnight between service days.',
        },
        {
          title: 'Medical and service offices',
          text: 'Quiet hours, clean air and fast turnaround. Corridors and exam rooms are typically phased.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Surface and Use',
      columns: ['Surface', 'Typical choice', 'Why'],
      rows: [
        ['Office walls and corridors', 'Washable matte or eggshell', 'Handles scuffs from carts and bags without glare.'],
        ['Restrooms and kitchens', 'Satin or semi-gloss, moisture-resistant', 'Resists humidity and wipes clean.'],
        ['Block walls in warehouses', 'Block filler plus durable wall coating', 'Fills the porous surface and gives a cleanable finish.'],
        ['Metal doors and rails', 'Direct-to-metal or primed enamel', 'Resists rust and wear at touch points.'],
        ['Exterior storefront trim', 'Exterior-grade enamel', 'Holds up to weather and frequent cleaning.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Occupied-Space Work Is Mostly Logistics',
      paragraphs: [
        'On a commercial job, the crew size and speed matter, but sequencing matters more. Moving a reception desk, covering server racks or lifting a display wall takes planning that has nothing to do with the paint. The best way to keep a building running is to decide in advance who moves what and when.',
        'Fume and noise matter too. Sanding and spraying are scheduled when the fewest people are present, and ventilation is arranged so smells do not spread into neighboring suites. Where a building has multiple tenants, the manager should tell neighbors about the schedule.',
        'Marlborough owners often manage several kinds of space at once. A shared plan covering the main floor, back office and exterior can save repeated disruption compared with several small projects spread across a year.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Ask For',
      items: [
        'A written schedule showing which areas are worked on, and when.',
        'The product list with low-VOC and cure information.',
        'How walkways, entrances and emergency exits stay clear.',
        'How furniture, merchandise and equipment are protected or moved.',
        'Who provides access after hours, and how it is secured.',
        'How waste, rags and leftover paint are handled.',
        'Whether the building was built before 1978, and how lead-safe practices apply if so.',
        'What the process is if tenants or customers raise a complaint mid-job.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month for a Commercial Project',
      items: [
        {
          title: 'January to March',
          text: 'Interior work moves well when buildings are heated and many businesses are quieter after the holidays.',
        },
        {
          title: 'April to June',
          text: 'The start of the exterior season for storefronts, trim and railings.',
        },
        {
          title: 'July to September',
          text: 'Good for exterior jobs and for warehouse work with the doors open for ventilation.',
        },
        {
          title: 'October to December',
          text: 'Retail owners often avoid it. Offices may finish projects before year-end.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Marlborough restaurant be repainted without closing for days?',
      a: 'Often, yes. Work can be done overnight or on a closed day, section by section. Kitchens are the hardest because they need washable finishes and cure time, so those are planned most carefully.',
    },
    {
      q: 'How do you paint an office without stopping the workday?',
      a: 'By working after hours or in zones. A weekend push for open areas and phased work for private offices is common. Low-odor products help staff return the next morning.',
    },
    {
      q: 'What kind of paint suits a warehouse with block walls?',
      a: 'Block is porous, so it usually gets a block filler first and then a tough, washable coating. Floors and lower walls take the most abuse and may need a harder finish.',
    },
    {
      q: 'Does a downtown storefront need special approval to repaint?',
      a: 'It might. Downtown Marlborough has a National Register district and the city has a Historic District Commission under state law. Ask the city whether your address is in a locally regulated district before changing visible colors.',
    },
    {
      q: 'Who is responsible for lead-safe work in a pre-1978 commercial building?',
      a: 'The EPA rule applies to homes, childcare facilities and preschools built before 1978, so a typical office is not covered by it. A daycare or residential units above a shop could be. Confirm what applies to your building before work.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and coatings in more depth.',
    },
    {
      label: 'Commercial painting in Framingham',
      href: '/framingham/commercial-painting',
      note: 'The next big commercial center east of Marlborough.',
    },
    {
      label: 'Exterior painting in Marlborough',
      href: '/marlborough/exterior-painting',
      note: 'Storefront trim and exterior surfaces in more detail.',
    },
    {
      label: 'Ask for a commercial estimate',
      href: '/contact',
      note: 'Describe the building, hours and timeline.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'marlborough',
  title: 'Painting Contractor in Marlborough, MA',
  description:
    'Painting in Marlborough, MA: interior, exterior, cabinet refinishing and commercial work, shaped by the lakes, Main Street and 1970s-80s housing.',
  h1: 'Painting in Marlborough, Massachusetts',
  lede:
    'A city guide to painting in Marlborough: what the housing, the lakes and the highways mean for each of the four services.',
  intro: [
    'Marlborough sits in Middlesex County along Interstate 495, with U.S. Route 20 and Route 85 running through it and the eastern end of Interstate 290 inside its borders. It started as a stop on the Boston Post Road and became a shoe-manufacturing city after 1836. Today it is a mix of an older center, lakeside neighborhoods, and suburban streets mostly built in the 1970s and 1980s.',
    'That mix shapes every painting decision. This page gives the overview, then points to a separate page for each service. Mass Painters Pro takes requests through the online form, so you can describe the project and ask for a free estimate without back-and-forth. Marlborough is also within easy reach of Hudson, Framingham and Sudbury, so you will see links to those neighbors where their conditions differ.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Four Different Marlborough Questions',
      intro: 'Each service has its own page. These are the short versions.',
      items: [
        {
          title: 'Marlborough rooms, ceilings and woodwork',
          text: 'Drywall in the 1970s and 80s colonials, plaster near the center, and lead-safe prep in older rooms. See interior painting.',
        },
        {
          title: 'Marlborough siding, sills and doors',
          text: 'Lakeside humidity, freeze-thaw winters, and siding that ranges from clapboard to vinyl. See exterior painting.',
        },
        {
          title: 'Oak and laminate doors',
          text: 'Oak and laminate from the same era, refinished instead of replaced when the boxes are sound. See cabinet refinishing.',
        },
        {
          title: 'Shops, offices and warehouses',
          text: 'Main Street blocks, highway offices and warehouses, scheduled around the business. See commercial painting.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A City Built Around Water and Roads',
      paragraphs: [
        'Three big water bodies lie within the city: Lake Williams, Millham Reservoir and Fort Meadow Reservoir, which Marlborough shares with Hudson. The Assabet River crosses the northwest corner. For a painter, water means humidity, shaded walls that stay damp, and mildew on exterior surfaces.',
        'Roads shape the other half. Interstate 495 and U.S. Route 20 bring commercial and office buildings, while Route 85 passes the bell tower at Main Street. Older residential streets sit around the center, and newer subdivisions fill the spaces between.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Things Worth Knowing About Your Property First',
      intro: 'A few facts about the building change what any painting estimate should include.',
      items: [
        'The year the building went up. Pre-1978 construction brings lead-safe rules into play, covered on the interior painting page.',
        'Whether it stands near Lake Williams, Millham Reservoir or Fort Meadow Reservoir, where damp air and shade call for extra cleaning before coats.',
        'Whether the address is close to Main Street or West Main Street, where historic district questions can come up for visible exterior changes.',
        'What the walls are made of: drywall from the suburban years, or plaster in older houses.',
        'Whether the work needs to happen while people are living in or working in the space.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Marlborough Project Moves From Question to Finished Work',
      steps: [
        {
          title: 'Describe the job in the form',
          desc: 'Rooms, exterior sides, kitchen size or building type, plus a few photos, is enough to start.',
        },
        {
          title: 'On-site look',
          desc: 'Someone sees the surfaces, checks for damage and asks about timing before an estimate is written.',
        },
        {
          title: 'Written scope',
          desc: 'The estimate should list prep, products, coats and what is not included.',
        },
        {
          title: 'Schedule around weather and people',
          desc: 'Exterior work follows dry weather; interior and commercial work follows your calendar.',
        },
        {
          title: 'Walkthrough at the end',
          desc: 'You check the work together and note any touch-ups.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Fits Which Marlborough Property',
      columns: ['Property', 'Likely first service', 'Often paired with'],
      rows: [
        ['1980s colonial', 'Interior painting', 'Cabinet refinishing'],
        ['Lakeside house with mildew', 'Exterior painting', 'Gutter and shrub clearing first'],
        ['Older house near Main Street', 'Exterior painting', 'Interior plaster repair and paint'],
        ['Main Street shop or restaurant', 'Commercial painting', 'Exterior trim'],
        ['Highway-area office', 'Commercial painting', 'Lobby and corridor refresh'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Marlborough Through Its Building Ages',
      paragraphs: [
        'The oldest layer is the center. Marlborough was incorporated in the 1600s and grew as a rest stop on the Boston Post Road, and George Washington is recorded as having visited the Williams Tavern soon after his inauguration in 1789. When the Boyd brothers opened their shoe shop in 1836, factories and worker housing followed, and a good number of those frame houses and brick blocks still stand near Main Street and West Main Street.',
        'The second layer is the suburban one. City data puts the typical house in the 1970s and 1980s, which means colonials, capes and split-levels with vinyl or wood siding, drywall interiors and kitchens from the same decade. These make up most of the requests a painter sees here, and they tend to need the same few things: wall repair, fresh trim, and cabinets that look tired.',
        'The third layer is commercial: offices, light industrial buildings and service space near the highways. Each layer has its own painting problems, which is why this site gives each service its own page instead of one general description.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Marlborough Painting Calendar',
      items: [
        { title: 'Cold-season indoor months', text: 'Interior rooms, cabinets and commercial indoor projects.' },
        { title: 'Spring exterior start', text: 'Exterior scraping, priming and the first painting days.' },
        { title: 'Summer outdoor stretch', text: 'Exterior work with attention to morning dew near the water.' },
        { title: 'Autumn second window', text: 'A second exterior window, then a push on interior projects before the holidays.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What does painting cost in Marlborough?',
      a: 'It depends on size, surfaces, repairs and the number of coats, so a fair figure only comes after someone has seen the property. The free estimate form is the way to start.',
    },
    {
      q: 'Which Marlborough neighborhoods are the oldest?',
      a: 'The center around Main Street and the West Main Street area hold the oldest buildings, with both listed as historic districts. Much of the rest of the city is later suburban housing.',
    },
    {
      q: 'Which should come first at my Marlborough property, interior or exterior painting?',
      a: 'Exterior work depends on the weather, so it usually takes priority from late spring to early fall. Interior projects fill the colder months.',
    },
    {
      q: 'How do I request an estimate for my Marlborough property?',
      a: 'Use the online form on the site. Describe the work, the age of the building and any known problems, and attach photos if you can.',
    },
    {
      q: 'Does living near Lake Williams or Fort Meadow Reservoir change how a house should be painted?',
      a: 'It can. Higher humidity and shade mean more mildew, so cleaning and drying matter more before coating. Details are on the exterior painting page.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Marlborough',
      href: '/marlborough/interior-painting',
      note: 'Plaster, drywall, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Marlborough',
      href: '/marlborough/exterior-painting',
      note: 'Lakeside humidity and the outdoor season.',
    },
    {
      label: 'Cabinet refinishing in Marlborough',
      href: '/marlborough/cabinet-refinishing',
      note: 'Oak and laminate kitchens from the 70s and 80s.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'Main Street shops, offices and warehouses.',
    },
    {
      label: 'Painting in Framingham',
      href: '/framingham',
      note: 'The neighbor to the east.',
    },
  ],
};

export const marlboroughPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const marlboroughHub: LocalPage = hub;
