import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LITTLETON, MA — research notes.
 *
 * Sources actually opened for this file:
 *  - Wikipedia: Littleton, Massachusetts (settled 1686, incorporated 1715, ZIP 01460,
 *    about 17.6 sq mi with roughly 5% water, 10,141 people in 2020; Littleton Common,
 *    the Depot, Liberty Square; Lake Nagog, Fort Pond, Long Lake, Spectacle Pond,
 *    Mill Pond (Lake Warren); Fort Pond Hill and Newtown Hill; I-495, Routes 2, 2A,
 *    110 and 119; Littleton/Route 495 MBTA station on the Fitchburg Line; Conant
 *    Houghton mill 1880; New England Vinegar Works and the Veryfine brand; Digital
 *    Equipment Corporation arriving in the 1970s and IBM buying the King Street
 *    facility in 2007; Houghton Memorial Building 1894-95; Warren's Grist Mill from
 *    1750; Long Store and Fox Tavern, both about 1700)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead), page dated
 *    November 12, 2026.
 * The town website and mass.gov could not be read (mass.gov returned 403), so no
 * local board rule, no historic district rule and no state lead-law statement is quoted.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, Renovation, Repair and Painting Program',
  rules: [
    'EPA says anyone paid to disturb paint in housing and child-occupied facilities built before 1978 must be certified in lead-safe work practices.',
    'The page states that this includes all firms, even sole proprietorships.',
    'In general the rule does not cover homeowners doing projects in their own pre-1978 homes, though EPA recommends that homeowners hire a lead-safe certified contractor.',
    'The homeowner exception does not apply if you rent all or part of the home, or if you buy, renovate and sell homes for profit.',
    'EPA lists Massachusetts among the states authorized to operate their own programs, so ask any painter how the state program applies to your job.',
  ],
};

const EPA_KITCHEN: PermitFact = {
  authority: 'U.S. EPA RRP Program: older kitchens',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP rule and paid work on painted surfaces',
  rules: [
    'The federal rule is aimed at paid work that disturbs painted surfaces, and sanding old cabinet doors and frames is exactly that kind of work.',
    'The cutoff is 1978, the year EPA says the federal government banned lead-based paint for use in homes, childcare facilities and preschools.',
    'A one-person painting business is covered the same as a large firm, according to the page.',
    'An owner refinishing cabinets in their own pre-1978 kitchen is generally outside the rule; a landlord with a rental unit is not.',
  ],
};

const EPA_COMMERCIAL: PermitFact = {
  authority: 'U.S. EPA RRP Program: child-occupied facilities and rentals',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP rule for child-occupied facilities',
  rules: [
    'The rule reaches child-occupied facilities, not only houses: EPA says renovations in such buildings constructed before 1978 must be performed by lead-safe certified firms.',
    'Property managers who rent out pre-1978 housing must become lead-safe certified firms before disturbing paint.',
    'A commercial space that has never held housing or a childcare operation is not what this page is written about, so confirm the building’s history and use before assuming either way.',
    'Massachusetts is on EPA’s list of states with their own authorized program, so a state requirement may sit on top of the federal one.',
  ],
};

export const littletonProfile: CityProfile = {
  slug: 'littleton',
  county: 'Middlesex County',
  zips: ['01460'],
  areas: ['Littleton Common', 'The Depot (Littleton Depot)', 'Liberty Square', 'The Mill Pond (Lake Warren) area', 'Long Lake', 'Spectacle Pond', 'The King Street office district'],
  housing:
    'Settled in 1686 and incorporated in 1715, Littleton carries a very wide range of build dates. Taverns such as the Long Store on Great Road and the Fox Tavern on Foster Street date to about 1700, a mill built by Conant Houghton went up in 1880, and the arrival of Digital Equipment Corporation in the 1970s (later Hewlett-Packard, then IBM from 2007 at the King Street facility) brought office employment and later housing growth. The town’s listed average house age is the 1960s to 1990s, with colonials, capes, contemporaries and farmhouses.',
  ground:
    'Littleton covers about 17.6 square miles, roughly 5% of it water. Lake Nagog, Fort Pond, Long Lake, Spectacle Pond and Mill Pond (also called Lake Warren) are among the named waters, and Fort Pond Hill and Newtown Hill rise above the village centers. Elevation in the infobox is about 230 feet. Littleton is inland, so exterior paint here deals with pond-side dampness, shade under tall trees, freeze-thaw and sun, not salt spray.',
  landmarks: [
    'Littleton Common and the Houghton Memorial Building (1894-95)',
    'Warren’s Grist Mill (construction began in 1750)',
    'Long Store, Great Road (about 1700)',
    'Fox Tavern, Foster Street (about 1700)',
    'Lake Nagog, Fort Pond, Long Lake, Spectacle Pond and Mill Pond',
    'Fort Pond Hill and Newtown Hill',
    'Littleton/Route 495 MBTA station on the Fitchburg Line',
    'Reuben Hoar Library, Shattuck Street',
  ],
  roads: ['Interstate 495', 'Route 2', 'Route 2A', 'Route 110', 'Route 119 (Great Road)', 'King Street', 'Foster Street', 'Shattuck Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'littleton/interior-painting',
  title: 'Interior Painting in Littleton, MA: Old & New Homes',
  description:
    'Interior painting in Littleton, MA: 1700s farmhouses, 1970s colonials and newer builds, trim and plaster prep, plus lead-safe questions for old rooms.',
  h1: 'Interior Painting in Littleton, Massachusetts',
  lede:
    'Walls, ceilings and woodwork painted for a town where a 1700 tavern and a 1990s colonial share the same zip code.',
  intro: [
    'Littleton was settled in 1686 and incorporated in 1715, and the houses show it. The Long Store on Great Road and the Fox Tavern on Foster Street both date to about 1700, while a good share of the rest of town went up in the decades after Digital Equipment Corporation opened its King Street operations in the 1970s. Very few towns put that many build eras inside 17.6 square miles, and an interior paint job has to start by knowing which era your rooms belong to.',
    'This page is about the inside of the house only. It covers how the age of your walls changes the preparation, which spaces fail first, what the pre-1978 lead rule means for paid work, and what to settle before furniture moves. For exteriors, cabinets or commercial space, the links further down lead to separate Littleton pages.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Walls Under One Town Name',
      paragraphs: [
        'The oldest Littleton houses, the farmhouses and tavern-era buildings near Great Road and Foster Street, usually have plaster, wide-board floors and woodwork that has been painted a dozen times. Those rooms are rarely square. Ceilings sag a little, door frames lean, and a straight edge laid on a wall will rock. Painting them well means accepting the geometry and making the cut lines look intentional.',
        'The middle group, houses from the mid-century through the 1980s, mixes plaster with early drywall. A ranch or cape from the 1950s or 1960s may have plaster in the living room and drywall in an addition, and the two take paint differently. Plaster is hard and slightly absorbent; paper-faced drywall can raise its nap if the first coat is too wet. Primer choice is the difference.',
        'Newer homes, including the colonials and contemporaries in subdivisions off the main roads, have drywall with long, flat runs and tall rooms. Here the work is less about repair and more about lighting. Big walls and builder-grade flat paint show every roller lap and every taped seam, so sheen and technique decide the result.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Walking a Littleton Room Before Anyone Opens a Can',
      intro: 'A short inspection pattern that works in a 1740 front parlor and a 1995 family room alike.',
      steps: [
        {
          title: 'Date the house, then date the room',
          desc: 'Ask when the house was built and whether this room was added later. An addition from the 1980s can sit behind a wall from 1900, and the two need different prep.',
        },
        {
          title: 'Sweep a flashlight along the wall',
          desc: 'Hold it nearly flat. Shadows reveal old patches, nail pops, ridges from wallpaper seams and the waves of hand-troweled plaster.',
        },
        {
          title: 'Press, tap and look for movement',
          desc: 'Hollow-sounding plaster is detached from its lath. It gets secured or replaced before color, since paint will not hold a surface that is coming off the wall.',
        },
        {
          title: 'Test the gloss on woodwork',
          desc: 'Old oil enamel on trim gets scuff-sanded and primed with a bonding product. Skipping that step is why new paint on old casings chips at the corners.',
        },
        {
          title: 'Mask in the right order',
          desc: 'Floors and furniture first, then hardware off the doors, then tape only where it will be pulled within a day.',
        },
        {
          title: 'Judge the color at two times of day',
          desc: 'Brush a sample on two walls. North light in a Littleton farmhouse looks cooler than the same wall under afternoon sun.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Paint That Predates 1978',
      intro:
        'In a town with this much housing built before the cutoff, the federal rule comes up on interior jobs more often than people expect.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Where Littleton Interiors Wear Out First',
      intro: 'Places to check before collecting estimates.',
      items: [
        {
          title: 'Lake-house dampness at floor level',
          text: 'Homes close to Long Lake, Spectacle Pond or the Mill Pond area can hold dampness in lower rooms. Find the moisture source before covering a stain, or it returns through the new coat.',
        },
        {
          title: 'Stair halls in tall colonials',
          text: 'Two-story stair walls are hard to reach and hard to touch up. They also collect the most scuffs. Plan for scaffolding or a tall ladder setup in the estimate.',
        },
        {
          title: 'Window casings with decades of buildup',
          text: 'Sashes painted shut and casings with softened profiles are the typical sign of paint layers piled on paint layers.',
        },
        {
          title: 'Mudrooms and back entries',
          text: 'Cold-weather boots, wet coats and dog traffic make the entry the hardest-working room in a New England house. Scrubbable satin earns its place there.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Sheen to the Room Instead of the Catalog',
      columns: ['Space', 'Sheen to consider', 'Why it fits', 'Caution'],
      rows: [
        ['Plaster parlors and dens', 'Matte or eggshell', 'Softens uneven troweling and hides small waves.', 'Flat finishes mark easily near chairs and light switches.'],
        ['Open family rooms with tall walls', 'Eggshell', 'Wide walls need a finish that hides roller laps in raking light.', 'Satin on large flat drywall shows every seam.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipeable and moisture tolerant.', 'Peels if put over grease or soap film.'],
        ['Doors, casings, stair rails', 'Semi-gloss or satin enamel', 'Holds a clean edge and handles hands.', 'Old oil gloss needs a bonding primer first.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Settle These Before the Drop Cloths Come Out',
      items: [
        'Do you know the year the house, and the room, were built?',
        'Does the room hold lead-era paint, and does anyone under six or anyone pregnant live in it?',
        'Which cracks should be filled and which are better left as character in an old wall?',
        'Are there stains from a leak that has been fixed, and was the leak actually fixed?',
        'Have you looked at two sample colors at morning and evening?',
        'Where will furniture, rugs and artwork go while the room is empty?',
        'Is the ceiling being painted as well, and does it have a texture that needs matching?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Indoor Work Around the Littleton Calendar',
      items: [
        { title: 'Windows-shut months in Littleton', text: 'Choose low-odor products and plan airflow. Dry heated air speeds drying, so brush marks set faster than in humid months.' },
        { title: 'Mud season weeks', text: 'Tracked-in grit and damp boots make entry rooms a poor choice for painting until the ground firms up.' },
        { title: 'Muggy weeks by the ponds', text: 'Rooms without air conditioning near the ponds dry slowly. Leave extra time between coats.' },
        { title: 'Early fall before the holidays', text: 'Dry, open-window days suit trim and doors, and rooms are finished before guests arrive.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'I live in a Littleton house from the 1700s. Can its plaster simply be painted?',
      a: 'Sound plaster takes paint well. What matters is whether it is bonded to the lath and free of active cracks. A careful painter will press and tap the walls, secure or patch loose spots and prime the repairs, then paint. Expect the finish to look like old plaster, not a flat modern wall.',
    },
    {
      q: 'Does the lead rule apply to my Littleton home if I paint it myself?',
      a: 'EPA says the rule generally does not apply to homeowners doing their own work in their own pre-1978 home, but it recommends hiring a lead-safe certified contractor. It does apply to paid work, and the exception is lost if you rent the home out. Read the EPA page for the details.',
    },
    {
      q: 'Why does paint peel in my basement-level rooms near the pond?',
      a: 'Usually moisture is coming through the wall or slab. Paint cannot fix that. Find the source, whether it is grading, gutters or a crack, and let the surface dry before priming with something made for damp masonry or drywall.',
    },
    {
      q: 'How do painters cope with Littleton’s tall stair halls?',
      a: 'With planning. The work uses extension ladders with levelers, planks or scaffold towers, and the painter decides beforehand how to reach every wall without scraping the handrail. Ask how access will be handled when you collect bids.',
    },
    {
      q: 'Can old painted casings in a Littleton colonial be saved instead of replaced?',
      a: 'Most of the time, yes. Scraping or stripping heavy buildup to sound wood brings back crisp edges, and primer plus two coats of enamel finish it. Replacement is usually only needed where the wood has rotted.',
    },
  ],
  links: [
    { label: 'Exterior painting in Littleton', href: '/littleton/exterior-painting', note: 'The outside of the same older houses, from clapboard to trim.' },
    { label: 'Cabinet refinishing in Littleton', href: '/littleton/cabinet-refinishing', note: 'For kitchens that are getting new wall color too.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading on pre-1978 paint.' },
    { label: 'Interior painting in nearby Sudbury', href: '/sudbury/interior-painting', note: 'A neighboring town with its own mix of older homes.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Send room details through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'littleton/exterior-painting',
  title: 'Exterior House Painting in Littleton, MA: Ponds & Trees',
  description:
    'Exterior painting in Littleton, MA: pond-side dampness, shaded siding, freeze-thaw, clapboard and trim prep, and the season windows that hold paint.',
  h1: 'Exterior House Painting for Littleton Homes',
  lede:
    'Siding, trim and doors painted for a town of ponds, hills and big trees, where shade and moisture decide how long a coat lasts.',
  intro: [
    'Water covers about 5% of Littleton, and the named ponds are all close to where people live: Lake Nagog, Fort Pond, Long Lake, Spectacle Pond and Mill Pond, which is also called Lake Warren. Add Fort Pond Hill and Newtown Hill, and a house here can sit low and damp or high and exposed within a mile of its neighbor. Paint on the outside of a house fails because of the conditions in which it dries and lives, and Littleton offers several.',
    'Littleton is inland, so salt spray is not the issue. Moisture, shade, freeze-thaw and summer sun are. This page covers exterior work only: how surfaces fail, what prep is worth paying for, when the weather helps and what to ask before a crew starts scraping.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Paint Fails Outside in Littleton',
      intro: 'Look at your own house for these patterns before talking to anyone.',
      items: [
        {
          title: 'Blistering on the north wall',
          text: 'Walls that rarely see sun hold rain and dew for days. Paint applied over damp wood lifts in blisters, often within a couple of seasons.',
        },
        {
          title: 'Peeling at the bottom of the siding',
          text: 'The first foot above grade takes splashback, snow piles and lawn-sprinkler spray. Bare wood shows there first.',
        },
        {
          title: 'Cracked caulk at windows and corners',
          text: 'Wide temperature swings pull joints open. Water follows into the trim and paint fails from behind.',
        },
        {
          title: 'Mildew under the tree canopy',
          text: 'Wooded lots near the ponds grow green and black film on siding. It must be washed off before painting, or it grows through the new coat.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a House on Newtown Hill Ages Differently Than One on the Water',
      paragraphs: [
        'Elevation and openness change the weather a house sees. Up on the hills, wind dries siding faster after rain but also drives it hard against south and west walls. Sun and ultraviolet light fade dark colors and chalk oil-based finishes. On those walls the first failures are fading and hairline cracking in the film.',
        'Down near Long Lake, Spectacle Pond or Mill Pond, the air is slower and wetter, shade lasts longer and morning fog is common. Siding there stays damp, trim near grade is exposed to constant moisture and mildew becomes routine. The same paint on the same house type can have a seven-year life on one lot and a twelve-year life on the other.',
        'The practical consequence is that a Littleton painter should look at orientation and tree cover, not just the siding. Cutting back a branch or trimming a hedge away from a wall can add more years than switching products.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Season Windows for Painting Outside in Littleton',
      intro: 'Paint needs dry surfaces and temperatures that hold through the night.',
      items: [
        { title: 'After mud season ends', text: 'Ground and wood are still drying from winter. Good for washing and scraping; wait for several dry days before coating north walls.' },
        { title: 'The long days of June', text: 'Often the most dependable stretch: long days, mild nights, siding finally dry.' },
        { title: 'Littleton’s hottest weeks', text: 'Heat can flash-dry paint on sunny walls. Painters work around the sun, following shade from side to side.' },
        { title: 'The dry stretch before leaves drop', text: 'Cool, dry air and low dew suit finish coats. Watch overnight lows, since moisture and cold hurt cure.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Prep Should Look Like on a Littleton Clapboard House',
      steps: [
        { title: 'Wash the whole house', desc: 'Mildew, chalk and dirt come off first so primer bonds to wood, not to grime.' },
        { title: 'Scrape every failing area', desc: 'Loose paint is removed back to a sound edge. Rough edges are feathered with sanding so ridges do not show through.' },
        { title: 'Replace rot, then spot-prime bare wood', desc: 'Soft wood at sills and corners is cut out and replaced. Bare areas get an exterior primer the same day they are exposed.' },
        { title: 'Caulk the joints that move', desc: 'Trim returns, window heads and butt joints get flexible exterior caulk, not rigid filler.' },
        { title: 'Apply two finish coats', desc: 'Back-brushing each section after spraying works the paint into the surface, and two coats give film thickness against sun and rain.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Before the Scraper Touches Littleton Clapboard Built Pre-1978',
      intro: 'Older Littleton houses that have never been stripped are the ones where this matters most.',
      permit: {
        authority: 'U.S. EPA RRP Program: exterior scraping on older houses',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov, RRP rule for paid exterior work',
        rules: [
          'Paid work that disturbs painted surfaces on a house built before 1978 falls under the rule, according to EPA, which applies to firms of any size.',
          'EPA says the rule generally does not apply to owners working on their own pre-1978 homes; renting out part of the home or renovating homes for resale changes that.',
          'Massachusetts is one of the states EPA has authorized to run its own program, so confirm what applies to your property with whoever you hire.',
          'Containment such as ground sheeting and careful clean-up belongs on the job whenever paint on an older house is disturbed.',
        ],
      },
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Clapboard, Trim and Doors',
      columns: ['Surface', 'Finish type', 'Strength', 'Trade-off'],
      rows: [
        ['Wood clapboard', 'Acrylic latex, satin or low-sheen', 'Flexes with seasonal movement and resists blistering.', 'Dark colors fade faster on sunny sides.'],
        ['Window and door trim', 'Acrylic enamel, semi-gloss', 'Hard, washable and holds a sharp edge.', 'Needs careful prep on old oil-painted wood.'],
        ['Entry doors', 'Enamel in gloss or semi-gloss', 'Easy to wipe and handles hands and weather.', 'Hot sun on a dark door can soften a fresh coat.'],
        ['Porch decks and floors', 'Porch and floor enamel', 'Built for foot traffic and rain.', 'Needs dry weather to cure before furniture goes back.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Exterior Bid Is Accepted',
      items: [
        'Does the quote list washing, scraping, priming and caulking, or only painting?',
        'How will the crew handle rotted trim and who decides what needs replacing?',
        'What number of coats is included on siding and on trim?',
        'Is your house built before 1978, and how will paint chips be contained?',
        'What weather is the crew prepared to stop for, and how are rain days handled?',
        'Which colors are going on the sunny sides, and have you seen them in daylight?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near Long Lake or Spectacle Pond need repainting?',
      a: 'There is no fixed number, since shade, moisture and the previous prep matter more than the calendar. Damp, shaded walls tend to fail sooner than sunny ones. Inspect annually and touch up bare spots early.',
    },
    {
      q: 'Is it all right to paint in October in Littleton?',
      a: 'Often yes, if days are dry and temperatures stay above the minimum on the can through the evening. Early morning dew in October is the real risk. Painters wait until surfaces are dry.',
    },
    {
      q: 'My Newtown Hill house has faded siding on the south wall only. Why?',
      a: 'Sun and ultraviolet exposure break down the film on the side that gets the most light. Dark colors fade faster. A lighter shade or higher-quality finish slows the process.',
    },
    {
      q: 'What causes the black film on my siding under the pine trees?',
      a: 'Mildew and algae, which thrive in shade and moisture. It must be washed off with a cleaner before painting. Trimming branches that block sun and air helps keep it from returning.',
    },
    {
      q: 'Should rotted corner boards be replaced before painting?',
      a: 'Yes. Painting over soft wood only hides the problem for a short time. Replace or repair the damaged section, prime the bare wood and then paint.',
    },
    {
      q: 'Can vinyl siding on a newer Littleton home be painted?',
      a: 'It can, if the color chosen is not much darker than the original, since heat can warp vinyl. Cleaning and a primer made for the surface matter most. Check with the siding maker before changing color.',
    },
  ],
  links: [
    { label: 'Interior painting in Littleton', href: '/littleton/interior-painting', note: 'Same older houses, seen from the inside.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A broader look at finishes and seasons.' },
    { label: 'Exterior painting in Sudbury', href: '/sudbury/exterior-painting', note: 'Nearby town with a similar mix of wooded lots and older houses.' },
    { label: 'Littleton painting overview', href: '/littleton', note: 'All four services in one place.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'littleton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Littleton, MA: Kitchens by Era',
  description:
    'Cabinet refinishing in Littleton, MA: 1970s oak, 1980s laminate and newer builds, door and frame prep, finishes, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Littleton',
  lede:
    'Doors, frames and drawer fronts refinished for the kitchens Littleton actually has, from farmhouse additions to 1990s builder oak.',
  intro: [
    'Most Littleton kitchens were not designed by the people who live in them now. Many were put in during the housing growth that followed Digital Equipment Corporation’s arrival in the 1970s, and plenty more came with the colonials and contemporaries built in the decades after. The layouts are often fine. It is the doors and finishes that look tired.',
    'This page is only about cabinets. It explains how kitchen age changes the prep, what refinishing really involves, when replacement makes more sense and what to ask before anyone sands a door. To reach the other services, use the links near the bottom.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Paint the Doors, Swap the Fronts or Start Over in Your Littleton Kitchen',
      intro: 'The right answer depends on the boxes, not the doors.',
      columns: ['Option', 'Best when', 'What you keep', 'Limit'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid and the layout works', 'All cabinetry, hinges optional', 'Cannot change door style or fix a bad layout.'],
        ['Reface', 'You want new door styles on sound boxes', 'Boxes and layout', 'Costs more than paint and adds lead time.'],
        ['Replace', 'Layout fails, boxes are water damaged or sagging', 'Nothing', 'Highest cost, plus countertops and walls may need rework.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Kitchens You Will Find in Town',
      intro: 'Each has its own quirks.',
      items: [
        {
          title: 'The 1970s raised-panel oak kitchen',
          text: 'Heavy open-grain oak with a yellowing varnish. It needs thorough degreasing and a grain filler or a primer that blocks tannin if the goal is a smooth painted look.',
        },
        {
          title: 'The 1980s laminate or thermofoil door',
          text: 'Slick surfaces that peel when painted without the right bonding primer. Check for loose corners before committing.',
        },
        {
          title: 'The 1990s builder-grade maple or birch',
          text: 'Smooth, tight-grained wood that takes paint well. Often the best candidate for refinishing.',
        },
        {
          title: 'The farmhouse kitchen added to a 1700s core',
          text: 'Mixed cabinetry built or altered over decades. Doors may not match, and openings are rarely square. Painting can unify the look.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Inside a Cabinet Refinish from First Mask to Last Hinge',
      steps: [
        { title: 'Number and remove the doors', desc: 'Every door and drawer gets a label so it returns to its opening, and hinges are bagged by location.' },
        { title: 'Degrease with a real cleaner', desc: 'Decades of cooking film sit on the doors near the range. Paint fails over it, so this step comes before any sanding.' },
        { title: 'Sand and fill', desc: 'Scuff-sand for bond, fill dents and open grain where a smooth finish is wanted, and sand again.' },
        { title: 'Prime with a bonding or stain-blocking primer', desc: 'Oak tannins and slick laminate need different primers. Using the right one prevents bleed and peeling.' },
        { title: 'Apply the finish in thin coats', desc: 'Thin coats with a light sand between them cure harder and show fewer brush marks than a few heavy ones.' },
        { title: 'Cure before hanging', desc: 'Doors rest until the finish hardens, then go back with adjusted hinges so they sit even.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Sanding Cabinets in a Pre-1978 Littleton Kitchen',
      intro: 'Old paint under the varnish is a real possibility in the older houses.',
      permit: EPA_KITCHEN,
    },
    {
      kind: 'checklist',
      heading: 'What to Check Before Committing to Paint Over Replacement',
      items: [
        'Are the boxes sound, with no swelling near the sink or dishwasher?',
        'Do doors close squarely, or are the frames out of true from settling?',
        'Is the layout something you can live with for another ten years?',
        'Do you want to keep the existing hardware holes or add new pulls?',
        'Is the surface solid wood, veneer, laminate or thermofoil?',
        'Are you also painting walls so the kitchen reads as one project?',
        'Where will you cook while doors are off for several days?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Finishes That Hold Up Around a Busy Range and Sink',
      paragraphs: [
        'A kitchen finish takes heat, steam, grease and constant hand contact. Factory-style catalyzed or waterborne enamel cures to a hard film and is the usual choice for painted cabinets. It costs more in prep and drying time than ordinary wall paint, and is worth it, since cabinet doors are touched dozens of times a day.',
        'Sheen matters both visually and practically. Satin hides fingerprints better than gloss and cleans more easily than matte. Dark colors show dust and marks sooner than mid-tones, a point worth remembering in a kitchen that sees daily use.',
        'Stained cabinets can be refreshed too. If the existing finish is sound, a gentle re-coat of stain and clear topcoat revives it, but changing from a dark stain to a light one is rarely possible without stripping.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Project Around Littleton Life',
      items: [
        { title: 'Weeks before Thanksgiving dinner', text: 'Plan the finish to be fully cured weeks ahead, not days, since early use can mark fresh paint.' },
        { title: 'Open-window April afternoons', text: 'Doors dry faster with open windows and low humidity, and spray work can happen outdoors or in a garage.' },
        { title: 'Muggy mid-July cabinet work', text: 'Damp air slows curing. Leave extra time between coats and use fans to move air.' },
        { title: 'Furnace-dry January rooms', text: 'Heated rooms speed drying, which helps, though dust control matters more.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1970s oak cabinets in a Littleton colonial be painted smooth?',
      a: 'Yes, though oak’s open grain shows through unless it is filled. Without filler, a painted oak door keeps a visible texture, which some people like. Ask which look the painter is planning.',
    },
    {
      q: 'Will paint peel off thermofoil cabinet doors?',
      a: 'It can, if the surface is not prepared. Thermofoil is a vinyl skin, so bonding primers are essential. If the film is already peeling or bubbling, replacement doors may be a better path.',
    },
    {
      q: 'How long are cabinet doors out of the kitchen?',
      a: 'It varies with the number of doors and the finish, but generally several days to a couple of weeks. Ask the painter for a schedule and for what the kitchen looks like in the meantime.',
    },
    {
      q: 'Is refinishing worth it if the layout bothers me?',
      a: 'Probably not. Paint changes appearance, not function. If the layout is the real problem, replacement or a remodel is the honest answer.',
    },
    {
      q: 'Should the cabinet boxes inside be painted too?',
      a: 'Usually only the exposed faces and frames are done. Painting interiors costs extra and is mostly a personal preference for cabinets with open shelves or glass fronts.',
    },
  ],
  links: [
    { label: 'Interior painting in Littleton', href: '/littleton/interior-painting', note: 'For walls, ceilings and trim around the kitchen.' },
    { label: 'Kitchen cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer comparison of the two paths.' },
    { label: 'Cabinet refinishing in Framingham', href: '/framingham/cabinet-refinishing', note: 'A larger neighboring community with its own kitchen mix.' },
    { label: 'Request a cabinet estimate', href: '/contact', note: 'Share door count and photos through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'littleton/commercial-painting',
  title: 'Commercial Painting in Littleton, MA: Offices & Retail',
  description:
    'Commercial painting in Littleton, MA: King Street offices, Littleton Common shops and mixed-use buildings, with after-hours scheduling and tenant planning.',
  h1: 'Commercial Painting for Littleton Businesses',
  lede:
    'Offices, storefronts and shared buildings painted around the hours your staff and customers keep.',
  intro: [
    'Littleton’s commercial map has a few clear centers. Along King Street sit large office buildings, including the facility that Digital Equipment Corporation built in the late 1980s and that IBM bought from Hewlett-Packard in 2007. Around Littleton Common and the Depot there are smaller shops, service businesses and civic buildings. The Littleton/Route 495 station on the Fitchburg Line draws commuters to the edge of town.',
    'Each type of space calls for a different approach to painting. A corporate suite wants minimal disruption, a storefront wants to reopen on time and a shared building has tenants with different needs. This page looks at the commercial side only.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types and What Each One Asks For',
      items: [
        { title: 'Large office suites off King Street', text: 'Long corridors, high ceilings and open floors. Work is usually planned in zones, with furniture moved in sections and nights or weekends used for noisy steps.' },
        { title: 'Single-suite offices and practices', text: 'Short windows between patients or clients. Low-odor, fast-recoat products let rooms reopen quickly.' },
        { title: 'Storefronts on and near the Common', text: 'Interiors repainted during slow periods, while exteriors depend on weather and street access.' },
        { title: 'Older converted buildings', text: 'Former houses and mills turned into offices carry old paint, uneven plaster and mixed wall types.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Paint Job Inside an Occupied Business',
      intro: 'The schedule matters as much as the finish.',
      steps: [
        { title: 'Walk the space during working hours', desc: 'Seeing the traffic, noise limits and quiet times tells the painter more than a floor plan does.' },
        { title: 'Divide the space into zones', desc: 'Each zone is cleared, painted, dried and reopened before the next begins.' },
        { title: 'Choose quick-drying, low-odor coatings', desc: 'Lower-odor products reduce complaints and let areas return to use sooner.' },
        { title: 'Protect what stays', desc: 'Floors, counters, equipment and records are covered or moved before work begins.' },
        { title: 'Do a walk-through with the manager', desc: 'A punch list at the end of each zone catches touch-ups while crews are still on site.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Littleton Office Surface',
      columns: ['Surface', 'Coating type', 'Why', 'Watch for'],
      rows: [
        ['Office walls', 'Low-VOC acrylic, eggshell', 'Low odor and a clean look under fluorescent light.', 'Flat finishes scuff at hallway corners.'],
        ['Corridor and lobby walls', 'Durable satin or scrubbable finish', 'Handles carts, bags and cleaning.', 'Shiny finishes highlight uneven drywall.'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Bonds to steel and resists wear.', 'Needs clean, degreased metal.'],
        ['Exterior trim and entries', 'Exterior acrylic enamel', 'Handles weather and handling.', 'Needs dry conditions to cure.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'When a Commercial Address Has a Housing or Childcare Past',
      intro: 'Some converted buildings were houses first, which brings the federal lead rule into play.',
      permit: EPA_COMMERCIAL,
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Settle Before Bidding',
      items: [
        'Which hours are quiet, and which areas must stay open?',
        'Does the lease say who pays for repainting at move-out?',
        'Is there a building standard color, and who holds the formula?',
        'Does the building predate 1978, or has it held housing or a childcare program?',
        'Who needs notice, such as tenants, the cleaning crew and security?',
        'Are there access limits for lifts, ladders and parking?',
        'What does the building require for insurance paperwork from outside trades?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Across the Littleton Year',
      items: [
        { title: 'Quiet stretches around the holidays', text: 'Offices often empty out, which makes long interior projects easier.' },
        { title: 'Dry-weather storefront entries', text: 'Dry stretches suit storefront and entry work before heat sets in.' },
        { title: 'August lull in common areas', text: 'Good for common areas before fall move-ins and lease starts.' },
        { title: 'Heated-space months', text: 'Interior-only work, with heated spaces and controlled airflow.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can an office in a King Street building be painted without closing?',
      a: 'Often yes. The work is done in zones, sometimes after hours, with low-odor products and plastic barriers. Tell the painter which areas cannot close.',
    },
    {
      q: 'Who covers repainting when a Littleton tenant moves out?',
      a: 'That depends on the lease. Read the restoration clause or ask the landlord, and agree on color and finish before work starts.',
    },
    {
      q: 'How do shops near Littleton Common handle paint smell?',
      a: 'By choosing low-odor products, ventilating and painting during closed hours or slow days. Ask for product data sheets if odor is a concern.',
    },
    {
      q: 'Does a former house turned into an office need lead-safe prep?',
      a: 'Possibly. If it was built before 1978 and was housing, EPA’s rule can apply to paid work that disturbs paint. Ask the painter how they handle that before work starts.',
    },
    {
      q: 'What happens if weather delays an exterior commercial job?',
      a: 'Most painters stop for rain and dew and resume when surfaces are dry. Agree up front on how delays and storefront access will be handled.',
    },
  ],
  links: [
    { label: 'Interior painting in Littleton', href: '/littleton/interior-painting', note: 'For the residential side of the same town.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'A nearby larger business district.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Describe your building and hours through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'littleton',
  title: 'Painters in Littleton, MA: Interior, Exterior & More',
  description:
    'Painting in Littleton, MA: interior, exterior, cabinet refinishing and commercial work, shaped by the town’s ponds, hills and mix of old and new homes.',
  h1: 'Painting Contractor Serving Littleton, Massachusetts',
  lede:
    'Four painting services, each explained for a town that spans 1700 taverns, mill history and modern office parks.',
  intro: [
    'Littleton sits in Middlesex County along Route 2, Route 2A, Route 110 and Route 119, with Interstate 495 along its edge. Settled in 1686 and incorporated in 1715, it covers about 17.6 square miles and had 10,141 residents at the 2020 census. Painting work here ranges from antique clapboard near Foster Street to office suites on King Street.',
    'Mass Painters Pro serves Massachusetts with interior painting, exterior painting, cabinet refinishing and commercial painting. This page gives the lay of the land, and the four service pages go deeper. To get a price, use the free estimate form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town of Villages, Ponds and Hills',
      paragraphs: [
        'Littleton is not one neighborhood. The Common is the civic center, home to the Houghton Memorial Building from 1894-95. The Depot grew around the railroad, which reached town in 1844, and Liberty Square sits to the southwest. Scattered between them are ponds, including Lake Nagog, Fort Pond, Long Lake, Spectacle Pond and Mill Pond.',
        'That mix means your house’s location tells you a lot about what paint will face. Pond-side lots stay damp, hilltop homes catch wind and sun, and wooded lots stay shaded. A good painter asks where you are before saying anything about product.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, One Town',
      items: [
        { title: 'Plaster, drywall and casings', text: 'Plaster in old farmhouses, drywall in newer colonials, trim buildup and lead-safe questions for older rooms.' },
        { title: 'Clapboard, shade and sun', text: 'Moisture near the ponds, shade under trees and sun on exposed hillsides, plus the prep that keeps paint on.' },
        { title: 'Oak, laminate and maple doors', text: 'Kitchens from the 1970s to the 1990s and farmhouse additions, refinished instead of replaced when the boxes are sound.' },
        { title: 'King Street suites and Common shops', text: 'Offices along King Street, shops near the Common and converted buildings, scheduled around occupants.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Look to a Finished Littleton Project',
      steps: [
        { title: 'Describe the job on the form', desc: 'Tell us the type of work, the rough size and the age of the building.' },
        { title: 'Get an on-site look', desc: 'Conditions like damp walls, old paint and access are seen in person.' },
        { title: 'Compare written scopes', desc: 'Ask that prep, coats and clean-up are spelled out for every bid you consider.' },
        { title: 'Plan around your calendar', desc: 'Weather windows, school schedules and business hours shape the timing.' },
        { title: 'Walk the finished work', desc: 'Check edges and touch-ups together before final sign-off.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Basics for Older Littleton Buildings',
      intro: 'Much of the town predates the 1978 cutoff, so it helps to know this up front.',
      permit: {
        authority: 'U.S. EPA lead-safe renovation rule (Massachusetts operates its own program)',
        sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
        sourceLabel: 'epa.gov, RRP overview',
        rules: [
          'EPA says the federal government banned lead-based paint for homes, childcare facilities and preschools in 1978, which is the cutoff for the rule.',
          'Paid work that disturbs paint in older housing needs a lead-safe certified firm, and sole proprietors are included.',
          'Owners working on their own pre-1978 homes are generally outside the rule, but landlords and house flippers are not.',
          'Massachusetts is on EPA’s list of states running authorized programs of their own.',
        ],
      },
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Littleton Painter',
      items: [
        'What year was my building constructed, and how does that change the prep?',
        'Does the bid list washing, scraping, priming and caulking separately?',
        'How are rain days and drying times handled?',
        'How will the crew protect floors, furniture and landscaping?',
        'Who is responsible for repairs found after scraping?',
        'How will we handle color samples before the full job?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year in Littleton',
      items: [
        { title: 'May in Littleton', text: 'Exterior washing and scraping start as wood dries, and interior work fits between rain.' },
        { title: 'The first hot weeks', text: 'The most reliable stretch for exterior coats.' },
        { title: 'Late September', text: 'Cool, dry days suit finish coats and trim.' },
        { title: 'January in Littleton', text: 'Interior rooms, cabinets and commercial zones take center stage.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting service is most common among Littleton homeowners?',
      a: 'It varies, but exterior repainting after a few seasons of weather and interior refreshes before selling are both frequent. Cabinets are popular when a kitchen layout works but the doors look dated.',
    },
    {
      q: 'Does Mass Painters Pro serve all of Littleton, including the Depot?',
      a: 'The company serves Massachusetts, and Littleton is covered, including the Common, the Depot and the areas near the ponds. Send your address through the form.',
    },
    {
      q: 'How do I start a painting project in Littleton?',
      a: 'Fill out the free estimate form on the site with a description of the work, the building age and photos if you have them.',
    },
    {
      q: 'If I want both inside and outside done in Littleton, which goes first?',
      a: 'Exterior work depends on weather, so it is usually scheduled first in season. Interiors are flexible and can fill the rest of the year.',
    },
    {
      q: 'Can several services be combined into one project?',
      a: 'Yes, for example repainting a kitchen’s walls and refinishing its cabinets together. Mention everything you are considering on the form so the scope can be planned as a whole.',
    },
  ],
  links: [
    { label: 'Interior painting in Littleton', href: '/littleton/interior-painting', note: 'Rooms, plaster and trim.' },
    { label: 'Exterior painting in Littleton', href: '/littleton/exterior-painting', note: 'Siding, trim and weather.' },
    { label: 'Cabinet refinishing in Littleton', href: '/littleton/cabinet-refinishing', note: 'Kitchens by era.' },
    { label: 'Commercial painting in Littleton', href: '/littleton/commercial-painting', note: 'Offices and storefronts.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Use the form to describe the job.' },
  ],
};

export const littletonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const littletonHub: LocalPage = hub;
