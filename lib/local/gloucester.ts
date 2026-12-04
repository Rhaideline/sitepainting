import type { CityProfile, LocalPage } from './types';

/*
 * GLOUCESTER, MA research notes.
 *
 * Gathered from web search results (city survey update plan 2012, NeighborhoodScout
 * and City-Data neighborhood profiles, USPS ZIP listings, MAPC downtown market
 * analysis 2014, Gloucester EDIC pages). The city website refused automated
 * connections, so no official page was opened and `permits` is intentionally empty:
 * pages tell homeowners to ask the city about review rather than quoting a rule.
 */

export const gloucesterProfile: CityProfile = {
  slug: 'gloucester',
  county: 'Essex County',
  zips: ['01930', '01931 (PO boxes)'],
  areas: [
    'Downtown (Main Street and Rogers Street)',
    'East Gloucester',
    'Rocky Neck',
    'Annisquam',
    'Bay View',
    'Lanesville',
    'Folly Cove',
    'Hodgkins Cove',
    'Magnolia',
    'West Gloucester',
    'Riverdale',
  ],
  housing:
    'Gloucester has very few modern houses and many that are more than a century old. Neighborhood data for Annisquam shows roughly half its homes built in 1939 or earlier, and Magnolia and Annisquam/Bay View both show many pre-1939 homes with a smaller band from 1940 to 1969. The villages along the shore, including Annisquam, Lanesville and Bay View, read as shingled seaside villages, and a noticeable share of homes there are seasonally occupied.',
  ground:
    'Cape Ann is rocky, with granite close to the surface, and the city is wrapped in salt water: Gloucester Harbor, Ipswich Bay on the north shore, the Annisquam River and the open Atlantic. Lanesville faces Ipswich Bay along a rocky northern coast tied historically to granite quarrying. Wind-driven salt spray, fog and freeze-thaw cycles reach almost every exterior surface.',
  landmarks: [
    'Gloucester Harbor',
    'Rocky Neck',
    'Annisquam River',
    'Ipswich Bay',
    'Good Harbor Beach',
    'Maritime Gloucester on Harbor Loop',
    'Blackburn Industrial Park',
    'Cape Ann Industrial Park',
  ],
  roads: ['Route 128', 'Route 127', 'Main Street', 'Rogers Street', 'Washington Street', 'Eastern Avenue'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'gloucester/interior-painting',
  title: 'Interior Painting in Gloucester, MA | Old Homes',
  description:
    'Interior painting for Gloucester, MA homes: plaster walls, century-old trim, damp seasonal cottages and lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting for Gloucester Homes Built Long Before Drywall',
  lede:
    'Plaster that has moved for a hundred years, trim with many coats on it and rooms that sit damp off-season: how interior work is planned on Cape Ann.',
  intro: [
    'Walk through the shore villages of Gloucester and the housing tells you what an interior painter is up against. Neighborhood data for Annisquam shows about half its homes built in 1939 or earlier, and Magnolia and Bay View show the same older core with a smaller group from 1940 to 1969. Citywide there are very few modern houses and many that are past a century old. Inside, that means plaster, wide casings, steep stairs and rooms nobody ever squared.',
    'It also means paint history. A window casing in a house like this can carry a dozen layers, and some of the oldest ones may contain lead. A good interior job here starts with finding out what is on the wood and the walls, then choosing methods that keep dust out of your lungs, not with a color deck.',
    'Salt air matters indoors too. Houses a few hundred feet from the water take on humidity every summer, and a share of homes in the village neighborhoods are only lived in part of the year. Paint that is applied over damp plaster or in a closed-up cottage behaves differently from paint in a heated suburban den, and the plan should say so.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Cape Ann House Before Picking a Color',
      paragraphs: [
        'Before anyone opens a can, the first walk-through in a Gloucester house should be about surfaces. Tap the walls: plaster over wood lath sounds different from plaster over rock lath, and both sound different from a later drywall patch. Run a light across the ceiling at a low angle to find the ripples where old repairs sit. Look at the window sills for blistered paint, which usually means moisture moving through the wall rather than a bad paint job.',
        'Rooms in older shore houses are rarely uniform. A kitchen may have been opened up in the 1960s with gypsum board, while the dining room next to it keeps its original plaster and a picture rail. Painting both with the same product and method gives two different results, so the estimate should describe each room by its surface, not by square footage alone.',
        'Ask the painter to point out what they will repair, what they will only cover, and what they recommend leaving alone. A hairline plaster crack on an old ceiling is often better filled flexibly and accepted than chased with rigid patching compound that cracks again by February.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Painter Walking Through Your Annisquam or Magnolia House',
      intro: 'Bring this list to the estimate. The answers show whether the person understands old houses.',
      items: [
        'How will you check for lead in the paint on casings, doors and windows before sanding anything?',
        'Which rooms have plaster and which have drywall, and will you prime them differently?',
        'How do you handle the cracks that open and close with the seasons in my plaster?',
        'What happens to the layers on my trim: stripped, scraped and feathered, or filled and sanded smooth?',
        'Is any room damp, and how will you tell if moisture is the real reason paint is peeling?',
        'How will floors, stair treads and built-in cabinets be protected in rooms with tight clearances?',
        'If the house sits empty part of the year, can the work be sequenced so I do not need to be there daily?',
        'Which sheen do you suggest for each room, and why?',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Century-Old Gloucester Interiors Hide Under the Surface',
      intro: 'Four conditions that turn up again and again in houses from the fishing-port era.',
      items: [
        {
          title: 'Casings built up like layer cake',
          text: 'Trim around doors and windows that has been painted every decade or two. Detail softens, edges round over and flaking may expose older coats underneath, which is the reason lead-safe handling matters.',
        },
        {
          title: 'Sweating plaster on an exterior wall',
          text: 'Walls facing the harbor can run cold and collect condensation. Paint over that moisture lifts in patches, so the damp has to be addressed before coating.',
        },
        {
          title: 'Wallpaper ghosts from three eras',
          text: 'Seasonal cottages and village homes often carry paper layered over paper. Removal can pull plaster skim with it, and a skim coat may be the honest fix.',
        },
        {
          title: 'Stairwells nobody can reach',
          text: 'Steep, narrow stair halls in tall village houses need scaffolding or a ladder setup that works on stairs. It is a matter of access, not difficulty, and should be priced as such.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work Inside a Shingled Village House',
      intro: 'A sensible sequence for a room-by-room repaint of a Gloucester home with original plaster and trim.',
      steps: [
        {
          title: 'Test the paint, then set the lead plan',
          desc: 'For a house with pre-1978 paint, testing the surfaces to be disturbed comes before sanding. The result decides whether you need containment, wet methods and HEPA cleanup.',
        },
        {
          title: 'Empty the room, or pull furniture to the middle',
          desc: 'Floors get covered with taped paper, and registers, outlet covers and hardware come off and are bagged by room.',
        },
        {
          title: 'Repair the plaster',
          desc: 'Cracks are opened slightly and filled, loose sections are re-secured or cut back, and patches are feathered so they do not telegraph through the finish.',
        },
        {
          title: 'Prime where the surface changes',
          desc: 'Bare plaster, stain-blocked water marks and sanded trim all want a primer suited to them. Skipping this step is why some repaints look patchy after a month.',
        },
        {
          title: 'Ceilings first, walls second, trim last',
          desc: 'Drips fall on surfaces that are painted next, not ones that are finished. Trim gets two coats with light sanding between them.',
        },
        {
          title: 'Walk it with the light on',
          desc: 'Side lighting from a window exposes holidays and lap marks that normal room light hides. Touch-ups happen before the tape comes down.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Plaster, Trim and Damp-Prone Rooms',
      intro: 'A general guide. The right sheen depends on the wall condition and how the room is used.',
      columns: ['Surface', 'Sheen that usually works', 'Why', 'Watch for'],
      rows: [
        ['Original plaster walls', 'Flat or matte', 'Soft sheen hides the waves and trowel marks old plaster always has.', 'Marks from hands and furniture; a washable matte helps.'],
        ['Door and window casings', 'Satin or semi-gloss', 'Wipes clean and defines the trim against the wall.', 'Gloss magnifies every sanding flaw, so surface prep matters more.'],
        ['Bathrooms and kitchens near the harbor', 'Satin', 'Handles humidity and cleaning better than flat.', 'Poor ventilation will beat any paint.'],
        ['Ceilings with old patches', 'Flat', 'Least reflective option, so repairs vanish.', 'Water stains need blocking primer first.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Indoor Work Around the Shore Calendar',
      items: [
        { title: 'Off-season stretch, fall into spring', text: 'Closed-up cottages and summer homes are easiest to schedule when the owners are away, and heated rooms cure paint more predictably than damp unheated ones.' },
        { title: 'Humid midsummer', text: 'Open windows help ventilation but can also slow drying in muggy weather. Dehumidifiers earn their keep in sea-level rooms.' },
        { title: 'Pre-season refresh before guests arrive', text: 'Rental and seasonal owners often want rooms done before the busy months. Booking early avoids the crowded weeks.' },
        { title: 'Dry-heat months and new plaster cracks', text: 'Dry heated air shows up as new plaster cracks; spring is a good time to reassess before repainting.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead-Safe Habits Worth Insisting On',
      paragraphs: [
        'Many Gloucester houses predate 1978, so the practical rule is to treat old paint as lead-bearing until tested. That affects dust control, how scraping is done, how rooms are sealed and what the cleanup looks like. The state lead paint article on this site covers the background in more depth.',
        'If young children or someone who is pregnant lives in the house, tell the painter early. It changes the schedule and the containment, and it is a normal request.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it safe to sand the old trim in my Gloucester house?',
      a: 'Not until you know what is in the paint. Houses built before 1978 may have lead in older layers, so the usual approach is to test first and then use wet scraping, containment and HEPA cleanup instead of dry sanding.',
    },
    {
      q: 'Why does paint keep peeling on the walls facing the water?',
      a: 'Cold exterior walls near the harbor can collect condensation and moisture moving through from outside. Fresh paint sits on a damp surface and lifts. Finding the source of moisture comes before repainting.',
    },
    {
      q: 'Can plaster cracks in an old Cape Ann house be fixed for good?',
      a: 'Often only partly. Old plaster moves with humidity and temperature, so flexible fillers and realistic expectations last longer than rigid patches. A good painter will explain which cracks may return.',
    },
    {
      q: 'Do I need to be home while the work happens in my seasonal cottage?',
      a: 'Not necessarily. Many owners arrange access, agree on a color schedule in writing and review the work by photos or a final walkthrough. Discuss it at the estimate stage.',
    },
    {
      q: 'Should I paint the trim and walls in the same visit?',
      a: 'Usually yes, in the right order: ceilings, walls, then trim. Doing the trim separately months later often leaves a visible mismatch in sheen and cleanliness.',
    },
    {
      q: 'How do I choose a color for a dark Gloucester room with small windows?',
      a: 'Test large swatches on two walls and look at them morning, noon and evening. Harbor light shifts a lot with fog and season, and a color that looks right in July can go gray in February.',
    },
  ],
  links: [
    { label: 'Exterior painting in Gloucester', href: '/gloucester/exterior-painting', note: 'The same houses seen from the outside, with salt and wind in mind.' },
    { label: 'Cabinet refinishing in Gloucester', href: '/gloucester/cabinet-refinishing', note: 'Kitchens in older houses often get refreshed alongside the rooms.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading before any pre-1978 prep work.' },
    { label: 'Interior painting in Salem', href: '/salem/interior-painting', note: 'Another North Shore city with a large stock of old houses.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'gloucester/exterior-painting',
  title: 'Exterior Painting in Gloucester, MA: Salt & Spray',
  description:
    'Exterior painting for Gloucester, MA: shingles and clapboard facing the harbor and Ipswich Bay, salt spray, fog and short season windows. Free estimate.',
  h1: 'Exterior Painting on Cape Ann: Salt, Fog and Wind Off the Water',
  lede:
    'How shingles, clapboards and trim hold paint when the weather comes from the Atlantic, and what to ask before the scaffolding goes up.',
  intro: [
    'Almost nothing in Gloucester is far from salt water. The harbor, the Annisquam River, Ipswich Bay along the rocky northern shore near Lanesville and the open ocean east of Rocky Neck all send wind-driven spray inland. A house on Eastern Avenue and a house in Riverdale face very different exposure, and a good painting plan reflects that difference instead of treating the city as one uniform climate.',
    'Add fog, which keeps wood damp through mornings in spring and early summer, and freeze-thaw cycles that open every small gap in winter, and exterior coatings on Cape Ann work harder than in an inland suburb. Paint here does not usually fail from age alone. It fails where water got in, stayed in and had nowhere to go.',
    'That is why prep, substrate repair and drying time matter more than color on a Gloucester exterior, and why the best moment to plan is well before the season you want the work done.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Weather Off the Atlantic Breaks Down a Paint Film',
      intro: 'Four forces that show up in different spots on a Gloucester house.',
      items: [
        { title: 'Spray crust on the harbor side', text: 'Salt dries on siding and trim, pulls moisture from the air and keeps surfaces damp. Rinsing before repainting and using suitable primers helps coatings bond.' },
        { title: 'Fog-damp clapboards on the shaded side', text: 'North faces and spots under trees hold moisture, so mildew shows first and paint dries slowly. Cleaning and ventilation come before coating.' },
        { title: 'Wind-driven rain behind the shingles', text: 'Gusts push water sideways under trim boards and into end grain. Caulk and flashing details matter more than another coat.' },
        { title: 'Winter ice in open sill joints', text: 'Water in cracks freezes and widens them each winter. Open joints at window sills, corners and butt ends are the first spots to flake.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Shingles, Clapboard and Trim: Different Rules for Each',
      intro: 'Cape Ann houses mix cladding types, sometimes on one facade.',
      columns: ['Surface', 'Typical prep', 'Coating approach', 'Common problem here'],
      rows: [
        ['Cedar shingles in the villages', 'Wash, let dry, replace split shingles, brush or spray into the gaps', 'Solid or semi-transparent stain or paint, applied so all edges are covered', 'Back-priming is rarely possible, so moisture exits slowly.'],
        ['Wood clapboard on older downtown houses', 'Scrape loose paint, sand edges, prime bare wood, caulk joints', 'Oil-based or high-quality acrylic systems per condition', 'Lead in old layers; wet scraping and cleanup needed.'],
        ['Window and door trim', 'Replace rot, glaze, prime, caulk', 'Two coats of exterior trim paint', 'Rot at the bottom of sills and casings from standing water.'],
        ['Porch decks and rails', 'Check for rot, sand, prime', 'Porch-rated paint or deck coating', 'Salt and constant moisture; frequent recoating.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Goes On Before Paint Touches a Harbor-Side House',
      steps: [
        { title: 'Inspect from the ground and the ladder', desc: 'Look for open joints, soft wood, failed caulk and stains that trace water paths. The list becomes the repair scope.' },
        { title: 'Wash away the salt', desc: 'Low-pressure washing removes spray residue, mildew and chalk. High pressure can drive water behind the shingles, so it is used with care.' },
        { title: 'Let the wood dry', desc: 'Fog and rain are frequent. Wood that is damp at the time of coating traps moisture, so schedules allow for drying days.' },
        { title: 'Scrape, sand and make repairs', desc: 'Loose paint comes off, rot is cut out and replaced, and any pre-1978 paint is handled with lead-safe practices.' },
        { title: 'Prime bare and repaired areas', desc: 'Primer seals the wood and gives the finish something to hold. This step is often what separates a five-year job from a ten-year one.' },
        { title: 'Caulk, then two finish coats', desc: 'Joints get flexible exterior caulk, and the finish is applied in conditions the product label allows, including temperature and dew point.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Finding a Working Window on Cape Ann',
      intro: 'Exterior painting depends on dry surfaces and moderate temperatures, and the shore moves both around.',
      items: [
        { title: 'Late-May dry spell on the shore', text: 'Good once the wood has dried out from winter, but fog and cool mornings can delay starts. Watch the dew point as well as the forecast.' },
        { title: 'Midsummer sun on south walls', text: 'Longer days and drier stretches help, though midday sun on a south wall can flash-dry paint. Painting follows the shade around the house.' },
        { title: 'September and early October on Cape Ann', text: 'Often the steadiest weather on the shore. Nights get cooler, so late afternoon coating needs time to set before dew arrives.' },
        { title: 'Planning months after Thanksgiving', text: 'Most exterior coatings need temperatures above a minimum to cure. Use these months for planning, color decisions and ordering any carpentry.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask About Your Gloucester Exterior Estimate',
      items: [
        'How will you deal with salt residue and mildew before coating?',
        'Which sides of the house get the most spray or the least sun, and how does that change the plan?',
        'How are you handling rotten trim and sills: replace, patch or cover?',
        'Is lead-safe work planned for the pre-1978 layers?',
        'What happens if fog or rain interrupts the schedule?',
        'Will you caulk every joint, and what product will you use?',
        'How many coats are quoted, and are the repairs itemized?',
        'If my house is within Central Gloucester, who is checking whether a visible change needs city review?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Color, Character and the Question of Review',
      paragraphs: [
        'Gloucester has one local historic district, Central Gloucester, designated in 1977, and its commission reviews exterior features visible from a public way. We did not open the city page on color review, so we cannot state what it requires for paint. If your house sits in the district, ask the city before choosing a new color or changing materials.',
        'Outside the district, color is a personal and neighborhood decision. Gray-brown weathered shingles, white clapboard, deep reds and harbor blues are all seen around the city. Test swatches in place, on the side of the house that gets the strongest light, and look at them in fog as well as sun.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near the water need repainting in Gloucester?',
      a: 'It depends on exposure, siding and prep, so there is no fixed number. Surfaces facing spray and sun tend to wear first; shaded sides tend to grow mildew. An annual walk-around to catch cracks and flaking early extends the life of the coating.',
    },
    {
      q: 'Should I stain or paint my cedar shingles?',
      a: 'Both are used. Stain lets the grain show and is simpler to renew, while paint offers a solid color and more film protection. The choice depends on condition and the look you want, and a painter can show samples on your own shingles.',
    },
    {
      q: 'Is pressure washing safe for old shingles near the harbor?',
      a: 'Low pressure is. High pressure can push water behind shingles and damage soft cedar. Many painters use gentler washing with cleaner and let the surface dry fully.',
    },
    {
      q: 'Do I need permission to repaint my house in the Central Gloucester district?',
      a: 'The district is reviewed by a city commission for visible exterior changes. Whether a repaint in the same color needs sign-off is a question for the city, so check before starting.',
    },
    {
      q: 'Why did my new paint blister within a couple of years?',
      a: 'Blisters often come from moisture trapped in the wood, applied-over dampness or skipped primer. Fog and wind-driven rain make Gloucester houses especially vulnerable when prep is rushed.',
    },
  ],
  links: [
    { label: 'Interior painting in Gloucester', href: '/gloucester/interior-painting', note: 'What happens inside the same old houses.' },
    { label: 'Commercial painting in Gloucester', href: '/gloucester/commercial-painting', note: 'Waterfront storefronts face the same weather.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product background for coastal exposure.' },
    { label: 'Exterior painting in Salem', href: '/salem/exterior-painting', note: 'Another coastal North Shore city.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'gloucester/cabinet-refinishing',
  title: 'Cabinet Refinishing in Gloucester, MA Kitchens',
  description:
    'Cabinet refinishing in Gloucester, MA: older shore-house kitchens, small layouts, humid air and the refinish-or-replace decision. Request a free estimate.',
  h1: 'Cabinet Refinishing for Gloucester Kitchens Big and Small',
  lede:
    'Compact kitchens, worn finishes and boxes that are still solid: when refinishing makes sense and what the job really involves.',
  intro: [
    'Kitchens in Gloucester houses reflect the houses themselves. Many were built before 1939, then remodeled once or twice. The result is often a small or oddly shaped room with a mix of original built-ins, 1960s plywood boxes and newer additions. The cabinets may be worn, but the cases are frequently sturdier than anything sold off the shelf today.',
    'Refinishing is worth considering when the boxes are sound, the layout works and the problem is the finish: yellowed varnish, chipped paint around the stove, sticky doors above the range. It is less useful when the layout is the problem or the boxes have swollen from water, and an honest estimate should separate the two.',
    'Salty, humid air adds a local twist. Kitchens near the harbor and in seasonal homes see swings in moisture, and finishes that are not properly prepared or cured can fail at door edges first.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Plain Comparison for Older Kitchens',
      intro: 'The right choice depends on the boxes, the layout and your plans for the room.',
      columns: ['Option', 'Good when', 'Less suitable when', 'Disruption'],
      rows: [
        ['Refinish existing doors and boxes', 'Cases are solid, layout works, finish is worn or dated', 'Boxes are swollen, sagging or poorly laid out', 'Doors leave the house for part of the job; boxes are done in place.'],
        ['Reface with new door fronts', 'You want a new door style and keep the boxes', 'Boxes need repair or do not fit modern appliances', 'Moderate; new fronts must be ordered and fitted.'],
        ['Replace the cabinets', 'The layout needs to change or boxes are failing', 'Boxes are fine and budget is tight', 'Highest; may involve plumbing, electrical and flooring.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Problems Common in Shore Kitchens',
      items: [
        { title: 'Grease film on doors by the range', text: 'Years of cooking leave an invisible layer that stops new paint from bonding. Degreasing before sanding is essential.' },
        { title: 'Swollen edges near the sink', text: 'Repeated moisture can push veneer or particleboard past the point of a good finish. Fix or replace those pieces before coating.' },
        { title: 'Yellowed oil-based topcoat', text: 'Older enamel yellows with time, especially in light colors. A fresh finish needs the old surface cleaned and scuffed.' },
        { title: 'Hardware holes that no longer line up', text: 'Changing pulls means filling old holes and drilling new ones before finishing, not after.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinishing Job Moves Through the House',
      steps: [
        { title: 'Label, remove and protect', desc: 'Doors, drawer fronts and hardware are numbered so they return to the same opening. Counters, floors and appliances are masked.' },
        { title: 'Degrease and clean thoroughly', desc: 'Cooking residue is the main reason refinished cabinets peel. This is where much of the time goes.' },
        { title: 'Repair dings and open joints', desc: 'Dents are filled, open miters are closed and loose face frames are re-secured.' },
        { title: 'Sand and prime with a bonding primer', desc: 'A primer designed for slick or previously coated surfaces gives the topcoat something to hold on to.' },
        { title: 'Spray or brush the finish coats', desc: 'Sprayed finishes tend to look smoother; brushed finishes are more forgiving on site. Either can work with proper technique.' },
        { title: 'Cure, then rehang', desc: 'Doors are reinstalled only once the coating has hardened enough to resist marks, and soft-close hardware can be added at that stage.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Refinishing Cabinets in an Older Home',
      items: [
        'Are the cabinet boxes solid, level and well attached to the wall?',
        'Does the layout give you the counter space and storage you need, or is replacement the honest answer?',
        'Which finish will you live with: painted, stained, or glazed?',
        'Where will doors dry and cure during the job?',
        'Will hardware change, and have old holes been planned for?',
        'If pre-1978 paint is on the cabinets or trim nearby, how will sanding be controlled?',
        'How long until the kitchen can be used normally again?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Kitchens, Big Decisions on Cape Ann',
      paragraphs: [
        'Many Gloucester kitchens are modest: a galley tucked behind a dining room, a corner in a seasonal cottage or a renovated space in a multi-family house near downtown. Because the cabinets are few, finish quality shows. Doors and drawer fronts at eye level get inspected every day, so a smooth flat finish matters more than a fast one.',
        'Color choices carry more weight too. Light colors make a small room feel larger but show wear; deep blues and greens hide it but make dark rooms darker. Painting a test door and living with it for a few days is a cheap way to avoid regret.',
        'Keep an eye on ventilation. A fan that actually moves air outside reduces the humidity and grease that wear on any finish, new or old.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Humidity',
      items: [
        { title: 'Cold, dry kitchen weeks', text: 'Heated air is dry, which helps coatings cure, though doors need space to rest flat without dust.' },
        { title: 'Foggy April and May mornings', text: 'Fog and rain raise humidity. Ask how the finisher controls moisture during spraying and curing.' },
        { title: 'Humid July for sprayed doors', text: 'Warm temperatures speed drying, but high humidity can slow hardening. Air movement and dehumidifiers help.' },
        { title: 'Before guests or rentals', text: 'Seasonal owners often want the kitchen ready before the busy months; book early to avoid a crowded calendar.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painted kitchen cabinets in an old Gloucester house be refinished without replacing them?',
      a: 'Often yes, if the boxes are solid and the layout works. The finish is the part that changes. Boxes that are swollen, sagging or loose from the wall usually need repair or replacement first.',
    },
    {
      q: 'Will refinished cabinets hold up near a sink in a damp coastal home?',
      a: 'A properly cleaned, primed and coated surface can handle everyday kitchen moisture. Constant wetness at a leaking sink base will damage any finish, so fix leaks before refinishing.',
    },
    {
      q: 'Is it better to paint or stain my cabinets?',
      a: 'Painting hides wear and changes color completely. Staining keeps the wood visible but requires sound wood and a close color match to the old finish. Dark stains over light wood and the reverse are harder and may require stripping.',
    },
    {
      q: 'How long are my doors out of the house during refinishing?',
      a: 'It depends on the finisher and the system. Doors and drawer fronts often leave for part of the job while boxes are done in place. Ask for the plan in writing so you know when the kitchen is usable.',
    },
    {
      q: 'Can I change the hardware style when I refinish?',
      a: 'Yes. New pulls and hinges are easiest to plan before finishing, because old holes can be filled and redrilled before the coating goes on.',
    },
  ],
  links: [
    { label: 'Interior painting in Gloucester', href: '/gloucester/interior-painting', note: 'Walls and trim around the kitchen can be done alongside.' },
    { label: 'Kitchen cabinet painting vs. replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A general guide to the decision.' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'Understanding sheen choices for cabinet doors.' },
    { label: 'Cabinet refinishing in Salem', href: '/salem/cabinet-refinishing', note: 'Another North Shore city with older kitchens.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your kitchen through the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'gloucester/commercial-painting',
  title: 'Commercial Painting in Gloucester, MA Businesses',
  description:
    'Commercial painting in Gloucester, MA: Main Street and Rogers Street storefronts, waterfront weather, industrial parks and occupied-space scheduling.',
  h1: 'Commercial Painting Along the Gloucester Waterfront and Beyond',
  lede:
    'Storefronts, restaurants, offices and industrial units: planning paint work around customers, tides of tourists and salt air.',
  intro: [
    'Gloucester has several distinct business districts, and each asks something different from a painter. Downtown, Main Street runs from Washington Street to Pleasant Street, with Rogers Street running parallel toward the waterfront and restaurants lining the harbor side. A few minutes away, Blackburn Industrial Park and Cape Ann Industrial Park together hold more than 130 businesses and account for about 15 percent of the city workforce.',
    'A restaurant on Rogers Street, a gallery on Main Street, an office in a converted building and a unit at Blackburn have little in common except that their paint has to work while people are using the space. The right plan is built around hours, deliveries and customer flow, not just surfaces.',
    'The weather adds one more variable. Waterfront storefronts take salt spray and wind on the exterior, and kitchens, entries and restrooms take heavy daily wear inside. Scheduling and product choice should reflect both.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting Around Customers: A Sequence for Occupied Storefronts',
      intro: 'How a job can run without closing the doors for long.',
      steps: [
        { title: 'Walk the space at its busiest and its quietest', desc: 'Seeing when deliveries arrive and customers peak shows the real windows for noisy or smelly work.' },
        { title: 'Split the space into zones', desc: 'Sections are painted one at a time so entries, restrooms and service areas stay available.' },
        { title: 'Use low-odor products where it matters', desc: 'Dining rooms, galleries and offices benefit from low-odor coatings and ventilation plans.' },
        { title: 'Work after hours where needed', desc: 'Evening and early-morning shifts avoid disruption; discuss access, alarms and keys up front.' },
        { title: 'Protect displays and equipment', desc: 'Stock, art, kitchen equipment and electronics are covered or moved, and the plan names who does what.' },
        { title: 'Final walkthrough with the manager', desc: 'Touch-ups and cleanup happen before the space reopens fully, and sign-off is simple and documented.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Business Types Along Main Street, Rogers Street and Harbor Loop',
      items: [
        { title: 'Restaurants and bars facing the harbor', text: 'Kitchens need washable finishes and dining rooms need a fresh look between seasons. Exterior trim fights spray and wind.' },
        { title: 'Galleries and shops downtown', text: 'Clean walls, careful lighting and quick turnaround matter most. Window trim and signage frames are visible every day.' },
        { title: 'Marine and waterfront operations', text: 'Buildings near docks need coatings that tolerate constant salt and moisture and a schedule that works around working hours.' },
        { title: 'Offices and clinics', text: 'Low-odor, quick-curing products and after-hours scheduling help keep patients and staff comfortable.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes Where: Waterfront Restaurant to Blackburn Unit',
      columns: ['Space', 'Common finish', 'Reason', 'Consideration'],
      rows: [
        ['Restaurant kitchens', 'Semi-gloss or washable epoxy-type coatings', 'Cleaning and moisture resistance', 'Health inspection expectations; ask what the local health agent wants.'],
        ['Dining rooms and galleries', 'Matte to eggshell', 'Soft light and fewer reflections', 'Scuff marks in high-traffic areas.'],
        ['Industrial units', 'Durable enamels, floor coatings', 'Abrasion and chemical wear', 'Substrate prep on concrete and metal.'],
        ['Exterior storefront trim', 'Exterior-grade enamel', 'Salt, sun and wind', 'More frequent maintenance near the water.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Hiring a Painter for a Gloucester Business',
      items: [
        'What hours can the painters work, and how will deliveries and customers be handled?',
        'Which areas must remain open during the job?',
        'What odor level and drying time should I expect from the products?',
        'Who protects inventory, displays and equipment?',
        'Is the building older, and could pre-1978 paint be involved?',
        'Who coordinates with a landlord, property manager or neighboring tenants?',
        'How will the exterior hold up to salt and wind?',
        'What is the plan for punch-list items after the main work?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Industrial Parks Versus the Downtown Grid',
      paragraphs: [
        'Blackburn Industrial Park is reached from Route 128 at Blackburn Circle, and Cape Ann Industrial Park sits on Kondelin Road. Their buildings tend to be larger, newer and more utilitarian than downtown storefronts. Painting there is often about walls, steel, doors, floors and signage, scheduled around shifts and shipping rather than foot traffic.',
        'Downtown buildings are older, closer together and more varied. Access can mean sidewalks, narrow alleys and shared walls, so planning for lifts, scaffolding and loading is part of the estimate. Some downtown properties may sit within Central Gloucester, where a city commission reviews visible exterior changes; ask the city before changing a storefront color.',
        'In both settings, clear communication with the property owner, the tenants and any neighbors heads off most problems before they start.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Working Around the Tourist Calendar',
      items: [
        { title: 'Quiet months', text: 'Fall through spring is the easiest time for interior projects in visitor-driven businesses.' },
        { title: 'Pre-season refresh', text: 'Spring is when many owners freshen entries and trim. Booking early avoids the rush.' },
        { title: 'Peak summer', text: 'Exterior work happens in the heat and crowds; plan around access, parking and sidewalk use.' },
        { title: 'Festival and event weekends downtown', text: 'Avoid scheduling during events and festivals that bring heavy foot traffic.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Gloucester restaurant be repainted without closing for a long time?',
      a: 'Often the work is done in zones or after hours so the business can remain open or close for a short window. The plan depends on layout, kitchen use and what the health department expects.',
    },
    {
      q: 'What paint works for a storefront facing the harbor?',
      a: 'An exterior-grade system chosen for salt, sun and wind, applied over properly prepared surfaces. The product name matters less than the cleaning, priming and caulking before it.',
    },
    {
      q: 'How do I plan painting in a unit at Blackburn Industrial Park?',
      a: 'Start with the surfaces: drywall, block, steel or concrete each need different prep. Then plan around shifts, shipping and any landlord rules for access.',
    },
    {
      q: 'Do I need landlord approval before repainting my leased downtown space?',
      a: 'Usually the lease governs color and finish changes, so check with the landlord first. Storefront exteriors may also involve city review if the building sits in a regulated district.',
    },
    {
      q: 'Is low-odor paint worth it for an office or gallery?',
      a: 'In occupied spaces it can reduce complaints and allow faster reopening. Ventilation and drying time still matter, so discuss both in the estimate.',
    },
  ],
  links: [
    { label: 'Exterior painting in Gloucester', href: '/gloucester/exterior-painting', note: 'Weather and salt considerations for storefront trim.' },
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice.' },
    { label: 'Commercial painting in Salem', href: '/salem/commercial-painting', note: 'A comparable North Shore business district.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space and your hours via the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const gloucesterPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const gloucesterHub: LocalPage = {
  key: 'gloucester',
  title: 'Painting Contractor in Gloucester, MA',
  description:
    'Painting in Gloucester, MA: interior, exterior, cabinet refinishing and commercial work for Cape Ann homes and businesses. Free online estimate.',
  h1: 'Painting Services Across Gloucester and Cape Ann',
  lede:
    'A guide to how paint behaves in a harbor city of old villages, salt air and working waterfront, with links to each service.',
  intro: [
    'Gloucester is not one place for a painter. It is a downtown on the harbor, a string of shore villages from Magnolia around to Annisquam, Lanesville and Bay View, plus East Gloucester, Rocky Neck, Riverdale and West Gloucester, each with its own housing and exposure. Add industrial parks off Route 128 and you get a city where the right approach changes by neighborhood.',
    'Two facts shape most decisions. The housing is old: neighborhood data shows many homes built before 1939 and very few modern ones. And the air is salty: harbor, bay and ocean surround nearly every address. Old houses call for careful prep and lead-safe habits; salt calls for good primers, caulk and patience with the weather.',
    'Mass Painters Pro serves Massachusetts with four services, and this page sorts them by what a Gloucester property owner usually needs. Requests start with the free estimate form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Matched to Gloucester Properties',
      items: [
        { title: 'Inside the old houses', text: 'Plaster, built-up trim and damp-prone rooms are the focus of interior painting in Gloucester.' },
        { title: 'Outside, facing the weather', text: 'Shingles, clapboards and trim exposed to spray and fog are the focus of exterior work.' },
        { title: 'In the kitchen', text: 'Cabinet refinishing suits sound boxes with tired finishes, a common case in older homes.' },
        { title: 'For working properties', text: 'Commercial painting covers storefronts, restaurants, offices and industrial units, scheduled around operations.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Neighborhood by Neighborhood: What Changes Between Villages',
      paragraphs: [
        'Downtown, around Main Street and Rogers Street, buildings are older and closer together, and storefront work mixes with apartments overhead. In East Gloucester and Rocky Neck, exposure to the open water is strongest and houses sit tightly on rocky ground.',
        'The villages of Annisquam, Bay View, Lanesville and Folly Cove read as shingled seaside communities, and a share of the homes are seasonally occupied. That affects scheduling more than technique: owners often want work done before or after the busy months.',
        'Magnolia, West Gloucester and Riverdale add a mix of older houses and later building from the 1940 to 1969 band, and inland spots see less spray but still get fog and hard winters.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Getting Ready to Request an Estimate',
      items: [
        'Note the approximate age of the house and any known repairs.',
        'Photograph the areas of peeling, staining or cracking.',
        'List rooms, kitchens or buildings you want included.',
        'Say which months work best for access, especially for seasonal homes.',
        'Mention children, pets or health needs that affect product and prep choices.',
        'Tell us if the property is in Central Gloucester or leased from a landlord.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through a Cape Ann Year',
      items: [
        { title: 'Spring thaw inspection', text: 'Time to inspect for winter damage and book exterior work before the calendar fills.' },
        { title: 'Summer fog and humidity', text: 'Longest working days, with fog and humidity to plan around; interior work is steady.' },
        { title: 'Settled fall weather', text: 'Often the most settled weather on the shore for exteriors, and a good moment for kitchens.' },
        { title: 'Winter interior projects', text: 'Interior projects and planning; exterior coatings need warm enough days to cure.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Gloucester Job Path: Form, Walk-Through, Scope, Dates, Sign-Off',
      steps: [
        { title: 'Describe the job on the form', desc: 'Share the address area, building type and what you want done.' },
        { title: 'Walk through the property', desc: 'Surfaces, access and condition are reviewed so the scope matches reality.' },
        { title: 'Review the written scope', desc: 'Repairs, prep, coats and exclusions should all be spelled out.' },
        { title: 'Schedule around weather and use', desc: 'Dates reflect drying conditions, your calendar and, for businesses, opening hours.' },
        { title: 'Final walkthrough', desc: 'Check the work in good light and note any touch-ups before closing out.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Historic Character and City Review',
      paragraphs: [
        'Gloucester has one local historic district, Central Gloucester, designated in 1977. The city commission reviews exterior features visible from a public way. We could not open the city page on paint rules, so we do not state what applies to color; if your property is in or near the district, confirm with the city before changing a visible color or material.',
        'Even outside the district, many owners choose to keep a house in tune with its neighbors. Matching trim profiles and keeping shingle texture are small decisions that add up along a street.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of properties does Mass Painters Pro paint in Gloucester?',
      a: 'The four services cover houses and condos, kitchens, and commercial spaces. The online form is the place to describe your property and request a free estimate.',
    },
    {
      q: 'Does ZIP code 01930 cover all of Gloucester?',
      a: 'Street addresses in the city use 01930, and 01931 is listed for PO boxes. Villages such as Magnolia, Lanesville and Riverdale all share the 01930 code.',
    },
    {
      q: 'Which part of Gloucester gets the harshest weather on paint?',
      a: 'Properties facing open water, such as East Gloucester, Rocky Neck and the northern shore near Lanesville, tend to see the most spray and wind. Inland spots see less but still deal with fog and freeze-thaw.',
    },
    {
      q: 'Is my older Gloucester house likely to have lead paint?',
      a: 'Homes built before 1978 may, and many Gloucester homes are far older. Testing before sanding or scraping is the standard first step.',
    },
    {
      q: 'Can seasonal homeowners arrange painting while away?',
      a: 'Often, with a clear written scope, agreed access and photo updates. Discuss the arrangement when you submit the estimate request.',
    },
  ],
  links: [
    { label: 'Interior painting in Gloucester', href: '/gloucester/interior-painting', note: 'Plaster, trim and older rooms.' },
    { label: 'Exterior painting in Gloucester', href: '/gloucester/exterior-painting', note: 'Salt, fog and wind-driven rain.' },
    { label: 'Cabinet refinishing in Gloucester', href: '/gloucester/cabinet-refinishing', note: 'Kitchens in older homes.' },
    { label: 'Commercial painting in Gloucester', href: '/gloucester/commercial-painting', note: 'Storefronts and industrial units.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};
