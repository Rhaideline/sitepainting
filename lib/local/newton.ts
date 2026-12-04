import type { CityProfile, LocalPage } from './types';

/*
 * NEWTON, MA — research notes.
 *
 * Sources opened or searched for this city:
 *  - City of Newton village list (13 villages): newtonma.gov/government/historic-newton/research/newton-history/villages
 *  - City of Newton economic development "geography" page (village-center tiers, Union Street
 *    in Newton Centre): newtonma.gov/government/economic-development/geography
 *  - Median build years from listing-site aggregators (Homes.com, Point2Homes): citywide 1942,
 *    Newton Corner 1925, Newtonville 1923, Newton Highlands 1939. Estimates, not Census tables.
 *  - Newton Lower Falls and Upper Falls sit on the Charles River (former small industrial sites).
 *  - Newton's local historic districts (Auburndale, Chestnut Hill, Newtonville, Newton Upper Falls)
 *    appear in search results from newtonma.gov, but the city pages returned HTTP 403 when fetched,
 *    so no PermitFact is recorded. Pages only tell owners to confirm with the city.
 */

export const newtonProfile: CityProfile = {
  slug: 'newton',
  county: 'Middlesex County',
  zips: ['02458', '02459', '02460', '02461', '02462', '02464', '02465', '02466', '02467', '02468'],
  areas: [
    'Auburndale',
    'Chestnut Hill',
    'Newton Centre',
    'Newton Corner',
    'Newton Highlands',
    'Newton Lower Falls',
    'Newton Upper Falls',
    'Newtonville',
    'Nonantum',
    'Oak Hill',
    'Thompsonville',
    'Waban',
    'West Newton',
  ],
  housing:
    'Newton is an older, mostly residential city. Listing-site estimates put the citywide median build year around 1942, with Newton Corner near 1925, Newtonville near 1923 and Newton Highlands near 1939. In the Newtonville area south of the Mass Pike, roughly 58 percent of homes are estimated to predate 1940. That means Victorians, Colonial Revivals, Tudors, two-family houses and capes, plus postwar ranches and some newer teardown replacements.',
  ground:
    'Newton sits on the Charles River, which loops along its western and northern edges, and Lower Falls and Upper Falls grew up beside the river as small mill sites. Older streets have mature street trees and shaded north walls that stay damp, which feeds mildew on clapboard and trim. Hilltop villages such as Oak Hill and Chestnut Hill see more wind exposure, while river-adjacent and low lying streets stay humid longer after rain.',
  landmarks: [
    'Charles River (Upper and Lower Falls)',
    'Newton Centre village and the Union Street area',
    'West Newton Square',
    'Nonantum village center',
    'Chestnut Hill',
    'Newtonville village center',
  ],
  roads: [
    'Route 9 (Boylston Street)',
    'Commonwealth Avenue (Route 30)',
    'Washington Street',
    'Beacon Street',
    'Centre Street',
    'Walnut Street',
    'Needham Street',
    'Massachusetts Turnpike (I-90)',
  ],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'newton/interior-painting',
  title: 'Interior Painting in Newton, MA: Older Homes Done Right',
  description:
    'Interior painting for Newton MA houses built 1900 to 1960: plaster repair, trim and woodwork, lead-safe prep and a free estimate through our form.',
  h1: 'Interior Painting for Newton, Massachusetts Homes',
  lede:
    'Plaster walls, built-in cabinetry, stair rails and layers of old trim: what repainting rooms in a Newton house actually takes.',
  intro: [
    'Most interior painting in Newton happens inside houses that are already close to a century old. Listing-site estimates put the citywide median build year near 1942, with Newton Corner and Newtonville closer to the 1920s. Walk into one of those homes and the walls are usually plaster over lath, the trim is deep and layered with decades of paint, and the rooms were laid out before open floor plans existed.',
    'That changes how a painting job should be scoped. A room in a 1925 Colonial Revival in Newtonville and a room in a 1955 ranch near Oak Hill might both be called a bedroom, but one needs hairline plaster cracks stabilized and brittle woodwork prepped, and the other mostly needs patching and a clean cut line. This page walks through what to expect in each, so the estimate you request covers the real work.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Lath and the Walls You Actually Have',
      paragraphs: [
        'If your Newton house predates the 1950s, assume plaster until proven otherwise. Plaster is harder than drywall and holds paint well once it is stable, but it moves. Seasonal humidity swings open hairline cracks, usually running from the corners of door and window headers, and nail pops and patched areas telegraph through a thin coat of paint.',
        'The usual repair path is to scrape loose material, open the crack slightly, fill it with setting compound or a fiberglass-reinforced patch, sand feathered edges and prime the repair so it does not flash through the finish coat. Skim coating an entire room is a different, much larger job, and worth discussing only if the walls are rippled or heavily patched.',
        'Ceilings deserve a separate look. Old plaster ceilings sometimes sag from lath that let go, and stains from past leaks need a stain-blocking primer rather than another coat of ceiling white.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Rooms Before You Request an Estimate',
      intro: 'Ten minutes with this list makes the estimate more accurate and the project smoother.',
      items: [
        'Which rooms have plaster and which were redone in drywall during a past renovation? Tap the walls; plaster sounds dense.',
        'Are there cracks running from door or window corners, and are any wide enough to slide a coin into?',
        'Does the trim have chipping, alligatoring or a thick, heavy build of paint on edges and profiles?',
        'Is there a built-in such as a china cabinet, bookcase or window seat that should be painted too?',
        'Which ceilings have water stains, and has the cause been fixed?',
        'Are floors hardwood that need protection, or is refinishing planned after the painting?',
        'Which colors are staying and which are changing, especially if you are moving from dark to light?',
        'Was the home built before 1978? If so, tell any contractor before work begins.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Trim Problems Common to Newton Interiors',
      intro: 'Woodwork in a 1920s house is part of the room’s character, and it is where cheap jobs show first.',
      items: [
        {
          title: 'Wide casings and picture rails',
          text: 'Older homes often have deep door casings, crown molding and picture rails. Each profile traps dust and paint drips, so cleaning and light sanding before priming matters more than the finish coat.',
        },
        {
          title: 'Windows painted shut',
          text: 'Double-hung sashes in older Newton houses are often sealed by paint at the stops. Careful scoring and freeing them before painting avoids another round of frozen windows.',
        },
        {
          title: 'Radiator covers and pipe runs',
          text: 'Steam and hot-water radiators are common in older houses. Painting them takes high-heat enamel, and the wall behind them needs reaching before they are put back.',
        },
        {
          title: 'Stair rails and balusters',
          text: 'Hand-contact surfaces wear fastest. A hard-curing enamel over a proper bonding primer holds up to daily use better than a wall paint.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Goes From Tired to Finished',
      steps: [
        {
          title: 'Protect and move',
          desc: 'Furniture is gathered to the room’s center or moved out, floors are covered with rosin paper or drop cloths, and hardware, vents and plates come off.',
        },
        {
          title: 'Test and contain in older homes',
          desc: 'In a pre-1978 house, painted surfaces that will be disturbed are treated as lead-containing unless a test shows otherwise, so dust is contained and wet methods used.',
        },
        {
          title: 'Repair and spot-prime',
          desc: 'Cracks, holes and failed tape joints are repaired, and every patch is primed so it dries the same sheen as the surrounding wall.',
        },
        {
          title: 'Prime the transitions',
          desc: 'Bare wood, stains and color changes get a primer chosen for the problem rather than a one-size coat.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top down keeps drips off finished surfaces. Trim goes last so the crisp lines are the final thing touched.',
        },
        {
          title: 'Walk-through and touch-up',
          desc: 'You check each room in daylight and lamplight, the way you actually live in it, before anything is packed up.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen Room by Room',
      intro: 'A short guide for typical Newton rooms; the blog guide on finishes goes deeper.',
      columns: ['Room or surface', 'Common sheen', 'Why it fits'],
      rows: [
        ['Plaster living room walls', 'Matte or eggshell', 'A flatter sheen hides the slight waves old plaster has.'],
        ['Kitchens and baths', 'Satin', 'Wipes clean and tolerates steam better than flat.'],
        ['Door and window trim', 'Semi-gloss', 'Hard film, easy to clean, and shows profile detail.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and lamps.'],
        ['Hallways and stairs', 'Eggshell or satin', 'Scuff-prone areas need a more washable film.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Newton Year',
      items: [
        {
          title: 'Heating-season repainting',
          text: 'Heated houses dry paint predictably, so interior work is not seasonally limited, and schedules are often easier before spring.',
        },
        {
          title: 'Plaster after the heat shuts off',
          text: 'Windows can be opened for ventilation and plaster has stopped moving with heating season, a good time to repair cracks.',
        },
        {
          title: 'Cure times in a muggy August',
          text: 'Air conditioning helps; very humid rooms cure slowly and may need longer between coats.',
        },
        {
          title: 'Done before guests arrive in November',
          text: 'Finish early in the fall if hosting is planned; fresh paint odors and furniture shuffling are easier to manage earlier.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need to worry about lead paint if my Newton house was built before 1978?',
      a: 'Treat it as a real possibility. Homes built before 1978 may contain lead-based paint, and sanding or scraping it creates hazardous dust. Contractors who disturb painted surfaces in such homes for pay generally need to follow lead-safe work practices under the federal rule, so ask any contractor how they handle it. The blog post on lead paint in older Massachusetts homes covers the details.',
    },
    {
      q: 'Can plaster cracks in my older Newton house be fixed before painting?',
      a: 'Most hairline and moderate cracks can be repaired with compound and reinforcing tape, then primed. Cracks that keep returning after repair usually point to structural movement or moisture, which is worth diagnosing separately before more paint goes on.',
    },
    {
      q: 'Should I paint kitchen cabinets and trim at the same time as the walls?',
      a: 'It helps to plan them together so colors coordinate and the work is sequenced once. Cabinets need a different prep and curing process than walls, so they are usually treated as a distinct scope within the same project.',
    },
    {
      q: 'How do I stop my built-in bookcases from looking uneven after painting?',
      a: 'Uneven built-ins are almost always a prep problem: old finish not sanded smooth, or no bonding primer. Cleaning, scuff-sanding and priming first, then using a self-leveling enamel, gives the smoothest result.',
    },
    {
      q: 'Is it normal for paint to peel in a bathroom of an older house?',
      a: 'Often, yes. Old bathrooms trap moisture, and paint applied over residue or without adequate ventilation lets go. Fixing the fan or airflow, scraping back to sound paint and using a moisture-resistant primer addresses the cause.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Newton',
      href: '/newton/cabinet-refinishing',
      note: 'Many older kitchens are repainted with the rest of the house.',
    },
    {
      label: 'Exterior painting in Newton',
      href: '/newton/exterior-painting',
      note: 'The outside of the same older house, with its own prep concerns.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What owners of pre-1978 homes should know before sanding or scraping.',
    },
    {
      label: 'Interior painting guide for Massachusetts',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'Prep, products and room-by-room decisions.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your rooms and timing.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'newton/exterior-painting',
  title: 'Exterior House Painting in Newton, MA',
  description:
    'Exterior painting for Newton MA clapboard, shingle and stucco houses: damp north walls, mildew, paint failure and the best season windows.',
  h1: 'Exterior House Painting in Newton, MA',
  lede:
    'Clapboard, cedar shingle and trim on a century-old Newton house take a beating from shade, humidity and freeze-thaw. Here is how to prepare for it.',
  intro: [
    'Newton’s tree-lined streets are part of what makes the city appealing, and also part of what makes exterior paint harder to maintain. Mature trees shade north and east walls, leaves hold moisture against clapboard, and the Charles River valley keeps parts of the city humid after rain. Mildew and peeling usually show first on the shaded sides of a house, while the sunny south wall chalks and fades.',
    'Most houses here are old enough that their exterior has been painted many times. Thick paint buildup, alligatoring and rotted trim ends are common, so the work is rarely just a coat of paint. This page covers what the prep involves, which parts of the house fail first, and when the calendar allows good results.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Newton House',
      intro: 'A quick tour of the spots to look at before you ask for estimates.',
      items: [
        {
          title: 'North walls under mature trees',
          text: 'Shade and leaf cover keep clapboard damp. Look for green or black mildew, soft paint and raised grain.',
        },
        {
          title: 'Window sills and sash bottoms',
          text: 'Water sits on horizontal surfaces. Soft wood at the corners often means a repair rather than a repaint.',
        },
        {
          title: 'Porch columns, rails and floor edges',
          text: 'Old porches trap moisture at the bases of posts and under the floor boards, and fail from the bottom up.',
        },
        {
          title: 'Gutter and fascia lines',
          text: 'Overflow from clogged gutters stains and peels paint beneath, and rot at the fascia ends spreads quickly.',
        },
        {
          title: 'Foundation-meets-siding line',
          text: 'Splash-back and snow storage along the lowest boards cause cupping and peeling that start at the ground.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Exterior Painting Windows in Greater Boston',
      intro: 'Paint needs the right temperature and dry surfaces to cure; the calendar matters.',
      items: [
        {
          title: 'Late spring on Newton clapboard',
          text: 'Late spring is a prime window once nights stay above roughly 50 degrees and surfaces have dried out from winter.',
        },
        {
          title: 'Chasing the shade around the house',
          text: 'Long days make good painting weather, but direct midday sun on dark siding can flash paint, so crews often follow the shade around the house.',
        },
        {
          title: 'September and early October conditions',
          text: 'September and early October offer stable temperatures and lower humidity, and are often the best conditions of the year.',
        },
        {
          title: 'Off-season carpentry and color picks',
          text: 'Exterior painting is generally paused; this is a good season to plan, choose colors and schedule repairs.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Proper Exterior Prep Looks Like',
      intro: 'Prep is most of the job, and the part that determines how long the finish lasts.',
      steps: [
        {
          title: 'Wash and treat mildew',
          desc: 'Siding is washed gently and treated where mildew shows, then allowed to dry fully before any scraping or priming.',
        },
        {
          title: 'Lead-safe scraping on older houses',
          desc: 'Houses built before 1978 may carry lead paint under later coats, so scraping uses containment, wet methods and clean-up that keeps chips off the ground and out of gardens.',
        },
        {
          title: 'Carpentry before paint',
          desc: 'Soft sills, split trim and failed caulk are repaired or replaced. Painting over rot only hides it for a season.',
        },
        {
          title: 'Spot prime bare wood',
          desc: 'Bare areas get an exterior primer matched to the substrate, not simply the finish coat.',
        },
        {
          title: 'Two coats of exterior finish',
          desc: 'Body, trim and accents are coated in an order that keeps lap marks off, with both coats given proper dry time.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will See in Newton',
      intro: 'Each substrate calls for different prep and different expectations.',
      columns: ['Siding', 'Typical finish concern', 'Prep priority'],
      rows: [
        ['Painted wood clapboard', 'Peeling at shaded joints, alligatoring', 'Scrape to sound paint, prime bare wood, caulk joints'],
        ['Cedar shingles', 'Weathering, mildew, uneven absorption', 'Wash, allow to dry, choose stain or paint to match'],
        ['Stucco', 'Hairline cracks and efflorescence', 'Patch cracks, clean salts, use breathable masonry coating'],
        ['Brick and trim', 'Spalling mortar, painted trim failure', 'Repoint where needed, paint trim separately'],
        ['Aluminum or vinyl', 'Chalking, fading', 'Wash, use paint formulated for the material'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Historic Districts and Your Color Choices',
      paragraphs: [
        'Newton has local historic districts, and the city has said exterior work on properties inside them can require review by the district’s commission. The city’s own pages we saw refer to Auburndale, Chestnut Hill, Newtonville and Newton Upper Falls as the districts. If your house sits in or near one, it is worth asking the city’s preservation planner whether your project is covered before you buy paint.',
        'We could not open the city’s review pages to confirm exactly how paint color is treated, and published sources were not consistent on it, so we are not going to state a rule. A short email to the city before work begins settles the question and avoids a dispute afterward.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Newton Exterior Painter',
      items: [
        'How will you handle lead-safe prep if my house was built before 1978?',
        'What is your plan for rotted trim and sills you find after scraping?',
        'How many coats are included, and what product type for body versus trim?',
        'How do you protect shrubs, garden beds and neighbors’ cars from scraping debris?',
        'What happens if rain interrupts a coat?',
        'Do I need to check with a historic district commission first?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does my Newton house have mildew on only one side?',
      a: 'Usually the shaded or damp side. North and east walls under trees stay wet longer, so mildew grows there. Washing, trimming back vegetation and improving airflow all help paint last.',
    },
    {
      q: 'Is it better to paint or stain old cedar shingles?',
      a: 'Both work, but the choice depends on the shingles’ condition and the look you want. Previously painted shingles generally need paint again; weathered unpainted ones take stain well. Either way, they need to be clean and dry before coating.',
    },
    {
      q: 'Can the exterior of my house be painted in November?',
      a: 'Cold nights and damp days make late fall risky, since most exterior paints need minimum temperatures to cure. Spring through early fall is the dependable window, with winter used for planning.',
    },
    {
      q: 'What should I do about peeling paint around my porch?',
      a: 'Look for a moisture source such as bad flashing or missing drip edges. Scraping and repainting without fixing the source tends to fail again in a season or two.',
    },
    {
      q: 'Will an exterior painting job damage my garden?',
      a: 'It should not if the crew protects plantings with drop cloths and cleans debris afterward. Ask about this up front, especially if your house has lead in older paint layers.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Newton',
      href: '/newton/interior-painting',
      note: 'The rooms inside the same older house.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product types and what holds up in freeze-thaw.',
    },
    {
      label: 'Lead paint in older homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Read before scraping a pre-1978 exterior.',
    },
    {
      label: 'Exterior painting in Natick',
      href: '/natick/exterior-painting',
      note: 'West of Newton along the Route 9 corridor, with a different housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos and your address through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'newton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Newton, MA: Refinish or Replace',
  description:
    'Cabinet refinishing for Newton MA kitchens from 1920s built-ins to 1990s oak: prep, finishes, door and box work, and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Newton, MA',
  lede:
    'Painted or stained, original or 1990s oak: how refinishing works for the kinds of kitchens Newton houses actually have.',
  intro: [
    'Kitchens in Newton span a wide range. Many homes from the 1920s and 1930s have small, closed-in kitchens with original wood cabinets that have been painted several times. Postwar capes and ranches often hold flat-panel boxes from a 1960s or 1970s update, and renovated houses from the 1980s and 1990s frequently have honey-oak cabinets that are structurally sound but visually dated.',
    'In most of those cases the boxes are the expensive, solid part of the kitchen, while the finish is what looks tired. Refinishing keeps the cabinetry and changes how it looks and wears. The right answer depends on the condition of the boxes, the layout you live with and what you want from the room, so this page lays out how to decide.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'From Greasy Doors to a Finished Kitchen',
      intro: 'Cabinets live next to the stove and sink, so the preparation is the whole story.',
      steps: [
        {
          title: 'Number, remove and label',
          desc: 'Doors, drawer fronts and hardware come off, each labeled by position so everything returns to the same opening.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Cooking residue is invisible but stops paint from bonding. Cleaning with a degreaser comes before any sanding.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, old hinge holes and damaged edges are filled and sanded flat. Open oak grain can be filled for a smoother painted look.',
        },
        {
          title: 'Scuff, prime and sand',
          desc: 'A bonding primer suited to the existing finish goes on, then is sanded smooth for the topcoats.',
        },
        {
          title: 'Topcoats with proper cure time',
          desc: 'Thin, even coats of a durable cabinet-grade enamel go on in a controlled space, then cure before hanging so they resist chipping.',
        },
        {
          title: 'Reinstall and adjust',
          desc: 'Doors are rehung, hinges aligned, hardware replaced or reused, and you walk through to check each opening.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Choice Usually Plays Out',
      intro: 'A general comparison, not a pricing guide; every kitchen is different.',
      columns: ['Option', 'Best when', 'Watch out for'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid, layout works, finish is dated or worn', 'Moisture-damaged or sagging boxes will not be fixed by paint'],
        ['Reface (new doors, existing boxes)', 'Door style is the main complaint', 'Needs matching boxes and a fresh look on exposed sides'],
        ['Replace', 'Layout needs to change or boxes are failing', 'Longer project, with walls, counters and floors often affected'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens From Different Newton Eras',
      paragraphs: [
        'Pre-war kitchens in Newtonville, Newton Corner and Newton Highlands often have tall, narrow cabinets with beaded-board or simple raised-panel doors. They have been painted repeatedly, so edges are rounded with buildup and the doors may be warped slightly. Stripping heavy buildup, or deciding to re-skin the doors with new panels, is the first decision.',
        'Mid-century kitchens in postwar houses often have flat-panel plywood or birch boxes and slab doors. Those are simple to refinish and take paint well, though old hardware holes usually need filling if new pulls will sit in different positions.',
        'Kitchens renovated in the 1980s and 1990s frequently carry oak. Oak’s open grain shows through paint unless filled, so owners choosing a smooth painted look should ask how grain is handled. Choosing a stain or glaze keeps the grain intentionally visible.',
        'Houses built before 1978 may have lead in layers of old paint. Cabinet refinishing involves sanding, so ask how that is handled, and how dust is contained, if your kitchen predates 1978.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Decide How Long a Refinish Lasts',
      items: [
        {
          title: 'The cooktop wall',
          text: 'Cabinets beside the range take grease and heat. Fully degreasing these doors and using a hard-curing finish keeps them from yellowing or chipping early.',
        },
        {
          title: 'Sink base and dishwasher edges',
          text: 'Moisture swells particleboard. Check for soft or bubbled bases before painting, since refinishing will not stop swelling.',
        },
        {
          title: 'Drawer fronts and handles',
          text: 'The most-touched surfaces need cure time before heavy use, so ask when drawers can be loaded.',
        },
        {
          title: 'Cabinet interiors',
          text: 'Painting exteriors only is common. If you want interiors done, say so up front since that changes the scope.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Cabinets Come Off the Wall',
      items: [
        'Are my boxes solid enough to refinish, or is there swelling or sagging?',
        'Will doors be sprayed in a controlled space or painted on site?',
        'How is oak grain handled if I want a smooth painted finish?',
        'How long until the cabinets are fully cured and ready for regular use?',
        'Will hardware be reused, or do I need to fill and drill new holes?',
        'How is dust contained in a house built before 1978?',
        'Is a lower-profile layout change worth discussing before I refinish?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Project in a Newton Year',
      items: [
        {
          title: 'Spring ventilation for fumes',
          text: 'Moderate humidity helps finishes cure; open windows can ventilate fumes.',
        },
        {
          title: 'Dehumidifying a summer kitchen',
          text: 'High humidity slows curing, so air conditioning or dehumidifying matters more.',
        },
        {
          title: 'Ready before Thanksgiving cooking',
          text: 'Good timing ahead of holiday cooking and hosting.',
        },
        {
          title: 'Cold-weather curing in a heated kitchen',
          text: 'Kitchen work is not weather-dependent, though cold slows curing in unheated spaces.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'How long will my kitchen be out of use during cabinet refinishing?',
      a: 'It depends on the number of doors and drawers, the finish system and cure time. Plan for a period without full kitchen use while doors are off and finishes harden, and ask the contractor for a schedule that fits your household.',
    },
    {
      q: 'Can 1990s honey oak cabinets in a Newton kitchen look modern after refinishing?',
      a: 'Often yes. Grain filling, proper priming and a durable enamel can change oak dramatically. The structure of the doors, such as heavy raised panels, still shows, so some owners also swap door styles.',
    },
    {
      q: 'Will painted cabinets chip?',
      a: 'Any painted surface can chip at edges and handles. A good bonding primer, a cabinet-grade enamel and proper cure time reduce it, and gentle use early on helps.',
    },
    {
      q: 'Are old cabinets from a prewar Newton house worth keeping?',
      a: 'Often, since old solid wood boxes can be sturdier than modern ones. The question is condition, layout and how the doors have aged, which an in-person look answers.',
    },
    {
      q: 'Is it possible to change cabinet hardware without drilling new holes?',
      a: 'Yes, if new pulls match existing hole spacing. Otherwise old holes are filled and re-drilled, which is a normal part of refinishing prep.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader comparison of costs and trade-offs.',
    },
    {
      label: 'Interior painting in Newton',
      href: '/newton/interior-painting',
      note: 'Walls and trim to match a refinished kitchen.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'Across the river, with a similar mix of older kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your kitchen and send photos.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'newton/commercial-painting',
  title: 'Commercial Painting in Newton, MA: Village Centers & Offices',
  description:
    'Commercial painting in Newton MA: storefronts in village centers, ground-floor retail with offices above, medical suites and scheduling around open hours.',
  h1: 'Commercial Painting for Newton Businesses',
  lede:
    'Storefronts, office suites and shared lobbies in Newton’s village centers, painted around the way your business actually operates.',
  intro: [
    'Newton’s commercial life is spread across its villages rather than concentrated in one downtown. The city’s own economic development materials describe a mix of village centers, commercial corridors, suburban malls and professional office parks. Newton Centre, Newtonville, Nonantum and West Newton are the larger village tiers, while Newton Highlands, Auburndale and Upper Falls have smaller business strips.',
    'Many of those buildings are older, multi-story and mixed-use, with retail or restaurants at street level and offices above. Painting in them means working around tenants, shared entries and customers, not an empty building. This page covers how that scheduling and prep usually works, and what a property or business owner should ask.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting in Village Centers With Retail Below and Offices Above',
      paragraphs: [
        'The city has pointed to the Union Street area of Newton Centre as an example of multi-story buildings with retail and food service on the ground floor and offices on the upper levels. That layout is common across Newton’s centers. A single paint project can touch a restaurant, a salon, a law office and a stairwell they all share.',
        'In that setting, coordination matters more than the paint. Entry lobbies and stair halls are used by every tenant, so they are best painted in defined phases with clear signage and wet-paint barriers. Tenant suites can be scheduled separately, each with its own start and finish.',
        'Exterior storefronts are a separate scope. Trim, signage boards and entry doors take weather and wear, and are often painted on a different calendar from interiors.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Kinds of Commercial Spaces in Newton',
      items: [
        {
          title: 'Ground-floor retail and restaurants',
          text: 'Customer-facing walls scuff and stain. Washable finishes, careful masking around fixtures and quick turnaround matter here.',
        },
        {
          title: 'Professional and medical offices',
          text: 'Suites above street level need low-odor products, quiet hours and phased work so patients and clients are not disturbed.',
        },
        {
          title: 'Shared lobbies and stairwells',
          text: 'High-traffic common areas need hard-wearing finishes and a plan for keeping entrances open.',
        },
        {
          title: 'Office parks and larger buildings',
          text: 'Large floorplates call for sequencing by zone and often for after-hours scheduling.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How Occupied-Space Work Is Sequenced',
      steps: [
        {
          title: 'Walk the space with the manager',
          desc: 'We note hours, deliveries, shared systems and areas that cannot be disrupted, then plan phases around them.',
        },
        {
          title: 'Set zones and access routes',
          desc: 'Work is divided into areas that can be closed off, with a route kept open for customers or staff.',
        },
        {
          title: 'Prep during the quietest hours',
          desc: 'Sanding, patching and masking happen when disruption is lowest, often early morning or evening.',
        },
        {
          title: 'Paint with the right product',
          desc: 'Low-odor, fast-recoat coatings are chosen for occupied buildings, and ventilation is planned in advance.',
        },
        {
          title: 'Reopen on schedule',
          desc: 'Each zone is walked through, touched up and handed back before the next begins.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Settle First',
      items: [
        'Which tenants need advance notice, and how many days before work reaches them?',
        'Can common areas be closed in phases, or must an entry remain open at all times?',
        'Is after-hours or weekend work allowed under the building rules or lease?',
        'Does any tenant have odor, allergy or medical sensitivity requirements?',
        'Which areas need washable or high-durability coatings?',
        'Who approves color changes in a leased space, tenant or landlord?',
        'Is any part of the building in a local historic district?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Inside Versus Outside Work on a Newton Storefront',
      columns: ['Factor', 'Interior', 'Exterior'],
      rows: [
        ['Main constraint', 'Occupied tenants and odor', 'Weather, temperature and sidewalks'],
        ['Typical schedule', 'Phased, often outside business hours', 'Daytime within a seasonal window'],
        ['Surface wear', 'Scuffs, grease, hand contact', 'UV, moisture, salt and freeze-thaw'],
        ['Planning need', 'Notice to tenants and access plans', 'Pedestrian protection and permits where required'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Time for a Newton Storefront',
      items: [
        {
          title: 'Quiet-season suite repainting',
          text: 'Good for interior projects before spring business picks up.',
        },
        {
          title: 'Storefront trim and door windows',
          text: 'Best window for exterior storefronts, with mild temperatures and dry stretches.',
        },
        {
          title: 'Long days for exterior, slow interior cure',
          text: 'Longer days help exterior schedules; interior humidity can slow drying.',
        },
        {
          title: 'Blackout weeks for retail',
          text: 'Retail owners usually avoid painting in the busiest weeks, so plan work well before.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Newton restaurant or shop stay open while it is being painted?',
      a: 'Often with phased work, low-odor products and clear barriers, though it depends on the space. Many owners choose closed days or after-hours work for the most disruptive stages.',
    },
    {
      q: 'Who is responsible for painting a leased commercial space?',
      a: 'It depends on the lease. Some leases require tenants to return space in original condition while others leave painting to the landlord, so check the terms and get approvals in writing.',
    },
    {
      q: 'Is low-VOC paint worth it for an office suite?',
      a: 'It helps with odor in occupied buildings, which tenants and clients notice quickly. Ask for products designed for occupied-space work and plan ventilation.',
    },
    {
      q: 'What finish works best for a busy restaurant dining room?',
      a: 'A washable satin or similar scrubbable finish near tables and walkways, with a more durable coating in kitchens and service areas. The commercial painting guide on our blog covers finish choices.',
    },
    {
      q: 'Do commercial buildings in a local historic district need approval for exterior paint?',
      a: 'Possibly. Newton has local historic districts, and exterior work on properties within them can require review. Confirm with the city before work starts.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and finish choices.',
    },
    {
      label: 'Exterior painting in Newton',
      href: '/newton/exterior-painting',
      note: 'Weather and prep concerns for building exteriors.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'A comparable urban market just across the Charles River.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about your space and operating hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const newtonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const newtonHub: LocalPage = {
  key: 'newton',
  title: 'Painters in Newton, MA: Thirteen Villages, Four Services',
  description:
    'Painting in Newton, MA across its 13 villages: interior, exterior, cabinet refinishing and commercial work, with local notes on housing age and moisture.',
  h1: 'Painting Contractors Serving Newton, Massachusetts',
  lede:
    'Newton is thirteen villages with older homes, shaded streets and busy village centers. Here is what painting looks like across them.',
  intro: [
    'Newton is not one neighborhood, it is thirteen: Auburndale, Chestnut Hill, Newton Centre, Newton Corner, Newton Highlands, Newton Lower Falls, Newton Upper Falls, Newtonville, Nonantum, Oak Hill, Thompsonville, Waban and West Newton. Each has its own street pattern and its own mix of homes, which is why a painting project in one part of the city can look quite different from one a mile away.',
    'The housing is old. Listing-site estimates put the citywide median build year around 1942, with Newton Corner and Newtonville nearer the 1920s. That means plaster walls, layered trim, wood siding and, in homes built before 1978, the possibility of lead in old paint. Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting for the city, and the pages linked below go into each one.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why Newton Houses Ask More of a Paint Job',
      paragraphs: [
        'A house that has stood for a hundred years has been painted many times, and each coat is still there. Thick buildup on trim, alligatored clapboard and rotted sill ends are common on older streets, so most work begins with scraping, repair and priming rather than rolling on color.',
        'Tree cover adds to it. Mature trees shade walls and drop leaves into gutters, which keeps siding damp and encourages mildew on north-facing sides. The Charles River, which borders much of the city, brings humidity to riverside streets and the old mill villages of Upper and Lower Falls.',
        'Inside, plaster behaves differently from drywall. It cracks along door headers with seasonal change and needs proper repair before any paint will look right.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, Four Sets of Newton Questions',
      items: [
        {
          title: 'Rooms, plaster and lead-aware prep',
          text: 'Plaster repair, wide trim and lead-safe prep for older houses. See the interior page for the room-by-room view.',
        },
        {
          title: 'Shaded walls and mildew outdoors',
          text: 'Mildew on shaded walls, cedar shingle and clapboard prep and the best months of the year to paint.',
        },
        {
          title: 'Older kitchens, refinish or replace',
          text: 'Kitchens from the 1920s through the 1990s, and when refinishing makes more sense than replacing.',
        },
        {
          title: 'Village storefronts and offices above retail',
          text: 'Village-center storefronts, offices above retail and occupied-space scheduling.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'A Village-by-Village Reading of Newton',
      intro: 'A few broad patterns, not a survey of every street. Check your own house.',
      columns: ['Area', 'What stands out', 'Painting angle'],
      rows: [
        ['Newton Corner and Newtonville', 'Estimated median build years in the 1920s', 'Plaster, heavy trim buildup, lead-aware prep'],
        ['Newton Highlands', 'Estimated median build year about 1939', 'Capes and early Colonials, mixed trim conditions'],
        ['Upper and Lower Falls', 'Charles River mill villages', 'Humidity and older mixed housing'],
        ['Newton Centre and West Newton', 'Larger village business centers', 'Storefront and office-above-retail projects'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Village Centers, Corridors and the Business Side of Newton',
      paragraphs: [
        'The city’s economic development pages group its commercial areas into tiers. Newton Centre, Newtonville, Nonantum and West Newton are the larger village centers, while Newton Highlands, Auburndale and Upper Falls are smaller. Beyond the villages there are commercial corridors, suburban malls and professional office parks.',
        'For a business owner, that means painting often happens in older multi-story buildings with shared entries, retail at street level and offices above. The commercial page covers how that work is phased around tenants and customers.',
        'For homeowners, the same villages often sit a few blocks from quiet residential streets with Colonials, Tudors, capes and two-family houses. Those streets are where most of the interior, exterior and cabinet projects come from.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Moving From Idea to Estimate',
      steps: [
        {
          title: 'Decide the scope',
          desc: 'Pick rooms, exterior sides, kitchen cabinets or a commercial space, and list any trouble spots you know about.',
        },
        {
          title: 'Send photos and details',
          desc: 'Use the online form on our site to describe the project and include your village and house age.',
        },
        {
          title: 'Review the written scope',
          desc: 'Look at what prep, product and number of coats are described for each area.',
        },
        {
          title: 'Schedule around your calendar',
          desc: 'Exterior work follows weather, interior work follows your household, and commercial work follows business hours.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Painter in Newton',
      items: [
        'Do you know the age of your house, and was it built before 1978?',
        'Is your property inside one of the city’s local historic districts?',
        'Which sides of the house stay damp, and why?',
        'Are there rotted spots that need carpentry before paint?',
        'Does the estimate describe prep, not just paint?',
        'Have you asked how lead-safe practices will be handled?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Newton Painting Calendar',
      items: [
        {
          title: 'Book the exterior early in spring',
          text: 'Start planning exterior work and book early; interiors can begin once the heat is off.',
        },
        {
          title: 'Shade-following and ventilation in July',
          text: 'Exterior work follows shade and watches humidity; interior jobs depend on ventilation.',
        },
        {
          title: 'The reliable September stretch',
          text: 'Often the best exterior conditions of the year, with stable temperatures.',
        },
        {
          title: 'Kitchens and rooms while the ground is frozen',
          text: 'Interior projects, cabinet refinishing and planning for spring exteriors.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting services are available in Newton?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local notes on what to expect.',
    },
    {
      q: 'How do I request an estimate for a Newton home?',
      a: 'Use the free estimate form on the site. Describe the project, mention your village and the approximate age of the house, and attach photos if you can.',
    },
    {
      q: 'Does the village I live in change how my house should be painted?',
      a: 'Sometimes. Housing age, tree cover and moisture vary across Newton’s villages, and those affect prep more than color choice does.',
    },
    {
      q: 'Is Newton in a historic district for painting?',
      a: 'Parts of it are. The city has local historic districts and exterior changes in them can require review, so check with the city before painting if you are unsure.',
    },
    {
      q: 'What is the best time of year to paint a Newton house exterior?',
      a: 'Late spring through early fall, when temperatures and dry surfaces support curing. Winter is better for planning and interior work.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Newton',
      href: '/newton/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Newton',
      href: '/newton/exterior-painting',
      note: 'Shaded walls, mildew and season windows.',
    },
    {
      label: 'Cabinet refinishing in Newton',
      href: '/newton/cabinet-refinishing',
      note: 'Refinish versus replace in older kitchens.',
    },
    {
      label: 'Commercial painting in Newton',
      href: '/newton/commercial-painting',
      note: 'Village-center storefronts and offices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to start.',
    },
  ],
};
