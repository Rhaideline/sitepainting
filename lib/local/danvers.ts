import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * DANVERS, MA: research notes.
 *
 * Sources opened: Wikipedia, Danvers, Massachusetts (ZIP codes 01923 and 01937;
 * villages Burley's Corner, Danvers Center, Danversport, Downtown, Ferncroft,
 * Hathorne, Putnamville, Tapleyville; Salem Village 1636; Great Danvers Fire
 * 1845; railroad 1847; Danvers State Hospital 1878 to 1992, apartments 2008;
 * Liberty Tree Mall 1972; tidal Danvers River formed by the Porter, Crane and
 * Waters rivers; Ipswich River on the western border; Putnamville Reservoir;
 * hills of about 130 to 180 ft; I-95, Route 128, US 1, Routes 35, 62, 114) and
 * the EPA RRP page. The town website and mass.gov could not be read, so no
 * local rule other than the federal RRP rule is stated as a PermitFact.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA states that anyone paid to perform work that disturbs paint in housing built before 1978 must be certified in lead-safe work practices, and that this includes sole proprietorships.',
    'The page says the rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'Massachusetts is on EPA’s list of states authorized to run their own program, so the state side of the requirements is worth checking too.',
  ],
};

const EPA_CHILDCARE: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'Per EPA, renovations in child-occupied facilities in buildings built before 1978 may only be performed by lead-safe certified renovation firms.',
    'Property management companies that perform, offer or claim to perform paint-disturbing work in covered buildings must themselves be lead-safe certified firms.',
    'If your tenant is a preschool or daycare inside an older Danvers building, ask any painter for proof of lead-safe certification before the schedule is set.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'The federal line is 1978: EPA says lead-based paint was banned for homes that year and that most homes built before it may still contain some.',
    'A paid crew, a landlord or a flipper working on a pre-1978 house is inside the rule; an owner painting their own home generally is not.',
  ],
};

export const danversProfile: CityProfile = {
  slug: 'danvers',
  county: 'Essex County',
  zips: ['01923', '01937 (Hathorne)'],
  areas: [
    'Danvers Center and Downtown (Danvers Square)',
    'Danversport',
    'Tapleyville',
    'Putnamville',
    'Hathorne',
    'Ferncroft',
    'Burley’s Corner',
  ],
  housing:
    'Danvers began as Salem Village in 1636 and was incorporated as a town in 1757, so the oldest buildings are farmhouses and village houses from the colonial and early national years. The Great Danvers Fire of 1845 destroyed buildings in Danvers Square, the railroad arrived in 1847, and the late 1800s brought the shoe industry and villages such as Tapleyville and Putnamville. Later growth added suburban neighborhoods, and the former Danvers State Hospital grounds were converted to apartments in 2008. The result is a town where houses of very different ages sit within a mile of each other.',
  ground:
    'Danvers covers about 14 square miles, roughly 5.75% of it water. The tidal Danvers River, formed by the Porter, Crane and Waters rivers, brings salt-tinged air and damp to Danversport, which sits at about sea level, while hills of roughly 130 to 180 feet rise elsewhere in town, including Folly Hill, Hathorne Hill and Putnam Hill. The Ipswich River runs along the western border and the Putnamville Reservoir sits in the north end.',
  landmarks: [
    'Rebecca Nurse Homestead',
    'Danvers State Hospital site (apartments since 2008)',
    'Peabody Institute Library on Sylvan Street',
    'Endicott Park and Whipple Hill',
    'Liberty Tree Mall (opened 1972)',
    'Putnamville Reservoir',
    'Danvers River and Danversport marinas',
    'St. John’s Preparatory School on Dales Hill',
  ],
  roads: ['Interstate 95', 'Route 128', 'U.S. Route 1', 'Route 35', 'Route 62', 'Route 114'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'danvers/interior-painting',
  title: 'Interior Painting in Danvers, MA: Old Houses to New',
  description:
    'Interior painting for Danvers, MA homes, from village-era houses near the Square to later subdivisions: plaster, trim, lead-safe prep. Estimate form.',
  h1: 'Interior Painting for Danvers, Massachusetts Homes',
  lede:
    'Room-by-room painting for houses that range from colonial-era farmhouses to apartment conversions, with prep matched to the age of your walls.',
  intro: [
    'Few Massachusetts towns put as many different house ages in a small area as Danvers does. The town started as Salem Village in 1636 and became its own town in 1757, so there are farmhouses and village houses that have been repainted many times over. The 1845 fire in Danvers Square and the railroad that came in 1847 shaped what was rebuilt afterward, and the shoe-making years of the late 1800s filled villages like Tapleyville and Putnamville with working houses. More recent neighborhoods, and the apartments at the former state hospital grounds, round out the mix.',
    'That variety is the first thing to think about before choosing a color. Walls in an old house are rarely flat, trim has dozens of coats on it, and paint from before 1978 may contain lead. A newer house has the opposite problem: large, flat drywall surfaces where every roller mark and bad patch shows in side light. This page walks through what interior painting involves in each case and what to ask before work starts.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Walls of a Danvers House Before Quoting Color',
      paragraphs: [
        'In the older village houses around Danvers Center, Tapleyville and Putnamville, plaster over lath is common. Plaster develops hairline cracks as a house settles through New England winters, and humid summers move the framing a little more. Sound plaster takes paint beautifully. Loose plaster, a ceiling that bounces when you press it, or a stain that comes back after a coat of primer all point to something behind the surface that paint cannot fix.',
        'Newer drywall houses are easier but not trivial. Taped seams ghost through flat paint, nail pops show up after the first heating season, and builder-grade flat paint scuffs when you wipe it. Deciding whether the room needs a skim, a good primer or just a washed and patched surface is the real estimate. Walking through each room with a flashlight held flat against the wall shows what a finished coat will show.',
        'Rooms near water get their own attention. Houses in the low ground around Danversport and the river valleys can carry more damp in the basement and first floor, and a basement stairwell or a first-floor bathroom with peeling paint may need the moisture source dealt with before any color goes on.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Interior Problems That Keep Coming Back in Older Danvers Homes',
      intro: 'Each of these looks like a paint problem and is actually something else underneath.',
      items: [
        {
          title: 'Peeling trim that was painted over varnish',
          text: 'Old woodwork was often varnished, then painted without sanding or bonding primer. The new coat lets go in sheets. The fix is a proper abrasion and a bonding primer, not another topcoat.',
        },
        {
          title: 'Ceiling stains from an old roof leak',
          text: 'A brown ring that bleeds through two coats is a stain blocker job, and only after the leak is confirmed to be repaired. Painting over an active leak just hides it until the next storm.',
        },
        {
          title: 'Crazed, thick paint on window casings',
          text: 'A century of coats makes sashes stick and edges round over. Careful scraping and feathering restores crisp lines, and in a pre-1978 house that work follows lead-safe practice.',
        },
        {
          title: 'Closet and stairwell walls nobody ever finished',
          text: 'Conversions and additions often leave hidden surfaces half-primed. Those are cheap to do while the room is empty and awkward to do later.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules That Apply to Pre-1978 Danvers Houses',
      intro:
        'With so many Danvers houses predating 1978, this is not a footnote. It decides who can legally do the sanding and scraping.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Painted, From Empty Floor to Last Cut Line',
      intro: 'A practical order of work, so you know what is happening at each stage.',
      steps: [
        {
          title: 'Move, cover and mask',
          desc: 'Furniture is pulled to the center or out, floors are covered with taped paper or canvas and outlets and fixtures are masked or removed.',
        },
        {
          title: 'Repair what the walls are telling you',
          desc: 'Cracks are opened and filled, loose plaster is secured or removed, nail pops are reset and old patches are feathered flat.',
        },
        {
          title: 'Sand, spot-prime and caulk',
          desc: 'Patches get primer so they do not flash through the finish, and trim gaps are caulked so the line against the wall stays clean.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces. Trim goes last because it takes the sharpest line.',
        },
        {
          title: 'Walk the room in raking light',
          desc: 'Before the tape comes off, the room is checked with a light held low against each wall so misses are touched up while everything is still covered.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With a Painter Before the Drop Cloths Come Out',
      items: [
        'Was your house built before 1978, and will the crew follow lead-safe practices for sanding and scraping?',
        'Which rooms have plaster and which have drywall, and does the plan treat them differently?',
        'Are ceilings, closets, doors and the insides of cabinets included or separate?',
        'Who is responsible for moving heavy furniture and for removing wall hangings and switch plates?',
        'What primer is planned for stained, patched or previously glossy surfaces?',
        'Which sheen goes on walls, ceilings, trim and doors, and why?',
        'How will you keep the work area sealed off from the rest of the house, and from pets?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Different Danvers Rooms',
      intro: 'Sheen affects durability and how much of the wall’s flaws show.',
      columns: ['Room', 'Typical sheen', 'Why it fits', 'Watch for'],
      rows: [
        [
          'Living and dining rooms with plaster walls',
          'Flat or matte',
          'Soft sheen hides the waves in old plaster.',
          'Matte scuffs in hallways, so use a more washable finish there.',
        ],
        [
          'Kitchens and baths',
          'Satin or semi-gloss on trim',
          'Wipes clean and tolerates steam.',
          'Glossier paint exposes every flaw, so prep matters more.',
        ],
        [
          'Bedrooms and offices in newer drywall',
          'Eggshell',
          'Slight sheen, easy to touch up.',
          'Touch-ups can flash if the can is old.',
        ],
        [
          'Woodwork and doors',
          'Semi-gloss or satin',
          'Hard surface that stands up to hands.',
          'Needs a real bonding primer over old varnish.',
        ],
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Danvers house need lead-safe painting?',
      a: 'If it was built before 1978, assume it might. EPA says paid contractors who disturb paint in housing built before 1978 must be certified in lead-safe work practices. Homeowners working on their own home are generally outside that rule, but renting part of it changes the answer. A test kit or lab test can tell you what is actually on your trim.',
    },
    {
      q: 'Can plaster walls in an old Danvers house be painted without skim coating?',
      a: 'Often yes. Sound plaster with hairline cracks usually just needs the cracks opened and filled, spot priming and a flat or matte finish. Skim coating is for walls with widespread damage, wallpaper residue or heavy texture.',
    },
    {
      q: 'Why is paint peeling on the woodwork in my older home?',
      a: 'Usually adhesion. Woodwork that was varnished and later painted without sanding or primer will let go in sheets. Scrape, sand to a dull surface, prime with a bonding primer and recoat.',
    },
    {
      q: 'How do I keep dust under control during interior painting?',
      a: 'Seal doorways with plastic, cover floors and vents, and sand with a vacuum attachment where possible. In an occupied house, working room by room and cleaning each one before moving on keeps the rest of the house usable.',
    },
    {
      q: 'Should I paint a basement or first-floor room that smells damp?',
      a: 'Find the moisture source first. Painting over damp masonry or a leaking wall traps the water and the paint blisters. Once it is dry, a masonry-appropriate primer and a washable finish are the usual route.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Danvers',
      href: '/danvers/exterior-painting',
      note: 'What the weather, the river valleys and older siding mean for the outside of the house.',
    },
    {
      label: 'Painting in Danvers, overview',
      href: '/danvers',
      note: 'All four services and how they fit this town.',
    },
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'Next door, with even older housing and its own lead-paint considerations.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading before any scraping starts.',
    },
  ],
};

const exterior: LocalPage = {
  key: 'danvers/exterior-painting',
  title: 'Exterior Painting in Danvers, MA: Tidal Air and Hills',
  description:
    'Exterior house painting in Danvers, MA: damp river valleys, hilltop wind, wood and vinyl siding, scraping and priming, and which months suit the work.',
  h1: 'Exterior House Painting in Danvers, MA',
  lede:
    'Siding, trim and doors painted with the Danvers River, the hills and the shaded wooded lots in mind, not just the color chart.',
  intro: [
    'Exterior paint in Danvers is judged by two things: how well the old surface was prepared and how much water the house sees. The town covers about 14 square miles, and about 5.75% of that is water. The tidal Danvers River, formed where the Porter, Crane and Waters rivers meet, reaches Danversport, which sits at sea level. A few miles inland the ground climbs to hills of roughly 130 to 180 feet such as Folly Hill and Hathorne Hill, where the wind has an open run at the walls.',
    'A house in Danversport, a farmhouse on a hill near Hathorne and a ranch under big trees near the Ipswich River can all be painted in the same week and age completely differently. Mildew, wind-driven rain, hot south walls and winter ice each attack different parts of the house. Here is what to look at on your own exterior and what a proper job covers.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Danvers Exterior Painting by Month',
      intro: 'Paint needs dry surfaces and mild temperatures. The usable window is shorter than most owners expect.',
      items: [
        {
          title: 'Snowmelt weeks in April',
          text: 'Good for inspection and washing. Siding is often still damp from snowmelt, so painting waits until boards have dried through and nights stay above the minimum on the can.',
        },
        {
          title: 'The dry stretch from late May',
          text: 'The most dependable stretch: dry boards, moderate temperatures and long days. Schedules fill fastest here, so estimates are best requested early in spring.',
        },
        {
          title: 'Midsummer heat and dew',
          text: 'Hot walls dry paint too fast, so crews follow the shade around the house. Morning dew near the river can delay the first coat on shaded sides.',
        },
        {
          title: 'Cool, dry weeks before leaf fall',
          text: 'A second strong window. Cooler nights and lower humidity help curing, but leaf fall and shorter days mean working to the weather.',
        },
        {
          title: 'The off-season for outdoor coatings',
          text: 'Not a painting season outdoors. It is a good time to book spring work, choose colors and handle interior projects.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Tidal Air and River Valleys Do to a House in Danversport and Beyond',
      paragraphs: [
        'Salt-tinged damp from the tidal Danvers River does not flake paint overnight, but it keeps shaded surfaces wetter for longer. Mildew grows on north walls, under eaves and behind shrubs that block airflow. Washing mildew off and treating the surface before priming matters more here than anywhere else on the house.',
        'Houses near the Ipswich River on the western edge and the brook-fed low ground carry similar damp, plus shade from mature trees. A green film on the north siding and moss lines along the bottom courses are signs that the paint is working hard. Trimming back plantings by a foot or two and fixing a gutter that spills on one corner extends a paint job more than a premium topcoat.',
        'Up on the hills, the problem flips. Wind-driven rain forces water into butt joints and window heads, and southwest walls bake. Those faces fail earlier, usually as cracking and chalking at the sills first.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on Danvers Houses',
      items: [
        {
          title: 'Window sills and the bottom of casings',
          text: 'Water sits on horizontal surfaces. Open grain and failed caulk let it in, and the paint lifts in a line along the sill.',
        },
        {
          title: 'Lowest boards, where soil and snow splash',
          text: 'Splash-back from soil, snow piles and sprinklers keeps the lowest boards wet. Keep soil and mulch clear of the siding.',
        },
        {
          title: 'Corners and butt joints',
          text: 'Seams open as boards move. Without fresh caulk and primer on the end grain, water wicks behind the finish.',
        },
        {
          title: 'Door thresholds and the foot of porch columns',
          text: 'They take foot traffic, pooled water and ice melt. A fresh coat here lasts only if the wood below is sound.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding and Trim Materials Seen Around Town',
      intro: 'The substrate decides the prep, the primer and how long the finish will last.',
      columns: ['Surface', 'Prep it needs', 'How it ages', 'Careful about'],
      rows: [
        [
          'Wood clapboards on older houses',
          'Scrape loose paint, sand edges, prime bare wood, caulk joints',
          'Paint builds up over decades; edges round and crack.',
          'Pre-1978 paint on scraped surfaces calls for lead-safe handling.',
        ],
        [
          'Wood shingles on capes and farmhouses',
          'Wash, let dry thoroughly, brush-prime, then coat',
          'Textured surface holds water and holds paint well.',
          'Spraying without back-brushing leaves thin spots.',
        ],
        [
          'Vinyl or aluminum siding',
          'Wash, check for chalking, use paint rated for the surface',
          'Fades and chalks; can be painted in moderate colors.',
          'Dark colors can warp vinyl by absorbing heat.',
        ],
        [
          'Composite or cement-board trim',
          'Clean, prime cut edges, caulk joints',
          'Stable with little movement.',
          'Cut ends must be sealed or they take on water.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Proper Exterior Job Includes, in Order',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Dirt, mildew and chalk are removed with low pressure and cleaner, then the house dries for a day or more before any scraping starts.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Failed paint is removed to a firm edge, soft wood is replaced or filled and loose caulk is cut out.',
        },
        {
          title: 'Prime bare spots and ends',
          desc: 'Bare wood, patches and cut ends get a primer matched to the surface so topcoats stay put.',
        },
        {
          title: 'Caulk and fill',
          desc: 'Gaps at trim, corners and windows are sealed with exterior-grade caulk that can flex as the house moves.',
        },
        {
          title: 'Two finish coats, then the details',
          desc: 'Siding gets the finish first, then trim and doors. Sills and thresholds get extra attention.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Exterior Job Is Booked in Danvers',
      items: [
        'How will mildew on the shaded sides be treated before priming?',
        'Is any scraped paint from before 1978, and how will the crew contain it?',
        'What happens to rotted wood: replaced, filled, or flagged for a carpenter?',
        'How many coats are included on siding and on trim, and what product category?',
        'What is the lowest temperature and humidity at which the crew will apply paint?',
        'Are windows, shutters, gutters and the garage door in the scope?',
        'Will the crew protect shrubs and the driveway, and how is cleanup handled?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Danvers?',
      a: 'Late spring and early fall usually offer the best conditions: dry boards, moderate temperatures and lower humidity. Summer works with scheduling around sun and dew. Winter is generally not suitable for exterior latex or oil finishes.',
    },
    {
      q: 'Is mildew on my siding something to paint over?',
      a: 'No. Painting over mildew lets it grow back through the new coat. It should be killed and washed off, the surface should dry, and then it should be primed where needed.',
    },
    {
      q: 'How long should an exterior paint job last in this climate?',
      a: 'It varies with prep, exposure and surface. South and west walls and horizontal surfaces wear first. Good preparation and sound caulk are the biggest factors in how long a finish lasts.',
    },
    {
      q: 'Is it safe to repaint vinyl siding on a Danvers house?',
      a: 'It can, with a cleaned surface and paint made for vinyl, in colors similar in tone to the original. Very dark colors absorb heat and can distort the panels.',
    },
    {
      q: 'Do I need to worry about old lead paint on the outside of my house?',
      a: 'Yes, if the house predates 1978. EPA says paid contractors disturbing paint on pre-1978 housing must be certified in lead-safe practices. Ask any bidder about this, and test suspicious paint before scraping.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Danvers',
      href: '/danvers/interior-painting',
      note: 'The plaster, trim and room-by-room side of the same houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types compare across freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'Neighboring coastal town with older wood siding.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your house and surfaces.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'danvers/cabinet-refinishing',
  title: 'Cabinet Refinishing in Danvers, MA: Paint vs Replace',
  description:
    'Kitchen and bath cabinet refinishing in Danvers, MA: when to refinish versus replace, door and box prep, finish types, and what to ask about the process.',
  h1: 'Kitchen Cabinet Refinishing in Danvers, MA',
  lede:
    'A practical look at refinishing cabinets in Danvers kitchens, from old village houses to condo and apartment conversions.',
  intro: [
    'Danvers kitchens come from very different eras. A farmhouse or village house near Danvers Center may have a kitchen that was rebuilt several times, with a mix of old face frames and newer boxes. A suburban house from a later development often has stock builder cabinets in oak or maple veneer. Apartments created when the former state hospital grounds were converted in 2008 have a more recent, uniform set of cabinets. Each calls for a different decision about refinishing.',
    'Refinishing keeps the existing boxes and doors and changes only the surface. It makes sense when the cabinets are structurally sound and the layout works. It does not make sense when the boxes are swollen, the layout fights you, or you want to move walls. This page explains how to decide, what the work includes and what separates a durable cabinet finish from one that chips within a year.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Danvers Kitchen Decision Table',
      intro: 'Three routes, and honestly one is not always the cheapest or the best.',
      columns: ['Route', 'What changes', 'Best when', 'Trade-off'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Doors, drawer fronts and frames get new color; hardware can be updated',
          'Boxes are solid, layout works, you want a new look',
          'Wood grain can telegraph through paint; some owners prefer a smooth look and some prefer visible grain.',
        ],
        [
          'Reface',
          'New veneer on frames and new doors',
          'You want a different door style with the same boxes',
          'Costs more than refinishing, and the boxes underneath stay as they are.',
        ],
        [
          'Replace',
          'Everything, including layout',
          'Boxes are damaged or you need a new floor plan',
          'The most disruption and the longest lead time.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Older Danvers Kitchens Often Suit Refinishing Better Than You Expect',
      paragraphs: [
        'Many kitchens in older Danvers houses have solid wood doors and frames, built in an era when cabinet boxes were real lumber and not particleboard. Solid wood holds up to sanding and recoating well. If the doors are intact, the finish is the only thing that has aged, and that is exactly what refinishing solves.',
        'Kitchens in houses that have been added onto are different. An addition may have cabinets from two different decades side by side, with mismatched stain and door styles. Painting everything one color is often the cleanest way to unify them, as long as the door profiles are not wildly different.',
        'Particleboard or laminate boxes, common in lower-cost kitchens of later decades, are another matter. Water damage around a sink swells those boxes permanently, and no paint will hide swollen edges for long. In that case, replacing the damaged section may be more sensible than refinishing the whole kitchen.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Sequence for Refinishing a Kitchen Without Living in a Mess',
      steps: [
        {
          title: 'Number and remove doors and hardware',
          desc: 'Each door and drawer front is labeled so it returns to the same opening. Hinges and pulls are bagged by location.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen cabinets carry years of cooking residue. Paint will not hold over it, so a degreaser pass comes before any sanding.',
        },
        {
          title: 'Sand, fill and repair',
          desc: 'Dings, old hinge holes and open grain are filled; glossy surfaces are scuffed so primer can grab.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or stained surfaces blocks tannin bleed and gives the topcoat something to hold.',
        },
        {
          title: 'Spray or brush the finish in thin coats',
          desc: 'Thin, even coats with light sanding between them cure harder than one heavy coat.',
        },
        {
          title: 'Cure before reinstalling',
          desc: 'Doors are rehung after the finish has hardened enough to resist a thumbnail. Full cure takes longer, so go gently for the first couple of weeks.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Problems to Watch For After Cabinet Painting',
      items: [
        {
          title: 'Chipping at door edges',
          text: 'Edges take the most contact. Poor adhesion from skipped degreasing or no bonding primer shows up first here.',
        },
        {
          title: 'Sticky doors in humid weather',
          text: 'Paint that was not fully cured can bond to the frame when it is humid. Thin coats and cure time prevent this.',
        },
        {
          title: 'Yellowing on white',
          text: 'Some finishes shift toward yellow near heat and light over time. Ask about the product category and its record on white.',
        },
        {
          title: 'Grain showing through painted oak',
          text: 'Open-grain oak shows through paint unless grain filler is used. Decide ahead of time whether you want the grain visible.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hand Over Your Kitchen: Questions Worth Asking',
      items: [
        'Will doors and drawers be taken off site, or finished in place?',
        'How is the kitchen kept usable during the work, and for how long without a stove or sink?',
        'What cleaner, primer and topcoat are used, and are they made for cabinets?',
        'How is the grain on oak or ash cabinets handled?',
        'Are hinges and pulls replaced, reused or both?',
        'Is the inside of the boxes finished, or only the visible faces?',
        'How do I care for the finish during the curing period?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Rules That Reach Old Kitchen Woodwork',
      intro:
        'In a Danvers house built before 1978 the cabinets, window casings and trim around the kitchen may carry old lead paint.',
      permit: EPA_RRP,
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing cabinets instead of replacing them?',
      a: 'If the boxes are solid and the layout works, refinishing usually costs less and creates less disruption than replacement. If boxes are swollen, falling apart or the layout needs to change, replacement makes more sense.',
    },
    {
      q: 'Can laminate or thermofoil cabinets be painted?',
      a: 'Sometimes, with the right primer. Peeling thermofoil usually cannot be saved, because the vinyl layer is separating from the core. Laminate in good shape can be primed with a product made for slick surfaces.',
    },
    {
      q: 'How long does a refinished cabinet finish need to cure?',
      a: 'It feels dry in hours or days but keeps hardening for weeks. Ask the painter for specific guidance on the product used, and be gentle with doors and drawer fronts at first.',
    },
    {
      q: 'Paint or stain: which suits worn Danvers kitchen cabinets?',
      a: 'Paint hides worn finish and unifies mismatched wood. Stain keeps the grain visible but needs wood in good condition and works best when going the same tone or darker.',
    },
    {
      q: 'Does a kitchen in an older house need special care because of lead paint?',
      a: 'It can. If the house predates 1978, sanding painted cabinets and trim creates dust that may contain lead. EPA requires certified firms for paid work in covered housing, so ask before scheduling.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Danvers',
      href: '/danvers/interior-painting',
      note: 'Walls and ceilings are often painted alongside a kitchen refresh.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the two routes.',
    },
    {
      label: 'Cabinet refinishing in Andover',
      href: '/andover/cabinet-refinishing',
      note: 'Larger, newer kitchens in a neighboring Essex County town.',
    },
    {
      label: 'Ask for an estimate',
      href: '/contact',
      note: 'Describe your kitchen and cabinet material in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'danvers/commercial-painting',
  title: 'Commercial Painting in Danvers, MA: Route 1 & Downtown',
  description:
    'Commercial painting for Danvers, MA businesses: retail and dealerships on Route 1, offices, downtown storefronts, scheduling around occupied space.',
  h1: 'Commercial Painting in Danvers, Massachusetts',
  lede:
    'Painting for retail, offices, storefronts and mixed-use buildings in a town built around a historic square and a busy highway corridor.',
  intro: [
    'Danvers businesses are spread across very different settings. Downtown around Danvers Square has older buildings, some rebuilt after the 1845 fire. U.S. Route 1 and the Route 128 and I-95 interchanges carry the dealerships and retail, along with the Liberty Tree Mall, which opened in 1972. The town is also home to offices and laboratories, including the headquarters of Cell Signaling Technology and Copyright Clearance Center. Each setting needs a different painting plan.',
    'The common thread is that a business cannot simply close for a week. A storefront has to keep serving customers, an office has to keep its staff working, and a dealership has to keep its showroom presentable. Commercial painting here is mostly a scheduling and protection problem, with the painting itself a second concern.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Commercial Space in Danvers and What Each One Needs',
      items: [
        {
          title: 'Downtown storefronts and older mixed-use buildings',
          text: 'Wood trim, old brick and shared walls with apartments upstairs. Exterior work needs careful prep and often has to avoid blocking sidewalks.',
        },
        {
          title: 'Route 1 retail and dealerships',
          text: 'Large, visible exteriors and showrooms. Work is usually scheduled in off-hours or in sections to keep the lot and floor in use.',
        },
        {
          title: 'Office and lab buildings',
          text: 'Open floors, conference rooms and clean spaces. Low-odor products and weekend scheduling reduce disruption for staff and sensitive equipment.',
        },
        {
          title: 'Apartment common areas and former institutional buildings',
          text: 'Long corridors, stairwells and lobbies. Painting runs section by section so residents always have a way through.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting an Occupied Space Without Shutting It Down',
      intro: 'A workable sequence for a business that has to stay open.',
      steps: [
        {
          title: 'Walk the space with the person who runs it',
          desc: 'Hours, deliveries, peak times and sensitive areas decide the plan more than the paint does.',
        },
        {
          title: 'Break the building into zones',
          desc: 'Each zone is emptied, protected, painted and returned before the next one begins.',
        },
        {
          title: 'Schedule noisy and smelly work for quiet hours',
          desc: 'Sanding, spraying and strong-smelling coatings go in evenings or weekends when possible.',
        },
        {
          title: 'Keep exits, signage and walkways clear',
          desc: 'Wet-paint signs, taped lanes and protected entrances keep customers and staff safe.',
        },
        {
          title: 'Final walk before reopening a zone',
          desc: 'Touch-ups are done and the space is cleaned before it is handed back.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Storefronts Around Danvers Square: Old Buildings, Visible Details',
      paragraphs: [
        'A storefront is the most scrutinized paint job in town. Every flaw is visible from the sidewalk, and the trim, window frames and signage backing take weather and salt from winter road treatment. Prep matters: failing caulk at window frames and rotted sills must be dealt with before any new paint goes on, or the finish fails within a season or two.',
        'Older downtown buildings may carry decades of paint layers. If a building predates 1978, scraping can raise lead dust, and the federal rule on paid work in covered housing and child-occupied facilities applies in some cases, such as an apartment above a shop. Check the use of the building before assuming the rule does not apply.',
        'Color matters beyond taste. A building with a consistent look supports its neighbors, and some owners coordinate trim colors along a block informally. Decide on color with the tenant, the owner and any sign requirements in mind.',
      ],
    },
    {
      kind: 'permit',
      heading: 'When Lead-Safe Rules Reach a Commercial Building',
      intro: 'Not every commercial job is covered, but some are, and the trigger is easy to miss.',
      permit: EPA_CHILDCARE,
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Danvers Commercial Surface',
      columns: ['Surface', 'Typical coating', 'Why', 'Consider'],
      rows: [
        [
          'Office walls',
          'Low-odor, washable acrylic',
          'Quick return to use and easy to maintain.',
          'Scuff-resistant finish in corridors and by doors.',
        ],
        [
          'Showroom and retail walls',
          'Durable eggshell or satin',
          'Takes traffic and cleaning.',
          'Match brand colors carefully; sample on the wall first.',
        ],
        [
          'Exterior masonry and metal',
          'Masonry or direct-to-metal coating',
          'Bonds to the substrate in weather.',
          'Rust and efflorescence need correction first.',
        ],
        [
          'Warehouse or back-of-house',
          'Industrial enamel or epoxy floors',
          'Resists wear and washdown.',
          'Floors need clean, dry, profiled concrete.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager or Owner in Danvers Should Pin Down in Writing',
      items: [
        'Which hours the crew may work, and which areas are off limits.',
        'How access is controlled: keys, alarms, badge systems.',
        'Which products are used and whether odor is a concern for tenants.',
        'How equipment, ladders and lifts are kept away from customers.',
        'Who handles permits or notices to tenants and neighbors.',
        'How touch-ups and punch list items are handled after completion.',
        'Whether any part of the building is covered by lead-safe rules.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Danvers store stay open while it is being painted?',
      a: 'Usually yes with zoning, protection and off-hours work. Painting is done section by section so customers can reach the rest of the space, and noisy or strong-smelling tasks go to evenings or weekends.',
    },
    {
      q: 'What paint is best for high-traffic retail walls?',
      a: 'A durable, washable finish, commonly eggshell or satin in a commercial-grade acrylic. Glossier sheens clean easily but show wall flaws more.',
    },
    {
      q: 'Do lead paint rules apply to my commercial building?',
      a: 'Often not, but they can. EPA covers housing and child-occupied facilities built before 1978, so an apartment over a shop or a daycare suite in an older building may be covered. A purely commercial space built after 1977 generally falls outside it.',
    },
    {
      q: 'How do I schedule exterior painting for a business on a busy road?',
      a: 'Plan around deliveries and peak customer hours, use protected walkways and stage ladders and lifts away from entrances. Weather windows still apply, so book early in the season.',
    },
    {
      q: 'Can an office be painted without moving everyone out?',
      a: 'Often yes. Work can go floor by floor or on weekends, with low-odor products and furniture protected or moved aside, so staff keep working with minimal disruption.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Danvers',
      href: '/danvers/exterior-painting',
      note: 'Siding and trim for homes, with the same weather in mind.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice before you request quotes.',
    },
    {
      label: 'Commercial painting in North Andover',
      href: '/north-andover/commercial-painting',
      note: 'Another Essex County business district.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building, hours and surfaces.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'danvers',
  title: 'Painting Contractor in Danvers, MA | Mass Painters Pro',
  description:
    'Painting in Danvers, MA: interior, exterior, cabinet refinishing and commercial. What to know about the town’s villages, housing ages and river climate.',
  h1: 'Painting Services in Danvers, Massachusetts',
  lede:
    'Four painting services for a town of old villages, river valleys and highway corridors, with notes on what makes Danvers different.',
  intro: [
    'Danvers is a town of villages. Danvers Center and Downtown, Danversport on the tidal river, Tapleyville, Putnamville, Hathorne, Ferncroft and Burley’s Corner each have their own feel, and the housing in them runs from colonial-era farmhouses to modern apartments. A painting plan for one village does not always carry over to the next.',
    'Mass Painters Pro serves Massachusetts with interior painting, exterior painting, cabinet refinishing and commercial painting. This page is the starting point for Danvers: it describes how the town’s history and geography affect paint, then points to the page for each service.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Danvers Painting by Service',
      intro: 'Each service has its own page for the town.',
      items: [
        {
          title: 'Rooms, trim and ceilings',
          text: 'Plaster and drywall rooms, trim, ceilings and lead-safe prep in older houses.',
        },
        {
          title: 'Clapboard, trim and entry doors',
          text: 'Painting with the river damp, hill winds and shade in mind.',
        },
        {
          title: 'Cabinet doors and boxes',
          text: 'Kitchen and bath cabinets, and how to decide between refinishing and replacement.',
        },
        {
          title: 'Shops, offices and common areas',
          text: 'Storefronts, Route 1 retail, offices and common areas, scheduled around occupied space.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Short History That Explains Danvers Houses',
      paragraphs: [
        'Danvers was settled in 1636 as Salem Village and became a separate town in 1757. The 1692 witch trials began here, and the Rebecca Nurse Homestead still stands. A great fire in 1845 destroyed buildings in Danvers Square, the railroad arrived in 1847, and shoe manufacturing grew through the later 1800s.',
        'The state hospital opened in 1878 and closed in 1992. Its grounds were converted to apartments in 2008. Liberty Tree Mall opened in 1972, and the highway corridor brought dealerships and offices. That sequence leaves older houses next to newer ones, and painters see everything from century-old clapboard to recent drywall.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Time of Year for Danvers Painting Work',
      items: [
        {
          title: 'Spring planning window',
          text: 'Estimates, color decisions and interior projects. Exterior work waits for dry boards.',
        },
        {
          title: 'June and July outdoors',
          text: 'Prime time for exteriors, so request estimates early in spring.',
        },
        {
          title: 'Autumn before frost',
          text: 'A second exterior window before the cold, and a good time for kitchens before holidays.',
        },
        {
          title: 'Deep-winter indoor months',
          text: 'Interiors, cabinets and commercial work scheduled around business hours.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule That Applies Across Older Danvers Housing',
      intro: 'The age of a house matters more than the village it is in.',
      permit: EPA_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Start Here: Questions for Any Danvers Painting Project',
      items: [
        'When was the building built, and could the paint contain lead?',
        'Is the surface plaster, drywall, wood, vinyl, masonry or metal?',
        'Is there damp or mildew from a river, brook or shaded lot?',
        'Does the work have to happen around people living or working there?',
        'Do you want an estimate for one service or several together?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Villages, Rivers and Hills: How Geography Shows Up in Paint',
      paragraphs: [
        'Danvers covers about 14 square miles, and a little under six percent of that is water. The tidal Danvers River, formed by the Porter, Crane and Waters rivers, runs through Danversport at roughly sea level, and the Ipswich River follows the western border. Houses near that water stay damp longer, and shaded north walls grow mildew that has to be washed off before any primer goes on.',
        'Elsewhere the ground rises to hills of about 130 to 180 feet, among them Folly Hill, Hathorne Hill, Putnam Hill and Whipple Hill, which is part of Endicott Park. Exposed hillside houses take wind-driven rain on their weather side, and the paint on those faces tends to fail first. Interstate 95, Route 128 and U.S. Route 1 cross the north and west of town, so traffic grime and winter road salt reach buildings near the interchanges and along Routes 35, 62 and 114.',
        'None of this means every house needs a special system. It means an honest estimate starts by looking at which walls get sun, which stay wet and what the surface is made of, then sets the preparation to match.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting an Estimate for Your Danvers Property',
      steps: [
        {
          title: 'Describe the job in the form',
          desc: 'Say what you want painted, what the surfaces are and roughly when the building was built.',
        },
        {
          title: 'Add photos and notes',
          desc: 'Photos of problem areas help show what needs preparation beyond painting.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check that prep, coats, products and cleanup are spelled out before agreeing to anything.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Danvers neighborhoods do you paint in?',
      a: 'Mass Painters Pro serves Massachusetts, including Danvers Center, Danversport, Tapleyville, Putnamville, Hathorne, Ferncroft and Burley’s Corner. Describe your address in the form.',
    },
    {
      q: 'How do I request an estimate in Danvers?',
      a: 'Use the online estimate form on the site; the form and the chat are the two ways to reach the team.',
    },
    {
      q: 'Does the age of my Danvers house change how it is painted?',
      a: 'Yes. Older houses may have plaster, many layers of paint and lead, and newer ones usually have drywall and simpler prep. Surface and age decide the preparation.',
    },
    {
      q: 'Can interior, exterior and cabinet work be combined?',
      a: 'Often yes. Ask for one scope that covers each service so the schedule and color choices fit together.',
    },
    {
      q: 'Why do two Danvers houses on the same street weather differently?',
      a: 'Shade, wind, distance from the river and the age of the last paint job all differ lot to lot. That is why each estimate starts with the actual surfaces.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Danvers',
      href: '/danvers/interior-painting',
      note: 'Rooms, trim and ceilings.',
    },
    {
      label: 'Exterior painting in Danvers',
      href: '/danvers/exterior-painting',
      note: 'Siding and trim.',
    },
    {
      label: 'Cabinet refinishing in Danvers',
      href: '/danvers/cabinet-refinishing',
      note: 'Kitchens and baths.',
    },
    {
      label: 'Commercial painting in Danvers',
      href: '/danvers/commercial-painting',
      note: 'Storefronts and offices.',
    },
    {
      label: 'Painting in Salem',
      href: '/salem',
      note: 'The neighboring city, with older housing.',
    },
  ],
};

export const danversPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const danversHub: LocalPage = hub;
