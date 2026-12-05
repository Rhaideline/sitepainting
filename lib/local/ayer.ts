import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * AYER, MA. Research notes:
 *  - Median year built about 1950 (City-Stats, ACS 2023) to 1952 (Point2Homes);
 *    roughly half the housing is single-family, the rest multi-family.
 *  - Fort Devens Historic District: 1930s permanent cantonment, listed on the
 *    National Register, in Ayer and Harvard (NPS nomination).
 *  - Ayer's commerce grew to serve the base (Ayer housing plan, mass.gov).
 *  - EPA RRP page opened (epa.gov); Massachusetts is an authorized state.
 *    The mass.gov lead page refused automated access, so no state-law claims.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to do work that disturbs paint in housing built before 1978 must be certified in lead-safe work practices, and EPA says that includes sole proprietors.',
    'The firm’s employees have to be trained as certified renovators or trained on the job by one.',
    'The rule generally does not cover homeowners working on their own home, but it does apply to rentals, childcare use and homes renovated for sale.',
    'EPA lists Massachusetts among the states authorized to run their own program, so confirm current state requirements as well.',
  ],
};

const RRP_OUTSIDE: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA’s program covers paid work that disturbs paint in homes built before 1978, so a contractor scraping a 1940s clapboard wall falls under it.',
    'Every firm doing that work needs certification, even a one-person business, with crew members trained by a certified renovator.',
    'Owners working on their own home are generally outside the rule; landlords, childcare operators and house flippers are not.',
    'Massachusetts runs its own authorized version of the program, so the state side is worth a question to the contractor too.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'Paint disturbance in pre-1978 housing by a paid contractor requires a lead-safe certified firm.',
    'Rental owners must follow the same rule when work disturbs paint in an older unit.',
    'EPA suggests a certified contractor for planned work in older homes, and lists Massachusetts as a state running its own program.',
  ],
};

export const ayerProfile: CityProfile = {
  slug: 'ayer',
  county: 'Middlesex County',
  zips: ['01432'],
  areas: ['Downtown Ayer along Main Street', 'The Fort Devens edge', 'Nashua River side of town'],
  housing:
    'Ayer’s median home was built around 1950 to 1952, older than most of its Route 2 neighbors. Roughly half the housing is single-family and the rest is multi-family, so triple-deckers, duplexes and converted older houses sit close to capes, ranches and later colonials.',
  ground:
    'Ayer sits on the Nashua River side of Middlesex County. River-valley air, low ground and tree cover keep many north-facing walls damp, and the winters are the usual hard freeze-thaw of north-central Massachusetts.',
  landmarks: [
    'Fort Devens Historic District (1930s cantonment, National Register, shared with Harvard)',
    'Nashua River',
    'Downtown Ayer and the commuter rail station',
  ],
  roads: ['Route 2A', 'Route 111', 'Route 110', 'Main Street'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'ayer/interior-painting',
  title: 'Interior Painting in Ayer, MA: Older Walls & Trim',
  description:
    'Interior painting for Ayer, MA homes: 1950s capes, multi-family conversions and later colonials. Lead-safe prep for older paint. Free online estimate.',
  h1: 'Interior Painting for Ayer, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted around what Ayer houses are really made of: mid-century plaster, multi-family layouts and decades of repainted woodwork.',
  intro: [
    'Ayer’s housing is older than the towns around it. The median home here dates to about 1950, and close to half of the units are in multi-family buildings. That means a lot of interiors with plaster or early rock lath, narrow stairwells shared by two households, and trim that has been painted over many times. A color chosen from a chip is the easy part; the surface under it decides how the job goes.',
    'This page is for owners and tenants’ landlords who want to understand the work before asking for an estimate: what older Ayer walls tend to need, how a multi-unit paint job differs from a single house, and which questions are worth putting to any painter who comes to look.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a 1950 Median Build Year Means Behind the Paint',
      paragraphs: [
        'A home built around 1950 is usually older than drywall finishing as we know it. Many Ayer walls are plaster over lath or early gypsum board, and after seventy years they carry settlement cracks, patched holes from removed fixtures and layers of paint that no longer bond evenly. Painting straight over a map of old repairs makes every repair visible in side light.',
        'Capes and small ranches from the postwar years often have low ceilings, built-in cabinets and a few thick-framed doors that were painted glossy and never fully sanded. The work on these is slow detail: filling, spot priming, sanding glossy edges and caulking the gap between trim and wall so the finished room reads crisp.',
        'Rooms that were once an attic or a back porch and were later closed in are common in older towns. They often have a different wall material than the rest of the house, so one color can look two different ways until the walls are primed to match.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When Your Ayer House Predates 1978',
      intro:
        'With a median build year near 1950, most Ayer homes fall in the lead-paint window. This is the federal rule that governs paid painters in those houses.',
      permit: RRP,
    },
    {
      kind: 'cards',
      heading: 'Problems Painters Meet Inside Ayer Multi-Family Houses',
      intro:
        'Because so much of Ayer’s housing is multi-family, interior work often happens in a building someone else lives in too.',
      items: [
        {
          title: 'Shared hallways and stairs',
          text: 'The common stair takes the most scuffs and gets painted least. It needs a washable finish, and the schedule should keep a clear path for the other household.',
        },
        {
          title: 'Unit-by-unit turnover',
          text: 'Landlords repainting between tenants need a fast, repeatable scope: patch, prime stains, two coats, trim. Agree what counts as damage and what counts as wear before the first unit starts.',
        },
        {
          title: 'Stains from the unit above',
          text: 'Old plumbing and roof leaks leave ceiling rings. They bleed through ordinary paint, so the leak should be confirmed stopped and the stain sealed with a stain-blocking primer.',
        },
        {
          title: 'Mixed owners, mixed colors',
          text: 'In a duplex, two owners rarely want the same color on a shared wall or stair. Settle the shared surfaces up front so the work is done once.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Preparing a Plaster Room in an Older Ayer Home',
      intro: 'The order matters more than the paint.',
      steps: [
        {
          title: 'Test the surface before touching it',
          desc: 'Tap and press along cracks to find plaster that has let go of the lath. Loose sections are secured or replaced, not just filled.',
        },
        {
          title: 'Contain dust, especially in pre-1978 rooms',
          desc: 'Plastic sheeting, taped seams and a wet-sanding or vacuum-attached approach keep dust out of the rest of the house.',
        },
        {
          title: 'Fill, then feather',
          desc: 'Cracks and dents get patching compound feathered wide, so the patch does not read as a bump in raking light.',
        },
        {
          title: 'Prime for the surface, not the can',
          desc: 'Bare plaster, patched spots and glossy trim each want a different primer. Stain-blocking primer goes where water or smoke has marked the wall.',
        },
        {
          title: 'Cut in and finish coats',
          desc: 'Ceiling first, then walls, then trim and doors, with enough cure time between coats that the new trim is not marked by tape.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish for Which Ayer Room',
      intro: 'Sheen is a practical choice as much as a style one.',
      columns: ['Room', 'Common sheen', 'Why it fits', 'Watch for'],
      rows: [
        ['Shared stair and hall', 'Satin or semi-gloss on lower walls', 'Wipes clean after scuffs and luggage.', 'Gloss shows every wall imperfection.'],
        ['Kitchen in an older cape', 'Satin', 'Handles steam and cooking residue.', 'Grease must be degreased before painting.'],
        ['Bedrooms, plaster walls', 'Matte or eggshell', 'Hides small waves in old plaster.', 'Matte marks more easily near beds and desks.'],
        ['Bath with limited venting', 'Semi-gloss or bath-rated satin', 'Resists mildew where a fan is weak or missing.', 'Fix the ventilation or the paint fails again.'],
        ['Window and door trim', 'Semi-gloss', 'Easy to clean, defines the room edges.', 'Sand glossy old finish first or it peels.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before a Painter Walks Through Your Ayer Rooms',
      items: [
        'Was the house built before 1978, and is any trim visibly chipping?',
        'Are there ceiling stains, and has the cause been fixed?',
        'Are you painting one unit or shared areas too, and who signs off on those?',
        'Which rooms need the furniture moved, and who does it?',
        'Do you want trim and doors included, or walls only?',
        'Is anyone in the home sensitive to odor, so a low-odor product matters?',
        'What access does the crew need to the basement or utility room for water and power?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Ayer house need lead-safe work if it was built around 1950?',
      a: 'If paint will be disturbed in a pre-1978 home and you are paying a painter, federal rules require a lead-safe certified firm. Ask any painter how they contain dust, clean up and handle sanding. Homeowners doing their own work have fewer requirements, but containing dust still protects children.',
    },
    {
      q: 'How do painters handle cracked plaster walls?',
      a: 'They first find what is loose, secure or replace it, then fill and feather the cracks and prime. Hairline cracks may return with seasonal movement, so ask whether a flexible patch is used where cracks reopen.',
    },
    {
      q: 'Can one painter do both units of my Ayer duplex?',
      a: 'Usually, and doing both together saves setup time. Plan access with both households, agree on the shared stair and entry colors, and decide whether each unit is done on its own schedule.',
    },
    {
      q: 'Why is there a brown ring on my ceiling again after repainting?',
      a: 'Water stains bleed through ordinary paint when the underlying leak or moisture is not fixed or the stain was not sealed. Stop the source first, then use a stain-blocking primer before the finish coats.',
    },
    {
      q: 'What should I move out of the room before painters arrive?',
      a: 'Small items, wall hangings and anything fragile. Large furniture is typically gathered in the middle and covered. Agree beforehand who moves it, since heavy pieces on old floors need care.',
    },
  ],
  links: [
    { label: 'Exterior painting for Ayer houses', href: '/ayer/exterior-painting', note: 'The outside of the same older houses, and how river-valley damp affects it.' },
    { label: 'Cabinet refinishing in Ayer', href: '/ayer/cabinet-refinishing', note: 'Kitchens in 1950s capes are small; refinishing can change them without a remodel.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More on what to ask before work on an older house.' },
    { label: 'Interior painting in Hudson, MA', href: '/hudson/interior-painting', note: 'A nearby town with its own mix of older mill-era housing.' },
  ],
};
/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'ayer/exterior-painting',
  title: 'Exterior House Painting in Ayer, MA: Siding & Damp',
  description:
    'Exterior painting in Ayer, MA: clapboard, triple-deckers and capes near the Nashua River. Moisture, freeze-thaw, scraping and season windows explained.',
  h1: 'Exterior House Painting in Ayer, Massachusetts',
  lede:
    'Siding, trim and porches painted for a town of older houses, river-valley damp and hard north-central Massachusetts winters.',
  intro: [
    'An exterior paint job in Ayer is mostly a moisture job. The town sits on the Nashua River side of Middlesex County, many of its houses date to the middle of the last century or earlier, and a large share are tall multi-family buildings with big wall areas facing north. Paint on those walls stays damp longer, grows mildew sooner and fails at the joints first.',
    'What follows is written for owners deciding whether to paint now, wait a season or fix something first: what the walls are telling you, which siding behaves how, and when the weather actually lets paint cure. It also covers the questions that separate a scope that will last from one that only looks finished in the first autumn.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Ayer’s Painting Windows, Month by Month',
      intro: 'Paint needs dry surfaces and temperatures above the can’s minimum, which narrows the year.',
      items: [
        { title: 'Wet late-April walls', text: 'Walls are drying from winter and nights can still be cold. Good for washing, scraping and carpentry repairs; wait for stable days before topcoats.' },
        { title: 'Dew-delayed June mornings', text: 'The most dependable stretch for full repaints. Mornings burn off damp, though dew on shaded walls can still delay the start of the day.' },
        { title: 'Sun-chasing August work', text: 'Hot walls in direct sun can dry paint too fast, so work follows the shade around the house. September often gives the best balance of warmth and low humidity.' },
        { title: 'Short October days in Ayer', text: 'Still workable, with short days and cool nights. Dew lasts longer, so crews often start later and stop earlier.' },
        { title: 'Winter estimate season', text: 'Exterior repainting is generally off the table. This is the season for estimates, color choices and booking the spring schedule.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why North Walls Near the Nashua Fail First',
      paragraphs: [
        'River valleys hold cool, damp air in the mornings. In Ayer that means the north and east faces of houses, plus anything close to trees or low ground, stay wet well after the sun has dried the south side. Mildew shows first as gray-green streaks under eaves and behind shrubs, and paint on those faces blisters or chalks years before the sunny side does.',
        'The practical consequence is that a house rarely needs the same treatment on every side. A south wall may only need washing and a topcoat; the north wall may need scraping to bare wood, spot priming and a better caulk job. Ask any painter whether the estimate treats the sides differently, because a single flat scope usually under-prepares the damp wall.',
        'Gutters matter as much as paint here. Overflow from a clogged gutter on a two-story wall runs down the same siding every storm, and the paint under it fails in a stripe. Clearing and re-pitching gutters before painting is cheaper than repainting that stripe in three years.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding in Ayer Neighborhoods and What Each Asks of the Painter',
      columns: ['Siding', 'Typical Ayer houses', 'Main prep', 'Common failure'],
      rows: [
        ['Wood clapboard', 'Older single-family houses and early multi-families', 'Scrape loose paint, sand edges, replace rotted boards, prime bare wood.', 'Peeling at lower courses and window sills.'],
        ['Wood shingle', 'Capes and bungalows', 'Wash, spot prime, back-brush into the grooves.', 'Paint bridging between shingles and cracking.'],
        ['Aluminum or vinyl over old siding', 'Houses re-sided in later decades', 'Wash and rinse; vinyl needs a suitable color, aluminum a bonding primer when chalking.', 'Fading and chalk, or dark color warping vinyl.'],
        ['Composite or hardboard', 'Some later additions', 'Seal exposed edges and fix swollen lower boards.', 'Edge swelling where water sits.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Exterior Trouble Spots on Ayer Triple-Deckers and Capes',
      intro: 'These are the places a careful estimator checks first, because they fail before the open wall does.',
      items: [
        { title: 'Porch rails and decks on upper floors', text: 'Horizontal surfaces hold water. Spindles and rails need the end grain sealed, and old paint often has to come off before it will accept new.' },
        { title: 'Window sills and sashes', text: 'Sills are the first wood to rot. Painters should probe them and repair before coating, not paint over soft spots.' },
        { title: 'Wide north gables', text: 'Tall walls mean staging or lifts, and the high surface is the damp one. Access cost is part of the estimate, so ask how it is handled.' },
        { title: 'Soil against Ayer siding', text: 'Soil and plantings against siding keep it wet. Clearing a few inches around the base slows peeling more than a second topcoat.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Repaint in Ayer, Stage by Stage',
      steps: [
        { title: 'Walk the house with a probe', desc: 'Find soft wood, open joints and failing caulk before anything is priced. Moisture and rot decide the scope.' },
        { title: 'Wash the whole house', desc: 'Remove mildew, chalk and dirt, and let the walls dry fully. Paint over damp or dirty siding peels.' },
        { title: 'Scrape and sand to sound edges', desc: 'Loose paint goes and edges are feathered. For homes built before 1978 this is done with lead-safe practices.' },
        { title: 'Repair carpentry and caulk', desc: 'Rotted trim is replaced, gaps sealed, and nail holes filled so water does not travel behind the new coat.' },
        { title: 'Prime bare spots, then two topcoats', desc: 'Primer where wood is exposed, then finish coats applied within the weather window the product allows.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting Outside a Pre-1978 Ayer House: The Federal Rule',
      intro: 'Scraping exterior paint is where lead dust is most likely to land in the soil around a house.',
      permit: RRP_OUTSIDE,
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Ayer Exterior Estimate',
      items: [
        'Are the north and east faces scoped differently from the south?',
        'How will rotted trim and sills be handled, and is carpentry itemized?',
        'What lead-safe containment is used on a house built before 1978?',
        'How are shrubs, plantings and the driveway protected?',
        'Does the estimate cover access for tall walls and gables?',
        'What weather conditions pause the job, and how is it rescheduled?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint a house exterior in Ayer?',
      a: 'Late spring through early fall, when walls are dry and nights stay above the minimum on the paint label. June and September are usually the steadiest, but the real rule is dry surfaces on the day.',
    },
    {
      q: 'Why is paint peeling on the north side of my Ayer house only?',
      a: 'That side stays damp longest, so moisture works under the film from behind or through bare spots. Washing, scraping to sound paint, priming and fixing gutters or soil contact usually matter more than a thicker coat.',
    },
    {
      q: 'Do I need to replace my aluminum or vinyl siding or can it be painted?',
      a: 'Aluminum can be painted after washing and a bonding primer. Vinyl can be painted too, but dark colors may cause warping, so choose a color near the original. Painting is not always the best answer on badly damaged siding.',
    },
    {
      q: 'Is it safe to scrape old paint on a house from the 1940s?',
      a: 'Only with lead-safe practices: containment on the ground, no dry sanding or open-flame burning, wet methods and thorough cleanup. A paid painter on a pre-1978 house is expected to work that way.',
    },
    {
      q: 'What happens if it rains right after the final coat?',
      a: 'Most exterior paints need a few hours of dry weather to set. A short light shower on a nearly cured coat may be fine, but heavy rain can streak or wash it. Painters usually check the forecast and stop early on doubtful days.',
    },
  ],
  links: [
    { label: 'Interior painting in Ayer', href: '/ayer/interior-painting', note: 'Plaster, trim and shared stairs inside the same older houses.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How paint types handle freeze-thaw and damp.' },
    { label: 'Commercial painting in Ayer', href: '/ayer/commercial-painting', note: 'For storefront and multi-tenant building exteriors.' },
    { label: 'Exterior painting in Marlborough, MA', href: '/marlborough/exterior-painting', note: 'A larger neighboring city with newer housing.' },
  ],
};

const cabinets: LocalPage = {
  key: 'ayer/cabinet-refinishing',
  title: 'Cabinet Refinishing in Ayer, MA: Small Older Kitchens',
  description:
    'Cabinet refinishing in Ayer, MA for 1950s capes and multi-family kitchens: refinish vs replace, finishes, doors and hardware, and what to ask first.',
  h1: 'Kitchen Cabinet Refinishing in Ayer, Massachusetts',
  lede:
    'Refinishing for the kitchens Ayer actually has: compact postwar layouts, original wood boxes and rental units that need to look fresh again.',
  intro: [
    'The median Ayer home was built around 1950, and the kitchens in many of them show it: small footprints, a single wall of upper and lower boxes, built-in pantry cabinets and doors that were painted or varnished long ago. The cabinet boxes are often solid and well made, which makes them good candidates to refinish instead of rip out.',
    'With about half the town’s housing in multi-family buildings, there is also a landlord side to this. Refinishing is a way to bring several dated kitchens up to date without a full remodel. This page covers when refinishing makes sense, what the process involves and how to compare it with replacement, so you can judge an estimate on its scope rather than on its photos.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Landlords With Several Dated Kitchens: Doing Them as a Set',
      paragraphs: [
        'An owner of a two- or three-family house in Ayer often has the same kitchen in each unit, installed in the same year and worn in the same places. Refinishing them together makes sense: one color decision, one set of materials and one process repeated, which keeps the units consistent for later touch-ups.',
        'Plan the order so each household loses its kitchen for the shortest stretch. Doors and drawer fronts can be taken off and finished away from the unit, while boxes are done in place, so a kitchen stays partly usable between visits.',
        'Choose a finish that tolerates tenants. A hard, wipeable coating in a mid-tone hides marks better than white or near-black, and a spare set of hinges and pulls means a damaged door can be swapped instead of respray work.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Which Fits an Ayer Kitchen',
      intro: 'The right answer depends on the boxes and the layout, not the door style.',
      columns: ['Option', 'Best when', 'Leaves you with', 'Limit'],
      rows: [
        ['Refinish existing boxes and doors', 'Boxes are solid and the layout works', 'Same layout, new color and finish', 'Cannot fix a poor layout or sagging shelves.'],
        ['Refinish boxes, new doors', 'Door panels are cracked or an outdated style', 'Fresh doors on original boxes', 'Door sizes must match openings.'],
        ['Full replacement', 'Boxes are water-damaged or the layout must change', 'New kitchen entirely', 'Longest disruption, demolition and plumbing work.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Postwar Ayer Cabinet Boxes Usually Offer',
      paragraphs: [
        'Boxes built around mid-century were often plywood or solid wood face frames, sturdy enough to hold another fifty years. The finish is what has aged: grease-soaked varnish near the stove, worn paint around handles and chipped edges where doors meet.',
        'Because the kitchens are compact, a color decision carries across the whole room. Light colors help a small room feel larger, and a durable satin or semi-gloss finish handles daily wiping. Dark colors work but show dust and fingerprints more.',
        'Hardware is often the cheapest visual upgrade. Old hinges and pulls can be swapped, and filling old screw holes lets new hardware sit cleanly, but check that the replacement hinge fits the existing door boring.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Runs in a Working Kitchen',
      steps: [
        { title: 'Remove doors, drawers and hardware', desc: 'Everything is labeled so it goes back where it came from. Hinges and pulls are bagged by location.' },
        { title: 'Degrease and deep clean', desc: 'Kitchen grease is the main reason new finish fails. Surfaces are cleaned until water no longer beads on them.' },
        { title: 'Repair and sand', desc: 'Dents, split corners and old screw holes are filled, then the finish is sanded to a surface the primer can hold.' },
        { title: 'Prime with an adhesion primer', desc: 'Old varnish and laminate need a primer made to bond to slick surfaces.' },
        { title: 'Spray or brush the finish coats', desc: 'Thin coats with cure time between them give a smoother result than one heavy coat.' },
        { title: 'Rehang and adjust', desc: 'Doors are leveled, bumpers added and hardware reinstalled. Full hardness takes days, so go gently at first.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Problems Specific to Older Ayer Kitchens',
      items: [
        { title: 'Painted-over varnish', text: 'Several generations of finish stack up. Without proper sanding and bonding primer, the top layer peels off in sheets.' },
        { title: 'Sagging uppers', text: 'Old uppers can pull from the wall. Fix the fastening before refinishing so doors stay aligned.' },
        { title: 'Swollen base near the sink', text: 'Years of leaks soften particleboard. Damaged boxes are better replaced than painted.' },
        { title: 'Mismatched doors from past repairs', text: 'Replacement doors from earlier decades differ in color and thickness. A uniform finish ties them together.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask About a Cabinet Refinish',
      items: [
        'Is the finish sprayed off site, on site or brushed?',
        'How is the old finish prepped and what primer bonds to it?',
        'How long until I can use the kitchen normally?',
        'Is the interior of the boxes included or only the faces?',
        'What happens to the doors while they are out of the kitchen?',
        'Is hardware replacement part of the scope?',
        'How is dust contained in the rest of the home?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Ayer Weather',
      items: [
        { title: 'Closed-window January refinishes', text: 'Windows stay closed, so fumes and dust linger. Ask about low-odor products and ventilation.' },
        { title: 'Damp March to May kitchens', text: 'Rising humidity can slow cure times. Good for planning and booking.' },
        { title: 'Open-window July refinishes', text: 'Open windows speed drying but humidity can slow it. Work around the weather.' },
        { title: 'Pre-Thanksgiving September scheduling', text: 'Often convenient before holiday cooking, so schedule early.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my 1950s Ayer kitchen cabinets be refinished instead of replaced?',
      a: 'Often yes, if the boxes are solid, dry and still square. Check for water damage under the sink and for loose or sagging cabinets. A painter or cabinet refinisher can look and tell you which boxes are worth keeping.',
    },
    {
      q: 'How durable is a sprayed cabinet finish in a rental kitchen?',
      a: 'That depends on prep, the coating and use. Careful degreasing, a bonding primer and a hard finish give the best durability, but heavy use around the stove and sink will always wear first.',
    },
    {
      q: 'Is it OK to refinish cabinets in a rental unit?',
      a: 'It is common, and often more economical than replacement between tenants. Pick a durable, wipeable finish and consistent colors across units so touch-ups stay simple.',
    },
    {
      q: 'Will the kitchen smell during refinishing?',
      a: 'Some odor is normal. Water-based or low-VOC products smell less, and ventilation helps. People with sensitivities should say so up front so the plan can account for it.',
    },
    {
      q: 'Can I keep my old hardware?',
      a: 'Yes, if it is in good shape. Many people replace pulls and hinges for a fresh look, and matching new hardware to old holes avoids drilling again.',
    },
  ],
  links: [
    { label: 'Interior painting in Ayer', href: '/ayer/interior-painting', note: 'Walls and trim around a refinished kitchen.' },
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A broader look at the decision.' },
    { label: 'Ayer painting overview', href: '/ayer', note: 'All four painting services in one place.' },
    { label: 'Cabinet refinishing in Framingham, MA', href: '/framingham/cabinet-refinishing', note: 'A bigger nearby city with later kitchens.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'ayer/commercial-painting',
  title: 'Commercial Painting in Ayer, MA: Storefronts & Offices',
  description:
    'Commercial painting in Ayer, MA: Main Street storefronts, multi-tenant buildings and offices near the rail station. Occupied-space scheduling explained.',
  h1: 'Commercial Painting for Ayer, Massachusetts Businesses',
  lede:
    'Storefronts, offices, shared lobbies and light industrial space painted around business hours, in a town whose commerce grew up around a rail hub and a military base.',
  intro: [
    'Ayer’s business life has always been tied to movement: the railroad, the commuter station and the Fort Devens base next door. Local commerce grew to serve thousands of military and civilian personnel, and that history left a mix of older downtown buildings, multi-tenant blocks and newer office or industrial space along the main roads.',
    'Painting a commercial space here is mostly a scheduling and access problem. This page covers how work is planned around customers, what differs between building types, and what a property manager or owner should have ready before a walk-through.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why Occupied Space Changes the Quote for an Ayer Business',
      paragraphs: [
        'A vacant suite can be painted in one pass with the doors open and the floors bare. A working shop, clinic or office cannot. Every day of an occupied job includes setup, protection, cleanup and a reset so the space can open again, and that overhead is why two quotes for the same square footage can differ.',
        'Ask each bidder how many working sessions the job needs, whether furniture and stock are moved by the crew or by your staff, and what the plan is if a customer-facing area is not ready at opening time. Clear answers here prevent most of the friction that comes with painting a business that stays open.',
        'Smell matters as much as schedule. A coating that is fine in an empty building can be unpleasant in a shop with a waiting room, so low-odor products and good air movement are worth specifying in writing.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Have Ready for Walk-Through',
      items: [
        'The list of areas in scope: lobby, corridors, suites, restrooms, exterior.',
        'Hours the space is open and any times it must stay quiet.',
        'Whether the building was constructed before 1978, which affects prep.',
        'Tenant lease terms for who paints and who approves colors.',
        'Access: keys, alarms and elevator or loading dock rules.',
        'Existing color codes or brand standards for the walls.',
        'Any paperwork the building requires of contractors before they start.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Main Street and Beyond: Buildings That Need Different Plans',
      paragraphs: [
        'Downtown Ayer has older, multi-story buildings with ground-floor shops and apartments or offices above. Exteriors on those need staging or lifts, shared walls, and sometimes sidewalk protection, which affects the hours of work and the cost of access.',
        'Along Route 2A, Route 111 and other main roads, newer one-story commercial buildings, offices and light-industrial spaces have large flat walls and metal or masonry trim. These are faster to paint but need the right primer for metal, block and stucco-type surfaces.',
        'Near the commuter rail station, businesses that serve commuters keep long and early hours, so work often shifts to the quiet middle of the day or overnight.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting an Occupied Ayer Business Without Closing It',
      steps: [
        { title: 'Agree on zones', desc: 'The space is divided into sections that can be painted and closed off one at a time.' },
        { title: 'Protect inventory and equipment', desc: 'Counters, shelves and electronics are covered or moved before dust-making work begins.' },
        { title: 'Work in off-hours blocks', desc: 'Evenings, early mornings or closed days are used for high-odor or sanding work.' },
        { title: 'Ventilate and cure', desc: 'Low-odor products and fans keep the space usable by the next opening time.' },
        { title: 'Walk through and punch list', desc: 'The owner and crew check every zone together before the final handover.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior Coatings for Ayer Commercial Spaces',
      columns: ['Space', 'Typical coating', 'Reason', 'Watch for'],
      rows: [
        ['Retail sales floor', 'Durable satin or eggshell', 'Cleans easily and ties to brand colors.', 'Color must match across touch-ups.'],
        ['Office suites', 'Low-odor matte or eggshell', 'Quick return to use.', 'Cubicle walls may be moved.'],
        ['Restaurants and cafés', 'Washable semi-gloss near kitchens', 'Handles grease and steam.', 'Health-code requirements for cleanable surfaces.'],
        ['Warehouse or shop', 'Industrial enamel on block and metal', 'Withstands abrasion.', 'Surface prep for oily or rusted areas.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Commercial Painting Surprises',
      items: [
        { title: 'Tenant turnover on short notice', text: 'A vacancy gets a deadline. Keep a standard color list and a clear scope so a suite can be repainted fast.' },
        { title: 'Parking and loading access', text: 'Lift placement and staging may block customers. Plan the area with the property manager.' },
        { title: 'Water damage near roof drains', text: 'Stains below flat roofs return unless the leak is fixed first.' },
        { title: 'Old coatings on metal trim', text: 'Rusted or failing trim needs prep before topcoat, or it bleeds through within a season.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Commercial Painting Calendar for Ayer',
      items: [
        { title: 'Ayer building exteriors', text: 'Late spring to early fall, when surfaces are dry and temperatures hold.' },
        { title: 'Slow-season retail interiors', text: 'Slow periods between seasonal rushes are preferred, and your own calendar sets it.' },
        { title: 'Cold-season suite repaints', text: 'Good for offices and shared areas when exteriors are not possible.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a downtown Ayer shop stay open during painting?',
      a: 'Often, if the work is zoned and done in blocks. Quiet or low-odor tasks happen during open hours, and heavier work shifts to evenings or closed days. The plan depends on layout and customer traffic.',
    },
    {
      q: 'What paint prep do older commercial buildings need?',
      a: 'Cleaning, scraping, priming bare or rusted areas and sealing cracks. Buildings built before 1978 may contain lead paint and need lead-safe practices when disturbing coatings.',
    },
    {
      q: 'Who decides colors in a multi-tenant building?',
      a: 'The lease usually says. Landlords often control common areas and exterior, tenants control their suites within limits. Get approvals in writing before the work is scheduled.',
    },
    {
      q: 'What should two Ayer commercial bids list line by line?',
      a: 'Match scope line by line: surfaces, coats, prep, access equipment, hours and cleanup. A low number with fewer coats or less prep is not the same job.',
    },
    {
      q: 'Does painting need to avoid commuter rush hours?',
      a: 'For businesses near the station, yes, deliveries and staging are easier outside the morning and evening peaks. Say when your busy periods are so the crew plans around them.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning advice.' },
    { label: 'Exterior painting in Ayer', href: '/ayer/exterior-painting', note: 'Exterior details for older buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send your building details through the online form.' },
    { label: 'Commercial painting in Hudson, MA', href: '/hudson/commercial-painting', note: 'A nearby downtown with similar older buildings.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const ayerHub: LocalPage = {
  key: 'ayer',
  title: 'Painting Contractor in Ayer, MA: Services Overview',
  description:
    'Painting in Ayer, MA: interior, exterior, cabinet refinishing and commercial work for a town of older houses, a rail hub and the Fort Devens edge.',
  h1: 'Painting in Ayer, Massachusetts',
  lede:
    'A guide to painting in a town where triple-deckers, 1950s capes and Main Street storefronts all need different answers.',
  intro: [
    'Ayer is a small town with an older, denser housing stock than most of its Route 2 neighbors. The median home dates to about 1950, roughly half of it is multi-family, and the commuter rail station and Fort Devens next door shaped how the town grew. Painting here is less about trends and more about what is under the paint.',
    'Mass Painters Pro is a painting contractor serving Massachusetts, with interior painting, exterior painting, cabinet refinishing and commercial painting. Requests for a free estimate go through the online form. Below is how each service fits Ayer, and where to start.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Read Through an Ayer Lens',
      items: [
        { title: 'Interior: plaster and shared stairs', text: 'Older walls, painted trim and multi-family hallways. See the interior page for prep and lead-safe notes.' },
        { title: 'Exterior: damp, tall walls', text: 'River-valley moisture, clapboard and gables. The exterior page covers season windows and siding types.' },
        { title: 'Cabinets: compact postwar kitchens', text: 'Solid boxes with worn finishes. The cabinet page explains refinish versus replace.' },
        { title: 'Commercial: Main Street and the main roads', text: 'Storefronts, offices and shared lobbies, painted around business hours.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing a Painter When Your Ayer Building Is Older Than You Are',
      paragraphs: [
        'Many Ayer buildings were finished before most current owners were born, and the paint on them has been maintained by several generations of owners with different habits. Some walls have been scraped properly; others have six coats stacked on a surface that was never cleaned. A painter who looks closely at that history before quoting is giving you information you will want later.',
        'Ask to see the places where paint is failing and have the painter explain why. Peeling under a gutter, blistering on a damp north wall and cracking around a window each point to a different cause, and the repair is different too. An estimate that treats them all the same is guessing.',
        'Also ask who is on site each day, how dust and debris are handled, and what the written scope says is not included. Those answers tell you more about the finished result than a color card does.',
      ],
    },
    {
      kind: 'prose',
      heading: 'A Railroad Town Beside a Base',
      paragraphs: [
        'Ayer’s commercial growth shifted toward the needs of the military and civilian personnel at Fort Devens, and the town’s rail connections kept it busy. The Fort Devens Historic District, a 1930s cantonment on the National Register, lies partly in Ayer and partly in Harvard, and its former-base buildings are a reminder of how much of the area’s building stock came from one period.',
        'For a homeowner this history shows up as a mix: older houses near downtown, postwar capes and ranches, and multi-family buildings that were once housing for people working nearby. Each has its own paint story, and a good estimate starts by asking which one you own.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'First Questions for Any Ayer Painting Project',
      items: [
        'Was the building built before 1978?',
        'Is it one household or several?',
        'Is there water damage or a leak to fix first?',
        'Is the job inside, outside, kitchen cabinets or a commercial space?',
        'What time of year do you want it done?',
        'Who has to approve the colors?',
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Rule That Touches Most Ayer Paint Jobs',
      intro: 'Because the median Ayer house predates 1978, this federal rule applies to a large share of paid painting here.',
      permit: RRP_HUB,
    },
    {
      kind: 'steps',
      heading: 'How an Ayer Job Moves From Form to Final Walk-Through',
      steps: [
        { title: 'Send the online form', desc: 'Describe the building, the rooms or surfaces and your timing.' },
        { title: 'Site visit and scope', desc: 'A walkthrough identifies prep, repairs and access needs.' },
        { title: 'Review the written scope', desc: 'Check surfaces, coats, prep and what is excluded.' },
        { title: 'Schedule around weather and occupants', desc: 'Exteriors follow dry weather; interiors follow your household.' },
        { title: 'Final walkthrough', desc: 'Touch-ups are checked before the job is closed.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Which Job Fits Which Time of Year in Ayer',
      items: [
        { title: 'Spring planning in Ayer', text: 'Plan exteriors, start repairs and book the season.' },
        { title: 'July and August exterior stretch in Ayer', text: 'Prime time for exterior repainting.' },
        { title: 'Early autumn second window', text: 'A second exterior window, and a good time to start interiors.' },
        { title: 'Winter indoor work', text: 'Interiors, cabinets and commercial work indoors.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting services are available in Ayer?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local details, and a free estimate request goes through the online form.',
    },
    {
      q: 'Is a house in Ayer likely to have lead paint?',
      a: 'The median Ayer home was built around 1950, so many homes predate the 1978 ban on lead paint. If you are paying a painter, ask about lead-safe practices.',
    },
    {
      q: 'Can I paint a two-family house in one project?',
      a: 'Yes, many owners do. Coordinate access with both households and settle shared-area colors first.',
    },
    {
      q: 'How do I start a painting estimate in Ayer?',
      a: 'Use the online form on the site. Include the building age, the area to paint and what you want done, so the walkthrough is useful.',
    },
    {
      q: 'Does Fort Devens affect painting rules for nearby homes?',
      a: 'Not as a general rule for private homes in Ayer. If your property lies within a regulated area, check with the town before work.',
    },
  ],
  links: [
    { label: 'Interior painting in Ayer', href: '/ayer/interior-painting', note: 'Plaster, trim and shared stairs.' },
    { label: 'Exterior painting in Ayer', href: '/ayer/exterior-painting', note: 'Damp walls and season windows.' },
    { label: 'Cabinet refinishing in Ayer', href: '/ayer/cabinet-refinishing', note: 'Refinish versus replace.' },
    { label: 'Commercial painting in Ayer', href: '/ayer/commercial-painting', note: 'Storefronts and offices.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form.' },
  ],
};

export const ayerPages: LocalPage[] = [interior, exterior, cabinets, commercial];

