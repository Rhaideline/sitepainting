import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * DOVER, MA — local content.
 *
 * Sources actually opened or read (search results) for this file:
 *  - Wikipedia "Dover, Massachusetts": south bank of the Charles River, about
 *    15 miles southwest of Boston, almost all residential zoning requires 1 acre
 *    or more, first settled 1640, incorporated as a town 1836, Benjamin Caryl
 *    House (about 1777, 107 Dedham St.), Sawin Museum at Centre and Dedham
 *    Streets, population 1,722 (1950) to 4,529 (1970), 5,923 (2020)
 *  - Point2Homes / City-Stats / Homes.com: median year built about 1967-1970,
 *    about 19.5% of homes built before 1940
 *  - doverma.gov recreation and open-space pages (search results): Caryl Park,
 *    Noanet Woodlands access from the Caryl Park lot, Caryl Community Center,
 *    Town House on Springdale Avenue, Channing Pond off Springdale Avenue,
 *    Charles River landings on Riverside Drive and Bridge Street
 *  - Town village center zoning project: businesses in the center are few and
 *    serve residents; consultant noted little retail overall
 *  - EPA Renovation, Repair and Painting program page (opened): see PermitFact
 *  - Dover Historical Commission page and mass.gov lead pages could not be
 *    opened (connection refused / 403), so no permit fact is recorded for them.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified and to use lead-safe work practices.',
    'The requirement covers firms of every size, including sole proprietorships, so a one-person painter working on a 1960s Dover house is covered too.',
    'Homeowners generally are not covered when they work on their own pre-1978 home, but the rule does apply if they rent out all or part of it, run a childcare business there or flip it for profit.',
    'Massachusetts is on EPA’s list of states authorized to run their own RRP program, so ask which state certification your painter holds.',
  ],
};

export const doverProfile: CityProfile = {
  slug: 'dover',
  county: 'Norfolk County',
  zips: ['02030'],
  areas: ['Dover Center', 'Springdale Avenue', 'Dedham Street corridor', 'Farm Street', 'Charles River frontage'],
  housing:
    'Dover is a low-density residential town on the south bank of the Charles River, about 15 miles southwest of Boston, where almost all residential zoning requires an acre or more. Population jumped from 1,722 in 1950 to 4,529 in 1970, so a large share of the housing dates from that boom; sources put the median build year between about 1967 and 1970. Around 19.5% of homes predate 1940, including 18th-century houses such as the Benjamin Caryl House on Dedham Street (about 1777).',
  ground:
    'The town sits along the Charles River with brooks, ponds and wet ground feeding into it, and large wooded lots keep many houses shaded. Heavy tree cover and river-valley humidity feed mildew and slow drying on north and east walls, while winter freeze-thaw works on wood joints. Only about a mile and a half of the road network is state highway, so most houses are set back on town roads.',
  landmarks: [
    'Benjamin Caryl House (about 1777, 107 Dedham Street)',
    'Sawin Museum (Centre and Dedham Streets)',
    'Caryl Park and Noanet Woodlands',
    'Caryl Community Center and the Town House on Springdale Avenue',
    'Charles River School in Dover Center',
    'Charles River landings on Riverside Drive and Bridge Street',
  ],
  roads: ['Dedham Street', 'Centre Street', 'Springdale Avenue', 'Farm Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'dover/interior-painting',
  title: 'Interior Painting in Dover, MA: Big Rooms, Old Trim',
  description:
    'Interior painting for Dover MA homes: 1960s colonials, 1700s farmhouse trim, tall stair halls and lead-safe prep before 1978. Free online estimate.',
  h1: 'Interior Painting for Dover Homes, From 1777 Farmhouses to 1960s Colonials',
  lede:
    'Dover houses sit on acre-plus lots and run large inside. Interior work here means long halls, many rooms, and trim that may hold generations of paint.',
  intro: [
    'Dover grew fast in a short window. The town had 1,722 residents in 1950 and 4,529 by 1970, and sources put the median home here at roughly 1967 to 1970. That puts the typical Dover interior in the post-war colonial, ranch and split-level group: plaster or early drywall, oil-based trim paint under several newer coats, and floor plans that were generous from the start because the lots were.',
    'Around one home in five predates 1940, and a handful go back to the 1700s, like the Benjamin Caryl House on Dedham Street, built about 1777. Inside an old house, walls are rarely flat and woodwork is rarely square. This page is about what that means for the person holding the paint can: how to read the era of your rooms, what prep each one needs, and what to ask before anyone scrapes a window casing.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Dover Interior by the Year on the Deed',
      paragraphs: [
        'A house from the 1960s boom usually has painted trim in every room: baseboards, door casings, window stools and a chair rail in the dining room. Those pieces have often been repainted three or four times, and the buildup rounds over the crisp edges the carpenter first cut. Painting over it again hides the problem for a year or two. Scraping loose layers, sanding the shoulders flat and caulking the gap between trim and wall gives a sharper line that lasts.',
        'Older farmhouse rooms behave differently. Plaster over wood lath moves with the seasons, so hairline cracks appear along door corners every winter when the furnace dries the air. Rigid filler cracks right back. A flexible patching approach, fiberglass mesh over larger cracks and an elastic caulk at corners, accepts the movement instead of fighting it.',
        'Newer houses, from the 1990s on, tend to have tall walls and large windows. Low-angle light from a big south window shows every roller lap and every patch that was not primed. The surface prep is lighter, but the technique of keeping a wet edge matters more.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms in a Large Dover House That Ask for Extra Thought',
      intro: 'On an acre-lot home the same few spaces usually decide how long an interior project takes.',
      items: [
        {
          title: 'The two-story foyer and stair hall',
          text: 'A tall open stairwell needs scaffold or extension-ladder setup and is cut in at heights most homeowners cannot reach safely. It is also the room every guest sees first.',
        },
        {
          title: 'The family room with a fireplace wall',
          text: 'Brick, stone or painted paneling around a hearth takes different primer than drywall. Soot staining on a mantle or the ceiling above it bleeds through ordinary paint without a stain-blocking coat.',
        },
        {
          title: 'Mudroom and back hall',
          text: 'Boots, dogs and garden gear scuff low walls constantly. A harder, washable finish on the lower wall and a good primer on bare trim saves repainting every year.',
        },
        {
          title: 'The primary suite and its bath',
          text: 'Steam is the issue. A bathroom without a working fan peels paint at the ceiling edge, and the fix starts with ventilation and primer, not another coat of the same product.',
        },
        {
          title: 'Finished basement or bonus room',
          text: 'Masonry walls below grade can seep moisture in wet springs. Paint will not stop water, so a damp wall should be diagnosed before it is covered.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Before the Scraper Comes Out in a Pre-1978 Dover Room',
      intro:
        'Most Dover houses were built before 1978, which means most Dover trim may contain lead paint somewhere under the surface. The federal rule below is the one that governs paid painters, and it is worth knowing before you hire.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'A Sensible Order of Work for a Whole-House Repaint',
      intro: 'Sequence matters more in a big house than in an apartment-sized job.',
      steps: [
        {
          title: 'Zone the house and keep one wing usable',
          desc: 'Families often stay during the work. Finishing the bedrooms first, then the public rooms, leaves you a clean place to sleep at every stage.',
        },
        {
          title: 'Mark every defect with painter’s tape',
          desc: 'Nail pops, cracks, water stains, dented corners and loose caulk are circled before furniture is covered, so nothing is missed in the rush of prep day.',
        },
        {
          title: 'Protect floors with the right material',
          desc: 'Hardwood and stair treads want rosin paper or taped drop cloths, not thin plastic that slides and traps grit.',
        },
        {
          title: 'Patch, sand and vacuum as you go',
          desc: 'Sanding with a dust-collecting attachment keeps fine powder out of return vents, which matters in a house with a long duct run.',
        },
        {
          title: 'Prime stains, patches and bare wood',
          desc: 'Spot priming stops patches from flashing through the finish coat. Stain-blocking primer goes on water marks and smoke staining.',
        },
        {
          title: 'Ceilings, then walls, then trim and doors',
          desc: 'Top-down order protects finished surfaces. Doors are best painted on a rack or laid flat so drips do not run.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Dover Rooms With Real Daylight',
      intro: 'Large windows and acre-lot light make sheen choice visible. These pairings are common starting points.',
      columns: ['Surface', 'Typical sheen', 'Why it fits'],
      rows: [
        ['Living and dining room walls', 'Matte or flat', 'Hides plaster waves and drywall seams under raking light.'],
        ['Stair hall and mudroom walls', 'Eggshell or satin', 'Takes scuffs and wipes clean without looking glossy.'],
        ['Baseboards, casings and doors', 'Satin or semi-gloss', 'Hard enough for fingerprints and vacuum bumps, with a crisp edge.'],
        ['Bath and laundry ceilings', 'Matte moisture-resistant', 'Resists steam spotting while keeping glare off the ceiling.'],
        ['Ceilings elsewhere', 'Flat', 'Hides roller marks and minor surface flaws overhead.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put in Writing Before an Interior Contract',
      intro: 'A short list makes quotes comparable and keeps surprises small.',
      items: [
        'Was the house built before 1978, and has the trim ever been tested for lead?',
        'Will the painter use plastic sheeting and a HEPA vacuum around scraped or sanded paint?',
        'Does the scope list each room, ceiling, closet, stairwell and trim run separately?',
        'Who moves and covers heavy furniture, and who puts it back?',
        'How many coats are planned on walls, and does the plan include a primer step?',
        'Which finish goes in each room, and can a sample board be tried in the room’s actual light?',
        'How will the work be phased if the family stays in the house?',
        'Our guide on lead paint in older Massachusetts homes explains what to ask; have you read it?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is the paint in my 1960s Dover colonial likely to contain lead?',
      a: 'It might. Lead-based paint was banned for home use in 1978, and houses built before that can have it under newer coats, mostly on trim, doors and window parts. Painting over intact paint is different from sanding or scraping it, which creates dust. If your house predates 1978, ask a painter how they contain dust and whether they follow the EPA lead-safe work rules.',
    },
    {
      q: 'Why does the trim in my Dover house look thick and rounded?',
      a: 'Decades of repainting. Every new coat adds a layer, and over time sharp corners round off and panel details fill in. A careful job scrapes loose layers, sands the edges and caulks the gaps, which restores a cleaner line than simply adding another coat.',
    },
    {
      q: 'How do you handle cracks in old plaster walls?',
      a: 'Hairline cracks in plaster usually come from seasonal movement. Flexible patching products and mesh tape over wider cracks tolerate that movement better than hard filler. A crack that keeps growing, or plaster that sounds hollow when tapped, can point to a structural or loose-lath problem worth checking before paint.',
    },
    {
      q: 'Can a high stair hall in a large Dover house be painted without scaffolding?',
      a: 'Often not safely. Two-story foyers and open stairwells usually need scaffold or a leveling ladder system so the cut-in line near the ceiling is painted from a stable platform. Ask how a painter plans to reach those walls before accepting a quote.',
    },
    {
      q: 'What should I do about a water stain on a ceiling before painting?',
      a: 'Find and fix the leak first. Once the area is dry and the source repaired, a stain-blocking primer keeps the mark from showing through the finish coat. Painting over an active leak just hides it for a while.',
    },
    {
      q: 'Can I stay in the house while the inside is repainted?',
      a: 'Many families do, if the job is phased by zone. Keeping bedrooms and one bathroom usable while other areas are painted works well, and ventilation and drying time between coats are worth planning around, especially with children or pets.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Dover',
      href: '/dover/cabinet-refinishing',
      note: 'The kitchen is usually the next room people want refreshed after the walls.',
    },
    {
      label: 'Exterior painting in Dover',
      href: '/dover/exterior-painting',
      note: 'How shade, river humidity and siding type shape the outside of an acre-lot house.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what to know before scraping pre-1978 paint.',
    },
    {
      label: 'Interior painting in Wellesley',
      href: '/wellesley/interior-painting',
      note: 'The town across the Charles River, with a different mix of older homes.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form and describe your rooms and the age of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'dover/exterior-painting',
  title: 'Exterior Painting in Dover, MA: Shade, River Damp',
  description:
    'Exterior painting for Dover MA houses on shaded acre lots near the Charles River: mildew, wood rot, freeze-thaw and the best seasons to repaint siding.',
  h1: 'Exterior House Painting in Dover, Massachusetts',
  lede:
    'Dover houses stand under tall trees on large lots beside the Charles River. That mix of shade, damp and long winters decides how siding and trim wear.',
  intro: [
    'Look at a satellite view of Dover and the first thing you notice is green. Large lots, mature trees and brook and river corridors mean a lot of houses stand in dappled or deep shade for most of the day. Shade is gentle on paint in one way, because it keeps sun fading down. It is hard in another, because shaded walls stay damp longer, and damp is what mildew and wood rot need.',
    'Because Dover zoning generally asks for an acre or more, houses also sit well back from the road and from each other. Wind drives rain across open lawns onto the sides facing it, and no neighbor’s house breaks it up. Exterior painting here is less about choosing a color and more about understanding which wall of your house gets wet, which one gets sun, and what is under the old paint.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When a Dover House Is Dry Enough to Paint',
      intro: 'Exterior coatings cure properly only within a window of temperature and moisture. Here is how that window moves through a Dover year.',
      items: [
        {
          title: 'Once the Dover clapboards stop dripping',
          text: 'Ground and siding are drying out from winter. Good for inspections and for repairs to rotted trim, though shaded north walls may stay damp well into May.',
        },
        {
          title: 'Dry weeks under the leaf canopy',
          text: 'The main painting season. Longer dry stretches let wood dry fully before primer, though river-valley humidity can slow mornings on shaded walls.',
        },
        {
          title: 'Late September and October',
          text: 'Cool, stable days and low humidity suit coatings well. The risk is cold nights and morning dew, so schedules need slack for days that start too damp.',
        },
        {
          title: 'Snow months, outdoors on hold',
          text: 'Not a painting season outdoors. It is the time to book spring work, pick colors and plan carpentry repairs.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Tree Cover Changes the Paint Job on a Dover Lot',
      paragraphs: [
        'On a lot with mature oaks and maples, the north and east sides of a house may never see direct sun in winter. Moisture from rain, dew and snowmelt sits on clapboard and trim, and algae and mildew show up as green or black streaks. They look like dirt but are living growth, and painting over them without washing and treating them just gives them a new surface to grow on.',
        'Falling leaves, pollen and needles stay on sills, deck rails and the tops of trim boards. Those spots hold water longest and are where rot starts first. A good estimate walks the property and looks at what touches the house, such as branches rubbing siding, shrubs against clapboards and gutters that overflow.',
        'River proximity matters too, but gently. Lots near the Charles River frontage, Channing Pond or brook corridors tend to carry more ground moisture and more morning dampness. That does not stop painting, but it argues for longer drying time, careful scheduling and breathable primers on bare wood.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Dover and How Each One Wears',
      intro: 'Houses from different eras carry different exteriors, and each fails in its own way.',
      columns: ['Siding', 'Where it appears', 'How it ages', 'What prep it needs'],
      rows: [
        [
          'Wood clapboard',
          '18th and 19th century houses and many 1960s colonials',
          'Cracks at nail lines, rot at the lower edge and corners, peeling where moisture gets behind.',
          'Scrape, spot prime bare wood, replace rotted boards, caulk joints, then two finish coats.',
        ],
        [
          'Cedar shingles',
          'Capes, contemporaries and many additions',
          'Weathers gray naturally; stain fades unevenly and shaded faces grow algae.',
          'Wash, let dry fully, then stain or paint as the finish demands.',
        ],
        [
          'Vinyl or aluminum',
          '1970s and 1980s renovations',
          'Fades and chalks; cannot be painted with every color safely because dark colors can warp it.',
          'Cleaning and a paint rated for the material; color choice should be lighter than the original.',
        ],
        [
          'Engineered wood or fiber cement',
          'Newer construction and additions',
          'Holds paint well but edges and cut ends absorb water if not sealed.',
          'Prime cut ends, check caulk lines, and use paint rated for the board.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Dover Winters Do to a Painted Exterior',
      intro: 'The same four patterns show up on house after house once the snow leaves.',
      items: [
        {
          title: 'Freeze-thaw at the window sills',
          text: 'Water gets into the gap between sill and sash, freezes, and pries the paint off. Sills face up, so they take the worst of it.',
        },
        {
          title: 'Ice dams behind the gutters',
          text: 'Ice at the roof edge pushes meltwater under shingles and down the fascia. The paint on fascia boards blisters and peels first.',
        },
        {
          title: 'Snow piled against the foundation walls',
          text: 'Plowed and shoveled snow stacked against clapboard or trim keeps the lowest boards wet for weeks, which is why bottom courses rot first.',
        },
        {
          title: 'Window-well and deck-ledger rot',
          text: 'Where a deck attaches to the house, or where soil sits against wood, rot works from the inside out and shows up only after paint bubbles.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Walk Around Your Own House Before Asking for Estimates',
      intro: 'Take photos on a dry morning and bring them to the estimate form. It makes quotes more accurate.',
      items: [
        'Which walls stay shaded or damp, and do you see green or black streaking on them?',
        'Do you see peeling at window sills, door thresholds or the bottom edge of the clapboards?',
        'Are there soft spots in trim that a screwdriver sinks into?',
        'Is caulk cracked or missing around windows, doors and corner boards?',
        'Is any siding stained a rusty color near nail heads?',
        'Do branches, shrubs or vines touch the walls?',
        'Was the house built before 1978? Lead-safe rules apply to disturbing paint on older homes.',
        'Which color, trim contrast or siding change do you want to explore?',
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Repaint Moves Across a Dover House',
      steps: [
        {
          title: 'Wash and treat the surface',
          desc: 'Low-pressure washing removes dirt and chalk, and a mildew treatment kills growth in the shaded areas. The house needs time to dry fully afterward.',
        },
        {
          title: 'Scrape and sand to sound edges',
          desc: 'Loose paint comes off down to a firm edge. On older houses this is where lead-safe containment matters most.',
        },
        {
          title: 'Repair and replace wood',
          desc: 'Soft trim and rotted boards are cut out and replaced or repaired with wood filler. Painting over rot only delays the problem.',
        },
        {
          title: 'Prime bare spots and caulk the joints',
          desc: 'Bare wood gets primer, and flexible exterior caulk goes into gaps at trim, corners and around windows.',
        },
        {
          title: 'Apply finish coats in the right weather',
          desc: 'Two coats on most surfaces, applied when temperatures and humidity stay within the label range, and with dew in mind in the morning.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the green or black stuff on the north side of my Dover house?',
      a: 'Usually algae or mildew, which thrive on shaded, damp walls. It should be washed and treated before painting, because paint over live growth tends to fail early and the streaks can come back through.',
    },
    {
      q: 'How long should I wait after washing before painting my siding?',
      a: 'Until the wood is dry through, not just dry on the surface. That can be a day or two in warm, dry weather and longer on shaded walls. A moisture meter gives a better answer than a guess.',
    },
    {
      q: 'Can dark paint colors be used on a house with vinyl siding?',
      a: 'Dark colors absorb heat and can warp vinyl, so manufacturers limit how dark vinyl can be painted. Check the paint label and the siding maker’s guidance before choosing a color darker than the original.',
    },
    {
      q: 'Why does paint peel first at the bottom of my clapboards?',
      a: 'Snow piled against the house, splashback from the ground and long wet periods keep the lowest boards damp. Moisture gets behind the paint and lifts it, and the wood often needs repair as well.',
    },
    {
      q: 'Is it better to repaint my Dover house in spring or in the fall?',
      a: 'Both can work. Late spring through summer offers the longest dry stretches, while September and early October have cool, stable days. Cold nights and morning dew limit later work, so booking early gives more flexibility.',
    },
    {
      q: 'Do trees close to the house change how often it needs repainting?',
      a: 'They can. Tree cover keeps walls damp and drops debris on trim and sills, which speeds wear on the shaded sides. Trimming back branches to let air and light reach the walls helps coatings last longer.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Dover',
      href: '/dover/interior-painting',
      note: 'Plan inside and outside work together so colors relate from the street to the foyer.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types handle cold, damp and sun across Massachusetts.',
    },
    {
      label: 'Exterior painting in Needham',
      href: '/needham/exterior-painting',
      note: 'A neighboring town with denser lots and a different siding mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos of problem walls on the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'dover/cabinet-refinishing',
  title: 'Cabinet Refinishing in Dover, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing for Dover MA homes: 1960s-90s oak and maple kitchens, large islands, and when refinishing beats a full replacement.',
  h1: 'Kitchen Cabinet Refinishing in Dover, MA',
  lede:
    'Many Dover kitchens have solid wood boxes that outlast their finish. Refinishing can change the look without gutting a kitchen that still works.',
  intro: [
    'A large share of Dover’s housing was built in the boom years between 1950 and 1970, and sources put the median home at roughly 1967 to 1970. Many of those kitchens were renovated once or twice since, often in the 1990s, with oak or maple cabinets in honey or cherry stain. The boxes are often solid wood or good plywood and still square. What has aged is the finish and the style.',
    'That is the situation where refinishing can make sense. Dover kitchens also tend to be large, with wide runs of cabinets, islands and butler’s pantries, so a full replacement is a major project. Understanding what cabinet refinishing involves, and when it is the wrong answer, helps owners compare it honestly against new doors or a full remodel.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'What Happens to a Dover Kitchen During a Cabinet Refinish',
      intro: 'A proper refinish is mostly preparation, and the order matters.',
      steps: [
        {
          title: 'Label, remove and number the doors',
          desc: 'Doors, drawer fronts and hardware come off and are numbered so each returns to its own opening. Hinges are kept or replaced as needed.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Kitchen cabinets carry years of cooking film near the range and around handles. Paint will not stick through it, so a strong degreaser comes first.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, old hardware holes and chipped edges are filled and sanded. Oak grain can be filled or left visible depending on the look you want.',
        },
        {
          title: 'Scuff-sand and prime with a bonding primer',
          desc: 'Factory finishes are slick. Sanding and a bonding primer give the topcoat something to hold onto.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'A sprayed finish on doors, done in a dust-controlled space, gives a smoother result than brushing. Boxes are finished in place with masking.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'The finish needs time to harden before doors are rehung and adjusted. Early use can mark a coating that looks dry.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Kitchens Common in Dover and What Each One Needs',
      items: [
        {
          title: 'The 1960s center-hall colonial kitchen',
          text: 'Smaller than today’s kitchens, often closed off, with face-frame wood cabinets. Refinishing keeps the layout and frees budget to open a wall or change counters.',
        },
        {
          title: 'The 1990s oak kitchen with an island',
          text: 'Raised-panel oak doors in honey stain, a large island and a long wall run. This is the most common refinishing candidate because the boxes are solid and the layout works.',
        },
        {
          title: 'The renovated farmhouse kitchen',
          text: 'Mixed vintage cabinets, built-ins and a pantry. Old finishes may be oil-based and need compatible primers, and any built-in trim should be matched, not replaced.',
        },
        {
          title: 'The new-build kitchen with dated color',
          text: 'Cabinets in good condition but in a color that has gone out of style. Light prep and a durable color change often does it.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What Each Route Gets You',
      intro: 'The right answer depends on the condition of the boxes and what you want to change.',
      columns: ['Route', 'What changes', 'What stays', 'Best when'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Color and surface finish on doors, drawer fronts and boxes.',
          'Layout, door style, boxes and hardware holes.',
          'Boxes are solid, the layout works and the door style is acceptable.',
        ],
        [
          'Reface',
          'New doors and drawer fronts, new veneer on frames.',
          'Existing boxes and layout.',
          'You want a new door style and the boxes are sound.',
        ],
        [
          'Replace',
          'Everything: boxes, doors, layout if needed.',
          'Little, apart from plumbing and walls.',
          'Boxes are damaged, the layout is wrong or you are changing the room.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a Large Dover Kitchen Rewards a Careful Refinish',
      paragraphs: [
        'Bigger kitchens mean more door and drawer fronts, and more of them are within reach of hands, pets and grandchildren. A durable catalyzed or conversion-type coating, applied properly over a bonding primer, holds up better to constant use than a plain wall paint on cabinets. Ask what the finish system is, not just the color name.',
        'Island and pantry cabinets show wear differently from the perimeter. The island side facing the room takes hits from stools and kids, and the sink base takes water. These are worth noticing before the work starts, because swollen or delaminating sink bases should be repaired or replaced rather than painted.',
        'Large Dover kitchens usually have strong natural light from big windows, so surface flaws show. Raking light shows brush marks, uneven sanding and fish-eye spots where degreasing was skipped. This is why a sprayed finish on doors, with test boards seen in the room’s actual light, is worth asking about.',
        'Finally, color choices in a larger room carry more weight. A dark cabinet color on a long wall run reads very differently than on a small kitchen. Ask for a large sample on a door and look at it morning and evening before deciding.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Choosing a Cabinet Finisher',
      items: [
        'Will doors and drawer fronts be removed and finished off the boxes?',
        'What is the primer, and is it a bonding primer made for slick or oil-finished wood?',
        'Is the finish sprayed or brushed, and where will spraying happen?',
        'How are oak grain and old hardware holes handled?',
        'How long must the finish cure before doors are rehung and normal use resumes?',
        'Where will I cook during the work, and for how many days is the kitchen out of use?',
        'Which cabinets, if any, are too damaged to refinish, such as the sink base?',
        'Can I see a finished door in a similar color before deciding?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When to Schedule a Dover Kitchen Refinish',
      items: [
        {
          title: 'Measuring weeks before the spring rush',
          text: 'Good for planning and measuring. Indoor work is not weather-dependent, and booking early helps with holiday timing.',
        },
        {
          title: 'Humid river-valley summers',
          text: 'Open windows help ventilation, but high humidity near the river valley can slow curing. Run dehumidification if possible.',
        },
        {
          title: 'The pre-Thanksgiving kitchen rush',
          text: 'A popular time because families want the kitchen done before Thanksgiving. Book early since this window fills fastest.',
        },
        {
          title: 'Deep winter, with windows shut',
          text: 'Dry indoor air helps coatings cure, though closed windows mean ventilation needs extra attention.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is refinishing cabinets worth it in a house that is about 50 years old?',
      a: 'Often, if the boxes are solid and the layout still works. Many houses from that era have well-built wood cabinets whose finish has aged. If boxes are warped, water-damaged or the layout does not suit you, replacement may be better.',
    },
    {
      q: 'Will the grain of my 1990s Dover oak cabinets show through white paint?',
      a: 'Yes. Oak has open grain that shows through paint unless filled. Many owners like that texture; others fill the grain for a smooth look. Decide before work starts because it changes the prep.',
    },
    {
      q: 'How long is a kitchen out of use during a cabinet refinish?',
      a: 'It depends on the size of the kitchen and the finish system, and coatings need time to harden even after they feel dry. Ask for a day-by-day plan and a plan for temporary cooking and dishwashing.',
    },
    {
      q: 'Will refinished cabinet doors chip or peel?',
      a: 'Quality depends on cleaning, sanding, the right primer and a durable topcoat. Skipped steps are the usual cause of peeling. Edges around handles take the most wear and are worth checking in any sample.',
    },
    {
      q: 'Can sink base cabinets damaged by water be refinished?',
      a: 'Mild surface staining can be, but swollen, soft or delaminating panels should be repaired or replaced first. Paint covers damage; it does not fix it.',
    },
    {
      q: 'Is a refinish the moment to swap the pulls and hinges on my kitchen doors?',
      a: 'It is the cheapest time to do it. New pulls can change the look as much as the color. If the new holes do not match the old ones, old holes are filled and re-drilled before finishing.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper look at the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Dover',
      href: '/dover/interior-painting',
      note: 'Walls, ceilings and trim that go with a new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Wellesley',
      href: '/wellesley/cabinet-refinishing',
      note: 'Across the Charles River, with a different mix of kitchen layouts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of your kitchen on the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'dover/commercial-painting',
  title: 'Commercial Painting in Dover, MA: Small-Town Spaces',
  description:
    'Commercial painting for Dover MA: village-center storefronts, offices, schools and community buildings, with after-hours scheduling and low-odor options.',
  h1: 'Commercial Painting for Dover Businesses and Institutions',
  lede:
    'Dover is a residential town with a small village center. Commercial painting here means few, visible buildings, and work that must fit around real use.',
  intro: [
    'Dover does not have a big commercial strip. Almost all of the town is zoned residential with large minimum lots, and the village center around Centre and Dedham Streets and Springdale Avenue holds a handful of businesses that mainly serve local residents. A town consultant looking at the center noted that the businesses there are few and that overall there is little retail. That shapes what commercial painting looks like here.',
    'Instead of large shopping plazas, you find small buildings in prominent spots: a storefront in the center, offices in converted buildings, a private school, community buildings and professional practices. Each is seen every day by neighbors. A paint job that looks tired is noticed, and a project that disrupts the center is noticed just as much. This page covers how to plan a commercial paint job for that setting.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Building Everyone in Town Walks Past',
      paragraphs: [
        'In a small village center, an exterior repaint is a public event. The color, the trim contrast and the state of the paint on the sign board are seen by the same people daily. That means choosing colors that suit the surrounding buildings, not just the brand, and checking early with the town about anything that might need review, such as signage or changes to historic structures.',
        'It also means planning the work so that it is quick and tidy. Scaffolds and ladders near a sidewalk or parking area need clear barriers, and neighbors appreciate being told when work starts and ends. A building that stays open during a repaint needs an entrance that is safe and free of wet paint.',
        'Because Dover’s center is compact, parking and access are limited. Staging materials, crew vehicles and dumpsters need a plan that does not block customers or neighbors. Ask for that plan in writing.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Dover Business Owner Should Settle Before Work Starts',
      intro: 'A small-building job still needs a clear scope.',
      items: [
        'Do you own the building or lease it, and who approves color and material changes?',
        'Are any surfaces visible from the street that might need town or historic review?',
        'When are you open, and which hours can painters work in or near public areas?',
        'Which areas must stay usable, such as the entrance, restrooms or the reception desk?',
        'Is the building older than 1978, and has any paint been tested for lead before scraping?',
        'Do you need low-odor, low-VOC products for staff, patients or students?',
        'Who is responsible for moving furniture, equipment and records?',
        'Where can workers park and stage materials without blocking customers?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types in Dover and Where Painting Gets Complicated',
      items: [
        {
          title: 'Small storefronts and offices in the village center',
          text: 'Mixed old and newer buildings, often with wood trim, signs and wide shop windows. Detailed trim work around glass takes time and careful masking.',
        },
        {
          title: 'Practices set up in old Dover houses',
          text: 'Residential bones, commercial use. Rooms become waiting areas and exam rooms, and washable finishes matter in high-touch spaces.',
        },
        {
          title: 'Schools and childcare spaces',
          text: 'Private schools like the Charles River School in the center, and similar facilities, need work in vacation windows and low-odor coatings. Pre-1978 child-occupied buildings are covered by federal lead-safe rules.',
        },
        {
          title: 'Town-run and community halls',
          text: 'Town and community buildings such as those along Springdale Avenue have fixed budgets and approval processes. Planning around meetings and public hours matters.',
        },
        {
          title: 'Farm, barn and outbuilding conversions',
          text: 'Older rural structures used for business or events. Rough-sawn wood and large surfaces call for different primers and equipment.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Occupied-Space Paint Job Is Staged',
      steps: [
        {
          title: 'Walk the space during business hours',
          desc: 'Seeing the building in use shows traffic paths, noise sensitivities and where wet paint will be a problem.',
        },
        {
          title: 'Divide the building into work zones',
          desc: 'Zones let part of the business stay open. Reception and restrooms are usually last, with clear signs and barriers.',
        },
        {
          title: 'Schedule noisy and smelly work for off hours',
          desc: 'Sanding, spraying and strong-odor products go in evenings, weekends or closed days, with ventilation and cure time planned.',
        },
        {
          title: 'Protect finishes, floors and equipment',
          desc: 'Floors, counters and electronics are covered, and fixtures are removed or masked, not painted around.',
        },
        {
          title: 'Walk the finished work with the owner',
          desc: 'A final punch-list walk catches missed spots and touch-ups before the crew leaves.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Coatings to Village-Center Surfaces',
      intro: 'The right product depends on traffic, moisture and what the surface is.',
      columns: ['Surface', 'Common choice', 'Reason'],
      rows: [
        ['Office and waiting-room walls', 'Low-odor acrylic, eggshell or satin', 'Washable and fast to dry; low odor suits occupied rooms.'],
        ['High-traffic corridors', 'Scrubbable semi-gloss or high-durability coating', 'Resists scuffs from carts, bags and shoes.'],
        ['Restrooms and kitchens', 'Moisture-resistant semi-gloss', 'Stands up to humidity and frequent cleaning.'],
        ['Exterior wood trim and doors', 'Exterior acrylic over primed wood', 'Flexes with seasonal movement and resists weather.'],
        ['Metal railings and frames', 'Rust-inhibitive primer with a metal-rated topcoat', 'Stops rust and handles hand contact.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Around a Small Town’s Calendar',
      items: [
        {
          title: 'School vacation weeks',
          text: 'Summer and holiday breaks suit schools and childcare spaces best, since rooms can air out before children return.',
        },
        {
          title: 'Spring and fall exterior windows',
          text: 'Mild temperatures and lower humidity suit storefront and trim work. Plan around the busiest town events so access stays clear.',
        },
        {
          title: 'Quiet retail weeks',
          text: 'Shops and offices often have slower periods after the holidays, which suits interior repainting with less disruption.',
        },
        {
          title: 'Winter interior work',
          text: 'Interior commercial painting continues all winter. Heated, ventilated spaces and low-odor products keep it practical.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Dover shop stay open during a repaint?',
      a: 'Often yes, if the work is zoned and the noisy or strong-smelling parts are scheduled for off hours. The entrance, a path to the counter and restrooms need to stay safe and free of wet paint.',
    },
    {
      q: 'Do I need town approval to repaint my storefront in Dover Center?',
      a: 'It depends on the building and what is changing. Signs and changes to historic structures can involve town review, so ask the town about your address before choosing colors or materials.',
    },
    {
      q: 'What is a low-VOC paint and when does it matter?',
      a: 'It is a coating that releases fewer solvent vapors while drying. It matters in occupied spaces, schools, medical offices and anywhere staff or visitors are sensitive to odor.',
    },
    {
      q: 'Are there special rules for painting a school or childcare space built before 1978?',
      a: 'Yes. Federal rules require that renovation work disturbing paint in pre-1978 child-occupied facilities be done by lead-safe certified firms. Ask any contractor for proof of certification.',
    },
    {
      q: 'How do I compare commercial painting quotes fairly?',
      a: 'Ask each bidder to list surfaces, number of coats, prep, hours of work, and how occupied areas will be protected. A clear scope makes differences visible; vague quotes hide them.',
    },
    {
      q: 'Who should handle moving office furniture and equipment before painting?',
      a: 'It is best settled in writing. Some painters move light furniture, while heavy items, electronics and records are usually handled by the owner or a mover. Agree on it before the schedule is set.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and coatings for working buildings.',
    },
    {
      label: 'Exterior painting in Dover',
      href: '/dover/exterior-painting',
      note: 'How shade and river damp affect trim and siding on older buildings.',
    },
    {
      label: 'Commercial painting in Needham',
      href: '/needham/commercial-painting',
      note: 'A neighboring town with a larger downtown and more storefronts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and your hours on the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'dover',
  title: 'Painting Contractor in Dover, MA | Mass Painters Pro',
  description:
    'Painting in Dover, MA: interior, exterior, cabinet refinishing and commercial work for acre-lot homes and the village center. Free estimate online.',
  h1: 'Painting in Dover, Massachusetts',
  lede:
    'Large lots, tall trees, older farmhouses and a booming 1960s housing stock make Dover a town where the details of a house decide the painting plan.',
  intro: [
    'Dover sits on the south bank of the Charles River, about 15 miles southwest of Boston. Almost all of its residential zoning calls for an acre or more, so houses stand apart on wooded lots, and roads are mostly quiet town streets. People first settled the area in 1640, and the town was incorporated in 1836. Today about 5,900 people live here.',
    'That history shows up in the housing. A few houses are very old, like the Benjamin Caryl House on Dedham Street, from about 1777. A large layer was built when the population tripled between 1950 and 1970, and sources put the median home at around 1967 to 1970. Newer additions and rebuilds sit among them. A good painting plan starts by knowing which of these your house is.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Makes Painting in Dover Different From the Next Town Over',
      paragraphs: [
        'Neighboring Wellesley and Needham are denser, with smaller lots and houses close together. Dover homes are set back and surrounded by trees. That lowers the sun-fade risk on siding but raises the dampness risk, and it means views of the house from the road are framed by landscape. Color choices are as much about how a house sits among trees as about the siding itself.',
        'Dover is also quiet in a commercial sense. Its village center is small, and most of the town’s paint work is residential. That makes the homeowner’s own sense of detail, of how trim should look and how a kitchen should feel, central to the work. Estimates should be about the specific house, not a template.',
        'Finally, many Dover homes are large and carry a lot of trim and many rooms. Even a modest repaint is a multi-week project in a big house, and phasing, protection and clear scope matter more than they would in a smaller home.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Kinds of Painting Work Dover Owners Ask About',
      items: [
        {
          title: 'Interior painting for large and older homes',
          text: 'Foyers, stair halls, plaster walls and thick trim buildup. Lead-safe prep matters in pre-1978 houses. See the interior page for rooms and finishes.',
        },
        {
          title: 'Exterior painting under tree cover',
          text: 'Shaded walls, mildew, snow against clapboards and short dry windows. The exterior page covers siding types and season timing.',
        },
        {
          title: 'Cabinet refinishing in big kitchens',
          text: 'Solid wood cabinets from the 1960s to the 1990s with dated finishes. The cabinet page compares refinishing, refacing and replacing.',
        },
        {
          title: 'Commercial painting in a small village center',
          text: 'Storefronts, offices, schools and community buildings that stay in use. The commercial page covers staging and low-odor options.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching a Dover House Era to Its Likely Painting Needs',
      columns: ['Era', 'Typical features', 'Where paint work concentrates'],
      rows: [
        [
          'Before 1840 to early 1900s',
          'Wood clapboard, plaster over lath, small rooms, wide casings',
          'Rot repair, flexible plaster patching, lead-safe prep, period-sensitive colors.',
        ],
        [
          '1950 to 1975',
          'Capes, ranches, colonials and splits with oil-painted trim',
          'Trim buildup, siding repainting, kitchen refinishing, lead-safe handling.',
        ],
        [
          '1976 to 1999',
          'Larger colonials, wide kitchens with oak, tall foyers',
          'Interior refresh, cabinet refinishing, exterior trim repair.',
        ],
        [
          '2000 and later',
          'Open plans, large windows, engineered siding',
          'Sheen and technique, caulk lines and cut-end sealing outdoors.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year for a Charles River Valley Town',
      items: [
        {
          title: 'Spring: inspect and plan',
          text: 'Walk the house after the thaw, note peeling and soft wood, and request estimates. Exterior work starts when walls are dry.',
        },
        {
          title: 'Summer: the main exterior window',
          text: 'Long dry stretches suit siding and trim, though humidity near the river can slow mornings.',
        },
        {
          title: 'Fall: second exterior window and kitchen season',
          text: 'September and early October suit outdoor work, and kitchens are often refinished before the holidays.',
        },
        {
          title: 'Winter: interiors and booking',
          text: 'Interior painting continues all winter, and it is the time to choose colors and book next season.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Gather Before You Ask for a Dover Estimate',
      items: [
        'The approximate year the house was built, and any later additions.',
        'Photos of the areas of concern, including shaded walls and cracked trim.',
        'A list of rooms, hallways, closets and ceilings for interior work.',
        'The siding type, and whether any of it has been replaced recently.',
        'A note on whether the house is older than 1978, since lead-safe rules may apply.',
        'Your preferred timing, and whether the family stays in the house.',
        'For a business, your open hours and which areas must stay usable.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Request to Finished Walls: The Path in Dover',
      steps: [
        {
          title: 'Submit the online estimate form',
          desc: 'Describe the job, attach photos and give the address. The site is form and chat only, so everything starts there.',
        },
        {
          title: 'Review the scope in writing',
          desc: 'Compare surfaces, prep, coats and protection line by line, not just the bottom number.',
        },
        {
          title: 'Choose colors and finishes in real light',
          desc: 'Large samples on the wall, viewed morning and evening, beat a paint chip every time.',
        },
        {
          title: 'Schedule around season and household',
          desc: 'Exteriors follow the weather, and interiors and kitchens follow the family calendar.',
        },
        {
          title: 'Walk the finished work',
          desc: 'A final walk-through catches touch-ups before sign-off.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are offered in Dover, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own Dover page covering what the work involves for local houses and buildings.',
    },
    {
      q: 'How do I request a free painting estimate in Dover?',
      a: 'Use the online estimate form on the site. Share the address, a short description of the work and photos if you have them.',
    },
    {
      q: 'Why do large Dover lots affect how I should plan an exterior repaint?',
      a: 'Tree cover and open lawns change where moisture sits and where wind-driven rain lands. Walls that stay shaded need more attention to mildew and rot than sunny ones.',
    },
    {
      q: 'Are there historic rules I should check before repainting an old Dover house?',
      a: 'Dover has a Historical Commission and many very old houses. Rules on exterior changes depend on the property, so ask the town about your address before starting exterior work.',
    },
    {
      q: 'Is it worth painting a house that is more than 50 years old?',
      a: 'Often yes, if the structure is sound. Older houses usually need more prep, such as scraping, wood repair and lead-safe handling, and the finish lasts better when that prep is done properly.',
    },
    {
      q: 'Which season is best to repaint a house in Dover?',
      a: 'Late spring through early fall for exteriors, with summer offering the longest dry spells. Interiors and cabinets can be scheduled in any season.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Dover',
      href: '/dover/interior-painting',
      note: 'Rooms, trim and lead-safe prep by house era.',
    },
    {
      label: 'Exterior painting in Dover',
      href: '/dover/exterior-painting',
      note: 'Shade, damp and season windows for wooded lots.',
    },
    {
      label: 'Cabinet refinishing in Dover',
      href: '/dover/cabinet-refinishing',
      note: 'Refinish, reface or replace for large kitchens.',
    },
    {
      label: 'Commercial painting in Dover',
      href: '/dover/commercial-painting',
      note: 'Village-center and institutional work.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form.',
    },
  ],
};

export const doverPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const doverHub: LocalPage = hub;
