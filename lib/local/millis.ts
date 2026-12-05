import type { CityProfile, LocalPage } from './types';

/*
 * MILLIS, MA — research notes.
 *
 * Sources opened or returned in research: Town of Millis site (location of the
 * town center at Routes 109 and 115, Historical Commission, Veterans Memorial
 * Building at 900 Main Street), Millis Center Historic District National
 * Register nomination, Massachusetts Historical Commission town survey report
 * for Millis, Trustees of Reservations (Rocky Narrows). Official permit pages
 * could not be opened in this run, so `permits` is intentionally empty.
 */

export const millisProfile: CityProfile = {
  slug: 'millis',
  county: 'Norfolk County',
  zips: ['02054'],
  areas: ['Millis Center', 'Exchange Street corridor', 'Plain Street (Route 115)', 'Main Street (Route 109)', 'Curve Street and Union Street'],
  housing:
    'Millis is mainly residential today. The town grew around a mill-era center that included a shoe factory, a steel factory and a bottling plant, so the oldest buildings cluster in and near Millis Center, while the rest of town is largely suburban single-family housing with rural pockets on the outskirts. The town profile on file lists an average home age in the 1960s to 1980s and ranch, colonial, Cape Cod and split-level styles.',
  ground:
    'The Charles River runs through Millis and Bogastow Brook is its best-known smaller stream, so many properties sit near moving water, low ground and wetland edges. Damp air and shade in those valleys affect how paint dries, how quickly mildew shows on north faces and how basements behave.',
  landmarks: [
    'Charles River',
    'Bogastow Brook',
    'Rocky Narrows Reservation (The Trustees of Reservations)',
    'Millis Center Historic District (National Register)',
    'Veterans Memorial Building, 900 Main Street',
  ],
  roads: ['Route 109 (Main Street)', 'Route 115 (Plain Street)', 'Exchange Street', 'Curve Street', 'Union Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'millis/interior-painting',
  title: 'Interior Painting in Millis, MA: Rooms, Trim, Walls',
  description:
    'Interior painting for Millis MA homes: ranches, capes and older center houses. Lead-safe prep, plaster and drywall repair, trim and ceilings explained.',
  h1: 'Interior House Painting in Millis, Massachusetts',
  lede:
    'Walls, ceilings and trim for the ranches, capes, colonials and older center houses that make up Millis, prepared for the damp air that river valleys bring indoors.',
  intro: [
    'A painted room in Millis usually tells you which part of town you are in. Close to Millis Center, where the town grew up around its shoe factory, steel works and bottling plant, you find older houses with plaster walls, deep window casings and several layers of paint on the woodwork. Out along Plain Street and the roads off Main Street the stock is mostly suburban: ranches, capes, colonials and split-levels, with an average home age the town profile puts in the 1960s to 1980s.',
    'Those two groups ask for different prep. Plaster and old trim call for patching, sanding with dust control and, in anything built before 1978, a conversation about lead-safe work. Drywall rooms from the ranch and split-level years call for taping, nail-pop repair and a hard look at ceilings that have darkened over decades. This page walks through what interior painting involves in Millis homes and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Millis House Before You Pick a Color',
      paragraphs: [
        'Start with the age of the house, not the swatch. A 1960s ranch off Plain Street was almost certainly built with drywall, flat hollow doors and narrow, flat-profile casing, which means surfaces that take paint quickly and show every flaw once a satin or semi-gloss goes on. A farmhouse or two-family near Exchange Street or Curve Street may have plaster over lath, wide baseboards with several profiles and window sills that have been painted shut more than once.',
        'Age also decides how much of the job is surface repair. In the newer ranch and split-level rooms the common problems are nail pops, tape lines that telegraph through a glossy finish and ceilings with roller marks from an earlier touch-up. In older rooms the problems are hairline plaster cracks that reopen every winter, flaking paint on radiators and trim, and patches where somebody once skim-coated a wall without sanding it flat.',
        'A good estimate in Millis separates those tasks. You should be able to see what is being charged for prep, what is being charged for paint and which rooms are only being refreshed rather than rebuilt.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Through List for a Millis Interior Estimate',
      intro: 'Take ten minutes with these points before the estimator arrives, so the quote covers your actual rooms.',
      items: [
        'Know the year the house was built; for anything before 1978, ask how lead-safe prep will be handled in the rooms being painted.',
        'Point out every crack, stain and nail pop so repairs are priced instead of discovered later.',
        'Say which rooms stay occupied during the work and where furniture can go.',
        'Mention any room with a dehumidifier running, since moisture history changes the primer choice.',
        'Decide whether ceilings, closets and the insides of doors are part of the job.',
        'Ask how stained or smoky areas will be sealed so they do not bleed through the new color.',
        'Check whether baseboards and window casings will be caulked, filled and sanded, or only brushed over.',
        'Ask what happens with floors, stair rails and fixtures: coverings, masking and cleanup.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Plaster Walls Versus Drywall in Millis Rooms',
      intro: 'The wall material changes the repair plan more than the paint does.',
      columns: ['Surface', 'Typical Millis setting', 'What prep looks like', 'What to watch for'],
      rows: [
        [
          'Plaster over lath',
          'Older homes near Millis Center and the original village streets',
          'Scrape loose paint, widen and fill cracks, skim or patch, prime before color.',
          'Hairline cracks return with seasonal movement; flexible fillers help but nothing is permanent.',
        ],
        [
          'Standard drywall',
          'Ranches, capes and colonials from the mid-century and later suburban growth',
          'Fill nail pops and seams, spot-prime patches so they do not flash through.',
          'Flat paint hides seams; glossier finishes show every joint line.',
        ],
        [
          'Wood paneling',
          'Dens and basements from the 1960s and 1970s',
          'Clean, de-gloss, fill grooves if wanted, prime with a bonding primer.',
          'Grooves stay visible unless filled; decide this before pricing.',
        ],
        [
          'Textured or popcorn ceilings',
          'Some later 20th-century rooms',
          'Test and decide whether to paint over, scrape or cover; do not guess.',
          'Texture on older ceilings can be tested for asbestos before it is disturbed.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Room-by-Room Order of Work for a Millis Home',
      intro: 'The sequence that keeps a lived-in house usable while it is repainted.',
      steps: [
        {
          title: 'Protect and empty the room',
          desc: 'Furniture is moved to the center and covered, floors get proper coverings and outlets and fixtures are masked or removed.',
        },
        {
          title: 'Repair what the walls are telling you',
          desc: 'Cracks, holes, loose tape and damaged corners are fixed and sanded, with dust control matched to the age of the house.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Patches, stains, bare wood and any glossy old finish get primer so the topcoat dries evenly and does not show repairs.',
        },
        {
          title: 'Ceilings, then walls',
          desc: 'Ceilings go first so drips fall on surfaces that are still unfinished, then walls are cut in and rolled.',
        },
        {
          title: 'Trim, doors and windows last',
          desc: 'Woodwork gets its own sanding and finish coat, because trim is where a repaint is judged up close.',
        },
        {
          title: 'Walk it with you in daylight',
          desc: 'Touch-ups are marked in natural light, coverings come off and the room is cleaned before you sign off.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Damp-Air Problems Inside Millis Houses',
      intro: 'With the Charles River and Bogastow Brook running through town, many houses live with extra humidity.',
      items: [
        {
          title: 'Basement walls that chalk or peel',
          text: 'Paint on masonry fails when moisture moves through it. Fixing the water path comes first; a coating over active dampness only hides it for a season.',
        },
        {
          title: 'Mildew in bathrooms and north-facing bedrooms',
          text: 'Poor ventilation lets spores grow on paint. Cleaning, a mildew-resistant primer and a working fan do more than a second coat.',
        },
        {
          title: 'Stained ceilings under old leak paths',
          text: 'A brown ring bleeds through ordinary paint. The source has to be confirmed dry, then the stain sealed with a stain-blocking primer.',
        },
        {
          title: 'Windows that sweat in winter',
          text: 'Condensation on sashes breaks down paint on sills and lower casings. Sanding, spot priming and caulking give the finish a fighting chance.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting in Pre-1978 Millis Homes',
      intro:
        'This is general state and federal guidance, not a Millis town rule. Confirm the details for your project with the state labor standards program and ask any contractor how they follow it.',
      permit: {
        authority: 'Massachusetts Department of Labor Standards lead-safe renovation program',
        sourceUrl: 'https://www.mass.gov/service-details/lead-safe-renovation-for-homeowners',
        sourceLabel: 'mass.gov — Lead-safe renovation for homeowners',
        rules: [
          'Massachusetts administers the federal Renovation, Repair and Painting rule, and it covers paid work that disturbs paint in homes built before 1978.',
          'The state’s homeowner guidance is to hire a licensed lead-safe renovation contractor when you renovate, repair or paint such a house.',
          'The Massachusetts Lead Law is a separate rule that requires lead hazards to be controlled in pre-1978 homes where children under 6 live.',
        ],
      },
    },
  ],
  faqs: [
    {
      q: 'Does my 1970s Millis ranch need lead-safe painting?',
      a: 'Lead paint was banned for residential use in 1978, so a house built in 1970 can still have it under later coats, especially on trim, windows and doors. Whether the rules apply depends on the year and on the work being done. Ask the contractor how they test or assume lead and how they contain dust.',
    },
    {
      q: 'Can plaster walls in an older Millis Center house be painted without replastering?',
      a: 'In most cases yes. Loose material is removed, cracks are opened and filled, and the wall is primed so the finish is even. Severely failed plaster or large areas of loose lath may need a plasterer first, and a good estimator will say which situation you are in.',
    },
    {
      q: 'How do I stop paint from peeling in my basement near the Charles River?',
      a: 'Find out why it is peeling. If moisture is coming through the wall, grading, gutters or drainage usually need to be addressed first. Once the wall is dry, clean it, remove failed paint and use a masonry-rated primer and coating.',
    },
    {
      q: 'Should the trim be painted in the same visit as the walls?',
      a: 'Usually yes, because it avoids visible lines where trim meets wall. Doing both at once also lets the crew sand and caulk the trim before finishing. If the budget is tight, ask which rooms benefit most from trim work.',
    },
    {
      q: 'Can I stay in the house while rooms are repainted?',
      a: 'Most people do. The usual approach is to work room by room, keep doors and ventilation managed and use low-odor products when someone is sensitive to smell. Tell the estimator about pets, sleeping schedules and anyone working from home.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Millis houses',
      href: '/millis/exterior-painting',
      note: 'When the inside is done, the siding and trim outside are the next question.',
    },
    {
      label: 'Kitchen cabinet refinishing in Millis',
      href: '/millis/cabinet-refinishing',
      note: 'A kitchen refresh that can be scheduled with an interior repaint.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'A nearby town with its own mix of older homes and different trim details.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send the rooms and house age through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'millis/exterior-painting',
  title: 'Exterior House Painting in Millis, MA | Siding & Trim',
  description:
    'Exterior painting in Millis MA: siding prep, mildew near the Charles River, freeze-thaw cracking and the best season windows for ranches and capes.',
  h1: 'Exterior Painting for Millis, MA Homes',
  lede:
    'Siding, trim, doors and porches painted with the river-valley dampness, shade and freeze-thaw of Millis in mind.',
  intro: [
    'Exterior paint has a hard job in Millis. The Charles River runs through town, Bogastow Brook feeds into the valley and many lots back onto wetlands, woods or low ground. That means more shaded siding that stays damp, more mildew on north and east faces and trim that takes in moisture at the bottom of a window or column. Add New England freeze-thaw and a house can look tired well before the paint technically fails.',
    'Most houses in town are suburban: ranches, capes, colonials and split-levels, with an average age in the 1960s to 1980s according to the town profile, plus older houses near Millis Center. Many of them have wood clapboard, cedar shingles, vinyl or aluminum siding, sometimes in combination after additions. Each material needs a different approach, and this page explains what that means for a homeowner getting bids.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Millis House',
      intro: 'Look at these spots before you decide whether the house needs a full repaint or targeted repairs.',
      items: [
        {
          title: 'Shaded north and east walls',
          text: 'Shade and slow drying let mildew and algae take hold. Cleaning matters here as much as painting, because paint over living growth peels.',
        },
        {
          title: 'Bottom edges of trim and corner boards',
          text: 'Wood that sits near the ground or under a roof valley takes in water and swells. Soft spots need repair, not just a coat.',
        },
        {
          title: 'Window sills and drip caps',
          text: 'Water lingers on flat surfaces. Cracks in caulk at the joint are the usual entry path.',
        },
        {
          title: 'Doors and porch floors',
          text: 'Entry doors face sun and weather, and porch decks take foot traffic and standing water. They need appropriate products, not wall paint.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Millis and What Each Needs',
      intro: 'Choose products and prep by the material, not by the color you want.',
      columns: ['Siding', 'Common on', 'Prep', 'Paint notes'],
      rows: [
        [
          'Wood clapboard',
          'Older center houses, capes and colonials',
          'Scrape, sand feathered edges, replace rot, spot prime bare wood, caulk joints.',
          'Needs a full exterior primer and flexible acrylic topcoat; expect periodic repainting.',
        ],
        [
          'Cedar shingles',
          'Capes and some shore-style additions',
          'Wash, check for splitting, treat mildew, prime or stain.',
          'Stain or solid-color products behave differently than film-forming paint.',
        ],
        [
          'Vinyl siding',
          'Many ranches and split-levels',
          'Wash only; do not sand. Limited to colors close to the original.',
          'Dark colors can warp vinyl by absorbing heat; ask about vinyl-safe colors.',
        ],
        [
          'Aluminum siding',
          'Mid-century houses that were resided',
          'Remove chalk, rinse, use a bonding primer.',
          'Paint holds well when chalking is cleaned off first.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Exterior Weather in Millis',
      intro: 'Paint needs the right temperature and dry surfaces to cure.',
      items: [
        {
          title: 'Spring: let the wood dry out first',
          text: 'Melt and rain leave siding damp for longer than it looks. Moisture meters or a few dry days make the difference between lasting adhesion and early blistering.',
        },
        {
          title: 'Early summer: the main window',
          text: 'Warm, stable weather suits cleaning, scraping and painting. River-valley humidity can still slow drying in shade, so watch dew in the morning.',
        },
        {
          title: 'Late summer and early fall',
          text: 'Often the most reliable stretch for exterior work, with cooler nights and lower humidity. Check the label for minimum application temperature.',
        },
        {
          title: 'Winter: inspect, plan, book',
          text: 'Painting outdoors is mostly off the table. It is the time to walk the house, photograph problem areas and get estimates scheduled for spring.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Careful Exterior Repaint Involves',
      intro: 'The paint is the last, thinnest layer of the job.',
      steps: [
        {
          title: 'Wash the house',
          desc: 'Dirt, mildew and chalk are removed so the new coat bonds to the siding, not to grime.',
        },
        {
          title: 'Scrape and sand failed paint',
          desc: 'Loose paint comes off and edges are feathered. On houses built before 1978, lead-safe practices apply to this stage.',
        },
        {
          title: 'Repair rot and open joints',
          desc: 'Soft trim is cut out and replaced or filled with wood repair products, and joints are caulked with a paintable sealant.',
        },
        {
          title: 'Prime bare and repaired areas',
          desc: 'Bare wood and patches get primer so they do not flash or absorb unevenly.',
        },
        {
          title: 'Apply the finish coats in the right weather',
          desc: 'Two coats of exterior-grade paint go on when surfaces are dry and temperatures are in range.',
        },
        {
          title: 'Detail and clean up',
          desc: 'Doors, shutters and trim get their final coats and the site is cleaned, including paint chips from the ground.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Millis Center and the Older Houses Around It',
      paragraphs: [
        'Millis Center is a National Register historic district, built up around Route 115 and the streets that run east and west along Exchange, Curve and Union Streets, with Main Street (Route 109) added later as a turnpike in 1809. Houses there tend to be older, with wood clapboard, more trim and more layers of paint than a suburban ranch.',
        'The Millis Historical Commission works to make sure preservation is weighed in planning and development decisions. National Register listing by itself does not control what a private owner paints, but it is sensible to check with the town about your address before choosing an unusual color or changing materials, so there are no surprises later.',
        'Even outside the center, an older Millis house rewards careful matching: keep the trim profile, avoid covering decorative details with thick coats and choose a color that sits well with neighbors on the same street.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Anyone Bidding on Your Millis Exterior',
      items: [
        'How will mildew and algae be treated before painting?',
        'Which areas of wood trim are likely to need repair, and how are those priced?',
        'What primer and paint type are planned for each siding material on my house?',
        'How will lead-safe rules be handled if my home was built before 1978?',
        'What temperature and moisture conditions will you wait for before applying finish coats?',
        'How do you protect shrubs, walkways and neighboring property?',
        'Will caulking and window glazing be part of the job or an add-on?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Millis house need to be repainted outside?',
      a: 'There is no single number. It depends on the siding, the exposure and the quality of prep and paint the last time. Shaded, damp walls tend to need attention sooner than sunny, ventilated ones. Check for chalking, peeling at trim edges and cracked caulk each spring.',
    },
    {
      q: 'Why is the shady side of my Millis house green each year?',
      a: 'Shade and moisture let algae and mildew grow. Millis valleys near the Charles River and Bogastow Brook make it more common. Washing with an appropriate cleaner before painting, trimming back vegetation and improving airflow reduce it.',
    },
    {
      q: 'Can I paint vinyl siding on my Millis ranch?',
      a: 'Often yes, with a paint made for vinyl and a color similar in darkness to the original. Very dark colors can absorb enough heat to warp the siding. Ask the contractor which products they would use and why.',
    },
    {
      q: 'Is it too late in the fall to paint the outside of my house?',
      a: 'Exterior paint has minimum temperature limits on the label, for both air and surface, and cold nights and dew can interfere with curing. Late fall in Massachusetts is often marginal, so many homeowners plan for the next warm season instead.',
    },
    {
      q: 'Do I need to check with Millis before changing my house color?',
      a: 'For most houses outside a regulated district, a color change is a private decision. Near Millis Center, the Historical Commission is the right place to ask about any rule that could apply to your address. When in doubt, ask before ordering materials.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Millis',
      href: '/millis/interior-painting',
      note: 'Plan inside work alongside the exterior so schedules do not collide.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product choices hold up through freeze-thaw cycles.',
    },
    {
      label: 'Exterior painting in Wellesley',
      href: '/wellesley/exterior-painting',
      note: 'Nearby town where larger and older houses change the scope.',
    },
    {
      label: 'Painting in Millis overview',
      href: '/millis',
      note: 'All four services for Millis in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'millis/cabinet-refinishing',
  title: 'Cabinet Refinishing in Millis, MA | Kitchens & Baths',
  description:
    'Cabinet refinishing in Millis MA: painting dated oak and laminate kitchens in ranches and capes, vs replacing. Prep, finishes and what to ask.',
  h1: 'Kitchen Cabinet Refinishing in Millis, Massachusetts',
  lede:
    'Dated oak, maple and laminate cabinets in Millis ranches, capes and colonials, refinished in place instead of torn out.',
  intro: [
    'Many Millis kitchens were built or last remodeled during the decades when ranches, capes and colonials went up across the suburban parts of town, a window the town profile puts at roughly the 1960s through the 1980s. Cabinets from that era are usually solid enough, with plywood or hardwood face frames, but the finish is worn, orange, or dark, and the layout feels dated.',
    'Replacing them is a big project. Refinishing keeps the boxes, changes the color and hardware and can be done without removing the kitchen. Whether it is the right call depends on the condition of the boxes, the layout and what you want from the room. Here is how to decide and what to ask.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Millis Kitchen Decision Table',
      intro: 'A simple way to sort your own situation.',
      columns: ['Situation', 'Refinishing fits when', 'Replacing fits when', 'Middle path'],
      rows: [
        [
          'Boxes are sound, layout works',
          'Doors and frames are straight and only the finish is tired.',
          'Boxes are swollen, sagging or water-damaged.',
          'Replace only the damaged base cabinet and refinish the rest.',
        ],
        [
          'Layout feels cramped',
          'You can live with it and want a fresher look.',
          'You want to move the sink, stove or add an island.',
          'New doors and drawer fronts on the existing boxes.',
        ],
        [
          'Laminate or thermofoil faces',
          'Surface is intact and well bonded.',
          'Edges are peeling or the core is soft.',
          'Replace the doors with paint-grade ones and keep the frames.',
        ],
        [
          'Oak with heavy grain',
          'You accept some grain showing through paint, or use a filler step.',
          'You want a perfectly smooth modern door.',
          'Fill the grain on doors and leave frames as they are.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Millis Kitchens From the Ranch and Colonial Years Look Like',
      paragraphs: [
        'Ranches and split-levels typically have a compact, U-shaped or galley kitchen at the back of the house, with a run of upper cabinets that reach nearly to the ceiling or stop short with a soffit above. Colonials and capes from the same period often have a bit more floor area but similar cabinets: raised panel oak, honey-colored finishes, and cabinet boxes that run wall to wall.',
        'Older houses near Millis Center may have a mix: a kitchen remodeled in a different decade, with cabinets that do not match the trim or the original window casings. In these rooms the refinish is often combined with painting the trim and walls, so the room reads as one finished space.',
        'These cabinets are usually worth saving. Face frames are solid, boxes are square and doors can be repaired. What changes the result is prep, because kitchen cabinets collect grease and years of cleaner, and paint will not hold to a surface that has not been degreased and scuffed.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinets Get Refinished Without Gutting the Kitchen',
      intro: 'This is the usual order; ask any contractor how theirs differs.',
      steps: [
        {
          title: 'Number and remove doors and hardware',
          desc: 'Every door and drawer front is labeled so it returns to the same place, and hinges and pulls are removed.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen grease is the main reason paint fails. Surfaces are cleaned with a degreaser and rinsed before sanding.',
        },
        {
          title: 'Repair dents, holes and old hardware marks',
          desc: 'Filler goes into old screw holes, dings and loose veneer, then is sanded flat.',
        },
        {
          title: 'Scuff-sand and prime with a bonding primer',
          desc: 'A bonding primer gives the finish something to grip on glossy or laminate surfaces.',
        },
        {
          title: 'Finish coats with light sanding between',
          desc: 'Thin, even coats of a cabinet-grade enamel are applied, each lightly sanded for a smooth feel.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors are rehung after the finish has hardened enough to handle, hinges are adjusted and soft-close or new pulls installed.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices to Discuss for a Millis Kitchen',
      items: [
        {
          title: 'Satin or semi-gloss enamel',
          text: 'Wipes clean, hides little. A good default for kitchens where doors are touched every day.',
        },
        {
          title: 'Matte or flat cabinet paint',
          text: 'Looks soft and modern but shows grease marks more easily around the stove and sink.',
        },
        {
          title: 'Stain refresh instead of paint',
          text: 'If the wood is good, a restain or gel stain can renew the color without hiding the grain.',
        },
        {
          title: 'Two-tone: uppers and lowers in different colors',
          text: 'Common on ranch kitchens where a darker base adds depth and lighter uppers open the room.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Millis Cabinet Refinisher',
      items: [
        'Will doors and drawer fronts be removed and finished off the boxes?',
        'How are surfaces degreased, sanded and primed?',
        'What type of paint is used and how long should it cure before heavy use?',
        'Are hinges and hardware included, or do I supply replacements?',
        'How is the rest of the kitchen protected from overspray and dust?',
        'How will the kitchen be usable while the doors are away?',
        'What is covered if a door chips or the finish fails?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around Millis Life',
      items: [
        {
          title: 'Before a holiday gathering',
          text: 'Plan backwards from the date and leave a buffer. Rushed curing leads to dents.',
        },
        {
          title: 'During a humid summer stretch',
          text: 'Humidity slows curing. Indoor air conditioning or a dehumidifier helps in houses near the river valleys.',
        },
        {
          title: 'Winter, with the house closed up',
          text: 'Dry heat helps coatings cure, but ventilation is limited, so low-odor products matter.',
        },
        {
          title: 'Alongside an interior repaint',
          text: 'Cabinets, trim and walls can be sequenced so the finishes are consistent and the kitchen is disrupted only once.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I paint my 1970s oak cabinets in Millis or do I need new ones?',
      a: 'If the boxes are sound and the doors are straight, painting them is a normal, workable choice. The grain of oak will show through unless it is filled, so decide how smooth you want the finish. Replace them if there is water damage or you plan to change the layout.',
    },
    {
      q: 'Will my refinished Millis cabinet doors chip over time?',
      a: 'Quality prep and a cabinet-grade enamel resist wear, but any painted surface can chip with hard impact, especially at edges and around handles. Ask the contractor what product and cure time they use and how touch-ups are handled.',
    },
    {
      q: 'How long am I without my kitchen when cabinets are refinished?',
      a: 'It depends on the size of the kitchen and where the work is done. Doors and drawer fronts are often finished off the boxes, which keeps the room partly usable. Ask for a schedule that shows when the doors are away and when they return.',
    },
    {
      q: 'Is thermofoil on my Millis kitchen cabinets paintable?',
      a: 'Often yes, if the surface is well bonded and clean, with a bonding primer. If edges are lifting or the core is swollen, painting will not fix it and replacement of those doors makes more sense.',
    },
    {
      q: 'Should I change the hardware when I refinish?',
      a: 'It is the easiest time to do it. If you switch pull sizes, old holes are filled and new ones drilled. If you keep the same hole spacing, you can swap in new pulls without extra repair work.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the tradeoffs before you commit.',
    },
    {
      label: 'Interior painting in Millis',
      href: '/millis/interior-painting',
      note: 'Walls, ceilings and trim to go with the new cabinets.',
    },
    {
      label: 'Cabinet refinishing in Needham',
      href: '/needham/cabinet-refinishing',
      note: 'Another nearby town with its own kitchen eras.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share kitchen photos and sizes through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'millis/commercial-painting',
  title: 'Commercial Painting in Millis, MA | Occupied Spaces',
  description:
    'Commercial painting in Millis MA: shops and offices on Main Street and Route 109, occupied-space scheduling, older buildings and low-odor options.',
  h1: 'Commercial Painting for Millis, MA Businesses',
  lede:
    'Storefronts, offices and light-industrial space around Millis Center and the Route 109 corridor, painted around your hours.',
  intro: [
    'Millis is mainly residential now, but it has a long business history. The center grew around a shoe factory, a steel factory and a bottling plant, and the town today still has a mix of commercial, retail, service and light manufacturing businesses. Businesses cluster around Millis Center, Main Street (Route 109), Plain Street (Route 115) and the Exchange Street area, which the town has studied as a place to draw more activity.',
    'Painting a business in a town this size is mostly a scheduling problem. A customer-facing shop cannot close for a week; an office has staff who need quiet; an older building may have layers of paint that need careful prep. This page explains what to plan and what to ask before the work starts.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Painting Job Around a Working Millis Business',
      intro: 'A typical sequence for occupied commercial space.',
      steps: [
        {
          title: 'Walk the site at the time of day you operate',
          desc: 'Seeing the space when staff and customers are present shows traffic, noise limits and where work can safely happen.',
        },
        {
          title: 'Choose zones and an order of work',
          desc: 'Break the space into sections so one area is painted while others stay open.',
        },
        {
          title: 'Set hours that fit your day',
          desc: 'Early morning, evening or weekend work can protect business hours, subject to building rules and neighbors.',
        },
        {
          title: 'Prep and protect',
          desc: 'Counters, displays and equipment are covered or moved, floors are protected and dust is controlled.',
        },
        {
          title: 'Paint with the right product for the surface',
          desc: 'High-traffic walls, trim, doors and restrooms may each call for a different coating and sheen.',
        },
        {
          title: 'Cure, clean and reopen',
          desc: 'Rooms are cleaned and ventilated and signs, displays and furniture put back before customers return.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types Around Millis and Their Painting Needs',
      columns: ['Building', 'Typical setting', 'Main painting concern', 'Planning point'],
      rows: [
        [
          'Older mixed-use building',
          'Near Millis Center and Exchange Street',
          'Aged trim, layered paint, storefront woodwork.',
          'Test for lead before disturbing old paint on pre-1978 buildings.',
        ],
        [
          'Street-front retail unit',
          'Along Main Street (Route 109)',
          'Visible exterior and a customer-facing interior.',
          'Coordinate with the landlord on color and signage rules.',
        ],
        [
          'Small office suite',
          'Plain Street (Route 115) and nearby',
          'Quiet hours, low odor, minimal downtime.',
          'Work in sections and ventilate between shifts.',
        ],
        [
          'Light industrial or warehouse space',
          'Industrial and manufacturing sites in town',
          'Large wall areas, floors, safety markings.',
          'Plan equipment access and any safety coatings.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Millis Center Storefronts Deserve Careful Prep',
      paragraphs: [
        'Millis Center is a National Register historic district, and the oldest commercial buildings sit close to the street with painted wood trim, cornices and sash windows. Those surfaces take weather, salt spray from the road and decades of repainting. Paint that is put over failed layers lasts a short time, so scraping and priming matter more than the color.',
        'The Millis Historical Commission works to make sure preservation is part of planning and development discussions. If your building sits in or near the district, check with the town about any review that could apply to exterior color or material changes before you buy paint.',
        'Inside, the same older buildings often have tin ceilings, plaster and high trim. Tenants frequently inherit uneven surfaces from earlier uses, and part of a good estimate is deciding which flaws get repaired and which are left as character.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Points to Settle With Landlord and Painter in Millis',
      items: [
        'Who owns the paint decisions: the tenant, the landlord or a property manager?',
        'Which hours are available, and are there noise or access rules for the building?',
        'Is the building older than 1978, and has lead been addressed in the plan?',
        'How will customers, staff and deliveries move around work areas?',
        'What products are used for high-touch areas, restrooms and kitchens?',
        'How are ceilings, doors, frames and signage handled?',
        'What documentation does the landlord or insurer need from the contractor?',
        'How is cleanup done between work sessions?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Surfaces That Wear Fastest in Small Millis Businesses',
      items: [
        {
          title: 'Storefront doors and their frames',
          text: 'Constant touch and weather. They need durable coatings and regular touch-up.',
        },
        {
          title: 'Corridor walls and corners',
          text: 'Carts, bags and chairs scuff them. Higher-sheen or washable finishes hold up better.',
        },
        {
          title: 'Restroom walls and ceilings',
          text: 'Moisture and cleaning chemicals break down ordinary paint. Moisture-resistant products help.',
        },
        {
          title: 'Exterior sign boards and railings',
          text: 'Exposed to road spray and sun, these need prep and a suitable exterior coating.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Quiet Weeks for Your Millis Business',
      items: [
        {
          title: 'Deep-winter lull for Millis shops',
          text: 'Many retail and service businesses slow down. Interior work fits well and exteriors wait.',
        },
        {
          title: 'Spring repaint before foot traffic returns',
          text: 'A good time to refresh a storefront before the busier months, once exterior surfaces are dry.',
        },
        {
          title: 'Summer exteriors and open windows',
          text: 'Exteriors are workable, and interiors benefit from open windows and ventilation.',
        },
        {
          title: 'Ahead of holiday shoppers',
          text: 'Retail owners often want work done before shoppers arrive, so book early.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my Millis shop be painted without closing?',
      a: 'Often yes, by working in sections, after hours or on weekends. It depends on the layout, building rules and how much dust and odor your customers will tolerate. Ask for a plan that shows which areas are affected on which days.',
    },
    {
      q: 'Does my landlord need to approve paint colors?',
      a: 'Many commercial leases limit color or finish changes, especially on exteriors and common areas. Check your lease or ask the landlord before ordering materials, and get approvals in writing.',
    },
    {
      q: 'What is the difference between commercial and residential paint?',
      a: 'Commercial work often uses more durable and washable coatings, includes tougher scheduling constraints and may have documentation requirements. The paint is chosen for traffic, cleaning and regulation, not just appearance.',
    },
    {
      q: 'Is lead a concern in older Millis commercial buildings?',
      a: 'It can be in buildings from before 1978, particularly on trim and exteriors. Rules can differ between residential and commercial spaces and for child-occupied areas, so ask any contractor how they identify and handle it.',
    },
    {
      q: 'How do I paint a restaurant or food-service space in Millis?',
      a: 'Use coatings suited to humidity, grease and frequent washing, and plan around health department and kitchen schedules. A short closure or overnight sections are common, and you should confirm any requirements with the town.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, downtime and coatings in more detail.',
    },
    {
      label: 'Exterior painting in Millis',
      href: '/millis/exterior-painting',
      note: 'Siding, trim and storefront exteriors in the local climate.',
    },
    {
      label: 'Commercial painting in Needham',
      href: '/needham/commercial-painting',
      note: 'A nearby business district with different building types.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the space and your operating hours in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const millisPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const millisHub: LocalPage = {
  key: 'millis',
  title: 'Painters in Millis, MA | Interior, Exterior, Cabinets',
  description:
    'Painting in Millis, MA: interior, exterior, cabinet refinishing and commercial work for river-valley homes, Millis Center and the Route 109 corridor.',
  h1: 'Painting Services in Millis, Massachusetts',
  lede:
    'How painting works in a Norfolk County town of river valleys, mill-era streets and suburban ranches, and where to start.',
  intro: [
    'Millis sits about 19 miles southwest of Boston in Norfolk County, bordered by Norfolk, Sherborn, Holliston, Medfield and Medway. It was settled in 1657 and incorporated in 1885, built up around a center that once held a shoe factory, a steel works and a bottling plant. Today the town describes itself as primarily suburban, with rural areas on its outskirts.',
    'For painting, that history shows up in three ways: older houses and storefronts near Millis Center, a large stock of ranches, capes, colonials and split-levels from the mid-to-late twentieth century, and a landscape of river and brook valleys that keeps paint working harder. This page maps those pieces to the four services and points you to the right one.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Matched to Millis Properties',
      intro: 'Pick the one that fits your property, then open its page for details.',
      items: [
        {
          title: 'Rooms, trim and ceilings, Millis style',
          text: 'Interior painting for plaster in older houses and drywall in newer ones, with lead-safe thinking for pre-1978 homes. See the Millis interior painting page.',
        },
        {
          title: 'Siding, trim and doors in the river valley',
          text: 'Exterior painting that deals with shade, damp and freeze-thaw on clapboard, shingle, vinyl and aluminum. See the Millis exterior painting page.',
        },
        {
          title: 'Dated kitchens without a remodel',
          text: 'Cabinet refinishing for the oak and laminate kitchens common in ranch and colonial layouts. See the Millis cabinet refinishing page.',
        },
        {
          title: 'Shops, offices and light industry',
          text: 'Commercial painting scheduled around occupied space near Main Street and the Route 109 corridor. See the Millis commercial painting page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Water Shapes Painting in Millis',
      paragraphs: [
        'The Charles River runs through Millis and Bogastow Brook is the best-known of its smaller streams. Rocky Narrows Reservation, managed by The Trustees of Reservations, sits along the brook’s upper course. A town laced with water has more shaded lots, more low ground and more damp air than a hilltop suburb.',
        'For a homeowner, that means mildew on north walls, basement paint that peels when moisture moves through masonry and trim that rots from the bottom. For a business, it means entrances and signs that take weather and road spray. Paint choices and prep are where those conditions get answered.',
        'It also means timing matters. Surfaces that look dry may hold moisture for days after rain, and morning dew in valley lots can delay exterior work later than you expect.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Look to Finished Walls',
      intro: 'What the process looks like for a Millis project, whichever service you need.',
      steps: [
        {
          title: 'Send the basics through the form',
          desc: 'Tell us the address area, house age, rooms or surfaces involved and what you want changed.',
        },
        {
          title: 'Site visit and scope',
          desc: 'The estimator looks at surfaces, moisture, repair needs and access, and writes down what is included.',
        },
        {
          title: 'Written estimate you can compare',
          desc: 'Prep, repairs, paint and cleanup are itemized so bids can be compared fairly.',
        },
        {
          title: 'Scheduling around weather and life',
          desc: 'Exterior work waits for dry, warm conditions; interior and commercial work is fitted around your household or opening hours.',
        },
        {
          title: 'Work, walkthrough and touch-ups',
          desc: 'The finished job is reviewed with you in daylight and any touch-ups are listed and completed.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Old Center, Suburban Streets: What Changes for Painting',
      columns: ['Area of Millis', 'What you usually find', 'Painting priority', 'Best page to read'],
      rows: [
        [
          'Millis Center and nearby streets',
          'Older houses and storefronts, wood trim, historic district',
          'Careful prep, lead-safe practices, matching existing details',
          'Interior or exterior painting',
        ],
        [
          'Main Street (Route 109) corridor',
          'Retail, offices and services, plus homes',
          'Scheduling around open hours and visible exteriors',
          'Commercial painting',
        ],
        [
          'Plain Street (Route 115) and nearby roads',
          'Mid-century and later single-family houses',
          'Siding care, repainting trim, updating kitchens',
          'Exterior painting or cabinet refinishing',
        ],
        [
          'River and brook valley lots',
          'Shaded yards, low ground, damp basements',
          'Mildew control, moisture-aware primers',
          'Exterior or interior painting',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Millis Homeowners Should Ask Any Painter',
      items: [
        'Does the estimate separate prep, repairs and painting?',
        'How will mildew and moisture problems be handled on my property?',
        'What happens if my home was built before 1978?',
        'Which products are planned and why are they suited to my surfaces?',
        'How are my floors, plants and belongings protected?',
        'What are the work hours and how is cleanup done each day?',
        'How are touch-ups and problems after the job handled?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting in Millis',
      items: [
        {
          title: 'Spring walk-around after thaw',
          text: 'Inspect siding and trim after winter, and book exterior work for when surfaces are dry.',
        },
        {
          title: 'Summer, the main exterior season',
          text: 'The main exterior season. Interior jobs also run well, with humidity managed near the river valleys.',
        },
        {
          title: 'Fall, mild nights for siding',
          text: 'A strong window for exteriors while nights are still mild, and for interiors before the holidays.',
        },
        {
          title: 'Winter, indoor work and estimates',
          text: 'Interior, cabinet and commercial work continue indoors. It is also the time to get estimates for spring.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What should I know about painting a house in Millis, MA?',
      a: 'Think about water and age. River and brook valleys bring shade and dampness, so mildew control and thorough prep matter. If your house was built before 1978, ask how lead-safe rules will be followed. Then match the service to the surface: siding, interior rooms, cabinets or a commercial space.',
    },
    {
      q: 'Is Millis Center subject to special rules on exterior paint?',
      a: 'Millis Center is a National Register historic district, and the town has a Historical Commission. National Register listing alone does not restrict private owners, but it is wise to check with the town about your specific address before changing colors or materials.',
    },
    {
      q: 'Which painting service should I book first for an older Millis house?',
      a: 'Exterior work is weather-dependent and often goes first if siding or trim is failing, because water damage spreads. Interior work and cabinets can be done at any time of year. A quick inspection helps you decide the order.',
    },
    {
      q: 'Do you serve towns near Millis?',
      a: 'Mass Painters Pro serves Massachusetts. Pages for nearby places such as Needham and Wellesley are linked below if your property is closer to one of them.',
    },
    {
      q: 'How do I start a painting project in Millis?',
      a: 'Fill out the online estimate form with your address area, the type of work and a few details about the house or building. Photos and the year the property was built help the estimate fit the job.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Millis',
      href: '/millis/interior-painting',
      note: 'Plaster, drywall, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Millis',
      href: '/millis/exterior-painting',
      note: 'Siding, shade, damp and season windows.',
    },
    {
      label: 'Cabinet refinishing in Millis',
      href: '/millis/cabinet-refinishing',
      note: 'Refinish or replace for ranch and colonial kitchens.',
    },
    {
      label: 'Commercial painting in Millis',
      href: '/millis/commercial-painting',
      note: 'Occupied-space scheduling for local businesses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Start with the online form.',
    },
  ],
};
