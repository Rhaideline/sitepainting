import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LEXINGTON, MA.
 *
 * Sources opened for this town: Wikipedia (Lexington, Massachusetts: geography, neighborhoods,
 * Peacock Farm and the modernist communities, 1960s-70s growth along Route 128), Point2Homes and
 * Homes.com search summaries for housing age (median year built about 1965 town-wide, 1956 in
 * North Lexington), and the EPA Renovation, Repair and Painting page.
 * The town website and mass.gov refused automated access, so the Historic Districts Commission
 * is mentioned only as something to confirm with the town, never as a stated rule.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Lead-based paint was banned for use in homes in 1978, and EPA says roughly three-quarters of U.S. homes built before then still contain some.',
    'The RRP Rule requires anyone paid to disturb painted surfaces in a pre-1978 home to be certified, with their employees trained in lead-safe work practices.',
    'The rule generally does not cover homeowners working on their own pre-1978 home, but it does apply if part of the home is rented, a childcare business runs there, or the house is being flipped for profit.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so confirm current state requirements when you hire.',
  ],
};

const EPA_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA states that about three-quarters of American homes built before the 1978 federal ban still hold some lead-based paint.',
    'Old or worn lead paint on surfaces under constant friction, such as doors and window sills, can shed chips and dust that become a hazard when inhaled or swallowed.',
    'Anyone paid to disturb painted surfaces in a pre-1978 home must be certified, and EPA recommends that homeowners hire a lead-safe certified contractor.',
    'A homeowner working on their own pre-1978 house is generally outside the rule, but renting out part of it brings the rule back in.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA says any renovation, repair or painting project in a pre-1978 building that has lead-based paint can easily create dangerous lead dust.',
    'Painted surfaces that are not maintained can deteriorate, peel, chip or crack, which is when old coatings become a hazard.',
    'The RRP Rule applies to firms, including sole proprietorships, that are paid to disturb paint in housing built before 1978.',
    'Massachusetts is on EPA’s list of states authorized to run their own program, so check which requirements apply when you hire.',
  ],
};

const EPA_CAB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The RRP Rule covers work that disturbs painted surfaces in homes built before 1978, which can include sanding or scraping old coatings on trim and woodwork.',
    'Certified firms use lead-safe work practices meant to limit the dust that reaches occupants.',
    'EPA suggests homeowners planning a project in a pre-1978 home look for a contractor who is certified and trained in these practices.',
    'The rule is not aimed at homeowners doing their own work in their own pre-1978 home, though EPA still advises lead-safe do-it-yourself methods.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'In 1978 the federal government banned the sale of lead-based paint for use in homes, childcare facilities and preschools.',
    'Children can live safely in older homes while paint and surfaces are in good condition and kept clean; the risk comes when coatings break down or are disturbed.',
    'Renovators of child-occupied facilities built before 1978 must be lead-safe certified firms.',
    'EPA’s program page lists how to find a certified contractor in your area.',
  ],
};

export const lexingtonProfile: CityProfile = {
  slug: 'lexington',
  county: 'Middlesex County',
  zips: ['02420', '02421'],
  areas: [
    'Lexington Centre',
    'East Lexington (the East Village)',
    'North Lexington',
    'Meriam Hill',
    'Munroe Hill',
    'Loring Hill',
    'Belfry Hill',
    'Countryside',
    'Four Corners',
    'Marrett Square',
    'Peacock Farm',
    'Six Moon Hill',
    'Five Fields',
    'Turning Mill / Middle Ridge',
  ],
  housing:
    'Lexington mixes a colonial core with a very large mid-century suburb. Buckman Tavern (c. 1704–1710), Munroe Tavern (c. 1695) and the Hancock–Clarke House (1737) show how old the oldest wood-frame buildings are. Much of the rest grew after farms were subdivided: the town gained population in the 1960s and 1970s along the Route 128 high-tech corridor, and estimates of the median year built cluster around 1965 town-wide, with about 1956 reported for North Lexington. Peacock Farm (built 1952–1958, National Register) and the modernist neighborhoods of Six Moon Hill, Five Fields and Turning Mill / Middle Ridge add flat-roofed and post-and-beam houses with large glass and wood siding.',
  ground:
    'Lexington covers about 16.5 square miles, nearly all land, in the Route 128 belt west of Boston. Vine Brook runs through town toward Burlington and Bedford, and Great Meadow marshland sits in East Lexington. Neighborhood names such as Meriam Hill, Munroe Hill and Belfry Hill point to a rolling, hilly layout, so many houses sit on slopes with wind-exposed south and west faces. Winters bring freeze-thaw cycles and snow; summers are humid. Wooded lots and brook-side yards stay damp and shaded, which favors mildew on north-facing siding.',
  landmarks: [
    'Lexington Battle Green (Lexington Common)',
    'Buckman Tavern',
    'Munroe Tavern',
    'Hancock–Clarke House',
    'Old Belfry',
    'Minute Man National Historical Park (shared with Lincoln and Concord)',
    'Minuteman Bikeway and Depot Square',
    'Cary Memorial Library',
    'Willards Woods Conservation Area',
    'Wilson Farm',
    'Peacock Farm neighborhood (National Register)',
  ],
  roads: ['Route 128 / Interstate 95', 'Route 2', 'Massachusetts Avenue', 'Marrett Road', 'Waltham Street', 'Hartwell Avenue'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'lexington/interior-painting',
  title: 'Interior Painting in Lexington, MA | Mass Painters Pro',
  description:
    'Interior painting for Lexington, MA homes: 1950s capes, 1960s colonials, modernist post-and-beam houses and antiques. Request a free estimate online.',
  h1: 'Interior Painting for Lexington, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim in a town where a 1700s tavern-era farmhouse and a 1950s modernist house can sit a mile apart.',
  intro: [
    'Lexington has an unusually wide spread of interiors for a single suburb. Estimates of the median year built cluster around 1965, with North Lexington closer to 1956, so a large share of the rooms you would paint were plastered or board-and-skim-coated in the capes, ranches and colonials that went up when farmland became subdivisions. Around Lexington Centre and East Lexington the buildings are older, and the town still has buildings from the early 1700s.',
    'That spread decides how an interior job should be run. A 1960s colonial with flat ceilings and hollow-core doors is a different project from a Peacock Farm or Six Moon Hill house, with exposed wood, tall glass and surfaces you should not simply roll over. This page walks through what to expect for each, what to ask a painter, and how lead-safe rules fit in.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Rooms of a 1960s Lexington Colonial',
      paragraphs: [
        'The typical suburban colonial from the Route 128 boom has a center hall, a front living room, a dining room and a kitchen at the back. Walls are usually drywall or plaster over lath, ceilings are flat, and woodwork is stained or painted in decades-old builder-grade oil enamel. Painting those rooms well is mostly preparation: patching nail pops, sanding glossy trim so new paint can grip, caulking the gap between baseboard and wall, and priming the patches so they do not flash through the finish.',
        'Stairs and hallways deserve a plan. They collect the most fingerprints and scuffs, they are the hardest areas to scaffold or reach, and a stairwell with a two-story window can take as long as a bedroom. A finish with a bit more sheen on trim and stair rails, and a washable eggshell or matte on the walls, usually holds up well in a family house.',
        'Ceilings are where older Lexington houses surprise people. Some carry textured coatings from later remodels, some show water stains from a long-fixed roof leak, and some have cracks that follow joints in the framing. A stain blocker on old water marks is not optional, or the brown ring comes back through the paint within weeks.',
      ],
    },
    {
      kind: 'permit',
      heading: 'What EPA Says About Disturbing Paint in a 1960s Lexington Home',
      intro:
        'Most of Lexington’s housing was built before the 1978 lead paint ban, so this applies to a large share of interior jobs. Here is what the EPA says.',
      permit: EPA_INT,
    },
    {
      kind: 'cards',
      heading: 'Four Lexington Interior Styles and What Each One Asks of the Painter',
      intro: 'The same gallon behaves differently depending on what is underneath it.',
      items: [
        {
          title: 'Cape and ranch from the 1950s',
          text: 'Small rooms, many doors and windows, and a lot of trim relative to wall area. Trim prep takes more time than wall rolling, and layered oil paint on window sashes is the usual problem.',
        },
        {
          title: 'Center-hall colonial from the 1960s and 1970s',
          text: 'Larger rooms, a formal dining room and chair rails that may be wood or painted-over plastic. The long stairwell is the biggest single task in the house.',
        },
        {
          title: 'Modernist post-and-beam',
          text: 'Peacock Farm, Six Moon Hill, Five Fields and Turning Mill / Middle Ridge are known for modernist design. Exposed beams, wood ceilings and glass walls mean careful masking and a decision about what stays natural.',
        },
        {
          title: 'Antique near the Centre or East Village',
          text: 'Wavy plaster, uneven walls, wide-board floors and trim with many coats. Gentle sanding, patching with compatible material and slow-drying finishes give a cleaner result.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Walkthrough to Final Touch-Up in an Occupied House',
      intro: 'Most Lexington households stay at home during interior work, so sequence matters.',
      steps: [
        {
          title: 'Walk every room with the estimator',
          desc: 'Point out cracks, stains, dark colors going light and anything you want left alone. The estimate should name the rooms, the surfaces and the number of coats.',
        },
        {
          title: 'Choose colors on the wall, not on a chip',
          desc: 'Paint large samples on two walls and look at them in morning and evening light. Lexington’s many wooded lots and large windows change color more than people expect.',
        },
        {
          title: 'Protect, move and tape',
          desc: 'Floors, stairs and furniture get covered, outlets and hardware come off, and rooms are worked one or two at a time so the household has somewhere to be.',
        },
        {
          title: 'Repair, sand and prime',
          desc: 'Holes, cracks and stains are fixed before any finish coat. Bare patches and stained areas get primer, and glossy trim is scuff-sanded.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces. Trim goes last so it can be cut in cleanly against dry walls.',
        },
        {
          title: 'Walk it again with the lights on',
          desc: 'Check each room in different light, mark touch-ups with tape and agree on the list before the job is signed off.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices Room by Room',
      intro: 'Sheen changes cleanability and how much wall flaws show.',
      columns: ['Surface', 'Common choice', 'Why it fits', 'Watch out for'],
      rows: [
        ['Living and dining room walls', 'Matte or eggshell', 'Hides small wall flaws and gives a soft look.', 'Matte marks more easily near light switches and doorways.'],
        ['Kids’ rooms and hallways', 'Eggshell or satin', 'Wipes clean without looking shiny.', 'Higher sheen shows roller marks and patches.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Handles steam and splashes better.', 'Needs a clean, well-primed surface to avoid peeling.'],
        ['Trim and doors', 'Semi-gloss or satin', 'Takes cleaning and bumps from shoes and vacuums.', 'Shows every brush mark and gap if prep is skipped.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and lights.', 'Old stains need blocking primer first.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for Interior Work in Lexington',
      intro: 'Ten questions that separate a clear estimate from a vague one.',
      items: [
        'Was your house built before 1978, and does the painter explain how lead-safe practices will be applied?',
        'Does the estimate list every room, ceiling, closet and trim item by name?',
        'How many coats are planned on walls, and is primer included on patches and bare spots?',
        'Who moves furniture, and where does it go while rooms are worked?',
        'How is the stairwell handled, and does that need staging or a ladder setup?',
        'What is the plan for dust from sanding, and are floors and vents covered?',
        'Which sheen goes on which surface, and why?',
        'How will touch-ups and the final walk-through be handled?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Peacock Farm, Six Moon Hill and Other Modernist Houses',
      paragraphs: [
        'Lexington’s modernist neighborhoods are part of what makes the town’s housing stock unusual. Peacock Farm was built between 1952 and 1958 and is on the National Register, and Six Moon Hill, Five Fields and Turning Mill / Middle Ridge are known as significant modernist communities. If you own one of these houses, the first decision is not color, it is which surfaces to leave alone.',
        'Exposed wood ceilings, beams and paneling can often be cleaned or re-oiled instead of covered, and painting them is hard to undo. Large glass areas also change the sequence: they let in strong light that shows every roller mark, so wall finishes should be matte or low-sheen, and the work should be scheduled to avoid direct sun on wet paint.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Lexington house was built in 1962. Does lead paint matter for an interior repaint?',
      a: 'Possibly, yes. Lead-based paint was banned for homes in 1978, and EPA says about three-quarters of homes built before then still contain some. A paid painter disturbing paint in a pre-1978 home falls under the RRP Rule, so ask how the work is set up, how dust is contained and how the area is cleaned afterward.',
    },
    {
      q: 'Can I paint the exposed wood in a Six Moon Hill or Peacock Farm style house?',
      a: 'You can, but it is hard to reverse. Natural wood ceilings and beams are often a defining feature, and stripping paint off them later is slow and messy. Many owners clean and refinish the wood and paint only the drywall and trim. Decide before work starts, and test any change in an inconspicuous area.',
    },
    {
      q: 'How do I pick wall colors for a room with big windows and wooded views?',
      a: 'Test, do not guess. Brush large samples on two walls and look at them morning, noon and evening. Green views outside and strong daylight can cool a color, while a north-facing room can make grays look flat. Warmer undertones are a common fix in shaded rooms.',
    },
    {
      q: 'Is it realistic to stay in my house during interior painting?',
      a: 'Usually yes. Rooms are typically worked one or two at a time, with sealed doorways and floors covered, and low-odor paints reduce smell. If someone in the household has asthma or a baby is sleeping nearby, say so at the walkthrough so the plan can account for it.',
    },
    {
      q: 'How do I deal with cracks that return every winter in my plaster walls?',
      a: 'Seasonal humidity and house movement can reopen cracks along corners and over door frames. A flexible patching compound, mesh tape over larger cracks and a primer before the finish coat help, but hairline movement can return, so ask how the repair is meant to handle it.',
    },
    {
      q: 'Does a bright white ceiling make a Lexington cape look bigger?',
      a: 'Often, in low-ceilinged rooms, because flat white reflects more light and reads as taller. Wall color matters more, though: a mid-light wall paired with a clean white ceiling and trim usually works better than a stark white everywhere.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Lexington',
      href: '/lexington/exterior-painting',
      note: 'Siding, trim and exposure on Lexington lots, after the inside is finished.',
    },
    {
      label: 'Cabinet refinishing in Lexington',
      href: '/lexington/cabinet-refinishing',
      note: 'For kitchens where the walls are fine but the doors are worn.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading for pre-1978 houses.',
    },
    {
      label: 'Complete guide to interior painting in Massachusetts',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'Surface prep, sheen and color basics in plain terms.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'lexington/exterior-painting',
  title: 'Exterior House Painting in Lexington, MA',
  description:
    'Exterior painting in Lexington, MA: wood siding on hills, damp wooded lots, freeze-thaw and the right season to paint. Free estimate online.',
  h1: 'Exterior House Painting in Lexington, MA',
  lede:
    'Siding, trim and doors prepared for hilltop wind, shaded brook-side lots and a New England freeze-thaw winter.',
  intro: [
    'Lexington covers about 16.5 square miles of rolling, mostly developed land west of Boston, and its neighborhood names tell you something about the terrain: Meriam Hill, Munroe Hill, Loring Hill, Belfry Hill. Houses on those slopes take wind and sun on their exposed faces, while houses on wooded or brook-side lots, such as those near Vine Brook, stay damp and shaded. Both conditions shorten the life of exterior paint, in different ways.',
    'Add the housing mix and the job gets specific. A large share of the town was built from the 1950s through the 1970s with wood clapboard, cedar shingle and early vinyl or aluminum siding, while older houses near the Centre and the East Village have decades of paint layers on their trim. This page covers what weathers where, what prep a lasting job needs, and when in the year the work makes sense.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Lexington Weather and Terrain Wear Out a Paint Job',
      intro: 'Four patterns to look for when you walk around your own house.',
      items: [
        {
          title: 'Wind-scoured faces on hilltops',
          text: 'The south and west walls of a house on a hill get the harshest sun and driven rain. Paint there chalks, fades and cracks along grain first, usually years before the shaded sides.',
        },
        {
          title: 'Mildew on the north side and under trees',
          text: 'Wooded lots and brook-side yards stay damp. Green or black growth on north-facing siding and around downspouts needs cleaning before painting or it grows back through the new coat.',
        },
        {
          title: 'Freeze-thaw at joints and end grain',
          text: 'Water gets into open caulk lines, butt joints and the bottom edge of clapboards, freezes and pushes paint off. Peeling that starts at joints rather than mid-board usually means moisture is getting in.',
        },
        {
          title: 'Snow load at the ground line',
          text: 'Shoveled and plowed snow piles against lower courses, trim and garage doors for weeks. Those areas soak up water and need better priming and a firm seal at the bottom edge.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When to Schedule Exterior Work on a Lexington House',
      intro: 'Paint needs dry surfaces and mild temperatures, which shapes the calendar.',
      items: [
        {
          title: 'Late April through May',
          text: 'Surfaces dry out after winter and temperatures settle. A good window for inspection, washing and early projects before the summer rush.',
        },
        {
          title: 'June through mid-September',
          text: 'The main painting season. Mornings are best on sun-baked faces so paint is not flashing dry, and humid stretches are worth avoiding on shaded sides.',
        },
        {
          title: 'Late September through October',
          text: 'Often the most comfortable weather for full repaints. Watch overnight lows and morning dew, since both slow curing.',
        },
        {
          title: 'Deep-winter months',
          text: 'Too cold for most exterior coatings. Use these months for planning, color selection, and indoor work.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Lexington and How Each Takes Paint',
      intro: 'Prep and product change with the surface.',
      columns: ['Siding', 'Where you tend to see it', 'Prep that matters', 'Common problem'],
      rows: [
        ['Wood clapboard', 'Antiques, capes and colonials throughout town', 'Scrape loose paint, sand edges, replace soft boards, prime bare wood.', 'Peeling at lower edges and joints.'],
        ['Cedar shingle and wood siding', 'Contemporaries and modernist houses', 'Clean, let dry fully, use a product suited to rough texture.', 'Uneven absorption and grain checking.'],
        ['Vinyl or aluminum', '1960s–70s houses refitted later', 'Wash thoroughly, use paint made for the material and a compatible light-reflective color.', 'Dark colors can warp vinyl.'],
        ['Trim, fascia and soffits', 'Every house', 'Fix rot, caulk joints, prime bare spots.', 'Rot around window sills and under gutters.'],
        ['Doors and shutters', 'Every house', 'Sand, prime and use a durable finish.', 'Sun-bleached and chalky paint.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Thorough Exterior Prep Looks Like on Older Wood',
      intro: 'The part that decides whether the finish lasts.',
      steps: [
        {
          title: 'Wash away mildew and chalk',
          desc: 'Dirt, algae and chalky residue prevent paint from bonding. Washing and rinsing is followed by a full dry before anything else.',
        },
        {
          title: 'Scrape, sand and feather edges',
          desc: 'Loose paint is removed back to a sound edge, then sanded so the repair does not show as a ridge through the new coat.',
        },
        {
          title: 'Check for soft wood and open joints',
          desc: 'Probe sills, corner boards and the bottom course. Rotten wood is replaced or repaired with epoxy before any paint goes on.',
        },
        {
          title: 'Prime bare spots, caulk gaps',
          desc: 'Spot-prime every bare area and use flexible exterior caulk at joints. Avoid caulking the bottom edge of clapboards, which needs to breathe.',
        },
        {
          title: 'Apply finish coats in the right weather',
          desc: 'Two coats over sound prep outperform one thick coat. Dew point and surface temperature matter as much as air temperature.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work on Exteriors Built Before 1978',
      intro: 'Exterior scraping and sanding is where old lead paint is most likely to be disturbed.',
      permit: EPA_EXT,
    },
    {
      kind: 'checklist',
      heading: 'Questions for an Exterior Estimate on a Lexington Property',
      items: [
        'Is the house in one of the town’s historic districts, and has the Historic Districts Commission been asked whether a color change needs review?',
        'Was the house built before 1978, and how will paint chips and dust be contained?',
        'Does the estimate cover washing, scraping, sanding, caulking and priming as separate line items?',
        'How is rotted wood handled, and is replacement priced per board or lump sum?',
        'How many coats will go on, and what is the plan for shaded north-side walls?',
        'What happens to shrubs, gutters and the driveway during the work?',
        'What is the plan if rain or cold interrupts the schedule?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Color and Historic Districts Around the Battle Green',
      paragraphs: [
        'Lexington’s town center is built around the Battle Green, Buckman Tavern, Munroe Tavern and the Hancock–Clarke House, and the town has a Historic Districts Commission. According to its published guidelines, the commission’s review covers exterior color as well as alterations visible from a public way. Whether your address falls inside a district is something to confirm with the town before ordering paint.',
        'Outside any district, color choices still tend to follow the neighborhood. Traditional whites, creams, muted grays and deep greens suit antiques and colonials, while modernist houses are often painted in earth tones or left as natural wood. Look at the roof, brick, stone and any permanent features before choosing, since they will not change.',
        'On a street where houses are close together, a shade that looks muted on a chip can read much stronger across a whole facade. Test a patch on a shaded and a sunny wall and view it from the road.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Lexington house need exterior repainting?',
      a: 'There is no fixed number. Sun-exposed hillside faces often show wear sooner than shaded walls, and quality of prep matters more than the calendar. Look for chalking, hairline cracking, peeling at joints and bare wood, and plan the work when those signs start to appear.',
    },
    {
      q: 'Do I need approval to repaint my house a new color in Lexington?',
      a: 'It depends on where the property sits. The town’s Historic Districts Commission reviews exterior changes in its districts, and its guidelines say color is within that review. Check with the town about your address before choosing a new color; repainting in a non-district area has no such step.',
    },
    {
      q: 'Why does the paint on my north side peel while the rest looks fine?',
      a: 'Shaded walls stay damp longer, which encourages mildew and weakens the bond if the surface was not cleaned and dried before painting. Persistent moisture sources, such as downspouts discharging near the wall or plants pressed against siding, are worth fixing at the same time.',
    },
    {
      q: 'Can vinyl siding on my 1960s house be painted?',
      a: 'Often yes, with paint made for vinyl and a color of similar or lighter tone than the original. Dark colors absorb heat and can warp the panels. Washing well and checking for chalking first matter more than the paint brand.',
    },
    {
      q: 'Is it a problem to paint in October?',
      a: 'Not if conditions are right. Fall can be an excellent time, but cool nights and morning dew slow curing, so work should start after surfaces dry and stop early enough in the afternoon for paint to set before temperatures fall.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lexington',
      href: '/lexington/interior-painting',
      note: 'The same houses seen from the inside: plaster, trim and lead-safe prep.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product choice interacts with freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Natick',
      href: '/natick/exterior-painting',
      note: 'A nearby town with a similar mix of colonials and mid-century houses.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Send photos of the elevations you want painted.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'lexington/cabinet-refinishing',
  title: 'Cabinet Refinishing in Lexington, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Lexington, MA: 1950s, 1960s and modernist kitchens, finish options, refinish versus replace. Free estimate online.',
  h1: 'Kitchen Cabinet Refinishing in Lexington, MA',
  lede:
    'New color and a durable finish for the original cabinets in Lexington’s capes, colonials and mid-century houses.',
  intro: [
    'With a large share of Lexington’s houses dating from the 1950s through the 1970s, many kitchens still have their original cabinet boxes. Those boxes are often solid, built of real plywood or hardwood face frames, even when the finish has yellowed, the doors are scuffed around the pulls and the color says 1985. Refinishing keeps that structure and changes how the kitchen looks and wears.',
    'Whether it makes sense depends on the layout, the condition of the boxes and what you want from the room. A kitchen that works but looks tired is a candidate; one that needs a different footprint is not. This page covers the kitchen types you find in town, what the work involves, how finishes compare and when replacement is the better choice.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Three Paths Differ',
      intro: 'The right choice depends on layout, box condition and budget priorities.',
      columns: ['Path', 'What changes', 'Best when', 'Trade-off'],
      rows: [
        ['Refinish (paint or stain)', 'Doors, drawer fronts and frames get new color and finish; boxes stay.', 'Layout works and the boxes are sound.', 'Door style stays the same unless doors are swapped.'],
        ['Reface', 'Frames get veneer; new doors and drawer fronts are installed.', 'You want a different door style without new boxes.', 'More cost than painting and still reuses the old layout.'],
        ['Replace', 'New cabinets, possibly a new layout.', 'Boxes are damaged, water-swollen or the footprint needs to change.', 'Highest cost and longest disruption, with possible countertop and flooring changes.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Lexington Kitchens Look Like by Era',
      intro: 'Era tells you what to expect behind the paint.',
      items: [
        {
          title: '1950s cape and ranch kitchens',
          text: 'Small footprint, flat-panel or simple raised-panel doors, often with many coats of paint and a few dents. Painted birch or pine boxes are common and usually refinish well.',
        },
        {
          title: '1960s and 1970s colonial kitchens',
          text: 'Larger rooms with oak or maple-faced doors, sometimes with dated stain and thick varnish. Oak’s open grain shows through paint unless filled, which is a deliberate choice.',
        },
        {
          title: 'Modernist wood-clad kitchens',
          text: 'Flat-slab wood doors and built-in cabinetry designed with the house. Refinishing here may mean cleaning and re-toning instead of painting over character.',
        },
        {
          title: 'Updated kitchens with laminate or thermofoil',
          text: 'Peeling thermofoil and laminate are harder to refinish. Ask whether the surface can be properly bonded or whether doors should be replaced.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How Refinishing Moves From Disassembly to Hardware',
      intro: 'The finish is only as good as the surface under it.',
      steps: [
        {
          title: 'Label and remove doors and drawers',
          desc: 'Every piece is numbered so it returns to its original opening. Hinges and pulls come off at this step.',
        },
        {
          title: 'Degrease and deep-clean',
          desc: 'Cooking residue builds up near the range and sink. Paint will not bond over it, so heavy degreasing comes before sanding.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, gouges and old hardware holes are filled and sanded. Open-grain oak is filled if a smooth finish is the goal.',
        },
        {
          title: 'Sand and prime with a bonding primer',
          desc: 'Scuff-sanding and a primer made for slick or previously finished surfaces give the topcoat something to hold.',
        },
        {
          title: 'Apply finish coats with cure time between',
          desc: 'Thin, even coats cure harder than one heavy coat. Sprayed finishes are common because they leave no brush marks.',
        },
        {
          title: 'Reinstall and adjust',
          desc: 'Doors are rehung, hinges are adjusted so gaps are even, and new pulls or soft-close hardware can be added.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Lexington Kitchen a Good Candidate',
      intro: 'If most of these are true, refinishing is likely worth pricing.',
      items: [
        'The cabinet boxes are solid and not swollen or crumbling near the sink or dishwasher.',
        'You are happy with the layout and the number of cabinets.',
        'Doors are flat-panel or simple raised-panel, not heavily carved or cracked.',
        'The countertop and flooring are staying, or being replaced separately.',
        'You want a different color or a refreshed stain, not a different door style.',
        'Hinges and drawer slides still work, or you are open to replacing them.',
        'You can live with a kitchen that is partially unusable for a few days.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Prep When Cabinets Predate 1978',
      intro: 'Old oil-based paint on cabinets and trim is a place lead may be present. EPA’s rule covers paid work that disturbs it.',
      permit: EPA_CAB,
    },
    {
      kind: 'prose',
      heading: 'Colors and Finishes That Fit Lexington Kitchens',
      paragraphs: [
        'For capes and colonials, white, off-white and soft gray remain the most common cabinet colors because they work with a wide range of countertops and flooring. Deep green or navy can look striking in a larger colonial kitchen, but they show dust, fingerprints and wear more, especially on frequently used doors and drawers.',
        'In modernist houses, the kitchen is often part of the architecture. A two-tone scheme, painted lowers with natural wood uppers, can respect the original look while updating the feel. Check where the wood has darkened or faded before deciding how much to change.',
        'Sheen matters on cabinets more than on walls. Satin or semi-gloss tolerates repeated cleaning, while a matte finish looks soft but can polish and mark at pulls. Ask for a sample on a sanded door and test it with a damp cloth before deciding.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Will refinished cabinets chip near the pulls and handles?',
      a: 'Those are the spots that take the most abuse. A proper bonding primer, a hard cabinet-grade topcoat and full cure time reduce chipping, but no paint is chip-proof. Ask about touch-up and what to avoid, like harsh cleaners, in the first weeks.',
    },
    {
      q: 'Can oak cabinets from a 1970s Lexington colonial be painted smooth?',
      a: 'They can, but oak has a deep open grain that shows through paint unless filled first. Some owners like the textured look; others want a smooth finish and ask for grain filler. Decide before the work starts so the prep matches the result.',
    },
    {
      q: 'How long is my kitchen out of use during cabinet refinishing?',
      a: 'It varies with the number of doors, finish type and drying time, and any estimate should state it up front. Typically doors and drawer fronts are off site or in a protected workspace while boxes are done in place, so the kitchen is partly usable.',
    },
    {
      q: 'Is it worth refinishing if I plan to replace the countertops later?',
      a: 'Generally paint the cabinets after the countertop change if you can, because installation can nick and scrape finished edges. If the order is reversed, ask how the cabinets will be protected and touched up after the new tops go in.',
    },
    {
      q: 'Can modernist built-in cabinetry be refinished without losing its look?',
      a: 'Often, with a gentler approach: cleaning, light sanding and re-toning or clear coating instead of opaque paint. It is worth testing on a hidden area and asking how reversible the process is before committing to the whole kitchen.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller look at cost and results for each path.',
    },
    {
      label: 'Interior painting in Lexington',
      href: '/lexington/interior-painting',
      note: 'Walls, ceilings and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'A city with older kitchens and tighter layouts.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'Pick a sheen with confidence.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos of your cabinets and layout.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'lexington/commercial-painting',
  title: 'Commercial Painting in Lexington, MA Businesses',
  description:
    'Commercial painting in Lexington, MA: Route 128 offices and labs, Centre storefronts, schedules for occupied space. Request a free estimate.',
  h1: 'Commercial Painting for Lexington Businesses',
  lede:
    'Offices, labs, retail and medical space on the Route 128 corridor and around the Centre, painted around the people using them.',
  intro: [
    'Lexington’s commercial side is split between two very different settings. Along the Route 128 corridor, which drove the town’s growth in the 1960s and 1970s, there are office parks and research buildings; companies such as Takeda, BAE Systems and Novo have operations within the town. Around Lexington Centre, on Massachusetts Avenue and Depot Square, there are shops, restaurants and galleries in buildings that range from colonial-era to mid-century.',
    'Painting for these customers is a scheduling problem as much as a coating one. Offices and labs need work done around staff and equipment, while storefronts need to stay open and presentable. This page covers how to plan around occupancy, which surfaces behave differently in commercial buildings and what to ask a contractor before you sign.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Commercial Paint Job Around an Occupied Building',
      intro: 'Order and timing matter more than speed.',
      steps: [
        {
          title: 'Map work zones and quiet hours',
          desc: 'Identify which areas can be closed, which must stay open and when noise or odor is acceptable. Evenings and weekends are common for office work.',
        },
        {
          title: 'Confirm access, parking and loading',
          desc: 'Where crews park, where materials are staged and how elevators are shared should be settled before the first day.',
        },
        {
          title: 'Protect equipment and furniture',
          desc: 'Workstations, signage and sensitive equipment are covered or moved. In labs, ask what needs to stay sealed.',
        },
        {
          title: 'Work in sections and keep ventilation running',
          desc: 'Painting one zone at a time limits disruption, and low-odor products with airflow keep spaces usable sooner.',
        },
        {
          title: 'Inspect with the property contact',
          desc: 'Walk the finished zone with the facility manager or owner, note touch-ups and sign off before moving on.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Three Building Types You See in Lexington',
      intro: 'Each needs a different plan.',
      items: [
        {
          title: 'Route 128 office and lab buildings',
          text: 'Large open areas, drywall and metal doors, and a need for minimal downtime. Work often runs off-hours, and a single color standard across suites matters.',
        },
        {
          title: 'Lexington Centre storefronts',
          text: 'Older wood-frame and brick buildings with trim, signs and entryways that customers see. Exterior color may be subject to historic district review, so check first.',
        },
        {
          title: 'Medical, school and service buildings',
          text: 'Scuff-resistant, washable finishes and low-odor products. Coordination with schedules and cleaning protocols is part of the job.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Coatings to Lexington Office, Lab and Shop Surfaces',
      intro: 'Match the product to how the surface is used.',
      columns: ['Surface', 'Typical coating', 'Reason', 'Consideration'],
      rows: [
        ['Office walls', 'Washable eggshell or matte', 'Hides small flaws and wipes clean.', 'Patch and prime heavily used corridors.'],
        ['Corridors and lobbies', 'Scuff-resistant satin', 'Takes cart and shoulder contact.', 'Corner guards help in busy areas.'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Resists chipping.', 'Rust spots need to be treated first.'],
        ['Restrooms and kitchens', 'Semi-gloss or specialty coatings', 'Moisture and cleaning tolerance.', 'Check ventilation and existing mildew.'],
        ['Exterior storefront trim', 'Exterior-grade acrylic or oil-based', 'Weather and sun resistance.', 'Wood trim may need repair before painting.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Storefronts Around Lexington Centre and Marrett Square',
      paragraphs: [
        'Lexington Centre, with Massachusetts Avenue, Depot Square and the Battle Green nearby, draws visitors as well as locals, and storefronts there carry a lot of visual weight. Fresh trim, clean signs and tidy entry doors are the things customers notice first. Smaller clusters, like the shops at Marrett Square, offer the same lesson on a smaller scale.',
        'The town also has a Historic Districts Commission, and its guidelines include exterior color in the review. If your building sits in a district, confirm with the town whether a new color or sign needs approval before ordering paint. Landlords and tenants should settle who handles that step.',
        'Timing for retail is a trade-off. Painting in off-season weeks can reduce disruption, but cold weather limits exterior work. Interior retail work can happen overnight, finishing with the shop ready for morning customers.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Ask Before Hiring a Commercial Painter',
      intro: 'Questions that make quotes comparable.',
      items: [
        'Can work be done after hours, and how is noise and odor controlled?',
        'How are tenants, staff and customers kept out of wet-paint zones?',
        'Who is responsible for moving furniture and protecting equipment?',
        'Is the building older than 1978, and if so how will lead-safe rules be handled?',
        'What coatings are proposed for high-traffic and wet areas?',
        'What is the schedule per zone and what happens if access is delayed?',
        'How are touch-ups, final inspection and sign-off handled?',
        'Does the building require approval from a landlord, association or historic commission?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Commercial Painting Through the Lexington Year',
      intro: 'Interior and exterior projects follow different calendars.',
      items: [
        {
          title: 'Spring storefront refresh',
          text: 'Exterior storefront and entrance work restarts as temperatures settle. Good time to schedule signs, trim and parking-area striping.',
        },
        {
          title: 'Summer heat on south-facing walls',
          text: 'Peak for exterior work, but heat can affect paint drying on south-facing surfaces. Early starts help.',
        },
        {
          title: 'Fall office slowdowns',
          text: 'Offices that slow down before year-end can host interior projects. Finish exterior work before the cold.',
        },
        {
          title: 'Winter holiday-week closures',
          text: 'Mostly interior projects. Holiday-week closures are a common opening for larger areas.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Lexington office be painted without shutting down the business?',
      a: 'Often, yes, by working in sections and during off-hours. A plan that moves through zones in sequence, with low-odor products and airflow, keeps most of the space usable. Raise any equipment or client-meeting constraints at the first walkthrough.',
    },
    {
      q: 'Do I need permission to repaint a storefront near the Battle Green?',
      a: 'Possibly. Lexington has a Historic Districts Commission, and its guidelines say exterior color is part of its review. Whether your property is in a district is something to confirm with the town; a landlord or association may also have its own rules.',
    },
    {
      q: 'What finish is best for a high-traffic corridor in a Route 128 building?',
      a: 'A scuff-resistant satin or eggshell is common because it cleans easily and hides small marks. Metal doors and frames use enamel made for metal. The right answer depends on how the space is used and cleaned.',
    },
    {
      q: 'How should a tenant and landlord split responsibility for painting?',
      a: 'It depends on the lease. Many leases require restoring walls to a base color at move-out, while landlords handle exterior and common areas. Read the lease and put the painting scope in writing before anyone gets quotes.',
    },
    {
      q: 'Does a commercial building built before 1978 need lead-safe practices?',
      a: 'The EPA RRP Rule applies to housing and child-occupied facilities built before 1978, such as childcare centers and preschools. A typical office may not fall under it, but ask the contractor to confirm what applies to your building and use.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Scheduling and scope advice for owners and managers.',
    },
    {
      label: 'Exterior painting in Lexington',
      href: '/lexington/exterior-painting',
      note: 'Weathering and season windows that also apply to storefronts.',
    },
    {
      label: 'Commercial painting in Framingham',
      href: '/framingham/commercial-painting',
      note: 'Another Route 9 and 128 area business market.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building and schedule limits.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const lexingtonHub: LocalPage = {
  key: 'lexington',
  title: 'Painting Contractor in Lexington, MA | Mass Painters Pro',
  description:
    'Painting in Lexington, MA: interior, exterior, cabinet refinishing and commercial work across the Centre, East Village and Route 128. Free online estimate.',
  h1: 'Painting in Lexington, Massachusetts',
  lede:
    'Four painting services for a town that runs from colonial Battle Green houses to modernist hillside neighborhoods and Route 128 offices.',
  intro: [
    'Lexington is hard to paint with one playbook. The town is best known for the Battle Green and the colonial buildings around it, including Buckman Tavern, Munroe Tavern and the Hancock–Clarke House, but most of its homes came later. Growth along Route 128 in the 1960s and 1970s filled former farmland with subdivisions, and the median year built is estimated near 1965.',
    'This page is the starting point for painting in town. It explains what shapes paint work here, from lead rules for older homes to hilltop exposure and historic review, and points you to the page for each service. Mass Painters Pro serves Massachusetts, and you can request a free estimate with the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why Painting a Lexington Property Is Never Generic',
      paragraphs: [
        'Neighborhoods here have different personalities. Lexington Centre and East Lexington have older buildings and busier streets. Meriam Hill, Munroe Hill and Loring Hill have rolling lots and larger homes. Peacock Farm, Six Moon Hill, Five Fields and Turning Mill / Middle Ridge are known for modernist houses where wood, glass and exposed structure are part of the design.',
        'That variety affects what a good paint job means. On a colonial it may mean careful scraping and traditional color. On a modernist house it may mean knowing what not to paint. On a hilltop lot it means planning for wind and sun, and in a wooded valley it means dealing with damp and mildew.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services and Who They Fit',
      intro: 'Each has its own page with local detail.',
      items: [
        {
          title: 'Inside the Centre-to-East-Village houses',
          text: 'Walls, ceilings and trim in capes, colonials, antiques and modernist houses, including lead-safe prep for older homes.',
        },
        {
          title: 'Outside, from hilltop to brookside',
          text: 'Siding, trim and doors, planned around hilltop exposure, shaded lots and the freeze-thaw season.',
        },
        {
          title: 'Keep the boxes, change the look',
          text: 'A way to keep sound cabinet boxes and change color, finish and hardware in mid-century kitchens.',
        },
        {
          title: 'Offices, labs and storefronts',
          text: 'Offices, labs and storefronts, scheduled around occupancy and, where relevant, historic review.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule That Touches Most Lexington Houses',
      intro: 'A large share of local housing predates 1978, which brings lead-safe work rules into most repaint projects.',
      permit: EPA_HUB,
    },
    {
      kind: 'steps',
      heading: 'From First Question to a Booked Job',
      intro: 'How to move from curiosity to a plan.',
      steps: [
        {
          title: 'Decide what needs to change',
          desc: 'List rooms, walls, siding faces or cabinets, and note any damage you can see. Photos help.',
        },
        {
          title: 'Send the online form',
          desc: 'Describe the property, the scope and any constraints such as school schedules or tenants. The site works by form and chat.',
        },
        {
          title: 'Compare estimates in writing',
          desc: 'Look for itemized prep, coats, products and the plan for lead-safe work in older homes.',
        },
        {
          title: 'Settle approvals',
          desc: 'If your property is in a historic district, confirm with the town whether exterior color needs review before work starts.',
        },
        {
          title: 'Schedule around the season',
          desc: 'Exterior work follows weather, while interior and cabinet work can happen in winter.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Lexington Painting Year at a Glance',
      items: [
        {
          title: 'April walk-around',
          text: 'Inspect for winter damage and book exterior work for May and June.',
        },
        {
          title: 'Long June days',
          text: 'Peak exterior season. Shade and hilltop faces dry at different rates.',
        },
        {
          title: 'October wrap-up',
          text: 'Good for finishing repaints before cold sets in and for planning kitchens.',
        },
        {
          title: 'January indoor work',
          text: 'Interior rooms, cabinets and commercial off-hours work.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Preparing Your Lexington Property for an Estimate',
      intro: 'Having these answers ready makes quotes more useful.',
      items: [
        'Approximate year the house was built, and whether any paint is known to be original.',
        'Which neighborhood or street, in case a historic district applies.',
        'Which surfaces need work and which should stay as they are.',
        'Any water stains, rot or peeling you already know about.',
        'Preferred timing and any dates when work cannot happen.',
        'Whether anyone in the home or building has health or sensitivity concerns.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What areas of Lexington can I request painting for?',
      a: 'Mass Painters Pro serves Massachusetts, including Lexington Centre, East Lexington, North Lexington and the hill neighborhoods. Use the online form to describe your property and location.',
    },
    {
      q: 'How do I reach Mass Painters Pro about a Lexington job?',
      a: 'Through the online estimate form or the chat on the site, which lets you describe the work and location in one place.',
    },
    {
      q: 'Which Lexington neighborhoods have houses older than 1978?',
      a: 'Most of them. Estimates put the median year built near 1965, and North Lexington near 1956, so many homes predate the lead paint ban. Ask about lead-safe practices for any older house.',
    },
    {
      q: 'Does Lexington have historic districts that affect paint color?',
      a: 'The town has a Historic Districts Commission, and its guidelines say exterior color is part of what it reviews. Check with the town about your address before choosing a new exterior color.',
    },
    {
      q: 'If I am doing both, does the outside or the inside of my Lexington house come first?',
      a: 'Exterior work is limited by weather, so it usually takes priority in warm months, while interior jobs fit winter. If you are doing both, finish dusty exterior prep before interior painting so dust does not drift inside.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lexington',
      href: '/lexington/interior-painting',
      note: 'Rooms, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Lexington',
      href: '/lexington/exterior-painting',
      note: 'Siding and exposure on local lots.',
    },
    {
      label: 'Cabinet refinishing in Lexington',
      href: '/lexington/cabinet-refinishing',
      note: 'New finish for sound cabinets.',
    },
    {
      label: 'Commercial painting in Lexington',
      href: '/lexington/commercial-painting',
      note: 'Offices, labs and storefronts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form.',
    },
  ],
};

export const lexingtonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
