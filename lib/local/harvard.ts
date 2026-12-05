import type { CityProfile, LocalPage } from './types';

/*
 * HARVARD, MA.
 *
 * Research notes: harvard-ma.gov and ecode360 returned HTTP 403 to automated
 * fetches, so `permits` is intentionally empty and no bylaw is stated as fact.
 * Search results showed that Harvard has two local historic districts and that
 * the Historical Commission's application form lists paint color changes among
 * visible alterations, so the pages tell owners to confirm with the town.
 * Other facts (incorporated 1732; Shaker community 1781; Fruitlands founded
 * 1843 on Prospect Hill, museum 1914, Trustees of Reservations since 2016;
 * apple and peach orchards; Still River village; housing shares of roughly
 * 19% before 1939, 29% from 1940-1969, much of the rest 1970-1999 and 16.8%
 * from 2000 on) come from the town history page, harvardhistory.org,
 * The Trustees of Reservations and housing-data summaries seen in search.
 */

export const harvardProfile: CityProfile = {
  slug: 'harvard',
  county: 'Worcester County',
  zips: ['01451', '01467 (Still River)'],
  areas: ['Harvard Center', 'Still River', 'Oak Hill', 'Prospect Hill', 'Shaker Village area'],
  housing:
    'A small town of about 6,800 people, incorporated in 1732, with a common lined by colonial and Victorian houses and farmhouses spread along the outlying roads. Summary data puts about 19% of homes before 1939, about 29% from 1940 to 1969, a large block from 1970 to 1999 and roughly 17% built since 2000.',
  ground:
    'Hilly, open and rural: orchards and farm fields on the slopes, woods and wetlands in the low ground, and long exposed hillsides with western views. Houses on open ridges take wind and sun; houses under mature trees stay damp and shaded.',
  landmarks: [
    'Harvard Common',
    'Fruitlands Museum (Prospect Hill, founded 1843, museum since 1914)',
    'Shaker Village historic district (community founded 1781)',
    'Still River village',
    'Bare Hill Pond',
    'Working apple and peach orchards',
  ],
  roads: ['Route 111', 'Route 2 (nearby)'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'harvard/interior-painting',
  title: 'Interior Painting in Harvard, MA | Mass Painters Pro',
  description:
    'Interior painting for Harvard, MA farmhouses, colonials and newer homes: plaster repair, trim, lead-safe prep before 1978. Request a free estimate online.',
  h1: 'Interior Painting for Harvard Homes',
  lede:
    'Rooms in farmhouses around the common, mid-century capes and large newer houses, each prepped for what its walls and woodwork are really made of.',
  intro: [
    'Harvard is a town where a house can be older than the country and its neighbor can be twenty years old. The town was incorporated in 1732, and the common is still lined with colonial and Victorian houses. Housing summaries put roughly a fifth of the stock before 1939, nearly three in ten homes from 1940 to 1969, a big block from the 1970s through the 1990s, and about one home in six built since 2000.',
    'That spread decides how interior painting should be approached. A farmhouse room with horsehair plaster and a dozen coats on the window casing is a repair job first and a painting job second. A 1990s great room with a two-story wall is a scaffolding and cutting-in job. This page explains what to look for in each case and what to ask before you accept a scope of work.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Old Plaster, Wide Boards and Many Coats in Harvard Farmhouses',
      paragraphs: [
        'Houses from the 1700s and 1800s around the common and out along the farm roads usually have plaster over lath, sometimes over something older. Plaster moves with the heating season. Hairline cracks open in January, close in August and telegraph through a thin coat of paint. Good prep cuts out anything loose, sets patches, skims low spots and uses a primer that grips old chalky paint.',
        'Walls in these houses are rarely square, and ceilings can sag or ripple. Light from a low window rakes across them and shows every roller mark, so the finish choice matters. A flatter sheen hides waves; a glossy one on a wavy wall looks like a mistake.',
        'The woodwork is where the age shows most. Baseboards, chair rails and window casings carry layers of paint that have softened the profiles. Scraping to a sound edge and priming bare patches keeps the original shapes visible instead of burying them.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Lead-Safe Questions for Any House Built Before 1978',
      intro:
        'Nearly half the homes in a town like this predate 1978, so the lead question is not an edge case.',
      items: [
        'Ask whether the contractor follows the EPA lead-safe rule for disturbing painted surfaces in pre-1978 homes.',
        'Ask how dust will be contained: plastic sheeting, sealed doorways, covered floors and vents.',
        'Ask whether sanding of old trim will be wet-scraped, hand-sanded or done with a HEPA-attached tool.',
        'Tell the estimator if children, pregnancy or pets are in the house, so room order can be planned around them.',
        'Ask how cleanup is done: HEPA vacuum and wet wiping, not sweeping.',
        'Read the Massachusetts lead page and the blog guide before you decide to sand yourself.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching the Finish to the Room Type in Harvard',
      intro: 'The same white does not behave the same in a mudroom and a library.',
      columns: ['Room', 'Common Harvard setting', 'Finish that usually fits', 'Why'],
      rows: [
        ['Mudroom and back hall', 'Orchard and garden boots, wet coats, dogs', 'Satin or semi-gloss, scrubbable', 'Walls get splashed and scuffed from fall to spring.'],
        ['Farmhouse parlor', 'Old plaster, uneven walls', 'Flat or matte', 'Hides waves and patch edges under side light.'],
        ['Great room with tall walls', 'Newer houses with high ceilings', 'Matte or eggshell', 'Fewer lap marks over a very large uninterrupted surface.'],
        ['Bathroom', 'Small, often windowless in older houses', 'Satin with mildew-resistant primer', 'Steam needs a surface that can be wiped and will not blister.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Walkthrough to Final Touch-Ups in a Harvard House',
      steps: [
        { title: 'Walk the rooms with the estimator', desc: 'Point out stains, cracks, old patches and anything you suspect about lead. Photos help if the house is large.' },
        { title: 'Agree what gets repaired', desc: 'Cracks, nail pops, water marks and failing caulk should each be listed, not left to a vague “prep included.”' },
        { title: 'Choose colors on the actual wall', desc: 'Large samples on two walls, seen morning and evening. Rural light changes a lot through a day.' },
        { title: 'Protect and contain', desc: 'Floors, built-ins and old hardware are covered or removed. In pre-1978 rooms, lead-safe containment goes up first.' },
        { title: 'Prime, then coat', desc: 'Bare plaster, stained spots and glossy trim each need a different primer before color goes on.' },
        { title: 'Walk it again', desc: 'Check corners and trim lines in daylight and with a work light before final payment.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems That Show Up in Harvard Interiors',
      items: [
        { title: 'Stains below an old chimney', text: 'Brown rings on a ceiling near a flue mean moisture has traveled. Stop the water, let the plaster dry, then seal before painting.' },
        { title: 'Peeling in a shaded north room', text: 'Rooms on the shady side of a hillside house stay damp. Paint peels from a damp wall no matter how good the coat.' },
        { title: 'Flaking window sashes', text: 'Old sashes and sills take condensation each winter. They need scraping, sound putty and a proper primer.' },
        { title: 'Cracks at a newer addition', text: 'Where a 1990s addition meets an older wall, movement opens a seam. Flexible caulk and tape beat paint alone.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Indoor Work Around a Harvard Year',
      items: [
        { title: 'Late-winter lull for Harvard rooms (indoors)', text: 'Heated houses are dry and exteriors are shut down, so schedules tend to open for rooms.' },
        { title: 'Orchard season weeks', text: 'Harvard fills with visitors on fall weekends; plan around company and traffic if your road is a main one.' },
        { title: 'Humid summer stretch', text: 'Open windows help drying, but very damp days slow water-based paint.' },
        { title: 'Pre-holiday booking crunch in Harvard (indoors)', text: 'Book early, since entire first floors are the usual request.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'What to Keep When Furniture Moves',
      paragraphs: [
        'Large old houses carry things worth planning around: wide pine floors, built-in cupboards, a piano, and wall art on hooks that have been there for decades. Decide before the first day who moves what, and which rooms stay usable. Small decisions like this decide whether the week feels orderly.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Harvard farmhouse has cracked plaster. Should it be painted over?',
      a: 'Small hairline cracks can usually be filled and primed. Large, loose or hollow-sounding areas should be cut out and repaired first, because paint will not hold a failing patch.',
    },
    {
      q: 'Does the lead rule apply to a house on one of Harvard’s outlying farm roads?',
      a: 'The federal rule is tied to the age of the house, not its location. If the home was built before 1978 and painted surfaces will be disturbed, lead-safe practices apply.',
    },
    {
      q: 'How do I choose white trim for old woodwork in Harvard?',
      a: 'Test a few whites on the actual trim next to the wall color, in morning and evening light. Old rooms often have warm light, so crisp whites can look cold.',
    },
    {
      q: 'Can interior painting be done while we live in the house in Harvard?',
      a: 'Usually yes, room by room, if dust and fumes are managed. Families often choose a low-odor paint and keep the bedrooms for last.',
    },
    {
      q: 'What should I do about a ceiling stain that keeps coming back?',
      a: 'Find the source first: a roof leak, a chimney flashing issue or condensation. Painting over an active stain only hides it for a few weeks.',
    },
  ],
  links: [
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Plain-language guide before you scrape or sand.' },
    { label: 'Exterior painting in Harvard', href: '/harvard/exterior-painting', note: 'Hilltop wind, orchard-country damp and historic-district questions.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'General advice on finishes and prep.' },
    { label: 'Interior painting in Westborough', href: '/westborough/interior-painting', note: 'A nearby town with a different mix of housing.' },
    { label: 'Request an estimate', href: '/contact', note: 'Describe your rooms and house age.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'harvard/exterior-painting',
  title: 'Exterior House Painting in Harvard, MA | Hilltop Wind',
  description:
    'Exterior painting in Harvard, MA: open hillsides, orchard damp, old clapboard and historic-district checks. Plan the season and request an estimate.',
  h1: 'Exterior Painting on Harvard’s Hills and Common',
  lede:
    'Clapboard, shingle and trim on houses that sit on exposed ridges, beside orchards or around the historic common.',
  intro: [
    'Exterior paint in Harvard is shaped by the land more than by any single era. The town is hilly and open, with orchards on the slopes, farm fields and long western views. A house on a ridge gets wind-driven rain from one side and strong afternoon sun on another, while a house tucked under big trees stays shaded and damp. The same color can last twice as long on one wall than on the one around the corner.',
    'There is also a rules question. Search results indicate Harvard has two local historic districts, and the Historical Commission’s application form lists paint color among alterations visible from a public way. Before you pick a new color for a house near the common or in either district, check your address with the town. This page covers exposure, siding types, timing and that check.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Harvard’s Hillsides Beat Up a Paint Job',
      items: [
        { title: 'The windward wall', text: 'Open ridge houses take rain driven sideways. That wall usually fails first, at lower clapboard courses and window sills.' },
        { title: 'The sun-baked south face', text: 'Strong sun chalks and dries out paint, and dark colors fade faster. Plan to recoat that elevation sooner.' },
        { title: 'The shaded north side', text: 'Trees close to the house hold dampness. Mildew shows up as dark streaks and has to be washed off before priming.' },
        { title: 'The orchard-edge garden shed and barn', text: 'Outbuildings are often the oldest wood on the lot and the least maintained. They soak up paint and need extra primer.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Clapboard, Shingle and Trim: What Each Surface Asks For',
      paragraphs: [
        'Clapboard on old houses is usually wood that has been painted many times. Scrape loose paint, sand edges, replace rotted boards, prime bare wood and caulk gaps that allow water behind the siding. Painting over loose layers simply moves the failure upward by a season.',
        'Cedar shingles, common on cottages and additions, soak up paint and finish differently. They take more material per square foot and respond well to a brush or a back-rolled spray. Stain rather than opaque paint is a choice some owners make for shingles.',
        'Trim is the real test. Window sills, corner boards and the bottom of door casings stand in water. They are where rot starts, so check them with a screwdriver before anyone quotes.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check Your Address Before Choosing a New Color',
      intro:
        'This is not a permit claim; it is a prompt to ask the town, since the official pages could not be opened here.',
      items: [
        'Find out whether your house is inside either of Harvard’s local historic districts.',
        'Ask the Historical Commission whether repainting in the same color needs an application.',
        'Ask whether a color change on a house visible from a public way needs one.',
        'Bring photographs and paint chips to the application if the town asks for them.',
        'Ask how long an approval lasts, so the schedule fits.',
        'If you are under a homeowners’ association elsewhere in town, ask that body too.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Harvard Exterior Work',
      items: [
        { title: 'Harvard mud season into May (outdoors)', text: 'Walls stay wet; washing and repairs begin, painting waits for several dry days.' },
        { title: 'June dry spell on the hills (outdoors)', text: 'Often the best run of dry weather and moderate temperatures for finishing.' },
        { title: 'High-summer sun on south walls (outdoors)', text: 'Follow the sun around the house; paint the hot face in morning or evening.' },
        { title: 'Harvard September to mid-October window (outdoors)', text: 'Cool dry days help paint cure, but nights below label limits end the season quickly.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Full Repaint or Spot Repair on a Harvard House',
      columns: ['Situation', 'Spot repair', 'Full repaint'],
      rows: [
        ['Paint fails on one windward wall only', 'Often enough if the rest is sound', 'Choose this if other walls are close behind'],
        ['Mildew only on the shady side', 'Wash and recoat that side', 'Not needed unless paint underneath is failing'],
        ['Peeling through several coats', 'Short-lived result', 'Strip and prime, then repaint'],
        ['Color change wanted', 'Not possible by spot repair', 'Full repaint, after any needed town approval'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Exterior Sequence on an Open-Ridge House',
      steps: [
        { title: 'Wash away mildew and chalk', desc: 'Low-pressure wash, then wait until wood is truly dry.' },
        { title: 'Scrape and sand the failing areas', desc: 'Pre-1978 houses call for lead-safe handling and ground cover.' },
        { title: 'Replace rot and set nail heads', desc: 'Rotted sills and corner boards are repaired first.' },
        { title: 'Prime bare wood and caulk', desc: 'Joints get flexible exterior caulk; bare patches get primer.' },
        { title: 'Two finish coats', desc: 'Applied in dry spells, starting on the shady side.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Outbuildings, Barns and Farm Stands',
      paragraphs: [
        'Harvard’s farm and orchard history means many properties include barns, sheds and stands. They are painted less often and in rougher condition. Ask for a separate line in the estimate rather than a single lump, so you can decide which to do now.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is the Harvard common district subject to color approval?',
      a: 'The town’s historical commission form lists paint color among visible changes in its historic districts, so check your exact address and ask before you commit to a color.',
    },
    {
      q: 'Why does the paint on one side of my Harvard house fail first?',
      a: 'Exposure differs by wall. Wind-driven rain, strong sun or constant shade each stress paint in a different way, and the worst side usually fails first.',
    },
    {
      q: 'Should I paint shingles or stain them?',
      a: 'Both are used. Opaque paint builds a film and needs more prep; stain soaks in and weathers differently. The choice depends on the look you want and how the shingles are aging.',
    },
    {
      q: 'When is it too late in the fall to paint outside in Harvard?',
      a: 'Check the paint label for minimum temperatures, including overnight lows. Cold, damp nights can stop the season even when afternoons feel mild.',
    },
    {
      q: 'Do I need to cut back trees before painting?',
      a: 'Branches touching siding hold moisture and scratch finishes. Trimming them helps, and it also gives painters room to work and the wall a chance to dry.',
    },
  ],
  links: [
    { label: 'Choosing exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'What holds up through freeze-thaw cycles.' },
    { label: 'Interior painting in Harvard', href: '/harvard/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'Another Worcester County town to compare.' },
    { label: 'Exterior painting in Worcester', href: '/worcester/exterior-painting', note: 'Dense housing, a different set of surfaces.' },
    { label: 'Request an estimate', href: '/contact', note: 'Send photos of the walls that worry you most.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'harvard/cabinet-refinishing',
  title: 'Cabinet Refinishing in Harvard, MA Kitchens',
  description:
    'Cabinet refinishing for Harvard, MA kitchens: farmhouse built-ins, 1970s oak and newer custom doors. Refinish versus replace, finishes and prep explained.',
  h1: 'Kitchen Cabinet Refinishing in Harvard',
  lede:
    'Whether the kitchen belongs to a farmhouse, a 1970s colonial or a recent build, the first question is the same: are the boxes worth keeping?',
  intro: [
    'Kitchens in Harvard span a wide age range. Housing summaries show about a fifth of homes from before 1939, a large share from the mid-century and the 1970s through 1990s, and about one in six from this century. Each era left a different kind of cabinet behind: site-built pine in farmhouses, flat-panel and oak-veneer boxes from the 1970s and 1980s, and raised-panel maple or cherry from newer builds.',
    'Refinishing keeps the boxes and changes the doors, drawer fronts and frames: clean, degrease, sand, prime and apply a durable finish. It makes sense when the structure is sound and the layout works. This page lays out how to tell, what each era needs and the questions to ask any refinisher.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Harvard Kitchen Decision Table',
      columns: ['Your situation', 'Refinish', 'Replace'],
      rows: [
        ['Sound boxes, layout works, finish is tired', 'Good fit', 'Usually unnecessary'],
        ['Swollen particleboard near the sink', 'Only for dry parts', 'Likely for the damaged runs'],
        ['You want to move the stove or add an island', 'Not a layout change', 'Right choice'],
        ['Solid-wood doors with dated stain', 'Good fit', 'Overkill'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Farmhouse Kitchens With Built-Ins and Pine',
      paragraphs: [
        'In the older houses around the common and on the farm roads, kitchens were often remodeled in pieces over many decades. You find a pantry cupboard from the 1800s beside a 1950s run of painted cabinets and a 1990s island. Old paint on these pieces can contain lead, so scraping and sanding calls for lead-safe handling.',
        'Because the pieces differ, finishing them as one set takes judgment. Each material takes primer differently, and the aim is a consistent color that still lets the old pieces look old. A paint with a soft sheen suits that goal better than a hard gloss.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Refinishing Involves, Door by Door',
      steps: [
        { title: 'Label and remove', desc: 'Doors, drawer fronts and hinges are numbered so they go back where they came from.' },
        { title: 'Degrease', desc: 'Kitchen grease blocks adhesion. Cabinets near the range need extra cleaning.' },
        { title: 'Sand and fill', desc: 'Scuff or sand to open the surface, fill dents and open grain where a smooth look is wanted.' },
        { title: 'Prime for the material', desc: 'Oak, maple, laminate and painted wood each need the right bonding primer.' },
        { title: 'Finish in thin coats', desc: 'Sprayed or brushed coats with drying time between, then cure time before heavy use.' },
        { title: 'Rehang and adjust', desc: 'Hardware is replaced or reinstalled and doors are aligned.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Era by Era: What Harvard Cabinets Tend to Be',
      items: [
        { title: 'Pre-1939 farmhouse cabinets', text: 'Site-built wood with layers of paint. Often worth keeping; lead-safe prep applies.' },
        { title: '1940s to 1960s capes', text: 'Painted wood or early plywood boxes, small kitchens. Refinishing can lighten a tight room.' },
        { title: '1970s and 1980s oak', text: 'Heavy grain and orange tones. Grain filler matters if you want a smooth painted finish.' },
        { title: 'Newer builds', text: 'Maple or MDF doors. Usually sound; refinishing changes the color and sheen.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Open Shelves, Islands and Mud-Room Storage',
      paragraphs: [
        'Large Harvard houses often have a kitchen that flows into a mudroom or pantry, and those storage runs take the hardest wear: boots, produce crates, wet coats. Ask whether they are finished with the same product as the main kitchen or a harder one, since a coat that is fine beside the sink can scuff badly by the back door.',
        'Islands and furniture-style pieces add another factor. Their sides are visible from the dining area, so any brush marks, uneven sheen or missed edges show. Ask to see a finished sample door in the actual kitchen light before committing the whole set.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Refinisher Before You Hand Over Doors',
      items: [
        'Will doors be sprayed or brushed, and where is the work done?',
        'What primer is used on my specific material?',
        'Is the interior of the boxes included or only the faces?',
        'How long before the surface can take normal use?',
        'What happens to the hardware and hinges?',
        'Which kitchen areas will be unusable, and for how many days?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Notes for Kitchen Work in Harvard',
      items: [
        { title: 'Closed-window months in a Harvard kitchen (kitchen)', text: 'Windows stay shut, so ventilation and cure time need planning.' },
        { title: 'Damp spring air and waterborne finishes (kitchen)', text: 'Damp air slows curing of waterborne finishes.' },
        { title: 'Harvard summer (kitchen)', text: 'Open windows help, but dust and pollen from open fields can land on wet finish.' },
        { title: 'Before fall gatherings', text: 'Harvest-season hosting makes September a common deadline; book ahead.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1970s oak cabinets in a Harvard colonial be painted smooth?',
      a: 'Yes, but open oak grain shows through paint unless it is filled. Ask whether grain filler is part of the scope.',
    },
    {
      q: 'Is refinishing worth it if my cabinet boxes are particleboard?',
      a: 'If the boxes are dry and solid, yes. Swollen or crumbling edges near the sink are a sign that those runs may need replacing.',
    },
    {
      q: 'How long should I expect to be without my kitchen?',
      a: 'It depends on the size and the finish. Cure time matters as much as work time, so ask for both numbers.',
    },
    {
      q: 'Will old paint on my farmhouse cupboards contain lead?',
      a: 'Possibly, if the house predates 1978. Ask the contractor how they handle sanding and dust in that case.',
    },
    {
      q: 'Can I change the color without changing the doors?',
      a: 'Yes, that is the usual refinishing job. You keep the door style and change the finish.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A broader comparison of the two routes.' },
    { label: 'Interior painting in Harvard', href: '/harvard/interior-painting', note: 'Walls and trim around the new cabinets.' },
    { label: 'Cabinet refinishing in Shrewsbury', href: '/shrewsbury/cabinet-refinishing', note: 'A nearby town with larger suburban kitchens.' },
    { label: 'Request an estimate', href: '/contact', note: 'Send a photo of your kitchen layout.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'harvard/commercial-painting',
  title: 'Commercial Painting in Harvard, MA | Farms and Shops',
  description:
    'Commercial painting for Harvard, MA: farm stands, orchard barns, village shops, offices and civic buildings. Plan work around hours and busy seasons.',
  h1: 'Commercial Painting for Harvard Businesses',
  lede:
    'Painting for farm stands, orchard barns, village shops, offices and community buildings in a small, rural, visitor-friendly town.',
  intro: [
    'Harvard’s commercial side is small and rural. Working apple and peach orchards, farm stands, a historic common, Still River village and Fruitlands Museum on Prospect Hill draw visitors, and those visits shape when a business can afford to be closed or half-closed. Painting a shop in October is a different decision from painting one in February.',
    'This page describes how a commercial paint project can be planned in a town like this: building types, occupied-space scheduling, surface choices and the questions to ask any bidder. It does not state prices or timelines; those depend on the building.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Farm Stands, Barns and Orchard Buildings',
      paragraphs: [
        'Orchard and farm buildings take hard wear: wind, sun, fruit crates, tractors and wet boots. Old barn board is porous and needs primer and sometimes a different approach than clapboard. Because many are painted rarely, the first job is often repairing boards and trim.',
        'Customer-facing parts, like a stand’s counter, sign wall and entry, deserve finishes that can be wiped down. Food-adjacent areas need paints suited to cleaning, and you should ask which products are used.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling a Paint Job Around a Working Business',
      steps: [
        { title: 'List your busiest weeks', desc: 'Harvest weekends, holidays and event days go on a calendar before any date is offered.' },
        { title: 'Divide the building into zones', desc: 'Painting one room at a time keeps the rest open.' },
        { title: 'Choose low-odor products inside', desc: 'Water-based coatings reduce odor for staff and customers.' },
        { title: 'Plan after-hours or early-hours work', desc: 'Messy or noisy tasks can be moved outside open times.' },
        { title: 'Agree on a cure plan', desc: 'High-touch surfaces need time before use.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You May Be Painting in Harvard',
      items: [
        { title: 'Village shop or café', text: 'Customer-facing interior with trim, counters and a storefront that is part of the streetscape.' },
        { title: 'Small office', text: 'Quiet hours matter; phased painting keeps staff working.' },
        { title: 'Farm or orchard building', text: 'Large exterior surfaces with weathered wood and tall walls.' },
        { title: 'Civic, church or club hall', text: 'High ceilings, shared spaces and often a volunteer decision process.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior and Exterior Coatings for Commercial Use',
      columns: ['Surface', 'What to ask for', 'Why'],
      rows: [
        ['Customer walls', 'Scrubbable satin or eggshell', 'Handprints and scuffs wipe off.'],
        ['Back-of-house', 'Washable semi-gloss', 'Kitchens and storerooms need cleaning.'],
        ['Barn siding', 'Primer made for weathered wood', 'Bare boards soak up topcoat.'],
        ['Metal doors and rails', 'Rust-inhibiting primer', 'Bare metal rusts under finish coats.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Signs, Storefronts and the Common’s Look',
      paragraphs: [
        'A storefront is part of how a village reads from the road. Near the common and in Still River, exterior colors, trim and signs are seen by every passer-by, so a color decision is also a neighborhood decision. Test chips on the building, view them from the street and keep a record of what was chosen so touch-ups match later.',
        'If the building is in a local historic district, bring your plan to the town before ordering paint. Ask who reviews it, what they want to see and how long an answer takes, then build the paint schedule around that answer instead of the other way around.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for a Commercial Paint Scope in Harvard',
      items: [
        'Is the building inside either local historic district, and does the Historical Commission need to review exterior color?',
        'Which areas stay open, and what is the cleanup plan each day?',
        'Is lead-safe handling needed for a building older than 1978?',
        'Who protects stock, fixtures and equipment?',
        'Are signs, awnings and hardware included or excluded?',
        'What is the written touch-up policy after the job?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Visitor Calendar and Your Paint Schedule',
      items: [
        { title: 'Slow winter weeks for Harvard shops (business)', text: 'The easiest window for interior work in shops and offices.' },
        { title: 'Spring before opening', text: 'Farm stands often repaint before the first customers.' },
        { title: 'Harvard summer (business)', text: 'Exterior work in good weather; check events before booking.' },
        { title: 'Harvest weekends', text: 'The worst time for disruption; avoid if you can.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Harvard shop stay open during interior painting?',
      a: 'Often, if the work is zoned and low-odor products are used. Ask for a day-by-day plan showing which areas are off-limits.',
    },
    {
      q: 'Does repainting a storefront near the common need town review?',
      a: 'Harvard has local historic districts and its commission form lists paint color among visible changes. Confirm your address with the town before choosing exterior colors.',
    },
    {
      q: 'What paint is right for a farm stand counter?',
      a: 'A durable, washable finish suited to the use. Ask the contractor which products are intended for surfaces near food.',
    },
    {
      q: 'How should I handle an older commercial building and lead?',
      a: 'If it was built before 1978 and painted surfaces will be disturbed, ask how lead-safe practices apply to the scope.',
    },
    {
      q: 'Can painting be scheduled around events at my venue?',
      a: 'Yes. Share the calendar early so work can avoid event days and busy weekends.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice.' },
    { label: 'Exterior painting in Harvard', href: '/harvard/exterior-painting', note: 'Weather and siding for outside walls.' },
    { label: 'Commercial painting in Northborough', href: '/northborough/commercial-painting', note: 'A larger commercial district nearby.' },
    { label: 'Request an estimate', href: '/contact', note: 'Describe your building and hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'harvard',
  title: 'Painters in Harvard, MA | Mass Painters Pro',
  description:
    'Painting in Harvard, MA: interior, exterior, cabinet refinishing and commercial work for a hilly town of farmhouses, orchards and a historic common.',
  h1: 'Painting Services in Harvard, Massachusetts',
  lede:
    'A hilltop town of orchards, farmhouses and a historic common, with four painting services to match its mix of buildings.',
  intro: [
    'Harvard sits in Worcester County and was incorporated in 1732. Its common is lined with colonial and Victorian houses, and the surrounding hills hold working apple and peach orchards, the old Shaker village district, the village of Still River and Fruitlands Museum on Prospect Hill, where a short-lived utopian farm was founded in 1843. Almost nothing here is a cookie-cutter subdivision, so painting advice that ignores the specific building tends to miss.',
    'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting in Massachusetts. Below is a map of how those services apply to Harvard, followed by a page for each. A free estimate can be requested with the online form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Ridge, Orchard and Woodlot: Why Two Neighbors Paint Differently',
      paragraphs: [
        'Harvard’s ground is open and rolling. A house on a ridge faces wind-driven rain and long hours of sun, while one tucked beside a woodlot stays shaded and damp most of the year. Paint fails in different places and at different speeds in each setting, which is why a flat schedule of repainting every so many years rarely fits.',
        'The same lot logic applies indoors. Older rooms on the cool side of a hillside house hold moisture, and newer great rooms with very tall walls are mostly a question of access and finish. When you send the form, a sentence about where the house sits on its lot is as useful as the square footage.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Harvard Page Fits Your Project?',
      items: [
        { title: 'Plaster walls and layered trim', text: 'The interior page covers farmhouse plaster, finishes by room and lead-safe questions for homes built before 1978.' },
        { title: 'Hillside clapboard and shingle', text: 'The exterior page covers wind, sun, shade, siding types and the historic-district check.' },
        { title: 'A kitchen from another decade', text: 'The cabinet page has a refinish, reface or replace table and notes for each building era.' },
        { title: 'A farm stand, shop or hall', text: 'The commercial page covers zoned work, visitor seasons and coatings for customer areas.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Harvard’s Orchard Calendar Versus the Paint Calendar',
      intro: 'Visitors and weather both set limits in this town.',
      items: [
        { title: 'Bare-branch months and indoor jobs', text: 'Interiors and cabinets fit when exterior work is not possible.' },
        { title: 'Blossom to first picking', text: 'Prime exterior time, with farms busy and roads fuller on weekends.' },
        { title: 'Harvest weekends in the orchards', text: 'Crowds and traffic make disruptive work a poor choice for businesses nearby.' },
        { title: 'First hard frost', text: 'Ends exterior painting and starts the push for indoor bookings.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Local Historic Districts: A Question for the Town Hall',
      intro: 'Official pages could not be opened during research, so treat this as a prompt rather than a ruling.',
      permit: {
        authority: 'Harvard Historical Commission',
        sourceUrl: 'https://www.harvard-ma.gov/',
        sourceLabel: 'harvard-ma.gov',
        rules: [
          'Harvard has local historic districts, and the commission’s application form lists paint color among visible alterations.',
          'Check your address and ask whether your planned work needs an application before you pick colors.',
        ],
      },
    },
    {
      kind: 'compare',
      heading: 'Harvard Building Eras and the Paint Question Each Raises',
      columns: ['Era', 'Typical Harvard example', 'Main painting question'],
      rows: [
        ['Before 1939', 'Farmhouse or common-side house', 'Lead-safe prep, plaster repair, many layers of paint.'],
        ['1940 to 1969', 'Cape or small ranch', 'Mixed old and new surfaces, tight rooms, dated kitchens.'],
        ['1970 to 1999', 'Colonial or contemporary on a wooded lot', 'Shade, oak cabinetry, large wall areas.'],
        ['2000 onward', 'Large newer house', 'Access to tall walls, color change rather than repair.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Sending a Useful Estimate Request From Harvard',
      steps: [
        { title: 'Say where the building sits', desc: 'Ridge, orchard edge, woods or village changes the exterior plan.' },
        { title: 'Give a build year', desc: 'It decides whether lead-safe handling enters the scope.' },
        { title: 'Name the surfaces', desc: 'Plaster, clapboard, shingle, laminate or barn board each need different prep.' },
        { title: 'Mention your constraints', desc: 'Harvest weekends, open hours or a historic-district check.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Things to Settle With Any Painter Before Work in Harvard',
      items: [
        'Is lead-safe handling part of the plan if the building predates 1978?',
        'Is the scope written, with prep, primer, coats and cleanup listed?',
        'How does the plan respond to wind, sun or shade on your lot?',
        'Has your address been checked against the local historic districts?',
        'Who moves furniture, and who protects floors and plantings?',
      ],
    },
  ],
  faqs: [
    { q: 'Which painting services can I request for a Harvard property?', a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting, all through the online estimate form.' },
    { q: 'What should I put in the form for a Harvard farmhouse?', a: 'Give the approximate age, the wall and siding materials, known problem spots and any constraints such as events or a historic-district check.' },
    { q: 'Does an older Harvard house need different preparation?', a: 'Usually. Plaster, layered paint and possible lead change the prep, so the build year matters.' },
    { q: 'Why does my paint fail on one side of the house only?', a: 'Exposure differs by wall: wind-driven rain, strong sun and constant shade each stress paint differently.' },
    { q: 'Do you cover neighboring towns as well?', a: 'Mass Painters Pro serves Massachusetts, including nearby towns such as Westborough and Worcester; see their pages for local detail.' },
  ],
  links: [
    { label: 'Interior painting in Harvard', href: '/harvard/interior-painting', note: 'Rooms, plaster and trim.' },
    { label: 'Exterior painting in Harvard', href: '/harvard/exterior-painting', note: 'Siding, wind and shade.' },
    { label: 'Cabinet refinishing in Harvard', href: '/harvard/cabinet-refinishing', note: 'Kitchens by era.' },
    { label: 'Commercial painting in Harvard', href: '/harvard/commercial-painting', note: 'Farm stands, shops and offices.' },
    { label: 'Free estimate form', href: '/contact', note: 'Tell us about your project.' },
  ],
};

export const harvardPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const harvardHub: LocalPage = hub;
