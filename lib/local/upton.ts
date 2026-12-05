import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * UPTON, MA: local content.
 *
 * Sources opened or searched for this town:
 *  - EPA Renovation, Repair and Painting Program page (epa.gov), opened
 *  - Massachusetts Historical Commission town survey report for Upton:
 *    two villages (Upton and West Upton) keeping mid-to-late 19th-century
 *    scale, plus intact vernacular farmhouses
 *  - Upton Center Historic District (National Register of Historic Places),
 *    which includes the Town Common
 *  - Upton State Forest, mass.gov: about 2,660 acres, mostly in Upton, with
 *    smaller parts in Hopkinton and Westborough
 * No local historic district with exterior paint review was confirmed, so no
 * such claim is made.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA’s RRP Rule requires that anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, with employees trained in lead-safe work practices.',
    'The page says the rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply when any part of the home is rented, when a childcare business runs in the home, or when a house is flipped for profit.',
    'A landlord or property manager of a pre-1978 rental must follow the rule when work disturbs paint.',
    'EPA lists Massachusetts among the states authorized to run their own program, so confirm the state’s requirements before an older-home project starts.',
  ],
};

const RRP_OUT: PermitFact = {
  authority: 'U.S. EPA RRP Program (exterior work)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The federal ban on lead-based paint for homes dates to 1978, so siding and trim painted earlier may hold lead in the lower coats.',
    'A contractor paid to scrape, sand or otherwise disturb that paint outside a pre-1978 house must hold the EPA certification and use trained workers.',
    'Childcare facilities and preschools built before 1978 are covered too, and only lead-safe certified renovation firms may renovate them.',
    'A homeowner’s own work on their own pre-1978 house is generally outside the rule, though renting out any part of it brings the rule back.',
  ],
};

export const uptonProfile: CityProfile = {
  slug: 'upton',
  county: 'Worcester County',
  zips: ['01568'],
  areas: ['Upton Center', 'West Upton'],
  housing:
    'Upton has two historic villages, Upton Center and West Upton, whose mid-to-late 19th-century scale is still visible, and the Massachusetts Historical Commission survey notes a good variety of vernacular farmhouses that remain intact. Around them sit colonials, ranches, contemporaries and newer construction from the 1970s onward, so a single street can mix a 19th-century frame house with a recent subdivision home.',
  ground:
    'Upton is a hilly, wooded town in Worcester County with a large block of state forest on its land. Tree cover keeps many north and east walls damp and mossy, and winters bring repeated freeze and thaw to wood siding, trim and porch parts.',
  landmarks: [
    'Upton Town Common (inside the Upton Center Historic District, listed on the National Register)',
    'Upton State Forest (about 2,660 acres, shared with Hopkinton and Westborough)',
  ],
  roads: ['Route 140', 'Route 135'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'upton/interior-painting',
  title: 'Interior Painting in Upton, MA: Farmhouse to New Build',
  description:
    'Interior painting for Upton, MA homes: plaster and trim in village farmhouses, drywall in newer builds, lead-safe prep, and how to plan the rooms.',
  h1: 'Interior Painting for Upton, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted to suit what your Upton house is made of, from plastered village farmhouses to recent drywall colonials.',
  intro: [
    'Few towns the size of Upton hold such different interiors under one zip code. Upton Center and West Upton still carry the scale of the 19th century, and the state’s survey of the town notes vernacular farmhouses that remain intact. Step into one of those and you meet old plaster, wide casings, painted floors and rooms that were never square. Drive a few minutes out and the same road may lead to a 1980s colonial or a contemporary with a two-story foyer.',
    'That spread is the whole story of interior painting here. The coat that looks fine in a new-build family room is wrong for a plastered parlor with a century of paint on its trim. This page walks through what each kind of Upton interior needs, what to ask before work starts, and how occupied rooms get handled.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Upton Wall: Plaster and Drywall',
      paragraphs: [
        'In a village or farmhouse interior the walls are often plaster over lath. Plaster develops hairline cracks as the house moves through the seasons, and old repairs show as patches that flash through a thin coat. Good prep means opening cracks that are loose, securing them, skim-coating where needed and priming the repairs so they do not telegraph through the finish.',
        'In the colonials and ranches built from the 1970s on, the walls are drywall. The common issues there are visible tape seams, nail pops from lumber drying out, and texture that no longer matches after patches. These are quicker to fix, but they still need sanding and spot priming. Skipping that step is why new paint on drywall sometimes looks blotchy under a window.',
        'Knowing which one you have before the estimate matters, because the prep hours are different and so is the sheen choice. A flat finish hides plaster waviness; a satin on the same wall shows every ripple.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When a House Predates 1978',
      intro:
        'A farmhouse or village home in Upton is likely old enough that its trim carries lead paint somewhere under newer coats. Here is what the federal rule says, from the EPA page.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Order for a Whole-House Repaint',
      intro: 'A sequence that keeps a lived-in Upton house usable while it is being painted.',
      steps: [
        {
          title: 'Walk the house and list the surfaces',
          desc: 'Plaster, drywall, beadboard, painted paneling and built-ins are noted room by room so each gets the right prep and primer.',
        },
        {
          title: 'Start with the least-used rooms',
          desc: 'Guest rooms and offices go first, so furniture from busier rooms has somewhere to be stacked.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces and leaves the trim for last, when dust has settled.',
        },
        {
          title: 'Kitchen and bathrooms near the end',
          desc: 'These rooms hold moisture, so they get the most careful prep and a washable finish, and they are the rooms you most want back quickly.',
        },
        {
          title: 'Final walk with a flashlight',
          desc: 'Raking light across a wall shows missed spots and roller marks that normal room light hides.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Upton Interior Problems Worth Fixing Before Paint',
      intro: 'Paint covers color, not defects. These are the things that tend to show up in older and wooded-lot homes.',
      items: [
        {
          title: 'Peeling trim in window sills',
          text: 'Sills collect condensation in a cold New England winter. Paint over it without drying and sanding and it lifts by the next season.',
        },
        {
          title: 'Stains from an old roof or pipe leak',
          text: 'A brown ring on a ceiling bleeds through ordinary paint. It needs a stain-blocking primer, and the source of the leak needs to be confirmed as fixed first.',
        },
        {
          title: 'Ceiling cracks that return',
          text: 'Cracks at corners in older homes usually move with the season. A flexible filler holds longer than a hard patching compound.',
        },
        {
          title: 'Damp lower-level walls',
          text: 'Wooded, hilly lots can hold moisture. Masonry paint will not fix a wall that is actively wet, so the cause comes first.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices by Room in an Upton Home',
      columns: ['Room', 'Sheen that suits', 'Why'],
      rows: [
        ['Plastered living room or parlor', 'Flat or matte', 'Softens the waves and old repair marks that plaster carries.'],
        ['Drywall family room', 'Eggshell', 'Wipes clean enough for kids and shows fewer seams than a glossier coat.'],
        ['Kitchen and bath', 'Satin', 'Resists splashes and steam and can be scrubbed.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Hard film for hands and shoes, and it sharpens the line against the wall.'],
        ['Ceilings', 'Flat', 'Hides roller marks and light imperfections overhead.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Say Yes to an Upton Interior Estimate',
      items: [
        'Did the estimator look at the walls up close, or only measure the rooms?',
        'Is your house built before 1978, and was lead-safe work discussed?',
        'Who moves furniture, and who covers floors and fixtures?',
        'How many coats are planned, and is a primer included on repairs and bare wood?',
        'How will the work be scheduled around your family, pets or a home office?',
        'What gets painted in the doorways, closets and inside window frames?',
        'How is the cleanup handled at the end of each day?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Upton farmhouse has plaster walls with old cracks. Can they be painted over?',
      a: 'They can, but filling and priming come first. Loose cracks are opened and secured, repairs are feathered out, and a primer goes on the patches so they do not show through. Painting directly over open cracks usually brings them back within a season.',
    },
    {
      q: 'Does lead paint affect how an older Upton home gets painted inside?',
      a: 'For a house built before 1978 it can. Paid work that disturbs painted surfaces falls under the EPA lead-safe rule, which calls for certified firms and trained workers. Ask any painter whether they follow it before sanding begins.',
    },
    {
      q: 'Can you paint around a home office in a working household?',
      a: 'Painters commonly work room by room, so one space stays usable while another is done. Tell the estimator about calls, school schedules and pets so the order of rooms fits your week.',
    },
    {
      q: 'How do I pick a finish for kitchen walls that get splashed?',
      a: 'Satin is the usual answer because it can be wiped and scrubbed. Eggshell works if the kitchen is mostly dry. Avoid flat finishes near the stove and sink, where grease marks are hard to remove.',
    },
    {
      q: 'Why does fresh paint look uneven near my windows?',
      a: 'Side light from a window rakes across the wall and exposes patches, roller lap marks and texture differences. Spot priming the repairs and rolling wall sections in one pass without stopping reduces it.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Upton',
      href: '/upton/exterior-painting',
      note: 'The outside of the same house, with its own prep and season rules.',
    },
    {
      label: 'Cabinet refinishing in Upton',
      href: '/upton/cabinet-refinishing',
      note: 'If the kitchen is next, cabinets are worth planning along with the walls.',
    },
    {
      label: 'Interior painting in Grafton',
      href: '/grafton/interior-painting',
      note: 'The neighboring town, with its own mix of older and newer homes.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what older paint can hide.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'upton/exterior-painting',
  title: 'Exterior Painting in Upton, MA: Wooded Lots, Old Siding',
  description:
    'Exterior house painting in Upton, MA: damp shaded walls, freeze-thaw on clapboards, lead-safe scraping on old farmhouses, and the best seasons to paint.',
  h1: 'Exterior House Painting in Upton, MA',
  lede:
    'Siding, trim and porches painted for a hilly, tree-covered town where shade and winter cycles decide how long a coat lasts.',
  intro: [
    'Upton is a wooded, hilly town with a large state forest on its land, and trees are what shape paint life here. Walls that never see the afternoon sun stay damp, grow mildew and shed paint sooner than a sunny south elevation. Add the freeze and thaw that moves through wood siding every winter and you get peeling that follows the shade line around the house.',
    'The houses vary as much as the lots. Upton Center and West Upton keep their 19th-century village scale, there are intact vernacular farmhouses, and newer colonials and contemporaries sit on larger lots. Each has different siding, different trim and different odds of lead underneath. This page covers how to read your own exterior and plan around it.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why the North Wall Fails First on a Wooded Upton Lot',
      paragraphs: [
        'Walk around any treed property and compare the elevations. The sunny side often looks acceptable while the north and east walls, close to trees and slow to dry, are green at the base and chalky above. Moisture sits in the paint film, the film loses its grip, and sheets begin to lift near the bottom courses first.',
        'Prep for those walls is washing, scraping loose paint, spot priming bare wood and, where mildew has taken hold, treating it before anything goes on. Painting over a damp or green surface just seals the problem under a new coat.',
        'Trimming back branches that touch the house is part of the fix. Air movement and a few hours of direct sun a day will do more for a coat than a more expensive can of paint.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Exterior Paint Goes On in Worcester County',
      items: [
        {
          title: 'Once the ground firms up',
          text: 'Once nights stay above the minimum on the can and the wood has dried from mud season, painting can begin. Pollen and rain still interrupt.',
        },
        {
          title: 'Midsummer stretch',
          text: 'The most dependable stretch. Heat is a factor on south walls, where painters follow the shade around the house to avoid drying that is too fast.',
        },
        {
          title: 'Crisp dry Septembers',
          text: 'Dry air and mild days suit paint well. Dew on cool mornings delays the start, so work begins later in the day.',
        },
        {
          title: 'Bitter January stretch',
          text: 'Not a painting season outdoors. It is the time to book, pick colors and plan carpentry for spring.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Upton and How They Paint',
      intro: 'Match the prep and product to what is actually on the wall.',
      columns: ['Siding', 'Typical house', 'What it needs'],
      rows: [
        ['Wood clapboard', 'Village homes and farmhouses', 'Scraping, sanding, priming of bare spots, and caulking of joints that stay flexible.'],
        ['Cedar shingles', 'Capes and some contemporaries', 'Cleaning and a coating that allows the wood to breathe.'],
        ['Vinyl', 'Many newer colonials', 'Usually left alone; painting needs a suitable product and a light color.'],
        ['Fiber-cement or composite', 'Recent construction', 'Washing, spot priming at cut edges and a quality topcoat.'],
        ['Trim and fascia boards', 'Every house', 'The most failure-prone part; rot is repaired before paint.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint: What the EPA Rule Says',
      intro:
        'On an older Upton farmhouse, scraping and sanding exterior paint can release lead dust into the yard. The rule below applies to paid work on homes built before 1978.',
      permit: RRP_OUT,
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Repaint Moves Around Your House',
      steps: [
        {
          title: 'Inspect each wall in daylight',
          desc: 'Find rot, loose caulk, failed paint and mildew, and note which elevations are worst.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Dirt and chalk are removed so the primer bonds. Surfaces must dry before the next step.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off and small wood repairs are made. Larger rot is flagged for carpentry.',
        },
        {
          title: 'Prime bare areas and caulk',
          desc: 'Bare wood is primed the same day it is exposed, and joints are sealed with a flexible caulk.',
        },
        {
          title: 'Topcoat in the right order',
          desc: 'Siding first, then trim, then doors and porch parts, with the work following the weather and shade.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Upton Exterior Details That Get Missed',
      items: [
        {
          title: 'Sills where water sits',
          text: 'Water sits on sills. Ask that sills are sanded, primed and sloped paint-side so water runs off.',
        },
        {
          title: 'Porch decking and stair treads',
          text: 'Foot traffic and snow melt wear these first. A floor-grade coating is a different product from wall paint.',
        },
        {
          title: 'Foundation and sill plate area',
          text: 'Wood close to soil stays wet. Gaps are sealed and the paint line kept clear of the ground.',
        },
        {
          title: 'Garage doors and shutters',
          text: 'Often left until last or skipped. They are visible from the road and take weather hard.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Why is paint peeling on only one side of my Upton house?',
      a: 'Usually moisture. Shaded or tree-covered walls dry slowly, and trapped water pushes paint off from behind. Fix the damp source and prep thoroughly, or the peeling returns.',
    },
    {
      q: 'Can my vinyl siding be painted?',
      a: 'It can, with a product made for vinyl and a color not much darker than the original, since dark paint absorbs heat and can warp panels. Many owners choose to wash vinyl rather than paint it.',
    },
    {
      q: 'Does a house near Upton State Forest need different paint?',
      a: 'Not a different type, but more attention to mildew and moisture. Tree-covered lots stay damp, so washing, mildew treatment and good prep matter more than the brand on the can.',
    },
    {
      q: 'What temperature is too cold for exterior painting?',
      a: 'Every product lists a minimum surface and air temperature on its label, and it also depends on dew and rain in the next day. Painters watch the forecast, not just the thermometer.',
    },
    {
      q: 'How do I know if rot is behind my trim?',
      a: 'Press a screwdriver tip into the wood. If it sinks in or the wood feels spongy, the board needs replacing before painting. Paint will not stop rot that has already started.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Upton',
      href: '/upton/interior-painting',
      note: 'Plaster, drywall and trim inside the same houses.',
    },
    {
      label: 'Painting in Upton: overview',
      href: '/upton',
      note: 'All four services in one place.',
    },
    {
      label: 'Exterior painting in Grafton',
      href: '/grafton/exterior-painting',
      note: 'The neighboring town to the north.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product choices for freeze-thaw and humidity.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'upton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Upton, MA: Kitchens by Era',
  description:
    'Cabinet refinishing in Upton, MA: farmhouse built-ins, 1970s oak, newer builder-grade boxes, how refinish compares with replacement, and what to ask.',
  h1: 'Kitchen Cabinet Refinishing in Upton, MA',
  lede:
    'Painted and refinished cabinets for Upton kitchens, whether the boxes are old farmhouse built-ins or builder-grade oak from a later subdivision.',
  intro: [
    'Kitchens in Upton do not share a single era. A village farmhouse may hold cabinets that were added in pieces over decades, with doors that no longer match. A colonial or ranch from the 1970s onward more often has a run of stained oak or maple that has darkened and worn near the stove and sink. Newer homes bring the opposite complaint: sound boxes in a color the owners never chose.',
    'In most of these cases the cabinet boxes are solid and the finish is what has failed. Refinishing keeps the layout you already have and changes only what you see. This page covers how kitchens in different Upton houses differ, when refinishing makes sense, and the questions that separate careful work from a quick spray.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Plain Comparison for an Upton Kitchen',
      columns: ['Question', 'Refinish', 'Replace'],
      rows: [
        ['Layout', 'Stays as it is.', 'Can be redesigned, with plumbing and electrical changes.'],
        ['Mess in the house', 'Doors come off and are worked off site or in a protected area.', 'Demolition, dust and open walls for a stretch.'],
        ['Condition of boxes', 'Needs sound frames and drawers.', 'Right when boxes are swollen, sagging or water-damaged.'],
        ['Look', 'Color and sheen change; door style stays.', 'New doors, new style, new hardware layout.'],
        ['Kitchen downtime', 'Usually shorter, with the sink and range kept in use.', 'Longer, often without a working kitchen.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Farmhouse Built-Ins and Mixed-Era Kitchens',
      paragraphs: [
        'Older Upton houses often have kitchens that grew room by room. One wall of cabinets may be pine from the middle of the last century, another a later addition in plywood and laminate. They can be unified with a single color, but the wood species behave differently under paint, and knots and grain in softwood can show through if the primer is thin.',
        'Layered old paint is the other issue. If the house predates 1978, earlier coats can contain lead, and sanding doors creates dust. That is a good reason to ask any painter how they will handle the sanding before they start.',
        'Hardware holes are a practical detail in these kitchens. Moving to larger pulls leaves old holes that need filling, and filling them properly takes more care than most owners expect.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Cabinet Finish From Bare Door to Hung',
      intro: 'A proper job is mostly work you never see once the finish is on.',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Every door and drawer front is numbered so it returns to its own opening, and hinges stay with their door.',
        },
        {
          title: 'Degrease, then scuff',
          desc: 'Cooking grease sits on the finish near the range. If it is not removed, the new coat will not bond.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, old hardware holes and open grain are filled and sanded flat.',
        },
        {
          title: 'Bonding primer',
          desc: 'A primer made for slick or stained surfaces locks the new finish onto the old one.',
        },
        {
          title: 'Sprayed or finely rolled coats',
          desc: 'Thin, even coats with light sanding between give a smooth film that wears better than one thick coat.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors are rehung only after the finish has hardened enough to resist marking, then aligned.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Upton Cabinets Show After Years of Use',
      items: [
        {
          title: 'Worn spots at handles and under the sink',
          text: 'Hands and moisture break down the original finish first. These areas need extra sanding and a harder topcoat.',
        },
        {
          title: 'Yellowed or darkened oak',
          text: 'Older clear coats amber over time. Paint solves it, but open oak grain stays visible unless it is filled.',
        },
        {
          title: 'Lifting foil on newer doors',
          text: 'These surfaces are hard to refinish well. If the foil is lifting, replacement of those doors may be the honest answer.',
        },
        {
          title: 'Doors hanging out of line',
          text: 'Hinges loosen with age. Adjusting or replacing them is part of getting the finished look right.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Anyone Quoting Your Upton Cabinets',
      items: [
        'Are doors and drawers removed and finished off the boxes, or sprayed in place?',
        'What primer is used on glossy or previously stained wood?',
        'How is the kitchen protected from overspray and dust?',
        'How long before doors can be rehung, and when can I load the shelves?',
        'Is the interior of the boxes included, or only the fronts?',
        'What is the plan if a door is too damaged to refinish?',
        'If the house is older than 1978, how is sanding dust controlled?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around the Calendar',
      items: [
        {
          title: 'Before the November crowds arrive',
          text: 'Many households want the kitchen done before gatherings. Plan early, because that is when schedules fill.',
        },
        {
          title: 'Cold, dry winter weeks',
          text: 'Closed windows mean a heated space for curing, which suits finishes. Dry indoor air helps hardening.',
        },
        {
          title: 'Sticky July and August air',
          text: 'High humidity slows curing of some finishes. Running a dehumidifier during the job helps.',
        },
        {
          title: 'Pre-patio season',
          text: 'A natural time to do kitchens before outdoor projects start. Open windows are fine once spraying is finished.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1970s oak cabinets in my Upton colonial be painted smoothly?',
      a: 'Yes, but oak has an open grain that shows through paint as texture. If you want a smooth look, the grain is filled before priming. Some owners like the texture and skip that step.',
    },
    {
      q: 'Is refinishing really cheaper than new cabinets?',
      a: 'It is usually less costly when the boxes are in good shape, because you keep the layout and skip demolition and installation. Get both options quoted for your actual kitchen.',
    },
    {
      q: 'What decides whether a painted cabinet finish holds up for years?',
      a: 'That depends on prep, the coating used, and daily wear. Careful degreasing, bonding primer and proper curing are the biggest factors, and handles and sink fronts wear first.',
    },
    {
      q: 'Can cabinet doors be changed to a different style while refinishing?',
      a: 'Refinishing keeps the door profile you have. If you want a different style, new doors can be ordered for the existing boxes and then finished to match.',
    },
    {
      q: 'What do I do with my dishes while the boxes are being worked on?',
      a: 'Contents need to come out of any box being worked on, and shelves are kept clear until the finish cures. Plan a temporary place for dishes and food.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Upton',
      href: '/upton/interior-painting',
      note: 'Walls and trim in the same kitchen, done to match.',
    },
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison for deciding.',
    },
    {
      label: 'Cabinet refinishing in Westborough',
      href: '/westborough/cabinet-refinishing',
      note: 'Nearby town to the north-east.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send your kitchen details through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'upton/commercial-painting',
  title: 'Commercial Painting in Upton, MA: Shops and Offices',
  description:
    'Commercial painting for Upton, MA businesses: village storefronts, offices and industrial space, after-hours scheduling, and what to specify in a scope.',
  h1: 'Commercial Painting for Upton, MA Businesses',
  lede:
    'Storefronts, offices and work spaces painted around the hours your doors are open, from village-center buildings to larger sites along Upton’s main roads.',
  intro: [
    'A commercial property in Upton is usually either a village building or a standalone site on a main road. Upton Center and West Upton keep their 19th-century scale, so some businesses occupy older buildings with wood siding, tall windows and shopfronts that face the sidewalk. Others sit along Route 140 or Route 135 in newer, simpler structures.',
    'Painting these properties is mostly a scheduling problem. Customers should still be able to get in, staff should still be able to work, and fumes and dust should not follow either. This page covers how work is planned in occupied space, what differs between building types, and what to put in writing before a job starts.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'What a Written Scope for an Upton Business Should Say',
      items: [
        'Exactly which rooms, walls, ceilings and trim are included, and which are not.',
        'Working hours, and whether work happens before opening, after closing or on a weekend.',
        'How areas are closed off, and how customers are routed past the work.',
        'Coating systems for each surface: drywall, metal, masonry, wood or floors.',
        'Who moves furniture, shelving and stock, and who puts it back.',
        'Odor control and ventilation plan for occupied space.',
        'How and when the area is cleaned and handed back each day.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Village Storefronts and Older Commercial Buildings',
      paragraphs: [
        'Older buildings around Upton Center and West Upton may have clapboard fronts, wood trim and storefront windows that have been repainted many times. Exterior work there follows the same prep rules as a house: scraping, priming and caulking, plus attention to trim at street level, where road salt and sidewalk snow do the most damage.',
        'Inside, these buildings have plaster, uneven walls and old ceilings, and some may have been built before 1978. Paid work that disturbs paint in certain pre-1978 spaces can fall under EPA lead-safe rules, so a building’s age is the first question to settle.',
        'Color matters more on a street front than anywhere else. A storefront is seen by every passing driver, so a sample board on the actual wall in morning and afternoon light is worth the extra day.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping an Upton Shop Open Through the Job',
      intro: 'A sequence that keeps the doors open.',
      steps: [
        {
          title: 'Walk the space at its busiest and quietest',
          desc: 'Seeing the place in use shows where customers and staff actually move, which decides what gets blocked off.',
        },
        {
          title: 'Choose low-odor products where people stay',
          desc: 'Waterborne coatings with low odor suit offices, waiting rooms and food-adjacent spaces.',
        },
        {
          title: 'Section the work',
          desc: 'One zone is finished and reopened before the next begins, so the whole space is never down at once.',
        },
        {
          title: 'Protect stock, equipment and floors',
          desc: 'Fixtures are covered or moved and dust is contained with barriers and cleanup at the end of each shift.',
        },
        {
          title: 'Inspect with the owner before sign-off',
          desc: 'A walk-through with a punch list ensures touch-ups happen before the crew leaves.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types an Upton Painter Is Asked About',
      columns: ['Building', 'Main concern', 'Typical approach'],
      rows: [
        ['Village storefront', 'Visible street face and old wood', 'Careful prep, durable exterior coating, careful color match.'],
        ['Small office', 'Quiet, clean work during business', 'After-hours or sectioned painting with low-odor products.'],
        ['Warehouse or shop', 'Large areas, metal and block walls', 'Appropriate primers for metal and masonry, with lifts or ladders as needed.'],
        ['Restaurant or café', 'Grease, steam and a strict closing time', 'Washable finishes and short overnight windows.'],
        ['Multi-tenant building', 'Shared halls and different tenant needs', 'Scheduled by area with notice to every tenant.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Surprises on Upton Commercial Jobs',
      items: [
        {
          title: 'Moisture in older masonry basements',
          text: 'Block and stone walls can weep. Paint peels off damp masonry, so the cause is found first.',
        },
        {
          title: 'Metal doors and railings with rust',
          text: 'Rust must be removed or converted before painting, or it returns through the coat.',
        },
        {
          title: 'High ceilings and stairwells',
          text: 'Access equipment and safe setup add planning time that should be in the scope.',
        },
        {
          title: 'Landlord and tenant responsibilities',
          text: 'Who pays for what is often unclear. Settle it, and the colors allowed, before work is ordered.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Commercial Painting Fits an Upton Year',
      items: [
        {
          title: 'February and March slow weeks',
          text: 'Interior work suits slow periods for many businesses, and the schedule is easier to arrange.',
        },
        {
          title: 'Late spring and summer',
          text: 'The window for storefront and building exteriors, once surfaces are dry and nights are warm.',
        },
        {
          title: 'Pre-frost exterior touch-ups',
          text: 'Good for exterior touch-ups before winter, with a short margin before cold sets in.',
        },
        {
          title: 'Around year-end closures',
          text: 'Some businesses slow down and welcome work then. Others peak and cannot. Ask which applies.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can an Upton shop stay open while it is being painted?',
      a: 'Often, with planning. Work is split into zones, low-odor products are chosen, and noisy or messy tasks are moved to hours when customers are not present.',
    },
    {
      q: 'Should the exterior of my village building be painted before the interior?',
      a: 'Not necessarily. Exterior work depends on weather and season, while interior work can be done any time. Many owners do the exterior in warm months and the inside in a slow season.',
    },
    {
      q: 'What kind of paint is used on commercial metal doors and frames?',
      a: 'A primer suited to metal, followed by a durable enamel or similar coating. Rust is dealt with first, since painting over it only hides it briefly.',
    },
    {
      q: 'Do I need a lead test before painting an older commercial building?',
      a: 'It depends on age and use. Buildings from before 1978 and spaces where children are present can fall under EPA lead-safe rules. Ask the painter to explain how the rules apply to your property.',
    },
    {
      q: 'How do I compare quotes from different commercial painters?',
      a: 'Compare the written scope, not just the total. Look at coats, products, surface prep, working hours, protection of your property and who handles cleanup.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Upton',
      href: '/upton/interior-painting',
      note: 'The same prep principles apply to offices with plaster walls.',
    },
    {
      label: 'Commercial painting in Westborough',
      href: '/westborough/commercial-painting',
      note: 'A larger commercial market nearby.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scope guidance.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Describe your building and hours in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const uptonHub: LocalPage = {
  key: 'upton',
  title: 'Painting Contractor in Upton, MA | Mass Painters Pro',
  description:
    'Interior, exterior, cabinet and commercial painting in Upton, MA. How the town’s villages, farmhouses and wooded lots shape each painting project.',
  h1: 'Painting in Upton, Massachusetts',
  lede:
    'A guide to painting in a town of two historic villages, intact farmhouses and wooded newer neighborhoods, with all four services in one place.',
  intro: [
    'Upton sits in Worcester County with a village at its center, another at West Upton and a large state forest taking up a good share of the land. That mix means painting here is rarely one-size-fits-all. A 19th-century frame house near the Common, a 1980s colonial on a wooded road and a recent build in a newer neighborhood each need a different plan.',
    'Mass Painters Pro serves Massachusetts and offers interior painting, exterior painting, cabinet refinishing and commercial painting. Requests for a free estimate go through the online form. Below is how each service is shaped by Upton’s houses, with links to the full page for each.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Upton Angles',
      items: [
        {
          title: 'Lath-and-plaster to taped drywall',
          text: 'Plaster in old village homes, drywall in later ones, and trim that may carry old paint. See the interior page for prep and finish choices.',
        },
        {
          title: 'Clapboards, fascia and porch rails',
          text: 'Shaded, damp walls under tree cover and freeze-thaw on wood siding drive exterior planning. See the exterior page.',
        },
        {
          title: 'Kitchen fronts and frames',
          text: 'Cabinets from farmhouse built-ins to later oak can often be refinished rather than replaced. See the cabinet page.',
        },
        {
          title: 'The business',
          text: 'Village storefronts, offices and larger sites along the main routes call for sectioned scheduling. See the commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Upton Through Its Housing',
      paragraphs: [
        'The Massachusetts Historical Commission’s survey of Upton describes two villages that still hold their mid-to-late 19th-century character, with a good variety of vernacular farmhouses intact. Those are the houses where old paint, plaster and wood siding set the terms of any project.',
        'Beyond the villages, much of the housing is later: colonials, ranches and contemporaries from the 1970s forward, plus newer construction. Their walls are drywall, their siding is often vinyl or composite, and their questions are more about color and finish than repair.',
        'Most Upton homeowners own something between those two poles, and the first step is knowing which materials you actually have.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning a Painting Year Around Upton’s Weather',
      items: [
        {
          title: 'Thaw weeks through May',
          text: 'Walls are still drying. Inspect, book and handle interior work.',
        },
        {
          title: 'June through September',
          text: 'The core exterior window, with shade-following sequencing on wooded lots.',
        },
        {
          title: 'Mid-fall window',
          text: 'A last good stretch for exterior touch-ups before cold nights.',
        },
        {
          title: 'Dead-of-winter planning',
          text: 'Interiors and cabinets, and planning exteriors for spring.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why the Age of an Upton House Comes First',
      paragraphs: [
        'Before color or sheen, the question that shapes an Upton project is how old the house is. A farmhouse or village home may have many layers of paint, some of them from decades when lead pigments were common. A newer colonial or contemporary almost certainly does not.',
        'That difference changes sanding, containment and cleanup, and it is why the interior and exterior pages each explain the lead-safe rule in their own context. Raise your house’s age at the first conversation with any painter.',
        'The town’s growth since the 1970s also means a street can hold both kinds of house side by side, so do not assume a neighbor’s project looks like yours.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Every Upton Homeowner Can Ask Any Painter',
      items: [
        'What is my house made of, and how does that change the prep?',
        'Is my home old enough that lead-safe work practices apply?',
        'Which walls get the most moisture, and how will that be handled?',
        'What is included in the written scope, and what is not?',
        'How will the work be scheduled around my household or business?',
        'How are surfaces protected, and how is the site cleaned up?',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Request to Finished Walls in Upton',
      steps: [
        {
          title: 'Send the request',
          desc: 'Use the free estimate form with your address, type of project and any photos.',
        },
        {
          title: 'Site visit and scope',
          desc: 'Surfaces are looked at in person and the work is described in writing.',
        },
        {
          title: 'Schedule and prep',
          desc: 'A start date is set around weather for exteriors or your routine for interiors, and prep begins.',
        },
        {
          title: 'Painting and walk-through',
          desc: 'Coats go on in order and the final walk-through lists any touch-ups.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available for homes in Upton?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Upton, with notes on the housing and conditions that affect it.',
    },
    {
      q: 'How do I ask for an estimate for a house in Upton?',
      a: 'Fill in the free estimate form on the website. Include your address, what you want painted and any photos, and the request goes to the team.',
    },
    {
      q: 'Is Upton State Forest a reason to paint differently?',
      a: 'Not directly, but heavy tree cover near the forest and across much of town keeps walls damp. That is why washing, mildew treatment and prep carry so much weight on Upton exteriors.',
    },
    {
      q: 'Does the National Register listing of Upton Center limit what I can paint?',
      a: 'A National Register listing alone is honorary and does not by itself restrict private exterior work. Check with the town for any local rule that may apply to your property.',
    },
    {
      q: 'Can one project cover both inside and outside my Upton home?',
      a: 'It can be planned together, though interior and exterior work follow different calendars. Exterior depends on weather, while interiors can be scheduled whenever suits the household.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Upton',
      href: '/upton/interior-painting',
      note: 'Plaster, drywall and trim.',
    },
    {
      label: 'Exterior painting in Upton',
      href: '/upton/exterior-painting',
      note: 'Siding, shade and season windows.',
    },
    {
      label: 'Cabinet refinishing in Upton',
      href: '/upton/cabinet-refinishing',
      note: 'Refinish versus replace.',
    },
    {
      label: 'Commercial painting in Upton',
      href: '/upton/commercial-painting',
      note: 'Storefronts and offices.',
    },
    {
      label: 'Painting in Shrewsbury',
      href: '/shrewsbury',
      note: 'A larger neighboring city.',
    },
  ],
};

export const uptonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
