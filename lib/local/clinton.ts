import type { CityProfile, LocalPage } from './types';

/*
 * CLINTON, MA.
 *
 * Facts used, from search results (the town and mass.gov PDFs returned 403, and
 * the NPS nomination PDF was too large to fetch):
 *  - Britannica / Wikipedia: incorporated 1850, South Branch of the Nashua River,
 *    about 13 miles north of Worcester, Wachusett Reservoir south of the town
 *    center, about 7.3 square miles, 2020 population 15,428 (lib/data.ts)
 *  - Wikipedia / NPS: Bigelow gingham mill 1843, carpet mills from the late 1840s
 *    at Union and High Streets, Woolen Mills main building on Main Street, 1864
 *  - NPS NRIS 85000319: Downtown Clinton Historic District, Late Victorian and
 *    Late 19th and 20th Century Revivals, periods of significance 1850-1949
 *  - Massachusetts Historical Commission agenda: Clinton Wire Cloth Company
 *    Historic District
 *  - Britannica: 13,667 residents in 1900, 5,504 of them foreign-born
 *
 * No permit facts are listed: no official page on exterior color or materials
 * was opened, so none are claimed.
 */

export const clintonProfile: CityProfile = {
  slug: 'clinton',
  county: 'Worcester County',
  zips: ['01510'],
  areas: ['Downtown Clinton', 'Union Street and High Street mill district', 'Main Street', 'Nashua River corridor'],
  housing:
    'Clinton grew as a mill town. Industry began with the Bigelow brothers’ gingham mill in 1843, the town was incorporated in 1850, and by 1900 it had 13,667 residents. Housing therefore runs from the Victorian era onward, with Late Victorian and revival-style buildings downtown and a mix of 20th-century houses beyond. Older mill-town houses often carry many layers of paint and some are multi-family, so the build year of the specific house matters more than the town average.',
  ground:
    'The town sits on the South Branch of the Nashua River, which powered the mills, and the Wachusett Reservoir lies to the south of the town center. About 1.6 of its roughly 7.3 square miles is water. Valley locations near the river stay damp and shaded, and winters bring repeated freeze and thaw to exterior paint.',
  landmarks: [
    'Bigelow Carpet Mill complex, Union and High Streets',
    'Bigelow Carpet Company Woolen Mills, Main Street (main building 1864)',
    'Downtown Clinton Historic District (National Register)',
    'Clinton Wire Cloth Company Historic District',
    'Wachusett Reservoir and Wachusett Dam',
    'South Branch of the Nashua River',
  ],
  roads: ['Main Street', 'High Street', 'Union Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'clinton/interior-painting',
  title: 'Interior Painting in Clinton, MA: Mill-Town Homes',
  description:
    'Interior painting for Clinton, MA homes: Victorian-era rooms, layered trim, plaster repair and lead-safe prep in pre-1978 houses. Request a free estimate.',
  h1: 'Interior Painting for Clinton’s Mill-Era Homes',
  lede:
    'Clinton was built by its mills, and the rooms inside its older houses show it: tall trim, plaster walls and a century of paint. Here is what repainting them involves.',
  intro: [
    'Clinton began as a manufacturing town. The Bigelow brothers started a gingham mill here in 1843, carpet weaving followed in the late 1840s, and the town was incorporated in 1850. By 1900 it counted 13,667 residents. A town that filled up that quickly in the Victorian era has a lot of houses with plaster walls, deep window casings, painted baseboards and trim that has been recoated many times.',
    'That history sets the agenda for an interior paint job. Before color, the questions are what the walls are made of, how many coats sit on the woodwork, and whether the house was built before 1978. Those three answers decide how long prep takes and how the work is done, and they matter more than the paint itself.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Victorian-Era Room Before Painting It',
      paragraphs: [
        'Older Clinton rooms usually have plaster over wood lath. Plaster develops hairline cracks at door corners, around ceiling fixtures and along seams where an addition meets the original house. Those cracks reopen if they are only painted over. A proper repaint opens them slightly, fills them with a flexible compound, tapes where needed and spot-primes before any finish coat goes on.',
        'Ceilings in these houses tend to be higher than in postwar construction, which changes the work: staging, longer cut-in lines and more surface to prime. Stained ceilings are common under old bathrooms and roof valleys, and a stain blocker is not a substitute for finding out whether the leak is still active.',
        'Plaster walls are rarely perfectly flat, and flat paint hides that better than satin. If you want a washable finish in a hallway or kitchen, say so early, because a higher sheen shows every wave in the wall and the patching has to be more careful to match.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Lead-Safe Order of Work in a Pre-1978 Clinton House',
      intro:
        'General approach for homes old enough to carry lead paint. It describes method, not a promise about any particular house.',
      steps: [
        {
          title: 'Confirm the age first',
          desc: 'Federal rules treat paint in pre-1978 housing as possibly lead-based. Most of Clinton’s historic building stock falls in that group, so assume it until a test says otherwise.',
        },
        {
          title: 'Contain the work area',
          desc: 'Plastic sheeting over floors, closed doors and covered vents keep dust where it is made. Children and pregnant household members should stay out of the area.',
        },
        {
          title: 'Avoid dry sanding and open flame',
          desc: 'Wet scraping and sanding with vacuum-attached tools create far less dust than dry sanding. Heat guns above the safe range and torches are not used on old paint.',
        },
        {
          title: 'Clean with a HEPA vacuum and wet wipes',
          desc: 'Sweeping spreads fine dust. A HEPA vacuum plus damp wiping of sills, floors and trim tops is the cleanup standard.',
        },
        {
          title: 'Prime, then finish',
          desc: 'A bonding primer seals stable old layers and gives the new coat something to hold. Peeling areas are scraped back to a firm edge first.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Trim, Doors and Casings: Where Old Clinton Houses Fail First',
      items: [
        {
          title: 'Glossy old finish under new paint',
          text: 'Many door and window casings still carry a hard oil-based gloss. A modern coat applied without deglossing and primer peels at the edges within a year.',
        },
        {
          title: 'Paint-bound windows',
          text: 'Double-hung sashes painted shut over decades need to be freed gently, not forced. Cutting the paint line prevents cracked glass and splintered stops.',
        },
        {
          title: 'Thick buildup in profiles',
          text: 'Many layers of paint blur the crisp edges of molded trim. Scraping and light stripping in the worst spots restores the profile before the new coat.',
        },
        {
          title: 'Radiators and pipes',
          text: 'Cast-iron radiators and heating pipes are common in older houses. They need heat-rated paint, and the walls behind them often hide the heaviest paint drips.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walkthrough Notes for Your Clinton Estimate',
      intro: 'Have these ready when you request a free estimate through the form so the scope is accurate.',
      items: [
        'Approximate year the house was built, or any record of renovation years.',
        'Which rooms have plaster and which have drywall, especially after additions.',
        'Ceilings with old stains, and whether the roof or plumbing was repaired afterward.',
        'Rooms with radiators, built-in cabinets, wainscoting or picture rail that must be painted around or restored.',
        'Whether tenants, children or pets are in the home during work.',
        'Colors you are keeping so they can be matched on trim and doors.',
        'Basement stairs, closets and attic rooms you want included.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Plaster, Trim and Wet Rooms',
      columns: ['Surface', 'Finish to consider', 'Why'],
      rows: [
        ['Plaster living areas', 'Flat or matte', 'Hides wave and patch lines on old walls.'],
        ['Trim and doors', 'Semi-gloss or satin', 'Wipes clean and shows crisp profile edges.'],
        ['Kitchens and baths', 'Satin or eggshell', 'Handles steam and splatter better than flat.'],
        ['Ceilings', 'Flat', 'Hides roller marks and surface imperfections overhead.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Which Months Suit Room-by-Room Repainting in a Valley Town',
      items: [
        {
          title: 'Winter rooms with the windows shut',
          text: 'Closed windows mean slower drying and fewer chances to vent fumes, but heated rooms paint fine. Low-odor products help.',
        },
        {
          title: 'Basement stairs after the Clinton thaw',
          text: 'Humidity rises with the thaw. Check basement stairwells and north walls for damp before painting them.',
        },
        {
          title: 'Open-window weeks',
          text: 'Open windows speed drying, though very humid days slow cure on trim.',
        },
        {
          title: 'Before the heating season',
          text: 'Good for whole-house work before the heating season keeps everyone indoors.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know whether my Clinton house has lead paint?',
      a: 'If it was built before 1978, assume it might. A certified test or lab sample gives a real answer. In the meantime, painters working in older houses use lead-safe methods: containment, wet scraping, HEPA cleanup and primer over stable paint.',
    },
    {
      q: 'Should I repair cracked plaster before painting my older Clinton home?',
      a: 'Yes. Cracks that are only painted reopen, often within a season. Opening and filling them, then priming the patch, is a normal part of a lasting repaint.',
    },
    {
      q: 'Can painted-shut windows in an old mill-town house be freed during a paint job?',
      a: 'Often, with care. The paint line is cut and the sash worked loose gradually. Rotted sashes or broken cords are a carpentry issue and may need a separate fix.',
    },
    {
      q: 'Does a two-family house in Clinton need a different painting approach?',
      a: 'The method is the same, but scheduling changes. Shared stairwells, hallways and entry doors get coordinated so that neither household is locked out, and tenants should be told in advance.',
    },
    {
      q: 'Is it better to paint plaster walls flat or in satin?',
      a: 'Flat or matte forms hide the waves common in old plaster. Satin is practical in kitchens and baths but shows imperfections, so the surface must be prepared more carefully to use it.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Clinton',
      href: '/clinton/exterior-painting',
      note: 'The outside of an older house, its clapboards and trim, faces a different set of problems.',
    },
    {
      label: 'Cabinet refinishing in Clinton',
      href: '/clinton/cabinet-refinishing',
      note: 'Kitchen cabinets are often repainted in the same project as the rooms around them.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'The state background behind lead-safe prep.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'The larger neighbor to the south, with a much bigger stock of older homes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'clinton/exterior-painting',
  title: 'Exterior House Painting in Clinton, MA: River Valley',
  description:
    'Exterior painting in Clinton, MA: clapboard and trim in a damp river-valley town, scraping and priming old coats, and the season window. Free estimate.',
  h1: 'Exterior House Painting in Clinton, Massachusetts',
  lede:
    'Siding and trim in a river town take a beating from damp, shade and freeze-thaw. Here is how a repaint should deal with it.',
  intro: [
    'Clinton sits on the South Branch of the Nashua River, and the Wachusett Reservoir lies just south of the town center. Roughly a fifth of the town’s 7.3 square miles is water. For a house, that means a lot of valley air: more moisture, more shaded north walls and more mildew than you would see on a dry hilltop lot.',
    'Add the age of the housing and the picture is clear. A town incorporated in 1850 that industrialized quickly has many wood-sided houses with decades of paint on them. The exterior question here is rarely what color. It is whether the existing paint is still bonded to the wood, and what must be done before a new coat can last.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How a River Valley Wears on Paint',
      intro: 'Four conditions that explain most of the failures on older houses near water.',
      items: [
        {
          title: 'Mildew on shaded walls',
          text: 'North sides and areas under tall trees stay damp. Mildew grows on paint film and must be washed off, not painted over, or it returns through the new coat.',
        },
        {
          title: 'Moisture driven into wood',
          text: 'Open joints, failed caulk and cracked paint let water into clapboard and trim, where it swells the wood and pushes paint off from behind.',
        },
        {
          title: 'Freeze and thaw at the joints',
          text: 'Water that gets into end grain and seams freezes, expands and widens the gap. Window sills and the bottoms of door casings fail first.',
        },
        {
          title: 'Many old layers',
          text: 'A century of coats becomes thick and brittle. It alligators and flakes in sheets, and the loose layers have to come off to a sound edge.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Preparing a Wood-Sided Clinton House for a New Coat',
      steps: [
        {
          title: 'Wash the house',
          desc: 'Remove dirt, chalk and mildew with a proper wash and let the siding dry fully, which can take days on a shaded wall.',
        },
        {
          title: 'Scrape and sand to sound paint',
          desc: 'Loose paint comes off to a firm edge. Edges are feathered so they do not telegraph through the new coat. In pre-1978 houses this is done with lead-safe methods and ground protection.',
        },
        {
          title: 'Repair wood, not just paint over it',
          desc: 'Soft or rotted clapboard, sills and trim ends are cut out and replaced or filled. Paint on rotting wood only hides the problem for a season.',
        },
        {
          title: 'Spot-prime bare wood',
          desc: 'Every bare patch gets primer before the full coat. Skipping this is the usual reason scraped areas peel again.',
        },
        {
          title: 'Caulk and paint in order',
          desc: 'Flexible exterior caulk goes into joints that should stay sealed, then two coats are applied with trim, doors and sash last.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Exterior Painting Window in Central Massachusetts',
      intro: 'Exterior paint wants dry surfaces and moderate temperatures.',
      items: [
        {
          title: 'After the siding dries out',
          text: 'Once the siding has dried after the thaw and nights stay mild, work can begin. Wet shaded walls may need extra drying time.',
        },
        {
          title: 'Long dry July days',
          text: 'The most dependable stretch. Avoid painting a wall in full midday sun, which dries the surface too fast.',
        },
        {
          title: 'September mornings along the river',
          text: 'Cooler days and lower humidity suit many jobs. Watch overnight lows and morning dew, which can wet the surface.',
        },
        {
          title: 'Why January is for planning',
          text: 'Exterior repainting is generally not practical. This is the right time to plan, pick colors and schedule a spring start.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You May Find on a Clinton House',
      columns: ['Siding', 'Typical issue', 'Prep note'],
      rows: [
        ['Wood clapboard', 'Peeling, rot at the bottom edge and corners', 'Scrape, replace damaged boards, prime bare wood.'],
        ['Wood shingle', 'Mildew and curling in shaded areas', 'Wash, check for loose shingles and use a primer suited to the surface.'],
        ['Aluminum or vinyl over old wood', 'Chalking or fading; hidden wood damage underneath', 'Clean and use a bonding primer; ask what is behind the siding if repairs open it.'],
        ['Trim, soffits, and fascia', 'Water damage where gutters overflow', 'Fix the gutter first, then repair and paint.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Mill Buildings Next Door and Your Own Paint Color',
      paragraphs: [
        'Clinton’s skyline carries the Bigelow Carpet mill complex at Union and High Streets and the Woolen Mills on Main Street. Downtown also sits inside a National Register historic district recognized for its Late Victorian and revival-style buildings. If your house or storefront is in or near it, ask the town whether any local review applies before choosing materials or colors; we did not verify a local rule for this page, so check your address.',
        'For a house, the practical approach to color is to look at what the street already shows. Trim colors that echo the era, such as deep greens, creams and muted reds, tend to sit well against brick mill walls and older clapboard. But the better test is simply a large sample on the wall, viewed in morning and evening light.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Clinton Exterior Estimate',
      items: [
        'Is the house pre-1978, and how will lead-safe practices be followed?',
        'How will rotted wood be handled, and is carpentry priced separately?',
        'Which walls hold mildew, and how will they be washed and dried?',
        'How many coats are planned, and is spot priming included?',
        'What caulk is being used at joints and trim?',
        'How are shrubs, gutters and windows protected?',
        'If weather delays the job, how does the schedule move?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the paint on my north wall peel faster than the rest of my Clinton house?',
      a: 'North walls get little sun and stay damp, especially near the river valley. Moisture and mildew break the bond. Washing, drying and priming properly before the new coat addresses the cause.',
    },
    {
      q: 'Can I paint over mildew on my siding?',
      a: 'No. Mildew keeps growing under the paint and shows through. It should be washed off with a suitable cleaner and the wall allowed to dry first.',
    },
    {
      q: 'When is the best month to paint the outside of a house near the Nashua River?',
      a: 'Dry stretches between late spring and early fall work best. Damp mornings along the valley can delay starts, so the schedule should allow for drying time.',
    },
    {
      q: 'Do I need to remove old aluminum siding to paint the house?',
      a: 'Not necessarily. Aluminum can be cleaned and coated with a bonding primer. Whether to remove it depends on the condition of the wood underneath, which is only visible once sections are opened.',
    },
    {
      q: 'Is exterior painting different for a house in a historic area?',
      a: 'It can be. Some districts require approval for exterior changes. Check with the town for your address before choosing new colors or materials.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Clinton',
      href: '/clinton/interior-painting',
      note: 'The rooms behind those clapboards, with their plaster and old trim.',
    },
    {
      label: 'Commercial painting in Clinton',
      href: '/clinton/commercial-painting',
      note: 'For storefronts and mill-era buildings downtown.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product background for freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Shrewsbury',
      href: '/shrewsbury/exterior-painting',
      note: 'A nearby town with a different mix of housing ages.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'clinton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Clinton, MA Kitchens',
  description:
    'Cabinet refinishing in Clinton, MA: sound wood in older kitchens renewed instead of replaced. Degreasing, doors, hinges, finish. Free estimate.',
  h1: 'Cabinet Refinishing for Clinton Kitchens',
  lede:
    'Older Clinton kitchens often have solid cabinet boxes in worn finishes. Refinishing can renew them without gutting the room.',
  intro: [
    'A house in a town as old as Clinton has usually had its kitchen redone at least once, sometimes twice. What remains is often a mix: solid wood face frames, boxes that are still square and doors that are tired. That is the situation where refinishing is worth weighing against replacement.',
    'The question to answer first is whether the cabinets are sound, and whether the layout works for you. If the boxes are solid and the layout is fine, a new finish plus fresh hardware changes the look of the kitchen at a fraction of the disruption of tearing it out.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Keep the Boxes or Start Over: What Points Which Way',
      intro: 'Neither choice is always right. This table shows what usually points each way.',
      columns: ['Situation', 'Leans toward', 'Reason'],
      rows: [
        ['Solid boxes, dated finish', 'Refinish', 'The structure is fine; only the surface is worn.'],
        ['Layout is awkward or too small', 'Replace', 'Paint does not move walls or add drawers.'],
        ['Water-swollen or crumbling boxes', 'Replace', 'Damaged particleboard cannot be restored by finish.'],
        ['Good doors, worn hardware', 'Refinish with new hardware', 'Pulls and hinges change the look quickly.'],
        ['Moving soon', 'Often refinish', 'Updates appearance without a remodel schedule.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Cabinet Door Between Your Kitchen and the Final Coat',
      steps: [
        {
          title: 'Doors and hardware come off',
          desc: 'Doors, drawer fronts and hinges are numbered so each one returns to its own opening.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Years of cooking oil collect near the stove and sink. Paint does not bond to grease, so cleaning is not optional.',
        },
        {
          title: 'Scuff, fill and sand',
          desc: 'Old finish is dulled, dents are filled, and open grain on oak is addressed if a smooth result is wanted.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or previously finished surfaces gives the topcoat something to hold.',
        },
        {
          title: 'Apply the finish in thin coats',
          desc: 'Thin coats with proper drying between them avoid drips and give a harder surface. Cabinets are best painted with doors laid flat.',
        },
        {
          title: 'Reinstall and adjust',
          desc: 'Doors are rehung, hinges are adjusted for even gaps and new hardware goes on if chosen.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Problems Found in Older New England Kitchens',
      items: [
        {
          title: 'Grease near the range',
          text: 'The upper cabinets around a stove carry a sticky film. It must be fully removed or the finish will peel there first.',
        },
        {
          title: 'Many generations of paint',
          text: 'Cabinets painted several times can show brush texture and thick edges in door profiles. Sanding evens it out; heavy buildup may need stripping.',
        },
        {
          title: 'Swollen cabinet under the kitchen sink',
          text: 'Leaks under a sink swell the cabinet floor. Minor swelling can be repaired; widespread damage points toward replacement.',
        },
        {
          title: 'Wall and ceiling irregularities',
          text: 'In older houses, walls are not plumb. Doors that looked even may need adjusting once refinished.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing a Finish That Survives a Working Kitchen',
      paragraphs: [
        'Kitchens are hard on finishes: steam, splatter, constant handling and cleaning products. The finish matters as much as the color. Durable cabinet-grade coatings made for hard use cure harder than ordinary wall paint, and they are usually the better choice, though they take longer to reach full hardness.',
        'Sheen affects how the cabinets look and how they wear. Satin and semi-gloss are easier to wipe clean than flat, while a higher gloss shows every imperfection in the doors. If your cabinets are old and uneven, a satin tends to look better.',
        'Color deserves a test on the actual door. Lighting in an older kitchen can be dim, with small windows, so a color that looks fresh in a sample card can look flat or dark at home. Painting a sample board and leaving it up for a few days is the simple way to judge.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Checks to Make Before Booking a Cabinet Finish in Clinton',
      items: [
        'Press on the sink base and the bottoms of doors for soft or swollen spots.',
        'Decide whether you will keep the layout, or whether you want to change it.',
        'Choose hardware first, as holes from old pulls may need filling.',
        'Ask whether doors are painted on site or taken to a shop.',
        'Ask how many days the kitchen will be out of use.',
        'Check if the cabinets are real wood or laminate, which needs different prep.',
        'Ask how the finish should be cleaned afterward.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Refinish Around Clinton’s Seasons',
      items: [
        {
          title: 'Heated-house months',
          text: 'Heat the house steadily; cold slows curing. A good time if you plan before the busy spring season.',
        },
        {
          title: 'Damp April and May kitchens',
          text: 'Rising humidity can slow drying. Ventilation helps.',
        },
        {
          title: 'Humid August afternoons',
          text: 'Open windows aid drying, but very humid days still slow curing, so plan an extra day.',
        },
        {
          title: 'Done before holiday cooking',
          text: 'Often the easiest stretch, finishing before holiday cooking.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in an older Clinton house be refinished instead of replaced?',
      a: 'If the boxes are solid and not water-damaged, yes. Refinishing is a good fit when the layout works and you mainly want a new look.',
    },
    {
      q: 'Why do refinished cabinets chip near the stove?',
      a: 'Usually because grease was not fully removed before painting. Cooking residue prevents adhesion, which is why degreasing is the first and most important step.',
    },
    {
      q: 'Can oak cabinets be painted without the grain showing?',
      a: 'The open grain shows unless it is filled. A grain filler step gives a smoother result. Some people like the texture, so decide before work starts.',
    },
    {
      q: 'After refinishing, how soon can my Clinton family use the kitchen normally?',
      a: 'The finish is dry to the touch sooner than it is fully hard. Gentle use is possible soon, but heavy use and scrubbing should wait for full curing, which the finish manufacturer specifies.',
    },
    {
      q: 'Can thermofoil or laminate kitchen cabinets in an older house be repainted?',
      a: 'It depends. Peeling thermofoil often has to be removed first. Laminate can be painted with proper prep and bonding primer, but results vary, so ask the painter what they recommend.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Clinton',
      href: '/clinton/interior-painting',
      note: 'The kitchen walls and trim often get painted with the cabinets.',
    },
    {
      label: 'Cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'The broader decision, with more on cost trade-offs.',
    },
    {
      label: 'Clinton painting overview',
      href: '/clinton',
      note: 'All painting services available in town.',
    },
    {
      label: 'Cabinet refinishing in Grafton',
      href: '/grafton/cabinet-refinishing',
      note: 'The same service in a neighboring community.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'clinton/commercial-painting',
  title: 'Commercial Painting in Clinton, MA: Downtown & Mills',
  description:
    'Commercial painting in Clinton, MA: storefronts, offices and mill-era buildings, with after-hours scheduling and surface prep. Free estimate online.',
  h1: 'Commercial Painting for Clinton Businesses',
  lede:
    'Storefronts on Main Street and brick mill buildings need a painter who plans around opening hours and old surfaces.',
  intro: [
    'Clinton’s business buildings carry the town’s history. Downtown sits in a National Register historic district recognized for its Late Victorian and revival-style architecture, and the Bigelow Carpet mill complex at Union and High Streets and the Woolen Mills on Main Street show what the town was built on. Many commercial properties here are old brick and wood, not new construction.',
    'That affects how painting is planned. Older commercial buildings have uneven masonry, many coats on trim and tenants who cannot close for a week. A good commercial painting plan starts with the building and the business hours, and only then turns to color.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Paint Job Around a Business That Stays Open',
      steps: [
        {
          title: 'Map the spaces and the hours',
          desc: 'We list which areas can close, which must stay open and when the busiest hours fall.',
        },
        {
          title: 'Split the work into zones',
          desc: 'Breaking a building into sections lets each one be finished and reopened before the next starts.',
        },
        {
          title: 'Schedule noisy and smelly work for off hours',
          desc: 'Sanding, spraying and strong-odor coatings go in evenings or weekends where possible.',
        },
        {
          title: 'Protect stock, equipment and floors',
          desc: 'Fixtures and inventory are covered or moved. Walkways are kept clear and signed.',
        },
        {
          title: 'Walk the finished zone with the owner',
          desc: 'A short punch list before each area reopens avoids repeat visits later.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Clinton',
      items: [
        {
          title: 'Main Street brick storefronts',
          text: 'Older brick-and-trim buildings with painted wood cornices, window frames and signs. Weather exposure on the street side drives repainting.',
        },
        {
          title: 'Former mill floors with tall ceilings',
          text: 'Large brick or wood-framed buildings with tall ceilings, exposed beams and sprinkler pipes. Access equipment and masking take much of the time.',
        },
        {
          title: 'Small office suites upstairs',
          text: 'Smaller rooms where quiet and fast turnaround matter. Drywall work, door painting and ceiling touch-ups dominate.',
        },
        {
          title: 'Shops below, apartments above',
          text: 'Common stairs, hallways and entries shared with apartments upstairs. Scheduling must respect residents too.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching the Coating to Brick, Metal, Concrete and Drywall',
      columns: ['Surface', 'Concern', 'Approach'],
      rows: [
        ['Brick exterior', 'Moisture moves through masonry; sealed paint can trap it', 'Use breathable masonry coatings and repair mortar first.'],
        ['Metal doors and rails', 'Rust, wear and handling', 'Remove rust, prime with a metal primer and use a durable enamel.'],
        ['Interior walls in high-traffic halls', 'Scuffs and frequent cleaning', 'Washable satin or eggshell finish.'],
        ['Concrete floors', 'Abrasion and spills', 'Floor-grade coating after cleaning and profile prep.'],
        ['Exposed ceilings and ducts', 'Overspray and access', 'Spray with careful masking; plan the sequence.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Older Brick and Wood Commercial Buildings',
      paragraphs: [
        'Brick walls breathe. A coating that seals the face traps water inside and spalls the brick during freeze and thaw. If your building has previously painted brick, ask what is already there before choosing a product. Breathable masonry coatings and sound mortar are the safer foundation.',
        'Wood trim and cornices on older storefronts take the weather directly. Rotted sections need carpentry before paint, and lead-safe methods apply to pre-1978 buildings, including commercial ones. The surface may carry many coats, so prep is much of the job.',
        'Since downtown Clinton is a National Register historic district, ask the town whether any local review applies to exterior changes at your address. We have not verified a specific local rule for this page, so confirm with the town before you commit to colors or materials.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Requesting a Commercial Estimate',
      items: [
        'Are you the owner or a tenant, and who approves exterior changes?',
        'Which areas must stay open and what are the quiet hours?',
        'Is the building pre-1978, and are there records of earlier paint testing?',
        'Do you need to match existing brand or sign colors?',
        'What access is needed: lifts, scaffolds or ladders?',
        'Are there fire-rated doors, sprinklers or alarms to protect?',
        'Do you want a phased schedule with a separate quote per phase?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Commercial Jobs in a Mill Town',
      items: [
        {
          title: 'Quiet-month interior repaints',
          text: 'Interior work in retail and office space, often during slower business months.',
        },
        {
          title: 'Masonry repair first',
          text: 'Exterior planning, masonry repair and early exterior starts once surfaces dry.',
        },
        {
          title: 'Storefront trim season',
          text: 'Main exterior season for storefronts and trim; plan around events and foot traffic.',
        },
        {
          title: 'Beat the cold, then refresh interiors',
          text: 'Finish exterior work before cold sets in, and schedule interior refreshes before the holiday trade.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Clinton storefront be painted without closing the business?',
      a: 'Often yes. Work is split into zones and noisy or smelly steps move to evenings or weekends. A short closure may still be needed for floors or fumes.',
    },
    {
      q: 'Is it safe to paint over old brick on a downtown building?',
      a: 'It depends on what is on the brick now. Sealing coatings can trap moisture. Breathable masonry products and repaired mortar are the safer path, and a painter should ask about the existing coating.',
    },
    {
      q: 'Do commercial buildings need lead-safe work too?',
      a: 'Lead rules are mainly about housing and child-occupied facilities, but older commercial buildings can still contain lead paint. Safe practices protect workers and tenants, so ask how it is handled.',
    },
    {
      q: 'Does a historic district affect a commercial paint color in Clinton?',
      a: 'It may. Downtown is in a National Register district, which by itself does not limit private owners, but local rules might. Check with the town for your address.',
    },
    {
      q: 'Can a painter work around a landlord and several tenants in one building?',
      a: 'Yes, with a plan. Shared halls and stairs are scheduled around tenants and notices go out in advance. The owner usually approves common areas while each tenant approves their own space.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Clinton',
      href: '/clinton/exterior-painting',
      note: 'Siding, trim and weather prep that also applies to many storefronts.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your building and schedule.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'Larger buildings and a bigger business district to the south.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'clinton',
  title: 'House & Commercial Painters in Clinton, MA',
  description:
    'Painting in Clinton, MA: interior, exterior, cabinet refinishing and commercial work for a river-valley mill town. See each service, request an estimate.',
  h1: 'Painting in Clinton, Massachusetts',
  lede:
    'A river-valley mill town with Victorian-era houses and brick commercial blocks. This page maps how painting works here and where to read more.',
  intro: [
    'Clinton, in Worcester County about 13 miles north of Worcester, grew up along the South Branch of the Nashua River. The Bigelow brothers opened a gingham mill in 1843, carpet weaving followed, and the town was incorporated in 1850. Today about 15,400 people live here, and the old mills are still part of the landscape.',
    'Mass Painters Pro serves Massachusetts, including Clinton, with interior painting, exterior painting, cabinet refinishing and commercial painting. People request a free estimate through the form on the site. This page is the overview; each service has its own page with the details for Clinton.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Makes Painting in Clinton Different',
      paragraphs: [
        'Two things stand out. The first is age: a town that industrialized from the 1840s has many wood-framed houses, older plaster interiors and trim with decades of paint. The second is water. The Nashua River runs through town, the Wachusett Reservoir lies south of the center, and roughly 1.6 of Clinton’s 7.3 square miles is water. Moist valley air and shaded walls shorten the life of exterior paint.',
        'Together they shape how a job is done. Prep takes a larger share of the work than the painting does, and the method changes with the age of the house. Before 1978, lead-safe practices apply; on wood, mildew washing and priming bare spots decide how long the paint lasts.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Painting Services Available in Clinton',
      items: [
        {
          title: 'Plaster rooms and painted casings',
          text: 'Plaster repair, trim and lead-safe prep in older houses. See the interior page for rooms, finishes and walkthrough notes.',
        },
        {
          title: 'Siding and river-valley damp',
          text: 'Washing, scraping, wood repair and priming for river-valley moisture. The exterior page covers siding types and the season window.',
        },
        {
          title: 'Renewing cabinets that are still sound',
          text: 'Renewing sound kitchen cabinets instead of replacing them, with notes on degreasing, doors and hardware.',
        },
        {
          title: 'Shops, offices and mill buildings',
          text: 'Storefronts, offices and mill-era buildings, planned around business hours.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Fits Your Clinton Property',
      columns: ['Your situation', 'Start with', 'Why'],
      rows: [
        ['Peeling clapboard or shaded north wall', 'Exterior painting', 'Moisture and prep decide the outcome.'],
        ['Cracked plaster and worn trim', 'Interior painting', 'Repairs come before color.'],
        ['Dated kitchen with solid boxes', 'Cabinet refinishing', 'Cheaper and faster than a remodel.'],
        ['Storefront or office suite', 'Commercial painting', 'Scheduling around customers matters most.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Request to Finished Walls',
      steps: [
        {
          title: 'Send the request form',
          desc: 'Describe the property, the rooms or walls involved and rough timing on the site’s form.',
        },
        {
          title: 'Walk the property',
          desc: 'The scope is set on site: age of the house, surfaces, repairs and what stays untouched.',
        },
        {
          title: 'Agree the scope and color plan',
          desc: 'Prep, number of coats and finishes are written out, and colors are tested on the wall.',
        },
        {
          title: 'Work in order',
          desc: 'Protection and repairs first, then primer and finish coats, then a final walkthrough.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Quick Checks for Clinton Homeowners',
      items: [
        'Look at the north side of the house for mildew, peeling or soft wood.',
        'Test window sills and trim bottoms with a screwdriver tip for rot.',
        'Find out the year your house was built, since pre-1978 means lead-safe rules.',
        'Note ceiling stains and confirm the leak is fixed.',
        'Look at the cabinets near the stove for grease and wear.',
        'If you own a storefront, ask the town whether review applies to exterior changes.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Clinton',
      items: [
        {
          title: 'Cold-season indoor projects',
          text: 'Interior rooms, cabinets and planning. Pick colors and book spring work.',
        },
        {
          title: 'Waiting on the thaw',
          text: 'Wait for siding to dry, then begin exterior prep as nights warm.',
        },
        {
          title: 'Dry weeks for outside work',
          text: 'The main exterior season, helped by long dry days.',
        },
        {
          title: 'Late-year handoff to interiors',
          text: 'Finish exteriors early, then turn to interiors as the weather cools.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do you paint homes and businesses in Clinton, Massachusetts?',
      a: 'Yes. Mass Painters Pro serves Massachusetts and offers interior painting, exterior painting, cabinet refinishing and commercial painting. You can request a free estimate with the online form.',
    },
    {
      q: 'What is the best time of year to repaint a house in a river town like Clinton?',
      a: 'Exterior work goes well in dry spells between late spring and early fall. Shaded, damp walls need extra drying time, so the schedule should allow for it.',
    },
    {
      q: 'Why do older Clinton houses need so much prep before painting?',
      a: 'Decades of paint, plaster cracks and moisture damage all affect how a new coat holds. Prep is where most of the lasting results come from.',
    },
    {
      q: 'Is a free estimate really free?',
      a: 'Requesting an estimate through the site’s form is free. The estimate itself describes the scope that would be done.',
    },
    {
      q: 'Does Clinton’s historic downtown limit what I can paint?',
      a: 'Downtown is a National Register historic district. That listing alone does not restrict private owners, but local rules might apply. Check with the town for your address.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Clinton',
      href: '/clinton/interior-painting',
      note: 'Plaster, trim and lead-safe prep in older homes.',
    },
    {
      label: 'Exterior painting in Clinton',
      href: '/clinton/exterior-painting',
      note: 'Moisture, mildew and siding prep.',
    },
    {
      label: 'Cabinet refinishing in Clinton',
      href: '/clinton/cabinet-refinishing',
      note: 'Refinish solid cabinets instead of replacing them.',
    },
    {
      label: 'Commercial painting in Clinton',
      href: '/clinton/commercial-painting',
      note: 'Storefronts and mill-era buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form for any Clinton project.',
    },
  ],
};

export const clintonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const clintonHub: LocalPage = hub;
