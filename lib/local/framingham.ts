import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * FRAMINGHAM, MA.
 *
 * Sources: framinghamma.gov village and planning documents (village layout,
 * post-war North Framingham ranch development, Saxonville mill village,
 * Framingham Centre common set aside in 1735); EPA Renovation, Repair and
 * Painting program page (epa.gov/lead/renovation-repair-and-painting-program).
 * The city Historic District Commission pages could not be opened, so no
 * historic-district rule is stated as fact here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA states that anyone paid to perform work that disturbs paint in housing and child-occupied facilities built before 1978 must be certified in lead-safe work practices.',
    'The same page says this includes all firms, even sole proprietorships, and that employees must be trained as certified renovators or on the job by one.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 home, but it does apply to rentals, child care run in a home and flipping for profit.',
    'Renters are told that the landlord or property management company must comply with the rule when work disturbs paint.',
    'EPA lists Massachusetts among the states authorized to run their own program, so ask your painter which program’s certification they hold.',
  ],
};

const EPA_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'For a paid interior repaint of a house built before 1978, EPA says the firm itself has to hold certification in lead-safe work practices.',
    'Sanding trim, scraping a door casing or opening up a plaster patch all count as disturbing paint, so the rule reaches ordinary prep, not only demolition.',
    'A homeowner painting their own pre-1978 home is generally outside the rule, according to the page.',
    'If you rent out the unit, EPA says the rule applies to the work you hire done.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA’s page covers exterior work too: any paid job that disturbs painted surfaces in pre-1978 housing falls under the certification requirement.',
    'Sole proprietorships are named explicitly, so a one-person crew still has to be certified to take the job.',
    'Workers must be trained either as certified renovators or on the job under one, in techniques meant to limit lead exposure for occupants.',
    'The page lists Massachusetts among authorized states that may run their own version of the program, which is why asking for proof of certification is the safe move.',
  ],
};

const EPA_COM: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA defines the rule’s scope as housing and child-occupied facilities built before 1978, so a retail unit alone is not the trigger.',
    'A building with apartments above the shops, or a child care room inside an office suite, can fall in scope.',
    'Child care and preschool facilities built before 1978 are named on the page alongside homes.',
    'Landlords and property management companies are the ones EPA says must comply when work disturbs paint in rented housing.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA’s Renovation, Repair and Painting program page is the federal reference for paid paint-disturbing work in homes and child-occupied facilities built before 1978.',
    'It requires certified firms and trained workers, and it does not exempt small outfits.',
    'It generally leaves out homeowners working on their own house, but covers flipping for profit and rentals.',
    'Massachusetts is on EPA’s list of states authorized to operate their own program.',
  ],
};

export const framinghamProfile: CityProfile = {
  slug: 'framingham',
  county: 'Middlesex County',
  zips: ['01701', '01702'],
  areas: [
    'Framingham Centre',
    'Downtown (South Framingham)',
    'Saxonville',
    'Nobscot',
    'Pinefield',
    'Ridgefield',
    'Coburnville',
    'Lokerville',
    'Salem End Road',
  ],
  housing:
    'Framingham splits into a northern half that filled with single-family subdivisions after World War II and a southern half centered on Downtown with older, denser housing. North Framingham farmland became large tracts of single-family homes on lots over half an acre, and in the 1950s and 1960s Nobscot, Pinefield and Saxonville saw many ranch-style houses built by the Campanelli Company. Saxonville is a 19th-century mill village, and Framingham Centre grew around a common set aside in 1735. The city’s own data lists ranches, colonials, Victorians and multi-family houses as the common styles.',
  ground:
    'Route 9 runs east to west through the middle of the city and carries heavy traffic. Saxonville sits on the Sudbury River at the old falls, where river dampness and shade affect north-facing walls. The rest of the city is a mix of hilltop subdivisions and low, shaded lots.',
  landmarks: [
    'Framingham Centre common (set aside in 1735)',
    'Saxonville mill village and its historic district on the Sudbury River',
    'Nobscot crossroads',
    'Downtown Framingham and the commuter rail station',
    'Route 9 retail corridor',
  ],
  roads: ['Route 9 (Worcester Road)', 'Route 126', 'Interstate 90 (Massachusetts Turnpike)'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'framingham/interior-painting',
  title: 'Interior Painting in Framingham, MA: Ranches to Victorians',
  description:
    'Interior painting in Framingham MA for post-war ranches, Saxonville mill-village houses and Downtown multi-families, with lead-safe prep for older paint.',
  h1: 'Interior Painting for Framingham Homes',
  lede:
    'Room-by-room painting for the ranches of North Framingham, the older houses of Framingham Centre and the multi-family buildings near Downtown.',
  intro: [
    'Framingham is not one housing market. North of Route 9, large tracts of single-family homes went up after World War II on lots of more than half an acre, and in Nobscot, Pinefield and Saxonville the 1950s and 1960s brought many ranch-style houses. South of it, Downtown and the neighborhoods around it hold older and denser buildings, including Victorians and multi-family houses. The same gallon of paint does not do the same job in all of those rooms.',
    'A ranch with flat ceilings and hollow doors needs a different plan than a mill-village house in Saxonville with plaster walls, tall casings and layers of old trim paint. This page walks through what interior work involves across those building types, what to ask before a crew arrives, and how lead-safe rules fit in when the house predates 1978.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Framingham House Before You Pick a Color',
      paragraphs: [
        'Start with the era. A 1950s or 1960s ranch in Nobscot or Pinefield usually has a simple layout: a living room open to a hall, three small bedrooms, and a kitchen at the back. Drywall or thin plaster, painted trim with a few coats on it, and ceilings that show every roller lap. In those houses the long straight hallway is where flashing shows up first, so the choice of sheen and the way the crew keeps a wet edge matter more than the color itself.',
        'Older houses tell a different story. Around Framingham Centre and in Saxonville’s mill-village streets, plaster over lath is common, and plaster cracks along stair walls and above doors as the house settles. Patching those cracks takes time and drying, and it is the stage where a quick quote usually comes up short. Ask how cracks will be treated and whether the patch will be primed before the finish coat.',
        'Multi-family buildings near Downtown add a scheduling layer. A three-decker or a converted Victorian often has several households, shared hallways and stairs that everyone uses. Painting one unit means planning around neighbors, not only the owner.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where the Paint Actually Fails Indoors in This City',
      intro: 'These are the repeat trouble spots in the building types Framingham is known for.',
      items: [
        {
          title: 'Ranch hallways and ceilings',
          text: 'Long flat ceilings in post-war ranches show lap marks and roller texture under hallway light. A flat ceiling paint and a steady pace help, and so does cutting in before the roller, not after.',
        },
        {
          title: 'Plaster cracks in older houses',
          text: 'Hairline cracks over doors and along stairs return if they are only painted over. Flexible patch compound, tape where needed and a full prime coat reduce repeat cracking.',
        },
        {
          title: 'Trim with many old coats',
          text: 'Casings and baseboards that have been repainted for decades build up thick edges that blur detail. Sanding and, where needed, stripping loose layers restores clean lines.',
        },
        {
          title: 'Basement and laundry walls',
          text: 'Below-grade rooms in subdivision houses can carry moisture. Find and stop the moisture first; paint over a damp wall peels no matter how good the product is.',
        },
        {
          title: 'Kitchen and bath humidity',
          text: 'Small rooms with steam and no strong fan lose paint near the ceiling. A washable finish and a working exhaust fan protect the work.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting Rules for Framingham Homes Built Before 1978',
      intro:
        'Much of Framingham’s housing predates 1978, so this is a routine question here, not a rare one. The federal rule below comes straight from EPA’s page.',
      permit: EPA_INT,
    },
    {
      kind: 'steps',
      heading: 'From First Walk-Through to Final Touch-Up',
      intro: 'A sensible order of work for an occupied Framingham home.',
      steps: [
        {
          title: 'Walk every room with the person doing the work',
          desc: 'Point out cracks, stains, nail pops and rooms you plan to skip. A quote written without seeing the ceilings is a guess.',
        },
        {
          title: 'Confirm the age of the house',
          desc: 'If it was built before 1978, ask how paint-disturbing prep will be contained and which certification the painter holds.',
        },
        {
          title: 'Protect, then prep',
          desc: 'Floors covered, furniture moved to the center, outlets taped. Then scraping, sanding, patching and spot priming happen before any finish coat opens.',
        },
        {
          title: 'Ceilings first, walls second, trim last',
          desc: 'Working top-down keeps drips off finished surfaces. Trim goes last so crisp edges are not nicked by ladders.',
        },
        {
          title: 'Walk it again in daylight',
          desc: 'Check walls from low angles with a window beside you. Touch-ups are easiest while the painters are still on site.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for the Rooms You Actually Live In',
      intro: 'A quick guide to matching finish to room, in plain terms.',
      columns: ['Room', 'Typical sheen', 'Why', 'Watch for'],
      rows: [
        ['Ranch living room and hall', 'Flat or matte', 'Hides lap marks and small wall flaws', 'Scuffs show faster; touch up with the same batch'],
        ['Kitchen', 'Satin or semi-gloss', 'Wipes clean after cooking splatter', 'Gloss highlights wall flaws, so prep matters'],
        ['Bathroom', 'Satin', 'Handles steam better than flat', 'Needs a working fan to last'],
        ['Trim and doors', 'Semi-gloss', 'Stands up to hands and cleaning', 'Needs smooth sanding before the first coat'],
        ['Child’s bedroom', 'Matte washable', 'Cleans marker and fingerprints', 'Choose low-odor products and ventilate'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the Painters Arrive at Your Framingham Home',
      items: [
        'Know the year the house was built, and mention it up front.',
        'Clear wall hangings and take small furniture out of the rooms being painted.',
        'Decide who will choose touch-up colors and who keeps the leftover paint.',
        'Tell the crew about children, pets and anyone sensitive to odors.',
        'Plan which door and which bathroom the crew will use.',
        'Ask how stains from water or smoke will be sealed before painting.',
        'Agree in writing which rooms, ceilings, closets and trim are included.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is my Framingham ranch likely to have lead paint?',
      a: 'Any house built before 1978 can. Many North Framingham ranches date to the 1950s and 1960s, so it is a fair assumption for older trim and doors. A lead test of a painted surface or an inspection by a licensed professional gives a real answer, and it is worth asking before sanding begins.',
    },
    {
      q: 'Do painters in Framingham have to follow lead-safe rules inside an older home?',
      a: 'EPA’s rule says anyone paid to disturb paint in housing built before 1978 must be certified in lead-safe work practices. That includes sole proprietors. Ask to see the certification, and ask how dust will be contained.',
    },
    {
      q: 'How do I deal with cracked plaster in a Saxonville-style older house?',
      a: 'Cracks that move need flexible compound, often with tape, and a primer over the patch. Painting over a crack with plain paint usually just hides it for a season. Larger loose areas may need a plasterer first.',
    },
    {
      q: 'What sheen works in a long ranch hallway?',
      a: 'Flat or matte hides roller laps and wall flaws under the light that hallways get. If the hall takes a lot of traffic, a washable matte is a reasonable middle ground.',
    },
    {
      q: 'Can one unit in a Downtown multi-family be painted without disturbing the neighbors?',
      a: 'Usually yes, with planning. Shared stairs and halls need protection and clear timing, and the owner or manager should tell neighbors about odors and noise ahead of the work.',
    },
    {
      q: 'Should the basement walls be painted in a Framingham subdivision house?',
      a: 'Only after any moisture is dealt with. A masonry primer made for below-grade walls helps, but painting over active dampness will fail. Check for efflorescence, a musty smell and water marks first.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Framingham',
      href: '/framingham/exterior-painting',
      note: 'Pair indoor work with the outside if both are due.',
    },
    {
      label: 'Cabinet refinishing in Framingham',
      href: '/framingham/cabinet-refinishing',
      note: 'The kitchen is often the next room after the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'More detail on what pre-1978 paint means for a project.',
    },
    {
      label: 'Interior painting in Natick',
      href: '/natick/interior-painting',
      note: 'Next town east, with a different mix of homes.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your rooms and house age.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'framingham/exterior-painting',
  title: 'Exterior Painting in Framingham, MA: Siding and Seasons',
  description:
    'Exterior house painting in Framingham MA: Route 9 grime, river-village dampness, freeze-thaw, siding prep and the weeks of the year that suit paint.',
  h1: 'Exterior House Painting in Framingham, Massachusetts',
  lede:
    'Siding, trim and masonry painted for a city that has busy roads, a river mill village and a full run of New England weather.',
  intro: [
    'Exterior paint in Framingham fights several enemies at once. Route 9 carries heavy traffic through the middle of the city, and homes close to it collect grime and exhaust film faster than houses on a quiet cul-de-sac in North Framingham. Saxonville sits on the Sudbury River at the old falls, where dampness and shade slow drying and feed mildew on north-facing walls. Everywhere, the usual cycle of freeze, thaw and summer sun works on every joint and edge.',
    'The houses vary too. Ranches from the 1950s and 1960s on large lots, older houses around Framingham Centre, Victorians and multi-family buildings each have different siding, trim and risks. This page is about what to look at, what prep should cost you in time, and when in the year paint has the best chance to cure properly.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Painting Calendar for a Framingham House',
      intro: 'Paint needs the right temperature and dry surfaces, which narrows the real window.',
      items: [
        {
          title: 'Once the siding dries out in spring',
          text: 'Once nights stay above the minimum on the can and the siding has dried from winter, washing and scraping can start. Spring pollen and rain showers can delay finish coats, so keep a flexible schedule.',
        },
        {
          title: 'The long dry stretch of summer',
          text: 'The most dependable stretch. Watch hot, direct sun on south and west walls: paint that dries too fast can lap-mark or blister, so crews often follow the shade around the house.',
        },
        {
          title: 'Cool, dewy autumn mornings',
          text: 'Cool, dry days are good for curing, but dew lingers in the morning. Start later in the day and stop early enough that the paint can set before evening moisture returns.',
        },
        {
          title: 'Cold months on an exterior job',
          text: 'Use this time for planning, color choices and booking. Exterior latex generally should not be applied when temperatures are near freezing.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Wears Out First on Framingham Exteriors',
      items: [
        {
          title: 'Route 9 film on nearby homes',
          text: 'Traffic grime bonds to siding and trim near the corridor. It has to be washed off, not painted over, or the new coat grips the dirt instead of the wood.',
        },
        {
          title: 'Mildew in river-village shade',
          text: 'Saxonville and other low, shaded lots hold damp air. Green and black growth on north walls needs a cleaning treatment, and trim near the ground benefits from a mildew-resistant finish.',
        },
        {
          title: 'Peeling at window sills and door bottoms',
          text: 'Horizontal surfaces collect water. Bare wood, open joints and old caulk let moisture in, so those spots need scraping, priming and fresh sealant.',
        },
        {
          title: 'Old oil-based coats on older houses',
          text: 'Several layers of aged paint on older homes crack in an alligator pattern. Loose areas must come off back to sound paint before priming.',
        },
        {
          title: 'Chalking on ranch siding',
          text: 'Faded, powdery paint on sunny walls is a sign the film is spent. Wash it and prime where bare.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will See Here and How Each Takes Paint',
      columns: ['Siding', 'Where it shows up', 'Prep that matters', 'Common issue'],
      rows: [
        ['Wood clapboard', 'Older houses near the Centre and in Saxonville', 'Scrape, sand edges, spot prime bare wood, replace rot', 'Peeling at butt joints and near gutters'],
        ['Wood shingles', 'Capes and colonials', 'Wash, dry, back-brush the coating', 'Uneven absorption and mildew'],
        ['Aluminum or vinyl', 'Many ranches and updated multi-families', 'Wash, check colour limits for vinyl, use a suited coating', 'Heat warping with dark colours on vinyl'],
        ['Brick and masonry', 'Foundations, chimneys, some commercial fronts', 'Repair joints, let moisture escape, use breathable coatings', 'Trapped moisture can spall the face'],
        ['Fiber cement or composite', 'Newer additions and condos', 'Clean and prime to manufacturer guidance', 'Chalky finish if not primed'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on the Outside of Your House',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'Pressure is used carefully on old wood; siding must dry fully before scraping and priming.',
        },
        {
          title: 'Scrape, sand and test for lead',
          desc: 'On houses built before 1978 the paint-disturbing steps are the regulated ones. Ground cover and dust control belong in the plan.',
        },
        {
          title: 'Repair what water has reached',
          desc: 'Soft wood, split trim and failed caulk are fixed before paint, because paint cannot hold rotted wood together.',
        },
        {
          title: 'Prime bare spots, then caulk',
          desc: 'Primer goes on bare wood and patches, then flexible exterior caulk closes joints that move.',
        },
        {
          title: 'Two finish coats, walls then trim',
          desc: 'Follow the shade, watch dew points and keep a wet edge. Doors and shutters often get a harder finish.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Exterior Paint: The Federal Lead Rule in Framingham',
      intro:
        'Exterior scraping on an older Framingham house is exactly the kind of work the rule covers. This is EPA’s own wording.',
      permit: EPA_EXT,
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Framingham Exterior Painting Bid',
      items: [
        'How will the house be washed, and how long will it dry before priming?',
        'Which spots will be replaced or repaired, and how is that priced?',
        'Is the house pre-1978, and how will lead-safe practices be handled?',
        'How many finish coats are included on siding and on trim?',
        'Which type of caulk is used at joints, and where?',
        'Can the work follow the shade if the house gets hard afternoon sun?',
        'Is the local historic district question checked for my address with the city?',
        'What happens if rain forces a stop mid-job?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Framingham house need to be repainted outside?',
      a: 'There is no single number. Sun-facing walls, shaded damp sides and homes near busy Route 9 age at different rates, so judge by chalking, peeling and open caulk rather than a calendar. Many owners repaint the weather-beaten walls first.',
    },
    {
      q: 'Does Route 9 traffic actually affect exterior paint?',
      a: 'Dirt and exhaust film settle on siding and trim near heavy roads. Painting over it hurts adhesion, so thorough washing is part of the job for those homes.',
    },
    {
      q: 'Can I paint my house in the fall in Framingham?',
      a: 'Yes in dry, mild weather. Late September and early October often work, but cold nights and morning dew can interfere, so start later in the day and stop early. Follow the temperature range printed on the paint can.',
    },
    {
      q: 'Why does my north side keep getting green?',
      a: 'Shade and damp air let mildew grow. Wash it with a suitable cleaner, trim back shrubs for airflow and use a mildew-resistant exterior finish on that side.',
    },
    {
      q: 'Should I worry about lead when scraping an older exterior in Framingham?',
      a: 'If the house was built before 1978, yes. EPA requires certified lead-safe practices from paid painters in that housing, and homeowners doing their own work should still contain dust and keep children away.',
    },
    {
      q: 'Is it fine to paint brick on a Framingham house?',
      a: 'It can be, but paint changes how brick handles moisture and is hard to reverse. Use a breathable coating, repair joints first, and ask your city office whether any historic district review applies to painting masonry at your address.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Framingham',
      href: '/framingham/interior-painting',
      note: 'Inside rooms, plaster and trim for the same houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product types and what the weather does to them.',
    },
    {
      label: 'Exterior painting in Marlborough',
      href: '/marlborough/exterior-painting',
      note: 'The next city west.',
    },
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'Neighboring town along the river.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'framingham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Framingham, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Framingham MA: 1950s ranch kitchens, older house layouts, door and box condition, finish choices and when replacing wins.',
  h1: 'Kitchen Cabinet Refinishing in Framingham',
  lede:
    'A practical look at refinishing the cabinets in a Framingham ranch, an older house or a Downtown multi-family, and when it makes sense.',
  intro: [
    'Many Framingham kitchens were built when the city’s North side was filling with ranches in the 1950s and 1960s. Those kitchens are small, with a galley or L shape, plain slab or simple raised-panel doors and cabinet boxes that are often solid wood or good plywood. The boxes have outlived their finish, but the layout still works for the household. That is exactly the situation where refinishing can be worth a look.',
    'Older houses near Framingham Centre and Saxonville are different. Their kitchens may have been remodeled once or twice, with mixed cabinets, odd gaps and walls that are not square. This page covers how to judge what you have, what the refinishing process involves, and what questions separate a durable finish from one that chips by spring.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'A Ten-Minute Cabinet Check Before You Ask for Any Estimate',
      intro: 'Do this in your own kitchen first.',
      items: [
        'Open every door and drawer and check that boxes are solid, not swollen or soft.',
        'Look under the sink for water damage in the base cabinet floor.',
        'Run a finger along door edges to find peeling, lifted veneer or gouges.',
        'Check whether doors hang straight and hinges still hold screws.',
        'Note greasy buildup near the range; it must be removed fully before finish.',
        'Decide whether you want the layout changed. If yes, refinishing will not fix it.',
        'Count doors and drawer fronts, since that is the main driver of the work.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What Each Path Changes',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish (paint or finish existing)', 'Color and surface of doors, drawers, boxes', 'Boxes are solid and the layout works', 'Does not change door style or storage'],
        ['Reface', 'New door fronts, finish on boxes', 'You want a new door style on a sound layout', 'More cost and lead time than refinishing'],
        ['Replace', 'Entire cabinetry and often layout', 'Boxes are damaged or the room must be reconfigured', 'Highest cost, more disruption, may need other trades'],
      ],
    },
    {
      kind: 'prose',
      heading: 'The 1950s Ranch Kitchen and What It Offers',
      paragraphs: [
        'The ranch kitchens common across Nobscot, Pinefield and Saxonville are compact. Wall cabinets are shallow, there may be a soffit above them, and counters are short. Those quirks affect refinishing in useful ways: fewer doors means a smaller project, and cabinet boxes from that period are frequently sturdy.',
        'The finish is the weak point. Decades of cooking leave grease that bonds to the old coating. If it is not degreased and scuff-sanded, the new coat can peel in sheets. Good refinishing is mostly about that prep, not about the final spray.',
        'If you are tempted to open the kitchen into the dining room, think about it before choosing refinishing, since moving walls can mean new cabinets anyway.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Is Done, in the Order It Should Happen',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Every door and drawer is numbered so it returns to its opening. Old hinges are replaced or cleaned.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen grease is removed with a proper degreaser. Skipping this is the most common cause of later peeling.',
        },
        {
          title: 'Repair and sand',
          desc: 'Dents, gouges and open seams are filled, then surfaces are sanded to give the primer something to hold.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or previously finished surfaces locks in tannins and gives the topcoat adhesion.',
        },
        {
          title: 'Apply the finish in thin coats',
          desc: 'Sprayed or finely rolled coats cure better than thick ones. Cabinet-grade enamel resists wear.',
        },
        {
          title: 'Cure before heavy use',
          desc: 'Finishes feel dry long before they are hard. Ask about when it is safe to load shelves and close doors firmly.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices for a Working Framingham Kitchen',
      items: [
        {
          title: 'Cabinet enamel in satin',
          text: 'The usual pick for painted cabinets: hard, cleanable and not too glossy. Satin hides small flaws better than gloss.',
        },
        {
          title: 'Stain and clear coat on solid wood',
          text: 'Works when the wood is good and you like the grain. Dark stains over old finish need complete stripping.',
        },
        {
          title: 'Two-tone layouts',
          text: 'Darker base cabinets with lighter uppers can make a small ranch kitchen feel larger.',
        },
        {
          title: 'New hardware at the same time',
          text: 'Changing pulls means filling old holes or choosing pulls that match the spacing. Decide before painting.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Older Frames and Multi-Family Kitchens',
      paragraphs: [
        'In older houses the cabinets may be built in place, so boxes cannot be taken out to a shop. Refinishing is done on site with masking and ventilation, and dust control matters more. If the house predates 1978, the old finish on cabinets can contain lead, so ask how sanding will be contained.',
        'In Downtown multi-family buildings, owners often refinish between tenants. The sequence is short and the aim is durability, so a hard enamel and proper degreasing matter more than a fancy color.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1950s ranch kitchen cabinets in Framingham be refinished?',
      a: 'Often yes. Boxes from that era are usually solid, and the finish is what has aged. A check for water damage and loose joints tells you whether refinishing is reasonable.',
    },
    {
      q: 'Why does refinished cabinet paint peel near the stove?',
      a: 'Grease. If cooking residue is not fully removed, the new coat bonds to grease rather than to the surface. Thorough degreasing and a bonding primer prevent it.',
    },
    {
      q: 'Is refinishing cheaper than replacing cabinets?',
      a: 'Generally it avoids the cost of new boxes, counters disturbance and extra trades, but quotes vary a lot by door count and condition. Get written scopes for both and compare what each includes.',
    },
    {
      q: 'Can I change hardware when cabinets are refinished?',
      a: 'Yes, and it is easier before finish. Pulls with the same hole spacing avoid filling holes. Decide ahead so the painter can plan.',
    },
    {
      q: 'How long should I wait before using refinished cabinets?',
      a: 'Dry to the touch is not fully cured. Ask for the cure guidance for the product used, and be gentle with doors and shelves for the first couple of weeks.',
    },
    {
      q: 'Does refinishing work if I plan to reconfigure my kitchen layout?',
      a: 'Not as a substitute. Refinishing keeps your layout. If you plan to move appliances or walls, you may need new or modified cabinets first.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at the decision.',
    },
    {
      label: 'Interior painting in Framingham',
      href: '/framingham/interior-painting',
      note: 'Walls and trim to match new cabinets.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'Next town east.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and a door count through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'framingham/commercial-painting',
  title: 'Commercial Painting in Framingham, MA: Route 9 and Downtown',
  description:
    'Commercial painting in Framingham MA for Route 9 retail, Downtown storefronts, offices and Saxonville mill space, planned around open hours and tenants.',
  h1: 'Commercial Painting for Framingham Businesses',
  lede:
    'Scheduling, surface prep and tenant coordination for shops, offices and mixed-use buildings along Route 9, Downtown and Saxonville.',
  intro: [
    'Framingham has several kinds of commercial space within a few miles. Route 9 is the retail spine of the city, with storefronts that face heavy traffic and customers who judge a business by its entrance. Downtown has older mixed-use blocks, small offices and restaurants near the commuter rail station. Saxonville’s 19th-century mill village has converted industrial space with brick, high ceilings and long corridors.',
    'Each setting asks a different question of a painting contractor. A retail unit needs the work done while it is closed. An office needs the staff kept working. A mixed-use building needs coordination between the shop at street level and apartments above. This page explains how those jobs are usually planned and what a property manager should settle in writing.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Commercial Space You Find in Framingham',
      items: [
        {
          title: 'Route 9 storefronts and plazas',
          text: 'High visibility, long hours and exterior walls that collect road film. Work often happens at night or before opening.',
        },
        {
          title: 'Downtown mixed-use blocks',
          text: 'A shop below, residents above, and a shared entry. Paint schedules must respect both groups and common areas.',
        },
        {
          title: 'Saxonville mill-style space',
          text: 'Brick, tall ceilings and exposed structure. Access equipment and masonry-compatible coatings matter more than color.',
        },
        {
          title: 'Small offices and professional suites',
          text: 'Smaller footprints with staff in place. Phasing by room or floor keeps the practice open.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Phasing a Painting Job Around an Open Business',
      intro: 'How the work can be sequenced when the doors cannot close.',
      steps: [
        {
          title: 'Walk the space during business hours',
          desc: 'See how customers and staff move. The route they take decides where barriers and signs go.',
        },
        {
          title: 'Split the space into zones',
          desc: 'Paint one section at a time so the rest stays usable. Each zone gets a start and finish time.',
        },
        {
          title: 'Choose low-odor products where people remain',
          desc: 'Low-VOC coatings and ventilation reduce complaints in offices, clinics and restaurants.',
        },
        {
          title: 'Prep and paint after hours when noise and fumes would disturb',
          desc: 'Evenings and weekends are common for retail and food service.',
        },
        {
          title: 'Hand each zone back clean',
          desc: 'Protection comes off, floors are swept and touch-up is done before the space reopens.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Surfaces in Commercial Buildings and What Each Needs',
      columns: ['Surface', 'Typical location', 'Coating consideration', 'Common issue'],
      rows: [
        ['Drywall and plaster', 'Offices, clinics, retail interiors', 'Washable, scuff-resistant finish', 'Wall damage from carts and furniture'],
        ['Exposed brick', 'Saxonville and older Downtown buildings', 'Breathable masonry paint or sealer, decided before painting', 'Trapped moisture if the wrong product is used'],
        ['Metal doors and frames', 'Back entries, storage and mechanical rooms', 'Rust treatment and a metal-rated primer', 'Chipped edges and rust bleed'],
        ['Exterior stucco or block', 'Route 9 plazas', 'Wash, patch cracks, elastomeric or masonry coating', 'Road film and hairline cracking'],
        ['Ceilings and ductwork', 'Open industrial and retail space', 'Spray application with masking', 'Overspray and long drying around fixtures'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Pin Down in Writing',
      items: [
        'Which hours the crew works, and which areas stay open to customers.',
        'Who gives access to keyed spaces, roof or utility rooms.',
        'How common areas and shared stairs are protected and signed.',
        'Which finishes are used in which rooms, and the product data sheet for each.',
        'How the crew handles fire doors, sprinkler heads and alarms.',
        'Whether paint disturbs older coatings in a building that predates 1978, and how that is handled.',
        'Who is responsible for touch-ups after tenants move furniture back.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When in the Year Commercial Work Fits Best',
      items: [
        {
          title: 'Spring for tenants and owners',
          text: 'Exteriors can start once the weather settles. Interior refreshes are good before the busy summer season.',
        },
        {
          title: 'Summer sun on storefronts',
          text: 'Best for Route 9 exterior walls and signs. Interior jobs with doors open need dust control.',
        },
        {
          title: 'Autumn before the holidays',
          text: 'Schedule exterior touch-ups before cold nights. Retail owners often repaint interiors before the holiday rush.',
        },
        {
          title: 'Quiet winter weeks',
          text: 'Slow periods for many businesses make deep interior work easier to coordinate.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Commercial Buildings and Lead-Safe Work Practices',
      intro:
        'A mixed-use block with apartments or a child care space on an upper floor may fall under the rule below. Check the building age and use first.',
      permit: EPA_COM,
    },
  ],
  faqs: [
    {
      q: 'Can a Route 9 retail space in Framingham be painted without closing?',
      a: 'Often with phasing, barriers and after-hours work. Closed days or overnight shifts are common for the loudest or smelliest steps.',
    },
    {
      q: 'What paint suits exposed brick in a Saxonville mill-style building?',
      a: 'It depends on whether you need to seal, color or leave it natural. Breathable masonry coatings avoid trapping moisture. Decide before starting, because paint on brick is hard to remove.',
    },
    {
      q: 'How do you paint an office in Downtown Framingham while staff keep working?',
      a: 'By zones. One area at a time is emptied, protected and painted, with low-odor products and ventilation, then handed back before the next zone starts.',
    },
    {
      q: 'Does a mixed-use building with apartments above a shop need lead-safe practices?',
      a: 'If the building was built before 1978, EPA’s rule covers paid work disturbing paint in housing, which can include the residential floors. Confirm the age and ask your contractor about certification.',
    },
    {
      q: 'Who should supply a data sheet for the paint used in my business?',
      a: 'The contractor should be able to provide product data sheets showing finish, VOC level and coverage. Ask for them in the proposal.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning guidance that applies across the state.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'The next commercial center west along Route 9.',
    },
    {
      label: 'Commercial painting in Natick',
      href: '/natick/commercial-painting',
      note: 'Retail and office space to the east.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const framinghamHub: LocalPage = {
  key: 'framingham',
  title: 'Painting Contractor in Framingham, MA: Services Overview',
  description:
    'Painting in Framingham MA, village by village: ranches in Nobscot, mill houses in Saxonville, Downtown multi-families, with links to each service.',
  h1: 'Painting in Framingham, Massachusetts',
  lede:
    'A guide to how painting differs across Framingham’s villages, with the four services we offer and where to start.',
  intro: [
    'Framingham is a large city with distinct villages: Framingham Centre around its 1735 common, Saxonville on the Sudbury River, Nobscot, Pinefield and Ridgefield to the north, Downtown and Coburnville to the south, with Route 9 running east to west through the middle. A painting plan that suits one of these neighborhoods may not fit the next one.',
    'Mass Painters Pro paints interiors, exteriors, kitchen cabinets and commercial spaces across Massachusetts. This page maps those services to Framingham’s housing and business areas and links to a page for each. Requests for a free estimate go through the form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Framingham’s Villages and What Tends to Need Paint',
      intro: 'Based on the city’s own village descriptions and housing history.',
      items: [
        {
          title: 'Nobscot, Pinefield and Ridgefield',
          text: 'North Framingham farmland became subdivisions after World War II, with many 1950s and 1960s ranches on half-acre lots. Typical needs: faded siding, tired interiors, original kitchens.',
        },
        {
          title: 'Saxonville',
          text: 'A 19th-century mill village on the Sudbury River. Older wood, plaster and brick, plus river dampness.',
        },
        {
          title: 'Framingham Centre',
          text: 'Older houses around a common set aside in 1735. Prep-heavy repainting where many coats of paint have built up.',
        },
        {
          title: 'Downtown, Coburnville and Lokerville',
          text: 'Denser housing, multi-family buildings and small commercial blocks near the commuter rail.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a Framingham Painting Job Starts With the Year the House Was Built',
      paragraphs: [
        'Across the city, the question that changes the plan most is age. A house built before 1978 may have lead in old paint, and federal rules from EPA require certified lead-safe practices for paid work that disturbs paint in that housing. That affects scraping, sanding and the way a crew contains dust on both interior and exterior jobs.',
        'Age also tells you what to expect underneath: thin plaster or drywall in ranches, lath and plaster in older houses, aluminum or vinyl siding that has been over wood for decades. Reading those clues before choosing a product saves callbacks.',
        'The city’s Historic District Commission covers certain areas, and Framingham Centre is one place owners often ask about. Rather than guess, ask the city planning office whether your specific address falls in a local district before you plan exterior changes.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Choosing Which Service to Start With',
      steps: [
        {
          title: 'Walls and trim inside',
          desc: 'If rooms look tired but the outside is sound, begin with interior painting; it is the least weather-dependent.',
        },
        {
          title: 'Siding and trim outside',
          desc: 'If paint is peeling, chalking or caulk is open, exterior work protects the wood and is best done in the warm season.',
        },
        {
          title: 'Kitchen cabinets',
          desc: 'If the kitchen layout works but the finish is worn, refinishing can be a lighter alternative to replacement.',
        },
        {
          title: 'Business space',
          desc: 'If you manage a shop, office or building, the key is scheduling around operations.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Four Services Side by Side for Framingham Properties',
      columns: ['Service', 'Typical Framingham setting', 'Main question to ask', 'Best season'],
      rows: [
        ['Interior painting', 'Ranch, older house, multi-family unit', 'How is old paint prepped and contained?', 'Any time of year'],
        ['Exterior painting', 'Siding near Route 9, Saxonville damp lots', 'How is wood repaired and washed first?', 'Late spring to early fall'],
        ['Cabinet refinishing', '1950s and 1960s kitchens', 'How is grease removed?', 'Any time of year'],
        ['Commercial painting', 'Route 9, Downtown, Saxonville space', 'How is work phased around open hours?', 'Depends on business cycle'],
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead-Safe Rule That Applies to Older Framingham Housing',
      intro: 'Short version of what EPA says, with the page to read for yourself.',
      permit: EPA_HUB,
    },
    {
      kind: 'prose',
      heading: 'Route 9, Downtown and the Neighboring Towns',
      paragraphs: [
        'Route 9 cuts through the middle of Framingham and carries the retail strip, so storefront owners and homeowners nearby deal with road film and traffic noise that quieter streets never see. Downtown, close to the commuter rail station, mixes small businesses with older multi-family buildings, where one paint job often touches several households.',
        'Framingham also borders towns with their own housing mix. Natick to the east, Marlborough and Hudson to the west and Sudbury to the north each have a page on this site, and homeowners comparing neighborhoods can read them side by side. The painting questions differ even between towns that share a main road.',
        'Whichever corner of the city you live or work in, a good estimate starts with specifics: the age of the building, the surfaces involved and the hours the space can be used. Those three answers shape nearly every other decision, from prep to product to schedule.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Gathering Information Before Requesting an Estimate in Framingham',
      items: [
        'Year the building was built, if known.',
        'Rooms or sides of the house to be painted, with a few photos.',
        'Siding type, if exterior.',
        'Number of cabinet doors and drawers, if kitchen.',
        'For businesses: hours of operation and which areas can be closed.',
        'Any local historic district question to confirm with the city.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which part of Framingham has the oldest houses?',
      a: 'Framingham Centre and Saxonville have the oldest building stock, with the Centre built around a common set aside in 1735 and Saxonville developed as a 19th-century mill village. North Framingham is mostly post-war.',
    },
    {
      q: 'Are most Framingham homes ranches?',
      a: 'Ranches are common in North Framingham, where the 1950s and 1960s brought many ranch-style houses to Nobscot, Pinefield and Saxonville, but the city also has colonials, Victorians and multi-family houses.',
    },
    {
      q: 'How do I ask for a painting estimate in Framingham?',
      a: 'Use the free estimate form on the site. Describe the rooms or sides of the building, the age of the house and any concerns about peeling or water.',
    },
    {
      q: 'Does my Framingham address fall in a historic district?',
      a: 'The city’s planning staff can answer by address. Ask before planning exterior color or masonry work, rather than assuming.',
    },
    {
      q: 'Which painting services are offered for Framingham?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local detail.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Framingham',
      href: '/framingham/interior-painting',
      note: 'Rooms, plaster and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Framingham',
      href: '/framingham/exterior-painting',
      note: 'Siding, weather and season windows.',
    },
    {
      label: 'Cabinet refinishing in Framingham',
      href: '/framingham/cabinet-refinishing',
      note: 'Kitchen finish versus replacement.',
    },
    {
      label: 'Commercial painting in Framingham',
      href: '/framingham/commercial-painting',
      note: 'Route 9, Downtown and mill space.',
    },
    {
      label: 'Free estimate form',
      href: '/contact',
      note: 'Where requests start.',
    },
  ],
};

export const framinghamPages: LocalPage[] = [interior, exterior, cabinets, commercial];
