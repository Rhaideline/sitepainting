import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * ACTON, MA — research sheet.
 *
 * Sources consulted: NeighborhoodScout Acton housing data (about 63% single-family
 * detached, roughly 31% of units built 1940-1969, about 8% before 1939, about 17%
 * from 2000 on); Acton Conservation/OARS watershed material (Nashoba Brook and Fort
 * Pond Brook drainage, glacial till and drumlins); Harvard JCHS "Wrestling with
 * Growth in Acton" (late-1970s subdivisions); the EPA Renovation, Repair and
 * Painting program page (opened). The Acton town site refused connections during
 * research, so no local Historic District Commission rule is listed as a permit
 * fact; pages only tell owners to ask the town whether an address is in a district.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting program',
  rules: [
    'EPA says anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained in lead-safe work practices.',
    'The agency states that approximately three-quarters of the homes in the United States built before 1978 still contain some lead-based paint.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 homes, but it does apply if you rent all or part of the home, run a childcare center there, or buy, renovate and sell homes for profit.',
    'EPA recommends hiring a lead-safe certified contractor and lists Massachusetts among the states authorized to operate their own program.',
  ],
};

const EPA_INT: PermitFact = {
  authority: 'EPA RRP Rule (interior work)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'A paid interior repaint that sands or scrapes painted surfaces in a house built before 1978 falls under the federal rule: certified firm, trained workers.',
    'EPA notes that about three-quarters of American homes built before 1978 still hold some lead-based paint, so a door casing sanded in a 1960s ranch can raise real dust.',
    'Owners working on their own home are generally outside the rule; landlords, in-home childcare operators and house flippers are not.',
    'Massachusetts is on EPA’s list of states running their own authorized version of the program.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'EPA RRP Rule (exterior scraping and sanding)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'EPA treats paid work that disturbs painted surfaces on pre-1978 buildings as regulated, whether it is a porch rail or a clapboard wall.',
    'The requirement is a certified firm and trained workers; the agency recommends owners choose lead-safe certified contractors.',
    'Exterior scraping drops chips into soil and onto walkways, which is why a pre-1978 exterior is more than a cosmetic job.',
    'Owners working on their own pre-1978 homes are generally exempt, but rental owners, home childcare operators and people renovating to resell are covered.',
  ],
};

const EPA_CAB: PermitFact = {
  authority: 'EPA RRP Rule (cabinets and built-ins)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'Sanding or stripping the painted doors, frames and trim around kitchen cabinets in a pre-1978 home counts as disturbing painted surfaces under EPA’s rule.',
    'Paid contractors doing that work must be certified, with workers trained, according to the EPA program page.',
    'Cabinet boxes from the 1950s and 1960s were often finished with many coats of paint, so the question is worth asking before sanding starts.',
    'Homeowners on their own property are generally excluded, though rentals, in-home childcare and for-profit flips are not.',
  ],
};

const EPA_COM: PermitFact = {
  authority: 'EPA RRP Rule (pre-1978 homes and childcare spaces)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'The EPA rule is written for homes, childcare facilities and preschools built before 1978, not for every commercial building.',
    'Where it applies, paid painters must be certified and their employees trained in lead-safe work practices.',
    'A building with apartments above a shop, or a childcare room inside an older building, is where the question is worth asking early.',
    'EPA recommends choosing a lead-safe certified contractor and lists Massachusetts among authorized states.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'EPA RRP program (summary for Acton owners)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'Paid jobs that disturb painted surfaces in housing built before 1978 require a certified firm and trained workers, says EPA.',
    'Roughly three-quarters of pre-1978 American homes still contain some lead-based paint, according to the agency.',
    'Owners doing their own work are generally outside the rule, while landlords and flippers are not.',
    'Massachusetts is listed as authorized to run its own version of the program.',
  ],
};

export const actonProfile: CityProfile = {
  slug: 'acton',
  county: 'Middlesex County',
  zips: ['01720', '01718 (Nagog Woods)'],
  areas: ['Acton Centre', 'West Acton', 'South Acton', 'East Acton', 'North Acton', 'Nagog Woods'],
  housing:
    'About 63% of Acton’s housing units are single-family detached, and the median home dates to roughly 1971. The largest block was built between 1970 and 1999, which is why so much of town is cul-de-sac colonial and split-level, with late-1970s subdivisions such as Colonial Acres II as a typical case. Around 31% of units date from 1940 to 1969 (ranches and capes), about 17% from 2000 on, and roughly 8% predate 1939, including farmhouses near Acton Centre and the village centers.',
  ground:
    'Acton drains east into Nashoba Brook and west into Fort Pond Brook, both feeding the Assabet River. The hills between them are glacial till with nine drumlins, a clay-bearing mix that holds water, so foundations and shaded walls stay damp longer. Lower ground near the brooks is sandier and drains faster. Winters mean freeze-thaw cycling, road salt spray along Route 2, Route 27 and Route 111, and humid summers that feed mildew on north-facing siding.',
  landmarks: [
    'Nagog Pond (north edge, shared with Littleton)',
    'Nashoba Brook',
    'Fort Pond Brook',
    'Jones Tavern, South Acton',
    'South Acton commuter rail station on the Fitchburg line',
    'NARA Park',
  ],
  roads: ['Route 2', 'Route 2A', 'Route 27 (Main Street)', 'Route 111 (Massachusetts Avenue)', 'Great Road'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'acton/interior-painting',
  title: 'Interior Painting in Acton, MA: Colonials to Ranches',
  description:
    'Interior painting for Acton MA homes: 1970s colonials, 1950s ranches and village farmhouses, with lead-safe prep rules for pre-1978 houses.',
  h1: 'Interior Painting for Acton, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim prepared for what Acton rooms are actually made of, from split-level family rooms to farmhouse plaster near the village centers.',
  intro: [
    'Acton’s median home was built around 1971, and the biggest share of the housing stock went up between 1970 and 1999. That means a typical interior here is drywall over wood framing: a two-story colonial with a front hall and a stair, a family room that grew a cathedral ceiling, a split-level with three short flights. Those rooms have predictable weak spots, and a repaint that ignores them looks good for a season.',
    'About a third of the town’s units date from 1940 to 1969, and a smaller group predates 1939. In those houses you meet plaster, multi-layer trim paint and the lead question. This page walks through the rooms, the surfaces, what the federal lead rule says, and what to ask before you accept an interior estimate in Acton.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'The Acton Colonial: Tall Halls, Long Stairs and Builder-Grade Walls',
      paragraphs: [
        'The subdivision colonials that fill so much of Acton usually came with flat builder-grade paint, one coat of primer on the drywall and trim that was brushed fast. After decades the walls show their joints, the stair wall carries a gray stripe where hands and bags brush it, and the two-story foyer has a ceiling nobody has reached since the move-in.',
        'The foyer is the real scheduling issue. A tall entry needs scaffold or a platform ladder system, and the painter has to plan the stair run so the finished wall is not touched up around a ladder footprint. Ask any bidder how they will reach the high wall and who sets the equipment up.',
        'Drywall seams telegraph when the first coat was thin. A careful repaint sands the visible seams lightly, spot-primes the patches and rolls the whole wall in one direction so the sheen reads evenly in the morning light that comes through Acton’s tree-lined lots.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Prep for a House Built Before 1978',
      intro:
        'Roughly a third of the town’s homes predate 1970, and many of the rest were built in the 1970s themselves. Here is what the federal agency says about paid work in pre-1978 houses.',
      permit: EPA_INT,
    },
    {
      kind: 'cards',
      heading: 'Rooms in an Acton House That Wear Out First',
      intro: 'Across the capes, ranches and colonials, the same few spots need attention before the rest.',
      items: [
        {
          title: 'The split-level landing',
          text: 'Three short flights meet at one small landing where every pair of shoes and backpack touches the wall. A scrubbable satin finish earns its keep here.',
        },
        {
          title: 'Family room with a vaulted ceiling',
          text: 'Cathedral ceilings in 1980s additions show roller lines and hold heat near the peak, which dries paint too fast. The work is as much about reach as about paint.',
        },
        {
          title: 'Finished basement walls',
          text: 'Till soil keeps basement masonry cool and damp. Paint over a wall that is still wicking moisture blisters, so find the source before any primer goes on.',
        },
        {
          title: 'Kitchen and breakfast nook walls',
          text: 'Cooking film builds on walls and the ceiling above the range. Degreasing is the step that decides whether the new paint bonds.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Plaster, Drywall and Old Trim: Three Surfaces, Three Preps',
      intro: 'An Acton house often has more than one of these in the same room after an addition or a kitchen remodel.',
      columns: ['Surface', 'Where it shows up here', 'What the prep involves', 'Finish worth discussing'],
      rows: [
        [
          'Plaster over lath',
          'Farmhouses and early capes near the village centers',
          'Tap for hollow areas, cut back and secure loose sections, patch, prime repairs',
          'Matte or eggshell, which forgives the waves in old plaster',
        ],
        [
          'Drywall',
          'Most 1970s to 1990s colonials and splits',
          'Sand seams, fill nail pops, spot-prime patches, roll evenly',
          'Eggshell on walls, flat on ceilings',
        ],
        [
          'Painted wood trim and doors',
          'Every era, thickest layers on pre-1970 houses',
          'Scrape loose paint, sand, fill, caulk joints, spot-prime bare wood',
          'Satin or semi-gloss for wear and cleaning',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Sensible Order for Repainting an Occupied Acton Home',
      intro: 'Families here usually stay in the house during the work, so sequence matters.',
      steps: [
        {
          title: 'Choose the room order with the household',
          desc: 'Bedrooms and the kitchen go first or last depending on who needs them. Agree on it before the drop cloths come out.',
        },
        {
          title: 'Settle the lead plan before touching paint',
          desc: 'If the house predates 1978, the containment and cleanup method is decided first, not improvised after the first scrape.',
        },
        {
          title: 'Repair, then prime',
          desc: 'Patches, caulk and stain-blocking primer go on before any finish color, so repairs do not flash through.',
        },
        {
          title: 'Trim before walls, or the reverse, but consistently',
          desc: 'Whichever order is chosen, the cut lines between wall and trim are made once and checked in daylight.',
        },
        {
          title: 'Walk the finished rooms in side light',
          desc: 'Light raking along the wall exposes missed spots and lap marks that overhead lighting hides.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ask Before You Accept an Acton Interior Estimate',
      intro: 'These questions separate a detailed bid from a one-line number.',
      items: [
        'Is my house older than 1978, and how will lead-safe work be handled if it is?',
        'How will the high foyer or stairwell wall be reached, and by whom?',
        'Which surfaces get primer, and which get only a repaint coat?',
        'Are the ceilings, closets and trim included, or only the wall faces?',
        'How are floors, stair treads and furniture protected between days?',
        'What sheen is proposed for each room, and why?',
        'If my house is in one of the town’s historic districts, has the exterior color question been separated from this interior job?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around an Acton Year',
      items: [
        {
          title: 'February with the windows shut',
          text: 'Closed windows and dry heated air mean paint cures slowly and smells linger. Good for rooms you can leave empty.',
        },
        {
          title: 'A damp Acton April',
          text: 'Open windows help, but a damp spring in till country can slow drying in basements and north rooms.',
        },
        {
          title: 'Open-window summer weeks',
          text: 'Fast drying, plus easy ventilation. Humid days still call for patience on trim coats.',
        },
        {
          title: 'October before the holidays',
          text: 'A strong window before the holidays, with enough warmth to leave windows cracked.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my 1970s Acton colonial need lead-safe painting?',
      a: 'The federal cutoff is 1978, so a house built in the early or mid 1970s falls on the covered side. Paint from that decade may include lead, particularly on older trim and doors. For paid work that disturbs painted surfaces, EPA calls for a certified firm and trained workers. Ask any painter how they handle it.',
    },
    {
      q: 'How do painters reach the tall front hall in an Acton colonial?',
      a: 'Usually with scaffold planks or a ladder system built for stairs, set up so the wall can be rolled in one pass. Ask for it to be named in the estimate, since improvising on a ladder tends to leave visible touch-up marks.',
    },
    {
      q: 'My basement walls keep bubbling after I paint. Is it the paint?',
      a: 'Often it is moisture moving through the masonry. Acton sits on glacial till that holds water, so some foundation walls stay damp. Painting over a wall that is still wicking fails again. Find the water path first, then use a masonry-appropriate primer.',
    },
    {
      q: 'Is it better to paint all rooms at once or one room at a time in Acton?',
      a: 'Families with children often pick a room-by-room plan to keep the house livable. Doing everything at once means shorter overall disruption but more furniture moved. A good estimate will describe the plan you choose rather than assume one.',
    },
    {
      q: 'What sheen should I use on my kitchen and bathroom walls?',
      a: 'Satin or a washable eggshell is a common choice, since steam and cooking residue need to be wiped away. Flat paint holds grease and stains. Ceilings are usually flat, and trim usually semi-gloss.',
    },
    {
      q: 'Should I paint my farmhouse’s plaster the same way as drywall?',
      a: 'No. Plaster needs hollow spots checked, loose areas secured and repairs primed first. Drywall mostly needs seams and nail pops handled. The finish coat may match, but prep differs.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Acton',
      href: '/acton/exterior-painting',
      note: 'Siding, trim and the weather that drives how long exterior paint lasts here.',
    },
    {
      label: 'Cabinet refinishing in Acton',
      href: '/acton/cabinet-refinishing',
      note: 'Kitchens from the 1970s and 1980s often need cabinets refreshed alongside the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a homeowner.',
    },
    {
      label: 'Interior painting in Sudbury',
      href: '/sudbury/interior-painting',
      note: 'The next town south, with a similar mix of colonials and older farmhouses.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'acton/exterior-painting',
  title: 'Exterior House Painting in Acton, MA: Damp & Shaded',
  description:
    'Exterior painting in Acton MA: clapboard, cedar and vinyl-adjacent trim, damp till lots, brook-side mildew and the best weather windows to schedule.',
  h1: 'Exterior House Painting in Acton, Massachusetts',
  lede:
    'Siding, trim and doors painted for a town where wet till, shaded wooded lots and road salt do most of the damage.',
  intro: [
    'Exterior paint in Acton does not fail the way it does on a bare, sunny lot. A great many houses here sit under oaks and maples on glacial till, which holds water, so the north wall may stay damp into May. Add a humid summer and a freeze-thaw winter and the usual order of damage is mildew first, then trim, then peeling.',
    'The town drains east into Nashoba Brook and west into Fort Pond Brook, and lower ground near those streams is sandier and drier than the clay-bearing hills. Where your lot falls changes how often the paint needs attention. This page covers what to look at on your siding, what the weather does to it, and when work is practical.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Fails First on an Acton Exterior',
      intro: 'Roughly in the order we would expect to find damage on a house of average age.',
      items: [
        {
          title: 'Mildew on the north and shaded walls',
          text: 'Green or black film on shaded clapboard is mold feeding on moisture and pollen. Washing it off is routine; leaving it under paint is not.',
        },
        {
          title: 'Sills and door-casing bottoms',
          text: 'Water sits on horizontal surfaces. Sills and the bottom of door casings peel first and, if ignored, soften into rot.',
        },
        {
          title: 'Sun-baked south-facing doors',
          text: 'South and west-facing doors take hard sun, then freeze overnight. Cracked paint lets moisture into the wood behind.',
        },
        {
          title: 'Fascia and rake boards under gutters',
          text: 'Clogged or leaking gutters wet the boards behind them. Paint cannot fix a gutter that keeps spilling.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Wet Till and Wooded Lots: Why Acton Paint Stays Damp',
      paragraphs: [
        'Acton has nine drumlins and a lot of glacial till, a dense mix of clay, sand and stone that sheds water slowly. Foundations stay cool, grass stays green, and the base of a house gets splashed by ground that never fully dries. For paint that means the bottom two feet of siding and the trim at grade are the hardest-working surfaces on the house.',
        'Trees make it more complicated. A canopy that shades a wall for most of the day keeps it wet after rain and fog. The simplest improvement is often not a different paint but trimming a branch, pulling shrubs back a foot from the siding and making sure downspouts discharge away from the house.',
        'Near Nashoba Brook, Fort Pond Brook and Nagog Pond, morning mist and higher humidity add to the effect. Houses on sandier ground toward the brooks dry faster underfoot, but the air is damp, so mildew is a recurring chore rather than a one-time cleaning.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Acton and How Each Takes Paint',
      intro: 'The surface decides the prep, the primer and how long the finish tends to last.',
      columns: ['Siding', 'Where it shows up', 'Prep', 'Watch for'],
      rows: [
        [
          'Wood clapboard',
          'Antique farmhouses and 1940s–60s capes',
          'Scrape, sand, prime bare wood, caulk gaps, two finish coats',
          'Layered old paint; moisture in lower courses',
        ],
        [
          'Cedar shingle or shake',
          'Contemporaries and 1980s colonials with natural-look finishes',
          'Clean, check fasteners, stain or paint after drying',
          'Mildew in deep shade; end-grain absorption',
        ],
        [
          'Vinyl siding',
          'Many 1970s to 1990s colonials and splits',
          'Usually left alone; trim, shutters and doors around it are painted',
          'Heat-warping on dark colors; vinyl is not meant to be heavily repainted',
        ],
        [
          'Fiber-cement or engineered wood',
          'Newer construction from the 2000s on',
          'Wash, spot-prime cut edges, topcoat',
          'Edge sealing where boards were cut on site',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Pre-1978 Siding: What the Federal Rule Says',
      intro:
        'A large share of Acton’s exteriors were painted before 1978. Exterior prep sends chips onto the ground, which is why the rule matters outdoors too.',
      permit: EPA_EXT,
    },
    {
      kind: 'seasons',
      heading: 'Picking the Weather Window for an Acton Exterior',
      intro: 'Paint needs dry surfaces and moderate temperatures; New England offers fewer of those days than people expect.',
      items: [
        {
          title: 'May, once the north wall dries',
          text: 'Wood has dried from winter, nights are no longer freezing, and mornings are not yet humid. A strong window if the north wall has had time to dry.',
        },
        {
          title: 'June storms and morning dew',
          text: 'Warm, long days, but watch for afternoon storms and dew on shaded walls. Painting a damp wall traps moisture.',
        },
        {
          title: 'September mornings with less pollen',
          text: 'Cooler mornings, lower humidity and less pollen. Often the best finish quality, as long as work wraps before nights approach the 40s.',
        },
        {
          title: 'The cold-and-wet months for exterior work',
          text: 'Exterior coatings generally cannot cure properly in cold, wet conditions. Use these months for planning, color samples and booking.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Careful Exterior Repaint Proceeds in Acton',
      steps: [
        {
          title: 'Walk the house and mark the rot',
          desc: 'Probe trim and sill ends with a screwdriver. Soft wood is replaced, not painted.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Mildew, pollen and chalk come off, and surfaces need time to dry before primer is applied.',
        },
        {
          title: 'Scrape, sand and spot-prime',
          desc: 'Loose paint is removed to a sound edge and bare wood is primed the same day.',
        },
        {
          title: 'Caulk and fill',
          desc: 'Gaps at trim joints and nail holes are sealed so water does not follow them inward.',
        },
        {
          title: 'Two finish coats, trim last',
          desc: 'Body color goes on first, and doors, sills and trim finish the job.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Around List Before You Call an Exterior Painter in Acton',
      items: [
        'Press a screwdriver into the sill ends on the north side. Does it sink in?',
        'Look under the eaves for peeling, which often means a gutter or attic ventilation issue.',
        'Check whether shrubs or branches are touching siding.',
        'Find where downspouts discharge, and whether the ground slopes toward the house.',
        'Note chalky or faded areas on the south and west sides.',
        'Ask whether the house is in a local historic district, and if so, confirm with the town whether color changes need review.',
        'Check whether any peeling paint on a pre-1978 house will be scraped by a paid crew.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should an Acton house be repainted outside?',
      a: 'There is no single answer. Shaded wooded lots can show mildew and trim wear sooner than open sunny ones. Rather than a fixed number of years, look at the sills, the north wall and the south-facing doors; they tell you when it is time.',
    },
    {
      q: 'Why is mildew so common on Acton siding?',
      a: 'Glacial till holds water, tree cover keeps walls shaded and the air is humid in summer. Those conditions let mildew grow on any surface that stays damp. Washing is routine maintenance, and trimming back vegetation helps more than any specialty paint.',
    },
    {
      q: 'Can I paint vinyl siding on my 1980s colonial?',
      a: 'It can be done with paint made for vinyl in a color similar to the original, but dark colors can cause warping from heat. Many owners instead paint the trim, shutters and doors and leave the vinyl as it is.',
    },
    {
      q: 'Do I need approval to repaint my house in Acton Centre or another village?',
      a: 'Acton has local historic districts in some village areas, and rules there can cover exterior appearance. Ask the town whether your address is inside one and whether a color change needs review before you commit to a new palette.',
    },
    {
      q: 'Can I paint my Acton house in late October if the days are sunny?',
      a: 'Product labels give minimums, commonly around 35 to 50 degrees depending on the coating, and surfaces must also be dry. Nights that drop near freezing can ruin a fresh coat, so late fall work needs a close eye on the forecast.',
    },
    {
      q: 'Why did my paint peel only on the north side?',
      a: 'The north wall stays wetter. Moisture behind the paint pushes it off, and the cause is often a gutter, a nearby bush or damp ground rather than a bad coat. Fix the moisture path or the new paint will fail the same way.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Acton',
      href: '/acton/interior-painting',
      note: 'Rooms, trim and lead-safe prep inside the same houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle cold, wet and sun across the region.',
    },
    {
      label: 'Exterior painting in Framingham',
      href: '/framingham/exterior-painting',
      note: 'A bigger neighboring city with a denser older housing stock.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your siding and what you are seeing.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'acton/cabinet-refinishing',
  title: 'Kitchen Cabinet Refinishing in Acton, MA',
  description:
    'Cabinet refinishing for Acton MA kitchens: solid oak boxes from the 1980s, painted capes cabinets, finish options and when replacing makes sense.',
  h1: 'Kitchen Cabinet Refinishing in Acton',
  lede:
    'Doors, drawer fronts and frames refinished for the kitchens Acton actually has: oak-fronted 1980s colonials, painted birch from the ranch era and pre-war built-ins.',
  intro: [
    'Acton’s housing runs heavily to the 1970s through the 1990s, and the kitchens in those houses tend to look alike: honey-oak or maple-veneer face frames, raised-panel doors, a peninsula and a built-in desk. The boxes behind those doors are often solid and well built. The finish on the surface is what looks tired.',
    'That is the usual case for refinishing. If the layout works and the cabinet boxes are sound, new paint or stain can change the room without a demolition. This page covers the kitchens common in town, the finishes that last, how refinishing compares with replacement and what to check before you hire.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'The Oak Kitchen of the Acton Colonial',
      paragraphs: [
        'Oak is open-grained, and under paint the grain can telegraph through unless it is filled. Much of the difference between a good painted oak cabinet and a mediocre one is the grain-filling step, which takes time and shows in the finished smoothness.',
        'Many 1980s door styles have decorative routed edges and arched panels. They can be refinished, but the profile carries more paint than a flat door and needs more care at inside corners. The easiest wins are the doors and drawer fronts; the face frames and end panels come next.',
        'If you plan to change hardware, decide before refinishing. Filling old holes and drilling new ones is cheap before the finish goes on and awkward after.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What the Differences Mean',
      intro: 'These three options solve different problems. Pick based on the layout and the condition of the boxes.',
      columns: ['Option', 'Good when', 'What changes', 'Limits'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Boxes are solid and the layout works',
          'Color and finish only',
          'Door style and hardware layout stay the same unless you swap doors',
        ],
        [
          'Reface',
          'Boxes are sound but door style is outdated',
          'New door fronts and veneer over frames',
          'Cost approaches a partial remodel; box interiors stay as they are',
        ],
        [
          'Replace',
          'Layout is awkward, boxes are water-damaged or storage is poor',
          'Everything, including layout',
          'Largest disruption, and countertops often need to be redone',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Cabinet Refinishing Involves From Start to Hang',
      steps: [
        {
          title: 'Label, remove and protect',
          desc: 'Doors and drawer fronts come off with hardware, labeled so they return to the same openings, and the kitchen is masked.',
        },
        {
          title: 'Degrease and sand',
          desc: 'Kitchen surfaces carry cooking film that blocks adhesion. A heavy degreasing comes before a scuff sand.',
        },
        {
          title: 'Fill, patch and prime',
          desc: 'Dings, old hardware holes and open grain are filled, then a bonding primer is applied.',
        },
        {
          title: 'Sprayed or brushed finish coats',
          desc: 'Sprayed finishes lay flatter, though careful brushing and rolling can also give a clean result. Ask which is planned.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Finishes feel dry long before they are hard. Rehanging too soon marks the paint, so cure time matters.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Sanding Cabinets in a Pre-1978 Acton Kitchen',
      intro:
        'Ranch and cape kitchens from the 1950s and 1960s may have many coats of old paint on doors and frames. The federal rule applies to paid work in such homes.',
      permit: EPA_CAB,
    },
    {
      kind: 'cards',
      heading: 'Kitchen Layouts Common in Acton and How They Affect the Job',
      items: [
        {
          title: 'The peninsula kitchen',
          text: 'A 1980s colonial staple. End panels on the peninsula face the family room and are seen the most, so their finish deserves the most care.',
        },
        {
          title: 'The galley in a 1950s cape',
          text: 'Narrow, with cabinets close together. Masking and ventilation matter more, and doors may be painted in a different order to keep the room usable.',
        },
        {
          title: 'The split-level kitchen with a pass-through',
          text: 'Cabinets visible from the dining room get seen in two lights. Sheen choice becomes important.',
        },
        {
          title: 'The pantry or built-in hutch',
          text: 'Older houses often have built-in cupboards that are not part of the main run. Include them in the estimate, or they will look mismatched.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Check Before You Hire for Cabinet Work in Acton',
      items: [
        'Are the cabinet boxes sound, with no swollen particleboard near the sink?',
        'Do you want to keep the current layout, or is storage the real problem?',
        'Will drawer boxes and the insides of the cabinets be addressed, or only the fronts?',
        'Is the finish sprayed, brushed or rolled, and what coatings are proposed?',
        'How long is the cure time before doors are rehung and used?',
        'Is hardware being reused, replaced or relocated?',
        'If the house predates 1978, how will sanding dust be contained?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Kitchen Work Around an Acton Household',
      items: [
        {
          title: 'Before the Acton in-laws arrive in November',
          text: 'Cabinet work disrupts a kitchen for a while. Plan to finish well before guests arrive, with room for the finish to cure.',
        },
        {
          title: 'Sticky August weeks and curing',
          text: 'High humidity slows drying and curing. Ask how it is managed in the shop or on site.',
        },
        {
          title: 'Dry heated air in January',
          text: 'Dry heated air helps curing, though extreme cold in a garage workspace can interfere.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my oak cabinets from the 1980s be painted smooth?',
      a: 'Yes, but oak grain shows through unless it is filled first. A grain-filling step and sanding take time. If you prefer the texture, the grain can be left visible and still look intentional.',
    },
    {
      q: 'Is refinishing cabinets worth it compared with new ones?',
      a: 'When the boxes are solid and the layout works, refinishing usually costs far less than replacement and creates less disruption. If the boxes are water-damaged or the layout is a problem, replacement may make more sense.',
    },
    {
      q: 'When can my family use the kitchen normally again after the doors are rehung?',
      a: 'Coatings feel dry well before they are hard. Ask the painter about the full cure time and how gently to treat the doors early on. Heavy use too early can mark the finish.',
    },
    {
      q: 'Will my kitchen smell during refinishing?',
      a: 'Some coatings have an odor while curing. Ventilation, fans and the type of product make a difference, so ask what is being used and how the house will be aired out.',
    },
    {
      q: 'Can you change the cabinet hardware at the same time?',
      a: 'Yes, and it is best done before the final coats. Old holes are filled and new ones drilled while doors are off, which keeps the finish clean around the hardware.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper comparison of cost, disruption and results.',
    },
    {
      label: 'Interior painting in Acton',
      href: '/acton/interior-painting',
      note: 'Walls and trim around the kitchen, painted to match the new finish.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'Nearby town with a similar mix of 1960s capes and later colonials.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your kitchen and include photos in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'acton/commercial-painting',
  title: 'Commercial Painting in Acton, MA: Offices & Retail',
  description:
    'Commercial painting in Acton MA: village-center shops, Route 2 and Route 27 offices, medical suites and after-hours scheduling in occupied buildings.',
  h1: 'Commercial Painting for Acton Businesses',
  lede:
    'Offices, storefronts, medical suites and multi-tenant buildings painted around your hours, not through them.',
  intro: [
    'Acton is a commuter town with its own business pockets: small shops and services in Acton Centre, West Acton and South Acton, office buildings and plazas along Route 2, Route 27 and Route 111, and the area around the South Acton commuter rail station. Those properties share one problem: they are occupied while the paint goes on.',
    'A commercial repaint here is less about the color than about the schedule. Customers, tenants and staff keep coming, deliveries keep arriving, and the work has to fit around all of it. This page covers the building types in town, how occupied-space painting is planned, what finishes suit high-traffic areas and what to ask a contractor before signing.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scoping an Acton Commercial Job Before Anyone Picks a Color',
      intro: 'A clear scope prevents change orders later.',
      items: [
        'Which spaces must stay open, and during which hours?',
        'Who controls access, keys and alarm codes after hours?',
        'Are there areas where noise, odor or dust cannot happen during business hours?',
        'Which surfaces are included: walls, ceilings, doors, frames, exposed ductwork?',
        'Does the lease require landlord approval for color or sheen?',
        'Where will materials be stored overnight, and who is responsible for cleanup?',
        'Is any part of the building older, with trim or doors that may need lead-safe handling?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Village Storefronts and Route 2 Office Parks Need Different Plans',
      paragraphs: [
        'A storefront in one of Acton’s village centers usually has a short working window: after closing and before opening, or a day set aside. The interior is small, the exterior faces the street and any scaffolding or lifts have to share space with sidewalks. Plan the whole project around those limits.',
        'An office building along Route 2 or Route 27 is a different animal. It may have a shared lobby, long corridors and multiple tenants with different hours. Painting often moves floor by floor or suite by suite, with common areas done overnight or on weekends.',
        'Medical and professional suites add another layer. Patients may arrive early, odor tolerance is low and surfaces must be easy to wipe. Low-odor coatings and clear signage during the work are common requests.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Phasing Paint Through an Occupied Building',
      steps: [
        {
          title: 'Walk the site with the manager',
          desc: 'Mark off-limits spaces, access routes, utility rooms and any areas with sensitive equipment.',
        },
        {
          title: 'Divide the building into zones',
          desc: 'Each zone gets its own day or night, so only one part of the building is disrupted at a time.',
        },
        {
          title: 'Prep after hours',
          desc: 'Sanding, patching and masking happen when the space is empty, so dust is cleaned before staff return.',
        },
        {
          title: 'Coat and ventilate',
          desc: 'Low-odor products and fans help the space reopen the next morning.',
        },
        {
          title: 'Punch list and sign-off',
          desc: 'A walk-through with the manager catches touch-ups before the crew leaves the zone.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Acton and What They Ask For',
      items: [
        {
          title: 'Village-center retail',
          text: 'Storefronts and small service shops. Quick turnarounds, clean lines at the window trim and a finish that holds up to door traffic.',
        },
        {
          title: 'Route 2 and Route 27 office buildings',
          text: 'Corridors, lobbies and suites in buildings with multiple tenants. Scheduling and coordination are the main tasks.',
        },
        {
          title: 'Clinic and dental-style suites',
          text: 'Wipeable finishes, low odor and tight scheduling around appointments.',
        },
        {
          title: 'Warehouse and light-industrial space',
          text: 'Larger areas, higher ceilings and surfaces such as block and metal that need specific primers.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Finishes for High-Traffic Commercial Areas',
      columns: ['Area', 'Finish to discuss', 'Why', 'Trade-off'],
      rows: [
        [
          'Lobbies and corridors',
          'Scrubbable eggshell or satin',
          'Hands and luggage mark walls quickly',
          'Higher sheen shows wall flaws',
        ],
        [
          'Restrooms',
          'Moisture-resistant semi-gloss or satin',
          'Humidity and cleaning chemicals',
          'Needs good prep to bond',
        ],
        [
          'Offices and conference rooms',
          'Matte or eggshell',
          'Hides imperfections and reduces glare',
          'Less washable',
        ],
        [
          'Metal doors and frames',
          'Direct-to-metal or primed semi-gloss',
          'Heavy use and scuffs',
          'Rust must be treated first',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'When the Federal Lead Rule Reaches a Commercial Property',
      intro:
        'Most offices are outside the rule, but not every property that looks commercial is. The page below explains the line.',
      permit: EPA_COM,
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Rhythms for Acton Business Painting',
      items: [
        {
          title: 'The quiet weeks of late August',
          text: 'Many offices and schools are quieter, which can make scheduling easier for larger jobs.',
        },
        {
          title: 'The December retail crunch',
          text: 'Retail and service businesses are busiest. Avoid this window for storefront work unless the project is small.',
        },
        {
          title: 'Post-holiday quiet for Acton offices',
          text: 'Retail slows after the holidays, and interiors can be painted while the weather outside is unfriendly.',
        },
        {
          title: 'Storefront facades in spring and fall',
          text: 'Storefront exteriors follow the same weather rules as homes: dry, moderate days in spring and fall.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can an Acton office be painted without closing for a day?',
      a: 'Often yes, with work phased by zone and done after hours. The plan depends on layout and tenants. Ask the contractor to describe which areas will be unavailable and when.',
    },
    {
      q: 'What paint is best for a medical office in Acton?',
      a: 'Look for low-odor, wipeable finishes in treatment rooms, hallways and waiting areas. Ask what products are proposed and how the space will be ventilated before patients return.',
    },
    {
      q: 'Do I need landlord approval to repaint my leased space on Route 27?',
      a: 'Many leases require approval for color, sheen or exterior changes, and some require restoring original colors at move-out. Read the lease first, and get approval in writing before ordering paint.',
    },
    {
      q: 'How is a multi-tenant building painted without disturbing everyone?',
      a: 'It is usually done in phases by floor or suite, with common areas handled overnight or on weekends. Clear communication to tenants about dates and odors helps.',
    },
    {
      q: 'Does the lead paint rule apply to my commercial building in Acton?',
      a: 'EPA’s rule is aimed at homes, childcare facilities and preschools built before 1978. Pure offices and shops are generally outside it, but a building with apartments or a childcare space may not be. Ask early.',
    },
    {
      q: 'Can storefront exterior painting happen while the shop is open?',
      a: 'Often yes, with attention to sidewalk access and customer entry. The work is weather-dependent, so schedules need some flexibility.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for scope, schedule and finishes.',
    },
    {
      label: 'Exterior painting in Acton',
      href: '/acton/exterior-painting',
      note: 'For storefront and building exteriors that face the weather.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A larger commercial market close to Route 495 and Route 20.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building, hours and schedule limits on the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const actonHub: LocalPage = {
  key: 'acton',
  title: 'Painting Contractor in Acton, MA: Home & Business',
  description:
    'Painting in Acton MA: how the town’s till soil, tree cover and 1970s housing shape interior, exterior, cabinet and commercial work. Free estimate form.',
  h1: 'Painting in Acton, Massachusetts',
  lede:
    'A town guide for homeowners and business owners: what the ground, the housing eras and the weather mean for your painting project.',
  intro: [
    'Acton sits in Middlesex County with its main village centers at Acton Centre, West Acton and South Acton, plus East Acton, North Acton and the Nagog Woods area near the pond. Route 2, Route 27, Route 111 and Great Road connect them. Painting here is shaped by three things: a housing stock concentrated in the 1970s to 1990s, glacial till that keeps ground and walls damp, and the New England cycle of freeze, thaw and humidity.',
    'This page is an overview. It explains how the town’s houses and ground affect painting decisions, then points to the four service pages that go deeper: interior, exterior, cabinet refinishing and commercial work.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Acton’s Housing Mix Means for a Paint Project',
      paragraphs: [
        'About 63% of Acton’s homes are single-family detached, and the median house dates to around 1971. A third of the housing went up between 1940 and 1969, about 17% since 2000 and roughly 8% before 1939. That spread explains why two Acton neighbors can need very different things from a painter.',
        'The 1970s colonial wants careful drywall prep, a plan for tall halls and decisions about vinyl or cedar. The 1950s cape or ranch may have older trim paint and the federal lead question. The farmhouse near a village center has plaster, wood clapboard and possibly local historic-district review.',
        'A good estimate in town starts with identifying which of these houses you have. Everything else follows from that.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Four Acton Angles',
      intro: 'Each service has its own page. Here is the short version.',
      items: [
        {
          title: 'Interior: rooms and stairs',
          text: 'Foyers, stairwells and basement walls on till ground set the work. See the interior page for lead-safe prep and sheen choices.',
        },
        {
          title: 'Exterior: shade and moisture',
          text: 'North walls and wooded lots stay wet. The exterior page covers siding types and weather windows.',
        },
        {
          title: 'Cabinets: 1980s oak kitchens',
          text: 'Many Acton kitchens have solid boxes with tired finishes. The cabinet page compares refinishing, refacing and replacement.',
        },
        {
          title: 'Commercial: occupied spaces',
          text: 'Village shops, Route 2 offices and medical suites. The commercial page covers scheduling and finishes.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Acton Painting Service Fits Which Problem',
      columns: ['Your situation', 'Start here', 'Main question', 'Read next'],
      rows: [
        [
          'Walls look dingy after years of family use',
          'Interior painting',
          'Is the house older than 1978?',
          'Lead paint guide',
        ],
        [
          'Paint is peeling on the north side',
          'Exterior painting',
          'Where is the moisture coming from?',
          'Exterior weather guide',
        ],
        [
          'Kitchen layout is fine but finish is worn',
          'Cabinet refinishing',
          'Are the boxes still solid?',
          'Cabinet comparison article',
        ],
        [
          'A shop or office needs refreshing',
          'Commercial painting',
          'Can work happen after hours?',
          'Commercial tips article',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Rule Every Pre-1978 Acton Owner Should Know',
      intro:
        'With so much of town built before the federal cutoff, this is the most common regulatory question on a painting project.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Acton’s Painting Calendar in Brief',
      items: [
        {
          title: 'Mud-season thaw in March and April',
          text: 'Good for inspection and booking. Exterior work follows once walls have dried.',
        },
        {
          title: 'July humidity on shaded lots',
          text: 'Main exterior season, with humidity as the caveat. Interiors work year-round.',
        },
        {
          title: 'Leaf-turn weeks in late September',
          text: 'Often the best exterior finish quality, before nights turn cold.',
        },
        {
          title: 'Snow-plow months for indoor jobs',
          text: 'Interior work, cabinets and planning. Exterior painting generally waits.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Question to Estimate for an Acton Property',
      steps: [
        {
          title: 'Describe the house or building',
          desc: 'Age, siding, rooms and what is bothering you. Photos help.',
        },
        {
          title: 'Submit the online estimate form',
          desc: 'The site works by written form and chat, so your details arrive in writing and can be compared later.',
        },
        {
          title: 'Compare scope, not just totals',
          desc: 'Look at prep, primer, coats and cleanup in each proposal.',
        },
        {
          title: 'Confirm the schedule and the details',
          desc: 'Dates, protection of floors and furniture and the lead-safe plan, if relevant, should be in writing.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Local Questions Worth Asking Any Acton Painter',
      intro: 'Bring these to every estimate visit. The answers show how closely a contractor has looked at your property rather than at a generic house.',
      items: [
        'Is my house older than 1978, and what does that change?',
        'Where is moisture likely to be an issue on my lot?',
        'Is any part of my property in one of the town’s local historic districts?',
        'How will you work around my family or my business hours?',
        'What surfaces and coats are in the estimate, itemized?',
        'What happens if rot or damage turns up during prep?',
        'Who is responsible for protecting landscaping, the driveway and the garage contents?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Neighboring Towns and Where Acton Differs',
      paragraphs: [
        'Acton borders towns with similar suburban housing, and owners here sometimes compare notes with friends in Sudbury or Marlborough. The differences that matter for paint are mostly local: how much of your lot is shaded, whether the house sits on dense till or sandier ground near a brook, and whether the building belongs to the 1970s subdivision wave or to an older village street.',
        'If you are weighing a project, the service pages above go deeper on each question. The Sudbury and Marlborough pages are worth a look if you want to see how the same services change a few miles away.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What should an Acton homeowner know before hiring a painter?',
      a: 'Know your house’s age, what the surfaces are made of and where moisture shows up. Those three answers shape the prep, the products and the schedule more than the color does.',
    },
    {
      q: 'Is Acton’s soil really a problem for paint?',
      a: 'Indirectly. Glacial till holds water, so foundations, lower siding and basement walls tend to stay damp. Paint fails where moisture keeps pushing from behind, so finding the source matters.',
    },
    {
      q: 'How do I request an estimate for a project in Acton?',
      a: 'Use the free estimate form on this site. Include the type of work, the age of the building and any photos. The site works by written form and chat.',
    },
    {
      q: 'Which villages in Acton have historic-district rules?',
      a: 'The town has local historic districts in some village areas. Ask the town directly whether your address is inside one, and whether exterior color changes need review.',
    },
    {
      q: 'Can painting be done year-round in Acton?',
      a: 'Interior painting and cabinet work can happen in any season. Exterior work depends on dry, moderate weather, so spring and early fall are the practical windows.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Acton',
      href: '/acton/interior-painting',
      note: 'Rooms, trim and lead-safe prep for Acton houses.',
    },
    {
      label: 'Exterior painting in Acton',
      href: '/acton/exterior-painting',
      note: 'Siding, shade and moisture on wooded lots.',
    },
    {
      label: 'Cabinet refinishing in Acton',
      href: '/acton/cabinet-refinishing',
      note: 'Oak-era kitchens and refinishing choices.',
    },
    {
      label: 'Commercial painting in Acton',
      href: '/acton/commercial-painting',
      note: 'Village shops, offices and occupied-space scheduling.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

export const actonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
