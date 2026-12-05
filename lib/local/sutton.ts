import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SUTTON, MA.
 *
 * Sources used for this town:
 *  - Sutton, Massachusetts (Wikipedia): five villages, 33.9 sq mi, NRHP
 *    listings (Blackstone Canal 1995, Sutton Center 2001, West Sutton 2001,
 *    Manchaug Village 2018, Waters Farm, Freegrace Marble Farm), ZIP 01590
 *  - National Park Service / Massachusetts Historical Commission survey
 *    material on Manchaug Village; Manchaug Mills closed 1921, company housing
 *    sold after bankruptcy in 1927
 *  - EPA Renovation, Repair and Painting program page (epa.gov)
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to perform work that disturbs painted surfaces in homes built before 1978 must be EPA-certified and must use trained workers following lead-safe work practices.',
    'The rule applies to every such firm, including sole proprietorships.',
    'Homeowners working on their own home are generally not covered, but landlords, owners who rent part of the home and people who renovate homes to sell them are.',
    'EPA notes that roughly three-quarters of homes built before 1978 still contain some lead-based paint, because the federal ban on it for homes took effect in 1978.',
  ],
};

export const suttonProfile: CityProfile = {
  slug: 'sutton',
  county: 'Worcester County',
  zips: ['01590'],
  areas: ['Manchaug', 'South Sutton', 'Sutton Center', 'West Sutton', 'Wilkinsonville'],
  housing:
    'Sutton is a 33.9 square mile town of five villages, so its housing is scattered rather than gridded. Manchaug grew around a textile mill that closed in 1921, and its company-owned housing was sold off after the bankruptcy in 1927. Wilkinsonville grew with the Blackstone Canal, which opened in 1828. Sutton Center and West Sutton hold farmhouses and early homes in districts listed on the National Register in 2001. Newer houses (roughly 1970s through the 2000s) sit along the town roads between the villages.',
  ground:
    'Sutton lies in the Blackstone Valley of Worcester County at about 705 feet of elevation. Annual precipitation averages about 48.8 inches, and the record low is -28 degrees F against a record high of 98, so exterior coatings see a wide swing. About 4.6 percent of the town is water, and much of the housing is rural with open exposure and trees close to the siding.',
  landmarks: [
    'Purgatory Chasm',
    'Blackstone Canal Historic District',
    'Manchaug Village Historic District',
    'Sutton Center Historic District',
    'West Sutton Historic District',
    'Waters Farm',
    'Edward Putnam House on Putnam Hill Road',
  ],
  roads: ['Central Turnpike', 'Putnam Hill Road', 'Manchaug Road'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'sutton/interior-painting',
  title: 'Interior Painting in Sutton, MA: Farmhouse to Newer',
  description:
    'Interior painting for Sutton, MA homes, from mill-village houses and old farmhouses to newer builds: lead-safe prep, plaster, trim and clean cut lines.',
  h1: 'Interior Painting for Sutton Homes',
  lede:
    'Rooms, ceilings and trim painted with the age of your Sutton house in mind, whether it dates from the mill years or from a recent subdivision.',
  intro: [
    'Sutton does not have one kind of house. It has five villages (Manchaug, South Sutton, Sutton Center, West Sutton and Wilkinsonville) spread across almost 34 square miles, and the interiors vary just as much. A worker house in Manchaug that went up around the textile mill, a farmhouse near Sutton Center, and a newer home on one of the roads between the villages each ask for a different first hour of work.',
    'This page is about that first hour: what we look at inside a Sutton house before a brush touches a wall, what changes with the age of the house, and what you should ask any painter who walks through your rooms. Tell us in the estimate form which village you are in and roughly when the house was built.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Sutton House by Its Walls',
      paragraphs: [
        'The age of a house shows in its walls before anything else. Older Sutton homes, the farmhouses around Sutton Center and West Sutton and the village houses that predate the 1920s, often have plaster over lath. Plaster ripples, hairline cracks and patched ceilings are normal there, and the right response is repair and a primer that bonds to old surfaces, not a thick coat meant to hide everything.',
        'Houses from the middle of the twentieth century tend to have plaster or early drywall with many layers of paint on the trim. Newer homes, the ones on the town roads built from roughly the 1970s through the 2000s, usually have drywall with a flat builder coat. Those walls are quick to prepare, but they show nail pops, taped seams and roller marks under side light, especially in two-story entries.',
        'We walk every room with a flashlight held low against the wall. It is the quickest way to see what prep is really needed, and it is why a quote written without seeing the rooms is a guess.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Sutton Houses',
      intro:
        'A large share of Sutton houses were built before 1978. That matters for interior painting because sanding and scraping old paint is how lead dust gets made.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Four Interior Problems That Show Up in Village Houses',
      intro: 'None of these are unusual. They are the things worth pointing out when you show a painter around.',
      items: [
        {
          title: 'Trim buried under decades of coats',
          text: 'Window and door casings in old houses often hold many layers of paint. Corners round off and profiles blur. Careful scraping and sanding, with lead-safe methods where needed, brings the detail back before new paint goes on.',
        },
        {
          title: 'Ceiling stains from old roof leaks',
          text: 'A brown ring on an upstairs ceiling will bleed through ordinary paint. The leak has to be fixed first, then the stain sealed with a stain-blocking primer.',
        },
        {
          title: 'Cracks that return every winter',
          text: 'Hairline cracks that open in January and close in July are movement in the house, not a paint failure. Flexible patching material lasts longer than rigid filler.',
        },
        {
          title: 'Dark rooms with small windows',
          text: 'Many older homes have low light. Color choice there is about how the room reads at four o’clock in February, so we suggest testing samples on two walls before committing.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'One Sutton Room, From Bare Floor to Last Coat',
      intro: 'The sequence below is the same in any town. What changes in Sutton is how long steps two and three take.',
      steps: [
        {
          title: 'Move and cover',
          desc: 'Furniture is pulled to the center and covered, floors are protected with drop cloths that stay put, and outlet plates and hardware are removed and bagged.',
        },
        {
          title: 'Repair what you can see and what you cannot',
          desc: 'Holes, cracks, loose plaster and failing caulk get fixed. On older plaster this is the longest step, and it is the one that decides how smooth the finished wall looks.',
        },
        {
          title: 'Sand, clean and prime',
          desc: 'Glossy old trim is sanded to give new paint something to grip. Dust is wiped off, and patches and bare spots are primed so they do not flash through the finish coat.',
        },
        {
          title: 'Cut in, then roll',
          desc: 'Edges are cut in by hand with a brush before the walls are rolled, so the lines at ceilings and trim stay straight and the texture matches.',
        },
        {
          title: 'Trim last',
          desc: 'Casings, baseboards and doors get their coats after the walls, when dust has settled, and a walkthrough with you catches touch-ups before anything is put back.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Painter in Sutton',
      intro: 'Questions that separate a thorough bid from a quick one.',
      items: [
        'Was the house built before 1978, and how will the painter handle sanding and scraping if so?',
        'Will the painter look at every room, including ceilings and closets, before giving a number?',
        'What is the plan for plaster cracks and for nail pops in drywall?',
        'Which coats are included: primer, two finish coats, and trim?',
        'How are floors, furniture and stair rails protected?',
        'Who moves the furniture, and who puts it back?',
        'When will the work happen if you are living in the house, and which rooms are unusable on which days?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Inside Work Fits the Sutton Year',
      items: [
        {
          title: 'January and February indoors',
          text: 'Interior work does not wait for the weather, which makes January and February a practical time for rooms that have been on your list. Keep the heat on so paint cures properly.',
        },
        {
          title: 'Mud season with a stained ceiling',
          text: 'Open windows help drying and ventilation. If a winter roof leak left a stain, spring is when the repair and the repaint can happen together.',
        },
        {
          title: 'Sticky July stretches',
          text: 'Humid stretches slow drying, so planning a day or two between coats matters more than speed. Air movement helps.',
        },
        {
          title: 'Rooms done ahead of the family dinners',
          text: 'A popular time to get rooms done before holidays. Schedules fill, so asking early helps.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Manchaug house was built for mill workers. Is old paint on the trim a concern?',
      a: 'It can be. If a house was built before 1978, the paint on trim and windows may contain lead. Federal rules require paid contractors to use lead-safe practices on pre-1978 homes. Ask any painter how they contain dust, and avoid dry sanding old trim yourself.',
    },
    {
      q: 'Should I repair the plaster in my Sutton Center farmhouse or cover it with drywall?',
      a: 'Often repair is enough. Cracks and small holes in plaster can be patched and skim-coated, which keeps the original wall. Large areas that have separated from the lath may justify new material, and that is something to decide after someone looks at the wall.',
    },
    {
      q: 'How many coats do my walls need if I am going from dark to light?',
      a: 'Usually a primer plus two finish coats. Dark colors can need an extra coat of a tinted primer first. A painter who sees the wall can tell you whether one primer coat will do.',
    },
    {
      q: 'Do I need to leave the house while rooms are being painted?',
      a: 'Usually not. Low-odor products and open windows make most work livable, though the rooms being worked in will be off limits. Households with infants or breathing concerns may prefer to plan around the dustier prep days.',
    },
    {
      q: 'What is the best way to describe my house when I request an estimate?',
      a: 'Give the village, the approximate age, the number of rooms, the ceiling heights, and anything unusual like stained ceilings or wallpaper. A few photos attached to the form help a great deal.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Sutton homes',
      href: '/sutton/exterior-painting',
      note: 'Siding, trim and the weather your house actually faces.',
    },
    {
      label: 'Cabinet refinishing in Sutton',
      href: '/sutton/cabinet-refinishing',
      note: 'Kitchens and baths often get painted along with the rooms around them.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading if your house predates 1978.',
    },
    {
      label: 'Interior painting in Grafton',
      href: '/grafton/interior-painting',
      note: 'The neighboring town, with a different mix of house ages.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The form takes a couple of minutes.',
    },
  ],
};

const exterior: LocalPage = {
  key: 'sutton/exterior-painting',
  title: 'Exterior Painting in Sutton, MA: Weather & Siding',
  description:
    'Exterior house painting in Sutton, MA: prep for wood, vinyl and trim, wide temperature swings, tree-shaded siding, and the season windows that suit paint.',
  h1: 'Exterior Painting for Sutton Houses',
  lede:
    'Scraping, priming and coating for houses in a rural Worcester County town where open exposure, shade and a -28 to 98 degree range all work on paint.',
  intro: [
    'Sutton sits at about 705 feet in the Blackstone Valley and gets roughly 49 inches of precipitation a year. The recorded temperature range runs from 98 degrees F down to 28 below zero. A paint film on a south wall expands and contracts through that whole span, and a film on a shaded north wall stays damp long after the sun has dried everything else.',
    'Most Sutton houses are not packed together. Many sit back from the road on open lots or among trees, so one house can have four walls that age at four different speeds. This page covers how that plays out, what prep a lasting exterior job involves, and when in the year paint can be put on properly.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Sutton Painting Calendar, Month by Month',
      intro: 'Exterior coatings have temperature and moisture limits printed on the can. Here is how those limits fit this town.',
      items: [
        {
          title: 'Sutton in April: too wet and too cold',
          text: 'Wall surfaces are often still damp after the thaw, and nights can drop below the minimum for latex. Good for inspection and for scheduling, rarely for finish coats.',
        },
        {
          title: 'The first dependable weeks',
          text: 'Usually the first dependable stretch. Days are long enough for surfaces to dry, and nights are mild. Houses that were scraped in spring tend to be painted now.',
        },
        {
          title: 'High summer on the south wall',
          text: 'Warm and workable, but humid. Painting follows the sun around the house so that coatings are not applied to hot surfaces in direct afternoon light.',
        },
        {
          title: 'Autumn mornings and early dew',
          text: 'Cool, dry days are good for coatings, though shorter days mean dew sits longer in the morning. The job has to finish before nights drop to the product’s minimum.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why One Sutton House Ages Four Ways',
      paragraphs: [
        'The south and west walls take the sun and the freeze-thaw cycle together. Paint there chalks, fades and sometimes cracks at joints. The north wall, especially under trees, stays damp, which feeds mildew and algae and keeps boards swelling and shrinking with moisture.',
        'Because so many Sutton lots are wooded or open to wind, the walls facing the prevailing weather often fail first. Look at the bottom three feet of siding, near the ground where splash and snow pile up. Failure usually starts there and around windows and corners, where water gets behind the boards.',
        'A good exterior bid reflects this. It spends more time on the failing walls and on the horizontal surfaces that hold water, such as sills, the tops of casings and the edges of trim boards.',
      ],
    },
    {
      kind: 'compare',
      heading: 'What Your Siding Needs Before Paint',
      intro: 'The surface decides the prep. Skipping prep is what makes paint peel in two years.',
      columns: ['Surface', 'Typical prep', 'What to watch'],
      rows: [
        ['Original wood clapboard', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints', 'Old paint on pre-1978 houses can contain lead, so prep follows lead-safe practice.'],
        ['Wood shingles', 'Wash, let dry fully, prime bare areas, coat by brush or spray with back-brushing', 'Shingles soak up a lot of coating, and drying time matters.'],
        ['Cedar or composite trim', 'Sand glossy areas, prime, seal end grain', 'End grain at corners and returns is where rot starts.'],
        ['Vinyl or aluminum siding', 'Wash thoroughly, use a coating made for the material, avoid dark colors that absorb heat', 'Dark paint on vinyl can lead to warping.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Water Gets In on Older Sutton Houses',
      intro: 'Paint failure is usually water failure first. These are the places to look.',
      items: [
        {
          title: 'Window sills and the tops of casings',
          text: 'Flat surfaces that hold water. Sills with open joints let moisture in behind the trim.',
        },
        {
          title: 'Corner boards and butt joints',
          text: 'Gaps where siding meets trim open and close with the seasons. Sealant in these joints is a maintenance item.',
        },
        {
          title: 'Behind gutters and under roof edges',
          text: 'Overflowing gutters wet the fascia and the siding below. The paint underneath peels in a streak that points to the cause.',
        },
        {
          title: 'The first foot above the ground',
          text: 'Splash from rain and piled snow keep the bottom boards wet. Trimming plants back and keeping mulch off the siding helps.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'A Sutton Exterior Job, in Order',
      steps: [
        {
          title: 'Walk the house with you',
          desc: 'We note what is peeling, what is rotted, and what is sound, and we show you the spots where wood needs repair before paint.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Dirt, mildew and chalk are washed off. Surfaces then get time to dry, which in a damp, shaded spot can mean a day or more.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off, rot is cut out and replaced, and gaps are filled. Where the house predates 1978, containment and cleanup follow lead-safe practice.',
        },
        {
          title: 'Prime bare spots and caulk',
          desc: 'Bare wood gets primer the same day it is exposed, and joints are sealed with a flexible exterior caulk.',
        },
        {
          title: 'Two finish coats',
          desc: 'Coatings are applied in the temperature and humidity range the product allows, with the sun position in mind.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Bid in Sutton',
      items: [
        'What is the plan for wood rot: who finds it, who repairs it, and how is it priced?',
        'How are walls that face the weather prepared differently from the sheltered ones?',
        'Is primer included on bare wood, and is the caulk a flexible exterior type?',
        'How many finish coats are included?',
        'What happens to shrubs, foundation plantings and the lawn during the work?',
        'If the house is from before 1978, how will paint chips be contained and cleaned up?',
        'What temperature and humidity ranges will the crew work within, and what happens if rain interrupts a day?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house in Sutton need to be repainted outside?',
      a: 'There is no single answer. Exposure matters more than a calendar: a shaded north wall may need attention sooner than a protected porch. Good prep and quality coatings extend the interval, and a yearly walk around the house to look for peeling and open joints helps you catch problems before they spread.',
    },
    {
      q: 'Can I paint my house in late fall in Sutton?',
      a: 'Sometimes, on the right days. The limit is the temperature and dew on the surface, not the date. Many coatings need surfaces and air above a minimum temperature during application and for some hours after. Cold mornings and early dew shorten the usable window in October.',
    },
    {
      q: 'My paint is peeling in sheets on the shady side. What is happening?',
      a: 'Usually moisture. Water is getting behind the film, from a leak, from missing caulk, or from damp wood that was painted before it dried. Paint over that and it will fail again, so the source needs fixing first.',
    },
    {
      q: 'Is it worth painting vinyl siding?',
      a: 'It can be, with the right product and a light-to-medium color. Dark colors absorb heat and can warp vinyl. Siding that is chalky or faded can look new again with the right coating after a thorough wash.',
    },
    {
      q: 'Does my Sutton Center or West Sutton house need approval before I change its color?',
      a: 'Sutton Center and West Sutton are listed on the National Register of Historic Places, and Manchaug Village was listed in 2018. National Register listing is a recognition and does not by itself regulate what a private owner paints. Whether a local rule applies to your address is a question for the town, so check with the Sutton town offices before you change colors.',
    },
    {
      q: 'Should I paint before or after replacing the gutters?',
      a: 'After, if you can. New gutters mean ladders, drilling and handling against freshly painted fascia. Doing the gutters first avoids touch-ups.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Sutton',
      href: '/sutton/interior-painting',
      note: 'Plaster, trim and lead-safe prep inside older houses.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle freeze and thaw.',
    },
    {
      label: 'Exterior painting in neighboring Grafton',
      href: '/grafton/exterior-painting',
      note: 'A neighbor with similar weather and different siding.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'Dense city housing, triple-deckers and tighter lots.',
    },
    {
      label: 'Ask for an estimate',
      href: '/contact',
      note: 'Share photos of the walls that worry you.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'sutton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Sutton, MA Homes',
  description:
    'Cabinet refinishing in Sutton, MA: what suits farmhouse, ranch and newer kitchens, how doors are prepped and sprayed, and refinish vs replace.',
  h1: 'Cabinet Refinishing for Sutton Kitchens',
  lede:
    'A new finish on the cabinet boxes you already have, matched to the kitchen layouts found in Sutton farmhouses, ranches and newer homes.',
  intro: [
    'Kitchens in Sutton come in several generations. A farmhouse near Sutton Center may have a kitchen added in the 1950s to a house that is two centuries old. A ranch from the 1970s often has solid wood doors and a layout that works fine. A newer home may have builder-grade cabinets with a thin finish that is wearing at the handles.',
    'In many of these, the cabinet boxes are sound and the finish is what is tired. Refinishing replaces that finish. This page explains how it is done, which kitchens suit it, and when replacement is the more honest answer.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Sutton Kitchen Choices: Refinish, Reface or Rip Out',
      intro: 'The right choice depends on the condition of the boxes and what bothers you about the kitchen.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish (paint or stain)', 'Door and drawer fronts and boxes get a new finish', 'Boxes are solid and you like the layout', 'Does not change door style or the floor plan.'],
        ['Reface', 'New door and drawer fronts, veneer over the frames', 'You want a new style on the same boxes', 'Needs boxes in good condition, and costs more than refinishing.'],
        ['Replace', 'New boxes, doors, hardware', 'Boxes are water-damaged, sagging or the layout fails', 'The largest disruption, plus countertop and plumbing work.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Three Sutton Kitchens and What Each One Needs',
      paragraphs: [
        'The older farmhouse kitchen often has painted cabinets from several eras. Layers of old paint can include lead if the work was done before 1978, so prep follows lead-safe practice rather than dry sanding. Doors are often out of square after decades of humidity, and the hinge hardware may be worth replacing while the doors are off.',
        'The 1970s and 1980s kitchen frequently has oak or birch doors with a yellowed clear finish. Oak has a deep open grain that shows through paint unless it is filled, and many homeowners choose to fill it for a smooth look, or leave the grain as a deliberate texture. Both are legitimate; we show samples of each.',
        'The newer builder kitchen has doors with thin laminate-like finishes or a factory coating. The key issue is adhesion: a slick factory finish needs thorough scuff-sanding and a bonding primer. Skipping that is the main reason refinished cabinets chip.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Doors, Drawers and Boxes',
      intro: 'Most of the work is done before any finish coat goes on.',
      steps: [
        {
          title: 'Label, remove and bag',
          desc: 'Every door and drawer is numbered, removed, and its hardware bagged, so each piece goes back where it came from.',
        },
        {
          title: 'Degrease',
          desc: 'Kitchen cabinets carry years of cooking grease, invisible until paint refuses to stick. Degreasing comes before any sanding.',
        },
        {
          title: 'Repair and sand',
          desc: 'Dents and chips are filled, loose joints re-glued, and surfaces are scuffed so the primer bonds.',
        },
        {
          title: 'Prime and finish',
          desc: 'A bonding primer, then two thin coats of a durable cabinet-grade finish, sanded lightly between. Doors are usually sprayed in a controlled area for a smooth surface.',
        },
        {
          title: 'Cure and rehang',
          desc: 'Finish needs time to harden before heavy use. We rehang, adjust the doors so they line up, and replace hardware if you chose new.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Make or Break a Refinished Kitchen',
      items: [
        {
          title: 'Hinges and pulls',
          text: 'New hardware costs little and changes the look. Check that new pulls match existing hole spacing, or plan to fill and re-drill.',
        },
        {
          title: 'Inside the boxes',
          text: 'Interiors can stay as they are or be painted. Most people leave them, but the edge where door meets frame should be finished neatly.',
        },
        {
          title: 'Color against a worn floor and countertop',
          text: 'New cabinet color shows how dated a countertop or floor is. Samples held next to both help you choose.',
        },
        {
          title: 'Moisture near the sink and dishwasher',
          text: 'Swollen particleboard under the sink cannot be saved by paint. Those pieces should be replaced first.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Sutton Kitchen a Good Candidate?',
      items: [
        'Boxes are solid and do not sag or flake when you press on them.',
        'The layout works for how you cook and move.',
        'The doors are wood or a smooth, stable material, not peeling laminate.',
        'You can live without the kitchen being fully usable for several days.',
        'The sink base and dishwasher area show no water damage.',
        'You are happy with the door style, or willing to change just the color.',
        'If the house is older than 1978, you are fine with lead-safe prep taking extra time.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Job in a New England House',
      items: [
        {
          title: 'Aiming for a finished kitchen by late November',
          text: 'A popular target. Schedules fill in early fall, so plan weeks ahead if you want the kitchen back by Thanksgiving.',
        },
        {
          title: 'Summer humidity and slow-curing doors',
          text: 'Humidity slows finish curing. Spray areas and drying racks matter more, and an air-conditioned house helps.',
        },
        {
          title: 'Heated winter houses',
          text: 'Heated, dry houses are good for curing, though wood doors may shrink slightly. Gaps that open in winter can close again by summer.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in an old Sutton farmhouse be refinished if the doors are warped?',
      a: 'Slightly warped doors can sometimes be pulled flat with new hinges. Badly twisted ones may need new doors, which can be matched in style and then finished together with the rest.',
    },
    {
      q: 'Will refinished oak cabinets still show the grain?',
      a: 'Yes, unless the grain is filled before painting. Filling gives a smooth surface; leaving it gives a textured look. It is a design choice, and samples help you decide.',
    },
    {
      q: 'What makes a refinished Sutton kitchen finish wear out early?',
      a: 'It depends on prep, product and use. Cabinets near the stove and sink take the most wear. Cleaning with mild soap and not leaving wet cloths on doors extends the finish.',
    },
    {
      q: 'Do I have to empty the cabinets?',
      a: 'Yes. Everything comes out of the boxes, and counters are cleared so they can be protected. Plan a temporary kitchen setup for the duration.',
    },
    {
      q: 'Can you paint the cabinets in my bathroom vanity too?',
      a: 'Yes, vanities are refinished the same way. Bath humidity is hard on finishes, so a moisture-resistant finish and good ventilation matter.',
    },
  ],
  links: [
    {
      label: 'Painting vs replacing kitchen cabinets',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller look at the decision.',
    },
    {
      label: 'Interior painting in Sutton',
      href: '/sutton/interior-painting',
      note: 'Walls and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Northborough',
      href: '/northborough/cabinet-refinishing',
      note: 'Kitchens in a neighboring community.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'City kitchens in older multi-family homes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'sutton/commercial-painting',
  title: 'Commercial Painting in Sutton, MA Businesses',
  description:
    'Commercial painting for Sutton, MA businesses: occupied-space scheduling, converted mill and farm buildings, storefronts, offices and common-area repaints.',
  h1: 'Commercial Painting for Sutton Businesses',
  lede:
    'Offices, shops, restaurants and mixed-use buildings painted around your hours, in a town where many commercial spaces occupy older buildings.',
  intro: [
    'Commercial space in Sutton is scattered through the villages rather than concentrated in one downtown. Businesses operate from converted older buildings, small plazas, and standalone structures along the main town roads. Several of those buildings carry history: Manchaug grew around a textile mill, Wilkinsonville around the Blackstone Canal, and both left behind buildings that now house other uses.',
    'That mix affects painting. An old mill-era building has high ceilings, masonry or wood walls, and decades of coatings, while a small plaza storefront is mostly about a quick, tidy refresh between tenants. This page explains how commercial painting is planned around a working business.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Commercial Paint Schedule Is Written',
      intro: 'These answers shape the plan more than the paint does.',
      items: [
        'When are the space’s quiet hours, including weekends and holidays?',
        'Which areas must stay open to customers or staff at all times?',
        'Is the building older, and could paint on walls or trim contain lead?',
        'Who controls the building: owner, manager or landlord, and who approves color changes?',
        'Are there fire alarm or sprinkler heads that need protecting?',
        'Where can equipment and ladders be staged without blocking exits?',
        'Do tenants or neighbors share walls, entrances or ventilation?',
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping a Sutton Shop Open While Walls Change',
      steps: [
        {
          title: 'Walk the space at the hours you operate',
          desc: 'We see when it is busy and where people actually move, then choose the areas that can be closed off first.',
        },
        {
          title: 'Phase the work',
          desc: 'Large spaces are split into zones, finished one at a time, so the whole business is never shut at once.',
        },
        {
          title: 'Work after hours when needed',
          desc: 'Odor-heavy or dusty steps can be placed before opening or after closing, with low-odor products where possible.',
        },
        {
          title: 'Protect fixtures and stock',
          desc: 'Displays, counters, equipment and inventory are moved or covered. Floors and entries are protected through each phase.',
        },
        {
          title: 'Close out with a walkthrough',
          desc: 'Touch-ups and punch-list items are handled at the end, with a review before the space returns to normal use.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Sutton',
      intro: 'Each calls for a different approach.',
      items: [
        {
          title: 'Converted mill-era and village buildings',
          text: 'High ceilings, brick or wood walls, and old coatings. Prep is heavier, and lead-safe practice applies if the paint predates 1978.',
        },
        {
          title: 'Small retail plazas',
          text: 'Storefront faces, entry doors and shared exterior walls. Consistent color across tenants is usually a landlord decision.',
        },
        {
          title: 'Professional suites with neighbors next door',
          text: 'Mostly drywall, repainted for tenant turnover or after wear. Speed and low odor matter, since neighboring suites stay occupied.',
        },
        {
          title: 'Diners and food service rooms',
          text: 'Kitchens and dining rooms need washable, durable finishes and careful scheduling around prep and service hours.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes for Common Commercial Spaces',
      columns: ['Space', 'Suggested type', 'Why'],
      rows: [
        ['Waiting rooms and offices', 'Low-odor, scrubbable eggshell', 'Handles hands and bags without marking.'],
        ['Hallways and stairwells', 'Satin or semi-gloss', 'High traffic, frequent scuffs.'],
        ['Restrooms', 'Mildew-resistant semi-gloss', 'Humidity and constant cleaning.'],
        ['Exterior storefront trim and doors', 'Exterior-grade enamel', 'Weather exposure and constant opening.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Common-Area and Tenant-Turnover Work',
      paragraphs: [
        'Many Sutton buildings are owned by one person and rented to several, so decisions about color and schedule involve more than one party. Agree on who signs off before the crew arrives, since changing a color after the first coat is expensive for everyone.',
        'Property owners with several units usually want two things: a consistent look and a short turnaround between tenants. Keeping a record of the colors and sheens used in common areas makes touch-ups match later, and it avoids repainting a whole hall because one wall was done in a different batch.',
        'For turnover, the most useful practice is a standard scope: patch, prime stains, repaint walls and doors. A clear scope lets owners compare bids and plan the vacancy window.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Windows for Commercial Work',
      items: [
        {
          title: 'Quiet cold-weather months',
          text: 'Many Sutton businesses are quieter in the cold months, which can suit interior repaints.',
        },
        {
          title: 'Spring through fall',
          text: 'Exterior work for storefronts and signage-adjacent surfaces fits warmer, drier weeks.',
        },
        {
          title: 'Around peak business weeks',
          text: 'Avoid starting a big phase just before your busiest period. Plan to finish ahead of it.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a painter work in my Sutton shop without closing it?',
      a: 'Often yes, by phasing the work and using low-odor products. Some steps, such as spraying or heavy sanding, are best placed after hours.',
    },
    {
      q: 'My office is in an old mill-era building. Is there anything special about painting it?',
      a: 'Older coatings may contain lead, and masonry or tall walls need different prep. Ask about lead-safe handling if the building predates 1978.',
    },
    {
      q: 'Who decides the exterior color of a plaza storefront?',
      a: 'Usually the landlord or property manager, sometimes with guidelines for tenants. Check your lease before choosing a color.',
    },
    {
      q: 'How do I compare commercial paint bids?',
      a: 'Compare scope first: areas, coats, prep, protection and schedule. Bids that look cheaper often leave things out.',
    },
    {
      q: 'Can you paint over a repainted sign area or wall graphics?',
      a: 'The surface needs to be clean and primed before painting over graphics. Vinyl graphics are usually removed first.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and choosing finishes.',
    },
    {
      label: 'Commercial painting in Grafton',
      href: '/grafton/commercial-painting',
      note: 'A neighboring business community.',
    },
    {
      label: 'Commercial painting in Shrewsbury',
      href: '/shrewsbury/commercial-painting',
      note: 'Larger retail and office corridors nearby.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and your hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'sutton',
  title: 'Painting Contractor in Sutton, MA',
  description:
    'Painting in Sutton, MA across five villages: interior, exterior, cabinet refinishing and commercial work, with notes on local house types and the weather.',
  h1: 'Painting in Sutton, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting for a town of five villages in Worcester County.',
  intro: [
    'Sutton covers nearly 34 square miles in the Blackstone Valley, and its five villages are Manchaug, South Sutton, Sutton Center, West Sutton and Wilkinsonville. Houses range from farmhouses and village homes that predate the twentieth century to newer houses built from the 1970s on. Mass Painters Pro serves Massachusetts, and homeowners and businesses here can request a free estimate through the form on this site.',
    'Sutton is spread out, so there is no single downtown where every job looks alike; a Manchaug mill-era house and a newer house on a quiet road ask different things of a painter. This page is a map of how painting works in Sutton. It points you to the right service page, and explains what local conditions, from historic districts to winter cold, mean for the work.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Five Villages, Five Kinds of Painting Job',
      intro: 'Each village has its own housing history.',
      items: [
        {
          title: 'Manchaug',
          text: 'A mill village whose textile mill closed in 1921. Its company-owned housing was sold after the 1927 bankruptcy, so many houses are modest, closely built and old, and the Manchaug Village Historic District was listed on the National Register in 2018.',
        },
        {
          title: 'Wilkinsonville',
          text: 'Grew with the Blackstone Canal after it opened in 1828. Older houses and mill-era buildings are common, and the canal district is on the National Register.',
        },
        {
          title: 'Sutton Center',
          text: 'The town’s old center, listed on the National Register in 2001. Expect early houses with many layers of paint.',
        },
        {
          title: 'West Sutton and South Sutton',
          text: 'More rural, with farms and houses along longer roads. West Sutton is a National Register district, also listed in 2001.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Sutton’s Weather Does to Paint',
      paragraphs: [
        'Sutton records about 49 inches of precipitation a year and temperatures from -28 to 98 degrees F. Coatings outside need prep that handles that range, and the schedule has to respect temperature and drying limits.',
        'Because houses are spread out and often wooded, exposure varies from wall to wall. That is why the exterior page treats each side of the house differently.',
        'Indoors, the weather shows up as seasonal cracks in old plaster and as humidity that slows drying in July. Neither is a reason to delay a project, but both change how a careful painter schedules coats and how long a room stays closed.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Choosing Where to Start',
      steps: [
        {
          title: 'Outside first if water is getting in',
          desc: 'Peeling, open joints and soft wood come before color. Fix the envelope, then repaint it.',
        },
        {
          title: 'Rooms next',
          desc: 'Interior repainting follows any exterior repair, so new leaks do not stain fresh ceilings.',
        },
        {
          title: 'Kitchen cabinets with the rooms',
          desc: 'Cabinets can be refinished the same season as the kitchen walls so colors are chosen together.',
        },
        {
          title: 'Commercial space on its own schedule',
          desc: 'Businesses are planned around hours, not seasons.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Know Before Requesting a Sutton Estimate',
      items: [
        'Which village is the property in?',
        'When was it built?',
        'Is the exterior failing, or is it only the color?',
        'Which rooms are the priority?',
        'Are there stains, cracks or wallpaper?',
        'Does the building have a landlord or association with color rules?',
      ],
    },
    {
      kind: 'compare',
      heading: 'The Four Services at a Glance',
      columns: ['Service', 'Typical Sutton property', 'Page'],
      rows: [
        ['Interior painting', 'Farmhouses, village houses, newer homes', 'Interior page'],
        ['Exterior painting', 'Wood, shingle and vinyl houses', 'Exterior page'],
        ['Cabinet refinishing', 'Older and builder-grade kitchens', 'Cabinet page'],
        ['Commercial painting', 'Plazas, offices, converted older buildings', 'Commercial page'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Sutton',
      items: [
        { title: 'Colors chosen by the woodstove', text: 'Plan, choose colors and do interior and cabinet work.' },
        { title: 'Post-thaw siding walk', text: 'Inspect siding after the thaw, and book exterior work.' },
        { title: 'Warm-weather exteriors', text: 'Prime time for exteriors, with attention to humid days.' },
        { title: 'Final dry weeks for siding', text: 'Last exterior window before cold nights, and a busy time for interiors.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does Mass Painters Pro serve every village in Sutton?',
      a: 'The company serves Massachusetts, and Sutton homeowners can use the estimate form to describe the property and its village.',
    },
    {
      q: 'Which Sutton villages are historic districts?',
      a: 'Sutton Center and West Sutton were listed on the National Register in 2001, Manchaug Village in 2018, and the Blackstone Canal district in 1995. Listing is not the same as a local review rule, so ask the town about your address.',
    },
    {
      q: 'Is lead paint a concern in Sutton houses?',
      a: 'It can be in houses built before 1978. Federal rules require paid contractors to use lead-safe practices in those homes.',
    },
    {
      q: 'How do I get an estimate for a Sutton property?',
      a: 'Use the online form on the site. Describing the village, the age of the building and the work you want helps.',
    },
    {
      q: 'Can interior and exterior work be done together?',
      a: 'Often yes, though exterior timing depends on weather. Many owners do interiors in the cold months and exteriors in the warm ones.',
    },
  ],
  links: [
    { label: 'Interior painting in Sutton', href: '/sutton/interior-painting', note: 'Rooms, plaster and trim.' },
    { label: 'Exterior painting in Sutton', href: '/sutton/exterior-painting', note: 'Siding, trim and weather.' },
    { label: 'Cabinet refinishing in Sutton', href: '/sutton/cabinet-refinishing', note: 'Kitchens and vanities.' },
    { label: 'Commercial painting in Sutton', href: '/sutton/commercial-painting', note: 'Offices, shops, plazas.' },
    { label: 'Painting in Grafton', href: '/grafton', note: 'The neighboring town to the north.' },
  ],
};

export const suttonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const suttonHub: LocalPage = hub;
