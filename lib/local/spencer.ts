import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SPENCER, MA — local content.
 *
 * Sources opened for this town:
 *  - Spencer Town Center Historic District (NRHP, 1986; expanded 2003; East Main
 *    Street–Cherry Street district): en.wikipedia.org/wiki/Spencer_Town_Center_Historic_District
 *  - Spencer overview (incorporated 1753, Route 9 / Route 31 / Route 49, Seven Mile
 *    River, wire and shoe industry, Burncoat Pond Wildlife Sanctuary, Spencer State
 *    Forest / Howe State Park, ZIP 01562): en.wikipedia.org/wiki/Spencer,_Massachusetts
 *  - Villages (North Spencer, Hillsville, Upper and Lower Wire Village): Massachusetts
 *    Historical Commission reconnaissance survey summary for Spencer
 *  - EPA Renovation, Repair and Painting (RRP) Rule: epa.gov/lead/renovation-repair-and-painting-program
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'EPA banned lead-based paint for use in homes in 1978, and roughly three-quarters of U.S. homes built before that year still contain some of it.',
    'The RRP Rule requires anyone paid to disturb painted surfaces in a pre-1978 home, childcare facility or preschool to be certified, with workers trained in lead-safe work practices.',
    'That requirement covers every firm, including sole proprietorships, so it applies to a painter scraping or sanding old trim just as much as to a remodeler.',
    'Peeling, chipping or cracking lead paint, especially on friction surfaces such as window sills and doors, produces the chips and dust that become a hazard.',
  ],
};

const EPA_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'A federal ban on lead-based paint in homes took effect in 1978, so a Spencer house older than that may have it under later coats.',
    'Whoever is paid to disturb paint inside a pre-1978 home must hold the EPA certification, and the workers must be trained in lead-safe methods.',
    'Window sills, doors and other surfaces that rub or slide are the places where worn lead paint most easily turns into dust.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'EPA reports that about three out of four American homes built before 1978 still contain some lead-based paint.',
    'The RRP Rule says a paid contractor who scrapes or sands painted surfaces on such a house needs certification for the firm and lead-safe training for the crew.',
    'The requirement is not limited to large companies: a one-person painting business falls under it too.',
    'Chipping or cracking paint outdoors, along siding edges and trim, is the typical source of lead chips in the soil and on the ground.',
  ],
};

const EPA_COM: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'EPA’s program is aimed at housing and child-occupied facilities built before 1978, meaning childcare centers and preschools.',
    'A Spencer building that mixes apartments above a shop, or that houses a childcare or preschool space, can therefore be covered even though it is a commercial property.',
    'In general the rule does not reach a purely commercial building with no residential or child-occupied part, so the building’s use should be confirmed before work is scoped.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead RRP Program',
  rules: [
    'Any pre-1978 house, apartment or childcare space where paint will be disturbed falls under EPA’s lead-safe painting program.',
    'Painters paid for that work have to be certified, and their crew has to be trained in the methods that keep dust contained.',
    'Ask to see how a contractor plans to follow it on your address before signing.',
  ],
};

export const spencerProfile: CityProfile = {
  slug: 'spencer',
  county: 'Worcester County',
  zips: ['01562'],
  areas: [
    'Spencer center (Main Street, Maple Street, Pleasant Street)',
    'East Main Street and Cherry Street',
    'North Spencer',
    'Hillsville',
    'Upper Wire Village',
    'Lower Wire Village',
  ],
  housing:
    'Spencer grew from a farming town into a mill town in the 19th century, when textile, wire and boot-and-shoe businesses filled the center. The National Register district around Main Street reflects that peak in the last quarter of the 1800s, and its 2003 expansions added residential streets such as Grove, Prouty, Pleasant and High Street plus industrial blocks on Cherry, Wall and Mechanic Streets. Around the center the stock is older wood-frame houses and mill-era multi-families; farther out are farmhouses, mid-century capes and ranches, and cottages near the ponds.',
  ground:
    'Spencer sits at roughly 925 feet of elevation in central Worcester County, an exposed upland with cold winters and heavy freeze-thaw cycling. The Seven Mile River, the town’s greatest source of waterpower, and brooks such as the Turkey Hill Brook corridor shaped the old mill villages, so older buildings in low spots sit near moving water. About 1.2 square miles of the town is water, including ponds such as Browning Pond and Thompson Pond, which means damp air, shaded north walls and mildew on exterior paint.',
  landmarks: [
    'Spencer Town Center Historic District (National Register, listed 1986)',
    'East Main Street–Cherry Street Historic District',
    'Memorial Town Hall on Main Street at Maple Street',
    'Luther Hill Park',
    'Burncoat Pond Wildlife Sanctuary (Mass Audubon)',
    'Spencer State Forest / Howe State Park, birthplace of inventor Elias Howe',
    'Seven Mile River',
    'Browning Pond and Thompson Pond',
  ],
  roads: ['Route 9 (Main Street)', 'Route 31 (Maple and Pleasant Streets)', 'Route 49'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'spencer/interior-painting',
  title: 'Interior Painting in Spencer, MA: Mill-Era Homes',
  description:
    'Interior painting for Spencer, MA homes: plaster walls, old trim and lead-safe prep in pre-1978 houses near Main Street, Wire Village and the ponds.',
  h1: 'Interior Painting for Spencer, Massachusetts Homes',
  lede:
    'Plaster repair, trim stripping decisions and lead-safe prep for the mill-era houses, farmhouses and pond cottages that make up Spencer.',
  intro: [
    'Spencer was a farming town until the 1800s, then filled up fast with wire mills, shoe shops and the housing that went with them. Walk the streets around the center and you pass two-story wood-frame houses and multi-families from that boom, many of them inside the Spencer Town Center Historic District, whose period of historic interest is the last quarter of the 19th century. A house from that era has been repainted many times, and every coat is part of what a new painter has to deal with.',
    'That is the real interior question here. It is rarely which color to pick. It is what is under the paint: plaster that has been patched since the mill days, window sills with a century of layers, and trim that was likely finished with lead paint before 1978. Good interior work in Spencer starts with an honest look at the surfaces and ends with a finish that stays put through a long, dry heating season.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Rooms in a House That Has Seen the Wire Mills Come and Go',
      paragraphs: [
        'Houses near Main Street, Cherry Street and the old wire villages were built for mill families, and the rooms show it: modest square footage, tall ceilings in the older ones, and walls that were plastered over lath. Plaster over lath does not behave like drywall. It develops hairline cracks as the frame moves, and in rooms above a kitchen or bathroom it can loosen from the lath and bulge.',
        'A painter who rolls straight over those spots gets a finish that cracks again by the next winter. The better order is to tap-test the walls, remove what is loose, patch with the right compound, prime the patches so they do not flash through the topcoat, and only then paint. In a house that has also been wallpapered at some point, add the work of finding out whether the paper was applied to bare plaster or to old paint.',
        'Outside the center, the housing mix changes. Farmhouses and capes from earlier decades and the mid-century ranches on the roads toward North Spencer and Hillsville tend to have drywall additions attached to older plaster rooms, so one house can need two different prep approaches.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Spencer Houses and the Federal Lead-Safe Rule',
      intro:
        'Most of the older housing in this town was built before lead paint was banned, so the EPA rule below applies to a large share of the interior jobs here.',
      permit: EPA_INT,
    },
    {
      kind: 'cards',
      heading: 'What Spencer Interiors Usually Hide Behind the Paint',
      intro: 'Four conditions that come up again and again in houses of this age and construction.',
      items: [
        {
          title: 'Window sills worn through to bare wood',
          text: 'Sills take condensation, sun and constant opening. Old layers chip first here, which is also where lead dust is most likely to form on a pre-1978 house.',
        },
        {
          title: 'Plaster cracks that follow the lath',
          text: 'Long straight cracks mirror the lath underneath. They are structural movement, not a paint failure, so they need tape or mesh and compound rather than caulk.',
        },
        {
          title: 'Stained ceilings under old roof lines',
          text: 'Water stains that have dried still bleed through ordinary paint. The leak has to be found and fixed first, then the stain sealed with a stain-blocking primer.',
        },
        {
          title: 'Paint that was applied over wallpaper glue',
          text: 'Leftover paste causes bubbling a few months after repainting. Washing the walls and priming before painting prevents it.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'A Room-by-Room Order of Work for an Older Spencer Home',
      intro: 'How a careful interior job tends to run, from first walkthrough to the last coat.',
      steps: [
        {
          title: 'Walk the house and test the paint',
          desc: 'Note the build year, check for chipping on sills and doors, and decide before any sanding whether lead-safe practices apply.',
        },
        {
          title: 'Protect what stays',
          desc: 'Floors covered, furniture moved to the room center and wrapped, vents and fixtures masked, and plastic barriers up where dust has to be contained.',
        },
        {
          title: 'Repair plaster and trim',
          desc: 'Loose plaster removed, cracks reinforced, nail pops reset, rotten sill sections replaced or filled, and gaps at trim caulked.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Bare patches, stains, glossy old oil trim and repaired plaster each get the primer that suits the surface instead of one coat for everything.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished work, and trim last gives the cleanest lines against cured wall paint.',
        },
        {
          title: 'Clean up and walk it with you',
          desc: 'Tape pulled while the paint is still slightly soft, touch-ups marked and fixed, and debris removed from the house.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Spencer Rooms, Ranked by Where They Go',
      intro: 'A finish should match how the room is used, and in an older house also how forgiving the wall surface is.',
      columns: ['Room or surface', 'Finish to consider', 'Why it suits an older home'],
      rows: [
        ['Plaster living room and bedroom walls', 'Matte or eggshell', 'Low sheen hides the waves that old plaster always has.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and tolerates steam, which matters in a house with limited ventilation.'],
        ['Window and door trim', 'Semi-gloss', 'Holds up to handling and gives crisp edges against walls.'],
        ['Ceilings', 'Flat', 'Hides roller marks and the small flaws of old ceiling plaster.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire an Interior Painter in Spencer',
      intro: 'Questions that separate a thorough bid from a quick one on an older house.',
      items: [
        'Does the painter ask when the house was built and explain how pre-1978 paint will be handled?',
        'Will loose plaster be repaired or only covered?',
        'Which primers are planned for stains, bare wood and glossy trim?',
        'How are rooms sealed off so sanding dust stays contained?',
        'Is furniture moving and floor protection included?',
        'What happens if the walls turn out worse than they looked at the estimate?',
        'How many coats are planned on walls going from dark to light?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Spencer house need lead-safe painting practices?',
      a: 'If the house was built before 1978, federal EPA rules require firms paid to disturb painted surfaces to be certified in lead-safe work practices. Much of Spencer’s older housing near the center and the former wire villages falls in that group, so ask any painter how they will handle sanding, scraping and cleanup.',
    },
    {
      q: 'Can plaster walls in an old mill-town house be painted, or do they need to be replaced?',
      a: 'In most cases plaster can be repaired and painted. Loose sections are removed, cracks are reinforced and filled, and the walls are primed before the finish coat. Replacement is usually only considered when large areas have pulled away from the lath.',
    },
    {
      q: 'Why does paint peel on the walls of our Spencer bathroom?',
      a: 'Moisture is the usual cause. Steam with no exhaust fan, or an exhaust fan that vents into the attic, keeps the walls damp and breaks the bond of the paint. A bath-rated primer and satin finish help, but venting the moisture outdoors is what prevents a repeat.',
    },
    {
      q: 'Is it worth stripping old painted woodwork in a Victorian-era house?',
      a: 'Sometimes, but not always. Stripping lead-painted trim creates the most dust and cost. Careful scraping of loose paint, sanding the edges smooth, priming and repainting is often enough, and stripping makes the most sense on detailed pieces where many layers have blurred the profile.',
    },
    {
      q: 'What should I do about paint on a ceiling below an old leak?',
      a: 'Find and fix the source first. Once the area is dry, a stain-blocking primer is applied before the ceiling paint, because ordinary paint lets the old stain show through again within a few weeks.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Spencer',
      href: '/spencer/exterior-painting',
      note: 'Siding and trim on the same older houses, planned for upland weather.',
    },
    {
      label: 'Cabinet refinishing in Spencer',
      href: '/spencer/cabinet-refinishing',
      note: 'Kitchens in older homes often get repainted walls and refinished cabinets together.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what pre-1978 paint means for a homeowner.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'The nearby city, with a different mix of triple-deckers and older multi-families.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'spencer/exterior-painting',
  title: 'Exterior Painting in Spencer, MA: Upland Weather',
  description:
    'Exterior house painting in Spencer, MA: clapboard, shingle and trim prep for a 925-foot upland with deep freezes, pond humidity and short paint seasons.',
  h1: 'Exterior House Painting in Spencer, MA',
  lede:
    'Scraping, priming and repainting for a town that sits high in Worcester County, where winters are hard and the paint season is shorter than people expect.',
  intro: [
    'Spencer sits at about 925 feet, on open upland in the middle of Worcester County. That elevation matters to a house painter. Wind comes across the fields and over the ponds, winters bring many freeze and thaw cycles, and a north wall on a shaded lot can stay damp long after the south side has dried. Paint on a Spencer house works harder than the same paint in a sheltered valley town.',
    'The housing makes it more demanding. Around Main Street, Cherry Street and the old wire villages there are wood-frame houses from the mill era with clapboard, window casings and porch trim that were painted many times. Farther out are farmhouses and capes, and cottages that sit close to the water. Each one fails in its own way, and a good estimate starts with reading the walls rather than counting the gallons.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When the Paint Actually Dries in Spencer',
      intro: 'Exterior coatings have temperature and moisture limits, and an upland town reaches them early and leaves them late.',
      items: [
        {
          title: 'Mud season into May',
          text: 'Walls are still holding winter moisture. Scraping and wood repair can start, but painting waits for several dry days and daytime temperatures that stay above the label minimum.',
        },
        {
          title: 'Late May and the long June days',
          text: 'The most dependable stretch for a full repaint: warm days, lower humidity and long evenings before the summer haze and pond humidity set in.',
        },
        {
          title: 'Dew and thunderstorms in midsummer',
          text: 'Good drying, but morning dew on shaded walls and afternoon thunderstorms mean schedules have to flex. South-facing walls in direct sun are painted in the morning to avoid blistering.',
        },
        {
          title: 'The cool-night window of early autumn',
          text: 'A second strong window, with cool nights. Cold mornings delay the start of work, and cold nights can affect curing, so crews watch the overnight low.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Why Spencer Siding Fails Where It Does',
      intro: 'The same handful of problems show up across the town.',
      items: [
        {
          title: 'North walls under the trees',
          text: 'Moss and mildew build up where the sun does not reach. The surface has to be washed and treated, or the new paint grows the same film within a couple of seasons.',
        },
        {
          title: 'Window casings with failed caulk',
          text: 'Water gets behind the casing and into the wood. Peeling at the lower corners of a window is the first sign that moisture is already in the frame.',
        },
        {
          title: 'Porch floors and columns of mill-era houses',
          text: 'Horizontal surfaces hold water. Bare floorboards and column bases rot first, and need wood repair and an exterior-grade floor coating, not wall paint.',
        },
        {
          title: 'Lakeside cottages with thin old paint',
          text: 'Close to a pond, constant humidity makes paint chalk and peel faster. Cottages that were used only in summer often have layers that never bonded well.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Spencer and How Each One Takes Paint',
      columns: ['Siding', 'Where you see it', 'What it needs'],
      rows: [
        ['Painted wood clapboard', 'Mill-era houses near the center and in the wire villages', 'Scraping to sound paint, spot priming of bare wood and two finish coats; replace boards that have soft spots.'],
        ['Wood shingles', 'Capes and cottages, sometimes in the gables of larger houses', 'Gentle washing, since pressure can lift them, a penetrating primer and a coating that lets the wood breathe.'],
        ['Aluminum and vinyl siding', 'Many mid-century houses that were resided', 'Cleaning and, for aluminum that has chalked, a bonding primer. Vinyl needs paint rated for its heat movement.'],
        ['Cedar or T1-11 panels', 'Ranches and homes built in the 1960s and 1970s', 'Close attention to bottom edges and joints, where moisture wicks up and the panel layers separate.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Spencer Exteriors and the Lead-Safe Rule',
      intro:
        'Exterior scraping is where most lead dust is released on an older house, so the federal rule below matters most outdoors.',
      permit: EPA_EXT,
    },
    {
      kind: 'steps',
      heading: 'From First Scrape to Final Coat on a Spencer Clapboard House',
      steps: [
        {
          title: 'Wash and check for rot',
          desc: 'Low-pressure wash removes dirt and chalk, then a screwdriver test on sills, corners and porch bases finds soft wood before any paint is bought.',
        },
        {
          title: 'Scrape and sand to a sound edge',
          desc: 'Loose paint comes off down to a firm layer, and edges are feathered so the repaint does not show a ridge.',
        },
        {
          title: 'Repair wood and renew caulk',
          desc: 'Rotted pieces are replaced or filled, nail holes are filled, and joints that move are caulked with a flexible exterior sealant.',
        },
        {
          title: 'Prime bare and repaired areas',
          desc: 'Spot priming where wood shows through, and a full coat of primer when the old paint is chalky or the color change is large.',
        },
        {
          title: 'Two finish coats in dry conditions',
          desc: 'Body first, then trim, with the weather forecast set as the schedule. Wet mornings mean waiting, not rushing.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Near the Ponds, Brooks and Open Fields',
      paragraphs: [
        'Spencer has about 1.2 square miles of water, and houses near Browning Pond, Thompson Pond and the brooks that fed the old wire mills live in a damper microclimate than houses on a dry hilltop. Mildew shows up sooner, wood stays wet longer and paint that would last a decade inland can show wear in six or seven years.',
        'The practical answer is detail work. Get gutters clear so water does not run down the siding, keep shrubs trimmed back at least a foot from the walls, and have the bottom ends of boards primed on all sides. A breathable coating on the wood and a mildew-resistant finish on shaded walls buy more life than an extra coat on the sunny side.',
        'Open ground matters too. Wind-driven rain on an exposed upland lot pushes water into joints and under loose paint, which is why caulking and tight trim count for more here than in a sheltered neighborhood.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Walk Around Your Spencer House Before Getting Estimates',
      items: [
        'Press a screwdriver into window sills, corner boards and the bottoms of porch posts to check for soft wood.',
        'Look for peeling that starts at joints, since that points to moisture entering rather than a tired finish.',
        'Check for black or green growth on the north and east sides, and ask how it will be treated.',
        'Find out the age of the house, and ask how the painter handles scraping on pre-1978 paint.',
        'Note any gutters that overflow onto the siding.',
        'Ask which months the painter schedules exterior work and what happens when the weather turns.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the best time of year to paint the outside of a house in Spencer?',
      a: 'Late May through June and again in September into early October are usually the most dependable windows. At about 925 feet of elevation, nights cool off early in fall and the ground holds moisture into spring, so the temperature on the paint label is worth checking against the actual forecast.',
    },
    {
      q: 'How often should a Spencer house be repainted?',
      a: 'It depends on the siding, the exposure and how well the last job was prepped. Shaded and pond-side walls tend to wear first, while a sunny wall may last noticeably longer. Look for chalking, peeling at joints and exposed wood rather than counting years.',
    },
    {
      q: 'Is mildew on my siding a reason to repaint right away?',
      a: 'Not necessarily. Mildew can be washed and treated, and if the paint underneath is sound the house may not need a full repaint. If paint is also peeling or the wood is soft, it is time to plan the work.',
    },
    {
      q: 'Can I paint vinyl or aluminum siding on an older Spencer house?',
      a: 'Often yes. Aluminum that has faded or chalked takes paint well after cleaning and a bonding primer. Vinyl can be painted too, but the color needs to be one the manufacturer allows for that siding, because dark colors absorb heat and can warp it.',
    },
    {
      q: 'Does the historic district restrict what I can paint on my house?',
      a: 'The Spencer Town Center Historic District is a National Register listing, which on its own does not set rules for private homeowners. If you are unsure whether any local review applies to your street, ask the town before choosing colors or changing materials.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Spencer',
      href: '/spencer/interior-painting',
      note: 'The inside of the same older houses: plaster, trim and lead-safe prep.',
    },
    {
      label: 'Spencer painting overview',
      href: '/spencer',
      note: 'All four painting services and how they fit the town.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How freeze-thaw and humidity should shape the product you pick.',
    },
    {
      label: 'Exterior painting in Grafton',
      href: '/grafton/exterior-painting',
      note: 'A nearby Worcester County town with its own mix of older homes.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'spencer/cabinet-refinishing',
  title: 'Cabinet Refinishing in Spencer, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Spencer, MA: worn oak and painted-over cabinets in mill-era homes, capes and ranches, plus when replacement makes sense.',
  h1: 'Kitchen Cabinet Refinishing in Spencer, MA',
  lede:
    'Painted and sprayed cabinet finishes for the compact kitchens of Spencer’s older homes, and an honest look at when refinishing beats replacing.',
  intro: [
    'Kitchens in Spencer tend to be older than the dishes in them. In the mill-era houses near Main Street, the kitchen was often carved out of a back room or added later, with cabinets from whichever decade the last remodel happened. In the capes and ranches built in the middle of the last century, the original wood or painted-metal cabinets may still be in place, with doors that have been repainted by every owner since.',
    'A lot of those boxes are solid. The doors are worn, the finish is tired, and the layout is workable even if the color is not. That is the case where refinishing earns its place: you keep the cabinet frames and the working footprint, and change the look with new paint, new hardware and sometimes new doors.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Choice Looks in a Spencer Kitchen',
      intro: 'The right answer depends on the condition of the boxes and whether the layout works.',
      columns: ['Situation', 'Refinishing', 'Replacing'],
      rows: [
        ['Solid wood boxes, dated finish', 'Strong fit: the structure is sound and a new finish changes the look.', 'Rarely needed for looks alone.'],
        ['Swollen or water-damaged bases', 'Limited: damaged boxes need repair or replacement first.', 'Often the better call under sinks and dishwashers.'],
        ['Awkward layout in a small mill-era kitchen', 'Does not change the layout.', 'Makes sense if you want to reconfigure the room.'],
        ['Laminate or thermofoil that is peeling', 'Possible with the right prep and bonding primer, but results vary.', 'Often cleaner when thermofoil is delaminating widely.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Cabinets Inherited From a Cape, a Ranch or a Two-Family',
      paragraphs: [
        'Spencer’s mid-century capes and ranches usually have small kitchens built around a single run of cabinets and a window over the sink. The doors on those cabinets tend to be flat or simple raised panel, and many have been painted two or three times, sometimes in gloss paint that has yellowed. Layers like that are what a refinisher has to scrape, sand and degrease before anything new will hold.',
        'In the older two-family and mill-era houses, kitchens sometimes carry cabinets from several periods side by side, with an older built-in on one wall and a newer set on another. Refinishing is one of the few ways to make them look like one kitchen without tearing everything out.',
        'In both cases the first step is a close look at the hinges, drawer boxes and the bottoms of the sink-base cabinets. Those parts tell you more about whether refinishing makes sense than any door does.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Spencer Kitchen During a Refinish',
      intro: 'The kitchen is the part of the house you cannot easily live without, so the order of work matters.',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts are numbered so they go back where they came from, and hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease and sand in a protected space',
          desc: 'Years of cooking film on a Spencer kitchen’s upper cabinets will make new paint fail if it is not removed first.',
        },
        {
          title: 'Repair dents, open grain and old hardware holes',
          desc: 'Fillers and wood repair are used where they will be seen, and grain is filled on oak if a smooth finish is wanted.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A bonding primer holds to glossy and old oil finishes, and a stain-blocking primer keeps wood tannin from coming through light colors.',
        },
        {
          title: 'Apply the finish in controlled conditions',
          desc: 'Sprayed or finely rolled coats with proper drying time between them, so the surface cures rather than just feeling dry.',
        },
        {
          title: 'Rehang, adjust and reinstall hardware',
          desc: 'Doors are aligned, soft-close hinges or new pulls are fitted, and the kitchen is returned to use with cure time explained.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Problems Common in Older Spencer Kitchens',
      items: [
        {
          title: 'Yellowed gloss paint',
          text: 'Old oil-based gloss turns amber near the stove and in sunny kitchens. It has to be dulled and primed, because a new coat over shine peels.',
        },
        {
          title: 'Oak that shows its grain through paint',
          text: 'Open-grain oak leaves a textured look under paint. It can be filled for a smooth finish or left as a deliberate look.',
        },
        {
          title: 'Worn edges around pulls',
          text: 'The spots touched most are where paint wears first. Hard-wearing cabinet enamel and a full cure help them last.',
        },
        {
          title: 'Doors that have warped with the seasons',
          text: 'Houses with big temperature swings move wood. Slightly warped doors can sometimes be adjusted at the hinge; badly warped ones are better replaced.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Checking Your Spencer Cabinets Before You Ask for a Quote',
      items: [
        'Open the sink base and look for swelling, soft panels or dark stains.',
        'Check that drawers slide and the boxes are not pulling away from the wall.',
        'Note whether the doors are solid wood, veneer, laminate or thermofoil.',
        'Decide whether you want to keep the layout or change it.',
        'Choose a few colors and look at them at different times of day in your own light.',
        'Ask about drying and cure time, and how long you can expect to go without full use of the cabinets.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning a Kitchen Refinish Around a Spencer Year',
      items: [
        {
          title: 'Winter, with closed windows',
          text: 'Dry, heated air helps coatings cure, though ventilation has to be planned with the windows shut.',
        },
        {
          title: 'Spring humidity',
          text: 'Damp weeks slow drying, so finish coats are scheduled with the weather in mind.',
        },
        {
          title: 'Summer cookouts and canning',
          text: 'Families who cook heavily in summer should leave a few days after the last coat before heavy use.',
        },
        {
          title: 'Cure time before the November cooking rush',
          text: 'Fall projects need to finish early enough for the cure to be complete before the kitchen is in full use.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painted-over oak cabinets in an older Spencer house be refinished?',
      a: 'Usually yes. Gloss paint is dulled and primed, and the grain can be filled for a smoother look. How well it turns out depends on how many layers are on the doors and whether the wood underneath is sound.',
    },
    {
      q: 'Will refinished cabinets hold up in a busy family kitchen?',
      a: 'A properly prepped and cured cabinet enamel holds up well. Most of the durability comes from degreasing, a bonding primer and giving the finish time to cure before heavy use, not from the color itself.',
    },
    {
      q: 'Is it worth refinishing cabinets when the kitchen in my cape is very small?',
      a: 'Often yes, because the layout of a small kitchen is already tight. If the boxes are sound, refinishing and adding new hardware can change how the room feels without the cost and mess of full replacement.',
    },
    {
      q: 'What if the cabinets under my sink are water damaged?',
      a: 'Those boxes usually need to be repaired or replaced before refinishing. Fresh paint over swollen particleboard will not hold, so it is better to fix the base cabinets and refinish the rest to match.',
    },
    {
      q: 'Do I have to move out of the kitchen while cabinets are refinished?',
      a: 'You do not have to move out, but the kitchen will be limited for a while. Doors and drawer fronts are usually finished off site or in a protected area, and the cure time before full use is something to ask about up front.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at when each option makes sense.',
    },
    {
      label: 'Interior painting in Spencer',
      href: '/spencer/interior-painting',
      note: 'Kitchen walls and trim are often repainted with the cabinets.',
    },
    {
      label: 'Cabinet refinishing in Shrewsbury',
      href: '/shrewsbury/cabinet-refinishing',
      note: 'A larger neighboring community with newer kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your kitchen and the cabinet condition.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'spencer/commercial-painting',
  title: 'Commercial Painting in Spencer, MA Storefronts',
  description:
    'Commercial painting in Spencer, MA: Main Street storefronts, mill-era buildings and offices on Routes 9 and 31, scheduled around open hours.',
  h1: 'Commercial Painting in Spencer, Massachusetts',
  lede:
    'Storefront, office and mill-building painting along Main Street and the Route 9 and Route 31 corridors, planned around the hours your doors are open.',
  intro: [
    'Spencer’s business life runs along a few roads. Main Street is Route 9, the old east-west trail through the center, and it meets Route 31 at Maple and Pleasant Streets, where the town center grew. Route 49 carries traffic toward the western side of town. The buildings along those roads are a mix: brick and wood storefronts from the late 1800s, former mill and factory space on streets such as Cherry, Wall and Mechanic, and smaller roadside offices and shops.',
    'Painting those buildings is a scheduling job as much as a coating job. A shop on Main Street cannot close for a week, an office has to be usable on Monday, and an exterior has to look finished from the sidewalk by the time the next customer pulls in. The work below is built around that reality.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Along Main Street Without Closing the Doors',
      paragraphs: [
        'Storefronts in the center are part of what makes Spencer’s Town Center Historic District recognizable, and a fresh exterior is one of the cheapest ways to show a business is open and cared for. The trim, window frames, doors and any wood cornice take the most weather, so those are often where the budget goes first, while a brick wall may only need cleaning and spot repair.',
        'Work on the street side is usually done in stages: one bay or one elevation at a time, with signage and entrances kept clear. Where customers still need to reach the door, the paint plan includes a route in and warning signs on wet surfaces, with the entrance finished first or last depending on foot traffic.',
        'Traffic on Route 9 adds its own demands. Dirt and road film settle on a street-facing wall fast, so surfaces are washed before painting and finish coats are chosen for easy cleaning.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types in Spencer and What Each Asks of a Painter',
      items: [
        {
          title: 'Brick-and-wood storefronts in the center',
          text: 'Mixed materials on one facade: masonry that needs breathable treatment, wood trim that needs scraping and priming, and often metal awnings or railings.',
        },
        {
          title: 'Former mill and factory space',
          text: 'High ceilings, large steel windows and old concrete or brick walls. Lifts or scaffolds are common, and surfaces often need heavy cleaning first.',
        },
        {
          title: 'Roadside offices and clinics',
          text: 'Interior work during hours is the challenge: low-odor coatings, protected reception areas and quick turnaround on each room.',
        },
        {
          title: 'Churches, halls and community buildings',
          text: 'Tall interior walls and steeples or large trim runs. Access equipment and a schedule around services or events drive the plan.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around an Occupied Spencer Business',
      intro: 'A typical sequence for work that cannot stop the business.',
      steps: [
        {
          title: 'Walk the space at opening time and closing time',
          desc: 'Seeing how customers and staff move through a building shows where work can happen without blocking them.',
        },
        {
          title: 'Split the building into zones',
          desc: 'Back-of-house first, then sales floor or offices, with each zone finished and returned to use before the next begins.',
        },
        {
          title: 'Choose low-odor products and plan ventilation',
          desc: 'In an older building with limited airflow, the choice of coating and fans decides whether staff can stay.',
        },
        {
          title: 'Work evenings, early mornings or weekends where needed',
          desc: 'After-hours blocks keep public areas clear. The exact hours are agreed with the owner in advance.',
        },
        {
          title: 'Final walk-through before reopening',
          desc: 'Touch-ups, cleaning and a check of every door, rail and counter so the space opens looking finished.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior Versus Exterior Commercial Jobs in Spencer',
      columns: ['Question', 'Interior work', 'Exterior work'],
      rows: [
        ['When can it be done?', 'Evenings, weekends or in occupied zones', 'Late spring through early fall, when it is dry and warm enough'],
        ['Main constraint', 'Odor, dust and access for customers', 'Weather and sidewalk or parking disruption'],
        ['Surface prep', 'Patching, cleaning and priming of old walls', 'Washing, scraping, caulking and masonry repair'],
        ['Typical lead time to plan', 'Coordinate with staff schedules and deliveries', 'Coordinate with weather and any signage or awning work'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Spencer Business Owner Should Settle Before Work Starts',
      items: [
        'Which hours can the painter work, and are weekend or evening shifts needed?',
        'Do you own the building, or does the landlord have to approve colors and scope?',
        'Which entrances and walkways must stay open at all times?',
        'Is any painting on a pre-1978 building, and how will old paint be handled?',
        'Who moves inventory, displays and equipment, and who puts them back?',
        'What is the plan if a day of exterior work is lost to rain?',
        'How will you be told when each zone is ready for use?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Commercial Buildings and Lead-Safe Work in Spencer',
      intro:
        'The EPA rule below is written around homes and child-occupied facilities, so check how it applies to your building, especially if a childcare or preschool space is in it.',
      permit: EPA_COM,
    },
    {
      kind: 'seasons',
      heading: 'A Commercial Painting Calendar for Spencer',
      items: [
        {
          title: 'Quiet months for Main Street shops',
          text: 'Interior work in slower months, when retailers and offices have fewer customers.',
        },
        {
          title: 'Dry stretches for Route 9 facades',
          text: 'Exterior repainting of storefronts, with morning starts and a plan for rain delays.',
        },
        {
          title: 'Before Spencer’s first hard frost',
          text: 'A second exterior window before cold nights, plus touch-ups before the busy holiday trade.',
        },
        {
          title: 'The weeks between holiday sales',
          text: 'Interior refreshes between busy sales weeks, when staff and storage can be shifted.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Main Street shop in Spencer stay open while it is being painted?',
      a: 'Often yes, if the work is split into zones and the entrance is planned carefully. Evening or early-morning shifts for interior work also keep public areas clear during opening hours.',
    },
    {
      q: 'Do I need landlord approval to repaint a rented storefront in Spencer?',
      a: 'Check your lease. Many leases require approval for exterior colors and changes, and some require the tenant to return the space in a set condition. Getting that in writing before work begins avoids disputes.',
    },
    {
      q: 'How do you paint a large old mill building with high ceilings?',
      a: 'With lifts or scaffolding for the heights, thorough cleaning of old brick and concrete, and primers chosen for porous or chalky surfaces. Access and safety equipment usually decide the schedule more than the paint itself does.',
    },
    {
      q: 'Is low-odor paint worth it for an office that stays open?',
      a: 'Usually yes. Low-odor coatings let staff and visitors stay in neighboring rooms, and combined with fans and ventilation they make it possible to work in zones without a full shutdown.',
    },
    {
      q: 'What should be in a written commercial painting scope?',
      a: 'Surfaces and areas covered, preparation steps, products and coats, working hours, protection of furnishings, cleanup and how changes are handled. A clear scope is the easiest way to compare bids on an equal footing.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners and managers.',
    },
    {
      label: 'Exterior painting in Spencer',
      href: '/spencer/exterior-painting',
      note: 'Siding, trim and weather planning for buildings of all kinds.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The nearby city, with larger office and industrial buildings.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your building and your hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const spencerHub: LocalPage = {
  key: 'spencer',
  title: 'Painting Contractor in Spencer, MA',
  description:
    'House and business painting in Spencer, MA: interior, exterior, cabinet refinishing and commercial work for mill-era homes, farmhouses and Main Street.',
  h1: 'Painting in Spencer, Massachusetts',
  lede:
    'A guide to painting in a Worcester County mill town: the houses, the weather, and which of our four services fits your project.',
  intro: [
    'Spencer was incorporated in 1753 after splitting from Leicester, and the old Boston Post Road stagecoach route ran through it. The town was later shaped by the Seven Mile River and the mills built along it: shoe factories, textile shops and wire drawing, with the Prouty family among the best-known names. The result is a town whose center is full of late-1800s buildings and whose edges are farmland, ponds and state forest.',
    'That mix is what a painter works with. Mass Painters Pro serves Massachusetts with four services, and this page explains how each one applies in Spencer. Requests start with the free estimate form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, as They Apply in Spencer',
      intro: 'Each service has its own page for Spencer with details on the work.',
      items: [
        {
          title: 'Inside the older houses',
          text: 'Plaster walls, old trim and pre-1978 paint in the mill-era houses around the center. See the Spencer interior painting page for lead-safe prep and finish choices.',
        },
        {
          title: 'Outside on the upland',
          text: 'Clapboard, shingle and trim on an exposed upland with cold winters and pond humidity. The exterior page covers seasons and siding types.',
        },
        {
          title: 'Spencer kitchen doors, drawers and boxes',
          text: 'Compact kitchens in capes, ranches and older two-family houses, and when refinishing makes sense compared with replacing.',
        },
        {
          title: 'Storefronts and mill space',
          text: 'Main Street storefronts, mill-era buildings and roadside offices, scheduled around business hours.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Spencer Through Its Villages and Roads',
      paragraphs: [
        'The town is divided roughly into quarters by Route 31 running north-south and Route 9 running east-west, with Route 49 reaching toward Sturbridge on the western side. The center grew at the junction of Main Street with Pleasant and Maple Streets, and the National Register district around it covers Main Street and surrounding residential and industrial blocks.',
        'Beyond the center are named villages: North Spencer and Hillsville to the north, and Upper and Lower Wire Village along the Turkey Hill Brook corridor, where wire mills once stood. Each area has its own housing character, from tightly spaced mill-worker houses to larger farm lots.',
        'For a homeowner, the location is useful information. A house near the center is likely older and more likely to need lead-safe prep. A house on open ground toward the edge of town will see more wind. A cottage near a pond will see more damp.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule That Touches Most Older Spencer Paint Jobs',
      intro: 'Because so much of the town predates 1978, the federal lead rule is worth knowing before you hire.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'The Spencer Painting Year, in Four Blocks',
      items: [
        {
          title: 'Indoor work while the upland is frozen',
          text: 'Interior projects, cabinet refinishing and planning for spring exterior work.',
        },
        {
          title: 'Once the ground dries',
          text: 'Prime exterior season, once the ground has dried and nights stay warm.',
        },
        {
          title: 'Humid weeks of summer',
          text: 'Exterior touch-ups and commercial exteriors, with humidity and storms in mind.',
        },
        {
          title: 'When the nights cool',
          text: 'A second exterior window, then back indoors as the weather turns.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Spencer Painting Project Started',
      steps: [
        {
          title: 'Decide which service fits',
          desc: 'Read the interior, exterior, cabinet or commercial page for Spencer and note which problems match yours.',
        },
        {
          title: 'Gather basic facts',
          desc: 'Approximate age of the building, the surfaces involved, and anything you already know about moisture or damage.',
        },
        {
          title: 'Fill in the free estimate form',
          desc: 'Describe the work and include photos if you can. Include the street or village so the notes can reflect where the property sits.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check what is included in preparation, products and cleanup before agreeing to anything.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Painting Costs a Spencer Owner in Time, Not Just Money',
      paragraphs: [
        'Painting an older house is slower than most people expect, and the slow part is almost never the painting. It is the preparation: scraping, patching, sanding, priming and waiting for each layer to dry. In a mill-era house with plaster walls and many old coats, the prep can take longer than the finish coats combined.',
        'That is why a written scope matters. Two bids for the same house can differ widely because one includes proper repair and priming and the other assumes the walls are in better shape than they are. Asking what each bid includes is the quickest way to compare them fairly.',
        'Business owners face the same tradeoff from a different angle. A Main Street shop cares less about the number of days than about which days, and whether the front door stays usable. Say so in your request, so the plan can be built around it.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Spencer Painter',
      items: [
        'How will pre-1978 paint be handled on my house?',
        'What preparation is included before the first coat?',
        'Which months does the work fit best, given the weather here?',
        'How are my furnishings, floors and landscaping protected?',
        'How is the written scope laid out, and what happens if conditions change?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Spencer, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Spencer, and you request a free estimate with the form on the site.',
    },
    {
      q: 'How do I ask for a painting estimate in Spencer?',
      a: 'Use the online estimate form. Describe the project, the age of the building if you know it, and attach photos if you have them. The site is form and chat only.',
    },
    {
      q: 'Are older Spencer houses more complicated to paint?',
      a: 'Usually, yes. Many were built before 1978 and carry multiple old coats, plaster walls and wood that has absorbed moisture. Prep takes longer, and lead-safe practices apply.',
    },
    {
      q: 'Does weather in Spencer limit when exterior painting can happen?',
      a: 'Yes. The town sits at about 925 feet and has hard winters, so the dependable exterior windows are late spring through summer and early fall, with schedules adjusted for rain.',
    },
    {
      q: 'Do you work on both homes and businesses in Spencer?',
      a: 'Yes. Interior, exterior and cabinet work serve homeowners, and commercial painting covers storefronts, offices and larger buildings.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Spencer',
      href: '/spencer/interior-painting',
      note: 'Plaster, trim and lead-safe prep for older homes.',
    },
    {
      label: 'Exterior painting in Spencer',
      href: '/spencer/exterior-painting',
      note: 'Siding, weather and seasons for the upland.',
    },
    {
      label: 'Cabinet refinishing in Spencer',
      href: '/spencer/cabinet-refinishing',
      note: 'Kitchen cabinets in capes, ranches and older houses.',
    },
    {
      label: 'Commercial painting in Spencer',
      href: '/spencer/commercial-painting',
      note: 'Storefronts and buildings along Main Street.',
    },
    {
      label: 'Painting in Worcester',
      href: '/worcester',
      note: 'The nearest city to the east along Route 9.',
    },
  ],
};

export const spencerPages: LocalPage[] = [interior, exterior, cabinets, commercial];
