import type { CityProfile, LocalPage } from './types';

/*
 * DOUGLAS, MA. Research notes (searched; official town/MHC pages could not be opened):
 *  - Douglas State Forest, 5,525 acres including Wallum Lake and an Atlantic
 *    white cedar swamp, managed by DCR.
 *  - Wallum Lake, 322 acres, on the Massachusetts-Rhode Island line.
 *  - East Douglas became the town's commercial centre in the 1830s; Jenckes
 *    Store and Museum is on Main Street there.
 *  - Median year built about 1987, roughly 83% owner-occupied (Census QuickFacts,
 *    Neilsberg); school-district mix: 24.6% built 2000+, 45.2% 1970-1999,
 *    30.2% before 1970 (NCES ACS dashboard).
 *  No permit facts: no official page was opened, so permits is empty.
 */

export const douglasProfile: CityProfile = {
  slug: 'douglas',
  county: 'Worcester County',
  zips: ['01516'],
  areas: ['East Douglas', 'Douglas village', 'Wallum Lake'],
  housing:
    'Douglas is mostly owner-occupied single-family housing, about 83% owner-occupied, with a median build year near 1987. Across the Douglas school district roughly 45% of homes date from 1970 to 1999, about 30% predate 1970 and about a quarter were built in 2000 or later: a large middle block of ranches, capes and colonials, an older core of mill-village houses in East Douglas, and newer builds.',
  ground:
    'Douglas sits at the southern edge of Worcester County against the Rhode Island line, with a large share of the town held as Douglas State Forest, woods, ponds and wetland. Tree cover and standing water keep many exteriors damp and shaded, and winter freeze-thaw is the same hard cycle as the rest of Central Massachusetts.',
  landmarks: [
    'Douglas State Forest (5,525 acres, managed by DCR)',
    'Wallum Lake (322 acres, on the Rhode Island line)',
    'Whitins Reservoir',
    'Jenckes Store and Museum, Main Street, East Douglas',
    'Atlantic white cedar swamp in the state forest',
  ],
  roads: ['Route 16', 'Wallum Lake Road', 'Main Street, East Douglas'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'douglas/interior-painting',
  title: 'Interior Painting in Douglas, MA: Rooms, Trim, Walls',
  description:
    'Interior painting for Douglas, MA homes: 1980s colonials, East Douglas village houses and lake cottages. Lead-safe prep, trim and a free estimate.',
  h1: 'Interior Painting for Douglas, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted to suit what Douglas houses are actually made of, from East Douglas village homes to the 1980s colonials on the hills.',
  intro: [
    'Douglas is a town of owner-occupied houses, and they come in layers. The largest block went up between 1970 and 1999, and the median home was built around 1987, so many interiors are drywall over wood framing with builder-grade flat paint that has been touched up for decades. A smaller but real share dates from before 1970, and in and around East Douglas some of those homes are village houses with plaster walls, deep window casings and layers of old trim paint.',
    'That mix is why a Douglas interior job never starts with a color. It starts with what is on the walls now. Plaster behaves differently from drywall, a 1950s cape trim package is not a 1990s builder package, and a house built before 1978 can contain lead paint that changes how sanding and cleanup are done. What follows is how to think through the project room by room before you request an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Walls in a 1987 Douglas Colonial',
      paragraphs: [
        'With the median Douglas home built around 1987, the typical interior is a two-story colonial or raised ranch finished in drywall, with a stairwell, a tall family room and oak or pine trim stained or painted white. The drywall was usually finished with a light texture and primed once. Thirty-odd years on, the complaints are familiar: nail pops along ceilings, hairline cracks above doorways, tape seams that show in raking light and flat paint that burnishes when you wipe it.',
        'Good prep for that house is unglamorous. Pops get set and spackled, seams get skim coated where they show, glossy trim is scuffed so new paint grips, and a stain-blocking primer goes over water marks and any spot where smoke, grease or crayon has bled through. Skipping that step is why a fresh coat on a tall stairwell looks fine for a month and then shows every flaw.',
        'Ceilings deserve a decision too. Tall ceilings need staging or a lift, so ask whether the estimate covers access equipment, and whether the ceiling gets its own bright-white flat or is simply rolled with the wall color.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Room by Room Before Painters Arrive',
      intro: 'Houses here are lived in year-round, so walk each room with this list and tell the estimator your answers.',
      items: [
        'Which rooms are in scope: walls only, or walls, ceilings, trim, doors and closets?',
        'Is the trim wood or MDF, stained or painted, and do you want any of it kept natural?',
        'What furniture stays, and who moves it? Ask what is done to protect floors and fixtures.',
        'Are there water stains from a roof, window or old bathroom leak that must be fixed first, not just painted over?',
        'Do you have pets or a nursery, and do you want a low-odor, low-VOC product in those rooms?',
        'Which walls take the hardest daily wear (mudroom, kids’ rooms, hallways) and need a more washable finish?',
        'Is any ceiling taller than a standard ladder reaches, such as a stairwell?',
        'Do you want a sample patch on the wall before committing, checked in both daylight and lamp light?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Plaster, Drywall and Paneling Across Douglas Houses',
      intro: 'Your wall material changes the prep, the primer and sometimes the whole approach.',
      columns: ['Surface', 'Where you find it', 'Common problem', 'What good prep involves'],
      rows: [
        [
          'Drywall, 1970s to 1990s',
          'Colonials, raised ranches and splits on the hills',
          'Nail pops, visible seams, flat paint that marks easily',
          'Set fasteners, skim visible seams, prime bare patches, then two finish coats.',
        ],
        [
          'Plaster over lath',
          'Older East Douglas village houses and pre-1970 capes',
          'Map cracking, hollow spots, peeling old oil-based layers',
          'Check for loose plaster, patch with setting-type compound and prime for adhesion before finish.',
        ],
        [
          'Paneling or wood board walls',
          'Lake cottages, dens and 1960s basements',
          'Dark, glossy, with grooves that telegraph through',
          'Degloss, decide whether to fill grooves, and use a bonding primer.',
        ],
        [
          'Newer drywall, 2000 onward',
          'Recent construction in the growing parts of town',
          'Thin builder primer and uneven sheen',
          'Spot prime, then watch for joint compound flashing through the topcoat.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Lead Paint Questions for Douglas Houses Built Before 1978',
      intro:
        'About 30% of homes in the Douglas school district predate 1970, so this is not a rare question here.',
      items: [
        {
          title: 'Old trim is the usual suspect',
          text: 'Window casings, doors and baseboards in older homes often carry many coats of paint. Dry sanding that trim is the step that spreads dust, so ask how it is handled.',
        },
        {
          title: 'Friction surfaces matter most',
          text: 'Windows that slide, doors that rub and stair parts that get touched wear paint into dust over time. These get priority attention in an older house.',
        },
        {
          title: 'Plaster walls are rarely the problem',
          text: 'Wall paint can be old too, but intact painted plaster is usually left alone and sealed with new coats rather than stripped.',
        },
        {
          title: 'Ask for the method in writing',
          text: 'A contractor working on a pre-1978 home should be able to describe containment, wet sanding or scraping and cleanup before the first room is opened.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Five Stages of a Lived-In Douglas Repaint',
      intro: 'A typical sequence for a whole-floor interior repaint.',
      steps: [
        {
          title: 'Walkthrough and scope',
          desc: 'The estimator looks at every surface, notes repairs and agrees with you on rooms, trim and ceilings.',
        },
        {
          title: 'Protect and move',
          desc: 'Floors, stair treads and furniture get covered. Switch plates and hardware come off rather than being painted around.',
        },
        {
          title: 'Repair and prime',
          desc: 'Cracks, pops and dings are filled and sanded, stains are blocked and bare spots are primed.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces, with trim and doors last so they stay crisp.',
        },
        {
          title: 'Walk it with the light on',
          desc: 'Check each room in daylight and lamp light, mark touch-ups and put hardware back before cleanup.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Douglas Year',
      items: [
        {
          title: 'Closed-up February rooms',
          text: 'Closed-up houses mean slow ventilation, so choose low-odor products and plan to crack windows on milder days.',
        },
        {
          title: 'Damp April walls',
          text: 'Humidity from melt and rain slows drying. Basements and bathrooms are the rooms to watch.',
        },
        {
          title: 'Open-window July days',
          text: 'Open windows help drying, but lake and wooded-lot humidity can stretch recoat times on damp days.',
        },
        {
          title: 'Pre-holiday October slots',
          text: 'A popular time to finish rooms before the holidays; book early if you want a specific window.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know if my Douglas house has lead paint?',
      a: 'Houses built before 1978 can have it, and about 30% of homes in the Douglas school district predate 1970. Testing by a qualified inspector or lab is the only way to know. If you plan to disturb old paint, ask the contractor how they handle containment and cleanup.',
    },
    {
      q: 'Can you paint over wallpaper in an East Douglas house?',
      a: 'Sometimes, but removal is usually better. Old paper over plaster can bubble or show seams through new paint. The estimate should say whether the paper is coming off and how the wall will be primed afterward.',
    },
    {
      q: 'What finish works best for a stairwell with kids?',
      a: 'A washable matte or eggshell on walls and a satin or semi-gloss on trim and rails is the common choice. Higher sheens clean easier but show wall flaws more, so prep matters more as the sheen goes up.',
    },
    {
      q: 'My lake cottage smells musty. Should I paint before fixing that?',
      a: 'Fix the moisture first. Painting over damp or mildewed surfaces traps the problem. Once dry and cleaned, a mildew-resistant primer and a bathroom-grade finish are sensible.',
    },
    {
      q: 'Should I paint the ceiling when I repaint the walls?',
      a: 'If the ceiling is yellowed, stained or has roller marks, yes. Painting walls beside an old ceiling makes both look worse, and ceilings are far cheaper to do while the room is already prepped.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Douglas',
      href: '/douglas/exterior-painting',
      note: 'Siding and trim for the same houses, including shaded and lakeside lots.',
    },
    {
      label: 'Cabinet refinishing in Douglas',
      href: '/douglas/cabinet-refinishing',
      note: 'Often done in the same project as a kitchen repaint.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on pre-1978 paint and safe work practices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe the rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'douglas/exterior-painting',
  title: 'Exterior Painting in Douglas, MA: Woods, Lakes, Frost',
  description:
    'Exterior house painting in Douglas, MA: shaded wooded lots near the state forest, lakeside humidity and freeze-thaw. Siding, trim and a free estimate.',
  h1: 'Exterior House Painting in Douglas, MA',
  lede:
    'Siding and trim painted for a town of tree cover, standing water and a hard freeze-thaw winter, near the state forest and Wallum Lake.',
  intro: [
    'Paint on a Douglas house fails for local reasons. A big share of the town is Douglas State Forest, woods, ponds and wetland, with Wallum Lake and Whitins Reservoir in the mix. Where a house sits in shade or near water, siding stays damp long after a rainstorm, and damp siding grows mildew and lets paint peel from the back.',
    'Add Central Massachusetts winters, where water gets into a crack, freezes and lifts the coating, and you have a place where the prep and the season matter more than the brand on the can. This page walks through what to look for on your own siding, which surfaces fail first and how to schedule the job.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Weather Windows for Painting a Douglas Exterior',
      intro: 'Shade and moisture shorten the good days, so plan around them.',
      items: [
        {
          title: 'Cool May nights',
          text: 'Wood is drying from winter but cool nights can still sit below the temperature range most exterior paints need. Check overnight lows, not just daytime highs.',
        },
        {
          title: 'Core summer stretch',
          text: 'The core season. Shaded north walls under trees dry slowly, so morning dew matters even in summer.',
        },
        {
          title: 'Dry early-fall days',
          text: 'Often the best conditions for curing, with lower humidity and cool, dry days, but leaf fall and falling nighttime temperatures cut the window short.',
        },
        {
          title: 'Dormant months for booking',
          text: 'Not a painting season outdoors. Use it for estimates, color choices and booking the spring schedule.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Shaded Wooded Lots Peel First',
      paragraphs: [
        'On a lot ringed with oaks and pines, the north and east faces of a house may see little direct sun. Moisture from rain, dew and leaf litter stays in the siding, and a painted surface that cannot dry will eventually blister or peel, often in sheets at the lower courses.',
        'Mildew follows the same pattern. Green or black growth on shaded siding looks like dirt but is a living film that paint will not bond to. A proper exterior job starts with washing, a mildew treatment where needed and enough drying time before primer goes on.',
        'Gutters matter on wooded lots too. Needles and leaves clog them and overflow runs down the siding in the same strip every year, which shows up as streaking or peeling directly below the overflow point.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Find Around Douglas',
      intro: 'Each material wants different prep and a different coating.',
      columns: ['Siding', 'Typical house', 'How it fails', 'Prep that fits'],
      rows: [
        [
          'Wood clapboard',
          'Village houses and older capes in East Douglas',
          'Peeling, checking, rot at the lower edge',
          'Scrape loose paint, repair rot, prime bare wood, caulk joints and apply two coats.',
        ],
        [
          'Cedar shingles',
          'Lake cottages and some capes',
          'Gray weathering, mildew, curling',
          'Clean, let dry fully and use a coating suited to shingle texture.',
        ],
        [
          'Vinyl',
          '1980s and 1990s colonials',
          'Fading and chalking; panels can warp in dark colors',
          'Wash, use a paint made for vinyl and stay close to the original color depth.',
        ],
        [
          'Fiber cement or composite',
          'Newer builds',
          'Caulk failure at butt joints',
          'Clean, spot prime and recaulk joints before topcoat.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Lakeside and Waterfront Wear on Paint',
      intro: 'Houses near Wallum Lake and Whitins Reservoir deal with extra moisture.',
      items: [
        {
          title: 'Constant humidity at the lower courses',
          text: 'Air near water keeps siding damp. Bottom boards and trim near the ground need extra attention to caulk and end-grain sealing.',
        },
        {
          title: 'Docks, decks and wet railings',
          text: 'Horizontal surfaces hold water. Deck rails and posts take more wear than siding and often need their own coating schedule.',
        },
        {
          title: 'Seasonal cottages',
          text: 'Houses that sit closed in winter can trap moisture indoors. Look for peeling on the interior side of exterior walls.',
        },
        {
          title: 'Insects and pollen',
          text: 'Wooded and waterfront lots collect pollen, webs and mud-dauber nests under eaves that must be cleaned off before paint.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Careful Exterior Repaint Includes',
      intro: 'Ask whether each of these steps is in the estimate.',
      steps: [
        {
          title: 'Wash the house',
          desc: 'Remove dirt, mildew and chalk with a wash that does not drive water behind the siding.',
        },
        {
          title: 'Scrape and sand',
          desc: 'Take off every loose or blistered patch down to a sound edge, feathering the border so it does not telegraph.',
        },
        {
          title: 'Repair wood and caulk',
          desc: 'Replace soft trim, fill holes and recaulk gaps at corners, windows and joints.',
        },
        {
          title: 'Prime bare spots',
          desc: 'Spot-prime bare wood, knots and repairs so the topcoat is even.',
        },
        {
          title: 'Two finish coats',
          desc: 'Apply with brush, roller or spray, with attention to the bottom edge of each clapboard.',
        },
        {
          title: 'Walk the finished job',
          desc: 'Check for holidays, runs and missed edges while the crew still has ladders up.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Painter Who Looks at Your Douglas House',
      items: [
        'How will the shaded sides be dried and treated for mildew before painting?',
        'What happens to rotted or soft trim: replaced, patched or painted over?',
        'Is the house pre-1978, and how will lead-safe work be handled?',
        'How many coats and what primer, and over what surfaces?',
        'How will shrubs and plantings near the foundation be protected?',
        'What is the plan if rain or cold interrupts the schedule?',
        'Will gutters, shutters and doors be included, and are they painted or left?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why is paint peeling only on the north side of my Douglas house?',
      a: 'North walls under trees get the least sun and dry slowest. Moisture stays in the wood, pushes paint off from behind and feeds mildew. Treat the cause, with trimming, gutters and proper drying, before repainting.',
    },
    {
      q: 'When is the best month to paint the outside of a house near Douglas State Forest?',
      a: 'Late spring through early fall, with the most reliable stretch usually early summer and again in early fall. Watch overnight lows and morning dew, which matter more on wooded lots than the daytime forecast.',
    },
    {
      q: 'Is it worth repainting vinyl siding on a 1980s Douglas colonial?',
      a: 'Often yes if it is faded and the panels are sound. Use a coating designed for vinyl and keep the color close to the original, since much darker shades absorb heat and can warp panels.',
    },
    {
      q: 'Does lakeside humidity change what paint I should use?',
      a: 'It changes the prep more than the product. Mildew-resistant primers and flexible, breathable exterior coatings help, but they only work on surfaces that have been cleaned, repaired and fully dried.',
    },
    {
      q: 'Can you paint over rot?',
      a: 'No. Soft or crumbling wood has to be replaced or properly repaired first. Paint over rot hides it for a season and then fails faster, usually at the lower trim and sills.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Douglas',
      href: '/douglas/interior-painting',
      note: 'Plaster, drywall and trim inside the same houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Grafton',
      href: '/grafton/exterior-painting',
      note: 'A nearby Central MA town with its own housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about the siding and the shade.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'douglas/cabinet-refinishing',
  title: 'Cabinet Refinishing in Douglas, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Douglas, MA: 1980s-90s oak cabinets, older village kitchens and lake cottages. Spray finish and a free estimate.',
  h1: 'Cabinet Refinishing for Douglas, MA Kitchens',
  lede:
    'Painted and refinished kitchen and bath cabinets for Douglas homes, with a clear look at when to refinish and when to replace.',
  intro: [
    'Douglas has a lot of kitchens from the 1970s through the 1990s, and many still have the original solid-wood or veneer cabinets. The median home here was built around 1987, which puts a typical kitchen in the honey-oak era: raised-panel doors, brass pulls and a finish that has gone orange or sticky around the stove. The boxes are usually solid, which is exactly the situation where refinishing makes sense.',
    'Older village houses in East Douglas and seasonal lake cottages have different cabinets: shallow painted face-frames, built-in hutches or plywood boxes. This page covers how each of these takes a new finish, what a refinish involves and how to decide against replacement.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for Tired Douglas Cabinets',
      intro: 'Cost and disruption matter, but so does the condition of the boxes.',
      columns: ['Option', 'Good when', 'Not great when', 'Disruption'],
      rows: [
        [
          'Refinish (paint or stain)',
          'The boxes are sound and the layout works',
          'Doors are warped, water-damaged or badly peeling',
          'Doors and drawer fronts leave for finishing; boxes get done on site over several days.',
        ],
        [
          'Reface',
          'You want a new door style and keep the boxes',
          'Veneer is lifting or the boxes are damaged',
          'Moderate: new doors and veneer on frames.',
        ],
        [
          'Replace',
          'The layout is the problem or boxes are failing',
          'Budget is tight and the existing boxes are fine',
          'Highest: demolition, countertops and plumbing may be involved.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Honey Oak Kitchens From the 1980s and 1990s',
      paragraphs: [
        'Oak has a pronounced grain, and that grain shows through paint unless it is filled. A smooth, modern-looking finish on oak cabinets means filling the grain, which is extra work, while leaving it gives a visible texture that some people like. Decide which you want before the estimate, because it changes the scope.',
        'Years of cooking leave a film of grease on doors near the range that a quick wipe does not remove. A real degreasing step is what lets primer bond, and it is the most common reason a cheap refinish peels around the stove and sink.',
        'Hardware is part of the decision. Holes from old pulls can be filled or reused; if you want a new pull size, plan the fill into the job and not around it.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Door-by-Door Sequence for a Cabinet Refinish',
      steps: [
        {
          title: 'Number and remove doors',
          desc: 'Doors, drawer fronts and hinges are labeled so they return to the same place.',
        },
        {
          title: 'Degrease and sand',
          desc: 'A strong degreaser removes kitchen film, then the surface is scuffed for adhesion.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dings, old hardware holes and, if you want, wood grain are filled and sanded smooth.',
        },
        {
          title: 'Prime',
          desc: 'A bonding primer suited to the existing finish is applied, sanded lightly and cleaned.',
        },
        {
          title: 'Finish coats',
          desc: 'Cabinet-grade enamel is applied, ideally sprayed on doors for an even surface, with time between coats.',
        },
        {
          title: 'Cure and reinstall',
          desc: 'Doors go back once cured enough to handle, with hardware, bumpers and adjusted hinges.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Types We See in Douglas',
      items: [
        {
          title: 'Raised-panel oak in a colonial kitchen',
          text: 'The most common case. The boxes are solid and the layout is usually fine, so the question is color and grain.',
        },
        {
          title: 'Painted face-frame in an older village house',
          text: 'Older paint may contain lead, so prep matters. The doors may be inset and uneven, which affects how they close after painting.',
        },
        {
          title: 'Plywood cabinets in a lake cottage',
          text: 'Moisture and seasonal use mean swelling at the bottoms. Check the toe-kick and sink base first.',
        },
        {
          title: 'Laminate or thermofoil',
          text: 'These take a special bonding primer, and thermofoil that is peeling is usually a candidate for replacement doors instead.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Sink-and-Stove Inspection for Oak Cabinets',
      intro: 'Ten minutes at the sink and stove tells you a lot.',
      items: [
        'Open every door: do they hang square and close without rubbing?',
        'Press the bottom of the sink base: is the wood soft or swollen?',
        'Look at the door edges near the stove for sticky, darkened finish.',
        'Check whether the doors are solid wood, veneer or thermofoil.',
        'Decide whether you want the grain visible or filled smooth.',
        'List hardware you want to keep, replace or relocate.',
        'Think about the layout: if you hate how the kitchen works, refinishing will not fix it.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Living Through a Cabinet Refinish by Season',
      items: [
        {
          title: 'Heated-house curing in January',
          text: 'Finishes cure well in a warm house. Heating and ventilation both matter when windows stay closed.',
        },
        {
          title: 'Rainy-week recoats',
          text: 'Humidity from rain can slow curing; low-humidity days are better for the final coats.',
        },
        {
          title: 'Windows open, kitchen outdoors',
          text: 'You can open windows, which helps, and set up an outdoor space for the family meals.',
        },
        {
          title: 'Done before Thanksgiving cooking',
          text: 'A common time to finish before holiday cooking; schedule early to avoid a rush.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will my oak grain still show if I paint the cabinets?',
      a: 'Yes, unless the grain is filled. Many people like a hint of texture, but if you want a smooth, modern finish, ask for grain filling to be included in the scope.',
    },
    {
      q: 'How long do refinished cabinets in a busy Douglas kitchen last?',
      a: 'It depends on prep and the coating. Cabinet-grade enamel on properly degreased, primed surfaces holds up to daily use, though impact and hot-pan splashes can still chip it.',
    },
    {
      q: 'Can you refinish cabinets with water damage under the sink?',
      a: 'Minor swelling can sometimes be repaired, but soft, crumbling particleboard needs to be replaced first. Refinishing does not fix structural damage.',
    },
    {
      q: 'Should the doors of my Douglas cabinets be sprayed or brushed?',
      a: 'Spraying generally gives a smoother finish with fewer brush marks, while brushing can work on face-frames and inside edges. Ask how each part of the cabinet will be done.',
    },
    {
      q: 'Do I need to empty all the cabinets?',
      a: 'Yes, the contents need to come out so doors and boxes can be cleaned and worked on. Plan a temporary place for dishes and food.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller look at the decision.',
    },
    {
      label: 'Interior painting in Douglas',
      href: '/douglas/interior-painting',
      note: 'Walls and trim to go with new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'The nearby city, with older housing stock.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share a photo of the kitchen through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'douglas/commercial-painting',
  title: 'Commercial Painting in Douglas, MA: Shops and Offices',
  description:
    'Commercial painting in Douglas, MA: East Douglas Main Street storefronts, offices, churches and light industrial space, scheduled around open hours.',
  h1: 'Commercial Painting for Douglas, MA Businesses',
  lede:
    'Storefronts, offices, institutional buildings and light industrial space painted around your hours, in a small town where customers notice.',
  intro: [
    'Douglas is not a big commercial market, and that shapes how painting work is planned. Business is concentrated around East Douglas, which became the town’s commercial centre in the 1830s and still has Main Street storefronts, including the Jenckes Store and Museum. Beyond the village there are small offices, service shops, a few churches and civic buildings and some light industrial or storage space.',
    'In a town this size a freshly painted storefront is noticed, and a closed shop for a week costs real money. The questions for commercial painting here are how to keep the business running, how to match a building’s age and what to do about weather on an exterior that faces the street.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around Open Hours on East Douglas Main Street',
      paragraphs: [
        'A storefront cannot always close. Interior work in a shop or office is usually phased: one section at a time, after hours or on days the business is closed, with fixtures covered and the space back in order by opening. Ask for a written schedule with start and finish times for each area.',
        'Exterior storefront work is usually done during weeks with a stable forecast, with the entrance kept open and wet-paint signs and barriers placed where customers walk. Scaffolding or lifts on a sidewalk may need to be coordinated with the town, so raise that early.',
        'Older buildings add detail work: storefront trim, window sash and cornices have many layers of paint, and a building from before 1978 needs lead-safe handling. A realistic estimate separates the broad wall areas from the detailed trim.',
        'One more local factor is parking and access. Small-town lots are tight, and a crew van, a lift and a customer car share the same few spaces. Agree in advance where equipment sits, how deliveries are staged and who unlocks the building each morning, so the first hour of every work day is not spent sorting it out.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types and What Each Needs',
      intro: 'A commercial painting scope changes a lot depending on the building.',
      columns: ['Building', 'Typical work', 'Main concern', 'Scheduling'],
      rows: [
        [
          'Main Street storefront',
          'Exterior wood or masonry, signboard, trim, interior walls',
          'Curb appeal and leaded older paint',
          'Exterior in dry weeks; interior after hours.',
        ],
        [
          'Small office',
          'Walls, doors, ceiling tile spot work',
          'Low odor and minimal disruption',
          'Evenings or weekends, phased by suite.',
        ],
        [
          'Church or hall',
          'High ceilings, plaster, trim, steeple trim',
          'Access height and event calendar',
          'Between services and events; lifts or scaffolding.',
        ],
        [
          'Light industrial or warehouse',
          'Block walls, steel, floors, line striping',
          'Durability, floor coatings and dust',
          'Weekends or shutdown periods.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign a Commercial Painting Scope',
      items: [
        'Is the work phased so your business stays open, and who signs off on each phase?',
        'What products are used indoors, and what is the odor and drying plan?',
        'How are customer entrances, signs and sidewalks protected?',
        'Is the building older than 1978, and how will lead-safe practices apply?',
        'Who covers fixtures, merchandise and equipment?',
        'What is the weather plan for exterior work and how is rain handled?',
        'Is there a written schedule with start and finish dates by area?',
        'What is the final walkthrough process and who approves it?',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Phased Commercial Job Runs Day to Day',
      steps: [
        {
          title: 'Walk the site with the manager',
          desc: 'Identify hours, no-go areas, deliveries, noise limits and access for ladders and lifts.',
        },
        {
          title: 'Set the phase map',
          desc: 'Break the building into sections that can be closed off, painted and returned to use in order.',
        },
        {
          title: 'Protect and prep',
          desc: 'Cover fixtures and floors, patch and prime and mask signs and glass.',
        },
        {
          title: 'Paint in sequence',
          desc: 'Ceilings first, then walls, then trim and doors, keeping dry areas separate from wet ones.',
        },
        {
          title: 'Reopen and punch-list',
          desc: 'Return each section to use and complete touch-ups with the manager before moving on.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Douglas Exterior Issues That Show on a Storefront',
      items: [
        {
          title: 'Plow and salt splash',
          text: 'The lower few feet of a street-facing wall take the worst of winter. Expect more wear there and plan touch-up.',
        },
        {
          title: 'Sun on south faces',
          text: 'Fading and chalking show on sunny faces first, especially dark colors on signboards.',
        },
        {
          title: 'Masonry moisture',
          text: 'Painted brick that cannot breathe holds water. Ask about breathable coatings and repointing before painting.',
        },
        {
          title: 'Sign and trim detail',
          text: 'Crisp lines around windows and signs matter more than speed; it is the first thing customers see.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Season for Business Painting',
      items: [
        {
          title: 'Post-salt exterior planning',
          text: 'Good for planning exterior work once salt and sand are cleaned off and the walls are dry.',
        },
        {
          title: 'Peak exterior weather',
          text: 'Best exterior weather; interior work can be scheduled around slower seasons for your business.',
        },
        {
          title: 'Short pre-frost window',
          text: 'Exterior window is shorter, so book early.',
        },
        {
          title: 'Quiet-season interior phasing',
          text: 'Interior work moves indoors; many shops find January and February quiet enough for phased repainting.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can you paint my Douglas shop without closing?',
      a: 'Often yes, by phasing the work and doing noisy or smelly steps outside open hours. It takes planning, so ask for a written schedule and agree on which areas are off limits at what times.',
    },
    {
      q: 'Do I need permission to put a lift or scaffold on the sidewalk on Main Street?',
      a: 'Possibly. Equipment that occupies a public sidewalk or road may need town approval. Check with the town before scheduling, and let your painter know early so the plan is realistic.',
    },
    {
      q: 'What paint is best for a busy office hallway?',
      a: 'A durable, washable eggshell or satin finish is common for hallways and break rooms. Low-odor products help if staff stay in the building during work.',
    },
    {
      q: 'How do you handle old painted brick on a commercial building?',
      a: 'Start by checking mortar and moisture. Peeling paint on brick usually means water is trapped, so repairs and a breathable coating are better than another thick coat over failing paint.',
    },
    {
      q: 'Can a church or hall in Douglas be painted around events?',
      a: 'Usually, by scheduling around the calendar and working in phases. High ceilings may need lifts or scaffolding, which should be included in the scope up front.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for business owners.',
    },
    {
      label: 'Exterior painting in Douglas',
      href: '/douglas/exterior-painting',
      note: 'Siding and trim details that also apply to storefronts.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The nearest larger commercial market.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us your hours and building type.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'douglas',
  title: 'Painters in Douglas, MA | Mass Painters Pro',
  description:
    'Painting in Douglas, MA: interior, exterior, cabinet refinishing and commercial. What matters on East Douglas, wooded and lakeside properties.',
  h1: 'Painting Services in Douglas, Massachusetts',
  lede:
    'Four painting services for a town of mill-village houses, 1980s colonials, lake cottages and a small Main Street business district.',
  intro: [
    'Douglas sits in the southern part of Worcester County against the Rhode Island border, and a large share of the town is Douglas State Forest, woods, ponds and wetland. People here mostly own their homes, and the median house was built around 1987, though a good number are older, especially around East Douglas.',
    'That mix shapes every painting decision. Newer colonials mostly need drywall prep and a refresh of tired builder paint. Older village houses bring plaster, wood siding and the lead-paint question. Lakeside and wooded lots add moisture. The sections below point you to the service page that fits your property.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Pick the Page That Fits Your Douglas Project',
      items: [
        {
          title: 'Rooms inside the house',
          text: 'Walls, ceilings and trim, plus what to know about plaster and pre-1978 paint. See interior painting for Douglas homes.',
        },
        {
          title: 'Siding and trim outside',
          text: 'Shaded wooded lots, lakeside humidity and freeze-thaw. See exterior painting for Douglas homes.',
        },
        {
          title: 'The kitchen',
          text: 'Oak cabinets from the 1980s and 1990s and the refinish-or-replace decision. See cabinet refinishing in Douglas.',
        },
        {
          title: 'A business or building',
          text: 'Storefronts, offices and halls scheduled around open hours. See commercial painting in Douglas.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What the Douglas Landscape Does to Paint',
      paragraphs: [
        'Douglas State Forest covers 5,525 acres, including Wallum Lake and a white cedar swamp, and Whitins Reservoir is also in town. For a homeowner, the practical effect is shade and moisture: trees keep siding damp, and houses near water stay humid longer.',
        'Winter is the other factor. Water gets into cracks in paint, freezes, expands and pushes the coating off. Good prep and caulking matter more than a premium topcoat on a surface that is not sound.',
        'Because the town is rural, houses are often spread out and surrounded by woods. That affects access for ladders and lifts, drying times on shaded sides and how much debris falls on a freshly painted surface.',
        'Seasonal and second-home use matters as well. Lake cottages that sit closed for part of the year can hold moisture, and owners often want work done before the first warm weekend or after the last one. Booking those windows early, and saying so in the estimate request, keeps the schedule realistic.',
        'Older village buildings and newer subdivisions rarely share a painting plan. A mill-village house calls for scraping, wood repair and careful trim work, while a 1990s colonial usually calls for caulking, washing and a clean topcoat. Treat each property on its own condition, not on the street it sits on.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Houses of Douglas by Era and What They Usually Need',
      columns: ['Era', 'Typical house', 'Interior needs', 'Exterior needs'],
      rows: [
        [
          'Before 1970',
          'Village houses and capes, many near East Douglas',
          'Plaster repair and lead-safe prep',
          'Scraping, wood repair, priming',
        ],
        [
          '1970 to 1999',
          'Colonials, raised ranches, splits',
          'Drywall touch-ups, dated trim finishes',
          'Vinyl or wood siding refresh, caulking',
        ],
        [
          '2000 onward',
          'Newer builds',
          'Builder-grade paint upgrades',
          'Caulk failures and fading',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Douglas Painting Estimate Started',
      steps: [
        {
          title: 'Decide what is in scope',
          desc: 'List rooms, exterior faces, cabinets or building areas and any repairs you already know about.',
        },
        {
          title: 'Submit the online form',
          desc: 'Describe the property, its age and any concerns such as peeling, stains or moisture.',
        },
        {
          title: 'Site visit',
          desc: 'An estimator looks at surfaces, access and conditions that cannot be seen in photos.',
        },
        {
          title: 'Review a written scope',
          desc: 'Compare what is included, including prep, coats, repairs and cleanup.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire Any Painter in Douglas',
      items: [
        'Ask what prep is included, not just how many coats.',
        'Ask how the house’s age affects lead-safe handling.',
        'Ask how shaded or lakeside sides are dried before painting.',
        'Ask who is on site and who supervises.',
        'Ask how weather delays are handled.',
        'Get the scope in writing, including cleanup and touch-ups.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Douglas Property Owners',
      items: [
        {
          title: 'Cold-weather indoor jobs',
          text: 'Interior work, cabinet refinishing and planning for spring exterior jobs.',
        },
        {
          title: 'Walking the siding after mud season',
          text: 'Inspect siding after thaw and book exterior work for the first dry stretch.',
        },
        {
          title: 'Shade-limited exterior season',
          text: 'The core exterior season, with shaded sides still needing drying time.',
        },
        {
          title: 'Last dry weeks before frost',
          text: 'A second exterior window before cold nights set in, and a popular time for interior work.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro do in Douglas?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Douglas with details on what matters locally.',
    },
    {
      q: 'How do I ask for a painting estimate in Douglas?',
      a: 'Use the free-estimate form on the site. Describe the property, what you want painted and any known problems, and the estimate process starts from there.',
    },
    {
      q: 'Is Douglas mostly older or newer housing?',
      a: 'Mixed. The median home was built around 1987, about 45% of homes in the school district date from 1970 to 1999, roughly 30% predate 1970, and about a quarter are from 2000 or later.',
    },
    {
      q: 'Does living near Wallum Lake or the state forest affect painting?',
      a: 'Yes. Shade and moisture slow drying and encourage mildew, so washing, repairs and drying time matter more on wooded and waterfront lots.',
    },
    {
      q: 'Do you need to test for lead before painting an older Douglas home?',
      a: 'Homes built before 1978 may contain lead paint. Testing is the only way to know, and any contractor disturbing old paint should explain how they contain dust and clean up.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Douglas',
      href: '/douglas/interior-painting',
      note: 'Rooms, trim and plaster in local houses.',
    },
    {
      label: 'Exterior painting in Douglas',
      href: '/douglas/exterior-painting',
      note: 'Siding for shaded and lakeside lots.',
    },
    {
      label: 'Cabinet refinishing in Douglas',
      href: '/douglas/cabinet-refinishing',
      note: 'Kitchen cabinets from the 1980s and later.',
    },
    {
      label: 'Commercial painting in Douglas',
      href: '/douglas/commercial-painting',
      note: 'Storefronts, offices and halls.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

export const douglasPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const douglasHub: LocalPage = hub;
