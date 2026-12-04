import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WORCESTER, MA.
 *
 * Sources opened for this file:
 *  - City of Worcester home page and Quick Facts (worcesterma.gov): population 206,518 (2020 census),
 *    town 1722, city 1848, "Heart of the Commonwealth", second largest city in New England,
 *    named landmarks, eight colleges including Holy Cross, WPI and UMass Medical School.
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead/renovation-repair-and-painting-program).
 *  - Housing figures from search results citing city property records and NeighborhoodScout:
 *    nearly 5,000 three-deckers (about 12% of housing), roughly 41% of homes built 1939 or earlier,
 *    about 26% from 1940 to 1969, about 25% from 1970 to 1999.
 * Not verified, so left out: neighborhood-level age data, historic district paint rules.
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA’s RRP Rule requires anyone paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with employees trained in lead-safe work practices.',
    'The page states that this covers all firms, including sole proprietorships, so a one-person painter working on a pre-1978 house is not exempt.',
    'The rule generally does not apply to homeowners doing their own work in their own pre-1978 home, but it does apply if you rent out all or part of the home or buy, renovate and sell homes for profit.',
    'Massachusetts is listed among the states EPA has authorized to run their own RRP program, so ask any contractor which certification they hold for work in this state.',
  ],
};

const LEAD_INTERIOR: PermitFact = {
  authority: 'U.S. EPA RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov RRP page',
  rules: [
    'Inside a pre-1978 home, a contractor paid to disturb paint has to hold EPA lead-safe certification, and the people on the crew have to be trained in lead-safe methods.',
    'That obligation covers every firm, even a sole proprietor, so a one-person crew sanding old trim in a Worcester apartment is not exempt.',
    'A landlord who repaints a rental unit is covered too, while an owner doing the work in their own home generally is not.',
    'EPA lists Massachusetts among the states running their own authorized program, so ask which certification a painter holds.',
  ],
};

const LEAD_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov RRP page',
  rules: [
    'Scraping or sanding exterior paint on a home built before 1978 counts as disturbing painted surfaces, and paid crews must be certified in lead-safe work practices.',
    'EPA states that the requirement reaches every firm, including sole proprietorships, and workers must be trained by or as a certified renovator.',
    'Homeowners working on their own house are generally outside the rule, but it applies once any part of the property is rented out.',
    'Because EPA says Massachusetts runs its own authorized program, a painter should be able to name the state-recognized credential they hold.',
  ],
};

const LEAD_HUB: PermitFact = {
  authority: 'U.S. EPA RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov RRP page',
  rules: [
    'EPA says any renovation, repair or painting project in a pre-1978 building with lead-based paint can easily create dangerous lead dust.',
    'To limit that, paid work that disturbs paint in older homes, childcare facilities and preschools has to be done by certified, trained people.',
    'Rental owners, childcare operators in a home and people who buy, renovate and sell for profit are included, even if ordinary owner-occupants are not.',
    'Massachusetts appears on EPA’s list of states authorized to operate their own version of the program.',
  ],
};

export const worcesterProfile: CityProfile = {
  slug: 'worcester',
  county: 'Worcester County',
  zips: ['01601', '01602', '01603', '01604', '01605', '01606', '01607', '01608', '01609', '01610'],
  areas: [
    'Vernon Hill',
    'Bell Hill',
    'Main South',
    'Greendale',
    'Burncoat',
    'Indian Hill',
    'Elm Park',
    'Canal District',
    'Grafton Hill',
  ],
  housing:
    'Worcester is an old city. Property records count nearly 5,000 three-deckers, about 12% of all housing, and one profile puts roughly 41% of homes at 1939 or earlier, about a quarter at 1940 to 1969 and another quarter at 1970 to 1999. The Worcester metro area has been ranked eighth-oldest in the country among mid-sized metros, with a median home age of 55 years. Vernon Hill in the south is cited as an early three-decker district.',
  ground:
    'The city sits on rolling hills in the middle of Massachusetts, well inland from the coast. Painted surfaces here deal with freeze-thaw, wind on hilltop lots, snow load and roof ice, shade under big street trees, and wet basements in older masonry and stone-foundation houses rather than salt air.',
  landmarks: [
    'Union Station',
    'Worcester Common Oval',
    'Green Hill Park',
    'Hope Cemetery',
    'Polar Park',
    'Ecotarium',
    'Worcester Art Museum',
    'College of the Holy Cross',
    'Worcester Polytechnic Institute',
    'UMass Chan Medical School',
    'Lake Quinsigamond',
  ],
  roads: ['I-290', 'I-190', 'I-90 (Mass Pike)', 'Route 9', 'Route 20', 'Route 122'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'worcester/interior-painting',
  title: 'Interior Painting in Worcester, MA | Mass Painters Pro',
  description:
    'Interior painting for Worcester three-deckers, old colonials and mid-century capes: plaster repair, trim work and lead-safe prep. Request a free estimate.',
  h1: 'Interior Painting for Worcester Homes, Floor by Floor',
  lede:
    'Plaster walls, wide trim and shared stairwells in a city where about four in ten homes date from 1939 or earlier.',
  intro: [
    'Painting a room in Worcester rarely starts with paint. It starts with the wall. Property records count nearly 5,000 three-deckers here, about 12% of the housing stock, and one housing profile puts roughly 41% of all homes at 1939 or earlier. That means plaster over lath, layers of old oil paint on the trim, ceilings with decades of hairline cracks, and stairwells that a landlord and two tenants all use.',
    'The rest of the city is mixed. About a quarter of homes went up between 1940 and 1969 and another quarter between 1970 and 1999, so a Greendale ranch or a Burncoat split-level has drywall, hollow-core doors and builder-grade trim that need a different approach. This page explains how interior painting changes across those eras, what to ask before a painter opens a can, and how the lead-safe rules affect older Worcester interiors.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a Worcester Interior Is Actually Made Of',
      paragraphs: [
        'A three-decker from the early 1900s usually has plaster walls on wood lath, tall baseboards, picture rails or wide casings, and doors that have been painted so many times the panels have lost their sharp edges. Plaster moves with the seasons. Hairline cracks open in January when the heat is on and partly close in July. A crack filled with the wrong product reopens by spring.',
        'Mid-century capes and ranches in the outer neighborhoods are usually drywall with smooth ceilings, sometimes with a textured spray finish that was fashionable in the 1970s and 1980s. Those rooms are faster to prep but show every poor patch under a flat or low-sheen coat, so lighting and sheen choice matter more than they seem to.',
        'Many Worcester houses also have additions, finished attics and rebuilt kitchens layered over the original. One house can contain plaster, drywall, paneling and skim-coated sections, and each wants its own primer and patching method.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems Behind the Paint in Older Worcester Rooms',
      intro: 'These come up again and again in homes of this age. Each one should be dealt with before a finish coat goes on.',
      items: [
        {
          title: 'Plaster that sounds hollow',
          text: 'Tap the wall. A dull, drummy sound means the plaster has let go of the lath. Small areas can be re-secured; large sections may need to be replaced or skimmed.',
        },
        {
          title: 'Water stains under bathrooms and kitchens',
          text: 'In a stacked three-decker, a stain on the ceiling may come from the unit above. Fix the source first, then block the stain with a stain-sealing primer or it bleeds through.',
        },
        {
          title: 'Alligatored oil paint on trim',
          text: 'Old oil paint that has cracked into a scale pattern will not hold new paint if it is only scuffed. It usually needs careful scraping, sanding with the right controls and a bonding primer.',
        },
        {
          title: 'Radiator and pipe paint',
          text: 'Many older buildings still have steam or hot-water radiators. They need heat-rated paint, and the wall behind them should be done before the unit goes back.',
        },
        {
          title: 'Stair halls with years of scuffs',
          text: 'Shared entries are the hardest-wearing rooms in a multi-family. A washable, durable finish and a plan for touch-ups save repainting twice.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting in Pre-1978 Worcester Homes',
      intro:
        'With so much of the city built long before 1978, lead-safe practices are the rule rather than the exception in Worcester interiors. This is the federal rule, from the EPA page.',
      permit: LEAD_INTERIOR,
    },
    {
      kind: 'steps',
      heading: 'The Order of Work in an Occupied Worcester Apartment',
      intro: 'Most multi-family jobs happen while someone lives there, so sequence matters.',
      steps: [
        {
          title: 'Walk every room with the person who lives there',
          desc: 'Cracks, stains, doors that stick and areas that must not be touched are easiest to settle before furniture is moved.',
        },
        {
          title: 'Contain and protect',
          desc: 'Floors, radiators and furniture covered, doorways sealed where dust is a concern, and a clear path kept for people and pets.',
        },
        {
          title: 'Repair before you coat',
          desc: 'Loose plaster secured, cracks opened and filled, holes patched, caulk renewed at trim and counters.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Stains, bare plaster, patched areas and glossy old trim each get the primer that suits them, not one universal coat.',
        },
        {
          title: 'Finish ceilings, walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces, and trim goes last so crisp lines are not scuffed.',
        },
        {
          title: 'Walk it again in daylight',
          desc: 'Touch-ups look different in morning light than under lamps, so the final check happens with the blinds open.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to a Painter Before Booking in Worcester',
      items: [
        'Was the house built before 1978, and what lead-safe certification does the firm hold for this work?',
        'How will you handle cracked or hollow plaster, and which rooms need more than a skim of filler?',
        'Is a stain-blocking primer included for ceiling water marks, and has the leak been fixed?',
        'Which sheen do you recommend for the ceilings, walls and trim in each room, and why?',
        'How will you keep the stairwell or shared hall usable for the other residents?',
        'What is covered, moved and cleaned each day?',
        'Who decides on touch-up before the job counts as finished?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Plaster Era or Drywall Era: Different Prep, Different Finish',
      intro: 'The age of the house sets the plan more than the color does.',
      columns: ['Surface', 'Typical prep', 'What tends to go wrong', 'Finish approach'],
      rows: [
        [
          'Plaster on lath (pre-1940)',
          'Re-secure loose areas, fill hairline cracks flexibly, spot-prime patches',
          'Repairs telegraph through a thin coat; cracks return with heating cycles',
          'Eggshell or matte on walls, satin or semi-gloss on trim',
        ],
        [
          'Painted wood trim, many layers',
          'Scrape loose paint, sand edges, bond with primer',
          'New paint peels off old gloss or alligatored oil layers',
          'Durable enamel in satin or semi-gloss',
        ],
        [
          'Drywall (1970s onward)',
          'Fill nail pops and seams, sand, prime new compound',
          'Flashing where joint compound was not primed',
          'Matte or eggshell; a flat ceiling coat hides flaws',
        ],
        [
          'Textured spray ceilings',
          'Dust, repair stains, test before heavy rolling',
          'Texture can flake or soften if overwet',
          'Roll gently with a thick nap or consider skim-coating',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Interior Work Around a Worcester Year',
      items: [
        {
          title: 'Winter heating season',
          text: 'Rooms are sealed up and dry, which suits curing, but ventilation is limited. Plan for low-odor products and keep thermostats steady while paint cures.',
        },
        {
          title: 'Spring turnover',
          text: 'Apartments change hands around the college calendar. Landlords often repaint between tenants, so schedules fill up around the end of the school year.',
        },
        {
          title: 'Summer humidity',
          text: 'Damp basements and stuffy upper floors slow drying. Running a dehumidifier or fan helps coatings cure properly.',
        },
        {
          title: 'Fall ventilation window for indoor projects',
          text: 'Windows can still be opened for ventilation, and finishing indoor projects before the holidays is a common goal.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need a lead-certified painter for my Worcester three-decker?',
      a: 'If the building was built before 1978 and someone is paid to disturb painted surfaces, EPA’s RRP Rule applies to the firm, including sole proprietors. Most Worcester three-deckers fall in that group, so ask for the certification up front. The rule also applies to landlords doing the work themselves on rental units.',
    },
    {
      q: 'Why does the paint on my plaster ceiling keep cracking along the same line?',
      a: 'Plaster over lath moves a little with heating and humidity, and a rigid filler lets the crack reopen. Cracks are usually opened slightly, filled with a flexible compound and sometimes bridged with tape before painting. If the line keeps returning, the plaster may be loose and need to be re-secured.',
    },
    {
      q: 'Can an apartment in a Worcester multi-family be painted while I live in it?',
      a: 'Yes, in most cases, one room at a time with furniture grouped and covered. Ask how the plan handles a working kitchen and bathroom, and which doors will be closed off while paint dries.',
    },
    {
      q: 'What sheen should I pick for old, uneven plaster walls?',
      a: 'Flatter finishes such as matte or eggshell hide waviness better than glossy ones, because light skims across a glossy surface and exaggerates every ripple. Keep satin or semi-gloss for trim and doors where washing matters.',
    },
    {
      q: 'My radiator wall is stained with a dark band. Is that just dirt?',
      a: 'It can be dust carried up by rising heat, but it can also be moisture or old coating breaking down. Wash a small patch first. If the stain returns, prime with a stain blocker and use paint rated for the surface temperature near the radiator.',
    },
    {
      q: 'Is it worth repainting before listing a house near the Worcester colleges?',
      a: 'Fresh, neutral walls and clean trim photograph well and make rooms look larger. For rentals near the campuses, a durable finish on scuff-prone walls can reduce touch-ups between tenants.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'Siding, porches and trim on the outside of the same older houses.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'The kitchen is often the next room after the walls are done.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what lead paint is and why prep matters.',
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
  key: 'worcester/exterior-painting',
  title: 'Exterior House Painting in Worcester, MA: Hills & Frost',
  description:
    'Exterior painting in Worcester MA: three-decker porches, clapboard and shingle siding, wind-exposed hills and freeze-thaw. Request a free estimate online.',
  h1: 'Exterior Painting in Worcester: Built for Hills, Wind and Frost',
  lede:
    'Clapboard, shingles and stacked porches that take a full New England winter on a hilly inland city.',
  intro: [
    'Worcester is not a coastal town, so the main enemies of exterior paint here are the freeze-thaw cycle, driving wind on hilltop lots, ice dams, and shade that keeps north walls damp. Salt air is not the issue. The issue is moisture working its way behind the paint film, freezing, and pushing it off the board by the following summer.',
    'The housing stock adds its own wrinkles. With nearly 5,000 three-deckers and roughly four in ten homes dating to 1939 or earlier, a lot of Worcester exteriors have multiple stacked porches, tight side yards, original wood siding and many layers of old paint. Ladders are not the only way to reach the third floor, and neighbors are often a few feet away.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Worcester Exterior Painting Calendar',
      intro: 'Paint needs dry surfaces and suitable temperatures to bond. These are general guides, not promises, and the weather decides.',
      items: [
        {
          title: 'Late April into May',
          text: 'The frost leaves the ground and boards dry out. Wash the house, inspect trim, and book work before the busy stretch.',
        },
        {
          title: 'June through early September',
          text: 'The most reliable stretch. Long days allow sections to dry before dew, though afternoon thunderstorms can interrupt schedules.',
        },
        {
          title: 'Late September into October',
          text: 'Cooler nights shorten the working day. Check the minimum application temperature on the label and watch for overnight dew.',
        },
        {
          title: 'November to March',
          text: 'Mostly planning and inspection time. Take photos of peeling areas, note where ice dams formed and decide on colors.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Exterior Paint Fails on Worcester Houses',
      intro: 'Look for these on your own house first. They tell you what the prep has to include.',
      items: [
        {
          title: 'Peeling under the porch ceiling',
          text: 'Stacked porches on three-deckers collect moisture from above. When the porch floor above leaks, paint on the ceiling below blisters.',
        },
        {
          title: 'Failing paint on north walls',
          text: 'Shade and dense street trees keep walls damp and grow mildew. Cleaning with a mildew treatment before painting is essential.',
        },
        {
          title: 'Bare trim at the bottom of clapboards',
          text: 'Splash from the ground and snow piled against the siding wear out the lowest courses first.',
        },
        {
          title: 'Window sills with open joints',
          text: 'Water enters where caulk has split. Wood rot starts there and spreads to the casing, so repair precedes paint.',
        },
        {
          title: 'Ice dam stains below the eaves',
          text: 'Meltwater backing up under shingles runs down the wall and stains or blisters the fascia and top boards.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Seen Around Worcester and How They Hold Paint',
      columns: ['Siding', 'Typical house', 'Paint behavior', 'Notes'],
      rows: [
        [
          'Wood clapboard',
          'Three-deckers, colonials, older capes',
          'Holds paint well when sealed and caulked; fails at butt joints and lower courses',
          'Scrape, spot-prime bare wood, back-prime replaced boards',
        ],
        [
          'Wood shingles',
          'Arts-and-crafts and some two-families',
          'Absorbs stain or paint unevenly; texture holds dirt',
          'Spray plus back-brush so the coating reaches between courses',
        ],
        [
          'Aluminum or vinyl over wood',
          'Many converted three-deckers',
          'Aluminum can be painted if clean; vinyl is sensitive to dark colors',
          'Use paint that is suitable for the substrate, and avoid heat-trapping dark shades on vinyl',
        ],
        [
          'Brick and stucco',
          'Commercial blocks and some homes',
          'Masonry paint can trap moisture if wrongly chosen',
          'Repair mortar and let masonry dry first',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Hilltop Wind, Tight Lots and Neighbor Reality',
      paragraphs: [
        'Worcester is built on hills, and houses on the upper slopes take wind that packs rain and snow against south and west walls. Those faces usually fail first, so many painters budget extra prep there and sometimes recommend a more durable finish on exposed elevations.',
        'On the dense streets of areas like Main South, Vernon Hill and Grafton Hill, houses may sit only a few feet apart. That changes how scaffolding goes up, how overspray is controlled, and how soil, shrubs and cars are protected. A good bid describes how access will work on your lot, instead of assuming a wide, open yard.',
        'It also means courtesy matters. Tell neighbors when work starts, ask about parked cars, and agree on where staging and dumpsters can go.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Exterior Work on Pre-1978 Worcester Houses',
      intro:
        'Scraping and sanding old exterior paint is exactly the kind of work the federal lead rule is aimed at, and in Worcester most older houses qualify.',
      permit: LEAD_EXTERIOR,
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Worcester Exterior',
      steps: [
        {
          title: 'Wash and treat mildew',
          desc: 'Gentle pressure and the right cleaner remove dirt and growth without driving water behind the siding.',
        },
        {
          title: 'Scrape, sand and contain',
          desc: 'Loose paint comes off with controls to keep chips out of the soil, which matters on lead-era houses.',
        },
        {
          title: 'Repair rot and open joints',
          desc: 'Soft wood is replaced or consolidated, and failed caulk is cut out and redone.',
        },
        {
          title: 'Spot-prime bare areas',
          desc: 'Raw wood and patches get a primer that matches the surface and the finish.',
        },
        {
          title: 'Apply two finish coats',
          desc: 'Two coats of exterior-grade paint are standard for lasting coverage, with the manufacturer’s recoat time respected.',
        },
        {
          title: 'Clean up and inspect',
          desc: 'Chips are collected, masking removed and the whole house is checked from the street.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign an Exterior Painting Estimate in Worcester',
      items: [
        'Does the estimate list scraping, priming, caulking and number of coats separately?',
        'How will the third-floor porch and gable be reached on a tight lot?',
        'How are paint chips contained on a pre-1978 house?',
        'What happens if rot is found under old paint, and who approves added repairs?',
        'What temperature and dryness rules does the crew follow before painting?',
        'Which colors work on vinyl or aluminum siding already on the house?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint the outside of a house in Worcester?',
      a: 'Late spring through early fall is the practical window, once surfaces are dry and nights are not too cold. Check the label for minimum temperature, and expect weather days. Booking early in the year helps get a preferred slot.',
    },
    {
      q: 'Why does the paint on my south-facing wall peel faster than the others?',
      a: 'South and west walls on exposed Worcester hills take stronger sun and wind-driven rain, so the paint film cycles through more heat, wetting and drying. Better prep and a durable finish matter most on those sides.',
    },
    {
      q: 'Can you paint over aluminum siding on an old Worcester two-family?',
      a: 'Often yes, if the siding is clean, not chalking badly and primed where needed. Chalky aluminum needs washing and a suitable primer. Ask the painter about the product for that substrate.',
    },
    {
      q: 'Is it normal for three-decker porch ceilings to blister?',
      a: 'It is common. Water from the porch above, or humid air trapped under the roof, can blister paint. Fixing the water path comes before repainting; otherwise the new paint repeats the problem.',
    },
    {
      q: 'Do dark colors cause problems on Worcester homes with vinyl siding?',
      a: 'Dark shades absorb more heat, and vinyl can warp when it gets too hot. Choose colors recommended for vinyl, and check the manufacturer’s guidance before changing a light house to a dark one.',
    },
    {
      q: 'How do I protect my garden and my neighbor’s car on a tight lot?',
      a: 'Ask about drop cloths, plant covers, controlled spraying, and brush or roll in windy conditions. Agree where ladders and staging go, and move parked cars out of reach before work begins.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'Plaster and trim indoors, with the same lead-safe approach.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How different paint types handle freeze-thaw.',
    },
    {
      label: 'Exterior painting in Shrewsbury',
      href: '/shrewsbury/exterior-painting',
      note: 'The neighboring town across Lake Quinsigamond.',
    },
    {
      label: 'Worcester painting overview',
      href: '/worcester',
      note: 'All four services in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'worcester/cabinet-refinishing',
  title: 'Cabinet Refinishing in Worcester, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Worcester MA for three-decker, cape and ranch kitchens: prep, finishes and when replacing makes more sense. Free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Worcester, MA',
  lede:
    'Refinish the boxes you have, or replace them? The answer depends on which Worcester kitchen you are standing in.',
  intro: [
    'Worcester kitchens come in a few distinct types. A three-decker has a narrow, often galley-style kitchen in each unit, sometimes with original built-in cabinets and a pantry. A 1950s cape or ranch has a compact L-shaped layout with plywood or particleboard boxes. A 1980s or 1990s colonial has a larger kitchen with builder-grade oak or laminate doors.',
    'Each of those calls for a different decision. Solid wood boxes in a good older kitchen are often worth refinishing. Swollen particleboard under a sink is not. This page walks through how to tell the difference, how a refinishing job is sequenced, and what to ask before you let anyone spray your cabinets.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Worcester Kitchen Decision Table',
      intro: 'No option is always right. This table shows what usually favors each one.',
      columns: ['Option', 'Good fit', 'Poor fit', 'What it changes'],
      rows: [
        [
          'Refinish (paint or stain the existing doors and boxes)',
          'Solid, flat boxes with a layout you like; dated color or worn finish',
          'Water-damaged or crumbling boxes; a layout that does not work',
          'Color and finish only; storage and layout stay',
        ],
        [
          'Reface (new doors and drawer fronts, refinished frames)',
          'Sound boxes but doors that are damaged or the wrong style',
          'Boxes that are sagging or warped',
          'Door style plus color',
        ],
        [
          'Replace (new cabinets)',
          'A new layout, more storage or failing boxes',
          'A tight timeline or a limited budget for a sound kitchen',
          'Everything, including counters and flooring work',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Three-Decker, Cape, Colonial: How Kitchen Age Changes the Job',
      paragraphs: [
        'In an early-1900s three-decker, cabinets are often site-built wood boxes, sometimes made of beadboard, painted many times over. The surface may be solid, but the paint layers are heavy and the doors may no longer hang flat. Careful stripping or sanding and a bonding primer are needed, and on a pre-1978 building that also triggers lead-safe practices.',
        'In a mid-century cape or ranch, boxes are commonly plywood or particleboard with a factory finish. Plywood refinishes well. Particleboard takes finish too, but where the edges have swollen from moisture the damage cannot be sanded out.',
        'In 1980s and 1990s colonials, oak doors with a heavy grain are the most common candidates. Open grain shows through paint unless filled, so the choice is either to fill for a smooth modern look or to leave the texture on purpose.',
        'In all three, hinges, pulls and soft-close hardware are worth deciding on before work begins, because the holes in the doors depend on the hardware you pick.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Is Sequenced',
      steps: [
        {
          title: 'Label, remove and protect',
          desc: 'Doors and drawer fronts are numbered and removed so each returns to its own opening. Counters, appliances and floors are covered.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen cabinets carry cooking residue that stops paint from bonding. A strong degreaser comes before any sanding.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dings, old hardware holes and open grain (if you want a smooth look) are filled and sanded.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A primer suited to the substrate keeps the finish from peeling at edges and handles.',
        },
        {
          title: 'Apply the finish coats',
          desc: 'Thin, even coats with sanding between them. Cure time matters because the finish stays soft at first.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Doors go back, hinges are adjusted so reveals are even, and a final inspection checks edges and inside faces.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Worcester Cabinet Problems to Spot Before You Spend',
      items: [
        {
          title: 'Swollen base under the sink',
          text: 'Particleboard that has soaked up water puffs along the edges and will not hold a finish. Replace that box and refinish the rest.',
        },
        {
          title: 'Sagging uppers in an old plaster wall',
          text: 'Older uppers hung with a few screws into lath may pull away. Re-anchor them to studs before painting.',
        },
        {
          title: 'Doors that never close flat',
          text: 'Warped doors from decades of steam and heat need replacing or re-hanging, not extra coats of paint.',
        },
        {
          title: 'Grease film on the range side',
          text: 'The cabinets nearest the stove carry the most residue, and skipping the degreasing step is the most common reason for peeling.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask Before Someone Sprays Your Kitchen',
      items: [
        'Will doors be sprayed off-site or in my home, and how is dust contained?',
        'What primer and finish are used, and why that one for my substrate?',
        'How many days will the kitchen be unusable, and which parts stay available?',
        'Is the house pre-1978, and how will lead-safe practices apply to old paint?',
        'Are the insides of the boxes, drawers and shelves included?',
        'How are hinges, pulls and soft-close hardware handled?',
        'What cure time should I allow before heavy use?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around a Worcester Year',
      items: [
        {
          title: 'Before the holidays',
          text: 'Many households want their kitchen done before November and December gatherings, so fall slots fill up first.',
        },
        {
          title: 'Closed-window winter kitchen finishing',
          text: 'Closed windows limit ventilation, so ask about low-odor finishes and where the doors will cure.',
        },
        {
          title: 'Spring and summer',
          text: 'Open windows help, but humid days slow curing. Temperature and humidity control matter more than the month.',
        },
        {
          title: 'Between tenants',
          text: 'Landlords with rentals often refinish between leases, when the unit is empty and the work does not disturb anyone.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is cabinet refinishing worth it in a Worcester three-decker kitchen?',
      a: 'If the boxes are solid and the layout works for you, refinishing is usually a sensible way to update a rental unit or a long-held kitchen. If the boxes are water-damaged or poorly built, putting money into the finish may not last.',
    },
    {
      q: 'Can painted oak cabinets hide the grain?',
      a: 'Oak has open pores that show through paint. Grain filler, sanded smooth before primer, gives a flat modern look. Without it you will see the texture, which some people like.',
    },
    {
      q: 'Does old paint on cabinets in a pre-1978 house mean lead?',
      a: 'It can. Paint from before 1978 may contain lead, so sanding and stripping old cabinet paint falls under lead-safe rules when someone is paid to do it. Ask any painter what certification they hold.',
    },
    {
      q: 'How long should I wait before loading cabinets with dishes after refinishing?',
      a: 'Finishes feel dry long before they fully cure. Follow the product’s guidance, and treat the surface gently for the first couple of weeks. Soft pads on the door bumpers help.',
    },
    {
      q: 'Can I refinish only the doors and leave the boxes?',
      a: 'Usually, but the result looks uneven if the boxes keep a worn finish. Many people do the frames, door edges and visible insides for a consistent result.',
    },
    {
      q: 'What finish holds up best around a stove and sink?',
      a: 'Durable, cabinet-grade coatings designed for kitchens resist moisture and cleaners better than ordinary wall paint. Ask which product the painter uses and how it is cured.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'Walls and trim to go with a refreshed kitchen.',
    },
    {
      label: 'Cabinet refinishing in Grafton',
      href: '/grafton/cabinet-refinishing',
      note: 'Next town over, with newer suburban kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your kitchen layout in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'worcester/commercial-painting',
  title: 'Commercial Painting in Worcester, MA: Offices & Retail',
  description:
    'Commercial painting in Worcester MA for downtown offices, restaurants, clinics, schools and mixed-use blocks, scheduled around occupied space.',
  h1: 'Commercial Painting for Worcester Businesses',
  lede:
    'Painting storefronts, offices and clinics without shutting the doors, in a city anchored by colleges and a medical campus.',
  intro: [
    'Worcester is the second largest city in New England, with more than 35,000 college students and eight colleges and universities, including College of the Holy Cross, Worcester Polytechnic Institute and the UMass medical school. That shapes the commercial painting market: lots of student-facing retail, restaurants, offices, clinics and mixed-use buildings whose calendar follows the academic year.',
    'A commercial job in this city usually has a constraint that a house does not. Customers are walking in, tenants are upstairs, a restaurant cannot lose a Friday night, or a clinic needs to stay open. This page explains how scheduling, containment and surface preparation work for occupied commercial space, and what to ask a contractor before you sign.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Business Districts and the Buildings That Define Them',
      paragraphs: [
        'Downtown Worcester around Main Street and the Common Oval mixes older masonry blocks, offices and newer residential conversions. Painting those means dealing with brick, cast details, metal storefronts and ground-floor tenants who need access.',
        'The Canal District and Shrewsbury Street areas lean toward restaurants and small shops in converted older buildings. Interiors there often combine exposed brick, tin ceilings and high-traffic walls that scuff quickly.',
        'Around the medical and university campuses, the buildings are more institutional: corridors, waiting rooms, offices and labs, where finishes must be washable and work often has to happen in short windows.',
        'Outlying commercial strips along routes such as Route 9 and Route 20 have larger-footprint retail and office buildings, where parking lots, loading docks and large exterior surfaces drive the plan.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Occupied-Space Painting Is Staged',
      intro: 'The sequence below is the general pattern; each building varies.',
      steps: [
        {
          title: 'Walk the site with the person who runs it',
          desc: 'Open hours, deliveries, peak times, safety rules and sensitive areas are mapped before a schedule is built.',
        },
        {
          title: 'Divide the space into zones',
          desc: 'Painting section by section keeps most of the business running, with each zone sealed, finished and handed back.',
        },
        {
          title: 'Choose low-odor products for shared air',
          desc: 'Restaurants, clinics and offices benefit from low-odor, low-VOC coatings that clear faster.',
        },
        {
          title: 'Work off-hours where needed',
          desc: 'Evenings, early mornings or weekends keep busy areas clear, which can affect staffing and schedule.',
        },
        {
          title: 'Protect fixtures, inventory and equipment',
          desc: 'Counters, shelving, signage and electronics are covered or moved, and walkways are kept clear and marked.',
        },
        {
          title: 'Final walkthrough and punch list',
          desc: 'The manager checks each zone, a punch list is written and corrections are made before the job is closed.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Worcester Business Owner Should Confirm Up Front',
      items: [
        'Which hours can painters work, and which areas must remain open?',
        'Does the landlord or lease require approved colors, contractor insurance documents or advance notice?',
        'Is the building older than 1978, and what lead-safe steps apply to old paint?',
        'Which surfaces need washable or antimicrobial finishes, such as kitchens, restrooms and clinical rooms?',
        'How will fire exits, sprinklers and signage be protected?',
        'Who coordinates with the other tenants in a mixed-use block?',
        'What is the plan if a surface turns out to need more repair than expected?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Commercial Surface Problems Specific to Worcester Buildings',
      items: [
        {
          title: 'Painted brick that traps moisture',
          text: 'Older masonry storefronts coated with the wrong paint can blister as water tries to escape. The coating must breathe.',
        },
        {
          title: 'Scuffed corridors in student areas',
          text: 'High-traffic hallways near campuses take cart, backpack and luggage hits. Tougher finishes and a good touch-up plan help.',
        },
        {
          title: 'Rusting metal storefronts and railings',
          text: 'Winter salt and slush attack steel. Wire-brushing, rust-inhibiting primer and a durable topcoat prolong life.',
        },
        {
          title: 'Stained ceiling tiles from roof leaks',
          text: 'Old flat roofs on commercial blocks leak. Tiles can be primed or replaced after the source is fixed.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Interior and Exterior Commercial Work Compared',
      columns: ['Factor', 'Interior', 'Exterior'],
      rows: [
        ['Main constraint', 'Occupied rooms, odor and dust', 'Weather, foot traffic and access to upper floors'],
        ['Best timing', 'Evenings, weekends or slow weeks', 'Late spring through early fall'],
        ['Typical surfaces', 'Drywall, plaster, metal doors, ceilings', 'Brick, metal, wood trim, signage'],
        ['Key risk', 'Finishes not ready for opening hours', 'Rain or low temperatures during curing'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Worcester Business Calendar and Painting Windows',
      items: [
        {
          title: 'Summer break at the colleges',
          text: 'Student-oriented businesses are often quieter in the summer, which can make larger interior jobs easier to schedule.',
        },
        {
          title: 'Late August',
          text: 'Landlords and retailers want spaces ready before students return, so spots fill up.',
        },
        {
          title: 'Worcester winter storefront refresh',
          text: 'Exterior work mostly pauses, and interior refreshes for restaurants and offices become the focus.',
        },
        {
          title: 'Spring storefront exteriors in Worcester',
          text: 'A good time to schedule storefront exteriors, once surfaces dry and temperatures steady.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Worcester restaurant be repainted without closing?',
      a: 'Often yes, by working at night or on a slow day, in zones, and with low-odor coatings. Planning with the kitchen schedule matters more than the painting itself. Some jobs still call for a short closure.',
    },
    {
      q: 'Who pays for painting in a leased Worcester storefront?',
      a: 'That depends on the lease. Many leases specify who handles interior finishes and what colors need landlord approval. Read the lease before booking, and ask the landlord in writing.',
    },
    {
      q: 'Can you paint around patients in a medical or dental office?',
      a: 'Painting in clinical settings is usually done in stages, in closed rooms or after hours, with low-odor, washable finishes. Infection-control and fire rules for the building should guide the plan.',
    },
    {
      q: 'What should I know about painting old brick commercial buildings?',
      a: 'Brick needs to breathe. Using the wrong coating can trap moisture and cause blistering. Repair the mortar, let the wall dry, and ask about breathable masonry coatings.',
    },
    {
      q: 'Does a commercial painter need to worry about lead in older Worcester buildings?',
      a: 'EPA’s RRP Rule covers homes and child-occupied facilities built before 1978, such as daycares and preschools. For other commercial buildings, other workplace rules may apply, so ask the contractor how they handle old paint.',
    },
    {
      q: 'How do I keep my business open while the exterior is painted?',
      a: 'Keep entrances clear with covered walkways or alternate routes, schedule noisy or spray work for off-hours and make sure signage stays visible. Agree on these details before the job starts.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice before you book.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'Storefront and building exteriors in this climate.',
    },
    {
      label: 'Commercial painting in Westborough',
      href: '/westborough/commercial-painting',
      note: 'Office parks and retail along the Route 9 corridor.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about your building and hours in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const worcesterPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const worcesterHub: LocalPage = {
  key: 'worcester',
  title: 'Painting Contractor in Worcester, MA | Mass Painters Pro',
  description:
    'Painters in Worcester, MA for interior, exterior, cabinet and commercial work. See what older housing and hilly terrain mean for your project.',
  h1: 'Painting in Worcester, Massachusetts',
  lede:
    'A hilly, older city of three-deckers, colleges and busy business districts, and what that means for paint.',
  intro: [
    'Worcester has been a city since 1848 and has more than 206,000 residents, which makes it the second largest city in New England. It calls itself the Heart of the Commonwealth, sitting in the middle of Massachusetts between Boston and Springfield. Its housing reflects that long history: nearly 5,000 three-deckers, and by one estimate about 41% of homes built in 1939 or earlier.',
    'This page is the starting point for painting in Worcester. It explains what is distinctive about the city’s buildings and climate, links to each of the four services, and gives you a short list of things to check before you hire anyone. Mass Painters Pro takes requests through the online form on this site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Kinds of Worcester Building',
      intro: 'Each service has its own page with details specific to the city.',
      items: [
        {
          title: 'Interior painting',
          text: 'Plaster and trim in early-1900s multi-families, drywall in later houses, and shared halls. See the interior page for lead-safe prep in older homes.',
        },
        {
          title: 'Exterior painting',
          text: 'Clapboard, shingles and stacked porches facing hilltop wind and freeze-thaw. The exterior page covers siding types and season windows.',
        },
        {
          title: 'Cabinet refinishing',
          text: 'Galley kitchens in three-deckers, compact capes and larger colonials. The cabinet page compares refinishing, refacing and replacing.',
        },
        {
          title: 'Commercial painting',
          text: 'Downtown blocks, restaurants, clinics and campus-adjacent space. The commercial page explains how occupied buildings are staged.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Worcester Houses Need Their Own Painting Plan',
      paragraphs: [
        'The metro area has been ranked eighth-oldest in the country among mid-sized metros, with a median home age of about 55 years. In practice, that means most jobs involve old surfaces: plaster, many layers of paint and wood that has seen decades of Massachusetts winters.',
        'The city is also built on hills, with dense streets in neighborhoods such as Vernon Hill, Main South and Grafton Hill, and more suburban streets in Greendale and Burncoat. Dense lots affect how work is staged; hilltop lots affect how paint ages.',
        'Landmarks like Green Hill Park, Union Station, the Ecotarium and the Worcester Art Museum give the city a character where color choices are noticed, and many owners care about keeping a house in tune with its street.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Worcester Painting Project From First Idea to Finished Walls',
      steps: [
        {
          title: 'Decide what is in scope',
          desc: 'Rooms, elevations, cabinets or a whole building. A clear scope makes estimates comparable.',
        },
        {
          title: 'Check the age of the building',
          desc: 'If it predates 1978, lead-safe practices apply to paid work, so ask about certification early.',
        },
        {
          title: 'Request an estimate through the form',
          desc: 'Describe the property, the surfaces, any water damage and your preferred timing. Photos help.',
        },
        {
          title: 'Compare scopes, not just totals',
          desc: 'Look at prep, primer, coats and cleanup in each estimate, because that is where bids differ.',
        },
        {
          title: 'Set expectations on access and schedule',
          desc: 'Tight lots, tenants and weather all affect timing, so agree on the plan in writing.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Worcester',
      items: [
        {
          title: 'Spring inspection and lease-end repainting',
          text: 'Exterior inspection after the thaw, and turnover painting as leases and school years end.',
        },
        {
          title: 'Summer exterior season in Worcester',
          text: 'The main exterior season. Humidity can slow interior drying.',
        },
        {
          title: 'Fall kitchen jobs ahead of the holidays',
          text: 'A last window for exteriors and a busy time for kitchens ahead of the holidays.',
        },
        {
          title: 'Winter planning and color decisions',
          text: 'Interior projects, planning and color decisions.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead Rule Behind Many Worcester Estimates',
      intro:
        'Because so much of the city predates 1978, this rule comes up in nearly every conversation about older Worcester buildings.',
      permit: LEAD_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before Hiring a Painter in Worcester',
      items: [
        'Was the property built before 1978, and how will lead-safe work be handled?',
        'Is the house or building in a neighborhood with its own rules or an association, and have you checked with the city or neighbors?',
        'Does the estimate itemize prep, primer, coats and cleanup?',
        'How will the crew work around tenants, neighbors or customers?',
        'What happens if hidden damage turns up behind old paint?',
        'When will the final walkthrough happen, and who signs off?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What makes painting in Worcester different from painting in the suburbs?',
      a: 'Older housing, denser lots and hillier ground. More of the work involves plaster, multi-layer old paint, shared hallways, stacked porches and neighbors close by. Those factors affect prep and scheduling more than the paint itself.',
    },
    {
      q: 'How do I request a painting estimate in Worcester?',
      a: 'Use the online form on this site. Include the type of property, the services you need, any known problems such as peeling or water stains, and when you would like the work done.',
    },
    {
      q: 'Which Worcester neighborhoods are mostly three-deckers?',
      a: 'Three-deckers are spread across the city, and Vernon Hill in the south is often cited as an early three-decker district. Other older neighborhoods have many as well. Check your own building’s age rather than relying on the neighborhood name.',
    },
    {
      q: 'Does a local historic district affect my paint choices in Worcester?',
      a: 'Some properties sit in local historic districts with their own review. If you think yours might, ask the Worcester Historical Commission before choosing colors or materials, since rules differ by district.',
    },
    {
      q: 'Should I paint the inside or the outside of my Worcester house first?',
      a: 'Fix leaks and exterior moisture problems first, because water damage ruins fresh interior paint. After that, the order is mostly about season and budget.',
    },
    {
      q: 'Can painting be done for rental properties near the colleges?',
      a: 'Yes. Landlords commonly repaint between leases, and work can be planned around the academic calendar. Durable finishes on high-wear walls cut down on touch-ups.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Worcester',
      href: '/worcester/interior-painting',
      note: 'Plaster, trim and lead-safe prep in older homes.',
    },
    {
      label: 'Exterior painting in Worcester',
      href: '/worcester/exterior-painting',
      note: 'Hilltop wind, siding types and season windows.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'Refinish, reface or replace.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'Occupied-space scheduling for Worcester businesses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form.',
    },
  ],
};
