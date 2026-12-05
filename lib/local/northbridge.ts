import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * NORTHBRIDGE, MA.
 *
 * Sources opened for this town:
 *  - NPS, Blackstone River Valley NHP, "Whitinsville":
 *    nps.gov/blrv/learn/historyculture/whitinsville.htm
 *  - NPS, "Whitin Working Housing": nps.gov/places/whitin-working-housing.htm
 *  - NRHP summaries for the Whitinsville Historic District (listed 1983) and the
 *    Linwood Historic District (listed 1989), Northbridge
 *  - EPA Lead Renovation, Repair and Painting Program:
 *    epa.gov/lead/renovation-repair-and-painting-program
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Rule',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead Renovation, Repair and Painting Program',
  rules: [
    'EPA reports that roughly three-quarters of U.S. homes built before 1978 still contain some lead-based paint, which is the year lead paint was banned for homes.',
    'Anyone paid to do work that disturbs painted surfaces in a pre-1978 home, childcare facility or preschool must be certified in lead-safe work practices, and that includes sole proprietorships.',
    'Worn or deteriorating lead paint on friction surfaces such as door edges and window sills produces the chips and dust that become a hazard.',
    'Paint that is intact and well maintained is generally not the problem; the risk comes when sanding, scraping or demolition disturbs it.',
  ],
};

export const northbridgeProfile: CityProfile = {
  slug: 'northbridge',
  county: 'Worcester County',
  zips: ['01588 (Whitinsville)', '01534 (Northbridge)'],
  areas: ['Whitinsville', 'Linwood', 'Rockdale', 'Northbridge Center'],
  housing:
    'Northbridge grew around the Whitin family textile and machine-works empire. The National Park Service says the Whitins built nearly 1,000 units of worker housing between the 1820s and the 1920s, starting with three Federal-style workers’ houses on Fletcher Street in 1826. That leaves a town where a large share of the housing is pre-war: company-built row houses, duplexes and tenements in the mill villages, grand proprietor houses, and mid-century capes and ranches added around them.',
  ground:
    'The town sits in the Blackstone River Valley, with the Mumford River running through Whitinsville. Mill villages were built beside falling water, so many older houses sit in low, damp, shaded ground near the river and its mill ponds, while newer neighborhoods sit on higher, drier land. Winters bring repeated freeze and thaw, and valley humidity lingers on north-facing walls.',
  landmarks: [
    'Whitinsville Historic District (National Register, 1983; about 350 structures on roughly 250 acres)',
    'The 1826 Brick Mill that started the Whitin textile business',
    'Linwood Historic District and the 1866 Linwood Cotton Mill (National Register, 1989)',
    'Rockdale Common Housing District',
    'Mumford River',
    'Blackstone River Valley National Historical Park',
  ],
  roads: ['Linwood Avenue', 'Church Street', 'Fletcher Street', 'Route 122', 'Route 146'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'northbridge/interior-painting',
  title: 'Interior Painting in Northbridge, MA: Mill-Era Homes',
  description:
    'Interior painting for Northbridge homes: Whitin-era row houses, tenements and capes. Plaster repair, trim and lead-safe prep done before color.',
  h1: 'Interior Painting for Northbridge Homes, Old and Newer',
  lede:
    'Plaster walls, tall casings and decades of paint layers are normal here. Here is what a Northbridge interior repaint actually involves.',
  intro: [
    'Few Massachusetts towns have a housing story as easy to read as Northbridge. The National Park Service notes that the Whitin family built nearly 1,000 units of worker housing between the 1820s and 1920s, beginning with three Federal-style houses on Fletcher Street in 1826. Walk through Whitinsville, Linwood or Rockdale and you can see the result: rows of company houses, duplexes and tenements, with larger proprietor homes and later capes and ranches filling in around them.',
    'That history decides how interior painting goes. A house that is a century old has been painted many times, patched many times and heated by several different systems. The walls may be plaster over wood lath, the trim may be thick with layers, and the paint under the top coat may be older than 1978. A good interior job in town starts with reading the house, not choosing a color.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a Century of Whitinsville Paint Layers Does to a Room',
      paragraphs: [
        'Most worker houses in the mill villages were built to be plain and repeatable, and they have been repainted by owner after owner. Each coat adds thickness at door edges, window stops and baseboards until moldings lose their crisp profile and doors rub the jamb. Stripping everything is rarely necessary, but feathering and scraping loose edges is, and so is deciding which trim gets full removal and which gets a careful scuff and prime.',
        'Plaster tells its own story. Hairline cracks near door heads and ceiling corners are usually seasonal movement, and they return if they are simply painted over. Larger cracks and sagging patches mean the plaster has let go of the lath. We flag those so you can decide between a patch, reinforcement with fabric tape and a skim, or a conversation about a bigger repair.',
        'Heating history matters too. Kitchens and hallways near old chimneys carry decades of smoke and cooking film. Painting over that without cleaning and a stain-blocking primer is how brown shadows come back through a new white ceiling.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Northbridge Houses',
      intro:
        'Because so much of Northbridge predates 1978, this is the first question to ask any contractor, whatever the job size.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'How One Room Gets Repainted, From Furniture to Final Coat',
      intro: 'The order matters more than the paint. Here is the sequence a careful interior crew follows.',
      steps: [
        {
          title: 'Walk the room and test the doubtful spots',
          desc: 'Look at ceilings for stains, corners for cracks, and window sills for peeling. In an older home, ask about lead testing before any sanding begins.',
        },
        {
          title: 'Protect the floors and contain the dust',
          desc: 'Original pine and oak floors are common in older Northbridge homes. Heavy drop cloths, taped edges and sealed doorways keep dust and spatter off them.',
        },
        {
          title: 'Repair before you prime',
          desc: 'Patch plaster, re-caulk trim joints, fill nail holes and spot-prime repairs so the final sheen is even and the patches do not flash through.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Use a stain-blocking primer over smoke, water and tannin stains and a bonding primer over glossy old enamel. Fresh plaster needs its own sealer.',
        },
        {
          title: 'Cut in, roll, then recoat',
          desc: 'Ceilings first, then walls, then trim. Two finish coats give depth and cover, and the second coat is where color and sheen even out.',
        },
        {
          title: 'Walk it in daylight',
          desc: 'Check the room at the end with the lights off and the shades open. Raking daylight shows lap marks and missed spots that lamps hide.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms in a Northbridge Duplex or Tenement That Need Extra Thought',
      intro: 'Older multi-unit and worker-style houses have layouts and wear patterns that new homes do not.',
      items: [
        {
          title: 'Narrow stairwells',
          text: 'Steep, tight stairs have dense trim and wall surfaces that take a lot of abuse. They need scaffolding or planks set up safely and a scuff-resistant finish.',
        },
        {
          title: 'Shared walls between units',
          text: 'In a duplex, painting one side only means matching a wall that the neighbor also sees. Agree on color and sheen with the other owner first.',
        },
        {
          title: 'Small kitchens with tall ceilings',
          text: 'Cooking moisture rises and stains upper walls. Use a washable satin and a ceiling paint that tolerates moisture, and fix any vent that dumps steam into the room.',
        },
        {
          title: 'Bathrooms without fans',
          text: 'Many older bathrooms only have a window. Paint blisters where steam sits, so a fan or a reliably opened window matters as much as the product.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Plaster, Drywall and Trim in Older Houses',
      intro: 'Sheen decides how much surface flaws show, so older, wavy walls usually want less shine.',
      columns: ['Surface', 'Sheen that works', 'Why', 'Watch for'],
      rows: [
        [
          'Original plaster walls',
          'Flat or matte',
          'Hides waves and patched areas better than any higher sheen.',
          'Scuffs show more, so keep touch-up paint labeled.',
        ],
        [
          'Newer drywall additions',
          'Eggshell',
          'Easier to wipe in family rooms and hallways.',
          'Seams and joint compound can flash under glossy paint.',
        ],
        [
          'Window and door casings',
          'Satin or semi-gloss',
          'Washable, and defines the trim against the wall color.',
          'Gloss highlights every dent in old wood.',
        ],
        [
          'Kitchens and baths',
          'Satin',
          'Tolerates wiping and humidity without looking shiny.',
          'Do not paint over grease without degreasing first.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to an Interior Painter Before Scheduling Work',
      intro: 'Short, direct questions that separate a thorough job from a quick one.',
      items: [
        'Was my house built before 1978, and how will you handle lead-safe prep?',
        'How do you deal with cracked plaster and loose paint on trim?',
        'Which primer goes on my stained ceiling, and why?',
        'How do you protect original wood floors and stair treads?',
        'Do you paint trim, doors and ceilings, or only walls?',
        'How many finish coats are included, and on which surfaces?',
        'Who moves and covers the furniture, and where does it go?',
        'What happens with touch-ups after the final walk-through?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Interior Work Fits a Northbridge Year',
      intro: 'Interior painting is less weather-dependent than exterior work, but the calendar still matters.',
      items: [
        {
          title: 'Late-winter lull',
          text: 'Heated homes are dry, and schedules are often open. It is a good time for full-room work, as long as you can air out the house.',
        },
        {
          title: 'Damp March into April',
          text: 'Open windows help paint cure, but damp spring air in valley houses can slow drying. Check humidity before painting plaster.',
        },
        {
          title: 'Humid July stretch',
          text: 'Humid weeks lengthen dry times in rooms near the river. Run fans or a dehumidifier and avoid recoating too early.',
        },
        {
          title: 'Pre-holiday autumn',
          text: 'A popular time before the holidays. Book early if you want the rooms done before guests arrive.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Northbridge house was built in the 1920s. Is it safe to paint inside?',
      a: 'Intact paint is generally not the hazard; the risk comes from disturbing it by sanding, scraping or demolition. Any paid contractor working on a pre-1978 home must follow lead-safe work practices under the EPA RRP rule, so ask about certification before sanding starts.',
    },
    {
      q: 'Should I paint over cracked plaster or repair it first?',
      a: 'Repair it first. Painting over cracks hides them for a few weeks, and then the seasonal movement brings them back. Small hairlines can be filled and taped, while larger separations from the lath need a proper patch.',
    },
    {
      q: 'Do I need to remove all the old paint from my trim?',
      a: 'Usually not. Loose and peeling paint has to come off, and rough edges are feathered smooth. Sound old paint is scuffed, cleaned and primed. Full stripping is for trim where layers have buried the profile or where paint is failing everywhere.',
    },
    {
      q: 'What color works in a dark, small room in an older house?',
      a: 'Light, warm neutrals help, but sheen and light direction matter as much as color. Test two or three samples on the wall and look at them morning and evening before choosing, because old windows and shaded streets change how a color reads.',
    },
    {
      q: 'Can you paint just one side of a duplex?',
      a: 'Yes. The things to settle are whether any shared wall or stairwell will visibly change color for your neighbor, who covers shared hallway areas, and whether the existing paint on the other side will be matched or left alone.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Northbridge',
      href: '/northbridge/cabinet-refinishing',
      note: 'Kitchen updates often go together with a wall repaint.',
    },
    {
      label: 'Exterior painting in Northbridge',
      href: '/northbridge/exterior-painting',
      note: 'The outside of a mill-era house has its own prep rules.',
    },
    {
      label: 'Interior painting guide for Massachusetts homes',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'Primers, sheen and planning in more depth.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe the rooms and the age of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'northbridge/exterior-painting',
  title: 'Exterior Painting in Northbridge, MA: Valley Weather',
  description:
    'Exterior painting for Northbridge houses near the Mumford River: clapboard prep, shaded north walls, freeze-thaw and lead-safe scraping on pre-1978 homes.',
  h1: 'Exterior Painting for Northbridge Houses in the Blackstone Valley',
  lede:
    'River-valley damp, shaded mill-village lots and a century of old paint decide how long an exterior job lasts here.',
  intro: [
    'Northbridge sits in the Blackstone River Valley, and the Mumford River runs through Whitinsville. The mill villages were built beside falling water, which means many of the oldest houses stand on low, damp, shaded ground, while newer capes and ranches sit on higher and drier lots. The same town therefore asks two very different things of exterior paint.',
    'Add Massachusetts winters, with repeated freeze and thaw, and a housing stock that includes company-built row houses, duplexes and proprietor homes from the 1820s through the 1920s, and a repaint becomes more about preparation than about the color on the can. This page covers what to look for on a Northbridge house before anyone opens a bucket.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why Houses Near the Mumford River Peel Differently',
      paragraphs: [
        'Moisture is the quiet enemy of exterior paint. Walls that stay damp because of shade, nearby water or a missing gutter push vapor and liquid water against the back of the paint film. The film blisters, lifts and peels, often in the same spots year after year. North-facing walls and the lower few feet of siding closest to the ground show it first.',
        'A house on a higher, open lot in a newer part of town dries quickly after rain and sees more direct sun. There the common failure is different: chalking, fading and cracked caulk on the south and west walls. Knowing which kind of lot you have tells you which problem to expect and which prep step deserves the most attention.',
        'Freeze and thaw adds a mechanical load. Water that enters a hairline crack at a window corner or butt joint expands as it freezes and pries the paint loose. Sealing those joints before painting does more for longevity than an extra coat on the open wall.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Around Checks Before Anyone Quotes Your Whitinsville Exterior',
      intro: 'Do this on a dry day, from the ground, with a notepad.',
      items: [
        'Look along each wall for bubbles, flaking and bare gray wood, and note which compass sides they cluster on.',
        'Press a screwdriver tip gently into the lowest clapboards and window sills; soft wood means rot to repair before paint.',
        'Check gutters and downspouts for overflow stains, because a leaking gutter wets the same wall repeatedly.',
        'Find where shrubs, vines or stacked wood touch the siding and keep moisture against it.',
        'Look at caulk at corners, trim joints and around windows for cracks or gaps.',
        'Ask when the house was built; if it predates 1978, lead-safe scraping rules apply to paid work.',
        'Notice any chimney, porch or bulkhead where flashing meets siding.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Exterior Paint: The Federal Lead-Safe Rule',
      intro:
        'Exterior scraping and sanding throws chips onto the ground and into the neighbor’s yard, which is why the rule covers exteriors too.',
      permit: RRP,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Across Northbridge and What Each Needs',
      intro: 'Surface material changes the prep, the primer and how long the finish holds.',
      columns: ['Siding', 'Where you tend to see it', 'Prep that matters', 'Common trouble'],
      rows: [
        [
          'Wood clapboard',
          'Mill-village row houses, duplexes and older proprietor homes',
          'Scrape loose paint, spot-prime bare wood, replace rotten boards, caulk joints',
          'Peeling at the lower courses and window sills',
        ],
        [
          'Wood shingle',
          'Some older capes and Victorian detailing',
          'Brush off dirt, treat mildew, prime bare shingles',
          'Absorbs paint unevenly and cups in the sun',
        ],
        [
          'Aluminum or vinyl added over wood',
          'Mid-century updates to older houses',
          'Wash thoroughly; check that the surface can be painted at all',
          'Faded color and chalking, and hidden rot behind it',
        ],
        [
          'Brick and masonry',
          'Mill buildings, foundations and chimneys',
          'Clean, repair mortar, use a breathable masonry coating',
          'Trapped moisture if sealed with a non-breathable coat',
        ],
        [
          'Fiber-cement or composite boards',
          'Newer additions and replacement siding',
          'Wash, prime cut edges, use a flexible exterior coating',
          'Peeling at cut ends and nail heads',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Washing to the Last Window Sash on a Mill-Era Exterior',
      intro: 'A realistic order of work for a wood house.',
      steps: [
        {
          title: 'Wash away mildew and dirt',
          desc: 'Shaded, damp walls grow mildew that paint will not stick to. Clean it off with a gentle wash and let the siding dry fully.',
        },
        {
          title: 'Contain the chips',
          desc: 'On pre-1978 houses, ground cover and careful collection keep paint debris out of garden beds and the yard.',
        },
        {
          title: 'Scrape and sand to a sound edge',
          desc: 'Remove loose paint until what remains is firmly attached, then feather the edges so ridges do not telegraph through.',
        },
        {
          title: 'Repair rot and open joints',
          desc: 'Replace or fill damaged wood and caulk gaps that will take water. Set nail heads and fill dents.',
        },
        {
          title: 'Prime bare and repaired wood',
          desc: 'Bare spots and patches get a primer matched to the surface so the finish coat dries evenly and bonds.',
        },
        {
          title: 'Apply two finish coats',
          desc: 'A second coat builds film thickness where weather is hardest. Trim and doors often get a different sheen than the walls.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing Weeks for Painting a Northbridge House',
      intro: 'Exterior paint needs dry surfaces and moderate temperatures to cure.',
      items: [
        {
          title: 'After the melt',
          text: 'Walls stay wet after the melt, so wait until siding is truly dry. Late spring is often the first dependable window.',
        },
        {
          title: 'June windows',
          text: 'Good drying conditions, but valley humidity and sudden storms interrupt work. Schedules fill early in the season.',
        },
        {
          title: 'Dewy August mornings',
          text: 'Warm days and cool nights can leave dew on shaded walls in the morning. Painting starts later on the north side.',
        },
        {
          title: 'September lull',
          text: 'Often a favorable stretch with lower humidity. Watch overnight lows, since cold slows curing and traps moisture.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems Specific to Older Northbridge Exteriors',
      items: [
        {
          title: 'Layered old coatings',
          text: 'Decades of paint can crack in alligator patterns. Whether to strip or feather depends on how well the lower layers hold.',
        },
        {
          title: 'Shared walls on duplexes',
          text: 'Where two owners share one side of a building, agree on color and timing so the finish looks consistent.',
        },
        {
          title: 'Tight lot lines',
          text: 'Company housing was laid out compactly. Ladders, staging and drop cloths need planning near fences and neighboring walls.',
        },
        {
          title: 'Brick-to-wood transitions',
          text: 'Where a wood addition meets brick, flashing and sealant failures let water behind the paint.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know if my Whitinsville house needs scraping or just a wash and coat?',
      a: 'If the existing paint is firmly attached and only dirty or faded, a thorough wash, spot priming and new coats may be enough. If it peels, bubbles or lifts when you press on it, the loose areas have to be removed first.',
    },
    {
      q: 'Why does the north side of my house peel faster than the south?',
      a: 'North walls get little direct sun, so they stay damp and grow mildew. Moisture trapped behind paint lifts it. Cleaning, drying, sealing joints and fixing water sources matter more there than on sun-baked walls.',
    },
    {
      q: 'Does my pre-1978 house need special handling for exterior scraping?',
      a: 'Paid work that disturbs painted surfaces in a pre-1978 home falls under the EPA RRP rule, which requires lead-safe work practices and a certified firm. Ask about this before the scraping begins.',
    },
    {
      q: 'Can I paint over vinyl or aluminum siding on my older house?',
      a: 'Sometimes, but it depends on the condition and the product. Check that the siding is clean and sound. Often the better question is what moisture or rot sits behind it.',
    },
    {
      q: 'What is the best month to repaint outside in the Blackstone Valley?',
      a: 'There is no single best month. Look for stretches of dry days, moderate temperatures and low overnight humidity, usually late spring through early fall. Avoid painting wet or very cold surfaces.',
    },
    {
      q: 'Should I fix rotted trim before or after painting?',
      a: 'Before. Paint over soft wood fails quickly and hides the problem. Replace or repair rotted boards and sills, prime the repair, then paint.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Northbridge',
      href: '/northbridge/interior-painting',
      note: 'Inside the same century-old house, trim and plaster come first.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product choices for freeze-thaw and humidity.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What to know before scraping a pre-1978 exterior.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and the house age through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'northbridge/cabinet-refinishing',
  title: 'Cabinet Refinishing in Northbridge, MA Kitchens',
  description:
    'Cabinet refinishing for Northbridge kitchens, from mill-era duplex layouts to 1970s ranches: prep, finishes, and when to refinish instead of replace.',
  h1: 'Refinishing Kitchen Cabinets in Northbridge Homes',
  lede:
    'A Whitinsville tenement kitchen and a ranch kitchen near Route 146 need different answers to the same question: refinish or replace?',
  intro: [
    'Kitchens in Northbridge span almost two centuries. Company-built worker houses from the Whitin era were designed with small, plain kitchens, and many have been remodeled several times since. Mid-century capes and ranches added around the mill villages often carry their original wood or laminate cabinets, with a layout that has worked for decades.',
    'Replacing all of that is expensive, and the layout is often fine. Refinishing keeps the boxes in place and changes how they look and how they hold up. This page explains how it works, when it makes sense and what to ask.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Choosing for an Older Northbridge Kitchen',
      intro: 'The right path depends on the condition of the boxes and what bothers you about the room.',
      columns: ['Option', 'Good fit when', 'Not a fit when', 'What it changes'],
      rows: [
        [
          'Refinish (paint or finish existing doors and boxes)',
          'Boxes are solid, doors are sound, layout works',
          'Boxes are sagging, water-damaged or poorly sized',
          'Color, sheen and surface protection',
        ],
        [
          'Reface (new door fronts over existing boxes)',
          'You want a different door style',
          'Boxes are failing or you want a new layout',
          'Door style plus color',
        ],
        [
          'Replace',
          'The layout needs to change or boxes are failing',
          'The budget is limited and the layout works',
          'Everything, including the footprint',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Kitchens From the Whitin Era and After Tend to Look Like',
      paragraphs: [
        'The National Park Service records that the Whitins built nearly 1,000 housing units between the 1820s and 1920s. Many of those row houses, duplexes and tenements have small kitchens that were enlarged, updated or reconfigured by later owners. You often find a mix of cabinet generations in one room: an old built-in pantry, a 1950s run of painted wood and a newer laminate section.',
        'Mid-century homes around the older villages usually have flat or shaker-style wood doors with a thick factory finish. Those finishes need proper degreasing and de-glossing, because decades of cooking film sits on them, especially around the stove and above the range.',
        'In any kitchen built before 1978, painted surfaces may include lead-based paint. Cabinets that were painted by earlier owners and are being sanded should be treated with the same caution as trim.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Moves From Hinges to Cure Time',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Doors and drawer fronts come off in order, numbered, with hinges and pulls kept together so they return to the same opening.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Kitchen grease blocks adhesion. Cleaners made for cabinets remove it before any sanding.',
        },
        {
          title: 'Repair dents, gouges and open joints',
          desc: 'Fill chips, tighten loose joints and replace cracked panels so the finish is smooth.',
        },
        {
          title: 'Scuff-sand and prime',
          desc: 'A bonding primer gives the new coating something to grip, especially over glossy or laminate surfaces.',
        },
        {
          title: 'Apply the finish in thin coats',
          desc: 'Cabinet coatings level best when applied thin, with light sanding between coats, in a clean, dust-controlled area.',
        },
        {
          title: 'Let it cure before reinstalling',
          desc: 'A surface that feels dry is not yet hard. Allow cure time before hanging doors and loading shelves.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Layouts in Northbridge Homes and What They Mean for the Work',
      items: [
        {
          title: 'Galley and narrow kitchens in row houses',
          text: 'Tight spaces mean doors open close to each other. Plan which direction doors swing and protect nearby surfaces carefully.',
        },
        {
          title: 'Eat-in kitchens in capes and ranches',
          text: 'Larger runs of cabinets show color differences clearly. Choose one finish and sheen for the whole room.',
        },
        {
          title: 'Kitchens with a pantry or built-in hutch',
          text: 'Original built-ins have character worth keeping. They can be refinished to match, or in a deliberate contrast.',
        },
        {
          title: 'Kitchens that open to a dining room',
          text: 'The cabinets are visible from the next room, so the finish should work with that room’s trim and walls.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With the Painter Before Your Doors Come Off',
      items: [
        'Are the doors, drawer fronts and boxes all being refinished, or only some?',
        'How will the inside of the boxes be treated?',
        'Which primer and finish type will be used over my cabinet material?',
        'Where will the doors be sprayed, brushed or rolled, and how is dust controlled?',
        'How long until I can use the kitchen again, and when can hardware be reinstalled?',
        'Will the house age trigger lead-safe practices?',
        'What happens with chips or touch-ups later?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Humidity and Heat Affect a Northbridge Cabinet Job',
      items: [
        {
          title: 'January kitchens',
          text: 'Dry heated air helps cure, but closed windows trap fumes. Ventilation is needed for oil and solvent finishes.',
        },
        {
          title: 'Shoulder months',
          text: 'Moderate weather suits most coatings. Windows can be opened to move air.',
        },
        {
          title: 'Sticky valley summers',
          text: 'Humid valley air slows drying. Cure times may lengthen, so rushing hardware back on can leave marks.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my 1950s Northbridge kitchen cabinets be refinished instead of replaced?',
      a: 'Often yes, if the boxes are sound and the doors are not warped or water damaged. Refinishing works when you like the layout and want a new color and a durable surface.',
    },
    {
      q: 'Will refinishing hide the wear around the stove and sink?',
      a: 'Repairs and filler can smooth most wear, but severe swelling from water cannot be disguised. Damaged panels may need replacement before finishing.',
    },
    {
      q: 'Is thermofoil on my Whitinsville kitchen doors a candidate for new coating?',
      a: 'In many cases, with the right bonding primer and prep. Peeling or heat-damaged thermofoil is harder, and it may be better to replace those doors.',
    },
    {
      q: 'Do I have to move out during the work?',
      a: 'Not necessarily, but the kitchen will be limited while doors are off and curing. Plan for meals elsewhere on some days.',
    },
    {
      q: 'Is lead a concern when refinishing old cabinets?',
      a: 'In pre-1978 homes, painted cabinets may contain lead paint. The EPA RRP rule applies to paid work that disturbs painted surfaces in such homes, so ask about lead-safe practices.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Northbridge',
      href: '/northbridge/interior-painting',
      note: 'Walls and trim around the cabinets.',
    },
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper look at the cost-versus-result question.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'Sheen choices for cabinet doors.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your layout and cabinet material in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'northbridge/commercial-painting',
  title: 'Commercial Painting in Northbridge, MA Businesses',
  description:
    'Commercial painting for Northbridge shops, offices and mill-conversion space: occupied scheduling, durable coatings and worker-safe prep in Whitinsville.',
  h1: 'Commercial Painting for Northbridge Businesses and Mill Buildings',
  lede:
    'From storefronts in Whitinsville to converted mill space near the Mumford River, here is how commercial painting works in town.',
  intro: [
    'Northbridge business life is spread across the village centers, the Route 122 and Route 146 corridors and the older mill buildings that gave the town its start. The 1826 Brick Mill in Whitinsville and the 1866 Linwood Cotton Mill are reminders that many commercial buildings here are old, brick or heavy-timber structures, rather than modern boxes.',
    'That affects how commercial painting is planned. Old brick and plaster need different coatings than new drywall, occupied spaces need work scheduled around customers and staff, and some buildings sit inside the Whitinsville Historic District. This page covers the planning questions a Northbridge owner or property manager should ask.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types Around Whitinsville, Linwood and Route 122',
      intro: 'Different buildings call for different coatings and schedules.',
      items: [
        {
          title: 'Village storefronts',
          text: 'Street-facing businesses need exterior doors, trim and signage backgrounds repainted without blocking customer entry. Short work windows matter.',
        },
        {
          title: 'Brick-and-timber mill floors',
          text: 'Brick, heavy timber and tall ceilings call for masonry-safe coatings, lifts or scaffolding and careful dust control.',
        },
        {
          title: 'Quiet suites and waiting rooms',
          text: 'Quiet, low-odor work and clean edges matter. Common walls and waiting areas get heavy use and need washable finishes.',
        },
        {
          title: 'Multi-unit and mixed-use buildings',
          text: 'Stairwells, hallways and shared entries are used by tenants all day, so work is divided and sequenced.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Business That Stays Open: A Working Sequence',
      steps: [
        {
          title: 'Agree on zones and hours',
          desc: 'Divide the space into areas that can close for a shift. Many businesses prefer evenings, early mornings or slow days.',
        },
        {
          title: 'Protect fixtures and flooring',
          desc: 'Cover counters, shelving, inventory and floors, and keep paths to exits clear.',
        },
        {
          title: 'Prep surfaces for the use they get',
          desc: 'Clean, patch and prime according to the surface. High-contact areas get more attention than ceilings.',
        },
        {
          title: 'Paint low-odor where people are working',
          desc: 'Choose coatings and ventilation to match an occupied space, and flag any areas with sensitive customers or staff.',
        },
        {
          title: 'Close out with a walkthrough',
          desc: 'Walk the finished zone before reopening it, note touch-ups and confirm the area is clean.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Coating by the Wear a Commercial Surface Takes',
      columns: ['Surface', 'Typical coating approach', 'Reason', 'Watch for'],
      rows: [
        [
          'Interior walls in customer areas',
          'Durable, washable finish in satin or eggshell',
          'Scuffs and cleaning are constant',
          'Touch-up paint may not blend on high sheen',
        ],
        [
          'Ceilings and exposed structure',
          'Flat or matte, sometimes sprayed',
          'Hides flaws and reduces glare',
          'Overspray on fixtures and inventory',
        ],
        [
          'Doors, rails and frames',
          'Semi-gloss or specialty enamel',
          'Handled all day',
          'Needs full cure before heavy use',
        ],
        [
          'Brick and masonry exteriors',
          'Breathable masonry coating after repair',
          'Allows trapped moisture to escape',
          'Sealing in damp masonry can cause failure',
        ],
        [
          'Metal railings and steel',
          'Rust-inhibiting primer and enamel',
          'Weather and salt exposure',
          'Missed rust bleeds through quickly',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Working in and Near the Whitinsville Historic District',
      paragraphs: [
        'The Whitinsville Historic District was listed on the National Register of Historic Places in 1983 and includes about 350 structures across roughly 250 acres. National Register listing is an honor and a research record, not on its own a rule that governs exterior paint colors. Still, owners of buildings in and around the district often want finishes that suit the historic character of the streetscape.',
        'Before a commercial exterior repaint, check with the Town of Northbridge about any local requirements that may apply to your property, such as sign or building permits, and discuss any landlord or tenant lease terms about color and signage. A local design review rule for exterior paint has not been confirmed here, so verify this with the town before work.',
        'Old brick needs special care. Painting a previously unpainted masonry wall is nearly irreversible, and trapped moisture can damage brick. Owners should discuss cleaning and breathable coatings before deciding to coat bare masonry.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Property Manager’s Checklist Before Approving a Commercial Repaint',
      items: [
        'Who decides colors and sheens for shared and tenant areas?',
        'When can each zone be closed, and for how long?',
        'Are there child-occupied spaces or pre-1978 painted surfaces in the building?',
        'How will egress, fire exits and accessibility paths stay clear?',
        'What coatings suit the traffic and cleaning schedule in each area?',
        'Who handles furniture, inventory and wall hangings?',
        'How are touch-ups handled after the walkthrough?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Business Painting Around the Northbridge Calendar',
      items: [
        {
          title: 'Quiet weeks after New Year',
          text: 'Interior work is practical, and many retailers have quieter weeks after the holidays.',
        },
        {
          title: 'Storefront refresh season',
          text: 'Start exterior planning once walls dry. Book early for storefront refreshes before busier months.',
        },
        {
          title: 'Hot-weather exteriors',
          text: 'Good for exterior work. Interior painting should account for humid weather and slow curing.',
        },
        {
          title: 'Pre-holiday business push',
          text: 'A strong season for exteriors before cold weather and for interior work ahead of the holidays.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Northbridge store stay open during painting?',
      a: 'Often yes, if work is done in zones or off-peak hours. The details depend on the space, the paint and how much of the building customers use.',
    },
    {
      q: 'Do I need a permit to repaint my Whitinsville storefront?',
      a: 'Painting alone often does not need one, but signs, scaffolding or structural repairs might. Check with the Town of Northbridge for your specific property.',
    },
    {
      q: 'Can old mill brick be painted?',
      a: 'It can, but it is a major decision. Painted brick is hard to reverse and trapped moisture can damage it, so repair and use a breathable coating if you proceed.',
    },
    {
      q: 'Which finish stands up to a busy waiting room?',
      a: 'A washable satin or eggshell is common for walls, with semi-gloss on doors and trim. Test a patch and see how it cleans.',
    },
    {
      q: 'Does the lead rule apply to commercial buildings?',
      a: 'The EPA RRP rule covers pre-1978 homes, childcare facilities and preschools. If your building includes child-occupied space and was built before 1978, ask about lead-safe practices.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Northbridge',
      href: '/northbridge/exterior-painting',
      note: 'Siding and masonry exposure in the valley.',
    },
    {
      label: 'Painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling in more depth.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The nearest large commercial market.',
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
  key: 'northbridge',
  title: 'Painters in Northbridge, MA: Whitinsville and Beyond',
  description:
    'Painting in Northbridge, MA: mill-village houses, Whitinsville, Linwood and Rockdale. Interior, exterior, cabinet and commercial painting explained.',
  h1: 'Painting in Northbridge, Massachusetts',
  lede:
    'A town built by one family’s mills, with housing from the 1820s onward. Here is how that shapes painting work across Northbridge.',
  intro: [
    'Northbridge is a Worcester County town of several villages: Whitinsville, Linwood, Rockdale and the town center. The National Park Service describes how the Whitin family built nearly 1,000 units of worker housing from the 1820s through the 1920s, and that stock still defines much of the town.',
    'Painting here means working with old plaster, layered trim, brick mills and river-valley moisture, along with mid-century homes and newer additions. Use this page as a map to the four services and to what a Northbridge owner should know first.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services for Northbridge Properties',
      items: [
        {
          title: 'Plaster rooms and layered trim',
          text: 'Plaster, trim and room-by-room repainting in mill-era and newer homes, with lead-safe prep where it applies.',
        },
        {
          title: 'Clapboard, brick and weather',
          text: 'Siding, trim and masonry exposed to valley damp and freeze-thaw, with season planning.',
        },
        {
          title: 'Worker-house and ranch kitchens',
          text: 'Kitchens in worker houses and ranches, and when refinishing makes more sense than replacing.',
        },
        {
          title: 'Village storefronts and mill suites',
          text: 'Storefronts, offices and mill-conversion space, scheduled around occupied hours.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Villages, Mills and the Housing They Left',
      paragraphs: [
        'The Whitinsville Historic District, listed on the National Register in 1983, covers about 350 structures on roughly 250 acres. The Linwood Historic District followed in 1989 and includes the 1866 Linwood Cotton Mill. Rockdale has its own common housing district. Together they give the town a recognizable stock of company houses, duplexes, tenements and larger proprietor homes.',
        'Beyond those villages, mid-century capes and ranches fill the roads leading toward Route 122 and Route 146. These homes usually have drywall, simpler trim and drier ground, which changes the prep list for painting.',
        'If your property is a pre-1978 home, childcare facility or preschool, ask any painter about EPA lead-safe certification before sanding or scraping begins. The federal Renovation, Repair and Painting rule applies to paid work that disturbs painted surfaces in those buildings, and the interior and exterior pages explain what that involves in practice.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Old Village House Versus Newer Neighborhood: What Changes',
      columns: ['Question', 'Mill-village house', 'Mid-century or newer house'],
      rows: [
        ['Typical wall surface', 'Plaster on lath, many repairs', 'Drywall, fewer repairs'],
        ['Paint age', 'Many layers, possibly lead-containing', 'Fewer layers, often post-1978 additions'],
        ['Ground and moisture', 'Low, shaded, damp near river', 'Higher, drier, more sun'],
        ['Main exterior risk', 'Peeling from moisture and rot', 'Fading and cracked caulk'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'How the Blackstone Valley Calendar Steers Painting Plans',
      intro: 'Where in the year a job lands changes what is practical in Northbridge.',
      items: [
        {
          title: 'Snow months',
          text: 'Exterior painting waits. Interior rooms, cabinets and commercial suites are the realistic winter jobs, with enough ventilation for curing.',
        },
        {
          title: 'River-damp spring',
          text: 'Mill-village walls near the Mumford River stay wet longer. Plan outside work for when siding has truly dried.',
        },
        {
          title: 'Dry stretch of summer and early autumn',
          text: 'The most dependable weather for clapboard and masonry, and the busiest for scheduling, so decide scope early.',
        },
        {
          title: 'Late autumn before the holidays',
          text: 'A common time for interior refreshes and kitchen work, ahead of guests arriving.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Starting a Northbridge Painting Project in Four Moves',
      steps: [
        {
          title: 'Note the house age and any water problems',
          desc: 'These two facts drive almost every prep decision.',
        },
        {
          title: 'List inside, outside, cabinets and trim',
          desc: 'Deciding the full scope up front lets the work be sequenced sensibly.',
        },
        {
          title: 'Ask about lead-safe practices',
          desc: 'Do this before anyone sands or scrapes anything.',
        },
        {
          title: 'Send photos with the free estimate form',
          desc: 'Pictures of problem areas help the estimate reflect real conditions.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Local Details Worth Mentioning in Your Estimate Request',
      items: [
        'Which village or neighborhood the property is in.',
        'Approximate year built and any additions.',
        'Siding type and any visible rot or peeling.',
        'Plaster or drywall inside, and any cracks.',
        'Whether the building is a duplex or shares walls.',
        'For businesses, opening hours and tenant access needs.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Where in Northbridge does your painting work apply?',
      a: 'Painting is offered across Massachusetts, including the Northbridge villages of Whitinsville, Linwood and Rockdale. Use the form to confirm your address.',
    },
    {
      q: 'Is Northbridge house paint different from other Worcester County towns?',
      a: 'The paint itself is not, but the houses are. Mill-village homes have older plaster, layered trim and damper lots, so prep takes more attention.',
    },
    {
      q: 'Do Whitinsville historic district houses need special paint colors?',
      a: 'National Register listing is mainly a recognition; it does not set paint colors on its own. Check with the town about any local rules for your property.',
    },
    {
      q: 'Which should I paint first, inside or outside?',
      a: 'Exterior work depends on weather, so many owners start there in the warm months, and do interiors in colder ones. Either order works.',
    },
    {
      q: 'How do I request an estimate for a Northbridge project?',
      a: 'Use the free estimate form on the site and describe the property, the surfaces and the age of the building.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Northbridge',
      href: '/northbridge/interior-painting',
      note: 'Plaster, trim and room repainting.',
    },
    {
      label: 'Exterior painting in Northbridge',
      href: '/northbridge/exterior-painting',
      note: 'Valley weather and siding.',
    },
    {
      label: 'Cabinet refinishing in Northbridge',
      href: '/northbridge/cabinet-refinishing',
      note: 'Kitchen updates.',
    },
    {
      label: 'Commercial painting in Northbridge',
      href: '/northbridge/commercial-painting',
      note: 'Storefronts and mill space.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Start with the online form.',
    },
  ],
};

export const northbridgePages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const northbridgeHub: LocalPage = hub;
