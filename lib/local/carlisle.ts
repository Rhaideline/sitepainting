import type { CityProfile, LocalPage } from './types';

/*
 * CARLISLE, MA — painting content.
 *
 * Research notes. The town website was unreachable when this was written, so
 * no permit box is included: nothing here claims a rule from a page that was
 * not opened. Facts used come from search results:
 *  - Median year built about 1976, roughly 13% of homes before the 1940s,
 *    overwhelmingly single-family detached (Point2Homes / census-based tables).
 *  - ZIP 01741, Middlesex County.
 *  - Town of Carlisle search listing: a local historic district with Concord
 *    Street addresses, reviewed by the Historical Commission, which reviews
 *    exterior changes visible from a street or public place.
 *  - Great Brook Farm State Park lies in Carlisle; Routes 27 and 225 cross town.
 */

export const carlisleProfile: CityProfile = {
  slug: 'carlisle',
  county: 'Middlesex County',
  zips: ['01741'],
  areas: ['Carlisle Center', 'the Concord Street historic district area'],
  housing:
    'Carlisle is almost entirely single-family detached housing. The median home was built around 1976 and about 13% of homes predate the 1940s, so the town mixes antique farmhouses and center-village houses with a large body of 1960s to 1980s colonials, capes, ranches and contemporaries on big wooded lots.',
  ground:
    'A low-density, heavily wooded and conservation-rich town: many houses sit under mature oaks and pines or beside fields and wetland, which keeps siding shaded, damp and prone to mildew and algae.',
  landmarks: ['Great Brook Farm State Park', 'Carlisle Center', 'Concord Street historic district'],
  roads: ['Route 27', 'Route 225', 'Concord Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'carlisle/interior-painting',
  title: 'Interior Painting in Carlisle, MA: 1976 Homes & Older',
  description:
    'Interior painting for Carlisle, MA homes: antique farmhouse plaster, 1970s colonial trim, lead-safe prep for pre-1978 rooms and clean, protected work.',
  h1: 'Interior Painting for Carlisle Homes',
  lede:
    'Walls, ceilings and trim in Carlisle houses that range from center-village antiques to big 1970s colonials, with prep matched to what is under the paint.',
  intro: [
    'Carlisle is a town of single-family houses, and the age mix matters more inside than out. The median home dates to about 1976, so a typical interior here has builder-grade drywall, stained or painted colonial trim and a few layers of aging finish. Roughly one house in eight predates the 1940s, and those rooms are a different job: plaster walls, wide pine floors, window casings that have been painted many times.',
    'Interior painting here is rarely a quick roll of two coats. Large homes on wooded lots tend to have tall foyers, long hallways, open stair halls and a lot of trim per room. This page explains how we think about those spaces, what changes when a house is older than 1978, and what to ask any painter before they open a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Carlisle Interior, and What Each Needs',
      paragraphs: [
        'The 1970s and 1980s house is the common case. Drywall is generally flat and sound, but it has usually seen one or two repaints with whatever was cheapest, and the trim is where the history shows: dark stain turned orange, or gloss enamel yellowed beside a south window. The work is mostly about scuffing, caulking open trim joints, spot-priming stains and choosing finishes that will not flash in raking light from large windows.',
        'The antique house is the careful case. Plaster over lath moves with the seasons and cracks along the same lines every winter, and old plaster can be rough, wavy or chalky. Skipping a bonding primer or a skim repair means the new paint peels off in sheets within a few seasons. Old trim may carry thick layers of oil-based enamel, and patching it well is often a better answer than stripping it.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms That Take More Work Than They Look',
      intro: 'In larger Carlisle houses, a few spaces eat up time before any color goes on.',
      items: [
        {
          title: 'Two-story entry and stair hall',
          text: 'Tall walls need scaffolding or a proper extension setup, not a ladder wobbling on a stair. Plan for access, then a clean cut line where the hall wall meets the stair stringer.',
        },
        {
          title: 'Paneled dens and pine-paneled family rooms',
          text: 'Many 1970s houses have knotty-pine or veneer paneling. It can be painted, but knots bleed and gloss needs deglossing, so primer choice decides whether it looks smooth or blotchy.',
        },
        {
          title: 'Kitchens and baths where moisture lingers',
          text: 'Moisture in kitchens and baths calls for a washable finish and bathroom ventilation that actually vents. Painting over a failing fan problem just repeats the peeling.',
        },
        {
          title: 'Beadboard and wainscot in older homes',
          text: 'Detailed millwork collects dust, old wax and paint buildup in grooves. Cleaning and light sanding in every groove is the labor that makes a finish look crisp.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Lead-Safe Habits Before Sanding a Pre-1978 Room',
      intro: 'With a median build year around 1976, many Carlisle houses fall on the wrong side of the 1978 line for lead paint.',
      steps: [
        {
          title: 'Know the age before you scrape',
          desc: 'If your house or the room’s trim predates 1978, assume old layers may contain lead until a test says otherwise. Ask the painter how they handle that, not whether they have heard of it.',
        },
        {
          title: 'Contain the room',
          desc: 'Plastic sheeting over doors and vents, floors covered, and work done so dust does not travel to bedrooms or kitchens is the baseline for disturbed old paint.',
        },
        {
          title: 'Wet-scrape and wet-sand',
          desc: 'Dry sanding old trim raises fine dust. Misting the surface and using HEPA-equipped tools keeps it down.',
        },
        {
          title: 'Clean as a procedure, not a sweep',
          desc: 'A HEPA vacuum and damp wipe on every horizontal surface, then a visual check, is what actually removes residue from a room people live in.',
        },
        {
          title: 'Keep children and pets out',
          desc: 'Plan a room-by-room sequence so household members have a clean area to stay in while the work runs.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for a Carlisle Interior',
      intro: 'Natural light and household traffic should drive the sheen, not a paint chip alone.',
      columns: ['Surface', 'Sheen we usually suggest', 'Why', 'Watch for'],
      rows: [
        [
          'Open living-room walls with large windows',
          'Flat or matte',
          'Hides drywall tape lines and uneven texture under raking light.',
          'Matte scuffs more easily; keep touch-up paint labeled.',
        ],
        [
          'Kitchen, mudroom and kids’ areas',
          'Eggshell or satin',
          'Wipes clean after boots, backpacks and sticky hands.',
          'Higher sheen shows poor patching, so prep matters.',
        ],
        [
          'Window, door and baseboard trim',
          'Satin or semi-gloss, waterborne alkyd where it fits',
          'Hard, cleanable and smooth over many seasons of use.',
          'Cure times are longer than they feel; avoid shutting painted doors early.',
        ],
        [
          'Plaster ceilings in antique rooms',
          'Flat',
          'Uneven plaster reflects light and shows every wave in a gloss.',
          'Water stains need a stain-blocking primer first.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before a Carlisle Interior Estimate',
      intro: 'Having these answers ready gets you a more accurate walk-through.',
      items: [
        'Roughly when was the house built, and have rooms been renovated since?',
        'Which rooms have plaster, which have drywall, and which have paneling?',
        'Are there peeling, bubbling or stained spots, and do you know their cause?',
        'Do you want trim, doors, ceilings and closets included, or walls only?',
        'Which rooms have to stay usable during the work?',
        'Are there pets, young children or anyone with respiratory sensitivity at home?',
        'Do you have leftover paint or color names from the last repaint?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around the Carlisle Year',
      items: [
        {
          title: 'Shut-window months, January to March',
          text: 'Good for interior work because the schedule is open, but ventilation is limited. Low-odor finishes and a fan in a cracked window make it comfortable.',
        },
        {
          title: 'Damp April and May rooms',
          text: 'Damp weather slows drying. Painting kitchens and baths on a muggy day can leave them tacky longer than expected.',
        },
        {
          title: 'Open-window interior weeks',
          text: 'Fast drying and easy ventilation, but busy with exterior work, so interior schedules fill early.',
        },
        {
          title: 'October rooms before the furnace runs',
          text: 'A good moment to finish rooms before everyone is indoors again for the holidays.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Carlisle house probably have lead paint?',
      a: 'If it was built before 1978, it may. Carlisle’s median home dates to around 1976, so a large share of houses here fall near or before that line. A test kit or lab test on the specific surface is the only way to know, and disturbed old paint should be handled with lead-safe methods.',
    },
    {
      q: 'Can plaster walls in an older Carlisle farmhouse be painted without a skim coat?',
      a: 'Often yes, if cracks are repaired and the wall is primed with a bonding product. Heavily damaged or powdery plaster may need a skim coat or patching first. A painter should look at the wall in raking light before deciding.',
    },
    {
      q: 'How do I paint over knotty-pine paneling from the 1970s?',
      a: 'Clean and deglossing come first, then a stain-blocking primer to stop knots and tannins from bleeding through. You can fill the grooves or leave them for a board-and-batten look; it is a design choice.',
    },
    {
      q: 'What should be moved before the painters arrive at my large home?',
      a: 'Small items, wall art, rugs and anything fragile. Large furniture is usually pulled to the center and covered. A short walk-through beforehand clarifies who moves what.',
    },
    {
      q: 'Is it normal for a high stair hall to be priced as its own job?',
      a: 'Often, because access equipment and the extra time on tall walls are different from regular room work. Ask for it to be itemized so you can compare quotes fairly.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Carlisle',
      href: '/carlisle/exterior-painting',
      note: 'Many homeowners pair interior work with a wooded-lot exterior repaint.',
    },
    {
      label: 'Cabinet refinishing in Carlisle',
      href: '/carlisle/cabinet-refinishing',
      note: 'The kitchen is often the next room people tackle after the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in Sudbury',
      href: '/sudbury/interior-painting',
      note: 'A neighboring-area page for homes of similar age.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'carlisle/exterior-painting',
  title: 'Exterior Painting in Carlisle, MA: Shade, Trees, Frost',
  description:
    'Exterior house painting in Carlisle, MA: shaded wooded lots, mildew-prone siding, cedar and clapboard prep, and when a New England season allows paint.',
  h1: 'Exterior House Painting in Carlisle, MA',
  lede:
    'Siding, trim and doors on wooded Carlisle lots, where shade, leaf litter and long damp spells decide how paint ages.',
  intro: [
    'Carlisle houses sit back from the road under tall trees, next to fields, stone walls and conservation land. That setting is the reason people live here, and it is also the main enemy of exterior paint. Shade keeps north walls wet long after rain, leaves and pine needles collect in valleys and gutters, and branches rub clapboards in wind. The result is mildew, algae and peeling that starts low on the shaded side and works up.',
    'The housing is mostly single-family, with a median build year near 1976 and a meaningful group of much older houses. That means cedar shingles, board siding, clapboards and 1970s plywood panels all show up on the same road. Each ages differently, and each needs its own prep before paint will hold.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why the North Wall Fails First in the Woods',
      paragraphs: [
        'A house under oaks and white pines does not dry the way a house in an open subdivision does. The north and east walls get little direct sun, so moisture from fog, rain and snowmelt hangs in the siding. Mildew feeds on that moisture and on pollen and leaf dust, and a green film on the lower courses is the first sign. Paint applied over it without cleaning traps spores under the film and fails early.',
        'Branches matter too. Limbs touching the house hold water against the wall, scrape the paint and give carpenter ants an easy route in. Trimming back even a few feet of growth before painting does more for the finish than a more expensive coat, and it lets the wall dry between storms.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You See on Carlisle Streets',
      intro: 'The right system depends on what the wall is made of and how it has been treated before.',
      columns: ['Siding', 'Typical house', 'Prep it needs', 'Paint or stain note'],
      rows: [
        [
          'Wood clapboard',
          'Antique farmhouses and center houses',
          'Scrape loose paint, sand edges, replace rot, caulk butt joints, spot-prime bare wood.',
          'Waterborne or oil-modified acrylic over a good primer; back-brushing matters.',
        ],
        [
          'Cedar shingles',
          '1960s to 1980s capes and contemporaries',
          'Wash off mildew, let it dry, check nail heads and cupped shingles.',
          'Solid stain or semi-transparent stain; heavy film coats can trap moisture.',
        ],
        [
          'Vertical board and batten or T1-11',
          'Contemporaries and ranches from the 1970s',
          'Seal edges and bottom ends, fix swelled plywood layers.',
          'Needs a flexible coating that tolerates movement; failure often starts at seams.',
        ],
        [
          'Vinyl or aluminum with painted trim',
          'Updated colonials',
          'Wash, scuff and prime trim only; do not paint siding unless the maker allows it.',
          'Trim and doors carry the paint work on these houses.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Damage That Shows Up on Carlisle Exteriors',
      items: [
        {
          title: 'Green film on shaded lower courses',
          text: 'Algae and mildew are cleaned, not painted over. Gentle washing with an appropriate cleaner, then drying time, is what lets the new coat bond.',
        },
        {
          title: 'Peeling at window sills and trim bottoms',
          text: 'Horizontal surfaces collect water. Failed caulk, open end grain and a flat top sill are usually the cause, so those get repaired as well as repainted.',
        },
        {
          title: 'Soft wood under old gutters',
          text: 'Pine needles and oak leaves block gutters, water spills over the fascia and the board behind it goes soft. Rotted trim should be replaced before painting.',
        },
        {
          title: 'Stone-wall and shrub splash zones',
          text: 'Plants and walls close to the house hold spray against the foundation line. A clear gap and a sound bottom course make a repaint last longer.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Windows for a Carlisle House',
      intro: 'Paint needs dry surfaces and temperatures inside the product’s published range.',
      items: [
        {
          title: 'Late May on shaded walls',
          text: 'Leaves are out but nights are warming. Once walls have dried from the thaw, this is a reliable start, though pollen and wet shaded sides can still slow things.',
        },
        {
          title: 'Mid-summer sun-chasing',
          text: 'Long days and good drying, but follow the sun around the house and avoid painting surfaces in direct afternoon heat.',
        },
        {
          title: 'September dew and falling leaves',
          text: 'Cooler nights and lower humidity often suit finishing coats. Watch dew in the morning on shaded walls, and keep an eye on falling leaves sticking to wet paint.',
        },
        {
          title: 'Off-season exterior planning',
          text: 'Exterior repainting stops for most coatings. Winter is the time to schedule, choose colors and plan carpentry for spring.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Your Carlisle Exterior Before Getting Quotes',
      items: [
        'Look at the north side first: any green film, soft trim or swollen siding?',
        'Press a screwdriver gently into sills, corner boards and the lowest siding course.',
        'Check where gutters overflow and whether trees are touching the roof or walls.',
        'Note which areas face the road and see salt spray, and which are sheltered.',
        'Find out how old the last paint job is and whether it was oil or latex.',
        'Decide whether shutters, doors, railings and garage doors are part of the job.',
        'If your house may be in the historic district area, find out before choosing colors.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Wooded-Lot Repaint Is Sequenced',
      steps: [
        {
          title: 'Cut back and wash',
          desc: 'Branches are trimmed away from the house, then walls are cleaned and left to dry fully, which on shaded sides can take longer than expected.',
        },
        {
          title: 'Repair what holds water',
          desc: 'Rotted trim, loose clapboards and failed caulk are fixed before any coating, because paint will not stop rot.',
        },
        {
          title: 'Scrape, sand and spot-prime',
          desc: 'Loose paint comes off, edges are feathered and bare wood is primed the same day so it does not take up moisture.',
        },
        {
          title: 'Prime, then two finish coats',
          desc: 'Back-brushing after spraying pushes paint into joints and grain, which is the step that gives a repaint real life on a damp site.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the paint on the north side of my Carlisle house peel before the south side?',
      a: 'Shaded walls stay damp longer, so moisture works under the film from behind and from the edges. Cleaning mildew, repairing joints and giving shaded sides extra drying time before painting usually helps.',
    },
    {
      q: 'Should I stain or paint cedar shingles on a Carlisle cape?',
      a: 'Both can work. Solid stain lets the shingle breathe better than a thick film of paint and is easier to redo, which suits damp, shaded lots. The right choice depends on how the shingles look today.',
    },
    {
      q: 'Can I paint my house if I live in the historic district area off Concord Street?',
      a: 'Ask the Carlisle Historical Commission before changing exterior colors or materials. Review applies to changes visible from a street or public place, and the commission can tell you whether your address is covered and what is needed.',
    },
    {
      q: 'Do trees near my house change how long paint lasts?',
      a: 'Yes. Shade, leaf litter and rubbing branches hold moisture against walls. Trimming back growth and keeping gutters clear usually extends the life of a repaint.',
    },
    {
      q: 'When is it too late in the year to paint a house exterior in Carlisle?',
      a: 'When daytime temperatures or overnight lows fall below the range printed on the paint can, or when dew keeps surfaces wet. In a New England fall that point can arrive faster than people expect.',
    },
  ],
  links: [
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle freeze-thaw and humidity.',
    },
    {
      label: 'Interior painting in Carlisle',
      href: '/carlisle/interior-painting',
      note: 'Inside rooms in the same pre-1978 houses.',
    },
    {
      label: 'Carlisle painting overview',
      href: '/carlisle',
      note: 'All four painting services in one place.',
    },
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'A nearby wooded MetroWest town with similar siding.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'carlisle/cabinet-refinishing',
  title: 'Cabinet Refinishing in Carlisle, MA: Refinish or Replace',
  description:
    'Cabinet refinishing in Carlisle, MA: oak and maple kitchens from the 1970s to 1990s, large islands, finish options and when replacing makes sense.',
  h1: 'Kitchen Cabinet Refinishing in Carlisle',
  lede:
    'Refinishing for the oak, maple and painted cabinets in Carlisle kitchens, with an honest look at whether yours are worth keeping.',
  intro: [
    'Many kitchens in Carlisle belong to houses built around the mid-1970s, then updated once or twice. That generation often has solid-wood face frames and doors, in oak or maple, that have good bones but tired finishes: yellowed clear coat, worn edges near the stove and pale rings around handles. Those cabinets are often good candidates for refinishing.',
    'The older houses in town are a separate case. A center-village farmhouse may have built-in cupboards, painted pantry shelves or a kitchen that was converted from a different room. Refinishing there is about preserving character and deciding what to leave alone. This page walks through the choices.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Is Your Carlisle Kitchen a Refinish Candidate?',
      intro: 'A few quick checks sort cabinets that refinish well from the ones that do not.',
      items: [
        'Doors and face frames are solid wood or sound plywood, not swollen particleboard.',
        'Hinges close properly and doors are not warped or splitting at the joints.',
        'The layout works for how you cook now, so a refinish would not leave a room you still dislike.',
        'Drawer boxes slide and are not falling apart at the corners.',
        'Surface wear is limited to finish, not water-damaged wood below the sink.',
        'You are comfortable keeping the existing door style once it is a new color.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace for a Carlisle Kitchen',
      intro: 'None of these wins every time. They fit different conditions.',
      columns: ['Route', 'Best when', 'Limits', 'Disruption'],
      rows: [
        [
          'Refinish (paint or new finish)',
          'Boxes and doors are sound and the layout works.',
          'Door style and hole patterns stay as they are.',
          'A few days with doors off; kitchen partly usable.',
        ],
        [
          'Reface (new doors, refinished frames)',
          'You want a different door profile but keep the boxes.',
          'Cost approaches replacement on large kitchens; frames still have to be sound.',
          'More lead time for door fabrication.',
        ],
        [
          'Replace',
          'Layout, damage or storage needs have changed.',
          'Highest cost and the longest disruption; may involve plumbing and electrical.',
          'Weeks without a working kitchen.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'What 1970s and 1980s Oak and Maple Actually Need',
      paragraphs: [
        'Oak has an open grain that shows through paint unless it is filled. If you want a smooth painted look, grain filler is a real step, not an upsell; skip it and the finish reads as textured. If you prefer the grain to show, a toner or glaze can modernize the color without hiding the wood.',
        'Cabinets near a range collect cooking grease, which prevents new coatings from bonding. Degreasing every door and frame, then abrading, is the unglamorous part of the job. Old catalyzed or sprayed factory finishes need a bonding primer before anything else will stick.',
        'Plan the hardware early. Existing holes drive where pulls can go, and changing from knobs to bar pulls usually means filling and redrilling. Measuring before the doors come off avoids misalignment.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Features Common in Larger Carlisle Houses',
      items: [
        {
          title: 'Large islands with end panels',
          text: 'Island sides take kicks and scuffs. Finishing the exposed end panels and toe kicks matches the room, and they are often overlooked in quotes.',
        },
        {
          title: 'Glass-front uppers',
          text: 'Interior colors show through the glass. Decide whether the inside of those cabinets is painted too, and mask the glass carefully.',
        },
        {
          title: 'Built-in desks and message centers',
          text: 'Laminate surfaces and worn edges need different prep than wood. They are usually painted or covered rather than refinished.',
        },
        {
          title: 'Pantry cabinets and mudroom lockers',
          text: 'Mudroom storage takes more abuse than the kitchen. Choose a harder, more durable finish for it.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Label, Strip and Hang: Cabinet Sequence in a Carlisle Kitchen',
      steps: [
        {
          title: 'Label, remove and protect',
          desc: 'Doors and drawer fronts are numbered, hinges removed and the room masked so dust stays out of the rest of the house.',
        },
        {
          title: 'Degrease, sand and fill',
          desc: 'Grease comes off, surfaces are abraded, dents and open grain are filled and sanded smooth.',
        },
        {
          title: 'Prime and sand again',
          desc: 'A bonding primer seals the old finish; light sanding between coats gives a hard, smooth surface.',
        },
        {
          title: 'Apply finish coats',
          desc: 'Two coats of a durable cabinet-grade finish, with proper drying between each, leave a surface that resists everyday wear.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Doors go back on after the finish has hardened enough to handle, then hinges are adjusted so gaps look even.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Cabinet Work and the Carlisle Weather',
      items: [
        {
          title: 'Muggy July cure times',
          text: 'High humidity slows cure and can cloud some finishes. Dehumidifying the work area helps.',
        },
        {
          title: 'Heated-house cure in January',
          text: 'Heated houses are dry, so finishes cure faster, but keep the room above the temperature the product requires.',
        },
        {
          title: 'Kitchen back before the holidays',
          text: 'Schedule so the kitchen is back before big gatherings, and allow cure time before heavy use.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1970s oak cabinets in a Carlisle house be painted white?',
      a: 'Yes. Oak grain will telegraph through unless filled, so ask whether grain filling is included. With proper prep and a bonding primer, painted oak can look clean and uniform.',
    },
    {
      q: 'How long does it take before I can use my refinished kitchen cabinets normally?',
      a: 'Finishes feel dry sooner than they are fully cured. Light use is often fine within days, but gentle handling and avoiding harsh cleaners for a few weeks is the safe approach. Ask for the product’s guidance.',
    },
    {
      q: 'Will refinishing hide water damage under the sink?',
      a: 'No. Swollen or delaminating wood should be repaired or replaced first, because paint cannot hold on a failing substrate. A good inspection catches this before work starts.',
    },
    {
      q: 'Do I need to refinish the inside of my cabinets too?',
      a: 'Usually not. Interiors are often left as they are. Glass-front uppers, open shelving or pull-out units may be exceptions, so decide before quoting.',
    },
    {
      q: 'Is it worth refinishing built-in cabinets in an antique Carlisle farmhouse?',
      a: 'Often, since original built-ins can be hard to replace. A careful refinish keeps their character, but old finishes may contain lead, so ask about safe preparation for pre-1978 surfaces.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'The longer comparison behind the refinish-or-replace table above.',
    },
    {
      label: 'Interior painting in Carlisle',
      href: '/carlisle/interior-painting',
      note: 'Walls and trim to go with a refreshed kitchen.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your kitchen.',
    },
    {
      label: 'Cabinet refinishing in Framingham',
      href: '/framingham/cabinet-refinishing',
      note: 'A larger neighboring city with a different mix of kitchens.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'carlisle/commercial-painting',
  title: 'Commercial Painting in Carlisle, MA: Small-Scale Spaces',
  description:
    'Commercial painting for Carlisle, MA: small offices, studios, farm stands, churches and institutional rooms, scheduled around occupied hours.',
  h1: 'Commercial Painting in Carlisle, Massachusetts',
  lede:
    'Painting for small businesses, studios, farms and community buildings in a residential town, planned so the space keeps operating.',
  intro: [
    'Carlisle is not a town of office parks and strip malls. It is residential and heavily wooded, with a low-density pattern that keeps commercial space modest: small offices and shops, home-based businesses with a client-facing room, farm and equestrian operations, churches and community buildings. Commercial painting here is mostly small-scale, specific and tied to buildings that still look like they belong on a country road.',
    'That changes what a good estimate looks like. A small professional office needs a weekend or an evening plan, a farm stand needs paint that tolerates dust and weather, and a church hall needs a schedule that works around services. The sections below cover how we think about each, and what to ask before you sign.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Who Hires a Commercial Painter in a Town Like Carlisle',
      items: [
        {
          title: 'Professional offices and studios',
          text: 'Small suites and converted houses need clean, low-odor work, minimal disruption to clients and a finish that looks calm and consistent.',
        },
        {
          title: 'Farm stands, barns and equestrian buildings',
          text: 'Weather exposure, dust and animal activity dictate coatings. Barn siding and trim need different systems than the main house.',
        },
        {
          title: 'Churches, meeting halls and community rooms',
          text: 'High ceilings, large wall areas and event calendars mean access equipment and a plan that avoids services and scheduled gatherings.',
        },
        {
          title: 'Home-based businesses with client spaces',
          text: 'A treatment room, tutoring space or studio inside a house is both commercial and residential, so the work has to satisfy both uses.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting a Space While Business Carries On',
      intro: 'The plan matters more than the paint when people still work in the building.',
      steps: [
        {
          title: 'Walk the space at its busiest',
          desc: 'See when clients arrive, where staff work and which rooms cannot go offline. The schedule follows from that, not from our convenience.',
        },
        {
          title: 'Phase by area',
          desc: 'Work is split into zones so reception, restrooms and a meeting room stay usable while others are painted.',
        },
        {
          title: 'Choose low-odor, fast-recoat products',
          desc: 'Where people return the next morning, low-VOC coatings and good ventilation reduce lingering smell.',
        },
        {
          title: 'Protect and reset each day',
          desc: 'Furniture is covered and moved back at the end of each shift so the room is usable the next day.',
        },
        {
          title: 'Walk-through and punch list',
          desc: 'A final inspection against the agreed scope catches missed spots before the last visit.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Building Type',
      columns: ['Space', 'Wall or surface', 'Typical choice', 'Reason'],
      rows: [
        [
          'Small office or clinic',
          'Drywall walls, painted trim',
          'Low-odor eggshell or matte, satin trim',
          'Cleanable, quiet in appearance and quick to return to use.',
        ],
        [
          'Barn or farm stand exterior',
          'Rough-sawn or board siding',
          'Exterior stain or heavy-bodied acrylic',
          'Withstands weather and hides texture; easier to maintain by section.',
        ],
        [
          'Church hall or meeting room',
          'High plaster or drywall walls',
          'Flat or matte on walls, durable finish on trim',
          'Large flat areas show roller marks, so uniform application matters.',
        ],
        [
          'Restrooms and kitchens',
          'Moisture-prone walls',
          'Mildew-resistant semi-gloss or satin',
          'Resists humidity and frequent cleaning.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Commercial Work in a Wooded, Rural Setting',
      paragraphs: [
        'Rural sites change small practical details. Parking may be limited and gravel, so equipment staging has to avoid blocking customers. Distance from supply stores means a plan for materials rather than a run for one more gallon. And with trees close to buildings, exterior commercial work faces the same shade, leaf litter and damp walls that residential repaints do.',
        'Town buildings, schools and churches may also have their own rules about contractors on site, certificates of coverage and access hours. Ask the building owner what applies before scheduling, so a project is not stalled on a missing document.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before a Commercial Quote',
      items: [
        'What hours can painters be on site, and which rooms must stay in use?',
        'Is the building owned or leased, and who approves color and finish?',
        'Are there odor, allergy or health sensitivities among staff or visitors?',
        'What is the ceiling height and what access equipment will be needed?',
        'Will signage, wall mounts or equipment need to be removed and reset?',
        'Does the building predate 1978, and if so, how will disturbed paint be handled?',
        'How will the final inspection and punch list work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Commercial Work Around the Carlisle Calendar',
      items: [
        {
          title: 'Slow stretches for small operations',
          text: 'Interior work fits slow stretches like school vacations or off-peak seasons for the specific operation.',
        },
        {
          title: 'Dry months for barns and trim',
          text: 'Barns, trim and signage get painted when walls are dry and nights are mild.',
        },
        {
          title: 'Cold-season phases and spring bookings',
          text: 'Exterior work pauses; interior phases and estimates for spring happen then.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Carlisle office be painted without closing the business?',
      a: 'Often yes, with phased work in zones, off-hours shifts and low-odor products. Some rooms may need to be closed for a day, and that is planned in advance.',
    },
    {
      q: 'What kind of paint suits a barn or farm stand in Carlisle?',
      a: 'Exterior stain or a heavy-bodied acrylic is common on rough or board siding. The right choice depends on existing coating, wood condition and sun exposure, so inspect before choosing.',
    },
    {
      q: 'How should a church or meeting hall schedule painting around events?',
      a: 'Block the work into days with no services or events, and agree on a clean-up standard for each day. Large rooms may need access equipment, which affects the calendar.',
    },
    {
      q: 'Do I treat a home office used for clients as residential or commercial painting?',
      a: 'Practically, it is both. You want durable, cleanable finishes for visitors and a plan that respects the rest of the home. Describe the use in your estimate request.',
    },
    {
      q: 'What should I ask about older commercial buildings in Carlisle?',
      a: 'Ask whether the building predates 1978 and how disturbed old paint will be handled. A painter should explain containment and cleanup for any older surfaces.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for occupied commercial spaces.',
    },
    {
      label: 'Exterior painting in Carlisle',
      href: '/carlisle/exterior-painting',
      note: 'Weather and siding details for buildings in the woods.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A larger commercial market a short drive east of Carlisle’s small-scale spaces.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your building and hours using the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const carlislePages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const carlisleHub: LocalPage = {
  key: 'carlisle',
  title: 'Painters in Carlisle, MA: Interior, Exterior & More',
  description:
    'House and building painting in Carlisle, MA: what older and 1970s homes need, wooded-lot exterior prep and four services explained for local owners.',
  h1: 'Painting in Carlisle, Massachusetts',
  lede:
    'A town guide to painting Carlisle homes and buildings: what the housing, trees and weather mean for each job.',
  intro: [
    'Carlisle is one of the most wooded towns in Middlesex County, with a ZIP code of 01741, large lots and single-family houses set back from roads like Route 27 and Route 225. The median house was built around 1976, and about 13% predate the 1940s, so painting here covers a wide span: a farmhouse near Carlisle Center and a big colonial in a quiet subdivision have little in common beyond a street name.',
    'Mass Painters Pro serves Massachusetts, including Carlisle, with interior painting, exterior painting, cabinet refinishing and commercial painting. This page maps those services to what Carlisle owners actually run into, then points to the page for each one.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Makes Painting in Carlisle Different',
      paragraphs: [
        'Three things stand out. First, the woods: shade and leaf litter keep siding damp, which drives mildew and early peeling. Second, the age mix: pre-1978 houses call for lead-safe handling when old paint is disturbed. Third, scale: many houses are large, with tall halls, long trim runs and big kitchens, so a job that sounds small can take a while.',
        'Great Brook Farm State Park and the rest of the town’s open land are part of why the setting is so green. The same greenery means pollen, sap and dampness on exterior surfaces.',
        'Because lots are large and houses sit back from the road, access is rarely a problem for crews, but long driveways and gravel parking do shape how materials and equipment are staged. Mention both when you request an estimate so the plan fits your property.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, Matched to Carlisle Buildings',
      items: [
        {
          title: 'Carlisle walls, ceilings and woodwork',
          text: 'Plaster in antique rooms, drywall and paneling in 1970s houses, and prep that respects pre-1978 paint.',
        },
        {
          title: 'Carlisle clapboard, shingle and shaded trim',
          text: 'Cleaning mildew from shaded siding, repairing trim and timing coats around New England weather.',
        },
        {
          title: 'Kitchen cabinet work',
          text: 'Giving sound oak and maple kitchens a new finish instead of tearing them out.',
        },
        {
          title: 'Small business spaces',
          text: 'Small offices, farm buildings and community rooms painted with minimal disruption.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Carlisle Painting Year at a Glance',
      items: [
        {
          title: 'Thaw-time planning',
          text: 'Walls dry out from thaw; start exterior planning and clean shaded siding.',
        },
        {
          title: 'Carlisle exterior high season',
          text: 'Main exterior season, with interior work fitting around it.',
        },
        {
          title: 'Last exterior coats of the year',
          text: 'Finishing exterior coats before cold nights, then moving indoors.',
        },
        {
          title: 'Carlisle cold-weather indoor jobs',
          text: 'Interior projects, cabinets and booking for next season.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Starting a Painting Project in Carlisle',
      items: [
        'Find out roughly when your house was built.',
        'Decide whether you are painting inside, outside or both.',
        'Check whether your address might be in the historic district area near Concord Street.',
        'Walk the exterior for soft trim and green film on shaded walls.',
        'Photograph the rooms or walls you want painted.',
        'Request a free estimate using the online form.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Carlisle House Needs Which Priority',
      columns: ['House type', 'Common first priority', 'Main concern', 'Where to read more'],
      rows: [
        [
          'Antique farmhouse or center house',
          'Exterior clapboard and trim',
          'Lead-safe prep and historic appearance',
          'Exterior and interior pages',
        ],
        [
          '1970s colonial or contemporary',
          'Interior refresh and cedar stain',
          'Aging finishes on trim and siding',
          'Interior and exterior pages',
        ],
        [
          'Updated kitchen-focused home',
          'Cabinet refinishing',
          'Oak grain and worn finish',
          'Cabinet page',
        ],
        [
          'Small business or farm building',
          'Occupied-space planning',
          'Schedule and weather exposure',
          'Commercial page',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'From the Online Form to Finished Carlisle Rooms',
      steps: [
        {
          title: 'Send the form',
          desc: 'Describe the house, rooms or buildings and what you want changed.',
        },
        {
          title: 'Get a scope you can read',
          desc: 'An estimate should name surfaces, prep and coats so quotes can be compared.',
        },
        {
          title: 'Agree on dates',
          desc: 'Timing depends on weather for exterior work and on room access inside.',
        },
        {
          title: 'Walk the finished work',
          desc: 'Review the result and note any touch-ups before the job is closed.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What ZIP code covers painting jobs in Carlisle, MA?',
      a: 'Carlisle is covered by ZIP code 01741. Painting requests from anywhere in town can use the online estimate form.',
    },
    {
      q: 'Does Mass Painters Pro paint in the Carlisle historic district?',
      a: 'The company serves Massachusetts, but exterior changes in a local historic district may need approval from the Carlisle Historical Commission first. Check with the commission before choosing colors or materials.',
    },
    {
      q: 'What is the most common painting problem on Carlisle houses?',
      a: 'On exteriors, mildew and peeling on shaded walls under trees. Inside, tired trim and aging finishes in 1970s houses are common.',
    },
    {
      q: 'Is it better to paint a Carlisle house inside or outside first?',
      a: 'Fix the exterior first if water is getting in, because moisture can damage new interior paint. Otherwise start where the need is greatest.',
    },
    {
      q: 'How do I ask for a painting estimate for my Carlisle property?',
      a: 'Use the online form on the site. Include the age of the house, the surfaces you want painted and any problems you have noticed.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Carlisle',
      href: '/carlisle/interior-painting',
      note: 'Rooms, plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Carlisle',
      href: '/carlisle/exterior-painting',
      note: 'Shaded, wooded-lot siding and trim.',
    },
    {
      label: 'Cabinet refinishing in Carlisle',
      href: '/carlisle/cabinet-refinishing',
      note: 'Oak and maple kitchens.',
    },
    {
      label: 'Commercial painting in Carlisle',
      href: '/carlisle/commercial-painting',
      note: 'Small offices, barns and community rooms.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};
