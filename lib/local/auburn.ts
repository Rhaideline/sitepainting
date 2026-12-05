import type { CityProfile, LocalPage } from './types';

/*
 * AUBURN, MA.
 *
 * Sources opened or read via search results for this town:
 *  - Massachusetts Historical Commission town reconnaissance report for Auburn
 *    (sec.state.ma.us, survey/town-reports/aub.pdf): upland suburban town on a
 *    north-south highland corridor, settlement on Pakachoag Hill and Prospect
 *    Hill, textile villages at Stoneville and Pondville
 *  - Blackstone Heritage Corridor, Auburn page
 *  - Point2, TopHap and Homes.com area pages: median year built roughly 1956 to
 *    1963 depending on the source
 *
 * No permit facts are listed: no official town page on exterior color or
 * materials was opened, so none are claimed here.
 */

export const auburnProfile: CityProfile = {
  slug: 'auburn',
  county: 'Worcester County',
  zips: ['01501'],
  areas: ['Stoneville', 'Pondville', 'Pakachoag Hill', 'Prospect Hill', 'Auburn center'],
  housing:
    'Auburn is a suburban town next to Worcester. Public data sources put the median year a home was built between about 1956 and 1963, so the typical house is a mid-century Cape, ranch, bungalow or split-level on a spacious lot, with Colonial Revivals mixed in. Older farmhouses sit on the former farmland of Pakachoag Hill and Prospect Hill, and the small textile villages of Stoneville and Pondville carry some 19th-century mill-era houses.',
  ground:
    'The Massachusetts Historical Commission describes Auburn as an upland town on a north-south highland corridor. Hilltop lots get wind and full sun, lower lots near Stoneville and Pondville stay damp and shaded, and mature pine, oak and maple cover many streets, which drops needles, sap and leaf debris onto roofs and siding. Winters bring repeated freeze and thaw.',
  landmarks: [
    'Pakachoag Hill, where Robert Goddard launched his first liquid-fueled rocket in 1926',
    'Prospect Hill',
    'Stoneville',
    'Pondville',
    'Auburn Mall area along Route 12',
  ],
  roads: ['Route 12', 'Route 20', 'Interstate 290', 'Interstate 90 (Massachusetts Turnpike)'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'auburn/interior-painting',
  title: 'Interior Painting in Auburn, MA: Capes, Ranches, Splits',
  description:
    'Interior painting for Auburn, MA homes: mid-century capes, ranches and split-levels. Patching, trim, lead-safe prep in pre-1978 houses, then color.',
  h1: 'Interior Painting for Auburn’s Mid-Century Houses',
  lede:
    'Most Auburn homes were built in the postwar decades. Here is what repainting their rooms, trim and ceilings really involves.',
  intro: [
    'Public housing data for Auburn puts the median year a house was built somewhere between 1956 and 1963, depending on the source. That one number explains most of what goes on inside the walls. It is the era of the Cape Cod with its low upstairs knee walls, the single-level ranch, the bungalow, and the split-level with three half-flights of stairs. Each of these has its own paint problems, and none of them is the same as a 1990s colonial.',
    'Auburn also has older pockets. The farmland on Pakachoag Hill and Prospect Hill was settled long ago, and Stoneville and Pondville began as small textile villages. A house in those areas may carry a century of paint layers. So the first question for any interior job here is simply when the house was built, because that decides how the prep is done.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a Postwar Auburn Interior Asks of a Painter',
      paragraphs: [
        'Mid-century builders used plaster over lath, then plaster over rock lath, then gypsum board, sometimes within a single house after an addition. Painting across those transitions is where flashing, hairline cracks and mismatched texture show up. A good repaint treats the seam between the old plaster living room and the drywall family room addition as its own repair, not as something paint will hide.',
        'Cape Cod upstairs rooms are the classic example. Sloped ceilings, dormer returns and knee-wall closets mean a lot of cut-in work in tight spaces, and small rooms show every brush mark. Ranches have the opposite issue: long open sight lines from the front door to the back, so a color change or a sheen difference between hall and living room is visible from everywhere.',
        'The woodwork matters as much as the walls. Painted trim of that period often carries many coats, and the surface under a glossy old alkyd finish needs deglossing and priming before a modern coat will hold. Skipping that step is why trim paint peels off door edges in the first year.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick a Color for the Living Room',
      intro: 'Settle these in a walkthrough, so the work is scoped before anyone opens a can.',
      items: [
        'Find out the year the house was built; anything before 1978 is treated as possible lead paint under federal rules.',
        'Note every water stain on ceilings and walls and fix the source first; paint over an active leak comes back in a month.',
        'Decide whether ceilings are in scope; in a ranch they are most of the visible surface.',
        'Mark nail pops, cracks over doorways and tape joints in drywall additions so they are repaired before priming.',
        'Choose a trim sheen and keep it consistent through the whole floor, including closets and the basement stair.',
        'Ask how furniture, rugs and floors are protected and how dust is controlled while sanding.',
        'List the rooms with kitchen or bath moisture so the right washable finish is chosen there.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Handling Old Paint Safely Inside a Pre-1978 Auburn House',
      intro: 'Where the house is old enough, the order of work changes. This is the general approach, not a promise about any one home.',
      steps: [
        {
          title: 'Work out the age and the finish history',
          desc: 'Original owners often know whether the kitchen was redone in the 1980s and whether trim was ever stripped. That tells you which surfaces are likely original and which are newer.',
        },
        {
          title: 'Keep dust from spreading',
          desc: 'Floors are covered, vents are closed and doorways are sealed off before any scraping. Wet methods keep sanding dust low, and a HEPA vacuum is used rather than a broom.',
        },
        {
          title: 'Stabilize loose paint only',
          desc: 'Intact paint is generally not the hazard. The risk is chipping and friction surfaces such as window sashes and door edges, so those are the surfaces that get scraped, feathered and sealed.',
        },
        {
          title: 'Prime what you disturbed',
          desc: 'Bare patches get a bonding primer so the topcoat does not flash or lift. Patched walls need the same primer or the repairs show through in raking light.',
        },
        {
          title: 'Clean, then coat',
          desc: 'Surfaces are wiped down and the room is cleaned before the finish coats go on, so no old dust gets rolled into new paint.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices Room by Room in a Cape or Ranch',
      intro: 'A short guide, not a rule. Light, moisture and use decide the final call.',
      columns: ['Room', 'Common sheen', 'Why it fits', 'Watch for'],
      rows: [
        ['Cape upstairs bedrooms', 'Flat or matte', 'Sloped ceilings catch window light and flat hides patches', 'Scuffs near the stair and at knee walls'],
        ['Ranch main hall', 'Eggshell', 'Wipes clean and keeps a steady look along a long sight line', 'Lap marks where rollers stop mid-wall'],
        ['Split-level stairwell', 'Satin', 'Tough on the walls kids and groceries rub against', 'Tall cut-in lines that need a ladder or scaffold'],
        ['Kitchen and bath', 'Satin or semi-gloss', 'Steam and splatter wash off', 'Old caulk that has failed behind the tub or sink'],
        ['Trim and doors', 'Semi-gloss', 'Hard film resists fingerprints', 'Glossy old alkyd needing deglossing first'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Auburn Interiors Fail First',
      items: [
        {
          title: 'Basement stairs and walls',
          text: 'Auburn’s hilltop and low-lying lots both produce damp lower levels. Efflorescence and flaking mean the moisture needs dealing with before any coating.',
        },
        {
          title: 'Window sill corners',
          text: 'Condensation runs down glass in January and soaks the sill and sash corner. Look for bubbling there before you buy paint.',
        },
        {
          title: 'Patched plaster that flashes',
          text: 'Skim repairs absorb paint differently from the old surface. Spot priming the repair is the only fix.',
        },
        {
          title: 'Closets and attics rooms',
          text: 'Knee-wall closets in Capes are often left until last and look it. Include them in the scope from the start.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Indoor Work Around an Auburn Year',
      items: [
        { title: 'January through March indoors', text: 'Heating season dries the air, so patches cure fast, but windows stay shut, so choose low-odor products and plan ventilation.' },
        { title: 'April and May indoors', text: 'A good moment for a whole-house repaint because windows can open, but damp basements are at their worst.' },
        { title: 'July and August indoors', text: 'High humidity slows cure on some finishes. A dehumidifier or air conditioning helps trim coats set properly.' },
        { title: 'October and November indoors', text: 'Cooler, drier air and a clear schedule before the holidays make it a popular window for kitchens and living rooms.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Auburn house is a 1960s ranch. Does it need lead-safe practices?',
      a: 'The federal cutoff is 1978: homes built before then can contain lead paint, and the EPA RRP rule applies to paid work that disturbs painted surfaces in them. A 1960s ranch falls under that. Ask any painter how they contain dust and whether they hold the lead-safe certification.',
    },
    {
      q: 'Why does the trim in my Cape peel again after I repainted it?',
      a: 'Usually the glossy old finish was painted over without deglossing or priming. New paint then bonds to the shine and not to the wood. Proper sanding or deglosser plus a bonding primer is the usual remedy.',
    },
    {
      q: 'Should I paint ceilings in a ranch when I do the walls?',
      a: 'In a single-level home with long open sight lines, ceilings are a large share of what you see. A fresh wall next to a yellowed ceiling often looks worse than before, so most people include them.',
    },
    {
      q: 'Can plaster and drywall in the same room be painted as one surface?',
      a: 'They can, after the seam is repaired and both areas are primed. Without that step the textures and absorbency differ, so the finish looks patchy in side light.',
    },
    {
      q: 'What is the best time of year for interior painting in central Massachusetts?',
      a: 'Any season works inside. Spring and fall let you open windows for ventilation, and summer humidity can slow drying, so plan around your own rooms rather than the calendar.',
    },
    {
      q: 'How do I ask for an interior estimate from Mass Painters Pro?',
      a: 'Use the free estimate form on the site. Describe the rooms, the age of the house and any problem areas, and include photos of cracks, stains or peeling trim if you have them.',
    },
  ],
  links: [
    { label: 'Auburn exterior painting', href: '/auburn/exterior-painting', note: 'Siding and trim outside, handled on a different schedule.' },
    { label: 'Auburn cabinet refinishing', href: '/auburn/cabinet-refinishing', note: 'A kitchen refresh without a full remodel.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'The rules in plain English.' },
    { label: 'Interior painting in nearby Worcester', href: '/worcester/interior-painting', note: 'Older housing stock just up the road.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'auburn/exterior-painting',
  title: 'Exterior Painting in Auburn, MA: Hilltop Weather',
  description:
    'Exterior painting for Auburn, MA houses on hills and in damp pockets: wood, vinyl and trim, wind and freeze-thaw, plus a realistic painting season.',
  h1: 'Exterior Painting for Auburn Hills, Pines and Highway Dust',
  lede:
    'Auburn’s hilltops, shaded low lots and busy highways each wear paint differently. Here is how to plan for it.',
  intro: [
    'The Massachusetts Historical Commission calls Auburn an upland town on a north-south highland corridor. That phrase matters to a homeowner, because it means exposure varies sharply from one lot to the next. A house on Pakachoag Hill or Prospect Hill takes wind and full afternoon sun. A house down in Stoneville or Pondville, among older trees and closer to the old mill sites, tends to stay damp and shaded.',
    'Add Interstate 290, the Mass Pike and Routes 12 and 20 close by, and a layer of road grime lands on the south and east sides of many houses. All of that comes before winter does its freezing and thawing. An exterior repaint here is less about picking a color and more about reading how each wall of the house is actually aging.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Four Sides of an Auburn House',
      paragraphs: [
        'South and west walls face the strongest sun. Paint chalks and fades there first, caulk dries and splits, and dark colors get hottest. On a hilltop lot the same walls also get driven rain when a storm comes through from the west.',
        'North walls are the opposite. They rarely dry out, so mildew and algae move in, especially where pine, oak and maple branches overhang the siding. Needles and leaf litter sit in gutters and on roof edges, and that wet debris keeps the fascia and the top siding courses damp for weeks at a time.',
        'Walls that face a busy road collect fine soot and grit. It is not harmful on its own, but if it is painted over instead of washed off, adhesion suffers. That is why washing comes first, every time.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Wood, Vinyl, Aluminum and Brick: What Each Needs Here',
      intro: 'Auburn’s mix of Capes, ranches, bungalows and Colonial Revivals brings several cladding types, often on one street.',
      columns: ['Surface', 'Typical condition in town', 'Prep it needs', 'What to avoid'],
      rows: [
        ['Wood clapboard', 'Cracked paint on sun-side walls, soft edges at corners', 'Scrape, sand, spot prime, replace rot', 'Painting over loose paint'],
        ['Wood shingles', 'Weathered, dry, tannin staining on older Capes', 'Wash, let dry fully, prime with a stain-blocking primer', 'Thick coats that bridge the gaps'],
        ['Vinyl siding', 'Faded, chalky; some warping on dark colors', 'Wash and use a vinyl-safe color of similar or lighter value', 'A much darker color than the original'],
        ['Aluminum siding', 'Chalking, dents, oxidation on postwar homes', 'Wash, remove chalk, prime bare metal', 'Skipping the primer'],
        ['Trim and fascia', 'Peeling near gutters and under pine branches', 'Scrape, prime, caulk, two finish coats', 'Leaving end grain bare'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Realistic Exterior Season for Central Massachusetts',
      items: [
        { title: 'Once the snowmelt has dried out', text: 'Walls have dried from snowmelt and nights are warming. A good window if you want wood repairs done early.' },
        { title: 'The long stable stretch of summer', text: 'The longest stable stretch, with humidity as the main risk. Painting on shaded walls in the morning avoids dew and wet substrate.' },
        { title: 'Cool dry days before the frost', text: 'Dry air and cool days favor cure and adhesion, but daylight shrinks and night temperatures drop quickly on hilltops.' },
        { title: 'The months to plan, not to paint', text: 'Not the time for most exterior coatings. Use these months to plan, choose colors and get on a spring schedule.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Pine-Shaded Colonial',
      steps: [
        { title: 'Wash from the top down', desc: 'Soft washing removes mildew, pollen and road film without driving water behind laps or into old caulk.' },
        { title: 'Let the wall dry for real', desc: 'On a north wall under trees, this can take a couple of dry days. Painting early locks moisture in and leads to blistering.' },
        { title: 'Repair what is soft', desc: 'Probe sills, corners, window trim and the bottom of fascia boards. Replace or epoxy-repair rot instead of painting over it.' },
        { title: 'Prime bare spots and stains', desc: 'Stain-blocking primer over tannin bleed and knots, bonding primer on metal or glossy old paint.' },
        { title: 'Caulk, then coat', desc: 'Flexible exterior sealant at joints, then two finish coats so film thickness holds up through freeze-thaw cycles.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Signs an Auburn Exterior Is Past Due',
      items: [
        { title: 'Chalk on your hand', text: 'If a finger wiped on the siding comes away powdery, the binder is breaking down and the next coat will not last as long.' },
        { title: 'Dark streaks below the roof edge', text: 'Often mildew, but check whether gutters are overflowing from pine debris.' },
        { title: 'Open seams at trim joints', text: 'Gaps let water behind the boards, and that is where rot starts.' },
        { title: 'Peeling on the sunniest wall only', text: 'The sign that this one side needs more than a touch-up before the others.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Before an Exterior Estimate',
      items: [
        'Will gutters, trees and ground cover be protected, and how is runoff handled?',
        'Is a house built before 1978 being treated as possible lead paint during scraping?',
        'How is rot found and priced if it turns up behind trim?',
        'Is caulk included at windows, doors and trim joints?',
        'How many finish coats, and what drying time is allowed between them?',
        'What happens if the forecast turns in the middle of a wall?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a hilltop location in Auburn change how often I need to repaint?',
      a: 'It can. Wind and full sun speed up chalking and caulk failure on exposed walls, while shaded low lots tend to see mildew. The best guide is the condition of each wall, not a fixed number of years.',
    },
    {
      q: 'Can I paint vinyl siding or should I replace it?',
      a: 'Vinyl in decent shape can be painted with a vinyl-safe paint in a color not much darker than the original, since dark shades absorb heat and can warp panels. Cracked or brittle siding is a replacement conversation.',
    },
    {
      q: 'What is the best month to paint the outside of a house near Worcester?',
      a: 'Late spring through early fall is generally workable. Pick days with dry surfaces and overnight temperatures above the minimum printed on the paint can.',
    },
    {
      q: 'How do pine trees affect exterior paint?',
      a: 'They drop needles and sap that hold moisture against roof edges and siding. Trimming back branches and cleaning gutters helps paint last, and sap spots may need a stain-blocking primer.',
    },
    {
      q: 'Is pressure washing safe before repainting?',
      a: 'Low-pressure soft washing is gentler on wood and vinyl. High pressure can force water behind siding and damage older wood, so the method should match the surface.',
    },
    {
      q: 'Why do my south-facing walls peel first?',
      a: 'Sun heat and ultraviolet light break down paint film and dry out caulk faster on those sides. Spot repairs there often bring the rest of the house along on the same schedule.',
    },
  ],
  links: [
    { label: 'Interior painting in Auburn', href: '/auburn/interior-painting', note: 'Rooms, trim and ceilings inside.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product types explained in general terms.' },
    { label: 'Exterior painting in Shrewsbury', href: '/shrewsbury/exterior-painting', note: 'A similar suburban setting nearby.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form, with photos if you have them.' },
  ],
};

const cabinets: LocalPage = {
  key: 'auburn/cabinet-refinishing',
  title: 'Cabinet Refinishing in Auburn, MA Kitchens',
  description:
    'Cabinet refinishing for Auburn, MA kitchens: 1950s to 1980s wood boxes, small Cape layouts and ranch kitchens. Refinish or replace, and how it is done.',
  h1: 'Cabinet Refinishing for Auburn Kitchens Built Before the Open Plan',
  lede:
    'Solid, well-built cabinet boxes are common in Auburn’s postwar homes. Refinishing can keep them and change everything else.',
  intro: [
    'Walk into an Auburn kitchen in a Cape, a ranch or a split-level and you often find the same pattern: a compact room, a run of wood cabinets installed when the house was built or redone in the 1970s and 1980s, and a layout that works fine except for the finish. With a median home age around the late 1950s to early 1960s, many of these kitchens were never gutted, only updated in pieces.',
    'That is the situation where refinishing makes sense. If the boxes are sound and the layout works, the expensive part of a remodel is the part you are paying to throw away. The work below explains how refinishing is done, what tends to go wrong, and how to decide between it and replacement.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Side-by-Side for a Small Kitchen',
      intro: 'The right call depends on the condition of the boxes, not the doors.',
      columns: ['Option', 'What changes', 'Best when', 'Trade-off'],
      rows: [
        ['Refinish (sand, prime, spray)', 'Color and finish on existing doors and frames', 'Boxes are solid, layout works', 'Cannot change door style or fix a bad layout'],
        ['Reface', 'New door fronts, same boxes', 'You want a different door profile', 'Costs more than refinishing and still keeps the old boxes'],
        ['Replace', 'Everything, including layout', 'Boxes are water-damaged or the room must be reconfigured', 'Highest disruption and the longest wait'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What 1960s to 1980s Cabinets Are Actually Made Of',
      paragraphs: [
        'Postwar kitchens in this area commonly have solid-wood or plywood boxes with face frames. They tend to be sturdier than much of what is sold as budget cabinetry today, which is one reason refinishing them is worth discussing at all. Doors may be flat-panel, raised-panel or the 1980s oak with cathedral arches.',
        'Oak is an open-grain wood, so the grain telegraphs through paint unless it is filled. Some people like the texture, but if you want a smooth, modern look the grain has to be filled with a pore filler before priming. Maple and birch take a smoother finish with less work.',
        'The finish you see is often a lacquer or varnish loaded with decades of cooking grease. Grease is the main enemy of adhesion, so degreasing before sanding is not optional.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Moves Through Your House',
      steps: [
        { title: 'Tag and remove doors and hardware', desc: 'Every door, drawer front and hinge is numbered so each piece goes back to its own opening.' },
        { title: 'Degrease, then sand', desc: 'A strong cleaner takes off cooking residue, then the surface is scuffed so primer can bite.' },
        { title: 'Fill and repair', desc: 'Oak grain is filled if a smooth finish is wanted, dents and old hardware holes are patched, and cracks at frame joints are sealed.' },
        { title: 'Prime with a bonding primer', desc: 'This is the layer that decides whether the finish chips at the door edges a year from now.' },
        { title: 'Spray or brush the finish coats', desc: 'A hard-wearing cabinet enamel goes on in thin coats with drying time between, then cures before the doors go back.' },
        { title: 'Reinstall and adjust', desc: 'Doors are rehung, hinges tuned so reveals are even, and new hardware fitted where chosen.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems That Show Up in Auburn Kitchens',
      items: [
        { title: 'Swollen floor under the sink', text: 'Old leaks swell particleboard floors under the sink. That part needs replacement, not paint.' },
        { title: 'Yellowed varnish near the stove', text: 'Heat and grease darken the finish above the range. It must be fully stripped of residue before coating.' },
        { title: 'Doors that no longer close flush', text: 'Decades of humidity swing warp doors. Hinge adjustment fixes some, others need replacing.' },
        { title: 'Different wood species per run', text: 'Remodels done in stages mix woods. A solid color, not stain, hides that.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When to Schedule a Kitchen Refinish in Central Massachusetts',
      intro: 'Doors need dry, moderate air to cure, so the calendar matters even though the work is indoors.',
      items: [
        { title: 'Damp midsummer weeks', text: 'High humidity can slow how fast enamel hardens. Dehumidifying the work area helps, and doors should not be rehung early.' },
        { title: 'Before a holiday hosting season', text: 'Fall bookings fill up with people who want the kitchen finished before guests arrive. Ask early.' },
        { title: 'Cold months in Auburn kitchens', text: 'Dry heated air cures finishes quickly, and the kitchen is often the room you can most easily work around.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Choosing a Cabinet Finish You Will Still Like Later',
      items: [
        'Decide whether you want grain to show; if not, ask how oak is filled.',
        'Ask what primer and topcoat system is used and how long it cures before doors are rehung.',
        'Choose hardware before the doors are painted so old holes are filled in the same pass.',
        'Pick a sheen that wipes clean; satin is common, but gloss shows every fingerprint.',
        'Plan where you will cook while doors are away, and where drawer contents will go.',
        'Check that inside surfaces and shelf edges are included in the scope, not just the fronts.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my 1970s oak cabinets be painted white without the grain showing?',
      a: 'Yes, if the open grain is filled with a pore filler and sanded smooth before priming. Without that step, the grain pattern will be visible through the paint.',
    },
    {
      q: 'Is refinishing cheaper than a new Auburn kitchen?',
      a: 'Generally it is a smaller project than replacement because the boxes stay in place and no demolition is needed. How much smaller depends on size and condition, which an estimate will clarify.',
    },
    {
      q: 'How long are my kitchen doors out of the house?',
      a: 'Doors and drawer fronts are usually taken to be sprayed and returned after the finish has cured enough to handle. Exact timing depends on the products and the weather, so ask for the plan in advance.',
    },
    {
      q: 'Will the finish chip at the edges?',
      a: 'Chipping mostly comes from poor prep or the wrong primer. Degreasing, scuffing and a bonding primer are what make cabinet enamel adhere on edges and corners.',
    },
    {
      q: 'Should I replace cabinets that have water damage under the sink?',
      a: 'Swollen particleboard under a sink should be replaced or repaired, since paint cannot restore its strength. Solid frames and doors elsewhere may still be good candidates to refinish.',
    },
    {
      q: 'Can you change the layout while refinishing?',
      a: 'No. Refinishing changes color and finish only. If you need a different layout or more storage, that is a remodeling conversation with a different contractor.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Interior painting in Auburn', href: '/auburn/interior-painting', note: 'Match the walls to your new cabinet color.' },
    { label: 'Cabinet refinishing in Grafton', href: '/grafton/cabinet-refinishing', note: 'Another Worcester County kitchen market.' },
    { label: 'Free estimate form', href: '/contact', note: 'Send kitchen photos with your request.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'auburn/commercial-painting',
  title: 'Commercial Painting in Auburn, MA: Route 12 and 20',
  description:
    'Commercial painting in Auburn, MA: retail, offices and light industrial near Routes 12 and 20 and I-290. After-hours scheduling, durable coatings.',
  h1: 'Commercial Painting Along Auburn’s Highway Corridors',
  lede:
    'Retail strips, offices and warehouses near Routes 12 and 20 need painting done without losing customers or staff time.',
  intro: [
    'Auburn is a place people drive through and drive to. Routes 12 and 20 run through town, Interstate 290 and the Massachusetts Turnpike are close, and the Auburn Mall area along Route 12 anchors a large retail district. That traffic is useful for a business and hard on its buildings: exhaust film, road salt in winter and constant customers wearing at entrances and walls.',
    'A commercial paint job here is mostly a scheduling problem with a coating problem inside it. The surfaces are not exotic. The challenge is doing the work while doors stay open, deliveries keep arriving and nobody trips over a drop cloth.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Staging a Paint Job in a Building That Stays Open',
      steps: [
        { title: 'Walk the site during business hours', desc: 'Seeing the building when it is busy shows the entry points, deliveries and peak times better than any drawing.' },
        { title: 'Split the building into zones', desc: 'Painting one section at a time keeps the rest of the space usable and limits how much is out of service.' },
        { title: 'Choose the shift', desc: 'Nights, early mornings, Sundays or planned shutdowns are the normal options. The choice depends on the type of business.' },
        { title: 'Control odor and dust', desc: 'Low-odor products and temporary barriers protect staff, customers and stock in adjacent spaces.' },
        { title: 'Close out room by room', desc: 'Each zone is checked and handed back before the next one starts, so the punch list never grows into a pile.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Auburn and What They Need',
      items: [
        { title: 'Plazas and street-front shops', text: 'Faded fascia, scuffed entry doors and sun-bleached signage bands are the first things customers see. Exterior trim and doors come first.' },
        { title: 'Professional offices and clinics', text: 'Quiet hours, low odor and accurate color matching matter more than speed, especially near patient or client areas.' },
        { title: 'Metal-sided shops and storage buildings', text: 'Metal siding, bollards, floor striping and interior walls need coatings that survive forklift and cart contact.' },
        { title: 'Auburn restaurants and cafes', text: 'Washable finishes and a plan for kitchens, dining rooms and restrooms, often done on a closed day.' },
        { title: 'Multi-family and condo common areas', text: 'Hallways, stairwells and entries are painted while residents keep coming and going.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices for High-Traffic Commercial Surfaces',
      columns: ['Surface', 'Typical coating', 'Reason', 'Limit'],
      rows: [
        ['Interior drywall walls', 'Washable acrylic, eggshell or satin', 'Scrub-resistant and easy touch-up', 'Needs a primer on patched areas'],
        ['Steel doors and frames', 'Direct-to-metal or enamel after primer', 'Resists impact and rust', 'Rust must be removed first'],
        ['Concrete block exterior', 'Block filler and elastomeric or masonry coat', 'Fills pores and sheds water', 'Efflorescence has to be treated first'],
        ['Metal siding and fascia', 'Rust-inhibiting primer with a durable finish', 'Slows corrosion from road salt', 'Prep is slow on rusted panels'],
        ['Floors and striping', 'Epoxy or urethane floor coating', 'Handles vehicle and foot traffic', 'Needs cure time with area closed'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Quiet Window for Each Kind of Business',
      items: [
        { title: 'Retail', text: 'Slow periods between holiday peaks, or overnight work, avoid disrupting the weeks when the store makes most of its money.' },
        { title: 'Offices', text: 'Weekends and a few extended weeknight shifts usually keep staff out of the work area.' },
        { title: 'Warehouses', text: 'Shutdown weeks and slow inventory periods are best. Exterior work follows weather, not the business calendar.' },
        { title: 'Restaurants', text: 'A closed day is often enough for a dining room; kitchens may need an extra pass with full cure time.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Put in Writing',
      items: [
        'The days and hours of work, and who gets notified of changes.',
        'Which entrances stay open and how they are protected from wet paint.',
        'How odors are limited and which products are used near sensitive areas.',
        'How color and sheen are matched against the existing standard.',
        'How the site is cleaned and handed back each day.',
        'What happens to exterior work if weather cancels a day.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Exterior Commercial Paint Fails Faster Near Highways',
      paragraphs: [
        'Buildings near Routes 12 and 20 and I-290 pick up exhaust film, brake dust and winter road salt. Left on the surface, that film prevents paint from bonding and holds moisture against metal. Cleaning is therefore the biggest quality factor in an exterior commercial repaint, more than the product itself.',
        'Entrances wear fastest. Handles, kickplates, door edges and the lower four feet of wall take the most contact. Scheduling touch-up on those areas separately from full repaints is a sensible way to keep a storefront looking cared for between larger jobs.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can an Auburn retail store stay open during repainting?',
      a: 'Often yes, with zones, barriers and low-odor products. Heavy sanding or strong-solvent coatings are usually done after hours. The plan depends on how the store operates.',
    },
    {
      q: 'Who decides when work happens in a shared plaza?',
      a: 'The property manager or landlord usually coordinates it with tenants. A painter can propose sequencing, but approvals and notices come from the manager.',
    },
    {
      q: 'How do I keep the new color consistent across several tenant spaces?',
      a: 'Record the exact color name, sheen and manufacturer for each surface, and use the same product on each. Color sheets avoid disagreements later.',
    },
    {
      q: 'What causes paint to fail on metal buildings near highways?',
      a: 'Salt and exhaust film trap moisture on the surface and start rust beneath the coating. Cleaning, rust treatment and a primer made for metal are what prevent a quick repeat failure.',
    },
    {
      q: 'Does floor striping in a warehouse need special coatings?',
      a: 'Yes. Floor coatings are made to withstand wheels and foot traffic and need a clean, sound slab. The area typically has to stay closed while they cure.',
    },
    {
      q: 'How do I request a commercial paint estimate?',
      a: 'Use the free estimate form and describe the building type, square footage, surfaces and the hours the space is available for work.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and preparing the project.' },
    { label: 'Exterior painting in Auburn', href: '/auburn/exterior-painting', note: 'Building exteriors in more detail.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'Downtown and industrial buildings just up the road.' },
    { label: 'Send project details', href: '/contact', note: 'Share the building, the surfaces and your schedule.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const auburnPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const auburnHub: LocalPage = {
  key: 'auburn',
  title: 'Painters in Auburn, MA: Interior, Exterior & More',
  description:
    'Painting in Auburn, MA: hilltop and valley homes, postwar capes and ranches, and highway-side businesses. Four services, one free estimate form.',
  h1: 'Painting in Auburn, Massachusetts',
  lede:
    'From Pakachoag Hill to Stoneville and Pondville, here is what Auburn houses and buildings ask of a paint job.',
  intro: [
    'Auburn sits next to Worcester in Worcester County, with one ZIP code, 01501, and a long history behind it. The state historical survey describes a settlement on Pakachoag Hill and Prospect Hill in the 1720s, textile villages at Stoneville and Pondville, and farmland that gave way to suburban streets. Robert Goddard launched his first liquid-fueled rocket from Pakachoag Hill in 1926.',
    'What that means for painting is simple. Houses are mostly mid-century, on varied terrain, and a lot of commercial building sits along heavily used roads. This page gives a map of the four services we offer in town and a few local things to keep in mind before you request an estimate.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Ways to Paint in Auburn',
      items: [
        { title: 'Walls, ceilings and woodwork', text: 'Interior work for capes, ranches and splits, including lead-safe habits for older homes.' },
        { title: 'Clapboard, vinyl and entry doors', text: 'Exterior repainting that accounts for hilltop wind, shade and road grime.' },
        { title: 'Solid cabinet boxes', text: 'Refinishing for solid postwar boxes without a gut remodel.' },
        { title: 'Highway-side buildings', text: 'Commercial work scheduled around business hours near Routes 12 and 20.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'The Shape of the Town and What It Means for Paint',
      paragraphs: [
        'Auburn is an upland community, with homes on hills, in shaded low spots and in old village pockets. The same street can have a wind-blasted hilltop wall and a damp, north-facing basement wall within a few lots. For that reason, no single paint plan fits every Auburn house.',
        'Median home age here sits around the late 1950s to early 1960s according to several public data sources, so many houses fall under federal lead-safe rules for painted surfaces built before 1978. That affects prep far more than it affects color.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Neighborhood Notes From Stoneville to Pakachoag',
      paragraphs: [
        'Stoneville and Pondville started as small textile villages, and their older houses may carry many layers of paint on clapboard and trim. Expect more scraping, more priming and more attention to rot at sills and corners than on a newer house.',
        'Pakachoag Hill and Prospect Hill were once farmland, and the older farmhouses on them sit alongside later Capes and ranches. Hilltop houses take wind and sun, so their south and west walls usually need attention sooner than the sheltered ones.',
        'Along Routes 12 and 20 and near Interstate 290, business owners deal with exhaust film and road salt. If you manage a building there, the commercial page covers staging and coatings in detail, and the exterior page explains how grime affects adhesion on any building.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Things to Settle Before Anyone Quotes Your Job',
      items: [
        'The year your house was built, because that decides the prep method.',
        'Which rooms or sides of the house you actually want painted.',
        'Any known moisture issue, from a leaky sill to a damp basement.',
        'The color changes you want, and whether trim sheen is changing.',
        'When you need work done and when the house or business is available.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through an Auburn Calendar',
      items: [
        { title: 'Auburn in spring', text: 'Good for interior projects and early exterior repairs once walls dry.' },
        { title: 'Auburn in summer', text: 'Main exterior season; watch humidity on shaded walls.' },
        { title: 'Auburn in autumn', text: 'Dry, cool days suit trim and doors before winter.' },
        { title: 'Auburn in winter', text: 'Interiors, cabinets and commercial after-hours work.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Form to Finished Rooms',
      steps: [
        { title: 'Describe the project', desc: 'Send the form with the type of work, the age of the building and any photos.' },
        { title: 'Review the scope', desc: 'Confirm the surfaces, repairs and prep before color is chosen.' },
        { title: 'Schedule around your life', desc: 'Pick the days that work for the household or the business.' },
        { title: 'Walk the finished work', desc: 'Check every room or wall together and note anything to touch up.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Auburn Service Fits Which Problem',
      columns: ['Problem', 'Likely service', 'Why'],
      rows: [
        ['Dingy walls and worn trim', 'Interior painting', 'Fresh walls and a consistent trim finish change the look fastest'],
        ['Peeling siding or faded vinyl', 'Exterior painting', 'Stops water getting behind the boards'],
        ['Dated but solid kitchen boxes', 'Cabinet refinishing', 'Keeps the boxes, changes the color'],
        ['Tired storefront or office', 'Commercial painting', 'Done around trading hours'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Which areas of Auburn do you cover?',
      a: 'The whole town, including Stoneville, Pondville, and the neighborhoods around Pakachoag Hill and Prospect Hill. Use the estimate form with your address so the project can be discussed.',
    },
    {
      q: 'Does my Auburn home need lead testing before painting?',
      a: 'Homes built before 1978 may contain lead paint. Anyone doing paid work that disturbs those surfaces should follow EPA lead-safe practices; ask about it up front.',
    },
    {
      q: 'Can an Auburn house get inside and outside painting in a single booking?',
      a: 'You can request both on the form. The scheduling usually splits them, since exterior work depends on weather and interior work does not. Mention both in the first message so the sequence can be planned.',
    },
    {
      q: 'Is Auburn close to Worcester for scheduling purposes?',
      a: 'Auburn borders Worcester, so many people in town compare options across both. We list separate pages for each town so you can see local details for yours.',
    },
    {
      q: 'What information helps a painter quote my Auburn project?',
      a: 'The size of the rooms or walls, the age of the building, the condition of surfaces, and photos. More detail narrows the scope sooner.',
    },
  ],
  links: [
    { label: 'Interior painting in Auburn', href: '/auburn/interior-painting', note: 'Rooms, trim and old-house prep.' },
    { label: 'Exterior painting in Auburn', href: '/auburn/exterior-painting', note: 'Hills, shade and road film.' },
    { label: 'Cabinet refinishing in Auburn', href: '/auburn/cabinet-refinishing', note: 'Kitchens built before open plans.' },
    { label: 'Commercial painting in Auburn', href: '/auburn/commercial-painting', note: 'Businesses on Routes 12 and 20.' },
    { label: 'Free estimate', href: '/contact', note: 'Online form.' },
  ],
};
