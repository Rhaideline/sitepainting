import type { CityProfile, LocalPage } from './types';

/*
 * NORTH ANDOVER, MA — research sheet.
 *
 * Sources used (search results and Wikipedia; the town and ecode360 pages
 * blocked automated fetch, so no permit facts are asserted):
 *  - Wikipedia, North Andover, Massachusetts: ZIP 01845, incorporated 1646 as
 *    part of Andover and separated in 1855, first-period houses, Lake
 *    Cochichewick, Osgood Hill / Weir Hill / Reas Pond, Harold Parker State
 *    Forest, Merrimack and Shawsheen rivers, Routes 114/125/133, I-495,
 *    Merrimack College, Brooks School, 10,964 housing units (2010 census).
 *  - Massachusetts Historical Commission survey list and NPS: North Andover
 *    Center Historic District listed on the National Register in 1979.
 */

export const northAndoverProfile: CityProfile = {
  slug: 'north-andover',
  county: 'Essex County',
  zips: ['01845'],
  areas: ['Old Center', 'Lake Cochichewick shoreline', 'Merrimack College area', 'Salem Turnpike corridor', 'Shawsheen River mill sections'],
  housing:
    'North Andover was part of Andover until 1855, and the housing stock reflects that long history: several first-period houses from before 1720 still stand, the Old Center holds old farmhouse and Federal-era buildings, land along the Shawsheen and Merrimack rivers was developed around mills, and the southwest stayed agricultural longer before filling in with later houses. The 2010 census counted 10,964 housing units, and the town is generally described as a bedroom community of Greater Boston.',
  ground:
    'The town sits south of the Merrimack River, with the Shawsheen River forming part of its western edge. Lake Cochichewick dominates the northeastern quarter of town, bordered by the Osgood Hill and Weir Hill reservations and the Reas Pond Conservation Area, and brooks, streams and ponds are scattered throughout. About 5 percent of the town’s area is water.',
  landmarks: [
    'Lake Cochichewick',
    'Osgood Hill Reservation',
    'Weir Hill Reservation',
    'Reas Pond Conservation Area',
    'Harold Parker State Forest (portions)',
    'Charles W. Ward Reservation (portions)',
    'North Andover Center Historic District (National Register, 1979)',
    'Merrimack College',
    'Brooks School',
  ],
  roads: ['Route 114 (Salem Turnpike)', 'Route 125', 'Route 133', 'Interstate 495', 'Great Pond Road', 'Salem Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'north-andover/interior-painting',
  title: 'Interior Painting in North Andover, MA: Rooms & Trim',
  description:
    'Interior painting for North Andover MA homes: first-period and Old Center plaster, mill-era houses, newer drywall, lead-safe prep in old homes.',
  h1: 'Interior House Painting in North Andover, Massachusetts',
  lede:
    'Walls, ceilings and trim painted around how North Andover houses were actually built, from farmhouses that predate 1720 to later subdivision colonials.',
  intro: [
    'North Andover was part of Andover until 1855, and you can read that history in its interiors. A handful of first-period houses from before 1720 are still standing, the Old Center is full of early farmhouse and Federal-era buildings, the river sections grew up around mills, and the southwest of town stayed agricultural for a long time before newer houses filled in. Two painters walking through two North Andover homes on the same afternoon may be dealing with entirely different surfaces.',
    'For that reason an interior estimate here should begin with the age and construction of the house rather than square footage. Prep, patching and the order of coats are what separate paint that looks good for years from paint that shows every crack by next spring. This page covers what we look at in each kind of North Andover interior and what you should ask any painter who comes to quote.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Walls You Will Meet Across Town',
      paragraphs: [
        'In the oldest houses, near the Old Center and along the roads that were farm lanes in the 1700s, walls may be plaster over lath, sometimes over hand-split lath, with wide pine boards, uneven floors and doors that have been shaved to fit frames that moved. Hairline cracks are part of the character. Plaster that sounds hollow when tapped or bulges near a ceiling is a different matter, and it should be secured or patched before any finish coat or the crack will return.',
        'Mill-era and early twentieth-century houses near the Shawsheen and Merrimack river sections tend to have taller baseboards, stained or painted woodwork, built-in cabinets and radiators that have been repainted many times. The common problem is paint buildup: casings and window sashes that no longer close properly because of decades of coats.',
        'Later houses, built as the town became a commuter suburb, are mostly drywall with builder-grade trim and flat ceiling paint. Taped seams, nail pops and thin factory paint are the usual story. These walls take new paint easily, but only if patched spots are primed so they do not flash through the topcoat.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Order of Work in a Lived-In House',
      intro: 'A sequence that keeps dust and fumes under control while the family keeps using the house.',
      steps: [
        { title: 'Walk-through with a pencil', desc: 'Every crack, stain, loose casing and water mark is marked before anything is covered, so the scope of repairs is agreed on paper and not argued about later.' },
        { title: 'Protect floors and furniture', desc: 'Heavy drop cloths on wood floors that may be original, plastic over furniture left in the room, and masking on hardware and outlets.' },
        { title: 'Repair and spot-prime', desc: 'Patching compounds need to dry fully and be sanded smooth, then primed. Stain-blocking primer goes over water marks, smoke and tannin bleed from old wood.' },
        { title: 'Ceilings first', desc: 'Ceilings go before walls so any drips land on surfaces that are about to be painted anyway.' },
        { title: 'Walls, then trim', desc: 'Walls are rolled and cut in; trim, doors and baseboards follow with a harder-wearing finish and a smooth brush-and-sand routine between coats.' },
        { title: 'Walk-through at the end', desc: 'Lights are checked from several angles, touch-ups are done, and tape lines are inspected before the room is handed back.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Older North Andover Houses Surprise People',
      intro: 'Problems that turn up behind the first coat of paint more often than homeowners expect.',
      items: [
        { title: 'Sashes sealed by old coats', text: 'Decades of coats can seal sashes into their frames. Freeing them gently, without cracking old glass, takes time that belongs in the estimate.' },
        { title: 'Old paper beneath current paint', text: 'Older rooms often have a layer or two of wallpaper beneath the current surface. Painting over loose paper bubbles; removal and skim coating is the safer route.' },
        { title: 'Out-of-plumb frames', text: 'Door and window frames in very old houses are rarely square. Caulk lines and reveals have to follow the building, not a level.' },
        { title: 'Smoke and tannin stains', text: 'Fireplace surrounds and old pine boards bleed through ordinary primer. A stain-blocking primer is the only way to keep the yellow from returning.' },
        { title: 'Mismatched additions', text: 'A 1980s family room attached to a 1790s house has different walls, different light and different trim profiles, and the paint choices should help them read as one home.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Finish to Room in a New England House',
      intro: 'Sheen changes how a wall looks and how it survives. These are the usual choices.',
      columns: ['Surface', 'Typical finish', 'Why', 'Watch for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and small imperfections', 'Bathroom ceilings need a mildew-resistant product'],
        ['Living room walls', 'Matte or eggshell', 'Soft look that forgives wavy plaster', 'Higher sheen shows every ripple in old walls'],
        ['Kitchens and baths', 'Satin', 'Wipes clean and tolerates steam', 'Prep for grease before any paint'],
        ['Trim and doors', 'Semi-gloss', 'Takes hand wear and washing', 'Needs careful sanding of old oil-based layers'],
        ['Stair rails and banisters', 'Satin or semi-gloss enamel', 'Constant touch demands a hard coat', 'Cure time before regular use'],
      ],
    },
    {
      kind: 'prose',
      heading: 'If the House Was Built Before 1978',
      paragraphs: [
        'Older North Andover houses, and that covers a large share of the town given its long history, are the ones most likely to have lead in some layer of paint. Federal rules for renovation work in pre-1978 homes require lead-safe practices when paint is disturbed, and Massachusetts has its own lead law aimed at protecting young children.',
        'In practice that means containment before sanding, wet scraping instead of dry, HEPA cleanup and no open flame or heat gun on old paint. If you have a child under six at home, say so at the estimate stage. The official EPA and Massachusetts pages hold the exact current requirements, and a painter should be able to explain how they apply to your rooms.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before a North Andover Painter Starts',
      intro: 'Plain questions that tell you whether someone has painted old houses before.',
      items: [
        'Do you test for loose plaster before painting, and how do you repair it?',
        'How will you handle painted-shut windows and thick buildup on casings?',
        'What is the plan if a wallpaper layer is under the current paint?',
        'Which primer goes over stains, and where do you use it?',
        'How are rooms protected and how is dust contained while we live here?',
        'Is lead-safe work practice part of the plan for a house built before 1978?',
        'What does cleanup and the final walk-through look like?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My North Andover house has plaster walls with cracks. Can they be painted over?',
      a: 'Hairline cracks can be filled, primed and painted, and they sometimes reappear in seasonal movement. Cracks with loose or hollow plaster behind them need to be secured or patched first. A good estimate describes how each type of crack will be handled.',
    },
    {
      q: 'How do I know if I should worry about lead paint inside an older home here?',
      a: 'Houses built before 1978 may have lead in some layers, and the federal RRP rule applies to renovation work in those homes. Ask the painter whether they follow lead-safe practices for sanding and scraping, and consider a test before disturbing old trim or windows.',
    },
    {
      q: 'Is it better to repaint trim or replace it in a very old house?',
      a: 'In most cases repainting is the right call, because original profiles are hard to match. Replacement is for pieces that are rotted or missing. Stripping heavy buildup is sometimes worth it on detailed casings.',
    },
    {
      q: 'Can you paint around furniture and keep us living in the house?',
      a: 'Many families stay in during interior painting. Rooms are usually done in sequence so a bedroom or kitchen is available again quickly. Ask for a room order that fits how you live.',
    },
    {
      q: 'What color works for a dark room in a house with small windows?',
      a: 'Warm whites and soft tones reflect more light, but color should be tested on the wall in morning and evening light. Old houses with small windows often look different from room to room, so sampling in place matters.',
    },
  ],
  links: [
    { label: 'Exterior painting in North Andover', href: '/north-andover/exterior-painting', note: 'The outside of the same older houses, and what weather does to it.' },
    { label: 'Cabinet refinishing in North Andover', href: '/north-andover/cabinet-refinishing', note: 'Kitchens that have not been updated since the house was built.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What homeowners should know before sanding old trim.' },
    { label: 'Interior painting in Andover', href: '/andover/interior-painting', note: 'The neighboring town that shares North Andover’s early history.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'north-andover/exterior-painting',
  title: 'Exterior Painting in North Andover, MA: Lakes & Weather',
  description:
    'Exterior painting in North Andover MA: Lake Cochichewick humidity, Merrimack Valley freeze-thaw, old clapboard, season windows and what prep matters most.',
  h1: 'Exterior House Painting in North Andover, MA',
  lede:
    'Siding, trim and porches painted for a town with a big lake, river valleys and the full New England swing between summer humidity and winter freeze.',
  intro: [
    'North Andover has plenty of water for a town this size. Lake Cochichewick takes up much of the northeast, the Merrimack River runs along the northwest and the Shawsheen along the western side, and brooks, ponds and conservation land fill in between. Houses near any of them live with more moisture in the air and in the ground than houses on a dry hill, and exterior paint is where that shows up first.',
    'Add the usual New England cycle of freezing, thawing, ice and strong summer sun, and the exterior of a house here is a hard-working surface. Whether you own a farmhouse older than the town’s separation from Andover or a newer colonial off Route 114, the same principle applies: paint that lasts is built on the work you cannot see once the final coat is on.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Paint Year on a North Andover House',
      intro: 'What each season does to a painted exterior and what to do about it.',
      items: [
        { title: 'Late winter and thaw', text: 'Look for peeling at the bottoms of clapboards, around window sills and under gutters where ice dams backed up. Early notes make spring repairs smaller.' },
        { title: 'Mud season', text: 'Mud, pollen and wet ground slow the work. Surfaces must be dry and temperatures steady before primer goes on, so wait for consistent days rather than the first warm one.' },
        { title: 'High summer', text: 'The best painting window, though direct afternoon sun on south and west walls can flash-dry paint. Painters often chase the shade around the house.' },
        { title: 'September window', text: 'A second good window: cooler nights, lower humidity, and time to finish before leaves and frost. Check forecast overnight lows before the last coat.' },
        { title: 'Late fall', text: 'Cold and damp cut the margin for error. Many exterior jobs should be pushed into spring once nights drop low enough to slow curing.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Moisture Near the Lake, the Rivers and the Brooks',
      paragraphs: [
        'Water affects paint in two ways: through the air and through the ground. Houses close to Lake Cochichewick and in low spots near brooks tend to stay damp longer in the morning, and north-facing walls shaded by trees may never fully dry. That is where mildew grows and where paint bonds poorly if the surface was not cleaned first.',
        'Ground moisture matters at the bottom of the building. Splashback from a patio or lawn that touches the siding, soil piled against sills, or gutters that dump beside the foundation keep the lowest boards wet. Painting over wood that stays wet only gets a few seasons out of the finish.',
        'The fix is a combination of cleaning, drying, priming bare wood and improving what can be changed: trimming plantings away from siding, extending downspouts, and leaving a clear gap above the soil line.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Find Here and How Each One Is Prepped',
      intro: 'The same paint behaves differently on different substrates.',
      columns: ['Siding', 'Where you see it', 'Prep that matters', 'Common failure'],
      rows: [
        ['Wood clapboard', 'Older farmhouses and Old Center homes', 'Scrape loose paint, sand edges, prime bare wood, caulk joints', 'Peeling at lower courses and butt joints'],
        ['Wood shingle', 'Capes and some older shore-style homes', 'Wash, let dry, back-prime or stain as needed', 'Cupped shingles and uneven weathering'],
        ['Cement-fiber board', 'Newer additions and replacements', 'Clean, spot-prime cut edges', 'Caulk failure at butt joints'],
        ['Aluminum or steel', 'Houses re-sided in earlier decades', 'Degrease, remove chalk, bonding primer', 'Chalking and fading in direct sun'],
        ['Brick and masonry trim', 'Commercial buildings and foundations', 'Repair mortar, let dry, use breathable coating', 'Trapped moisture causing flaking'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Exterior Prep Looks Like Before Any Paint Opens',
      steps: [
        { title: 'Wash the house', desc: 'A low-pressure wash removes dirt, mildew and chalk. High pressure can force water behind old clapboards, so pressure is a setting, not a goal.' },
        { title: 'Scrape and sand', desc: 'Loose paint comes off down to a sound edge, and the transition is feathered so the old edge does not telegraph through new coats.' },
        { title: 'Repair rot', desc: 'Soft wood is cut out and replaced or filled with an exterior-grade repair compound. Painting over rot guarantees the problem returns.' },
        { title: 'Prime bare wood', desc: 'Every patch of bare wood gets primed the same day it is exposed, before moisture or dust arrives.' },
        { title: 'Caulk the joints', desc: 'Gaps at trim, corners and windows are sealed with a paintable, flexible exterior caulk. Skip joints that must breathe, such as the bottoms of clapboards.' },
        { title: 'Two finish coats', desc: 'Two coats, applied by brush and roller or spray and back-brush, give a film thick enough to ride out freeze-thaw.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots to Look at Around Your House',
      items: [
        { title: 'Clapboards nearest the soil', text: 'Water splash and snow piles collect here, so paint fails first.' },
        { title: 'Sill tops and sash rails', text: 'Water pools on horizontal surfaces. Check for soft spots with a screwdriver.' },
        { title: 'Porch posts and steps', text: 'End grain absorbs water. Prime the cut ends before paint goes on.' },
        { title: 'Fascia under the gutters', text: 'Ice dams back water onto trim and soffits. Peeling here may signal a gutter or insulation issue.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Reading an Outdoor Painting Quote Line by Line',
      items: [
        'Does the estimate list washing, scraping, priming and caulking as separate steps?',
        'How many coats are quoted and who decides when the weather is right?',
        'What is the plan for rotted trim and who replaces it?',
        'If the house was built before 1978, how will lead-safe practices be handled?',
        'How will plants, walkways and the lawn be protected?',
        'What happens if rain forces a delay mid-job?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should a North Andover house be repainted outside?',
      a: 'It varies with exposure, siding and the quality of the last job. Shaded or damp sides may need attention sooner than sunny ones. A yearly walk-around catching small failures early extends the whole schedule.',
    },
    {
      q: 'Does living near Lake Cochichewick change how I should paint?',
      a: 'Damp air and shaded walls mean more mildew and slower drying, so cleaning, drying time and a mildew-resistant finish matter more. Keeping plantings trimmed back helps walls dry.',
    },
    {
      q: 'Can paint go on in October or November?',
      a: 'Only when daytime temperatures and overnight lows stay within what the product label allows. Cold, damp mornings can ruin a coat, so many exterior jobs are better in late spring or early fall.',
    },
    {
      q: 'Is pressure washing safe for old wood siding?',
      a: 'Low pressure is safe in careful hands. High pressure can gouge soft wood and drive water behind boards. A soft wash with a cleaner is often better on older siding.',
    },
    {
      q: 'My house was built before 1978. Is exterior scraping a lead concern?',
      a: 'It can be. Scraping and sanding old paint can create lead dust, so the federal RRP rule requires lead-safe practices on pre-1978 homes. Ask any painter how they contain debris and clean up.',
    },
  ],
  links: [
    { label: 'Interior painting in North Andover', href: '/north-andover/interior-painting', note: 'The same houses from the inside, where age shows up differently.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A broader look at finishes that hold up in this climate.' },
    { label: 'Exterior painting in Methuen', href: '/methuen/exterior-painting', note: 'Next town west along the Merrimack, with similar river exposure.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Why scraping old siding needs a plan.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'north-andover/cabinet-refinishing',
  title: 'Cabinet Refinishing in North Andover, MA: Kitchens',
  description:
    'Kitchen cabinet refinishing in North Andover MA: older farmhouse kitchens, 1980s oak, finish choices, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in North Andover, MA',
  lede:
    'Painted and refinished cabinets for kitchens in everything from antique farmhouses to later suburban colonials, with the doors and boxes treated for real daily use.',
  intro: [
    'Kitchens in North Andover have been updated in layers. An early farmhouse may have a 1950s galley tucked behind a wall, a mill-era house might have built-in cupboards that were never meant to be thrown out, and a newer colonial often has honey oak boxes from the decade it was built. Each of these calls for a different decision about refinishing.',
    'Cabinet boxes in good shape are expensive to replace and surprisingly easy to renew. A good refinish is mostly cleaning, sanding, priming and careful spraying or brushing, and it can change the feel of a kitchen without moving a single wall. This page walks through how that decision usually breaks down in a town with this mix of homes.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Three Differ',
      intro: 'All three change the look. They differ in cost, mess and how long the kitchen is out of use.',
      columns: ['Option', 'What happens', 'Best when', 'Limits'],
      rows: [
        ['Refinish', 'Existing doors and boxes are cleaned, sanded, primed and painted or stained', 'Boxes are sound and the layout works', 'Does not change door style or layout'],
        ['Reface', 'New door fronts and veneer over existing boxes', 'You want a new door profile', 'Depends on box condition; more dust than paint alone'],
        ['Replace', 'Cabinets removed and new ones installed', 'Layout changes, boxes are failing or water damaged', 'Highest cost, longest disruption, may need other trades'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Types You Find Across North Andover',
      intro: 'The house era often tells you what is behind the doors.',
      items: [
        { title: 'Farmhouse and period kitchens', text: 'Doors may be face-frame with inset hinges, and wood species vary. Decades of grease build up around the stove, and old finishes need careful cleaning before anything bonds.' },
        { title: 'Mid-century and mill-era kitchens', text: 'Painted wood or plywood boxes with simple slab or shaker-style doors. These often respond well to refinishing since the wood is solid and the layout is compact.' },
        { title: 'Oak-heavy suburban kitchens', text: 'Open grain oak from later decades shows through paint unless it is filled. Choose a stain-grade refresh or a grain-filled paint finish deliberately.' },
        { title: 'Additions and open plans', text: 'Where an older kitchen was opened into a family room, the cabinets should be updated to match so the space reads as one design.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Actually Proceeds',
      steps: [
        { title: 'Label and remove', desc: 'Doors and drawer fronts come off, numbered so they return to the right opening. Hinges and pulls are bagged by door.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen grease is the main reason cabinet paint peels. Cleaners cut the film around the stove and handles before any sanding.' },
        { title: 'Sand and fill', desc: 'Surfaces are scuffed for adhesion, dings are filled, and open grain is filled where a smooth finish is wanted.' },
        { title: 'Prime with a bonding primer', desc: 'A primer made for slick or previously finished surfaces locks the new coating to the old one.' },
        { title: 'Spray or brush the finish', desc: 'Sprayed finishes give the smoothest result; brushed work can look good with the right product and technique. Several thin coats cure harder than one thick coat.' },
        { title: 'Cure before rehang', desc: 'Doors rest flat while the finish hardens, then hardware goes back and doors are adjusted for even gaps.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When in the Calendar a Kitchen Can Lose Its Doors',
      items: [
        { title: 'Muggy July weeks', text: 'High humidity slows cure on some finishes. Air movement and patience matter, and tight schedules are hard to keep in July.' },
        { title: 'Woodstove and furnace months', text: 'Dry indoor air helps curing, but you can lose the use of the kitchen for holiday weeks, so plan around them.' },
        { title: 'Before selling', text: 'Refinished cabinets are a common step before listing a house. Neutral colors photograph well and avoid taste-specific choices.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking About Your Cabinets',
      items: [
        'Are the boxes sound, or is there swelling near the sink or dishwasher?',
        'Is the existing finish oil-based, and how will it be prepared?',
        'Will the doors be sprayed off-site, or on site?',
        'How are open-grain oak cabinets handled?',
        'What hardware will be reused and what is replaced?',
        'How long is the kitchen out of use, and what is the plan for the sink and stove?',
        'If the house is old, are lead-safe practices part of the plan for sanding?',
      ],
    },
    {
      kind: 'prose',
      heading: 'When Replacing Is the More Honest Answer',
      paragraphs: [
        'Refinishing cannot fix a kitchen that does not work. If the layout traps the cook, if the sink base is swollen from years of leaks, or if the cabinet boxes are particleboard that has crumbled at the edges, new paint only makes a tired room look tidy for a while.',
        'In an older house where the kitchen is part of the character, a middle path often works best: keep and refinish the cabinets that are solid, and replace only the pieces that are damaged. A good painter will tell you which situation you are in before any work starts, and will not push a refinish if replacement is the right call.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can honey oak cabinets from a newer North Andover house be painted smoothly?',
      a: 'Yes, but oak has an open grain that shows through paint. For a smooth look the grain needs filling before primer, which adds steps. A stain refresh is the alternative if you like the grain.',
    },
    {
      q: 'Will refinished cabinets chip near the stove and sink?',
      a: 'Any painted surface can chip at high-use edges. Good prep and a hard cabinet-grade coating reduce it, and a bit of touch-up over the years is normal.',
    },
    {
      q: 'How long does a kitchen out of service last during refinishing?',
      a: 'It depends on kitchen size and finish type. Doors often go off-site, so the kitchen stays usable-ish without them. Ask for a schedule and what you will have access to each day.',
    },
    {
      q: 'Can old farmhouse cabinets with thick paint be refinished?',
      a: 'Often yes, though heavy buildup may need stripping to keep hinges and edges crisp. Sound old wood is worth saving, but painters should check for lead on pre-1978 finishes.',
    },
    {
      q: 'Should I change hardware at the same time?',
      a: 'It is the easiest time. New pulls can match existing holes or be filled and redrilled, and doing it during refinishing avoids scuffing a fresh finish later.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs. replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller guide to the refinish-or-replace decision.' },
    { label: 'Interior painting in North Andover', href: '/north-andover/interior-painting', note: 'Walls and trim in the same house, painted to match.' },
    { label: 'Cabinet refinishing in Andover', href: '/andover/cabinet-refinishing', note: 'The neighboring town with many similar kitchens.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your kitchen.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'north-andover/commercial-painting',
  title: 'Commercial Painting in North Andover, MA: Business Sites',
  description:
    'Commercial painting in North Andover MA: Route 114 and 125 businesses, office and retail interiors, after-hours scheduling and exterior maintenance.',
  h1: 'Commercial Painting in North Andover, Massachusetts',
  lede:
    'Painting for offices, retail, institutional and light-industrial buildings along North Andover’s main roads, scheduled around the people who work in them.',
  intro: [
    'North Andover’s commercial activity follows its roads. Route 114, the Salem Turnpike, carries a long run of retail and office space, Routes 125 and 133 share much of their path through town, and Interstate 495 along the Lawrence border pulls in business from outside. The town also has institutions with their own buildings, including Merrimack College and the Brooks School, and a history of industry along the rivers.',
    'Painting a commercial building here is rarely only about color. It is about doing the work while the doors stay open, protecting inventory, meeting a tenant’s move-in date or a landlord’s lease deadline, and leaving a surface that survives foot traffic. This page covers the planning questions that decide whether a commercial painting job goes smoothly.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types Along the Main Roads',
      intro: 'Each kind of building calls for a different painting plan.',
      items: [
        { title: 'Strip retail and small storefronts', text: 'Exterior trim, signage areas and doors take weather and traffic, and interior walls get scuffed fast. Short windows between tenants drive the schedule.' },
        { title: 'Professional offices', text: 'Quiet, clean work is the priority. Low-odor products and after-hours or weekend painting keep clients and staff undisturbed.' },
        { title: 'Warehouse bays and light-industrial shells', text: 'Large walls, high ceilings and sometimes lifts. Safety lines, floor protection and equipment coverage dominate the plan.' },
        { title: 'Institutional and school buildings', text: 'Campus and school work often follows the academic calendar, with summer and break periods the main windows.' },
        { title: 'Converted older buildings', text: 'Mill-era and older commercial structures may have brick, plaster, tin ceilings and multiple coating layers that need careful prep.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Space That Cannot Close',
      intro: 'A typical sequence for an occupied office or shop.',
      steps: [
        { title: 'Site walk with the manager', desc: 'Dates, access, parking, noise limits, security and what must stay powered are all confirmed in advance.' },
        { title: 'Phase by zone', desc: 'The space is divided into sections so only one area is out of use at a time, with furniture moved and covered per zone.' },
        { title: 'Protect finishes and stock', desc: 'Floors, counters, displays, electronics and merchandise are covered, and dust is contained with barriers.' },
        { title: 'Paint after hours where needed', desc: 'Evenings or weekends let a business keep trading during the day, and ventilation has time to clear overnight.' },
        { title: 'Cure and reopen', desc: 'Surfaces are checked, touch-ups are done, and each zone is handed back with a clean floor and tidy edges.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Coatings to North Andover Building Surfaces',
      columns: ['Surface', 'Typical coating', 'Reason', 'Consideration'],
      rows: [
        ['Office walls', 'Low-odor acrylic, eggshell', 'Washable and quiet to apply', 'Needs a primer over dark colors'],
        ['Hallways and corridors', 'Scrubbable satin or semi-gloss', 'Heavy touch and cart traffic', 'Protect edges and corners'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Hard finish for constant use', 'Rust treatment first'],
        ['Exterior stucco and block', 'Elastomeric or masonry coating', 'Bridges small cracks and sheds water', 'Repair first, keep breathable'],
        ['Restrooms', 'Mildew-resistant semi-gloss', 'Moisture and cleaning chemicals', 'Ventilation affects cure'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning Around the Business Calendar',
      items: [
        { title: 'School-break summer', text: 'Quiet months for schools and campuses, and a good time for exterior work on commercial buildings.' },
        { title: 'Pre-holiday fall', text: 'Retail often wants to be finished before the holiday traffic starts, so fall interiors need early booking.' },
        { title: 'Slow months', text: 'Interior work continues, and slower weeks for some businesses make good painting windows.' },
        { title: 'Storefront refresh in April', text: 'Exterior touch-ups after the thaw, storefront refreshes and tenant turnovers around lease dates.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Commercial Job Starts',
      items: [
        'Who is the contact on site and when can the crew enter?',
        'Which areas must stay open to customers or staff?',
        'Are there odor, noise or dust limits?',
        'Who moves furniture, inventory and equipment?',
        'Is a lift or scaffolding needed, and who approves it?',
        'What is the schedule if a delivery or event changes access?',
        'For an older building, how will old coatings be tested before sanding?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Maintaining Exteriors Facing Route 114 Traffic',
      paragraphs: [
        'Buildings on busy roads collect road film, salt spray in winter and exhaust residue year-round. Painted exteriors on the roadside face of a building usually need washing and touch-ups sooner than those facing a back lot.',
        'A maintenance plan is cheaper than a repaint after failure. Walk the property each spring, note chipped trim, cracked caulk and rust bleeding from fasteners, and fix small items before they spread. Landlords and property managers benefit from a simple annual list that is easy to hand to a contractor.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Bid for a Campus or Multi-Tenant Building',
      paragraphs: [
        'A building with several tenants or departments has more decision-makers than a single storefront. Someone approves colors, someone controls the keys, and someone else decides when the lobby can be closed. Naming one point of contact on each side before the job starts prevents most of the delays that show up later.',
        'Ask for a bid that breaks the work into areas, with a line for common spaces such as stairwells, restrooms and entrances. That makes it easy to approve part of the work now and the rest next quarter, and it makes comparing bids honest. Also confirm whether the estimate covers wall repair, because patching can be the largest part of the schedule in a building where fixtures and signs have moved over the years.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint our North Andover office without closing it?',
      a: 'Often yes. Work is usually phased by area and done outside business hours where needed, with low-odor products and barriers. The details depend on your space and tenants.',
    },
    {
      q: 'How do I plan a repaint between tenants?',
      a: 'Agree on the move-out and move-in dates first, then work backward. Patching and priming take as long as painting, so the empty period should include them.',
    },
    {
      q: 'What should a property manager ask for in a commercial painting bid?',
      a: 'A scope by area, coating products, number of coats, access assumptions, protection plan and cleanup terms. Comparing bids is much easier when each lists the same items.',
    },
    {
      q: 'Does a school or campus building have special painting requirements?',
      a: 'Institutional work usually involves background checks, schedules around terms, and low-odor products. Ask the facilities office about their rules before bidding.',
    },
    {
      q: 'How often should commercial exteriors be repainted along a busy road?',
      a: 'There is no single number. Exposure, material and prior prep decide it, and roadside faces often need attention sooner than sheltered ones.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice for owners and managers.' },
    { label: 'Commercial painting in Lawrence', href: '/lawrence/commercial-painting', note: 'The neighboring city, with larger mill-era buildings.' },
    { label: 'Exterior painting in North Andover', href: '/north-andover/exterior-painting', note: 'Weather and prep details for outdoor surfaces.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share your building type and schedule on the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const northAndoverPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const northAndoverHub: LocalPage = {
  key: 'north-andover',
  title: 'Painters in North Andover, MA: Homes & Businesses',
  description:
    'Painting in North Andover MA: how age, lakes, rivers and roads shape interior, exterior, cabinet and commercial jobs, plus what to ask before hiring.',
  h1: 'Painting Services in North Andover, Massachusetts',
  lede:
    'A guide to painting in a town that began in 1646, split from Andover in 1855 and now mixes farmhouses, mill sections, lakeside homes and busy commercial roads.',
  intro: [
    'North Andover is a town with a long memory and a modern commute. It was settled as part of the Cochichewick Plantation, incorporated in 1646 as Andover, and became its own town in 1855. Today it is considered a bedroom community for Greater Boston, with Merrimack College, the Brooks School and a long stretch of Route 114 retail and offices shaping daily life.',
    'That layered history shapes what painting here involves. A few homes are older than any building code. Others date from later suburban growth. Some sit by Lake Cochichewick or along the Merrimack and Shawsheen rivers, where damp air and wet ground affect paint. Mass Painters Pro serves Massachusetts, and the notes below help you work out what your particular property needs.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Makes Painting Here Different From Down the Road',
      paragraphs: [
        'The town is about 28 square miles, and roughly 5 percent of that is water. Lake Cochichewick fills much of the northeast, bordered by the Osgood Hill and Weir Hill reservations and the Reas Pond Conservation Area. Parts of Harold Parker State Forest and the Ward Reservation also fall inside the town lines, so many streets are shaded, wooded and slow to dry.',
        'That mix of woodland, water and age means the same exterior color can behave very differently from one lot to the next. A sunny hilltop house and a shaded lakeside house do not age the same way, even if they were built in the same year.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Jobs We Are Asked About Most',
      intro: 'Each has its own page with local detail.',
      items: [
        { title: 'Plaster, casings and baseboards', text: 'Plaster in the oldest houses, mill-era woodwork and drywall in later builds. Prep, patching and lead-safe practice decide results.' },
        { title: 'Clapboards, shingles and porch posts', text: 'Siding, trim and porches facing lake humidity, river valleys and winter freeze-thaw.' },
        { title: 'Cabinet doors and face frames', text: 'Kitchens from farmhouses to oak-heavy colonials, where refinishing often beats a gut renovation.' },
        { title: 'Commercial work', text: 'Offices, retail and institutional buildings that need phased, low-disruption schedules.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Request to Finished Walls, in General Terms',
      steps: [
        { title: 'Send the request', desc: 'Describe the property and the rooms or surfaces on the online form. Photos help.' },
        { title: 'Walk the property', desc: 'A site visit is where the real scope is found: soft trim, cracked plaster, damp walls.' },
        { title: 'Agree on written scope', desc: 'Prep, coats, colors, protection and schedule should all be written down.' },
        { title: 'Do the prep', desc: 'Most of the labor is washing, scraping, patching and priming, and it is not skippable.' },
        { title: 'Finish and inspect', desc: 'Final coats go on, you walk the job together, and touch-ups are done.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Season for Your North Andover Project',
      items: [
        { title: 'April to May', text: 'Interiors anytime; exteriors once nights stay mild and surfaces are dry.' },
        { title: 'Lakeside July and August', text: 'Prime exterior time, with attention to sun and humidity on lakeside lots.' },
        { title: 'October stretch', text: 'Another good exterior window until nights turn cold, then interiors take over.' },
        { title: 'Frozen-ground weeks off the ladder', text: 'Interior painting and cabinet refinishing run best while the weather keeps outdoor work off the table.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Short List Before You Hire Any Painter in Town',
      items: [
        'Is the scope written by surface, with prep steps listed?',
        'Does the plan fit the age of the house, including lead-safe practice if built before 1978?',
        'Will the painter confirm whether your property is in a local historic area before choosing exterior colors?',
        'How will weather delays be handled on exterior work?',
        'How will furniture, floors and landscaping be protected?',
        'What does the final walk-through include?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Fits Which Property',
      columns: ['Property', 'Likely first service', 'Next step', 'Local note'],
      rows: [
        ['Old Center farmhouse', 'Exterior', 'Interior trim and plaster', 'Check district rules before color changes'],
        ['Lakeside home', 'Exterior with moisture prep', 'Interior mildew checks', 'Shade and damp slow drying'],
        ['Later colonial with oak kitchen', 'Cabinet refinishing', 'Interior walls', 'Open grain needs filling'],
        ['Route 114 storefront', 'Commercial', 'Exterior maintenance', 'Road film and salt exposure'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Center, Lake Roads and the Shawsheen Side: Three Ways to Think About a Property',
      paragraphs: [
        'It helps to place your property before you plan work. The Old Center holds the oldest buildings and the town’s National Register district, listed in 1979, so exterior changes there deserve a conversation with the Historical Commission or Building Department before a color is chosen. National Register listing is an honor and does not by itself control what an owner paints, but a local rule might, and only the town can tell you.',
        'Around Lake Cochichewick the questions are about moisture, shade and woodland. Along the Shawsheen and Merrimack sections, where mills once stood, buildings tend to be denser and older than the rest of the town, with brick, shingle and wood siding that each call for a different coating. Across the southwest, where farmland gave way to later houses, you will mostly find newer construction with simpler surfaces.',
        'None of this changes the basics: a clear written scope, honest prep, and a painter who explains what is under the paint before covering it.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is North Andover part of Andover?',
      a: 'It was, until 1855. The two towns shared a history from the 1640s, and North Andover’s Old Center was once the heart of both. They are separate towns now with separate building departments and rules.',
    },
    {
      q: 'Where can I find out if my North Andover house is in a historic district?',
      a: 'Start with the town’s Historical Commission and Building Department. The Old Center is on the National Register, but National Register listing and local rules are different things, so ask before choosing exterior changes.',
    },
    {
      q: 'What ZIP code covers North Andover?',
      a: 'The town uses 01845. That is useful when you fill out an estimate form so the right area is recorded.',
    },
    {
      q: 'Do you handle both houses and businesses here?',
      a: 'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting across Massachusetts. Each service has its own page linked below.',
    },
    {
      q: 'How do I start a project?',
      a: 'Fill out the free estimate form on this site and describe the property, rooms or surfaces and any deadlines. Photos of problem areas make the first conversation more useful.',
    },
  ],
  links: [
    { label: 'Interior painting in North Andover', href: '/north-andover/interior-painting', note: 'Plaster, trim and lead-safe prep across the housing stock.' },
    { label: 'Exterior painting in North Andover', href: '/north-andover/exterior-painting', note: 'Lake humidity, siding types and season windows.' },
    { label: 'Cabinet refinishing in North Andover', href: '/north-andover/cabinet-refinishing', note: 'Kitchen eras and refinish-versus-replace.' },
    { label: 'Commercial painting in North Andover', href: '/north-andover/commercial-painting', note: 'Route 114 businesses and occupied-space scheduling.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to start.' },
  ],
};
