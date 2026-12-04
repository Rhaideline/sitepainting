import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * HAVERHILL, MA.
 *
 * Sources: EPA Renovation, Repair and Painting program page
 * (epa.gov/lead/renovation-repair-and-painting-program), opened in full.
 * Search-result summaries of the Massachusetts Historical Commission
 * reconnaissance report for Haverhill (Rocks Village district adopted 1974,
 * 820 inventoried resources dated 1670 to 2001; Bradford annexed 1897),
 * City-Data Bradford housing mix (about 62% detached, about 25% three- and
 * four-unit buildings), Winnekenni Castle and Kenoza Lake (haverhillma.gov
 * Winnekenni Park listing, Wikipedia), and downtown shoe-factory conversions
 * (Banker & Tradesman, WHAV, CBRE). The city and state pages for the
 * Historical Commission ordinance could not be opened, so no historic-district
 * paint rule is stated as fact here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA states that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained.',
    'The same page says this covers all firms, even sole proprietorships, doing work that disturbs paint in pre-1978 housing.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare center in it, or flip houses for profit.',
    'EPA notes that renovation in a pre-1978 home with lead-based paint can easily create dangerous lead dust, which is why the rule exists.',
    'Massachusetts is listed among the states authorized to run their own program; check the state’s current requirements as well.',
  ],
};

const EPA_RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP rule, exterior and rental notes',
  rules: [
    'Per EPA, a firm paid to disturb paint on a home built before 1978 needs lead-safe certification, and that covers one-person businesses too.',
    'EPA’s page states the rule is not generally aimed at owners working on their own pre-1978 house, yet it does reach landlords, in-home childcare and house flippers.',
    'A Haverhill three-decker with one rented floor therefore counts as a rental for this purpose even if the owner lives upstairs.',
    'Massachusetts is one of the states EPA authorizes to run its own program, so check the state’s current requirements too.',
  ],
};

export const haverhillProfile: CityProfile = {
  slug: 'haverhill',
  county: 'Essex County',
  zips: ['01830', '01832', '01835'],
  areas: [
    'Downtown and the Washington Street shoe district',
    'Bradford (annexed to Haverhill in 1897)',
    'Ayer’s Village',
    'Rocks Village',
    'Mount Washington',
    'Highlands',
    'Riverside',
    'Ward Hill',
  ],
  housing:
    'Haverhill grew as a Merrimack River shoe-manufacturing city, nicknamed the Queen Slipper City, so a large share of its homes are older worker and middle-class housing: single-family houses, two-family houses and three- and four-unit buildings, plus pockets of much older houses. A state survey inventory lists 820 resources built between 1670 and 2001, and Bradford, which joined the city in 1897, shows roughly 62% detached houses and about a quarter of its units in three- and four-unit buildings. The typical house is from the 1920s to the 1960s, which puts most of it in pre-1978 lead-paint territory.',
  ground:
    'The city sits on the north bank of the Merrimack River with hills rising behind it toward the New Hampshire line, and ponds and lakes (Kenoza Lake, Lake Saltonstall) in the upland parks. Houses near the river and in the downtown basin see more damp and shade; hillside houses take more wind and sun. Winter freeze-thaw, salted streets and river-valley humidity are the weather that decides how paint ages.',
  landmarks: [
    'Merrimack River',
    'Winnekenni Castle and Winnekenni Park (conservation land of more than 700 acres above Kenoza Lake)',
    'Kenoza Lake and Lake Saltonstall',
    'Washington Street shoe district and the converted factories downtown',
    'Haverhill MBTA/Amtrak station',
    'Rocks Village Historic District (adopted 1974)',
    'Bradford Common',
  ],
  roads: ['Interstate 495', 'Route 110', 'Route 125', 'Merrimack Street', 'Washington Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'haverhill/interior-painting',
  title: 'Interior Painting in Haverhill, MA: Old Homes',
  description:
    'Interior painting for Haverhill, MA homes: plaster walls, worn trim, triple-decker units and lead-safe prep in pre-1978 houses. Request a free estimate.',
  h1: 'Interior Painting for Haverhill Homes',
  lede:
    'Prep-first interior painting for the plaster, wide trim and multi-unit layouts that come with a shoe-city housing stock.',
  intro: [
    'Haverhill’s houses were built for mill and shoe-shop families, and the inside of them shows it. Plaster walls with decades of paint on top, tall baseboards, picture rails, steep stairwells and rooms that were never sized for modern furniture. The state’s survey of the city lists 820 resources from 1670 to 2001, and the everyday house in between is a single-family or two-family home from roughly the 1920s to the 1960s.',
    'That age decides how an interior paint job should go. Most of the work is not the paint; it is what happens to the wall and the trim before the first coat. This page walks through what to expect in a Haverhill house, what to ask a painter before you hire one, and where lead-safe rules come in.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Decades of Paint Leave Behind in a Haverhill House',
      intro:
        'These are the conditions that show up again and again inside older city houses, and each one changes the prep.',
      items: [
        {
          title: 'Plaster that opens up along old lath lines',
          text: 'Old plaster moves with the seasons. Cracks reopen if they are only painted over, so they need to be opened slightly, filled and taped or bridged before primer.',
        },
        {
          title: 'Built-up trim with soft edges',
          text: 'Baseboards, casings and window sills carry many coats. The profiles get rounded and blurry, and sanding without scraping first makes it worse.',
        },
        {
          title: 'Stained ceilings under old bathrooms and roofs',
          text: 'A brown ring bleeds through ordinary paint. The leak has to be confirmed as finished, then the stain sealed with a stain-blocking primer.',
        },
        {
          title: 'Radiator and steam-pipe zones',
          text: 'Heat-cycled paint peels sooner. Radiators need a heat-rated finish and a clean, dull surface, not just another coat over flaking enamel.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Triple-Deckers, Two-Families and One-Floor-at-a-Time Painting',
      paragraphs: [
        'Bradford alone shows about a quarter of its units in three- and four-unit buildings, and much of the rest of the city follows the same pattern of multi-unit houses sitting beside single-family ones. That changes how interior work is planned. In a multi-unit building you are often painting one apartment while neighbors live above and below, with shared stairwells and hallways in the way.',
        'For an owner who lives in one unit and rents the others, it matters whether the work is done between tenants or around them. It also matters for lead rules, because EPA treats rentals differently from an owner’s own home. If you are a landlord, ask any painter to explain how the rental case applies to your building before the schedule is set.',
        'Shared halls and stairs deserve their own plan. They are touched constantly, take scuffs from furniture moves and often have the oldest paint in the building. A scuff-resistant washable finish in a hall costs little more in effort and holds up for years.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work in Haverhill Houses Built Before 1978',
      intro:
        'With a typical house age from the 1920s to the 1960s, most Haverhill interiors fall under the federal lead-safe rule when a paid contractor disturbs painted surfaces.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'How Prep Runs Room by Room in an Older Haverhill Interior',
      intro: 'A sensible order of work for a plaster-and-trim house, from furniture to final coat.',
      steps: [
        {
          title: 'Walk the rooms and mark the problems',
          desc: 'Cracks, stains, loose plaster, failing trim and damp corners are marked before anything is quoted, so the scope matches the house and not a catalog.',
        },
        {
          title: 'Contain and protect',
          desc: 'Floors covered, doors and vents sealed where dust could travel, and in pre-1978 homes the lead-safe containment steps that apply to the job.',
        },
        {
          title: 'Repair the surface',
          desc: 'Cracks opened and filled, loose paint scraped back to a sound edge, nail pops set, caulk renewed along trim and where wall meets ceiling.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Stain blockers over water marks, bonding primer over glossy old enamel, and a plaster-friendly primer over patched areas so they do not flash through the finish.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Top to bottom so drips land on surfaces not yet finished, with trim last and cut in cleanly against the wall color.',
        },
        {
          title: 'Walk-through and touch-up',
          desc: 'Rooms are checked in daylight and again under lamps, since raking light shows what overhead light hides.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Haverhill Rooms, Wall by Wall',
      intro: 'Sheen affects how forgiving a wall looks as much as how it wipes clean.',
      columns: ['Room or surface', 'Usual sheen', 'Why it fits', 'Watch for'],
      rows: [
        [
          'Plaster living and dining walls',
          'Matte or eggshell',
          'Low sheen hides the small waves that old plaster always has.',
          'Glossier paint will highlight every patch.',
        ],
        [
          'Kitchens and baths',
          'Satin',
          'Wipes clean and tolerates steam better than flat paint.',
          'Needs working ventilation to stay on the wall.',
        ],
        [
          'Window and door trim',
          'Semi-gloss',
          'Hard-wearing where hands and cleaning happen.',
          'Sand and prime first, or it peels at the edges.',
        ],
        [
          'Stairwells and shared halls',
          'Scrubbable eggshell or satin',
          'Takes scuffs and wipe-downs from daily use.',
          'Dark colors show every mark in a narrow space.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Merrimack Valley Year',
      intro: 'Interior jobs are not tied to the calendar, but the weather still matters.',
      items: [
        {
          title: 'Late winter with the radiators running',
          text: 'Heating is running and the house is dry, which helps paint cure, but open windows for ventilation cost heat and need planning.',
        },
        {
          title: 'Spring damp in first floors',
          text: 'Humidity climbs in river-valley basements and first floors. Let damp walls dry fully before they are painted.',
        },
        {
          title: 'Summer with the windows open',
          text: 'Open windows speed drying, but very humid days slow it. Avoid painting during a stretch of wet weather.',
        },
        {
          title: 'Fall before the heat comes on',
          text: 'A good time to finish before holiday guests, with moderate air and the heat not yet fully on.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Any Painter Before Your Haverhill Estimate',
      items: [
        'Was my house built before 1978, and how will that change the way the work is done?',
        'How will cracks and failing plaster be repaired, not just covered?',
        'Which surfaces get primer, and which product type for each?',
        'How are floors, furniture and stairwells protected?',
        'If I rent out part of the building, how do the lead rules apply to that unit?',
        'What does the walk-through at the end look like, and who signs off?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Haverhill house was built in the 1930s. Is there lead in the paint?',
      a: 'Possibly. Lead-based paint was sold for homes until 1978, and a house from the 1930s may have it in lower layers even if the top coats are newer. A test can confirm it, and a contractor working on a pre-1978 home for pay should follow the EPA lead-safe rules.',
    },
    {
      q: 'Can old plaster walls in a Haverhill house be painted smoothly?',
      a: 'Usually yes, once cracks and loose spots are repaired. Plaster is rarely perfectly flat, so a low-sheen finish and good prep produce the best look. Heavy damage may need patching or skim coating before paint.',
    },
    {
      q: 'Should I paint trim a different sheen than the walls in an older house?',
      a: 'Most homeowners do. Semi-gloss on trim is more durable and gives a crisp edge against a matte or eggshell wall. The difference also shows off the profiles that older trim has.',
    },
    {
      q: 'I own a three-decker in Haverhill. Can one apartment be painted while tenants live in the others?',
      a: 'Often yes, with a plan for shared stairs, dust control and access. Rentals are covered by the lead-safe rule, so confirm the requirements for your building before work begins.',
    },
    {
      q: 'How do I know if a ceiling stain is an active leak?',
      a: 'Check whether the stain has changed size after rain or after someone uses the bath above. If it is still growing, fix the source first; painting over an active leak only hides it for a short time.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Haverhill',
      href: '/haverhill/exterior-painting',
      note: 'Siding, trim and the river-valley weather that outside paint faces.',
    },
    {
      label: 'Kitchen cabinet refinishing in Haverhill',
      href: '/haverhill/cabinet-refinishing',
      note: 'Pairs well with a kitchen repaint in an older city home.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what lead paint is and why age matters.',
    },
    {
      label: 'Interior painting in Methuen',
      href: '/methuen/interior-painting',
      note: 'Next city south along the Merrimack, with a different housing mix.',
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
  key: 'haverhill/exterior-painting',
  title: 'Exterior Painting in Haverhill, MA: River Weather',
  description:
    'Exterior house painting in Haverhill, MA. Clapboard and shingle prep, river-valley humidity, freeze-thaw and the paint seasons that work. Free estimate.',
  h1: 'Exterior House Painting in Haverhill, Massachusetts',
  lede:
    'Scraping, priming and painting for older Merrimack Valley siding, timed around the weeks when the weather lets paint cure.',
  intro: [
    'Outside paint in Haverhill has a harder life than the same paint inland. The city sits along the Merrimack River, with hills rising behind it toward New Hampshire, so houses deal with valley damp, long shaded stretches on north-facing walls, hard winter freeze-thaw and street salt that splashes onto lower siding and trim.',
    'Many of those houses are old. Wood clapboard and shingle that went up in the shoe-city years has taken decades of coats, and a lot of what looks like a paint failure is moisture getting in behind it. Good exterior work is mostly about finding that cause, fixing it and then choosing a system that can handle another run of Massachusetts winters.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Paint Calendar for Haverhill Exteriors',
      intro: 'Paint cures only inside a temperature and humidity window, and the valley narrows it.',
      items: [
        {
          title: 'April and early May',
          text: 'Good for inspecting winter damage, washing and repairing. Painting waits until nights stop dropping near freezing and the siding is dry.',
        },
        {
          title: 'Late May through June',
          text: 'A strong window: mild air, long days and drier siding. Start on the sunniest sides and work around the house.',
        },
        {
          title: 'Mid-summer heat and valley dew',
          text: 'Heat can flash paint dry too fast on south walls, and humid valley mornings leave dew. Paint in the shade side or later in the day.',
        },
        {
          title: 'The early-autumn window',
          text: 'Often the best window of the year, with dry air, lower dew and stable days. Plan so the last coats finish before the first hard frost.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Valley Damp Wins Over a Single Coat of Paint',
      paragraphs: [
        'Haverhill’s older houses were built when paint was lead-based oil and walls had no house wrap or vapor control. Moisture moves through those walls, and when it reaches a layer of old paint that cannot breathe, it pushes it off in sheets. The pattern of blistering and peeling on a north wall tells you more about the problem than the color does.',
        'Near the river and in lower parts of the city, long shade and slow drying invite mildew on siding. A wash with a cleaner meant for the purpose has to come before any paint, because paint over mildew fails fast. Gutters matter just as much. A downspout that dumps against a foundation or an overflowing gutter soaks the siding below it and wrecks its paint within a few seasons.',
        'Street salt is the third factor. Splash from plowed streets reaches the lowest courses and trim on houses close to the road, so bottom boards and porch posts often fail first.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Haverhill and What Each One Needs',
      intro: 'Prep and product change with the surface, so a single plan will not fit the whole street.',
      columns: ['Surface', 'Typical prep', 'Common problem', 'Notes'],
      rows: [
        [
          'Wood clapboard',
          'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints',
          'Peeling at butt edges and below windows',
          'Full-coat oil or acrylic systems both work if the prep is right.',
        ],
        [
          'Wood shingles',
          'Wash, scrape, back-brush primer into texture',
          'Paint bridging between shingles and trapping water',
          'Brushing or spraying and back-brushing gets coating into the grain.',
        ],
        [
          'Aluminum or vinyl siding',
          'Wash and chalk removal',
          'Fading and chalking',
          'Paintable with the right primer, but color choice matters on vinyl because dark colors heat it.',
        ],
        [
          'Trim, porch parts and fascia',
          'Dig out soft wood, epoxy or replace, prime all sides',
          'Rot at joints and end grain',
          'Replace what is rotten; paint does not hold on soft wood.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Full Exterior Repaint of a Haverhill House Involves',
      steps: [
        {
          title: 'Survey the walls and the water',
          desc: 'Walk the house after rain if possible, looking at gutters, flashing, window sills and the foot of each wall.',
        },
        {
          title: 'Wash the house',
          desc: 'Low-pressure wash with a mildew treatment, then time to dry; high pressure would force water behind the siding.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Failing paint is removed to a firm edge, rotten trim cut out and replaced, and gaps caulked with a paintable exterior caulk.',
        },
        {
          title: 'Prime bare and repaired areas',
          desc: 'Spot-prime wood the same day it is exposed so it does not take up moisture overnight.',
        },
        {
          title: 'Two finish coats',
          desc: 'Two coats of exterior paint, applied within the temperature and dew limits on the label.',
        },
        {
          title: 'Detail trim, doors and caulk lines',
          desc: 'Trim, sills, doors and shutters get their own care, then the site is cleaned and checked in good light.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Exterior Paint at a Pre-1978 Haverhill Home',
      intro:
        'Exterior scraping creates paint chips and dust that fall into the yard, so the federal lead rule matters outside as much as inside.',
      permit: EPA_RRP_EXTERIOR,
    },
    {
      kind: 'checklist',
      heading: 'Before the Painters Arrive at a Haverhill House',
      items: [
        'Clear shrubs and move planters at least a few feet from the walls.',
        'Fix or clean gutters first, so water does not drip down new paint.',
        'Check whether the house is in a local historic district and ask the Haverhill Historical Commission what, if anything, applies to your address.',
        'Decide the colors for body, trim and doors, and brush a test patch on a sunny and a shady wall.',
        'Tell neighbors and tenants about ladders, noise and parked trucks.',
        'Note any window or porch repairs you want done at the same time.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Haverhill Exterior Trouble Spots, Looked at One at a Time',
      items: [
        {
          title: 'The north wall that never dries',
          text: 'Moss, mildew and peeling show up here first. Wash, prime and make sure trees or shrubs are not holding moisture against it.',
        },
        {
          title: 'Porches on older multi-family houses',
          text: 'Steps, posts and floors take wear from feet and weather at once and need a floor-grade paint on horizontal parts.',
        },
        {
          title: 'Window sills and lower trim',
          text: 'Water sits on sills and soaks the end grain. Sloped, sealed and caulked sills hold paint longer.',
        },
        {
          title: 'Front doors facing the weather',
          text: 'A door facing the afternoon sun fades and cracks sooner. Dark colors absorb more heat and age faster.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Haverhill?',
      a: 'Late spring and early fall are usually the most dependable, when days are mild, nights stay above the temperature on the paint label and the siding is dry. Summer works with care for heat and morning dew, and late fall is risky once frost arrives.',
    },
    {
      q: 'Why is paint peeling in sheets on one side of my house?',
      a: 'Moisture is usually coming from behind it. Look for a leaking gutter, a missing flashing, a bathroom vent that ends under the siding, or bare shaded wall that stays damp. Fixing the cause comes before repainting.',
    },
    {
      q: 'Do I need to remove all the old paint before repainting?',
      a: 'No, only the loose and failing paint. Sound paint is sanded at the edges and primed where bare. Stripping to bare wood is reserved for walls where the paint has failed over most of the surface.',
    },
    {
      q: 'Is a pressure washer safe on old clapboards?',
      a: 'Only at low pressure. High pressure drives water behind the boards and into the wall, which causes new peeling later. A gentle wash with a mildew cleaner and a rinse is the safer approach.',
    },
    {
      q: 'Does my Haverhill house need to follow rules for color or materials?',
      a: 'Only if it sits in a local historic district. The city has a Historical Commission and districts such as Rocks Village, so check your address with the commission before choosing colors or replacing exterior materials.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Haverhill',
      href: '/haverhill/interior-painting',
      note: 'Plaster walls and trim, and how prep inside differs from outside.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A broader look at paint types for freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in North Andover',
      href: '/north-andover/exterior-painting',
      note: 'A neighboring town with a different mix of older and newer houses.',
    },
    {
      label: 'Painting in Haverhill, overview',
      href: '/haverhill',
      note: 'All four painting services for the city in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'haverhill/cabinet-refinishing',
  title: 'Cabinet Refinishing in Haverhill, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Haverhill, MA: older city kitchens, painted wood doors, hardware and when refinishing beats replacing. Free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Haverhill',
  lede:
    'Sprayed or brushed finishes on the wood cabinets in Haverhill’s older kitchens, with honest advice on when refinishing is the right call.',
  intro: [
    'Many Haverhill kitchens are small, in houses and apartments that were laid out long before open plans. The cabinets in them are often solid wood or plywood boxes built to last, with a finish that is yellowed, worn at the handles or simply the wrong color. Replacing them means tearing out a kitchen that fits its room. Refinishing keeps the boxes and changes how everything looks.',
    'That choice is especially common here because so much housing is multi-unit or modest in size. A landlord updating a unit between tenants, or an owner in a two-family house, often wants a fresh kitchen without rebuilding the layout. Whether refinishing makes sense depends on the condition of the cabinet, not its age.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Which Fits a Haverhill Kitchen',
      intro: 'The layout and the condition of the boxes decide it more than the style does.',
      columns: ['Option', 'Best when', 'What changes', 'Trade-off'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Boxes are sound and the layout works',
          'Color and finish only',
          'Door style and drawer layout stay as they are.',
        ],
        [
          'Reface',
          'Boxes are sound but you want a new door style',
          'New doors and drawer fronts over existing boxes',
          'More cost than refinishing and still keeps old boxes.',
        ],
        [
          'Replace',
          'Boxes are water-damaged, sagging or badly laid out',
          'Everything, including layout',
          'Most disruption, and in older rooms walls and floors often need repair.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Small City Kitchens and What They Ask of a Finish',
      paragraphs: [
        'A galley kitchen in a three-family building or a narrow kitchen in an older Haverhill house is used hard for its size. Cabinets near the stove collect grease, the sink base takes splashes, and handles are touched all day. The finish has to be a hard, cleanable coating that bonds to the old surface, not ordinary wall paint.',
        'In older kitchens the cabinets are also often a mix. Original wood boxes sit beside a later add-on, face frames have been repaired with filler and doors have been replaced over the years. A good refinishing plan treats them as one set, matching sheen and color so the repairs disappear.',
        'Light matters too. Many older kitchens have a single window and a dark corner, so a lighter cabinet color can change how big the room feels. Ask to see a painted sample door in your own kitchen light before choosing.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Doors to Cured Finish in a Haverhill Kitchen',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Every door and drawer is numbered so it returns to the same opening, and hinges and pulls are bagged for reuse or replacement.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Cooking residue is the number one reason a new finish peels. Cabinets are cleaned with a degreaser, not just wiped down.',
        },
        {
          title: 'Repair and sand',
          desc: 'Dings are filled, loose joints are glued, and the old finish is scuffed for adhesion. Grain on oak is filled if a smooth finish is wanted.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made to grip slick old finishes goes on first, and stain-blocking primer is used on knots and tannin-heavy woods.',
        },
        {
          title: 'Apply the finish coats',
          desc: 'Two coats of a durable cabinet enamel, sanded lightly between them, either sprayed for a smooth look or brushed and rolled.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Doors are rehung after the finish has hardened enough to handle, and hinges are adjusted so reveals are even.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check Your Cabinets Before Asking for a Refinishing Estimate',
      items: [
        'Open a door and look inside the sink base for swelling, stains or soft particleboard.',
        'Check that drawers slide and that boxes are firmly attached to the wall.',
        'Decide whether you want the same door style or a different one.',
        'Look at whether the kitchen is pre-1978, since sanding old finishes can raise lead questions.',
        'Choose whether to keep, replace or update hardware.',
        'Count doors and drawers; that is the basis for most estimates.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Surface Problems Common in Older Haverhill Homes',
      items: [
        {
          title: 'Amber-tinted old clear coat',
          text: 'Old oil-based clear coats darken and wear at the edges of doors. They need full sanding or de-glossing before a new finish will hold.',
        },
        {
          title: 'Layers of past paint',
          text: 'Cabinets that have been painted before can have thick, soft layers in the corners and moldings. Those layers are scraped back so profiles stay crisp.',
        },
        {
          title: 'Heat and steam near the range',
          text: 'Doors beside the stove and over the dishwasher face heat and moisture. They need extra attention to edges and a hard finish.',
        },
        {
          title: 'Mismatched later additions',
          text: 'A newer cabinet beside an old one, or a filled hole from a removed appliance, needs blending, not just paint.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When a Kitchen Refinish Fits the Year',
      items: [
        {
          title: 'Closed-up winter kitchens',
          text: 'The house is closed and dry, which suits curing, but spraying needs ventilation that costs heat.',
        },
        {
          title: 'Slow-curing spring weeks',
          text: 'Humidity rises and finishes cure more slowly. Choose a dry week if you can.',
        },
        {
          title: 'Open-window summer curing',
          text: 'Windows are open and the kitchen can be aired, though sticky heat slows hardening.',
        },
        {
          title: 'Fall ahead of holiday cooking',
          text: 'Mild air makes it easy to ventilate before cooking-heavy holidays.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can the oak cabinets in my Haverhill kitchen be painted so the grain does not show?',
      a: 'Yes, by filling the open grain before priming. Without that step, oak texture shows through the paint. Many owners keep a little texture on purpose, but a smooth finish is possible.',
    },
    {
      q: 'Is refinishing really cheaper than replacing the kitchen?',
      a: 'It usually costs a fraction of replacement because walls, floors, plumbing and layout stay put. The exact comparison depends on your kitchen, so request estimates for both when you are undecided.',
    },
    {
      q: 'How durable is a refinished cabinet finish?',
      a: 'It depends on prep and product. A well-prepped surface with a cabinet-grade enamel handles daily use well, but harsh cleaners and constant moisture shorten any finish’s life.',
    },
    {
      q: 'I rent out my Haverhill apartment. Is refinishing worth it between tenants?',
      a: 'Often it is a way to refresh a worn kitchen without a remodel. Check that the cabinets are structurally sound first, and ask how lead rules apply to a rental in a pre-1978 building.',
    },
    {
      q: 'Do I need to replace the hardware when I refinish?',
      a: 'Not always. Existing pulls and hinges can be cleaned and reused, but new hardware changes the look more than paint alone. If new pulls have different hole spacing, old holes are filled and redrilled.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Haverhill',
      href: '/haverhill/interior-painting',
      note: 'Walls and trim around the kitchen can be done in the same visit.',
    },
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller comparison to help you decide.',
    },
    {
      label: 'Cabinet refinishing in Andover',
      href: '/andover/cabinet-refinishing',
      note: 'A neighboring town with a different mix of kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send your door and drawer count through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'haverhill/commercial-painting',
  title: 'Commercial Painting in Haverhill, MA Businesses',
  description:
    'Commercial painting in Haverhill, MA: downtown storefronts, converted shoe factories, offices and occupied spaces, scheduled around business hours.',
  h1: 'Commercial Painting for Haverhill Businesses',
  lede:
    'Storefronts, offices and mixed-use buildings painted around your hours, from brick-era downtown blocks to roadside retail.',
  intro: [
    'Haverhill’s commercial buildings span a wide range. Downtown has brick blocks on Merrimack Street and the Washington Street shoe district, where factories have been converted to apartments and shops, including Ellis Factory Lofts on Essex Street and the Franklin Block at 200 Merrimack Street. Out along the main routes are offices, restaurants and strip retail, and near the train station there are newer mixed-use buildings.',
    'Each has a different painting problem. An old brick storefront needs different care from a new office suite, and a restaurant cannot close for a week. Planning around how the space is used is the main part of commercial painting, and this page covers what to ask.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types Around Haverhill and What They Need',
      items: [
        {
          title: 'Brick storefronts downtown',
          text: 'Painted brick, wood storefront frames and signs need breathable coatings, careful prep around old windows and neat lines at the sidewalk.',
        },
        {
          title: 'Converted shoe and leather factories',
          text: 'Tall ceilings, exposed brick and steel windows mean lifts or scaffolds, and common areas that residents and tenants use every day.',
        },
        {
          title: 'Offices on the main roads',
          text: 'Interior suites with drywall, dropped ceilings and trim, often repainted between tenants or during a refresh.',
        },
        {
          title: 'Dining rooms and commercial kitchens',
          text: 'Kitchens and dining rooms need washable finishes and work scheduled in closed hours.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Space That Stays Open in Haverhill',
      intro: 'A typical plan for a business that cannot shut down.',
      steps: [
        {
          title: 'Walk the space with the manager',
          desc: 'Hours, deliveries, customer paths and sensitive areas are noted, so the plan fits the way the business runs.',
        },
        {
          title: 'Choose work windows',
          desc: 'Evenings, early mornings, weekends or a closed day, whichever the business can use without losing customers.',
        },
        {
          title: 'Work in sections',
          desc: 'A room, aisle or floor at a time, with signs and barriers so staff and visitors can move safely.',
        },
        {
          title: 'Use low-odor products where it matters',
          desc: 'In offices, clinics and restaurants, low-odor, low-VOC coatings reduce the smell that lingers the next morning.',
        },
        {
          title: 'Protect and clean up daily',
          desc: 'Furniture, counters and equipment are covered, and the area is cleared at the end of each shift.',
        },
        {
          title: 'Final walk-through',
          desc: 'The manager checks each section before the area goes back into use.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings for Haverhill Commercial Surfaces',
      columns: ['Surface', 'Coating type', 'Why', 'Consider'],
      rows: [
        [
          'Painted brick exterior',
          'Breathable masonry coating',
          'Lets moisture leave the wall instead of trapping it.',
          'Check mortar joints before coating.',
        ],
        [
          'Metal doors and railings',
          'Rust-inhibiting primer and enamel',
          'Handles weather and frequent touching.',
          'Remove loose rust first.',
        ],
        [
          'Office walls',
          'Low-VOC eggshell',
          'Cleans easily and has low odor.',
          'Touch-up needs matching sheen.',
        ],
        [
          'Restaurant kitchens',
          'Washable, mildew-resistant finish',
          'Stands up to steam and frequent cleaning.',
          'Plan around health inspection needs.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Downtown, Along the River and the Train Station Area',
      paragraphs: [
        'Downtown Haverhill has been changing for years. Former factories have become apartments, with a mix of residents and shops under one roof, and the Haverhill train station sits beside some of them. For a property manager, this means painting common areas where residents are constantly moving, not an empty building.',
        'Because those buildings were built as factories, their walls and ceilings are tall and their corridors long. Access equipment, protecting floors and keeping stairwells passable are real parts of the job. A quote that ignores them will not match the work.',
        'Tenants of ground-floor shops also care about curb appeal. A fresh storefront facing Merrimack Street or Washington Street is among the cheapest ways to improve how a business reads from the sidewalk, and it works best when planned before a busy season.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Commercial Job in Haverhill Starts',
      items: [
        'Who is the single point of contact on site?',
        'What hours can painters work, and are there blackout days?',
        'Does the landlord or lease limit colors or contractors?',
        'Which areas need low-odor products?',
        'Are lifts or scaffolds needed, and where can they be placed?',
        'How will tenants or customers be notified?',
        'What is the plan if weather or access delays exterior work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Commercial Work Across the Haverhill Year',
      items: [
        {
          title: 'Quiet retail months',
          text: 'The quieter retail months suit interior repainting, with heat on and no weather risk.',
        },
        {
          title: 'Storefront season opens',
          text: 'Exterior storefront work starts once nights are reliably above freezing.',
        },
        {
          title: 'Busy summer trade',
          text: 'Long days help for exterior work, while restaurants and shops are at their busiest inside.',
        },
        {
          title: 'Pre-holiday refresh',
          text: 'Finish exteriors before frost, and refresh interiors before the holiday season.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint my Haverhill restaurant without closing for days?',
      a: 'Often yes, by working in sections during closed hours and using low-odor products. The plan depends on your kitchen, health requirements and how much space can be taken out of service at once.',
    },
    {
      q: 'How do I paint a storefront on Merrimack Street without blocking customers?',
      a: 'Work can be planned around opening hours, with barriers and signs along the sidewalk. Any equipment placed on the public way may need permission from the city, so confirm that before work starts.',
    },
    {
      q: 'Do landlords or tenants pay for repainting commercial space?',
      a: 'It depends on the lease. Many leases require the tenant to return space in good condition, while others assign repainting to the landlord. Read the lease and ask the property manager before ordering work.',
    },
    {
      q: 'Can common hallways in a converted factory building be painted while people live there?',
      a: 'Yes, with planning. Sections are painted in turn, residents are told in advance, and stairs and exits stay clear. Low-odor finishes help in enclosed corridors.',
    },
    {
      q: 'What is the difference between commercial and residential painting?',
      a: 'Commercial work focuses on schedule, durability and minimal disruption, with coatings chosen for traffic and cleaning. Residential work is more about the home’s details and the occupants’ comfort.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for business owners.',
    },
    {
      label: 'Exterior painting in Haverhill',
      href: '/haverhill/exterior-painting',
      note: 'Siding and trim for smaller mixed-use and residential buildings.',
    },
    {
      label: 'Commercial painting in Lawrence',
      href: '/lawrence/commercial-painting',
      note: 'The next mill city along the Merrimack.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space and hours in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const haverhillHub: LocalPage = {
  key: 'haverhill',
  title: 'Painting Contractor in Haverhill, MA',
  description:
    'Interior, exterior, cabinet and commercial painting in Haverhill, MA, from Bradford to Ward Hill. See what each job involves and request a free estimate.',
  h1: 'Painting in Haverhill, Massachusetts',
  lede:
    'A shoe-city on the Merrimack with old houses, new lofts and a lot of paint history: here is how the work breaks down.',
  intro: [
    'Haverhill stretches from the Merrimack River up into hills near the New Hampshire line, and it holds very different places in one city: the downtown shoe district and its converted factories, Bradford across the river, Ayer’s Village near the state border, Rocks Village and the neighborhoods around Winnekenni Park. Painting in each is shaped by who built there and when.',
    'This page is a guide to the four painting services offered in the city, with notes on what makes each different here. Every service has its own page with local detail, and you can request a free estimate through the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Sets Painting in Haverhill Apart From Its Neighbors',
      paragraphs: [
        'Haverhill earned the nickname Queen Slipper City from its shoe industry, and the buildings that industry left are still the backbone of the city. State survey records list 820 historic resources from 1670 to 2001. Most of the city’s housing is older than 1978, which brings lead-safe work practices into most paid renovation.',
        'The city is also a river city. Valley damp, shaded north walls and winter salt all work on exterior paint, while inside, plaster and built-up trim dominate. The same year’s calendar affects a downtown shop and a Bradford house differently, and a good plan reflects that.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Haverhill Building Before Anyone Picks a Color',
      paragraphs: [
        'The first question on any job here is what the building is. A wood three-decker near downtown, a Bradford single-family from the early twentieth century, a brick factory block turned into apartments and a roadside office suite each call for different prep, different products and a different schedule, even when the color is the same.',
        'Age comes second. Housing in much of the city predates 1978, so ask whether paint on your walls could contain lead, and whether the people doing the work follow the lead-safe rules that apply to paid work. Owners of rentals should ask this question twice, since rentals are treated differently from an owner’s own home.',
        'Place comes third. Houses near the Merrimack and in shaded valley spots hold moisture longer, hillside houses near Winnekenni Park and Kenoza Lake take more wind, and anything beside a plowed road gets salt splash on its lowest boards. A plan that accounts for those three things will beat a generic one.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Services, and Where Each One Fits Haverhill',
      items: [
        {
          title: 'Inside: plaster, trim and shared halls',
          text: 'Plaster walls, wide trim and multi-unit layouts, with lead-safe prep where the house predates 1978.',
        },
        {
          title: 'Outside: river-valley weather on wood',
          text: 'Clapboard, shingle and trim facing valley humidity and freeze-thaw, scheduled for the dry weeks.',
        },
        {
          title: 'Kitchens: good boxes, tired finish',
          text: 'Small older kitchens where the boxes are good and the finish is not.',
        },
        {
          title: 'Business: storefronts and lofts',
          text: 'Storefronts, offices and converted factory buildings, painted around business hours.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Haverhill Areas and the Painting Questions They Raise',
      columns: ['Area', 'Housing and buildings', 'Typical painting question'],
      rows: [
        [
          'Downtown and shoe district',
          'Brick blocks and converted factories',
          'Common areas, storefronts and occupied-building schedules.',
        ],
        [
          'Bradford',
          'Mostly detached houses with many three- and four-unit buildings',
          'Older wood siding and landlord scheduling.',
        ],
        [
          'Ayer’s Village and the north',
          'Lower-density residential, near the New Hampshire border',
          'Exterior exposure and larger lots.',
        ],
        [
          'Rocks Village',
          'Historic district adopted in 1974',
          'Checking district rules before choosing colors or materials.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Starting a Painting Project in Haverhill: A Short List',
      items: [
        'Note the year your building was built and whether it was ever repainted.',
        'Find out whether your address is in a local historic district.',
        'Decide which areas matter most, so estimates are comparable.',
        'Photograph problem spots, such as peeling, cracks or stains.',
        'Think about timing, such as tenants, school year or business seasons.',
        'Request a free estimate through the site form.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in the Merrimack Valley',
      items: [
        {
          title: 'Winter: indoors',
          text: 'Interior projects, cabinet refinishing and planning for spring exterior work.',
        },
        {
          title: 'Spring: inspect and repair',
          text: 'Inspect for winter damage and start exterior repairs once the nights warm up.',
        },
        {
          title: 'Summer: main exterior season',
          text: 'Prime exterior season, working around heat and morning dew.',
        },
        {
          title: 'Fall: beat the frost',
          text: 'Finish outdoor work before frost, then move inside.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Message to Finished Walls',
      steps: [
        {
          title: 'Tell us about the building',
          desc: 'Use the online form to describe the property, the rooms or walls, and what you want changed.',
        },
        {
          title: 'Review the scope',
          desc: 'Prep, products and the order of work are written out so you can compare it with other quotes.',
        },
        {
          title: 'Pick colors and timing',
          desc: 'Test samples in your light, and set dates around weather, tenants or business hours.',
        },
        {
          title: 'Work and walk-through',
          desc: 'The job is completed in stages, then checked with you before it is called done.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Haverhill, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local notes, and estimates are requested through the online form.',
    },
    {
      q: 'Which Haverhill neighborhoods do you paint in?',
      a: 'Work is available across the city, including downtown, Bradford, Ayer’s Village, Rocks Village, Mount Washington, the Highlands, Riverside and Ward Hill. Use the form to confirm your address.',
    },
    {
      q: 'Does Haverhill have a historic commission that affects painting?',
      a: 'The city has a Historical Commission and local historic districts such as Rocks Village. Whether a rule applies depends on your address, so check with the commission before choosing exterior colors or materials.',
    },
    {
      q: 'How do I ask for a free estimate for a Haverhill painting job?',
      a: 'Fill out the online form on the site, describing the property and the work. The site works through that form and its chat window, so that is the way to reach the team.',
    },
    {
      q: 'Is my older Haverhill house likely to have lead paint?',
      a: 'If it was built before 1978, it might. Most of the city’s housing is older than that, so lead-safe practices are common on paid work. A test can confirm what is on your walls.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Haverhill',
      href: '/haverhill/interior-painting',
      note: 'Plaster, trim and multi-unit interiors.',
    },
    {
      label: 'Exterior painting in Haverhill',
      href: '/haverhill/exterior-painting',
      note: 'Siding and trim in river-valley weather.',
    },
    {
      label: 'Cabinet refinishing in Haverhill',
      href: '/haverhill/cabinet-refinishing',
      note: 'Refresh a kitchen without replacing it.',
    },
    {
      label: 'Commercial painting in Haverhill',
      href: '/haverhill/commercial-painting',
      note: 'Storefronts, offices and converted buildings.',
    },
    {
      label: 'Painting in Methuen',
      href: '/methuen',
      note: 'Next city along the river to the south.',
    },
  ],
};

export const haverhillPages: LocalPage[] = [interior, exterior, cabinets, commercial];
