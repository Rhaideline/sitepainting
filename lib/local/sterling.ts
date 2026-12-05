import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * STERLING, MA.
 *
 * Sources opened: Wikipedia "Sterling, Massachusetts" (ZIP 01564, routes, Lake
 * Waushacum, Sholan Park, Conant Public Library, Sterling Fair, Davis Farmland,
 * I-190 splitting the town); EPA RRP program page (epa.gov). Town site and
 * mass.gov pages were not reachable, so no town-specific permit rule is claimed.
 * The Wachusett Reservoir watershed share (about 56% of town) comes from a
 * search summary of the town's own material.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The EPA RRP Rule applies to paid work that disturbs paint in housing and child-occupied facilities built before 1978.',
    'Firms doing that work must be certified in lead-safe work practices, and this includes sole proprietorships.',
    'The rule does not apply to homeowners doing their own work in their own pre-1978 home, but it does apply if any part of the home is rented, used as a childcare center, or being flipped for profit.',
    'Massachusetts is one of the states authorized to run its own RRP program, so state rules sit alongside the federal ones.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'EPA RRP Program (epa.gov)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov RRP program page',
  rules: [
    'Anyone paid to disturb paint in a home built before 1978 falls under EPA’s lead-safe work rule, and the same goes for child-occupied facilities.',
    'Every firm doing that work needs certification, even a one-person business.',
    'An owner working on their own house is outside the rule, unless the property is partly rented, houses a childcare center or is a flip.',
    'Massachusetts runs its own authorized version of the program.',
  ],
};

export const sterlingProfile: CityProfile = {
  slug: 'sterling',
  county: 'Worcester County',
  zips: ['01564'],
  areas: ['Sterling Center (Town Common)', 'Lake Waushacum area', 'Chocksett (historic name of the area)'],
  housing:
    'Sterling was first settled in 1720 and incorporated in 1781, after serving as the Second Parish of Lancaster, so the town holds genuine antique farmhouses on its oldest roads, named for early families such as Beman, Sawyer, Houghton and Osgood. Alongside them sit the Colonials and ranches that make up most of the town, with the typical house dating from roughly the 1960s to the 1980s.',
  ground:
    'About 56% of Sterling lies inside the Wachusett Reservoir watershed, overseen by the state Department of Conservation and Recreation. Interstate 190 cuts the town in half, and the elevation at the center is about 502 feet. Hilltop farms sit in open wind, while homes around Lake Waushacum and low ground sit in damp air for long stretches.',
  landmarks: [
    'Sterling Town Common',
    'Conant Public Library (building dedicated 1886)',
    'Old Town Hall',
    'Lake Waushacum and Sholan Park',
    'Wachusett Reservoir (shared border with Boylston)',
    'Sterling Fair (September)',
    'Davis Farmland',
    'Sterling Spur of the Mass Central Rail Trail',
    'Sterling Camp Meeting Grounds (former Methodist camp)',
    'Sterling Community Theatre',
  ],
  roads: ['I-190', 'Route 12 (Worcester Road)', 'Route 62', 'Route 140', 'Route 110'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'sterling/interior-painting',
  title: 'Interior Painting in Sterling, MA: Farmhouses & Ranches',
  description:
    'Interior painting for Sterling MA homes: old farmhouse plaster and trim, 1960s-80s Colonials and ranches, lead-safe prep and a free online estimate.',
  h1: 'Interior Painting for Sterling, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim in homes that range from a 1700s farmhouse near the Common to a ranch off Route 62.',
  intro: [
    'Few Massachusetts towns put such different houses on the same road. Sterling was settled in 1720 and incorporated in 1781, and its oldest roads still carry the names of families like Beman, Sawyer, Houghton and Osgood. Some of the houses along them are real antiques, with wide floorboards, plaster walls that have been repainted for generations and trim with a dozen coats on it. A few miles away are the Colonials and ranches that make up most of the town, with a typical build date somewhere between the 1960s and the 1980s.',
    'That spread decides how an interior job should go. A farmhouse needs surface repair and a careful look at what is under the paint before anything new goes on. A ranch usually needs dull drywall, tired trim and a better color plan. This page walks through what each situation involves, what to ask a painter, and how Mass Painters Pro approaches interior work in town. You can request a free estimate through the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Inside a House That Was Standing in 1781',
      paragraphs: [
        'In an antique Sterling farmhouse the walls are often plaster over lath, and plaster is rarely flat. It has hairline cracks that follow the framing, patched areas from old wiring work and soft spots near chimneys. Painting over that without repair simply telegraphs every flaw in raking light. Good prep means scraping loose paint, patching with the right material, sanding feather edges and priming the patches so they do not flash through the finish coat.',
        'Trim is the other half. Window casings, chair rails and door panels in old houses have collected layers of oil-based paint, and those layers hide the profile of the molding. Heavy buildup is worth stripping back on one or two key rooms, because new paint over thick old paint looks soft and rounded. Where only the top layers are failing, a thorough scrape, sand and bonding primer is the realistic route.',
        'Rooms in these houses are also seldom square. Ceilings slope, walls lean and corners are not at ninety degrees, so crisp cut lines depend on a steady hand rather than on tape alone. Ask to see how a painter handles a wavy ceiling line before you hire.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Through Your Sterling Home Before Asking for Estimates',
      intro: 'Ten minutes with a flashlight gives every bidder the same information and shows you what is really being priced.',
      items: [
        'Hold a flashlight flat against each wall and mark ripples, patches and hairline cracks.',
        'Check ceilings under bathrooms and the roofline for brown stains, and find out whether the leak behind them is fixed.',
        'Look at window sills and the paint at the bottom of each sash, where moisture collects first.',
        'Press on bubbled paint near the foundation wall to see whether it is damp or just loose.',
        'Note which rooms have cabinets, built-ins or paneling that need to be covered or painted.',
        'Decide what stays in the room and what leaves it, because moving heavy furniture changes the schedule.',
        'Find out the build year of the house; anything before 1978 needs lead-safe prep.',
        'Pick the rooms by priority in case the full list has to be done in phases.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Wears Out Inside Sterling Ranches and Colonials',
      intro:
        'With a typical house here dating from roughly the 1960s to the 1980s, the same finish problems appear again and again.',
      items: [
        {
          title: 'Builder-grade flat paint',
          text: 'Original walls were often a single coat of flat paint over unprimed drywall. It scuffs, marks when wiped and absorbs finish unevenly. A primer coat and a washable finish change the room.',
        },
        {
          title: 'Yellowed oil trim',
          text: 'White oil-based trim from that era turns cream or yellow, especially in rooms that get little light. Cleaning, sanding and a modern enamel brings back a clean white.',
        },
        {
          title: 'Popcorn and textured ceilings',
          text: 'Textured ceilings hold dust and cannot be touched up cleanly. Painting them is possible, but heavy texture takes more material and a roller made for it.',
        },
        {
          title: 'Paneling in dens and basements',
          text: 'Wood paneling can be primed and painted, but the grooves need filling or deliberate treatment, or the lines will show through the finish.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Why Pre-1978 Sterling Interiors Get Lead-Safe Prep',
      intro:
        'Sterling has plenty of houses old enough to matter here. This is the federal rule behind any paid painting in them.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How an Interior Job Moves Through a Sterling House',
      steps: [
        {
          title: 'Look at the rooms with you',
          desc: 'Walls, trim, ceilings and condition are reviewed together so the scope is written down instead of assumed.',
        },
        {
          title: 'Protect what stays',
          desc: 'Floors, stairs and furniture are covered. In pre-1978 homes this step includes containment for sanding and scraping.',
        },
        {
          title: 'Repair before color',
          desc: 'Cracks, nail pops, dents and failed caulk are fixed first, since primer and paint will not hide them.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Patches, stains, bare wood and glossy surfaces get the primer they need so the finish coat bonds and looks even.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top down keeps drips off finished work. Trim goes last because it takes the sharpest cut lines.',
        },
        {
          title: 'Walk the finished rooms',
          desc: 'Touch-ups are marked in daylight and completed before the covers come off.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Common Sterling Rooms',
      intro: 'The sheen matters as much as the color, and old walls forgive less than new ones.',
      columns: ['Room', 'Sheen to consider', 'Why'],
      rows: [
        ['Plaster living room in an antique', 'Flat or matte', 'Low sheen hides the waves and patches that glossier paint exaggerates.'],
        ['Kitchen in a 1970s Colonial', 'Satin', 'Wipes clean after cooking and holds up near the stove.'],
        ['Bathroom with a small window', 'Satin or semi-gloss', 'Resists moisture and mildew where steam lingers.'],
        ['Hallway and stairs with kids and pets', 'Eggshell or satin', 'Handles scuffs from daily traffic better than flat.'],
        ['Window and door trim', 'Semi-gloss', 'Hard finish that tolerates cleaning and shows the molding profile.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Sterling Year',
      items: [
        {
          title: 'Winter, with the windows shut',
          text: 'Closed houses mean fumes linger, so low-odor products matter. It is also the time many owners finish the rooms they live in least.',
        },
        {
          title: 'Ice-dam stains after the melt',
          text: 'Water stains from ice dams and melt show up now. Fix the roof or flashing first, then repaint the ceiling.',
        },
        {
          title: 'Damp basements in the dog days',
          text: 'Damp air slows drying and makes basement walls sweat. Dehumidify before painting lower levels.',
        },
        {
          title: 'Autumn repaint before guests arrive',
          text: 'Cooler, drier days with windows cracked open suit full-room repaints before guests arrive.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is painting inside an old Sterling farmhouse different from painting a newer house?',
      a: 'Yes. Old plaster has cracks, patches and uneven surfaces, and trim often carries many layers of paint. More of the work is repair and preparation, and the prep usually decides how the finished walls look.',
    },
    {
      q: 'My Sterling house was built before 1978. Does that change how a painter works?',
      a: 'It can. The EPA rule requires lead-safe work practices from certified firms when paid work disturbs paint in housing built before 1978. Ask any painter whether they follow it and how they contain dust.',
    },
    {
      q: 'Can I paint over the wood paneling in my basement?',
      a: 'Usually, yes. Clean it, scuff it, prime with a bonding primer and decide how to handle the grooves. Painting paneling can look good, but it cannot be easily undone.',
    },
    {
      q: 'What causes paint to bubble on basement walls?',
      a: 'Moisture moving through masonry is the usual cause. Painting over it keeps failing until the water source is addressed through grading, gutters or humidity control.',
    },
    {
      q: 'How should I choose colors for a house with low ceilings and small windows?',
      a: 'Test large samples on two walls and view them morning and evening. Light colors with a warm undertone tend to open small rooms, but your own light matters more than any rule.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Sterling houses',
      href: '/sterling/exterior-painting',
      note: 'Siding and trim outside, where the weather does its work.',
    },
    {
      label: 'Cabinet refinishing in Sterling',
      href: '/sterling/cabinet-refinishing',
      note: 'Often done in the same visit as kitchen walls.',
    },
    {
      label: 'Interior painting guide for Massachusetts',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'A broader walk through prep, paint types and sequencing.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What owners of pre-1978 houses should know.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'sterling/exterior-painting',
  title: 'Exterior House Painting in Sterling, MA: Wind & Water',
  description:
    'Exterior painting in Sterling MA: hilltop wind, lakeside damp, freeze-thaw, clapboard and trim prep, and the best months to paint. Free online estimate.',
  h1: 'Exterior House Painting in Sterling, Massachusetts',
  lede:
    'Siding, trim, doors and outbuildings, prepared for open hilltops, damp lake air and a hard New England winter.',
  intro: [
    'Sterling asks a lot of exterior paint. About 56% of the town sits inside the Wachusett Reservoir watershed, which means plenty of woods, wetland and damp ground. Interstate 190 splits the town in half, and the center of town sits near 502 feet, so open hilltop farms take full wind and sun while houses near Lake Waushacum or in low wooded lots stay damp for long periods. The same siding can age very differently depending on which side of the highway it stands on.',
    'Add a heavy freeze-thaw winter and the usual result is paint that fails at the same places: sills, butt edges of clapboards, the bottoms of corner boards and anywhere gutters overflow. This page covers how those failures happen, what a proper job involves in this town, and which months are realistic for work. Request a free estimate with the form on the site and the first visit will look at those exact spots.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Painting Calendar for a Sterling Exterior',
      intro: 'Paint needs dry surfaces and mild temperatures. In central Massachusetts that narrows the useful window.',
      items: [
        {
          title: 'Dry-out weeks after mud season',
          text: 'Once siding dries after the thaw, prep can start. Wood that still holds winter moisture should be left until it dries, and cold nights limit some products.',
        },
        {
          title: 'Core months: June into early September',
          text: 'The core season. Watch for humid mornings and heavy dew, which delay the first coats, and avoid painting siding in direct afternoon sun.',
        },
        {
          title: 'Leaf-season window',
          text: 'Cooler, drier air suits many jobs, but daily temperature and the first frost set the finish line. Labels list minimum application temperatures for a reason.',
        },
        {
          title: 'Frozen months, planning only',
          text: 'Exterior painting is usually off the table. This is the time for inspections, color decisions and booking spring work.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Sterling Paint Fails First',
      intro: 'Look at these four spots on your own house before anyone gives you a number.',
      items: [
        {
          title: 'Lowest courses of siding',
          text: 'Water wicks up from the ground and splash-back soaks the lowest courses. Peeling here points to moisture, not just old paint.',
        },
        {
          title: 'Window sills and trim joints',
          text: 'Flat or low-slope surfaces hold water and open caulk lines let it in. Rot usually starts here and needs repair before painting.',
        },
        {
          title: 'Sun-baked southwest elevations',
          text: 'Sun exposure chalks and cracks paint faster, especially on hilltop houses with no shade from trees.',
        },
        {
          title: 'North walls and shaded lots',
          text: 'Slow drying leads to mildew and algae. Cleaning before painting matters more than the paint itself.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Sterling and How They Take Paint',
      intro: 'Antique farmhouses and later Colonials and ranches use different materials, and each ages in its own way.',
      columns: ['Siding', 'Typical house', 'Prep notes', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Antique farmhouses, older Colonials', 'Scrape, sand, spot-prime bare wood, caulk and repaint.', 'Rot at lower courses, many old paint layers.'],
        ['Wood shingle', 'Capes and outbuildings', 'Clean, let dry fully, prime with a penetrating product.', 'Curled shingles and moss.'],
        ['Vinyl', 'Ranches and later Colonials', 'Painting is possible with suitable colors and paint; light-to-dark changes can cause warping.', 'Heat-sensitive: avoid dark colors on sun-facing walls.'],
        ['T1-11 plywood', 'Barns, garages and some ranches', 'Check for delamination, seal edges, prime heavily.', 'Water at the bottom edges and grooves.'],
        ['Aluminum', 'Mid-century additions', 'Clean away chalk and use a bonding primer.', 'Dents and loose chalky residue.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Lake Waushacum, Wooded Lots and Damp Air',
      paragraphs: [
        'Homes around Lake Waushacum and in wooded low spots live with high humidity from spring through fall. Algae and mildew grow on north walls, window trim and the underside of decks, and a coat of paint over growth peels off with it. A proper wash with a mildew-killing cleaner, a rinse and full drying time come first.',
        'Wind is the opposite problem. Farms and houses on exposed ground around town face driving rain that gets behind siding and into joints. Caulking, flashing and good gutters work together with paint here. If water is getting past the details, a new coat will last only a season or two.',
        'Outbuildings are part of the picture. Barns, sheds and garages are common in a town with farms and orchards, and they usually have rougher siding and little overhang. Tell the painter if they are part of the job, because their prep and coverage differ from the main house.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Sterling House',
      steps: [
        {
          title: 'Wash and look',
          desc: 'Dirt, mildew and chalk come off first, which also reveals rot, cracks and failed caulk that were hidden.',
        },
        {
          title: 'Repair the wood',
          desc: 'Soft or rotted boards, sills and trim are patched or replaced. Painting over rot is a short-term fix at best.',
        },
        {
          title: 'Scrape and sand',
          desc: 'Loose paint is removed and edges feathered. On houses built before 1978 this step follows lead-safe practices.',
        },
        {
          title: 'Prime bare spots',
          desc: 'Bare wood and patched areas get exterior primer so the topcoat bonds and wears evenly.',
        },
        {
          title: 'Caulk the gaps',
          desc: 'Joints around windows, doors and trim are sealed with a flexible exterior caulk that can handle expansion.',
        },
        {
          title: 'Two coats of finish',
          desc: 'Topcoats go on in suitable weather, with trim and doors done last for sharp detail.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Painter Quoting Your Sterling Exterior',
      items: [
        'Will you wash the house first, and how will you treat mildew on shaded walls?',
        'Which boards, sills or trim pieces do you expect to need repair, and how are they priced?',
        'How many coats are included on siding, trim and doors?',
        'How do you handle lead-safe work if the house predates 1978?',
        'What temperature and moisture limits do you work within?',
        'Are the barn, garage or shed part of the written scope?',
        'How will gutters, shrubs and walkways be protected?',
        'Who will be on site each day, and who do I talk to if there is a problem?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house in Sterling?',
      a: 'Generally late spring through early fall, when siding is dry and nights are mild. The exact window depends on weather and on which side of the house is being painted, since shaded walls dry later.',
    },
    {
      q: 'Why does the paint on the north side of my house peel faster than the south side?',
      a: 'Shaded walls stay damp, which promotes mildew and weakens adhesion. South walls suffer more from sun and chalking. The cause matters, because cleaning and primer choices differ for each.',
    },
    {
      q: 'Should I paint the barn or shed at the same time as the house?',
      a: 'It often makes sense to schedule them together so colors match and setup is shared. Rougher siding takes more paint and more prep, so ask that it be listed separately in the estimate.',
    },
    {
      q: 'Is it safe to paint my Sterling ranch’s vinyl siding?',
      a: 'It can, with paint made for the purpose and a color close to the existing one. Dark colors on vinyl absorb heat and can warp the panels, which is why color choice matters.',
    },
    {
      q: 'How do I know if wood is too rotted to paint over?',
      a: 'Press a screwdriver into the board. If it sinks in or crumbles, the wood needs repair or replacement before painting. Paint does not stop rot that is already in progress.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Sterling',
      href: '/sterling/interior-painting',
      note: 'Plan inside and outside work together for one color story.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle freeze-thaw, humidity and sun.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'The nearest city, with denser housing and different siding.',
    },
    {
      label: 'Free estimate request',
      href: '/contact',
      note: 'Send photos and a short description of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'sterling/cabinet-refinishing',
  title: 'Cabinet Refinishing in Sterling, MA: Kitchens & Baths',
  description:
    'Kitchen and bath cabinet refinishing in Sterling MA: oak and maple boxes from the 1970s-80s, farmhouse kitchens, refinish vs replace. Free online estimate.',
  h1: 'Cabinet Refinishing for Sterling Kitchens and Baths',
  lede:
    'A new finish on solid cabinet boxes, from dated oak in a ranch kitchen to painted built-ins in an old farmhouse.',
  intro: [
    'Kitchens in Sterling are as varied as the houses. A farmhouse from the 1700s or 1800s may have been remodeled several times, with cabinets from different decades sitting in one room. A 1970s or 1980s Colonial or ranch, which is where much of the housing in town falls, often has the original oak or maple cabinets with orange-toned varnish, brass pulls and a layout that still works fine. The question for those owners is whether the boxes are worth keeping.',
    'Often they are. Solid wood cabinet boxes from that period were commonly well built, and a finish does not need a new kitchen to look current. This page explains how refinishing works, how it compares with replacement, what condition the cabinets must be in, and what to ask before agreeing to a scope. You can request a free estimate through the form on the site.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'What Happens to Your Cabinets From Day One to Reinstall',
      intro: 'Refinishing is mostly preparation. This is the order it follows.',
      steps: [
        {
          title: 'Number and remove doors',
          desc: 'Doors and drawer fronts are labeled so they return to the same place, and hinges and pulls are removed.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Kitchen cabinets carry years of cooking film. Paint will not stick until it is gone, so cleaning is a real step.',
        },
        {
          title: 'Sand and repair',
          desc: 'Dings, old hardware holes and scratches are filled and the surface is sanded to give the primer something to grip.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A bonding primer controls tannin bleed from oak and gives the finish coat a stable base.',
        },
        {
          title: 'Apply the finish',
          desc: 'Thin, even coats of a cabinet-grade finish are applied, with drying time between them.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Doors are rehung, hinges adjusted for even gaps and new hardware installed if you have chosen it.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Three Routes for Tired Sterling Kitchen Boxes',
      intro: 'The right answer depends on the box, the layout and your goals, not only on the look of the doors.',
      columns: ['Option', 'Best when', 'Limits'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid and the layout works.', 'Does not change door style or add storage.'],
        ['Reface', 'You want new door styles on existing boxes.', 'Boxes still carry their age, and the work involves veneer.'],
        ['Replace', 'Layout is wrong or boxes are damaged by water.', 'Most disruptive, with demolition, countertop and plumbing work.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak Grain, Orange Varnish and What Can Be Done About Them',
      paragraphs: [
        'Oak was the default kitchen wood for decades, and its open grain is the first thing owners ask about. If you paint oak without filling the grain, the texture shows through, which some people like and others do not. Grain filler gives a smoother finish but adds steps. Choose deliberately before work begins.',
        'Maple and birch have a tighter grain and paint more smoothly. They also tend to hide fewer flaws, so dents and scratches are filled before priming. Cabinets made of laminate or thermofoil need a different approach and are not always good candidates, so ask a painter to test a hidden spot.',
        'If you prefer to keep the wood visible, restaining is an option, but it is limited. Dark stains cover better than light ones, and the old finish must be fully removed, which is more work than painting.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Layouts Common in Sterling Houses',
      intro: 'The house era often explains the kitchen layout and what a refinish can reasonably do.',
      items: [
        {
          title: 'Galley kitchens in older farmhouses',
          text: 'Narrow rooms with mismatched cabinets from several remodels. A single unified color can pull them together without changing the footprint.',
        },
        {
          title: 'U-shaped ranch kitchens',
          text: 'Built for efficiency in the 1960s and 70s, with plenty of upper cabinets. Refinishing preserves storage that a new design might shrink.',
        },
        {
          title: 'Open Colonial kitchens with an island',
          text: 'Larger rooms where cabinet color sets the tone for the whole space, so finish quality is very visible.',
        },
        {
          title: 'Vanities and linen closets in damp rooms',
          text: 'Humidity is the issue. Moisture-resistant primers and finishes matter more here than in the kitchen.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Agree to a Cabinet Refinishing Scope',
      items: [
        'Are the cabinet boxes solid wood, plywood or laminate, and have you checked for water damage under the sink?',
        'Will doors and drawer fronts be removed and finished off the boxes, or sprayed in place?',
        'How is grease removed, and what primer is used on oak?',
        'Is the grain filled, or will it show through?',
        'Are hinges and pulls replaced or reused, and who supplies them?',
        'How long will the kitchen be without doors, and what is the plan for cooking?',
        'What finish is being used, and how durable is it against daily wiping?',
        'How are touch-ups handled after the first month of use?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Cabinet Work Around a Sterling Household',
      items: [
        {
          title: 'Early winter',
          text: 'Doors need warm, dry space to cure. Heated rooms matter, and cooler weather slows drying.',
        },
        {
          title: 'Ahead of the Thanksgiving table',
          text: 'Many households want the kitchen back before family gatherings, so start with enough lead time.',
        },
        {
          title: 'Muggy July and August stretches',
          text: 'High humidity can slow curing and cause finish defects. Dehumidifiers and good airflow help.',
        },
        {
          title: 'Spring remodel season',
          text: 'Cabinet refinishing often pairs with new counters or flooring, so coordinate trades to avoid damage.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1980s oak cabinets in a Sterling ranch really be repainted?',
      a: 'Yes, if the boxes are solid and the doors are in decent shape. Oak needs degreasing, sanding and a bonding primer, and you decide whether to fill the grain or let it show.',
    },
    {
      q: 'How do I know whether to refinish or replace my kitchen cabinets?',
      a: 'If the layout works and the boxes are sound, refinishing is often enough. If there is water damage, sagging shelves or a layout you cannot live with, replacement may be the better route.',
    },
    {
      q: 'Will the paint chip where I open and close the doors?',
      a: 'Any finish can chip in high-contact areas, but proper prep and a cabinet-grade product reduce the risk. Ask how the painter handles edges and what the touch-up plan is.',
    },
    {
      q: 'Is a damp-room vanity a candidate for refinishing in Sterling?',
      a: 'Usually, yes. Moisture is the concern, so a primer and finish made for damp rooms are important. Check the base of the vanity for swelling first.',
    },
    {
      q: 'Do I need to remove the cabinets from the wall to refinish them?',
      a: 'No. Boxes are typically finished in place and doors are taken off for finishing. Protecting counters, floors and appliances is a larger part of the job than removal.',
    },
  ],
  links: [
    {
      label: 'Refinishing or replacing: the full comparison',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper look at the decision with typical trade-offs.',
    },
    {
      label: 'Interior painting in Sterling',
      href: '/sterling/interior-painting',
      note: 'Kitchen walls and trim are often repainted at the same time.',
    },
    {
      label: 'Cabinet refinishing in Westborough',
      href: '/westborough/cabinet-refinishing',
      note: 'A nearby town with newer subdivision kitchens.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Photos of the kitchen help scope the work.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'sterling/commercial-painting',
  title: 'Commercial Painting in Sterling, MA: Shops & Farms',
  description:
    'Commercial painting in Sterling MA for shops, offices, farm stands, and community buildings along Routes 12, 62 and 140. Free online estimate.',
  h1: 'Commercial Painting for Sterling Businesses',
  lede:
    'Interior and exterior painting for storefronts, offices, farm businesses and community buildings in a small town that works around its seasons.',
  intro: [
    'Commercial space in Sterling is small-scale and varied. Businesses cluster along the town routes, including Route 12 (Worcester Road), Route 62 and Route 140, with Interstate 190 running through the middle of town. Around the Common are older buildings such as the Old Town Hall and the Conant Public Library, built in the 1880s, while farms, orchards and seasonal attractions like Davis Farmland and the September Sterling Fair add agricultural buildings and event spaces to the mix.',
    'That variety changes how a painting job should be planned. A shop open to walk-in customers needs a different schedule from a farm stand that is busiest in autumn, and a community hall booked for events needs work done between bookings. This page covers how commercial work is scoped, scheduled and finished in a town like this. Business owners can request a free estimate through the form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Sterling',
      intro: 'Each type has its own surfaces, traffic and downtime limits.',
      items: [
        {
          title: 'Storefronts and small offices on the main routes',
          text: 'Typically one or two stories, with wood or vinyl siding outside and drywall inside. Visibility from the road makes exterior condition part of the business.',
        },
        {
          title: 'Farm stands, barns and event barns',
          text: 'Rough wood, large doors and open interiors. Prep is heavier and weather exposure is higher than on a typical office.',
        },
        {
          title: 'Community and civic buildings',
          text: 'Older buildings with plaster, high ceilings and detailed trim. Schedules depend on meetings and events.',
        },
        {
          title: 'Block-wall workshops and storage units',
          text: 'Block or metal walls, concrete floors and large wall areas. Coating choice matters more than color.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around Business Hours in a Small Town',
      paragraphs: [
        'In a place the size of Sterling, a business that closes for a week loses regulars to the next town. The goal is usually to paint without closing. That can mean working evenings, early mornings or on closed days, and breaking a space into zones so customers always have a clear path.',
        'Seasonal businesses have natural quiet periods. A farm stand or attraction can often be painted in the off-season, while a year-round shop may prefer a slow weekday stretch. Telling the painter your calendar up front shapes the whole plan.',
        'Odor and dust matter in places that serve food or hold events. Low-odor products, sealed work areas and clear cleanup steps make a difference, and the estimate should say how those are handled.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in Writing for a Commercial Painting Job',
      items: [
        'Exact areas, surfaces and heights to be painted, including ceilings, trim and doors.',
        'Working hours and any days when the space must stay open or be left alone.',
        'How furniture, shelving, displays and equipment will be moved and protected.',
        'Primer and coating type for each surface, including washable or high-traffic areas.',
        'Odor and ventilation plan for spaces with customers or food.',
        'Access to ladders, lifts or scaffolding for tall walls and exteriors.',
        'Who coordinates with the property owner if you are a tenant.',
        'The sign-off step for the final walkthrough.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Commercial Job Is Staged in an Occupied Space',
      steps: [
        {
          title: 'Walk the site with the owner',
          desc: 'Surfaces, hours, hazards and deadlines are noted so the plan matches how the business operates.',
        },
        {
          title: 'Divide the space into zones',
          desc: 'Work moves area by area so entrances, restrooms and key rooms stay usable.',
        },
        {
          title: 'Protect and prep',
          desc: 'Floors, fixtures and merchandise are covered, and walls are cleaned, patched and primed.',
        },
        {
          title: 'Coat in off-hours',
          desc: 'Finish coats go on when foot traffic is lowest, so surfaces cure without being touched.',
        },
        {
          title: 'Reset and inspect',
          desc: 'Covers come off, furniture goes back and the owner walks the space to approve it.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Coatings to Sterling Shop and Barn Surfaces',
      intro: 'The right product depends on traffic, moisture and cleaning needs.',
      columns: ['Surface', 'What to consider', 'Typical choice'],
      rows: [
        ['Office or shop walls', 'Frequent scuffs and cleaning.', 'Durable acrylic in satin or eggshell.'],
        ['Restroom and kitchen areas', 'Moisture and grease.', 'Washable, mildew-resistant finish.'],
        ['Exposed block or concrete', 'Porous and sometimes damp.', 'Block filler and masonry-rated coating.'],
        ['Metal doors and rails', 'Rust and handling.', 'Rust-inhibiting primer and enamel.'],
        ['Exterior wood siding', 'Weather exposure.', 'Exterior primer and acrylic topcoat.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning Commercial Painting Around Sterling Events and Seasons',
      items: [
        {
          title: 'Before the September fair and fall visitors',
          text: 'Businesses that expect autumn traffic often want fresh exteriors done in summer, so they look right when visitors arrive.',
        },
        {
          title: 'Quiet months after the holidays',
          text: 'Interior work suits the quiet months, when fewer customers are in the space.',
        },
        {
          title: 'Spring prep',
          text: 'Exterior inspections after the thaw show what needs attention before the main season starts.',
        },
        {
          title: 'Summer outdoor season',
          text: 'Best weather for exterior coatings, though humidity and heat limit some products.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Sterling shop stay open while it is being painted?',
      a: 'Often yes, by working in zones, after hours or on closed days. It depends on the space and the work, and the plan should be agreed before the job starts.',
    },
    {
      q: 'How should a seasonal farm business schedule painting?',
      a: 'Usually outside the busiest weeks. Off-season interior work and summer exterior work keep disruption low, but the best plan depends on when customers actually visit.',
    },
    {
      q: 'Do I need a different paint for a barn or event space?',
      a: 'Rough wood and large wall areas usually need heavier prep and exterior-grade products. If food or events happen inside, low-odor, washable finishes are also worth discussing.',
    },
    {
      q: 'What if I rent my space and the landlord owns the building?',
      a: 'Get the landlord’s approval for colors and scope in writing, and clarify who pays for exterior work. A clear scope avoids disputes later.',
    },
    {
      q: 'Does an older civic or community building need special care?',
      a: 'Often it has plaster, detailed trim and layers of old paint, so prep takes longer. If it was built before 1978, lead-safe work practices apply to paid work.',
    },
  ],
  links: [
    {
      label: 'Commercial painting advice for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Practical tips on planning and choosing a contractor.',
    },
    {
      label: 'Exterior painting in Sterling',
      href: '/sterling/exterior-painting',
      note: 'Siding and weather details that also apply to storefronts and barns.',
    },
    {
      label: 'Commercial painting in Shrewsbury',
      href: '/shrewsbury/commercial-painting',
      note: 'A larger commercial market nearby.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and your schedule limits.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const sterlingHub: LocalPage = {
  key: 'sterling',
  title: 'Painting Contractor in Sterling, MA | Mass Painters Pro',
  description:
    'Painting in Sterling MA: interior, exterior, cabinet refinishing and commercial work, shaped by antique farmhouses, lake air and hilltop wind.',
  h1: 'Painting Services in Sterling, Massachusetts',
  lede:
    'Four painting services for a town of farms, lakes and old roads, each explained for how Sterling houses and buildings actually behave.',
  intro: [
    'Sterling sits in Worcester County with a ZIP code of 01564, a town common, a library dedicated in 1886 and a settlement history that goes back to 1720. It was known as Chocksett before incorporation in 1781. Interstate 190 runs through the middle of town, and Routes 12, 62, 110 and 140 connect its corners. That mix of old farmland, lake neighborhoods and highway access is what shapes painting here.',
    'This page is an overview. It explains the conditions that affect paint in Sterling and points to the four service pages that go into detail. Mass Painters Pro serves Massachusetts, and people request a free estimate through the form on the site and the site also has a chat.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town With Farmhouses, Lake Cottages and Roadside Shops',
      paragraphs: [
        'Sterling is a town of contrasts, and the contrast is the reason one generic paint plan rarely fits. The oldest houses stand on roads named for early families, including Beman, Sawyer, Houghton and Osgood, and many are farmhouses with generations of paint on their trim. Most other homes are Colonials and ranches, typically from the 1960s through the 1980s. Around Lake Waushacum and Sholan Park, houses sit near water and damp air.',
        'Visitors know Sterling for the Sterling Fair in September, Davis Farmland and the Mass Central Rail Trail spur. For painters, those landmarks hint at the building types: barns, farm stands and event spaces next to ordinary homes. It also helps to remember that the town has an old library, an Old Town Hall and a community theatre, so public and semi-public buildings with plaster and detailed trim sit within a short drive of the shops along the main routes, and every one of them is a different painting problem from a lakeside cottage or a hilltop farm.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Matched to Sterling Conditions',
      items: [
        {
          title: 'Plaster, drywall and layered trim',
          text: 'Plaster walls and layered trim in antiques, builder-grade drywall in ranches. Details are on the interior page.',
        },
        {
          title: 'Siding, sills and weather',
          text: 'Hilltop wind, wooded damp and freeze-thaw. See the exterior page for siding types and timing.',
        },
        {
          title: 'Kitchen and bath boxes',
          text: 'Solid oak and maple boxes from the 1970s and 80s are the usual starting point. The cabinet page covers refinish versus replace.',
        },
        {
          title: 'Shops, farms and halls',
          text: 'Shops, farm businesses and civic buildings that need work done around real schedules.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting in Older Sterling Homes',
      intro: 'Because the town has houses of many ages, this federal rule is worth knowing for any paid job.',
      permit: EPA_HUB,
    },
    {
      kind: 'compare',
      heading: 'Which Sterling Service Fits Your Situation',
      columns: ['If you have', 'Start with', 'Because'],
      rows: [
        ['Peeling siding or rot at the sills', 'Exterior painting', 'Moisture damage grows over time and affects the rest of the house.'],
        ['Dull or scuffed rooms', 'Interior painting', 'Prep and primer are usually the main work.'],
        ['Sound but dated kitchen boxes', 'Cabinet refinishing', 'A finish change can avoid a full replacement.'],
        ['A shop, barn or hall', 'Commercial painting', 'Scheduling and surfaces differ from a house.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Get a Sterling Painting Project Started',
      steps: [
        {
          title: 'Decide what you want painted',
          desc: 'List rooms, surfaces or buildings and any damage you have noticed.',
        },
        {
          title: 'Take photos',
          desc: 'Pictures of problem spots help show the condition before anyone visits.',
        },
        {
          title: 'Submit the online form',
          desc: 'Use the form on the site to request a free estimate and describe the work.',
        },
        {
          title: 'Review a written scope',
          desc: 'Check that it names surfaces, prep, coats and what is not included.',
        },
        {
          title: 'Plan the timing',
          desc: 'Match the job to the season for exterior work or to your calendar for interiors.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Sterling',
      items: [
        {
          title: 'Mud-season inspection',
          text: 'Inspect siding and ceilings after the thaw, and book exterior work early.',
        },
        {
          title: 'Lakeside humidity months',
          text: 'Core exterior season, though humid mornings slow work around the lake.',
        },
        {
          title: 'Pre-frost finishing and pre-fair freshening',
          text: 'Good for finishing exteriors before frost and for refreshing storefronts before the fair crowds.',
        },
        {
          title: 'Cold-weather indoor projects',
          text: 'Interior rooms, cabinets and planning for spring jobs.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Painter Working in Sterling',
      items: [
        'What prep is included, and how are repairs handled?',
        'Is the house older than 1978, and how will lead-safe practices be followed?',
        'How many coats are included and on which surfaces?',
        'What weather limits apply to exterior work?',
        'How will furniture, floors and landscaping be protected?',
        'What is the schedule, and how are changes communicated?',
        'What is excluded from the estimate?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Where is Sterling, and which painting services are available there?',
      a: 'Sterling is in Worcester County, west of Boston, with ZIP code 01564. Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting across Massachusetts, including Sterling.',
    },
    {
      q: 'How do I request an estimate for a Sterling project?',
      a: 'Use the online form on the site. Describe the rooms or buildings, add photos if you can and mention any timing needs.',
    },
    {
      q: 'Do older Sterling homes need special painting care?',
      a: 'Often. Plaster, layered trim and possible lead paint all affect prep. For houses built before 1978, federal rules require lead-safe work practices for paid jobs.',
    },
    {
      q: 'Does living near Lake Waushacum change how a house should be painted?',
      a: 'Damp air encourages mildew and slows drying, so cleaning, moisture control and the timing of coats matter more than they would on a dry hilltop.',
    },
    {
      q: 'Could I bundle a Sterling kitchen refresh with other painting?',
      a: 'Yes. Many owners pair interior painting with cabinet refinishing, or exterior painting with outbuildings. Mention everything in the form so the scope covers it.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Sterling',
      href: '/sterling/interior-painting',
      note: 'Farmhouse plaster and ranch drywall.',
    },
    {
      label: 'Exterior painting in Sterling',
      href: '/sterling/exterior-painting',
      note: 'Wind, damp and freeze-thaw.',
    },
    {
      label: 'Cabinet refinishing in Sterling',
      href: '/sterling/cabinet-refinishing',
      note: 'Refinish versus replace.',
    },
    {
      label: 'Commercial painting in Sterling',
      href: '/sterling/commercial-painting',
      note: 'Shops, farms and civic buildings.',
    },
    {
      label: 'Painting in Worcester',
      href: '/worcester',
      note: 'The nearest city, for comparison.',
    },
  ],
};

export const sterlingPages: LocalPage[] = [interior, exterior, cabinets, commercial];
