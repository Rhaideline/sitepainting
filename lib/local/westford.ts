import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WESTFORD, MA.
 *
 * Sources used:
 *  - Westford overview (ZIP 01886, area, routes 110/40/225/27, I-495, villages,
 *    tech-office history, landmarks): Wikipedia, Westford, Massachusetts
 *  - Villages (Forge Village, Nabnasset, Graniteville, Parker Village, Center of Town):
 *    Westford Museum, "The five villages of Westford"
 *  - Forge Village and Graniteville historic districts (National Register, 2002):
 *    Wikipedia district pages
 *  - EPA Renovation, Repair and Painting rule: epa.gov (page opened)
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The rule requires anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with employees trained.',
    'The EPA page says this includes all firms, even sole proprietorships.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 homes, but it does apply if you rent all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'A renter’s landlord or property management company must comply with the rule when work disturbs paint.',
    'Massachusetts is on the EPA list of states authorized to operate their own program.',
  ],
};

const RRP_INTERIOR: PermitFact = {
  authority: 'EPA RRP rule: sanding and scraping indoors',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'A paid painter who disturbs painted surfaces in a home built before 1978 must be certified in lead-safe work practices.',
    'The EPA page lists the same duty for a landlord or property manager when work disturbs paint in a rental.',
    'Owners working on their own pre-1978 home are generally outside the rule.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'EPA RRP rule: exterior scraping and prep',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The certification duty covers work that disturbs painted surfaces on pre-1978 homes, which includes scraping old clapboard, trim and porch parts outdoors.',
    'Childcare facilities and preschools built before 1978 are covered the same way.',
    'The page notes that a firm of any size, down to a sole proprietorship, has to hold the certification.',
  ],
};

export const westfordProfile: CityProfile = {
  slug: 'westford',
  county: 'Middlesex County',
  zips: ['01886'],
  areas: ['Forge Village', 'Graniteville', 'Nabnasset', 'Parker Village', 'Westford Center and the Common'],
  housing:
    'Westford began as West Chelmsford (settled 1635, incorporated 1729) and lived on granite, apples and worsted yarn before becoming a residential suburb, first for Lowell factories and later for Boston-area tech employers. That history leaves several layers: early farmhouses and the Henry Fletcher House (c. 1813) near the Common, mill-era worker housing on adjacent streets in Forge Village and Graniteville, smaller homes around Nabnasset, and the later suburban growth that came with the office parks along Route 110. A 2013 national ranking and a 2010 median household income above $121,000 reflect a town of owner-occupants who maintain their houses.',
  ground:
    'Westford covers about 31 square miles, almost all land (roughly 0.73 square miles is water), with a town center at about 407 feet of elevation on the edge of the Merrimack Valley. Nabnasset takes its name from the area around Nabnasset Lake and was once called the Brookside section for its place beside the Stony Brook. Lake, brook and wooded-lot exposures mean shaded, damp sides on many houses, and an inland location means freeze-thaw and snow load matter more than salt air.',
  landmarks: [
    'Westford Common and the Westford Center area',
    'Old Westford Academy, now the Westford Museum',
    'J.V. Fletcher Library (built 1895)',
    'Henry Fletcher House (c. 1813)',
    'Forge Village Historic District (National Register, 2002)',
    'Graniteville Historic District (National Register, 2002)',
    'Westford Knight',
    'Kimball Farm',
    'Nashoba Valley Ski Area',
  ],
  roads: ['Route 110', 'Route 40', 'Route 225', 'Route 27', 'Interstate 495'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'westford/interior-painting',
  title: 'Interior Painting in Westford, MA | Mass Painters Pro',
  description:
    'Interior painting for Westford homes: village-era plaster, mill-worker houses and newer colonials, with lead-safe prep for pre-1978 walls. Free estimate.',
  h1: 'Interior Painting for Westford Homes, From Forge Village to the Common',
  lede:
    'Walls, ceilings and trim painted with the house in mind: plaster in the village centers, drywall in the suburban colonials, and careful prep wherever old paint is underneath.',
  intro: [
    'A Westford interior job starts with working out which Westford you are in. A house near the Common may still carry horsehair plaster and wide painted casings from the century when the town lived on apples and granite. A worker-built house in Forge Village or Graniteville tends to be compact, with small rooms, tight stairs and trim that has been repainted many times. A colonial built after the tech offices arrived along Route 110 usually has flat drywall and builder-grade trim that wants a different kind of attention.',
    'Each of those calls for a different plan, so the questions below come before any color talk: what are the surfaces, what is under the top coat, and how will the household live through the work? This page walks through what that looks like in a Westford house and what you should expect to be asked.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Walls Behind a Westford Front Door',
      paragraphs: [
        'Westford was settled in 1635 and incorporated in 1729, and it shows indoors. Houses from the farm and mill centuries often have plaster over lath, which develops hairline cracks as the frame moves with the seasons. Plaster that is sound but crazed can be skim-patched and primed; plaster that has gone hollow and lets go of the lath needs repair before any paint goes on it, because paint only hides loose material for a season or two.',
        'Later suburban growth, as Lowell and then Boston-area employers drew residents out to town, brought drywall houses. Their typical complaints are visible joints, nail pops, roller texture that does not match from room to room, and builder flat paint that scuffs when you wipe it. Those are fixable with proper spackle, sanding and a washable finish.',
        'Then there are the additions, which Westford has plenty of: a family room bumped out over the years, a finished basement, a converted attic. These often mix old and new materials in one room, so we look at where plaster meets drywall and treat the seam, not just the surface.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Room Check That Comes Before the Color Talk',
      intro: 'The walkthrough is where an interior estimate gets honest. These are the checks that matter in an older Westford house.',
      steps: [
        { title: 'Tap and press the plaster', desc: 'Knuckle-tapping finds hollow spots and a firm press finds soft ones. That tells you whether you are looking at a patch or a repair.' },
        { title: 'Look at the ceiling lines', desc: 'Stains near chimneys, bathrooms and roof valleys mean a water history. The source gets confirmed fixed before a stain-blocking primer goes up.' },
        { title: 'Count the coats on the trim', desc: 'Thick, rounded casing edges mean decades of paint. Those edges often need stripping back or heavy sanding to look crisp again.' },
        { title: 'Check windows and doors', desc: 'Painted-shut sashes and sticking doors are common in older houses. They are freed before painting, not after.' },
        { title: 'Decide the move-around plan', desc: 'Furniture staging, which rooms stay usable, and where pets and kids can be kept all get settled before the first drop cloth.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Sanding in Pre-1978 Westford Houses',
      intro:
        'Much of Westford’s housing predates 1978, particularly the village streets. Federal rules govern how paid painters handle old paint, and Massachusetts runs its own authorized version.',
      permit: RRP_INTERIOR,
    },
    {
      kind: 'cards',
      heading: 'Problems Westford Interiors Show Up With',
      items: [
        { title: 'Scaled, crazed trim paint', text: 'Layered oil and latex over decades cracks into a scale pattern. The fix is removing the loose build-up and priming, not another coat on top.' },
        { title: 'Winter-dry cracks at corners', text: 'Heated houses dry out in January and plaster corners open. Flexible caulk in the right joints keeps them from reopening every winter.' },
        { title: 'Basement-side dampness', text: 'Finished lower levels near wooded and brook-side lots can hold moisture. Moisture sources are corrected first; a mildew-resistant coating helps afterward.' },
        { title: 'Smoke and cooking film', text: 'Kitchens and rooms near wood stoves carry a film that makes new paint peel. A degreasing wash comes before primer.' },
        { title: 'Mismatched touch-ups', text: 'A patch of old builder paint that no longer matches the can shows through. Repainting a whole wall to a corner is cleaner than spot repair.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Room',
      intro: 'Sheen changes how a wall hides flaws and how it cleans. A common sense split for Westford households:',
      columns: ['Room', 'Typical finish', 'Why'],
      rows: [
        ['Bedrooms and ceilings', 'Flat or matte', 'Hides uneven plaster and drywall seams best.'],
        ['Kitchens and baths', 'Satin', 'Wipes clean and handles steam better than flat.'],
        ['Trim, doors, banisters', 'Semi-gloss', 'Takes scrubbing and shows crisp edges on old moldings.'],
        ['Hallways and mudrooms', 'Eggshell or satin', 'Backpacks, boots and snow gear hit these walls hardest.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the Painters Arrive at a Westford House',
      items: [
        'Know roughly when the house was built; if it is before 1978, say so up front.',
        'Clear small items off shelves and walls; large furniture gets moved together.',
        'Decide who is home during work, including children and pets, and whether a room can stay closed.',
        'Pick two or three paint samples and look at them on the wall in morning and evening light.',
        'Mention any known leaks, past repairs or wallpaper layers so nothing is a surprise.',
        'Plan where windows can stay open for ventilation while the paint cures.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Matching Color to an Old Center House and a Newer Colonial',
      paragraphs: [
        'Rooms in older Westford houses are often smaller and lit by deep windows, which pushes cool colors darker and warm colors yellower than the chip suggests. Soft neutrals with a little warmth tend to survive best, and the trim usually looks right in a crisp white with enough sheen to read as a frame.',
        'In a newer colonial with open sightlines, a single wall color carried from the kitchen through the family room avoids the patchwork look that builder white leaves behind. Accent walls work best where there is a natural break such as a fireplace wall or a stair landing.',
      ],
    },
  ],
  faqs: [
    { q: 'My Westford house is in a village area, how do I know if the trim has lead paint?', a: 'Homes built before 1978 can have lead-based paint under newer coats. A certified test kit or lab sample gives a real answer, and a painter working on a pre-1978 home for pay should be using lead-safe practices either way.' },
    { q: 'Can plaster walls in an older Westford home be painted without replacing them?', a: 'Usually yes. Cracks get patched, loose areas get repaired or re-attached, and a primer seals the surface. Plaster that has come away from the lath in large areas is a repair question first.' },
    { q: 'How long should I wait before moving furniture back after painting a room?', a: 'Paint can feel dry within hours but keeps hardening for days. Waiting until the surface is firm before pushing furniture against it avoids marks, and the can lists the cure guidance.' },
    { q: 'Is it safe to stay in my Westford house during interior painting?', a: 'Most households stay. Ventilation, closing off active rooms and choosing low-odor products make that workable, though people with asthma or infants may prefer to arrange another place for a day or two.' },
    { q: 'What causes paint to peel in a Westford bathroom?', a: 'Steam with weak ventilation is the main cause, along with painting over soap film. A working exhaust fan and a washable finish applied to a clean, primed surface are the usual fix.' },
    { q: 'Is it worth repainting trim when the walls look fine?', a: 'Often yes, because trim takes the most wear and yellows or chips first. Fresh trim makes older walls look intentional and takes less time than a full-room repaint.' },
  ],
  links: [
    { label: 'Westford exterior painting', href: '/westford/exterior-painting', note: 'Siding and trim work, on the outside of the same house.' },
    { label: 'Kitchen cabinet refinishing in Westford', href: '/westford/cabinet-refinishing', note: 'Pair new wall color with refinished cabinets.' },
    { label: 'Interior painting in nearby Sudbury', href: '/sudbury/interior-painting', note: 'Neighboring-town reference for older-home interiors.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'Surface prep and finish basics in detail.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

const exterior: LocalPage = {
  key: 'westford/exterior-painting',
  title: 'Exterior House Painting in Westford, MA | Mass Painters Pro',
  description:
    'Exterior painting in Westford, MA: clapboard, trim and shaded wooded lots, with prep built around freeze-thaw winters and humid summers. Free estimate.',
  h1: 'Exterior House Painting That Holds Up to a Westford Winter',
  lede:
    'Scraping, priming and painting for houses on wooded lots, brook-side streets and open village rows, planned around an inland climate that swings hard between seasons.',
  intro: [
    'Westford is inland, around 407 feet above sea level at the center, so the stress on exterior paint is mostly cold and moisture, not salt. Snow sits against north walls for weeks, ice dams back water under roof edges, and spring thaws push moisture into wood that then bakes in July humidity. Paint that was fine for the first three years begins to fail at exactly those joints.',
    'The town is also heavily wooded, with Nabnasset Lake, brooks and shaded lots scattered through it. A house that never gets morning sun grows mildew on the same siding that stays bright on the sunny side of the street. Good exterior painting here is about reading each elevation, not just choosing a color.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When the Calendar Lets Westford Paint Dry Right',
      intro: 'Paint has temperature and dew-point limits. Local weather decides the work window more than anyone’s schedule.',
      items: [
        { title: 'After the mud season', text: 'Once wet-ground thaw is over and nights stay mild, scraping and priming can start. Wood needs time to dry out after snowmelt.' },
        { title: 'July and August heat', text: 'Long days help, but hot afternoon sun on dark siding flashes paint too fast. Painting follows the shade around the house.' },
        { title: 'Crisp dry weeks after Labor Day', text: 'Often the most stable stretch: dry air, cooler surfaces and fewer insects. Cold mornings start to limit work by late October.' },
        { title: 'Deep-winter dormancy', text: 'Most exterior coatings are not meant for sub-freezing application. Winter is for planning, estimates and booking the next season.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Each Side of a Wooded Lot',
      paragraphs: [
        'Many Westford lots are lined with oak, pine and maple. Overhanging branches keep siding wet after rain, drop needles into gutters and drip tannins down clapboards. The north and west faces of those houses usually need the most prep because they stay damp.',
        'Cleaning comes before anything else. A mildew wash, rinsed thoroughly, lets primer and paint bond to the wood and not to the green film on it. Painting over that film is the most common reason new paint looks tired in two years.',
        'Cutting back branches that touch the house, clearing gutters, and checking that grading does not splash water onto the foundation trim all extend the life of the finish more than an extra coat does.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Seen Around Westford and What They Ask For',
      intro: 'Houses from different eras use different cladding, and each wants its own prep.',
      columns: ['Siding', 'Where you see it', 'What it needs'],
      rows: [
        ['Wood clapboard', 'Older center and village houses', 'Scraping, spot priming bare wood, caulking joints, then two finish coats.'],
        ['Cedar shingles', 'Capes and some newer homes', 'Cleaning and a penetrating stain or solid-color product, not a film that traps moisture.'],
        ['Fiber cement', 'Newer construction and re-siding jobs', 'Factory finish is renewed with a compatible acrylic after cleaning.'],
        ['Vinyl', 'Many 1970s to 1990s houses', 'Usually cleaned, not painted; paint is only done with light colors and the right product.'],
        ['Trim and fascia boards', 'All of the above', 'The hardest-working wood on the house; it gets scraped and sealed at ends and joints.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Westford House',
      intro:
        'Westford’s village houses and many mid-century homes were painted before lead was banned from residential paint. Scraping and sanding them is regulated work for paid painters.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'steps',
      heading: 'From Bare Wood to Finished Wall',
      steps: [
        { title: 'Wash and rinse', desc: 'Removes dirt, chalk and mildew. Siding then dries for a day or more before anything is applied.' },
        { title: 'Scrape and sand the failing areas', desc: 'Only loose and flaking paint is removed, with edges feathered so repairs do not telegraph through.' },
        { title: 'Repair rot and open joints', desc: 'Soft wood is replaced or patched and gaps are filled with an exterior-grade caulk that stays flexible in cold.' },
        { title: 'Spot-prime bare wood', desc: 'Raw wood takes a primer coat so the finish does not soak in unevenly.' },
        { title: 'Apply two finish coats', desc: 'Applied within the manufacturer’s temperature range, with time between coats set by humidity.' },
        { title: 'Walk the house with the owner', desc: 'Touch-ups are caught and gutters, shutters and hardware are checked before the final sign-off.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots Westford Houses Develop',
      items: [
        { title: 'Ice-dam stains below roof edges', text: 'Water backed under shingles shows as staining on fascia and top clapboards. The roof detail is fixed, then paint goes over clean wood.' },
        { title: 'Peeling on shaded north walls', text: 'Moisture that never fully dries lifts paint in sheets. Cleaner, drier prep and a mildew-resistant finish are the answer.' },
        { title: 'Deck and porch posts', text: 'End grain absorbs water. Sealing cut ends and base joints slows rot where posts meet the floor.' },
        { title: 'Window sills', text: 'Horizontal surfaces collect water. They get extra primer and a slight slope check to shed water.' },
        { title: 'Garage doors and trim', text: 'Snow thrown from the driveway and plow spray sit against the lowest few inches. These surfaces need careful sealing at the bottom edge.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Painter About Your Westford Exterior',
      items: [
        'How will mildew and loose paint be removed before priming?',
        'Which areas get scraped to bare wood and which get spot-primed?',
        'What temperature and dew-point limits apply to the products being used?',
        'Is the house pre-1978, and if so, how will lead-safe practices be handled?',
        'How will shrubs, windows and gutters be protected?',
        'What happens if rain interrupts a coat?',
      ],
    },
  ],
  faqs: [
    { q: 'How often does a house on a wooded Westford lot need repainting?', a: 'It depends on the paint, prep and sun exposure, and shaded wooded houses often wear faster on the damp sides. Checking north and west walls each spring tells you when to schedule work.' },
    { q: 'Can I paint my house in the fall in Westford?', a: 'Early fall is usually a good stretch when daytime temperatures stay within product limits and the air is dry. Cold mornings and dew can shorten the day as October ends.' },
    { q: 'Should the siding be washed before painting or is scraping enough?', a: 'Washing is essential, because mildew and chalk prevent adhesion. Scraping removes failing paint but not the film that remains on top of the surface.' },
    { q: 'What is the best way to deal with mildew on the north side of my house?', a: 'Kill and rinse it, let the wood dry fully, then prime and use a mildew-resistant finish. Trimming back nearby branches helps the wall dry between rains.' },
    { q: 'Do I need to remove vinyl siding to paint trim next to it?', a: 'Usually not, but the siding is masked and protected, and trim is painted with materials compatible with the neighboring surface so heat does not warp the vinyl.' },
    { q: 'Does my older home near Forge Village or Graniteville need special handling?', a: 'It can, since those areas hold National Register historic districts and many early houses. Matching existing profiles and avoiding damage to old wood are priorities, and lead-safe prep applies when old paint is disturbed.' },
  ],
  links: [
    { label: 'Interior painting in Westford', href: '/westford/interior-painting', note: 'Pair exterior work with interior refreshes.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product choices for freeze-thaw climates.' },
    { label: 'Exterior painting in Marlborough', href: '/marlborough/exterior-painting', note: 'A comparable inland town to the south.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What owners of pre-1978 houses should know.' },
    { label: 'Start a free estimate request', href: '/contact', note: 'Form-based requests only.' },
  ],
};

const cabinets: LocalPage = {
  key: 'westford/cabinet-refinishing',
  title: 'Cabinet Refinishing in Westford, MA | Mass Painters Pro',
  description:
    'Refinish kitchen and bath cabinets in Westford, MA: oak-box colonials, tight village kitchens and open layouts. Refinish vs. replace explained.',
  h1: 'Cabinet Refinishing for Westford Kitchens and Baths',
  lede:
    'A smoother, harder finish on the cabinet boxes you already have, for the oak kitchens of suburban colonials and the compact kitchens in village-era houses.',
  intro: [
    'Westford kitchens come in three recognizable types. Compact kitchens in older village houses, with cabinets built to fit around chimneys and odd walls. Larger kitchens in suburban colonials from the decades when offices filled in along Route 110, many with honey-oak boxes and raised-panel doors. And updated open-plan kitchens where the cabinet layout is good but the finish has dulled.',
    'In all three, the layout often works fine and only the surface is tired. Refinishing keeps the boxes and swaps what you see and touch, which is a different decision from replacing cabinetry. This page lays out when each makes sense and what the process involves.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Keep the Boxes, Cover Them, or Start Over in Westford',
      intro: 'The right call depends on the condition of the boxes and what you want changed.',
      columns: ['Option', 'Good when', 'Watch out for'],
      rows: [
        ['Refinish', 'Boxes are sound, layout works, you want a new color or a harder finish.', 'Damaged veneer or swollen particleboard shows through paint.'],
        ['Reface', 'You want new door styles on existing boxes.', 'Veneers must bond to clean, sound frames.'],
        ['Replace', 'Layout, storage or structure need to change.', 'Largest scope; often involves counters, plumbing and flooring.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Honey-Oak Boxes Need More Than a Coat of Paint',
      paragraphs: [
        'Oak has an open grain, and paint alone leaves the grain pattern visible as texture. For a smooth modern look the pores are filled, sanded and primed first. For a visible-grain look, a pigmented stain or a thinner coat keeps the grain on purpose. Both are legitimate; the key is deciding before work starts.',
        'Decades of cooking leave a thin grease film on cabinet fronts, especially around the range and handles. Paint does not bond to grease, so every surface is degreased and scuff-sanded. Skipping that step is the usual reason refinished doors peel at the edges.',
        'Doors and drawer fronts are normally removed, labeled and finished flat, so the coating levels out evenly. Boxes are finished in place with the kitchen masked off, which is why the room stays partly usable.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Kitchen, Day by Day',
      steps: [
        { title: 'Inventory and label', desc: 'Each door and drawer is numbered to its opening so hinges and fronts go back where they came from.' },
        { title: 'Degrease and sand', desc: 'A deep clean followed by a scuff sand gives the primer something to grip.' },
        { title: 'Fill and repair', desc: 'Dents, old hinge holes and worn corners are filled and sanded flush.' },
        { title: 'Prime with a bonding coat', desc: 'A primer made for slick or stained surfaces locks in tannins and seals old finish.' },
        { title: 'Spray or brush the finish coats', desc: 'Thin, even coats with sanding in between give the hard, smooth surface a cabinet needs.' },
        { title: 'Cure and reinstall', desc: 'Doors are rehung after the finish firms up, hardware is adjusted and soft-close parts are tested.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Layout Quirks in Westford Kitchens',
      items: [
        { title: 'Around the chimney', text: 'Older houses have cabinets built around chimney breasts with odd-sized doors. Refinishing keeps that custom fit, which replacement rarely matches.' },
        { title: 'Soffit tops', text: 'Cabinets that stop below a soffit leave a dusty gap. Painting the soffit the same color makes the run read as built-in.' },
        { title: 'Peninsula backs', text: 'Open plans often leave the back of a peninsula with exposed raw cabinet sides. These can be finished to match.' },
        { title: 'Pantry towers', text: 'Tall cabinets show wear on shelves and door edges first. Shelves get a durable coating, not wall paint.' },
        { title: 'Bath vanities', text: 'Humidity near the tub is hard on finishes. A moisture-tolerant coating and a working fan matter here.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Decide on Refinishing',
      items: [
        'Open every door and check for swollen bottoms and loose hinges.',
        'Decide whether you want grain showing or a smooth painted look.',
        'Choose hardware first; changing hinge or pull spacing changes the prep.',
        'Plan where meals will happen while the kitchen is partly in use.',
        'Tell the painter about counters, backsplash or flooring plans so surfaces are protected.',
        'Ask how the finish should be cleaned and what to avoid.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Getting the Kitchen to Match the Rest of the House',
      paragraphs: [
        'A new cabinet color affects the walls, the trim and the lighting. Westford kitchens that open onto family rooms benefit from a cabinet color that works with the adjacent walls, since both are visible together.',
        'Whites and soft greys remain popular, while deeper blues and greens are used on islands or lower cabinets to add contrast. Large samples taped up for a few days under real kitchen light beat a chip viewed in a store.',
      ],
    },
  ],
  faqs: [
    { q: 'Can I refinish oak cabinets in my Westford kitchen and keep them from looking grainy?', a: 'Yes, with grain filler and careful sanding before primer. Without it the oak texture shows through paint, which some owners like and others do not.' },
    { q: 'How long do refinished cabinets last compared to new ones?', a: 'It depends on prep, product and use. A well-prepared factory-quality finish can last for years under normal kitchen wear, but no coating is chip-proof.' },
    { q: 'Will refinishing work on laminate or thermofoil doors?', a: 'Sometimes. Peeling thermofoil usually has to be removed first, while sound laminate can take a bonding primer. Ask for a test on a hidden spot.' },
    { q: 'Can my cabinet hardware be changed during a refinish?', a: 'Yes, and it is best done before finishing. Same-spacing pulls are easy, while new spacing means filling and re-drilling holes.' },
    { q: 'What smell or fumes should I expect during cabinet work?', a: 'Spraying and primers have odor for a day or so. Ventilation and low-odor products reduce it, and food storage should be moved out of the area.' },
    { q: 'Is it worth refinishing if I am planning to sell my house in Westford?', a: 'It is often a lower-disruption way to freshen a dated kitchen than a remodel. Whether it fits your sale depends on the rest of the home and the market, so ask a local agent.' },
  ],
  links: [
    { label: 'Interior painting in Westford', href: '/westford/interior-painting', note: 'Match the walls to your new cabinets.' },
    { label: 'Cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Cabinet refinishing in Framingham', href: '/framingham/cabinet-refinishing', note: 'A nearby town’s approach to similar kitchens.' },
    { label: 'Paint finishes and textures', href: '/blog/paint-finishes-textures-guide', note: 'Sheen choices explained.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share kitchen photos through the form.' },
  ],
};

const commercial: LocalPage = {
  key: 'westford/commercial-painting',
  title: 'Commercial Painting in Westford, MA | Mass Painters Pro',
  description:
    'Commercial painting for Westford offices, retail and light-industrial space along Route 110 and Route 40, scheduled around occupied tenants.',
  h1: 'Commercial Painting for Westford Offices, Shops and Industrial Space',
  lede:
    'Interior and exterior painting for business buildings along Route 110, Route 40 and the village centers, planned around people who still have to work there.',
  intro: [
    'Westford has a long business history: granite and worsted mills in the villages, then the technology firms that filled the offices along Route 110 beginning in the 1990s, including names like Red Hat and NETSCOUT. Today the commercial mix is office, flex, retail and small service space, with the older mill-era buildings in Forge Village and Graniteville sitting alongside newer construction.',
    'For a business owner or property manager, the painting question is less about color than about disruption. Employees and customers keep coming in, so the plan must cover access, odor, noise and timing. This page is about those decisions.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types Along Westford’s Business Roads',
      items: [
        { title: 'Office parks and tech buildings', text: 'Large open floors, glass lobbies and conference rooms. Work is usually phased by suite or floor, and ceilings and drywall repairs are common.' },
        { title: 'Retail and service storefronts', text: 'Smaller units where customers walk in daily. Exterior trim, signage areas and entry doors often matter as much as inside walls.' },
        { title: 'Light industrial and flex', text: 'Warehouse-style bays with block or metal walls. Floor markings, safety colors and durable coatings are typical requests.' },
        { title: 'Mill-era and village buildings', text: 'Older brick and wood structures near the village centers. Prep is heavier and coating choices consider old substrates.' },
        { title: 'Community and institutional space', text: 'Churches, clubs and association buildings have limited windows between events.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Around an Occupied Building',
      intro: 'The planning below turns a painting job into one the business can absorb.',
      steps: [
        { title: 'Map who uses what and when', desc: 'Shifts, meetings, deliveries and customer peaks decide which areas can be closed and when.' },
        { title: 'Choose the work window', desc: 'Evenings, weekends or off-peak mornings suit offices; retail often prefers closing hours.' },
        { title: 'Phase the space', desc: 'Painting by zone lets the rest of the building function, with signs and barriers marking closed areas.' },
        { title: 'Control odor and dust', desc: 'Low-odor products, ventilation and sealed sanding keep air quality acceptable for staff.' },
        { title: 'Walk and sign off per zone', desc: 'Each zone is reviewed before it is handed back, so problems are not discovered a week later.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings for Commercial Surfaces',
      intro: 'The best product depends on what the surface has to survive.',
      columns: ['Surface', 'Typical coating', 'Reason'],
      rows: [
        ['Office walls', 'Washable low-VOC acrylic', 'Easy touch-ups and low odor in occupied rooms.'],
        ['Restrooms', 'Moisture-resistant satin or semi-gloss', 'Tolerates cleaning chemicals and humidity.'],
        ['Warehouse block walls', 'Block filler plus durable acrylic or epoxy', 'Seals porous masonry and resists scuffing.'],
        ['Metal doors and rails', 'Rust-inhibiting primer and enamel', 'Salt and plow spray rust exposed metal.'],
        ['Exterior trim and fascia', 'Exterior acrylic over primed substrate', 'Withstands freeze-thaw and sun.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Timing for Westford Business Properties',
      items: [
        { title: 'Thaw-season scoping', text: 'Good time to scope exterior work once frost leaves and parking lots dry out.' },
        { title: 'Mid-summer lull', text: 'Warm and dry for exterior; some offices are quieter for interior phases.' },
        { title: 'Pre-frost push', text: 'Last reliable stretch for exterior before temperatures fall below product limits.' },
        { title: 'Cold-weather interior months', text: 'Interior work continues, and slow retail periods can be used for refreshes.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Settle Before Work Begins',
      items: [
        'Who approves color changes: tenant, owner or both, and what the lease says about alterations.',
        'Which areas hold sensitive equipment, records or inventory that need covering.',
        'Fire and life-safety items that must stay uncovered, such as sprinkler heads and alarms.',
        'Access and parking for crews and equipment.',
        'How waste, cleanup and daily reset will be handled.',
        'The single point of contact on both sides.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting That Fits a Business’s Image and Budget Cycle',
      paragraphs: [
        'A fresh lobby, clean exterior trim and consistent suite doors affect how a visitor reads a business before anyone speaks. Many owners paint high-visibility areas first and stage the rest across budget periods.',
        'A written scope that lists surfaces, coats and exclusions makes bids comparable. When quotes differ widely, the usual cause is a difference in prep or number of coats, not in the paint.',
        'Exterior work on a commercial building also has to consider the parking lot and walkways. Customers and delivery drivers need clear paths, so masking, signage and the order of work around entrances are planned just as carefully as the paint itself. Doors, handrails and bollards, the items people touch daily, are usually the first to look worn and the cheapest to renew.',
        'Finally, think about maintenance cycles. Scuffed corridor walls, chipped door frames and stained ceiling tiles can be handled with scheduled touch-ups between full repaints, which keeps a space presentable without taking a floor offline each time.',
      ],
    },
  ],
  faqs: [
    { q: 'Can a Westford office stay open while it is being painted?', a: 'Often yes, with phasing, low-odor products and off-hours work. Whether it is practical depends on the layout and how the business operates.' },
    { q: 'Who is responsible for painting when a commercial tenant leaves?', a: 'It depends on the lease. Many leases require restoring walls to the original color, so check the language before choosing a new scheme.' },
    { q: 'How do I compare commercial painting bids fairly?', a: 'Match the scopes: surfaces, prep, number of coats, and schedule. A cheap bid that skips prep is not the same service as a full one.' },
    { q: 'Does exterior painting on a Route 110 building need town approval?', a: 'Rules vary by building, sign and district, so check with the Westford town offices before changing colors or signage. Ordinary repainting in the same colors is usually simpler than a new scheme.' },
    { q: 'What coatings suit a warehouse or flex space in Westford?', a: 'Block filler and a durable acrylic or epoxy on walls, with rust-inhibiting enamel on metal. The right pick depends on traffic, cleaning and moisture.' },
    { q: 'Can painting be done on weekends or overnight?', a: 'Many commercial jobs are arranged that way. Confirm access, noise limits and building rules with the property manager first.' },
  ],
  links: [
    { label: 'Westford exterior painting', href: '/westford/exterior-painting', note: 'Outdoor prep and seasonal windows.' },
    { label: 'Commercial painting tips for Massachusetts', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning guidance for owners.' },
    { label: 'Commercial painting in Marlborough', href: '/marlborough/commercial-painting', note: 'A nearby business center.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the building through the form.' },
  ],
};

export const westfordPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const westfordHub: LocalPage = {
  key: 'westford',
  title: 'Painting Contractor in Westford, MA | Mass Painters Pro',
  description:
    'Painting in Westford, MA across five villages: interior, exterior, cabinet refinishing and commercial work, matched to local homes and buildings.',
  h1: 'Painting in Westford, Massachusetts',
  lede:
    'Westford is a collection of villages, not one neighborhood, and the houses and buildings in each ask for different painting.',
  intro: [
    'The town’s own museum describes Westford as divided into regions: Forge Village, Nabnasset, Graniteville, Parker Village and the Center of Town. They grew for different reasons. Forge Village and Graniteville are National Register historic districts shaped by mills and quarries, Nabnasset has smaller homes near the lake, and the Center holds the Common, the old academy and the library.',
    'Layered on top is the suburban growth that came when Lowell and then Boston-area tech employers drew people to town, with office parks along Route 110. This page maps that variety to four painting services and points you to the one that fits your property.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Five Villages, Five Painting Starting Points',
      items: [
        { title: 'Forge Village', text: 'Worker housing on adjacent streets and mill-era buildings. Small rooms, repeated paint layers and compact trim.' },
        { title: 'Graniteville', text: 'Quarry and railroad history with a National Register district. Older wood houses where careful prep protects old trim.' },
        { title: 'Nabnasset', text: 'Predominantly smaller homes near Nabnasset Lake. Lake and brook dampness shapes exterior upkeep.' },
        { title: 'Parker Village', text: 'One of the town’s named regions, with a mix of older and later houses to evaluate one at a time.' },
        { title: 'Center of Town', text: 'The Common, the Westford Museum and the Fletcher Library. Visible streets where exteriors are seen daily.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Matches Which Westford Need',
      columns: ['Your situation', 'Start with', 'Why'],
      rows: [
        ['Tired plaster, scuffed drywall, dated colors', 'Interior painting', 'Surface repair and sheen choice make the biggest visible difference.'],
        ['Peeling siding, damp north wall, faded trim', 'Exterior painting', 'Prep for freeze-thaw and shade is the core of the job.'],
        ['Good kitchen layout, worn oak or laminate', 'Cabinet refinishing', 'Keeps the boxes, changes the surface.'],
        ['Office, storefront or flex building', 'Commercial painting', 'Scheduling around occupants is the main challenge.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules That Reach Westford’s Older Houses',
      intro: 'Many houses in the villages predate 1978. Federal and Massachusetts rules govern paid painters who disturb paint in them.',
      permit: EPA_RRP,
    },
    {
      kind: 'prose',
      heading: 'An Inland Town With Hard Seasons',
      paragraphs: [
        'Westford’s climate is New England at its most ordinary: cold winters, snow load, thaws, and humid summers. The center sits near 407 feet, away from coastal salt, so paint wears from moisture and temperature swings more than from salt air.',
        'Wooded lots and the lake and brook areas add shade and dampness. A good paint plan treats those factors individually, house by house.',
        'That is why estimates should start with a look at the property, not a quote from a satellite photo.',
        'A house on a village street with mill-era roots, a lakeside home in Nabnasset and an office suite off Route 110 share almost nothing except a wall that needs paint. Treating them alike is how jobs fail, and why each service page here goes into its own detail.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Westford Estimate Request Moves Forward',
      steps: [
        { title: 'Describe the property in the form', desc: 'House age, siding or wall types, and rooms or buildings involved.' },
        { title: 'Share photos if you can', desc: 'Pictures of problem areas help narrow the scope before a visit.' },
        { title: 'Review the written scope', desc: 'Compare surfaces, prep and coats rather than only the total.' },
        { title: 'Pick a window that fits your season', desc: 'Exterior work follows weather, while interior can be flexible.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Things Westford Owners Can Do Now',
      items: [
        'Walk the exterior and note peeling, stained or soft areas.',
        'Check ceilings and basement walls for old water marks.',
        'Find the year your house was built; it affects lead-safe work.',
        'Collect two or three color samples and test them in your rooms.',
        'For commercial space, review lease language on alterations.',
      ],
    },
  ],
  faqs: [
    { q: 'What parts of Westford do you paint in?', a: 'Painting requests cover the whole town, including Forge Village, Graniteville, Nabnasset, Parker Village and the Center. Use the form to confirm your address.' },
    { q: 'Do older Westford houses need special paint prep?', a: 'They often do. Old wood, plaster and layered paint need scraping, repair and priming, and pre-1978 houses call for lead-safe practices.' },
    { q: 'Is there a best time of year to paint in Westford?', a: 'Exterior work fits late spring through early fall. Interior painting can happen any time of year.' },
    { q: 'How do I request a painting estimate for my Westford property?', a: 'Use the online form on this site and describe the property. The form and chat are the way to start.' },
    { q: 'Can I combine interior and exterior painting in one project?', a: 'Yes. Many owners schedule exterior in warm months and interior afterward, or coordinate both in one plan.' },
    { q: 'Do business owners in Westford use the same service as homeowners?', a: 'Businesses use commercial painting, which focuses on occupied-space scheduling, durable coatings and building-specific needs.' },
  ],
  links: [
    { label: 'Interior painting in Westford', href: '/westford/interior-painting', note: 'Plaster, drywall and trim.' },
    { label: 'Exterior painting in Westford', href: '/westford/exterior-painting', note: 'Siding, trim and shaded lots.' },
    { label: 'Cabinet refinishing in Westford', href: '/westford/cabinet-refinishing', note: 'Kitchens and vanities.' },
    { label: 'Commercial painting in Westford', href: '/westford/commercial-painting', note: 'Offices, retail and flex space.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way in.' },
  ],
};

