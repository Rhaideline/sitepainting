import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * QUINCY, MA.
 *
 * Sources opened for this file:
 *  - Wikipedia, Quincy, Massachusetts: Norfolk County seat of population (101,636 in 2020), settled 1625,
 *    town 1792, city 1888, granite quarrying and the Granite Railway (1826), Fore River Shipyard,
 *    Old Colony Railroad (1845), Bellevue Land Co. (1870), population up over 50% in the 1920s,
 *    named areas Wollaston, Merrymount, Squantum (Dennison Field), Moswetuset Hummock.
 *  - Search summaries citing Point2Homes and NeighborhoodScout: Wollaston median construction year
 *    1952 with about 51.5% of homes built before the 1940s; citywide about 29% built 1970-1999,
 *    about 21% 1940-1969, about 13% 2000 or later.
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead/renovation-repair-and-painting-program),
 *    opened directly.
 * Not verified, so left out: local historic district paint rules, coastal flood-zone rules, per-street data.
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA says the RRP Rule applies to anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978.',
    'Those firms must be certified and their workers trained in lead-safe work practices, and EPA states this includes all firms, even sole proprietorships.',
    'In general the rule does not cover homeowners working on their own pre-1978 home, but it does apply if you rent all or part of the home or buy, renovate and sell for profit.',
    'EPA lists Massachusetts among the states it has authorized to run their own program, so ask any painter which credential they hold for work here.',
  ],
};

const LEAD_RENTERS: PermitFact = {
  authority: 'U.S. EPA RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov RRP page',
  rules: [
    'EPA says that if you rent a pre-1978 home, your landlord or property management company must follow the RRP Rule when work disturbs paint.',
    'Property management companies that perform or offer paint-disturbing work in pre-1978 residential buildings must become lead-safe certified firms.',
    'The same page covers childcare facilities in older buildings: renovations there may only be done by lead-safe certified renovation firms.',
    'Massachusetts is one of the states authorized to run its own version, so the state credential is the one to ask about.',
  ],
};

const LEAD_EXT: PermitFact = {
  authority: 'U.S. EPA RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov RRP page',
  rules: [
    'EPA explains that a project in a pre-1978 building with lead-based paint can easily create dangerous lead dust, and scraping an old exterior is exactly that kind of project.',
    'The rule asks paid contractors to be certified and to train their workers in lead-safe work practices; EPA says this reaches every firm, sole proprietorships included.',
    'A homeowner painting their own pre-1978 house is generally outside the rule, but a landlord repainting a rental building is not.',
    'Massachusetts runs its own EPA-authorized program, so a painter should be able to name the state credential they hold.',
  ],
};

const LEAD_HUB: PermitFact = {
  authority: 'U.S. EPA RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov RRP page',
  rules: [
    'Approximately three-quarters of U.S. homes built before 1978 still contain some lead-based paint, according to EPA, and the danger comes mostly when that paint deteriorates or is disturbed.',
    'Because of that, EPA expects paid painting work in housing and child-occupied buildings from before 1978 to be done by certified firms using lead-safe methods.',
    'EPA recommends that homeowners planning a project in a pre-1978 home hire a lead-safe certified contractor.',
    'Massachusetts is on EPA’s list of states with their own authorized programs.',
  ],
};

export const quincyProfile: CityProfile = {
  slug: 'quincy',
  county: 'Norfolk County',
  zips: ['02169', '02170', '02171', '02269'],
  areas: [
    'Quincy Center',
    'Wollaston',
    'North Quincy',
    'Merrymount',
    'Squantum',
    'Houghs Neck',
    'Adams Shore',
    'West Quincy',
    'South Quincy',
  ],
  housing:
    'Quincy is the largest city in Norfolk County, with 101,636 residents in 2020. Housing is mixed by era. Wollaston has a median construction year around 1952, with about half of its homes built before the 1940s. Citywide, the biggest block, about 29%, went up between 1970 and 1999, about 21% between 1940 and 1969, and about 13% in 2000 or later. The Old Colony Railroad (1845) and the Bellevue Land Co. (1870) opened the northern part of the city to suburban building, and the population grew by more than half during the 1920s, which is why so many streets are lined with houses from that decade.',
  ground:
    'Quincy faces Quincy Bay and Boston Harbor, and the Neponset River forms its northern edge. The shoreline neighborhoods, Squantum, Houghs Neck and Adams Shore among them, sit on necks and low land open to wind, spray and sun. Inland, the city rises over granite: quarrying shaped the city for more than a century and the Granite Railway of 1826 hauled stone from a Quincy quarry to the Neponset. For paint, the practical effect is salt and wind on the water side, and ordinary New England freeze and thaw everywhere.',
  landmarks: [
    'Quincy Bay and Boston Harbor shoreline',
    'Neponset River',
    'Granite Railway (1826), the first commercial railroad in the United States',
    'Fore River Shipyard and the United States Naval Shipbuilding Museum',
    'Dennison Field, Squantum',
    'Moswetuset Hummock, Squantum',
    'Birthplaces of John Adams and John Quincy Adams',
  ],
  roads: ['Interstate 93', 'Route 3A'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'quincy/interior-painting',
  title: 'Interior Painting in Quincy, MA: Older Homes First',
  description:
    'Interior painting for Quincy MA homes, from Wollaston capes and 1920s two-families to newer condos. Lead-safe prep and plaster repair planning.',
  h1: 'Interior Painting for Quincy Homes and Condos',
  lede:
    'Room-by-room painting that starts with what is actually on your walls: plaster, old oil-based trim and layers of 70 years of repainting.',
  intro: [
    'Quincy is a city of different eras layered side by side. In Wollaston the median house dates to about 1952 and roughly half the homes there were built before the 1940s. The citywide count shows another large block from 1970 to 1999, a fifth from 1940 to 1969, and about 13% from 2000 on. A painter working inside Quincy can be in a prewar house with plaster walls on Monday and a newer condo with drywall on Tuesday, and the preparation is not the same.',
    'This page is about the inside of those homes: what lies under the paint, which rooms take the most wear, how trim differs by era, and what to ask before anyone opens a can. If you request a free estimate through the form on this site, the more of this you can describe, the more useful the visit will be.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Walls Before Choosing a Color',
      paragraphs: [
        'A house that grew up in the 1920s boom, when Quincy’s population jumped by more than half, usually has plaster over wood lath. Plaster rarely fails all at once. It shows hairline cracks over doorways, soft spots where a ceiling once leaked, and bumps where an old patch was skimmed and never primed. Those spots tell a painter what to do first, and the color comes later.',
        'Houses from the postwar decades often have a mix: original plaster in the main rooms and drywall where a kitchen or bath was updated. The seam between the two materials shows through flat paint under raking light from a window. A good prep plan treats them as different surfaces, with the right filler and primer for each.',
        'Newer condos and townhouses built since 2000 are generally drywall throughout, which is simpler, but they bring a different problem: builder-grade flat paint that scuffs when you wipe it. Re-coating with a washable finish in hallways and kitchens changes how the unit lives day to day.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots in a Quincy Interior',
      intro: 'These come up again and again in a city of older, closely built housing.',
      items: [
        {
          title: 'Radiator-wall peeling',
          text: 'Steam and hot-water radiators in older Quincy houses bake the paint behind and above them. It chalks, then flakes. Cleaning, scraping and a heat-tolerant coating hold better than another coat on top.',
        },
        {
          title: 'Bathroom ceilings in two-families',
          text: 'A shared stack or a small fan that vents into the attic leaves ceiling paint blistering above the tub. The fan comes before the paint.',
        },
        {
          title: 'Stairwell scuffs',
          text: 'Three-story stairwells in multi-family houses take furniture, groceries and strollers. Semi-gloss or satin on the lower wall holds up where flat does not.',
        },
        {
          title: 'Window sills near the water',
          text: 'In the shoreline neighborhoods, damp air lingers on single-pane sills and stained wood. The old paint may be sound underneath, and the fix is dry, clean, primed wood rather than just a fresh topcoat.',
        },
        {
          title: 'Wallpaper under the paint',
          text: 'Painted-over wallpaper from a previous owner is common in prewar houses. Removing it takes time, and painting over it can show seams for years.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rooms and the Federal Lead Rule',
      intro:
        'With so many Quincy homes built before 1978, this is not a rare edge case. It is the normal case for large parts of the city.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Painted, in the Order It Should Happen',
      intro: 'A sequence that works for a bedroom, and scales up to a whole floor.',
      steps: [
        {
          title: 'Walk it with the light off',
          desc: 'Use a flashlight held low across the wall. Every dent, patch and crack shows. Mark them with tape so none is skipped.',
        },
        {
          title: 'Move, cover and mask',
          desc: 'Furniture to the middle, floors covered, outlet plates off, hardware masked or removed. In occupied homes, the room you sleep in is the last one touched, not the first.',
        },
        {
          title: 'Clean, scrape, sand, fill',
          desc: 'Grease on kitchen walls and dust on ceilings prevent adhesion. Loose paint is scraped, edges are feathered and cracks are filled. In older homes this step is done lead-safe.',
        },
        {
          title: 'Spot-prime what you repaired',
          desc: 'Patches soak up paint differently than the wall around them. Priming them keeps a dull halo from showing through the finish coat.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Paint falls downward, so ceilings go first, then walls, then doors, casings and baseboards. Trim last means a clean line and no drips on finished work.',
        },
        {
          title: 'Walk it again in daylight',
          desc: 'Touch-ups are easiest before the tape comes off and the furniture goes back. A final walk with you catches anything missed.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Trim and Wall Finishes for Different Quincy Rooms',
      intro: 'Sheen is a practical choice more than a style one.',
      columns: ['Room', 'Walls', 'Trim and doors', 'Why it fits'],
      rows: [
        [
          'Living and dining rooms in prewar houses',
          'Matte or eggshell, which hides plaster waviness',
          'Satin or semi-gloss',
          'Lower sheen on uneven plaster reads smoother; a little shine on trim defines the profile.',
        ],
        [
          'Kitchens and baths',
          'Satin, scrubbable',
          'Semi-gloss',
          'Moisture and cleaning need a tougher film.',
        ],
        [
          'Bedrooms and offices',
          'Matte or eggshell',
          'Satin',
          'Restful, easy to touch up.',
        ],
        [
          'Stairwells and hallways',
          'Satin',
          'Semi-gloss',
          'Constant contact marks. Wipe-clean beats pretty.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Inside Work Around a Quincy Year',
      intro: 'Interior painting is less weather-dependent than exterior, but not weather-free.',
      items: [
        {
          title: 'Heated rooms in the cold months',
          text: 'Heated houses are dry, so paint cures steadily. Windows stay closed, though, so ask about low-odor products if you are home.',
        },
        {
          title: 'Damp March walls',
          text: 'Wet weather can leave basement and shoreline-side walls damp. Check for moisture before painting any room that smelled musty in March.',
        },
        {
          title: 'Humid days near the bay',
          text: 'Open windows speed drying, but humidity near the bay can slow it. Plan on extra time between coats on humid days.',
        },
        {
          title: 'Guest-season refresh',
          text: 'A popular time to refresh before the holidays. Book early if you need rooms done before guests arrive.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Any Painter Who Walks Through Your Quincy House',
      items: [
        'Was the house built before 1978, and how will the crew handle the paint they disturb?',
        'Which surfaces are plaster and which are drywall, and how will each be prepared?',
        'Will you prime the repaired spots, and with what?',
        'How will you protect floors, stairs and furniture in the rooms being worked on?',
        'Which sheen do you recommend for each room, and why?',
        'If you find rot or a leak behind a wall, what happens to the schedule?',
        'How will you handle a two-family where a neighbor shares a stairwell?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Wollaston house has plaster walls with hairline cracks. Should I skim coat them?',
      a: 'It depends on whether the cracks are stable. Hairline cracks that have not moved in years can be filled and primed. Cracks that reopen every winter point to movement in the framing and may keep returning. Skim coating a whole room gives a smooth result but is a bigger job, and a painter should explain which approach fits yours.',
    },
    {
      q: 'Do I need a lead-safe painter for a 1950s Quincy ranch?',
      a: 'Any home built before 1978 can have lead-based paint. EPA’s RRP Rule applies to paid work that disturbs painted surfaces in those homes, so a 1950s ranch is covered. Ask the painter what certification they hold and how they contain dust.',
    },
    {
      q: 'Can you paint one floor of a Quincy triple-decker without disturbing the others?',
      a: 'Usually yes, with planning. Work is limited to your unit, shared stairwells are covered, and noisy prep is scheduled for reasonable hours. Dust is the real concern, so containment and cleanup matter more than the paint itself.',
    },
    {
      q: 'Why does the paint above my radiator keep peeling?',
      a: 'Constant heat dries and ages the film faster than on the rest of the wall, and moisture from the radiator’s dripping valve can add to it. Scraping back to sound paint, priming and using a durable coating helps. If the valve leaks, fix that first.',
    },
    {
      q: 'How do I pick a color for a dark Quincy hallway with no windows?',
      a: 'Test samples on the wall and look at them at several times of day under your actual bulbs. In windowless spaces the lighting does most of the work, so a light warm color with a washable finish usually behaves better than a deep shade that needs constant touch-ups.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Quincy',
      href: '/quincy/exterior-painting',
      note: 'The outside half of the same house: bay exposure, siding and season windows.',
    },
    {
      label: 'Cabinet refinishing in Quincy',
      href: '/quincy/cabinet-refinishing',
      note: 'If the kitchen is the room you are repainting, the cabinets are the bigger decision.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in Braintree',
      href: '/braintree/interior-painting',
      note: 'The next town south, with its own mix of housing eras.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your rooms and what is on the walls.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'quincy/exterior-painting',
  title: 'Exterior Painting in Quincy MA: Bay Air & Siding',
  description:
    'Exterior painting for Quincy MA houses near Quincy Bay and inland. Salt and wind exposure, wood and vinyl siding, scraping, priming and season windows.',
  h1: 'Exterior House Painting in Quincy, Massachusetts',
  lede:
    'Paint planned around where your house sits: on a bay-facing neck, in a dense neighborhood or up on the granite hills.',
  intro: [
    'Quincy faces Quincy Bay and Boston Harbor, with the Neponset River along its north edge. A house in Squantum, Houghs Neck or Adams Shore lives in a very different climate from one up in West Quincy, even though they are in the same city. The shoreline areas sit on necks and low land open to wind and spray. Salt in the air, constant moisture and strong sun on the water side speed up wear on paint, caulk and bare wood.',
    'Further inland the issue is less about salt and more about the cycle every New England house goes through: sun, rain, freeze, thaw. This page covers how those conditions affect an exterior repaint, what to expect on common siding types, and when the season actually allows good work.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Quincy’s Painting Season, Month by Month',
      intro: 'Exterior coatings need dry surfaces and mild temperatures. The bay adds a few wrinkles.',
      items: [
        {
          title: 'Early spring on wet wood',
          text: 'Surfaces are drying from winter. Wood that still holds moisture traps it under fresh paint, so a good painter checks before starting.',
        },
        {
          title: 'The late-spring sweet spot',
          text: 'Often the best window: mild days, lower humidity than midsummer and long daylight. Popular, so booking early helps.',
        },
        {
          title: 'Midsummer fog and glare',
          text: 'Warm and humid near the water. Morning fog can leave surfaces damp longer, and direct sun on a south wall can dry paint too fast. Painters follow the shade around the house.',
        },
        {
          title: 'Dew-limited autumn days',
          text: 'Another strong window. Cool nights bring dew, so the schedule starts later in the morning and ends earlier in the afternoon.',
        },
        {
          title: 'Estimating months',
          text: 'Mostly planning and estimating. Most exterior paint needs temperatures above a minimum on the label, and cold, damp days rarely meet it.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Salt Air and Spray Actually Do to Paint',
      paragraphs: [
        'Salt does not eat paint directly. It draws and holds moisture on a surface, and that moisture works under weak spots in the film. You see it first at horizontal surfaces and joints: window sills, the bottom edge of clapboards, trim ends, porch rails and deck boards. Metal railings and fasteners rust, and the rust stains drip onto siding below.',
        'In Squantum, Houghs Neck and Adams Shore, where houses sit close to the water, a rinse of the siding in spring removes salt film before it builds up. Before painting, a thorough wash matters more here than inland, because paint applied over a salty residue does not bond as it should.',
        'The practical rule is to give the bay side of the house the most attention. It usually fails first, and a house often needs more careful prep on the water-facing walls than on the sheltered ones.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Quincy Houses',
      intro: 'What the surface is made of decides what the prep looks like.',
      columns: ['Siding', 'Common on', 'Prep that matters', 'Watch for'],
      rows: [
        [
          'Painted wood clapboard',
          'Prewar capes, colonials and two-families',
          'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints',
          'Peeling at the bottom courses, soft wood near gutters',
        ],
        [
          'Wood shingles',
          'Older houses and some shoreline cottages',
          'Wash, let dry thoroughly, brush or spray stain or paint into the texture',
          'Moss and mildew on the shaded side',
        ],
        [
          'Aluminum or vinyl',
          'Houses re-sided in past decades',
          'Wash, check for chalking, use a coating made for the material',
          'Fading, and color choices that run darker than the siding can tolerate',
        ],
        [
          'Fiber cement',
          'Newer construction and recent replacements',
          'Clean, prime cut edges, use a quality acrylic',
          'Caulk failure at joints',
        ],
        [
          'Brick and stone details',
          'Foundations, steps, chimneys',
          'Usually left alone, or cleaned and sealed',
          'Efflorescence and trapped moisture if painted',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Steps Behind a Repaint That Lasts',
      intro: 'Most of the work is not painting.',
      steps: [
        {
          title: 'Inspect and mark',
          desc: 'A walk-around turns up soft wood, failed caulk, loose trim and flashing problems. Those are listed before any paint is priced or mixed.',
        },
        {
          title: 'Wash the house',
          desc: 'A low-pressure wash removes dirt, mildew and salt film. Too much pressure drives water behind the siding, so the pressure is kept gentle.',
        },
        {
          title: 'Scrape and sand, lead-safe where it applies',
          desc: 'Loose paint comes off down to a sound edge. On a pre-1978 house this follows EPA’s lead-safe rules and includes containment on the ground.',
        },
        {
          title: 'Repair what is rotted',
          desc: 'Soft trim or clapboard is replaced or patched. Painting over rot hides it for one season at most.',
        },
        {
          title: 'Prime bare spots, caulk joints',
          desc: 'Bare wood gets primer, and gaps get a flexible exterior caulk. Skipping this is the most common reason for early peeling.',
        },
        {
          title: 'Two finish coats',
          desc: 'Most exteriors need two coats on top of primer. Sheen and color are chosen for the siding and the exposure.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Old Siding and Lead: What the Federal Rule Says',
      intro:
        'Many Quincy exteriors have been repainted a dozen times. If the house predates 1978, one of those layers may contain lead.',
      permit: LEAD_EXT,
    },
    {
      kind: 'cards',
      heading: 'Where Quincy Exteriors Fail First',
      items: [
        {
          title: 'Bottom edge of clapboards',
          text: 'Splash from the ground and snow piled against the house keep these courses wet. Peeling starts here and moves upward.',
        },
        {
          title: 'South and bay-facing walls',
          text: 'Long hours of sun and wind-driven rain wear paint faster than on sheltered sides.',
        },
        {
          title: 'Window and door trim',
          text: 'Horizontal sills hold water, and failed caulk lets it in behind the casing.',
        },
        {
          title: 'Porch floors and steps',
          text: 'Foot traffic and standing water destroy ordinary wall paint. Use a floor-rated coating and make sure the boards can drain.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for an Exterior Job',
      items: [
        'Does the quote list the prep steps, or just say “paint the house”?',
        'How will rotted trim be handled, and who decides what is replaced?',
        'What happens to the shrubs and gardens along the foundation?',
        'Will the crew work in the shade or the sun, and how do they handle morning dew?',
        'If the house predates 1978, what lead-safe credentials does the firm hold?',
        'How many coats are included on top of the primer?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should a house near Quincy Bay be repainted?',
      a: 'There is no single number. Exposure, siding, color and prep quality all play in. Houses on bay-facing necks often need attention sooner than sheltered ones, so look for chalking, peeling at the bottom edges and failed caulk rather than counting years.',
    },
    {
      q: 'Is it worth washing salt off my Squantum house every spring?',
      a: 'A gentle rinse with a hose and a soft brush removes the salt film that holds moisture against the surface. It is a cheap habit that helps paint last, and it is required before repainting.',
    },
    {
      q: 'What temperature is too cold to paint outside in Massachusetts?',
      a: 'Check the label of the specific product, because minimums vary. Dew and cold nights matter as much as daytime highs, since paint needs time to dry before the surface gets damp again.',
    },
    {
      q: 'Can vinyl siding on my Quincy house be painted?',
      a: 'Yes, with the right coating and a lighter-than-original color range. Dark colors absorb heat and can warp vinyl. Wash, check the surface for chalking and use a product made for the material.',
    },
    {
      q: 'My Houghs Neck porch rail is rusting through the paint. What now?',
      a: 'Wire-brush the rust, treat bare metal with a rust-inhibiting primer and recoat. If the rail is pitted through, replacement is better than paint. Rust left under a new coat comes back quickly in salty air.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Quincy',
      href: '/quincy/interior-painting',
      note: 'Plaster, trim and lead-safe prep once the weather turns.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product choices for freeze, thaw and humidity.',
    },
    {
      label: 'Quincy painting overview',
      href: '/quincy',
      note: 'All four painting services in one place.',
    },
    {
      label: 'Exterior painting in Weymouth',
      href: '/weymouth/exterior-painting',
      note: 'Across the Fore River, with similar bay exposure.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about your siding and which side of the house takes the weather.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'quincy/cabinet-refinishing',
  title: 'Cabinet Refinishing in Quincy, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Quincy MA. Which Quincy kitchens suit refinishing, how finishes are applied, and when new cabinets make more sense.',
  h1: 'Kitchen Cabinet Refinishing in Quincy, MA',
  lede:
    'A look at the kitchens Quincy actually has, from small prewar galleys to 1980s oak, and what refinishing can and cannot fix.',
  intro: [
    'Kitchens in Quincy tend to be small. Many of the city’s homes date from the decades around the 1920s boom, when the population grew by more than half, and about a fifth of the housing went up between 1940 and 1969. Those kitchens were planned around a table and a stove, not an island, and the cabinets were often built in place from solid wood. That is good news for refinishing: solid frames and doors can take a new finish well.',
    'The other large block of Quincy housing, roughly 29%, was built from 1970 to 1999. Those kitchens often have oak or thermofoil doors and a layout that works. For both groups, the question is the same: is the box worth keeping? This page walks through how to tell, how a refinish is done, and what to ask before you commit.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Plain Comparison',
      intro: 'Three routes, three different amounts of disruption.',
      columns: ['Route', 'What changes', 'What stays', 'Best when'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Color and finish on doors, drawer fronts and frames',
          'Boxes, layout, hardware holes unless replaced',
          'The cabinets are sound and the layout works',
        ],
        [
          'Reface',
          'New door and drawer fronts, veneer on frames',
          'Boxes and layout',
          'The door style itself is the problem',
        ],
        [
          'Replace',
          'Everything, including layout and storage',
          'Nothing',
          'Boxes are damaged, or the layout does not work for you',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Older Quincy Cabinets Often Refinish Well',
      paragraphs: [
        'Built-in cabinets from the prewar and postwar decades were often made of solid pine, fir or hardwood by a carpenter on site. Solid wood sands cleanly and holds a coating well, and a door that has survived seventy years of steam and grease is usually dimensionally stable. A refinish that starts with proper cleaning and sanding can give those doors another long run.',
        'The catch is the paint already on them. Many have been painted several times, sometimes with oil-based enamel that has yellowed. On a house built before 1978, those old layers may contain lead, which matters for sanding. Ask the painter how they will contain dust and where the doors will be worked.',
        'Layout is where refinishing hits its limit. A tight galley will still be a tight galley. If the issue is not enough counter or storage, new color will not fix it, and a replacement or a modest redesign may be the better spend.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Quincy Kitchen Types and What They Need',
      items: [
        {
          title: 'Prewar galley or L-shaped kitchen',
          text: 'Solid frames, often many layers of paint, narrow footprint. Refinishing keeps the character, and a lighter color makes the room read bigger.',
        },
        {
          title: '1950s and 1960s kitchens',
          text: 'Painted wood or early laminate-faced doors. Check hinges and drawer slides, which wear before the wood does.',
        },
        {
          title: '1970s to 1990s oak kitchens',
          text: 'Honey oak with a visible grain pattern. Oak grain shows through paint unless it is filled first, so decide whether you want a smooth or a textured look.',
        },
        {
          title: 'Thermofoil or laminate doors',
          text: 'The vinyl or plastic skin can peel at edges. Painting over it is harder, and replacing the doors may be the more reliable path.',
        },
        {
          title: 'Condo and townhouse kitchens',
          text: 'Often smaller runs of builder-grade cabinets. Check your association’s rules about noise and work hours before scheduling.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Unfolds in a Working Kitchen',
      intro: 'The kitchen does not have to be empty for weeks, but it will be limited.',
      steps: [
        {
          title: 'Label and remove doors and drawers',
          desc: 'Each piece is numbered so it goes back where it came from. Hinges and pulls come off at the same time.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Years of cooking leave an invisible film near the stove. Paint will not hold over it, so cleaning comes first.',
        },
        {
          title: 'Sand and fill',
          desc: 'Existing finish is scuffed or removed, dings are filled and, on oak, the grain can be filled for a smooth surface.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'This is the step that decides whether the finish chips. Cabinets get hit, rubbed and cleaned more than walls do.',
        },
        {
          title: 'Apply the finish coats',
          desc: 'Thin, even coats with drying time between them. A hard-wearing cabinet coating, not ordinary wall paint.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors are rehung once the finish is hard enough to handle, hinges are adjusted so gaps are even and new hardware goes on.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Quincy Kitchen a Good Refinishing Candidate?',
      intro: 'Count your yes answers.',
      items: [
        'The cabinet boxes are solid, with no swelling or water damage under the sink.',
        'Doors close properly and hinges still hold screws.',
        'You like the layout and have enough storage.',
        'The doors are solid wood or good-quality MDF, not peeling thermofoil.',
        'You are fine keeping the same door profile.',
        'You can live with limited kitchen use for a stretch.',
        'The countertops and appliances are staying, so the new color has something to match.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Time of Year for Kitchen Work',
      items: [
        {
          title: 'Closed windows and cure time',
          text: 'Dry indoor air helps coatings cure. The limit is ventilation: closed windows keep fumes in, so ask about low-odor products.',
        },
        {
          title: 'Rainy-day curing',
          text: 'Humid, rainy days can slow curing in homes near the water. Run a dehumidifier if needed.',
        },
        {
          title: 'Cooking outside',
          text: 'Open windows help, and a grill outside covers cooking while the kitchen is limited. High humidity can stretch curing time.',
        },
        {
          title: 'Ahead of holiday cooking',
          text: 'A common choice ahead of holiday cooking. Leave time for the finish to harden before heavy use.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will paint hold up on cabinets in a busy Quincy family kitchen?',
      a: 'It can, if the prep and coating are right. Degreasing, sanding and a bonding primer matter more than the color. A hard-wearing cabinet enamel resists wear better than wall paint, though no finish is chip-proof.',
    },
    {
      q: 'Can honey oak cabinets from the 1980s be painted smooth?',
      a: 'Yes, but oak has an open grain that shows through paint unless it is filled first. If you like a little texture, skip the filler. If you want a smooth look, ask the painter whether grain filling is part of the job.',
    },
    {
      q: 'My Quincy cabinets were painted many times. Does that matter?',
      a: 'It does. Thick layers can fill detail and crack at the edges. On houses built before 1978 the old coats might contain lead, so sanding needs dust control. A painter may recommend stripping down to sound surface or replacing a few doors.',
    },
    {
      q: 'Should I refinish or replace the cabinets in a small galley kitchen?',
      a: 'If the boxes are sound and the layout works, refinishing is usually enough. If you want more counter space or storage, new cabinets or a redesign may be better, since refinishing does not change the footprint.',
    },
    {
      q: 'Can I keep cooking in the kitchen while the cabinets are being refinished?',
      a: 'Usually on a limited basis. Doors and drawers are worked off-site or in a protected area, but the frames are painted in place, and fresh finish needs time to harden. Plan on a microwave and a temporary setup for part of the job.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Quincy',
      href: '/quincy/interior-painting',
      note: 'The walls and trim around the kitchen, painted to go with the new cabinets.',
    },
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer guide to weighing the two options.',
    },
    {
      label: 'Cabinet refinishing in Milton',
      href: '/milton/cabinet-refinishing',
      note: 'The neighboring town to the north, with larger older kitchens.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'Sheen options explained, from matte to high gloss.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and a rough sketch of your kitchen through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'quincy/commercial-painting',
  title: 'Commercial Painting in Quincy, MA: Business Spaces',
  description:
    'Commercial painting in Quincy MA for offices, shops, restaurants and multi-unit buildings. Occupied-space scheduling, durable finishes and clear scopes.',
  h1: 'Commercial and Multi-Unit Painting in Quincy',
  lede:
    'Painting plans for working buildings: offices, storefronts, restaurants and apartment houses that cannot simply close for a week.',
  intro: [
    'Quincy is both a residential city and, as Wikipedia describes it, a suburban business hub with strong links to Boston. Its commercial building stock reflects that history: older masonry storefronts in the city’s centers, newer offices, and apartment buildings in a city of more than 100,000 people. Each building type has its own painting demands.',
    'The shared problem is time. A shop cannot lose a Saturday, an office wants quiet during the workday and a restaurant has to pass a health inspection. This page is about planning commercial painting around the building’s business, not the other way around. For a scoped estimate, use the form on this site and describe the space, its hours and any dates that cannot move.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around a Business That Keeps Running',
      paragraphs: [
        'Occupied-space painting is mostly scheduling. A retail store may be painted at night or early morning in sections, with fixtures covered and the sales floor reopened by opening time. An office can be done floor by floor or suite by suite, with the noisiest prep on weekends and low-odor paint during the week.',
        'Restaurants add moisture, grease and food safety. Walls near the kitchen need a washable, moisture-tolerant coating, and the schedule has to leave time for cure and cleanup before food service resumes.',
        'Apartment houses are different again: the work moves unit to unit, with notice to tenants and a plan for shared hallways and stairwells. A clear order of work and a single point of contact keep it moving.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types and What Each One Asks of a Coating',
      columns: ['Building', 'Main wear', 'Finish direction', 'Scheduling note'],
      rows: [
        [
          'Street-level storefront',
          'Weather on the exterior, customer contact inside',
          'Durable exterior enamel on trim and doors; scrubbable interior',
          'Work off-hours to protect sales',
        ],
        [
          'Office suite',
          'Scuffs at corridors and desks, light fading near windows',
          'Low-odor, low-VOC eggshell on walls',
          'Weekend and evening work',
        ],
        [
          'Restaurant or café',
          'Grease, steam and frequent cleaning',
          'Semi-gloss or specialty washable coatings',
          'Short closure windows with cure time',
        ],
        [
          'Multi-unit residential',
          'Stairwells and common halls',
          'Satin or semi-gloss on wear points',
          'Notice to tenants, unit-by-unit sequence',
        ],
        [
          'Medical or professional office',
          'Cleaning with disinfectants',
          'Coatings rated for frequent wipe-downs',
          'Between appointments or after hours',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Commercial Scope Gets Written Down',
      intro: 'The paperwork is part of the quality.',
      steps: [
        {
          title: 'Site walk with the decision-maker',
          desc: 'Someone who can approve scope, access and hours walks the space. Measurements, surface conditions and no-go zones are recorded.',
        },
        {
          title: 'A written scope by area',
          desc: 'Each room or elevation is listed with prep, primer, coats and sheen. Anything excluded, like ceiling tiles or fixtures, is stated.',
        },
        {
          title: 'A phased schedule',
          desc: 'Phases are matched to business hours and busy periods, with a backup date for weather or delays.',
        },
        {
          title: 'Protection plan',
          desc: 'Floors, counters, inventory and equipment are covered, with signage and barriers where the public passes through.',
        },
        {
          title: 'Walk-through and punch list',
          desc: 'A final inspection with the owner or manager lists touch-ups. Items are closed out in writing.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Commercial Painting Problems in a City Like Quincy',
      items: [
        {
          title: 'Salt and moisture near the waterfront',
          text: 'Buildings close to the bay see more moisture than inland ones. Exterior metal and wood need rust-inhibiting primers and flexible finishes.',
        },
        {
          title: 'Tenant turnover between leases',
          text: 'Landlords often need a unit refreshed fast. A repeatable scope per unit makes that possible without a new quote each time.',
        },
        {
          title: 'High-touch corridors',
          text: 'Handrails, door frames and corner edges take the most hits. A tougher sheen there saves repainting.',
        },
        {
          title: 'Older buildings with older paint',
          text: 'Pre-1978 buildings may carry lead paint, and the federal rule covers childcare facilities and rentals specifically.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Rentals, Property Managers and Childcare Spaces: Lead Rules',
      intro:
        'Commercial and mixed-use buildings in Quincy include many older structures, and some contain apartments or childcare space.',
      permit: LEAD_RENTERS,
    },
    {
      kind: 'checklist',
      heading: 'Questions for Your Facilities Manager or Landlord',
      items: [
        'What hours is the space available, and what is off-limits?',
        'Are there lease or association rules for contractor work?',
        'Does the building need a certificate of insurance on file before work starts?',
        'Which finishes are already specified in the lease or brand standards?',
        'Who will approve color samples and sign off the work?',
        'Is any part of the building a childcare facility or residential rental built before 1978?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Quincy store be painted without closing?',
      a: 'Often yes, by working in sections after hours or early morning. The store reopens with fixtures back in place. It takes planning, and some prep tasks like sanding are better done when the space is empty.',
    },
    {
      q: 'How do you handle paint odor in an occupied Quincy office?',
      a: 'Low-odor, low-VOC coatings, ventilation and scheduling noisy or smelly work for evenings and weekends. Ask for the product data sheet if odor is a concern for staff.',
    },
    {
      q: 'What finish works for a restaurant dining room?',
      a: 'Walls near the kitchen need a scrubbable, moisture-tolerant coating such as satin or semi-gloss. Dining areas away from steam can use eggshell. The right answer depends on cleaning routine and lighting.',
    },
    {
      q: 'I manage a multi-unit building in Quincy. Can you paint unit by unit?',
      a: 'That is a common way to do it. Work is sequenced by unit and hallway, tenants get advance notice and the scope per unit stays the same so each turnover is predictable.',
    },
    {
      q: 'Does a commercial exterior near the water need special paint?',
      a: 'Salt air and moisture shorten the life of ordinary coatings. Rust-inhibiting primers on metal, flexible exterior acrylics and careful caulking help. Ask what product is specified for each surface.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A broader planning guide for business owners.',
    },
    {
      label: 'Exterior painting in Quincy',
      href: '/quincy/exterior-painting',
      note: 'Weather and siding details that apply to building exteriors too.',
    },
    {
      label: 'Commercial painting in Braintree',
      href: '/braintree/commercial-painting',
      note: 'The neighboring business district to the south.',
    },
    {
      label: 'Commercial painting in Brookline',
      href: '/brookline/commercial-painting',
      note: 'A different market of small storefronts and apartment buildings.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe the space, hours and deadlines on the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const quincyPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const quincyHub: LocalPage = {
  key: 'quincy',
  title: 'Painting Contractor in Quincy, MA: Four Services',
  description:
    'Painting in Quincy, MA: interior, exterior, cabinet refinishing and commercial, planned around the city’s housing mix, harbor air and granite hills.',
  h1: 'Painting in Quincy, Massachusetts',
  lede:
    'One city, many kinds of buildings: shoreline necks, prewar streets, newer condos and working storefronts.',
  intro: [
    'Quincy is the largest city in Norfolk County, with 101,636 residents in 2020. Settled in 1625, split from Braintree in 1792 and made a city in 1888, it is known as the City of Presidents because John Adams and John Quincy Adams were born here. For a painter, the more useful history is the building history: granite quarrying, the Fore River Shipyard, the Old Colony Railroad and a boom in the 1920s that grew the population by more than half.',
    'That history left a mix of housing eras and exposures that no single approach covers. This page is a map of how painting differs across Quincy and where each of the four services fits. Request a free estimate through the form on this site when you are ready.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Quincy’s Neighborhoods and What They Mean for Paint',
      intro: 'A general guide, not a rule for any single house.',
      items: [
        {
          title: 'Wollaston',
          text: 'Median home built about 1952, roughly half before the 1940s. Plaster, old trim and many repaints are normal here.',
        },
        {
          title: 'Squantum, Houghs Neck and Adams Shore',
          text: 'Waterfront areas on necks and low land. Salt, wind and damp matter more for exterior paint here.',
        },
        {
          title: 'Quincy Center and North Quincy',
          text: 'Denser areas with a mix of older masonry buildings, apartments and storefronts.',
        },
        {
          title: 'Merrymount, West and South Quincy',
          text: 'Mostly residential, with older houses alongside newer builds. Condition varies street by street.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'How Quincy’s Housing Mix Splits Painting Work',
      paragraphs: [
        'The citywide numbers show how varied the housing is: about 29% built from 1970 to 1999, about 21% from 1940 to 1969, about 13% since 2000, and the rest before that, with a large block from the early twentieth century. In practice, that means a painter in Quincy is rarely doing the same job twice in a row.',
        'Older houses lean toward plaster, oil-based trim and lead considerations. Newer ones lean toward drywall, vinyl or fiber cement and condo association rules. Waterfront homes add salt and wind to the picture. The right plan starts with what the building is, not a one-size package.',
        'A good estimate here reflects that. It names the surfaces, the prep and the conditions rather than just the number of rooms or square feet. Ask whether the person writing it has looked at the trim, the ceilings and the weather side of the house, because those are the parts a quick online form submission cannot show. Photos from your side and a visit on theirs fill that gap, and the written scope that follows is what you compare between bidders.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Request to Finished Walls: What Happens After You Ask',
      steps: [
        {
          title: 'Send the form',
          desc: 'Describe the house, its age if you know it and what you want painted. Photos help.',
        },
        {
          title: 'Site visit',
          desc: 'Surfaces, damage and access are checked in person, and questions about access, pets and schedule come up.',
        },
        {
          title: 'Written scope',
          desc: 'Prep, products, coats and what is excluded are put in writing so you can compare estimates evenly.',
        },
        {
          title: 'Scheduling',
          desc: 'Work is lined up around weather for exteriors and around your household or business for interiors.',
        },
        {
          title: 'Walk-through',
          desc: 'You inspect the finished work with the painter and a short touch-up list is closed out.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'If Your Quincy Home Is Older Than 1978',
      intro: 'It probably is, and the rule is the same for every town in Massachusetts.',
      permit: LEAD_HUB,
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting in the City of Presidents',
      items: [
        {
          title: 'Cold-month interiors',
          text: 'Interior season. Rooms, stairwells and kitchens can be done while it is cold outside.',
        },
        {
          title: 'Salt rinse and booking',
          text: 'Wash off winter salt, check for damage and book exterior work before the busy season.',
        },
        {
          title: 'Peak exterior weeks',
          text: 'Peak exterior time, with humidity near the bay to plan around.',
        },
        {
          title: 'Second exterior window',
          text: 'A second exterior window, and a good time to prepare the house for winter.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Gather These Before You Request an Estimate',
      items: [
        'Approximate year the house was built, or whether it is older than 1978.',
        'Siding type, and which side of the house gets the most weather.',
        'Which rooms, and whether trim and ceilings are included.',
        'Photos of any peeling, cracking or water stains.',
        'Whether the property is a rental, two-family or condo with association rules.',
        'Dates that matter, such as a sale, a move or an event.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting services are available in Quincy?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local detail, and the free estimate form on this site covers all four.',
    },
    {
      q: 'Why is Quincy called the City of Presidents?',
      a: 'John Adams and his son John Quincy Adams, the second and sixth presidents, were both born in what is now Quincy. The city still reflects that history in its older neighborhoods.',
    },
    {
      q: 'Does the age of my Quincy house change how it is painted?',
      a: 'Yes. Homes built before 1978 may have lead paint, which affects prep and the rules for paid work. Prewar houses often have plaster and many layers of paint, while newer ones usually have drywall and modern siding.',
    },
    {
      q: 'Is painting different near the water in Quincy?',
      a: 'The exterior is. Salt, wind and damp wear coatings faster on neighborhoods like Squantum, Houghs Neck and Adams Shore, so washing, prep and caulking matter more.',
    },
    {
      q: 'How do I ask for an estimate for a Quincy property?',
      a: 'Fill in the online form on this site with your address area, the work you want and any photos. Everything else is worked out at the site visit.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Quincy',
      href: '/quincy/interior-painting',
      note: 'Plaster, trim and prewar rooms.',
    },
    {
      label: 'Exterior painting in Quincy',
      href: '/quincy/exterior-painting',
      note: 'Bay air, siding and season windows.',
    },
    {
      label: 'Cabinet refinishing in Quincy',
      href: '/quincy/cabinet-refinishing',
      note: 'Small kitchens and refinish-or-replace choices.',
    },
    {
      label: 'Commercial painting in Quincy',
      href: '/quincy/commercial-painting',
      note: 'Occupied-space scheduling for businesses and landlords.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The form is the way to start.',
    },
  ],
};
