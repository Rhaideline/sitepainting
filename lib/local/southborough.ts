import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SOUTHBOROUGH, MA.
 *
 * Sources: Wikipedia (town overview: villages, Route 9/30/85, Sudbury Reservoir,
 * Fayville Dam 1898, St. Mark's and Fay schools); NeighborhoodScout / Point2Homes /
 * TopHap (town-wide median year built 1982-83, build-era shares); EPA RRP page
 * epa.gov/lead/renovation-repair-and-painting-program (opened).
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Anyone paid to do work that disturbs paint in a home or child-occupied facility built before 1978 must be certified in lead-safe work practices, and that includes sole proprietorships.',
    'EPA notes the federal government banned lead-based paint for use in homes in 1978, and that about three-quarters of U.S. homes built before then still contain some of it.',
    'The rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of the home or renovate and sell for profit.',
    'Massachusetts is on EPA’s list of states authorized to run their own RRP program, so ask a contractor which certification covers the work.',
  ],
};

const LEAD_INTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: ['The EPA rule covers paid renovation, repair and painting that disturbs paint in housing built before 1978, including sanding a door casing or opening a plaster wall.','Certification applies to the firm doing the work, even a one-person business, and workers must be trained in lead-safe practices.','Owners doing their own work in a home they live in are generally outside the rule, but landlords and house flippers are not.','EPA lists Massachusetts among the states with an authorized program, so the state side of certification is worth asking a contractor about.'],
};

const LEAD_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: ['Scraping and sanding exterior paint on a house built before 1978 is work the EPA RRP rule covers when someone is paid to do it.','The reason for the rule: EPA says the 1978 federal ban on residential lead paint came after decades of use, and roughly three-quarters of older U.S. homes still have some.','Deteriorating paint on friction surfaces like window sills and doors is the typical source of chips and dust that become a hazard.','A homeowner doing the job alone is generally exempt, but EPA still recommends lead-safe practices for do-it-yourselfers.'],
};

const LEAD_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: ['EPA’s Renovation, Repair and Painting program is the federal framework for any paid job that disturbs paint in a pre-1978 home or child-occupied facility.','It applies to every kind of firm, from large companies to sole proprietors, and to property managers who offer such work.','Childcare operators and renters are specifically addressed: landlords must follow the rule when work disturbs paint in a rental.','EPA recommends that owners hire a lead-safe certified contractor for pre-1978 projects.'],
};

export const southboroughProfile: CityProfile = {
  slug: 'southborough',
  county: 'Worcester County',
  zips: ['01772'],
  areas: ['Southborough Center', 'Cordaville', 'Fayville', 'Southville'],
  housing:
    'Southborough is a bedroom-and-boarding-school town of about 10,450 people in 3,542 households (2020 census). Public data sources put the median home at roughly 1982 to 1983. Around 12% of homes predate 1940, about 29% went up between 1940 and 1969, a large block dates from 1970 to 1999 after the high-tech boom of the 1970s restarted growth, and roughly 17.5% was built in 2000 or later. That makes the town a real mix: antique farmhouses and village homes around the Center and the old mill villages, mid-century capes and ranches, 1980s colonials, and newer large houses.',
  ground:
    'About 43% of land is residential and 35% open space, and roughly a tenth of the town’s area is flooded by the Sudbury Reservoir. The Fayville Dam, built in 1898, created the reservoirs that supply Boston, and manufacturing in the villages faded afterward. Houses near the reservoir, woodland and wetland edges sit in damp, shaded settings where algae, mildew and slow-drying siding are common; hilltop lots take wind and full sun. Freeze-thaw cycles and heavy snow load are typical of inland central Massachusetts.',
  landmarks: [
    'Sudbury Reservoir and the Sudbury Reservoir Trail',
    'Southborough Center Historic District',
    'St. Mark’s School (founded 1865)',
    'Fay School (founded 1866)',
    'Southborough Library',
    'Southborough MBTA station in Cordaville (Framingham/Worcester Line)',
    'Fayville Dam',
  ],
  roads: ['Route 9', 'Route 30', 'Route 85', 'Interstate 495 (no interchange in town)', 'Massachusetts Turnpike (no interchange in town)'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'southborough/interior-painting',
  title: 'Interior Painting in Southborough, MA',
  description:
    'Interior painting for Southborough homes: antique plaster, 1980s colonials, trim and lead-safe prep in older houses. Request a free estimate online.',
  h1: 'Interior Painting for Southborough, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim in a town where a 1700s farmhouse and a 1985 colonial can sit on the same road.',
  intro: [
    'Southborough does not have one kind of interior. The median house here dates to roughly 1982, but about one home in eight was built before 1940, and close to three in ten went up between 1940 and 1969. A painter walking into a Southborough living room could be looking at hand-troweled plaster over wood lath, a 1960s cape with skim-coated drywall, or a two-story foyer in a house finished in the last twenty years.',
    'Each of those wants a different prep, a different primer logic and a different conversation about trim. This page walks through what interior painting involves in the houses people actually own here, what to ask before anyone opens a can, and where lead-safe practice stops being optional.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Southborough Interior',
      paragraphs: [
        'The oldest houses cluster around Southborough Center and the mill villages of Cordaville, Fayville and Southville. Walls there are often plaster, sometimes with settlement cracks that have been patched and repainted for a century. Paint over plaster should start with a look at which cracks are dead and which still move, because a rigid filler over a moving crack comes back in one season.',
        'The mid-century capes and ranches usually have plaster or early gypsum board, narrow hallways and several small rooms rather than one large one. Many small rooms mean many door casings, closets and window returns. The trim hours, not the wall hours, set the schedule on these houses.',
        'The 1970s through 1990s colonials make up the largest block of the stock. They tend to have builder-grade flat or semi-gloss paint, stair halls with a tall wall that needs staging, and a family room that has not been repainted since the original owners moved in. Newer homes add open plans where a single wall color travels through the kitchen, dining and living areas, so the cut lines matter.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Homes: What the Federal Lead Rule Says',
      intro:
        'A large share of Southborough houses predate 1978. If yours does, this is the rule that governs a paid painting job that sands, scrapes or opens up old paint.',
      permit: LEAD_INTERIOR,
    },
    {
      kind: 'steps',
      heading: 'Walking a Room Before Anyone Quotes It',
      intro: 'A reliable estimate for a Southborough interior comes from a short walk-through with these stops.',
      steps: [
        {
          title: 'Tap the walls and read the cracks',
          desc: 'Plaster that sounds hollow has let go of its lath. Hairline cracks at door corners are cosmetic; a crack that opens and closes with the seasons needs a flexible repair method.',
        },
        {
          title: 'Check what is already on the trim',
          desc: 'Many layers of oil-based enamel on a 1950s casing behave differently from one coat of latex on a 1990s one. The count of layers decides whether it is scraped, sanded or bridged.',
        },
        {
          title: 'Find the water stains',
          desc: 'A ring below a bathroom, under a roof valley or around a chimney is not a painting problem. It should be traced and dried before primer goes over it.',
        },
        {
          title: 'Note ceiling height and stairs',
          desc: 'A two-story stair hall or cathedral family room needs scaffolding or extension gear, which changes both safety planning and time on site.',
        },
        {
          title: 'Agree on the sequence by room',
          desc: 'Ceilings first, then walls, then trim and doors, with furniture grouped and covered. In a house with children or a home office, rooms can be done in a set order so the household keeps working.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Interior Problems That Follow Each Era',
      items: [
        {
          title: 'Antique plaster with decades of paint',
          text: 'Thick buildup rounds off crown and picture-rail detail. Careful stripping of the worst areas or a skim coat can restore crisp profiles, but it should be decided before color is chosen.',
        },
        {
          title: 'Wallpaper glue under 1980s paint',
          text: 'Paint over old paste lifts in sheets. Washing the paste off and priming the bare surface is slower than painting, and far cheaper than repainting twice.',
        },
        {
          title: 'Knotty-pine and stained wood paneling',
          text: 'Found in dens and basements from the mid-century decades. Stain bleed and tannin from knots need a stain-blocking primer; a plain primer lets the yellow show through.',
        },
        {
          title: 'Damp basement and mudroom walls',
          text: 'Walls near the reservoir and wooded wetland edges can stay damp. Efflorescence and mildew should be cleaned and the moisture source corrected before any coating.',
        },
        {
          title: 'Builder-grade flat finish in busy halls',
          text: 'Scuffs on a flat wall do not wash off. Moving to a scrubbable finish in halls, mudrooms and kids’ rooms is a common upgrade.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen by Room: A Starting Point',
      intro: 'Sheen changes how much a wall hides and how much a wall forgives. This is a starting point, not a rule.',
      columns: ['Room', 'Common sheen', 'Why it fits', 'Watch for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and surface flaws', 'Stains from old leaks bleed through without a blocking primer'],
        ['Living and dining walls', 'Matte or eggshell', 'Soft light, easy touch-up', 'Eggshell shows patched spots in raking light from windows'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and tolerates steam', 'Gloss exaggerates wall flaws, so prep carries more weight'],
        ['Trim, doors and casings', 'Semi-gloss', 'Hard film that survives hands and vacuums', 'Needs a clean, degreased, sanded surface to bond over old enamel'],
        ['Children’s rooms and halls', 'Scrubbable matte or satin', 'Handles marks without shine', 'Dark saturated colors need extra coats for coverage'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Southborough Interior Estimate',
      intro: 'Bring this list when someone visits.',
      items: [
        'Was my house built before 1978, and how will paint disturbed during prep be handled?',
        'Will the estimate list how many coats and which primer on each surface, not just the finish color?',
        'How are floors, stairs and furniture protected, and who moves what?',
        'Which rooms can stay in use while others are being painted?',
        'How will cracks in old plaster be repaired and will they telegraph back?',
        'Who decides when a surface is dry enough for the next coat?',
        'What is the plan for fumes and ventilation in a house with a baby or pets?',
        'How is touch-up handled once the job is finished?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Southborough house is from the 1960s. Do I need to worry about lead paint?',
      a: 'Any home built before 1978 can contain lead-based paint, and EPA says about three-quarters of older U.S. homes still do. Intact paint is a lower concern than paint that is chipping or being sanded. If a professional is paid to disturb painted surfaces in a pre-1978 home, federal rules call for lead-safe certification and work practices, so ask about it up front.',
    },
    {
      q: 'Can plaster walls in an old Southborough home be painted without replacing them?',
      a: 'Usually yes. Sound plaster takes paint very well once cracks are repaired, loose sections are reattached or patched and the surface is primed. Large areas that sound hollow or are crumbling are the ones to evaluate separately.',
    },
    {
      q: 'How do I pick a white that works in a room with little light?',
      a: 'Look at samples on two walls at different times of day. North-facing rooms read cooler and grayer, so a white with a touch of warmth often looks cleaner than a stark one. Brush out a large patch rather than judging a small card.',
    },
    {
      q: 'Is it worth painting the trim in a house with a lot of small rooms?',
      a: 'In capes and ranches with many door casings, fresh trim often changes the look of a room more than new wall color. It also takes the most hours, so it is worth deciding on trim before comparing quotes.',
    },
    {
      q: 'What should I do before painters arrive at a house near the reservoir or woods?',
      a: 'Clear walls of furniture and picture hooks, run a dehumidifier in basements and damp rooms, and point out any stains or musty areas. Paint over unresolved moisture will blister, so the source should be handled first.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Southborough',
      href: '/southborough/exterior-painting',
      note: 'Siding, trim and the house’s outside, planned around the same era as the interior.',
    },
    {
      label: 'Cabinet refinishing in Southborough',
      href: '/southborough/cabinet-refinishing',
      note: 'Kitchen and bath cabinets are often the next step after repainting walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A closer read on what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in Northborough',
      href: '/northborough/interior-painting',
      note: 'The neighboring town, with its own mix of antique and newer homes.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send room details through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'southborough/exterior-painting',
  title: 'Exterior House Painting in Southborough, MA',
  description:
    'Exterior painting in Southborough MA: clapboard, shingle and trim prep for reservoir-edge damp, hilltop wind and freeze-thaw. Request a free estimate.',
  h1: 'Exterior House Painting in Southborough',
  lede:
    'Shade, reservoir air, hilltop wind and a long freeze-thaw season decide how long paint lasts on a Southborough house.',
  intro: [
    'Roughly a tenth of Southborough is flooded by the Sudbury Reservoir, another third of the town is open space, and a large part of the residential land sits under mature trees. That combination makes exterior painting here a moisture problem as much as a color problem. A house that backs onto woods or wetland stays damp longer after rain, and algae and mildew show up first on its north and east walls.',
    'The other side of town is exposure. Hilltop lots take wind-driven rain and full afternoon sun, which chalks and cracks paint on south and west elevations. A good exterior plan reads each side of the house separately.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Each Side of a Southborough House Is Fighting',
      intro: 'The same house often fails four different ways on four different walls.',
      items: [
        {
          title: 'North wall under trees',
          text: 'Slow drying leaves a green film of algae and mildew. It must be washed off, not painted over, or it grows through the new coat.',
        },
        {
          title: 'Sun-baked south and west walls',
          text: 'UV breaks down the binder, leaving a chalky surface and hairline cracks along board edges. Chalk has to be washed or primed before topcoat.',
        },
        {
          title: 'Wall facing the road or driveway',
          text: 'Winter sand, salt spray from plowing and splash from roofs dirty and etch the lowest courses of siding.',
        },
        {
          title: 'Windward hilltop elevation',
          text: 'Driven rain finds open joints, failed caulk and unpainted end grain, and soaks into trim boards.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Painting Calendar for an Inland Massachusetts Town',
      intro: 'Exterior paint needs dry surfaces and temperatures within the label range, which narrows the usable months.',
      items: [
        {
          title: 'Mud-season inspection weeks',
          text: 'Good for inspection and washing once frost leaves, but nights can still dip too cold for coatings. Repairs and carpentry fit here.',
        },
        {
          title: 'The dry stretch after Memorial Day',
          text: 'Often the best stretch: dry enough wood, moderate heat, long days. Schedules fill early.',
        },
        {
          title: 'Midsummer heat on south walls',
          text: 'Workable, but hot south walls can dry paint too fast. Painting follows the shade around the house.',
        },
        {
          title: 'Cool, low-humidity early autumn',
          text: 'Cooler, steadier weather and lower humidity. The limit is dew and cold nights, so late-day finishing is avoided.',
        },
        {
          title: 'The cold-months planning window',
          text: 'Generally off-season for exterior paint, though planning, color choices and bids are well suited to it.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Across Town',
      columns: ['Siding', 'Typical prep', 'Where you see it', 'Common weak point'],
      rows: [
        ['Wood clapboard', 'Wash, scrape loose paint, spot-prime, caulk, two topcoats', 'Antique and village houses, many 1980s colonials', 'Butt joints and bottom edges where water wicks in'],
        ['Cedar shingles', 'Wash, allow to dry, stain or paint as the finish requires', 'Capes and shingle-style homes', 'Moss on shaded planes and splitting at nail lines'],
        ['Wood trim and fascia', 'Scrape, sand, prime bare wood, replace rot', 'Every era', 'Rot at corners, sills and drip edges'],
        ['Vinyl or aluminum', 'Often cleaned only; painting is limited by color and heat', 'Mid-century and later houses', 'Dark paint on vinyl can warp it in the sun'],
        ['Fiber-cement or composite', 'Wash and prime cut edges', 'Newer construction', 'Unsealed cut ends and fastener heads'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Houses Near the Reservoir and the Woods',
      paragraphs: [
        'The Sudbury Reservoir and the town’s wooded land mean many lots never get full sun. Boards in shade stay at a higher moisture content, and paint applied over a damp board traps water instead of shedding it. A moisture meter reading before painting is a sensible request for any house that backs onto wetland or woods.',
        'Trees also drop debris on roofs and gutters. Clogged gutters overflow down the siding, staining it and soaking the trim below. Fixing gutters and extending downspouts before the paint job protects the finish more than a premium topcoat does.',
        'Where mildew is established, a proper wash with a cleaner designed for it, followed by rinsing and full drying, comes before scraping and priming. Skipping the wash is the quickest route to a green wall again in a year.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Clapboard House',
      steps: [
        {
          title: 'Wash and let the wood dry',
          desc: 'Remove dirt, chalk and mildew, then wait until a moisture reading says the boards are ready.',
        },
        {
          title: 'Scrape and sand to a sound edge',
          desc: 'Feather the edges of remaining paint so ridges do not show through the new coats.',
        },
        {
          title: 'Repair rot and replace boards',
          desc: 'Soft wood at sills, corners and window returns should be cut out and replaced, not filled and hidden.',
        },
        {
          title: 'Prime bare wood and stains',
          desc: 'Spot-prime bare areas and tannin stains, and prime any wood replaced.',
        },
        {
          title: 'Caulk joints that move, leave the ones that drain',
          desc: 'Seal around trim and corner boards, but leave the bottom edge of clapboards open so the wall can breathe.',
        },
        {
          title: 'Two finish coats, edge to edge',
          desc: 'Back-brush where needed so the coating works into joints, with attention to end grain.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules Before Scraping an Older Exterior',
      intro:
        'Exterior scraping is the most common way lead dust ends up on the ground around a pre-1978 house. The federal rule below applies to paid work on those homes.',
      permit: LEAD_EXTERIOR,
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Painting Bid',
      items: [
        'Does the bid describe washing, scraping, priming and caulking as separate steps?',
        'How is rotted trim handled: replaced, filled, or left?',
        'How many topcoats are included, and are they applied to bare wood as well?',
        'What happens to landscaping, windows and the driveway during scraping?',
        'How will shaded sides be tested for dryness before painting?',
        'Is the house pre-1978, and how will lead-safe practices apply?',
        'If an owner’s association or historic district covers your house, who checks color rules?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Southborough house need repainting on the outside?',
      a: 'It depends on the wall. Shaded north sides may need cleaning every year or two, while sun-baked south faces show chalk and cracking first. Rather than a fixed number of years, watch for peeling, chalking and open joints, and repaint before bare wood is exposed.',
    },
    {
      q: 'Is it okay to paint right after a rainy week in spring?',
      a: 'Not until the wood is dry. After rain, shaded boards can hold moisture for days. Painting too early traps it and leads to blistering and peeling.',
    },
    {
      q: 'Do I need approval to change my house color in Southborough?',
      a: 'It depends on where the house sits. Some properties in historic areas, or in neighborhoods with an owners’ association, may have color or material rules. Check with the town’s Building Department or your association before choosing a color that differs from the current one.',
    },
    {
      q: 'What causes the green film on the north side of my house?',
      a: 'Algae and mildew thriving on a wall that stays damp and shaded. Washing it off, trimming back nearby branches and keeping gutters flowing slows its return.',
    },
    {
      q: 'Should I switch from paint to stain on cedar shingles?',
      a: 'Either can work. Stain soaks into the wood and wears away gradually, which makes later recoating simpler; paint forms a film that can last long but peels when moisture gets behind it. The choice usually depends on how the shingles look now.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Southborough',
      href: '/southborough/interior-painting',
      note: 'Inside work for the same houses, from plaster walls to trim.',
    },
    {
      label: 'Commercial painting in Southborough',
      href: '/southborough/commercial-painting',
      note: 'For Route 9 and village-center buildings.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coating types hold up against freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Westborough',
      href: '/westborough/exterior-painting',
      note: 'The next town along Route 9 to the west.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'southborough/cabinet-refinishing',
  title: 'Cabinet Refinishing in Southborough, MA',
  description:
    'Cabinet refinishing for Southborough kitchens: oak builder cabinets, painted maple, door and box prep, and refinish versus replace. Free estimate online.',
  h1: 'Kitchen Cabinet Refinishing in Southborough',
  lede:
    'Updating the cabinets you have, from 1980s oak boxes to older painted built-ins, without gutting the kitchen.',
  intro: [
    'With a median house age near 1982 and the largest block of homes built between 1970 and 1999, Southborough has a lot of kitchens whose cabinets are now forty years old. Many are solid-wood or veneer oak with a honey-colored finish and a visible grain pattern. The boxes are often in good shape. The look is what has aged.',
    'Refinishing is the middle path between living with them and replacing everything. This page covers what the work involves, how kitchens from different decades differ, and how to judge whether refinishing makes sense in yours.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Paint the Doors, New Doors, or a New Kitchen',
      intro: 'The right answer depends on the boxes, the layout and how long you plan to stay.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish (paint or stain)', 'Doors, drawer fronts and frames get a new finish', 'Boxes are solid and the layout works', 'Door style and hardware holes stay, unless new fronts are added'],
        ['Reface', 'New door fronts plus veneer on the frames', 'You want a new door style on existing boxes', 'Costs more than refinishing and still keeps the old layout'],
        ['Replace', 'Entire cabinets and often counters', 'Layout is wrong or boxes are failing', 'Highest cost, longest disruption, plumbing and electrical impacts'],
        ['Refinish plus new hardware', 'Finish and pulls or hinges update together', 'You want a fresh look at low disruption', 'Drilling new holes means filling the old ones first'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchens by Decade in Southborough',
      items: [
        {
          title: '1950s and 1960s capes',
          text: 'Smaller kitchens, often painted wood cabinets with many coats and old oil enamel. The paint is usually the part to deal with, and lead-safe practice applies to any pre-1978 surface.',
        },
        {
          title: '1970s and 1980s colonials',
          text: 'Oak face frames with raised or flat panel doors, often over a thin veneer on the boxes. A deep-grain oak looks different under paint than maple, so grain treatment becomes a design decision.',
        },
        {
          title: '1990s kitchens',
          text: 'Maple or cherry-tone finishes with thermofoil or laminate on some doors. Thermofoil that is peeling usually cannot be painted successfully and the doors may need to be replaced.',
        },
        {
          title: 'Newer large homes',
          text: 'Cabinets are generally younger, so the question is color and wear. Worn edges around the sink and range, or a dated tone, are typical reasons.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Is Sequenced in an Occupied House',
      intro: 'The kitchen is out of service for part of the job. Knowing the order helps you plan around it.',
      steps: [
        {
          title: 'Label, remove and tag every door and drawer',
          desc: 'Hinges and pulls come off with each piece, numbered to its opening so everything goes back where it started.',
        },
        {
          title: 'Degrease, because kitchens are greasy',
          desc: 'Cooking residue near the range keeps paint from bonding. Cleaners are rinsed and surfaces left dry.',
        },
        {
          title: 'Sand, fill and prime',
          desc: 'Scuff the old finish, fill dings and old hardware holes, and apply a bonding primer suited to the existing surface.',
        },
        {
          title: 'Spray or brush-and-roll the finish',
          desc: 'Doors are generally finished flat in a protected area; frames and boxes are finished in place after masking counters and appliances.',
        },
        {
          title: 'Let it cure before it goes back to work',
          desc: 'Paint can feel dry well before it is hard. Soft-close hinges and bumpers help protect the film during the first weeks.',
        },
        {
          title: 'Rehang, adjust, add hardware',
          desc: 'Doors are realigned and new pulls fitted last.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Happens to Oak Grain Under Paint',
      paragraphs: [
        'Oak is open-grained, and the pores show through a normal coat of paint as a faint texture. Some homeowners like that look; others expect a smooth, furniture-style surface. If you want smooth, the grain can be filled before priming, which adds a step and time.',
        'Maple and birch have tight grain and paint smoothly with less preparation. Cherry can bleed color into light paint, so a stain-blocking primer is a usual precaution.',
        'The decision belongs at the beginning of the estimate. Ask to see a sample door in your chosen color on the same wood as your own, because a color chip on a flat card will not show how the grain behaves.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Does Your Southborough Kitchen Qualify for a Refinish?',
      items: [
        'Boxes are solid, not swollen or crumbling around the sink base.',
        'The layout works and no walls or appliances are moving.',
        'Doors are wood or MDF rather than peeling thermofoil.',
        'Hinges and drawer slides are working or can be replaced inexpensively.',
        'You are comfortable with a kitchen that is partly unusable for a stretch.',
        'You have chosen a color that suits the wall color and countertops you are keeping.',
        'Your house is pre-1978 and the contractor has addressed lead-safe handling.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Your Household',
      items: [
        {
          title: 'Low-humidity weeks for curing',
          text: 'Low humidity helps finishes cure harder and faster. Very damp spells slow the cure.',
        },
        {
          title: 'Ahead of family gatherings',
          text: 'Allow cure time before heavy use. A kitchen refinished the week before a family holiday is a rushed one.',
        },
        {
          title: 'A grill-season kitchen gap',
          text: 'A season of grilling reduces dependence on the indoor kitchen while cabinets are being done.',
        },
        {
          title: 'Closed-window winter ventilation',
          text: 'Ventilation is harder with windows closed, so product choice matters more in cold months.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1980s oak cabinets in a Southborough colonial be painted white?',
      a: 'Yes, and it is one of the most common refinishing projects. The oak grain will remain visible as texture unless it is filled, so decide up front whether you want the grain showing or a smooth finish.',
    },
    {
      q: 'Would refinishing my Southborough kitchen cabinets cost less than new ones?',
      a: 'In general, yes, because the boxes, layout and counters stay in place. Get written scopes for both options and compare what each includes, since the gap depends on your kitchen.',
    },
    {
      q: 'How long will the kitchen be out of use during a refinish?',
      a: 'Painters typically need access for several days, followed by a period when the surfaces are curing and need gentle treatment. Ask for a day-by-day plan so you can arrange meals.',
    },
    {
      q: 'Will new paint chip on cabinet doors?',
      a: 'Properly cleaned, sanded and primed surfaces with a hard-wearing finish resist chipping well, but edges that take constant contact, like around handles, wear first. Bumpers and a gentle first month help.',
    },
    {
      q: 'Does my 1950s painted kitchen need special handling?',
      a: 'If the house predates 1978, the old paint may contain lead. Sanding it releases dust, so a lead-safe approach is needed for paid work and worth considering even for DIY.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at when painting wins.',
    },
    {
      label: 'Interior painting in Southborough',
      href: '/southborough/interior-painting',
      note: 'Walls and trim that can go with a cabinet refinish.',
    },
    {
      label: 'Cabinet refinishing in Shrewsbury',
      href: '/shrewsbury/cabinet-refinishing',
      note: 'The nearby town to the northwest with similar kitchens.',
    },
    {
      label: 'Cabinet refinishing in Grafton',
      href: '/grafton/cabinet-refinishing',
      note: 'Another neighboring community.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and room sizes through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'southborough/commercial-painting',
  title: 'Commercial Painting in Southborough, MA',
  description:
    'Commercial painting for Southborough offices, school buildings and shops along Route 9 and village centers, scheduled around occupied space. Free estimate.',
  h1: 'Commercial Painting for Southborough Businesses',
  lede:
    'Offices, light-industrial units, retail and institutional buildings painted around the people who use them.',
  intro: [
    'Southborough’s commercial land use is concentrated along Route 9, with several small business districts in the villages. The result is a mix of office parks, light-industrial and flex buildings, small retail strips and village-center storefronts, alongside private schools and civic buildings. Each of those wants a different painting approach.',
    'The common thread is occupancy. A business here usually cannot close for a week, so the work has to be sequenced by area, by shift and by what the space needs to look like on Monday morning.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Keeping a Southborough Office Running Mid-Paint',
      intro: 'A workable plan for an occupied building usually looks like this.',
      steps: [
        {
          title: 'Map the building by zone',
          desc: 'Divide it into zones such as reception, open office, conference, back-of-house, stair and corridors, and decide which can be closed when.',
        },
        {
          title: 'Choose off-hours for the loud and the smelly',
          desc: 'Sanding, spraying and strong-smelling coatings go to evenings or weekends; quiet touch-ups can run in business hours.',
        },
        {
          title: 'Protect what the business depends on',
          desc: 'Cover desks, equipment and inventory, and keep exits, fire doors and sprinkler heads clear.',
        },
        {
          title: 'Paint in a set order',
          desc: 'Ceilings, walls, then trim and doors, with each zone handed back clean and dry before the next one starts.',
        },
        {
          title: 'Walk the job and punch out',
          desc: 'A joint inspection at the end of each zone catches missed spots before the crew moves on.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types Along Route 9 and in the Villages',
      columns: ['Building', 'Typical surfaces', 'Main constraint', 'Painting priority'],
      rows: [
        ['Office and flex space', 'Drywall, metal doors, exposed ceilings', 'Staff on site', 'Low-odor coatings and phased zones'],
        ['Light-industrial unit', 'Block walls, steel, concrete floors', 'Equipment and dust', 'Masking, durable coatings, safe lifts'],
        ['Village storefront', 'Wood and brick fronts, signs, trim', 'Street visibility and foot traffic', 'Exterior timing and tidy edges'],
        ['Private school or institutional building', 'Corridors, classrooms, gyms, historic trim', 'School calendar and student safety', 'Summer and break scheduling'],
        ['Restaurant or service business', 'Washable walls, steam and grease exposure', 'Closed time is lost revenue', 'Overnight work and quick-cure finishes'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Scheduling Pressures Specific to Southborough',
      items: [
        {
          title: 'School calendars',
          text: 'With St. Mark’s School and Fay School in town, plus public schools, institutional work clusters in summer and breaks. Booking early matters.',
        },
        {
          title: 'Commuter traffic',
          text: 'Route 9, Route 30 and Route 85 are busy at rush hours. Deliveries and lift placement are planned around them.',
        },
        {
          title: 'Mixed-use village centers',
          text: 'Storefronts share walls and sidewalks with neighbors. Exterior work needs clear pedestrian routes.',
        },
        {
          title: 'Weather on exterior commercial work',
          text: 'Cold nights and damp weeks limit exterior coatings, so storefront and signage painting leans on the warm months.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Commercial Painting Proposal Should Spell Out',
      items: [
        'Square footage and surfaces by zone, with floors and ceilings counted separately.',
        'Hours of work and which areas close at which times.',
        'Coating systems, sheens and number of coats for each surface type.',
        'Odor and VOC level, and ventilation plans for occupied space.',
        'Protection plan for furniture, equipment and flooring.',
        'Access equipment such as lifts and scaffolding, and who supplies it.',
        'Handling of fire doors, sprinkler heads, signs and life-safety labels.',
        'Sign-off steps and punch-list process.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Durable Finishes Matter in High-Touch Spaces',
      paragraphs: [
        'Corridors, restrooms, break rooms and entry lobbies take the most abuse. Scuffs from carts, handprints at door edges and moisture in restrooms wear down a standard wall finish within a couple of years. Specifying a harder, scrubbable coating in those zones, and a different one in low-traffic offices, spends money where it counts.',
        'Metal doors and frames need rust treatment before color. Shop-floor block walls need filler for pits and a block filler primer so the topcoat does not drink into the surface.',
        'Color is part of function. Light, consistent colors in offices brighten the space, while a durable darker base in industrial corridors hides scuffs.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Tenants, Landlords and Who Signs Off',
      paragraphs: [
        'Many Route 9 and village buildings are leased. Before color changes, confirm what the lease allows, whether the landlord has a standard palette and who approves work in shared corridors and entries. A short written approval avoids repainting a lobby that a property manager did not expect.',
        'For owner-occupied buildings, a single point of contact on the business side keeps the zone schedule honest, because someone has to say when a conference room can be handed over.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Months for the Work',
      items: [
        {
          title: 'School-break summer weeks',
          text: 'Best for schools and institutions that empty out, and for exterior commercial work.',
        },
        {
          title: 'Pre-year-end autumn offices',
          text: 'Good for offices before year-end, as long as exterior jobs are finished before the cold.',
        },
        {
          title: 'Interior-only winter work',
          text: 'Interior-only. Heated buildings cure coatings well, but ventilation must be planned.',
        },
        {
          title: 'Spring planning for storefronts',
          text: 'A planning season, with exterior starts as temperatures stabilize.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can an office in Southborough be painted without shutting down?',
      a: 'Often yes. Work is divided into zones and louder or stronger-smelling tasks move to nights or weekends. How much can stay open depends on layout and the business, so describe your operation when requesting an estimate.',
    },
    {
      q: 'What kind of paint is used in a building with people inside?',
      a: 'Low-odor, low-VOC products are usually chosen for occupied space. Ask for product data sheets so you can review them.',
    },
    {
      q: 'When do school and institutional buildings usually get painted?',
      a: 'Typically in summer and during school breaks, when buildings are mostly empty. Because many projects compete for those weeks, start planning early.',
    },
    {
      q: 'How do I compare commercial painting bids?',
      a: 'Check that each lists the same zones, surfaces, coats and hours. A lower number that leaves out prep or night work is not a like-for-like comparison.',
    },
    {
      q: 'Does painting a storefront in a village center need special approval?',
      a: 'Some village properties may be in historic or design-review areas, or leased with landlord color rules. Confirm with the landlord and the town before choosing exterior colors or signage finishes.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for business owners.',
    },
    {
      label: 'Exterior painting in Southborough',
      href: '/southborough/exterior-painting',
      note: 'Storefront and building exteriors in town.',
    },
    {
      label: 'Commercial painting in Westborough',
      href: '/westborough/commercial-painting',
      note: 'The next business district along Route 9.',
    },
    {
      label: 'Commercial painting in Northborough',
      href: '/northborough/commercial-painting',
      note: 'A neighboring commercial market.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building and schedule through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const southboroughHub: LocalPage = {
  key: 'southborough',
  title: 'Painting Contractor in Southborough, MA',
  description:
    'Interior, exterior, cabinet and commercial painting for Southborough, MA: village homes, schools-area estates and Route 9 businesses. Request an estimate.',
  h1: 'Painting in Southborough, Massachusetts',
  lede:
    'A town of villages, woods and a reservoir, with housing that runs from 18th-century farmhouses to new construction.',
  intro: [
    'Southborough is made of pieces: Southborough Center with its historic district, the mill villages of Cordaville, Fayville and Southville, the Route 9 corridor, and two long-established private schools. Housing follows the same pattern. About 12% of homes predate 1940, nearly 30% were built from 1940 to 1969, the middle decades added the biggest block, and roughly one in six dates from 2000 or later.',
    'That spread decides what painting involves. This page is a map of the four services Mass Painters Pro offers and where each fits in Southborough, with a link to a page for each one.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Matched to Southborough Properties',
      items: [
        {
          title: 'Plaster rooms and heavy trim',
          text: 'Plaster in older houses, trim-heavy capes and tall stair halls in 1980s colonials. Read more on the interior page.',
        },
        {
          title: 'Clapboards, shingles and damp walls',
          text: 'Shaded, damp walls near the reservoir and woods, sunbaked hilltop elevations and a short season. See the exterior page.',
        },
        {
          title: 'Aging kitchen cabinetry',
          text: 'Forty-year-old oak kitchens and painted older cabinetry that can be updated rather than replaced.',
        },
        {
          title: 'Offices and shops that stay open',
          text: 'Offices, light-industrial units, storefronts and institutional buildings in occupied settings.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How the Villages Shape a Painting Job',
      paragraphs: [
        'Southborough Center holds the oldest streetscape, including a National Register historic district around the town library, church and green. Houses there often have layered paint, original trim and neighbors who notice color. Cordaville, near the commuter rail station and the Hopkinton line, has a mill-village history on the lower Sudbury River. Fayville grew around the dam built in 1898, and Southville adds more residential streets.',
        'Away from the villages are the wooded lots and the large-lot subdivisions that came with the growth after the 1970s. Different settings mean different weather on the paint, so exteriors are planned side by side rather than as a single block.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule That Touches Every Older Southborough Home',
      intro: 'If your house is older than 1978, this federal program governs paid work that disturbs its paint.',
      permit: LEAD_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Month for Each Kind of Job',
      items: [
        { title: 'Cold-month indoor projects', text: 'Interior painting and cabinet refinishing, with ventilation planned for closed windows.' },
        { title: 'Estimates once the frost leaves', text: 'Estimates, color decisions and the first exterior repairs as the ground dries.' },
        { title: 'High-season exteriors', text: 'Exterior painting at its best, and commercial work in schools and institutions.' },
        { title: 'A last exterior push before frost', text: 'A second exterior window before the cold, plus interior projects ahead of the holidays.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Estates, Schools and Everyday Streets',
      paragraphs: [
        'St. Mark’s School, founded in 1865, and Fay School, founded in 1866, shaped the town’s look, along with the library and community house tied to the Fay, Burnett and Choate families. Large older properties with long runs of siding and trim mean exterior jobs here are often measured in elevations, not simply square feet.',
        'Most of the town is more ordinary and just as varied: split-levels and colonials on wooded streets, newer houses on larger lots, and village homes within walking distance of the commuter rail stop in Cordaville. A painter who treats them all alike will get the prep wrong on at least one.',
        'Route 9 carries most of the commercial activity, with smaller business districts in the villages. Those buildings share a need for scheduling that keeps the business open, covered on the commercial page.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Getting an Accurate Estimate for a Southborough Property',
      items: [
        'Know the year your house was built, or its approximate era.',
        'Photograph the siding, trim, and any peeling or water-stained areas.',
        'Note which walls are shaded and which face the sun.',
        'List rooms, ceiling heights and any stair halls.',
        'Decide whether cabinets should be refinished or replaced.',
        'For a business, share hours, zones and any school or tenant calendar.',
        'Send it all through the online estimate form.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Where Southborough Differs from Nearby Towns',
      intro: 'Neighbors share some conditions but not all.',
      columns: ['Town', 'Shared with Southborough', 'Difference'],
      rows: [
        ['Northborough', 'Antique to newer housing and suburban lots', 'Different village centers and commercial strips'],
        ['Westborough', 'Route 9 commercial corridor', 'Larger commercial base along the highway'],
        ['Shrewsbury', 'Mixed-era housing', 'Denser neighborhoods and a larger town center'],
        ['Grafton', 'Older village homes and woodland', 'Different local development patterns'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Which areas of Southborough does painting cover?',
      a: 'The online estimate form takes any Southborough address, including Southborough Center, Cordaville, Fayville and Southville, and homes or businesses along Route 9.',
    },
    {
      q: 'What service should I start with if my house needs several things?',
      a: 'Exterior work depends on the season, so many owners schedule it first in warm months and move to interior or cabinet work in the off-season. Describe all of it in the form and the order can be planned.',
    },
    {
      q: 'Are historic-district rules a concern for painting in Southborough Center?',
      a: 'Possibly. Houses in a designated historic area may have review rules for exterior changes, and some commissions exempt paint color while others do not. Check with the town before changing a visible exterior.',
    },
    {
      q: 'How do I know if my home has lead paint?',
      a: 'Any home built before 1978 may. Testing by a qualified professional or test kits recognized by EPA can tell you. If paint is chipping, address that before painting over it.',
    },
    {
      q: 'Can one contractor handle both my house and my business in town?',
      a: 'Mass Painters Pro offers residential and commercial painting, so both can be described in an estimate request. Scope and schedule are set separately for each property.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Southborough',
      href: '/southborough/interior-painting',
      note: 'Plaster, trim and room-by-room planning.',
    },
    {
      label: 'Exterior painting in Southborough',
      href: '/southborough/exterior-painting',
      note: 'Moisture, sun and season windows.',
    },
    {
      label: 'Cabinet refinishing in Southborough',
      href: '/southborough/cabinet-refinishing',
      note: 'Refinish or replace for aging kitchens.',
    },
    {
      label: 'Commercial painting in Southborough',
      href: '/southborough/commercial-painting',
      note: 'Occupied-space scheduling for businesses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form for any property.',
    },
  ],
};

export const southboroughPages: LocalPage[] = [interior, exterior, cabinets, commercial];
