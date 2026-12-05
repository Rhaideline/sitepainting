import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LUNENBURG, MA — research notes.
 *
 * Sources actually opened for this file:
 *  - Wikipedia: Lunenburg, Massachusetts (ZIP 01462, Routes 2A / 13 / 225,
 *    Whalom Lake, Whalom Park closed 2000, bordering towns, elevation 509 ft)
 *  - Wikipedia: Lunenburg Historic District (NRHP, 102 acres, 77 buildings,
 *    Federal / Greek Revival, Cushing House c. 1724, Turkey Hill)
 *  - EPA Renovation, Repair and Painting Program page (epa.gov/lead)
 * The town website and mass.gov refused automated access, so no local
 * commission rule or state lead-law statement is quoted here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA’s RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, and that their employees be trained.',
    'The required training covers lead-safe work practices that minimize occupants’ exposure to lead hazards.',
    'The rule covers all firms, including sole proprietorships.',
    'It does not apply to homeowners doing RRP projects in their own pre-1978 homes, but it does apply if you rent all or part of the home, run a childcare business there, or flip homes for profit.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so confirm the state’s current firm-certification steps before you hire.',
  ],
};

export const lunenburgProfile: CityProfile = {
  slug: 'lunenburg',
  county: 'Worcester County',
  zips: ['01462'],
  areas: [
    'Lunenburg Center (Lunenburg Historic District)',
    'Turkey Hill',
    'Whalom Lake',
    'Lake Shirley',
    'Hickory Hills Lake',
    'Massachusetts Avenue (Route 2A) corridor',
    'Electric Avenue (Route 13) near the Leominster line',
  ],
  housing:
    'Lunenburg was a rural, farming town until before World War I, bypassed by factory growth because it had little water power and no railroad. That history left a small core of very old wood-frame houses around the common, many in Federal and Greek Revival styles, alongside a much larger layer of mid-century and later houses. The town’s own housing profile in this repo points to 1960s through 1980s construction: colonials, ranches and capes, plus lakefront homes. Around Hickory Hills Lake the development began as a private community largely made up of vacation cottages, some of which have since become year-round homes.',
  ground:
    'The town center sits on high ground near Turkey Hill, with an elevation of about 509 feet, so hilltop houses meet wind and driven rain without much tree cover to break it. Water covers a bit under 5% of the town, much of it Whalom Lake, Lake Shirley and Hickory Hills Lake. Lakeside lots stay damp and shaded in a way upland lots do not, which matters for mildew and for how long paint stays soft after a wet week.',
  landmarks: [
    'Lunenburg Historic District (National Register, 1988; 102 acres, 77 historically significant buildings)',
    'Cushing House (c. 1724) and Stillman Stone House (c. 1730)',
    'Town hall in a former Unitarian church, with Congregational and Methodist churches',
    'Whalom Lake and the former Whalom Park site (park closed in 2000)',
    'Lake Shirley and Hickory Hills Lake',
    'Turkey Hill',
  ],
  roads: ['Route 2A (Massachusetts Avenue)', 'Route 13 (Electric Avenue and Chase Road)', 'Route 225 (West Groton Road)', 'Main Street', 'Highland Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'lunenburg/interior-painting',
  title: 'Interior Painting Lunenburg MA: Colonials to Cottages',
  description:
    'Interior painting for Lunenburg, MA homes: 1960s–80s colonials and capes, old village houses and lake cottages, with lead-safe prep where it applies.',
  h1: 'Interior Painting for Lunenburg Homes, From Village Farmhouses to Lake Cottages',
  lede:
    'Walls, ceilings and trim painted around how Lunenburg houses were actually built: plaster near the common, drywall in the colonials, knotty pine and paneling in the cottages.',
  intro: [
    'Lunenburg is a town where two very different kinds of rooms sit a few miles apart. Around the common, wood-frame houses in the Federal and Greek Revival tradition, some dating to the 1720s and 1730s, have plaster walls, wide trim and floors that are no longer level. Out on the main roads and around the lakes, the typical house is a colonial, ranch or cape from roughly the 1960s through the 1980s, with drywall, hollow-core doors and builder-grade trim. Painting both well starts with admitting they are different jobs.',
    'This page is about the inside of the house: how the age of your Lunenburg home changes surface prep, which rooms deserve the most care, what a lead-safe approach means if the house predates 1978, and what to ask a painter before anyone moves furniture. You can request a free estimate with the form on the site when you are ready.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Interiors You Find Inside Lunenburg Walls',
      intro: 'The wall surface decides how much of a job is prep, so start by identifying what you actually have.',
      items: [
        {
          title: 'Plaster in a house near the common',
          text: 'Old plaster carries hairline cracks, patched cracks and decades of paint layers. Cracks need to be opened, filled and re-taped or skimmed before color goes on, or they come back along the same lines.',
        },
        {
          title: 'Drywall in a 1970s colonial',
          text: 'Seams and nail pops show up under flat light, especially along stairwells and tall entry walls. Primer over bare joint compound matters here, since it keeps the topcoat from flashing.',
        },
        {
          title: 'Paneling and knotty pine in a cottage',
          text: 'Original lake-cottage interiors often have tongue-and-groove boards or wood paneling. Sealing knots and deglossing is what keeps tannins and old varnish from telegraphing through a light color.',
        },
        {
          title: 'Mixed rooms after an addition',
          text: 'A house expanded in the 1980s may have drywall in the new wing and plaster in the old, with two different textures meeting at a doorway. Matching the sheen across them takes planning.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a Hilltop House Needs Different Wall Prep Than a Lakeside One',
      paragraphs: [
        'Elevation in Lunenburg sits around 509 feet, and the town center is on high ground near Turkey Hill. A house there tends to be dry, breezy and cold in winter, which shows up inside as drafty window trim, cracked caulk lines and paint that peels off sills where condensation has collected.',
        'Houses near Whalom Lake, Lake Shirley and Hickory Hills Lake live with more moisture. Bathrooms and kitchens are the obvious problem, but cottage conversions with a damp crawlspace can also push humidity into the lower walls. Before painting those rooms, a painter should look for mildew staining, bubbling near baseboards and a musty smell, and the cause should be dealt with first. Paint over an active moisture problem and it simply fails again.',
        'Seasonal cottages that have become year-round homes bring another habit worth checking: paneled rooms heated for the first time through January. Wood moves as it dries. Expect gaps between boards to open and close, and use a flexible filler at those seams rather than a hard patching compound.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting Before 1978: What the EPA Rule Means for a Lunenburg Home',
      intro:
        'A lot of Lunenburg housing was built before 1978, which is the cutoff federal law uses for lead-based paint. This is the official rule, from the EPA page we read.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Order for Painting an Occupied Lunenburg House',
      intro: 'Most people stay home while the interior is painted. This sequence keeps the household functional.',
      steps: [
        {
          title: 'Walk the house and mark the problems',
          desc: 'Cracks, stains, nail pops, peeling trim and loose caulk get marked before anyone opens a can. You approve the list so there are no surprises about what is included.',
        },
        {
          title: 'Move and cover',
          desc: 'Furniture goes to the room center and is covered. Floors, stairs and hardware are protected, and doors you still need stay usable.',
        },
        {
          title: 'Repair and prime',
          desc: 'Patching, sanding and spot priming happen first, followed by full primer where the surface changed. Old gloss trim is deglossed or sanded so topcoats bond.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished work. Trim is last so crisp edges are not scuffed.',
        },
        {
          title: 'Walk-through before cleanup is called done',
          desc: 'Natural light and a flashlight show missed spots. Touch-ups happen with the same paint, and leftover labeled cans stay with you.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Common Lunenburg Rooms',
      intro: 'Sheen changes how much a wall hides, and how much it tolerates a wet sponge.',
      columns: ['Room', 'Sheen to consider', 'Why', 'Watch for'],
      rows: [
        ['Living rooms and bedrooms in drywall colonials', 'Flat or matte', 'Hides the seam lines and small waves in 1970s drywall.', 'Scuffs more easily, so trim and door edges need a tougher finish.'],
        ['Plaster rooms in older village houses', 'Matte or eggshell', 'A little sheen survives cleaning without highlighting every ripple.', 'Higher sheen shows plaster waves under side light.'],
        ['Kitchens and baths, lake cottages included', 'Satin or semi-gloss', 'Wipes clean and resists steam and cooking splatter.', 'Needs a clean, degreased, well-sanded surface to hold.'],
        ['Trim, doors and window casings', 'Semi-gloss or satin enamel', 'Takes hand wear, and old profiles stay crisp.', 'Brush marks if the product is not leveled; ask about the enamel type.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before a Lunenburg Interior Job Starts',
      intro: 'Specific answers here separate a thorough crew from a quick roll-over.',
      items: [
        'Was my house built before 1978, and how will lead-safe practices be handled if paint is disturbed?',
        'Which rooms have plaster and which have drywall, and how will each be prepared?',
        'How will the painter treat moisture stains or mildew near the lake-facing walls?',
        'Is trim sanded or deglossed, or only painted over?',
        'What is covered in the estimate: ceilings, closets, doors, stairs, and both sides of doors?',
        'Which primer will be used on repaired patches, and why?',
        'How are rooms protected while my family lives in the house?',
        'What happens if hidden damage turns up once old wallpaper or paneling comes off?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Lunenburg house was built in the 1970s. Do I need to worry about lead paint?',
      a: 'The federal cutoff is 1978, so a house from the early 1970s is within it and a house from after 1978 generally is not. If paint will be disturbed in a pre-1978 house, EPA’s rule requires paid painters to be certified and use lead-safe work practices. Homeowners working on their own homes are not covered by that rule, but the same precautions are sensible. Ask the painter how they handle it and ask for it in the estimate.',
    },
    {
      q: 'Can you paint over wallpaper in an older Lunenburg house?',
      a: 'Sometimes, but it often goes badly. Wallpaper over plaster can hide cracks and several paint layers; paint can make seams reappear or bubble the paper. Removal and a skim of joint compound is the more reliable route when the walls are in poor shape, and a painter should show you the condition before recommending either.',
    },
    {
      q: 'Why does the paint peel in the bathroom of my lakeside cottage?',
      a: 'Peeling in a lake-area bathroom usually points to moisture rather than a bad paint job: poor ventilation, steam with no fan, or a damp wall behind the finish. A durable bath paint helps, but fixing the ventilation or leak is what keeps the new paint on the wall.',
    },
    {
      q: 'How do I pick colors for a house with low light from the trees?',
      a: 'Wooded and lakeside lots often get softer, cooler light, which makes grays and blues read darker than the chip. Test large samples on the actual wall and look at them in morning, midday and evening before committing to a color for the whole room.',
    },
    {
      q: 'Is interior painting messy enough that we have to move out?',
      a: 'Usually not. Rooms are covered and worked one at a time, and most families stay in the house. The exceptions are floors being refinished at the same time, or a household with someone sensitive to odors, in which case lower-odor products and ventilation planning matter more than leaving.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Lunenburg',
      href: '/lunenburg/exterior-painting',
      note: 'The outside of the same house, with notes on hilltop wind and lakeside damp.',
    },
    {
      label: 'Cabinet refinishing in Lunenburg',
      href: '/lunenburg/cabinet-refinishing',
      note: 'For kitchens that need new color without a full remodel.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a renovation.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to share the address and rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'lunenburg/exterior-painting',
  title: 'Exterior Painting in Lunenburg, MA: Hilltop Weather',
  description:
    'Exterior house painting in Lunenburg, MA: hilltop wind, lakeside mildew, clapboard and vinyl siding, and which months suit paint in north Worcester County.',
  h1: 'Exterior House Painting in Lunenburg, Massachusetts',
  lede:
    'Siding, trim and doors painted for a town of high ground and lakes, where the same week of weather behaves differently on a hill than at the water.',
  intro: [
    'Lunenburg’s center sits near the top of Turkey Hill at about 509 feet, in a town that was farmland until just before World War I. Houses on that high ground catch wind-driven rain and strong afternoon sun without much cover. A few miles away, houses around Whalom Lake, Lake Shirley and Hickory Hills Lake sit in damp, often shaded air where mildew and slow drying are the bigger risk. The paint system that works on one side of town is not automatically right for the other.',
    'This page covers the outside of the house in Lunenburg: what siding you probably have, how exposure changes the prep, which months suit the work, and what a good exterior estimate should spell out. If you want a free estimate, the form on the site is the way to request one.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Where Lunenburg Exterior Paint Work Fits in the Year',
      intro: 'North Worcester County has a real winter, so the usable painting window is shorter than many homeowners expect.',
      items: [
        {
          title: 'Thaw-dry weeks from late April',
          text: 'Once nights stop dropping near freezing and the siding has dried from the thaw, this is a good start for scraping and priming. Wood that is still wet from snowmelt will not hold primer.',
        },
        {
          title: 'Warm-weather weeks that suit Lunenburg siding',
          text: 'The most dependable stretch. Lakeside houses still need a dry-weather check, since morning dew sits late on shaded north walls and can interrupt work.',
        },
        {
          title: 'Cool-dry days before the first hard frost',
          text: 'Cool, dry days are good for paint, but cold nights shorten the work day. Painters watch dew point and overnight lows rather than the daytime high.',
        },
        {
          title: 'Deep winter planning months',
          text: 'Not a season for repainting siding. It is a good time to collect estimates, choose colors and book the next spring.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Turkey Hill Wind Versus Lake Shore Damp',
      paragraphs: [
        'On the hill, the failures are mechanical. Paint on south and west faces ages first from sun and wind-driven rain, chalking, fading and opening up at butt joints. Window sills and the bottoms of door casings fail next because water sits there. A good prep job sands and spot-primes bare wood, replaces failed caulk and checks the lower edge of every board, not just the visible face.',
        'At the lakes, the pattern changes. Shaded siding and trim stay damp, and mildew shows up as gray or black streaks on north-facing walls and under eaves. Washing and a mildew treatment before painting is not optional there, because paint put over living mildew will look fine for a season and then stain through. Raised decks and boat-side stairs add trim that stays wet most of the summer.',
        'Houses that were built as seasonal cottages and are now lived in year-round often have thin original trim and older, narrow clapboard. Those need more careful scraping, and rotten boards should be replaced instead of buried under paint.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Lunenburg and How They Take Paint',
      intro: 'The substrate decides the prep. Here is how the common ones behave.',
      columns: ['Siding', 'Where it turns up', 'Prep that matters', 'Main risk'],
      rows: [
        ['Wood clapboard', 'Older village houses near the common, some cottages', 'Scrape loose paint, sand edges, prime bare wood, caulk joints', 'Rot at the bottom edge and around windows'],
        ['Cedar shingles', 'Capes and lake cottages', 'Wash, let dry fully, prime or stain per the existing finish', 'Mildew and uneven absorption'],
        ['Vinyl siding', 'Many 1970s–80s colonials and ranches', 'Wash and use paint formulated for vinyl; stay near the original shade', 'Dark colors can warp panels in the sun'],
        ['Aluminum siding', 'Mid-century houses, some now resided', 'Remove chalk, prime where metal is bare', 'Dents and rust at cut edges'],
        ['Plywood and T1-11', 'Garages, additions, sheds', 'Seal edges, fill checking, prime thoroughly', 'Surface cracks that let in water'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What We Look For When a Lunenburg Exterior Starts Failing',
      items: [
        {
          title: 'Peeling that starts at a window sill',
          text: 'Water gets in at the sill, rides under the paint and lifts it. The fix is a flat sill and sealed joints, plus paint on all six sides of any replaced board.',
        },
        {
          title: 'Chalky color on the south wall',
          text: 'A powdery surface on a wall that gets the most sun means the finish has broken down. A wash and proper primer are needed before the new coat.',
        },
        {
          title: 'Green or black streaks under the eaves',
          text: 'That is usually mildew in a place that stays damp. Cleaning comes first, and trimming back branches helps sunlight dry the wall.',
        },
        {
          title: 'Bubbles along a deck ledger or porch post',
          text: 'Moisture is coming from behind or below. Painting hides it for a month, so the cause has to be found.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Lunenburg Exterior Repaint Usually Runs',
      steps: [
        {
          title: 'Wash and inspect',
          desc: 'Pressure or soft washing removes dirt and mildew. Once the house is clean, soft spots and open joints are easy to see.',
        },
        {
          title: 'Scrape, sand, replace',
          desc: 'Loose paint comes off, edges are feathered and rotten boards are marked for replacement. In a pre-1978 house this is the stage where lead-safe practices matter most.',
        },
        {
          title: 'Prime and caulk',
          desc: 'Bare wood and patched areas are primed. Gaps are filled with exterior caulk that stays flexible through winter.',
        },
        {
          title: 'Two finish coats',
          desc: 'Exterior-grade paint goes on in dry weather with enough drying time between coats, since cold nights slow curing.',
        },
        {
          title: 'Doors, shutters and final walk',
          desc: 'Doors, shutters and small details are finished last, then the property is cleaned up and checked with you.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire an Exterior Painter in Lunenburg',
      items: [
        'Does the estimate describe the prep for each side of the house, not just a single price for the whole exterior?',
        'How will lakeside or shaded walls be washed and treated for mildew?',
        'What caulk and primer will be used, and why those?',
        'Is any carpentry included, such as replacing rotten trim or sill sections?',
        'Is the house pre-1978, and how will paint disturbance be handled safely?',
        'Is any part of the house in the Lunenburg Historic District, and has the town been asked about exterior changes?',
        'How many coats are planned, and what is the minimum temperature for painting?',
        'How will plantings, windows and the driveway be protected?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need town approval to repaint my house in Lunenburg?',
      a: 'Often not, but it depends on where the house is. The Lunenburg Historic District, centered on the common and listed on the National Register in 1988, covers 102 acres and 77 historically significant buildings. If your house is in or near that area, ask the town’s offices whether your address falls under any local review before changing colors or materials. National Register listing alone does not control private paint choices.',
    },
    {
      q: 'What exterior colors suit an old house near Lunenburg common?',
      a: 'Federal and Greek Revival houses, which are well represented there, traditionally wore white, cream, pale yellow, soft grays and muted greens with darker trim or shutters. Bold colors can look out of place, and a few test boards on the house in different light tell you more than a chip does.',
    },
    {
      q: 'Is vinyl siding okay to paint?',
      a: 'Yes, with paint formulated for vinyl and a color close to the original in lightness. Very dark colors absorb heat and can warp panels, especially on sunny south and west walls. Cleaning and following the paint maker’s guidance matters more than anything else.',
    },
    {
      q: 'How often does a house near a Lunenburg lake need repainting?',
      a: 'There is no single answer because it depends on shade, siding and prep. Shaded, damp walls tend to show mildew and early wear sooner than open, sunny ones, and honest inspection of the south and north faces will tell you more than a calendar.',
    },
    {
      q: 'Can painting wait until I replace the gutters?',
      a: 'It is better to fix the gutters first. Overflowing gutters soak the siding below them and shorten the life of new paint, and replacing them after painting risks scuffing the fresh finish.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lunenburg',
      href: '/lunenburg/interior-painting',
      note: 'The rooms behind the siding, from plaster to cottage paneling.',
    },
    {
      label: 'Painting services in Lunenburg',
      href: '/lunenburg',
      note: 'An overview of all four services for the town.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types hold up through freeze-thaw and humidity.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share the address and siding type through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'lunenburg/cabinet-refinishing',
  title: 'Cabinet Refinishing in Lunenburg, MA: Kitchens by Era',
  description:
    'Kitchen cabinet refinishing in Lunenburg, MA: oak and maple boxes from the 1970s–80s, cottage kitchens and old-house cabinets, refinish or replace.',
  h1: 'Kitchen Cabinet Refinishing in Lunenburg, MA',
  lede:
    'New color and a durable finish on the cabinets you already own, matched to the kitchens Lunenburg houses really have.',
  intro: [
    'Most Lunenburg kitchens fall into a few families. The colonials and capes built from the 1960s through the 1980s often have solid-wood or veneer cabinet boxes in oak or maple, with raised-panel doors and a honey or orange-brown finish. Lake cottages that became year-round homes tend to have smaller, simpler kitchens with painted or plain plywood cabinets and tight layouts. In the old houses around the common, a kitchen may mix a hundred-year-old pantry with a 1980s remodel.',
    'When the boxes are sound, refinishing changes the whole look of the room for much less than replacement. This page explains how the age of a Lunenburg kitchen affects the work, how to decide between refinishing and replacing, and what to ask about before cabinets are taken off the wall. Free estimates are requested through the form on the site.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'From Greasy Oak to Smooth Finish: The Cabinet Sequence',
      intro: 'Cabinet finishing is mostly preparation. The order below is what gives a finish that does not peel at the handles.',
      steps: [
        {
          title: 'Number, remove and label',
          desc: 'Doors, drawer fronts and hardware come off and are numbered, so every door goes back where it came from.',
        },
        {
          title: 'Degrease first',
          desc: 'Decades of cooking film collect around the stove, the sink and the handles. Without a strong degreasing, new finish simply slides off.',
        },
        {
          title: 'Sand and fill',
          desc: 'Old finish is scuffed or sanded. Open oak grain is filled if a smooth look is wanted, and dings and old hardware holes are patched.',
        },
        {
          title: 'Bonding primer',
          desc: 'A primer made to grip slick, hard surfaces locks the foundation. Cutting this step is the most common reason cabinet paint fails early.',
        },
        {
          title: 'Sprayed or carefully brushed topcoats',
          desc: 'Thin, even coats of a hard-wearing cabinet finish with proper drying time between them. Spraying leaves fewer brush marks, but needs masking of the whole kitchen.',
        },
        {
          title: 'Reinstall and adjust',
          desc: 'Hinges are tuned so doors close evenly, and new hardware goes in. Doors should be treated gently for the first few weeks while the finish hardens.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace in a Lunenburg Kitchen',
      intro: 'There is no right answer for every house. This compares the three realistic paths.',
      columns: ['Path', 'Best when', 'What stays', 'Trade-off'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid and the layout works', 'Boxes, doors and layout', 'Cannot fix a bad layout or worn-out interiors'],
        ['Reface', 'You want a new door style or a veneered look', 'Boxes only', 'Costs more than refinishing and less than new cabinets'],
        ['Replace', 'Boxes are swollen, water damaged, or the layout needs to change', 'Nothing', 'Highest disruption and expense'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Kitchen Your Lunenburg House Came With',
      paragraphs: [
        'A 1970s or 1980s colonial usually has a standard run of upper and lower cabinets along two or three walls, with a peninsula or a small island in some. The boxes are often better than they look. Oak and maple veneer over plywood handles refinishing well, and the dated look comes mainly from orange-toned finish and brass pulls. Painting or restaining to a lighter, more neutral color, and updating hardware, changes the feel with the layout left alone.',
        'Lake cottages that have turned into permanent homes are another story. The kitchen may be a galley with limited counter, and cabinets built from plywood or particleboard that have been through damp summers. Check the bottom of the sink base and the corners for swelling. If the board is soft, a refinish will not last, and replacement of that section is worth discussing.',
        'In the older houses near the common, kitchens are often a patchwork: an original built-in cupboard, a 1950s steel or wood run and a newer section. The key question is whether you want it all to match. A single color can unify very different cabinet styles without rebuilding any of them.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems That Show Up on Lunenburg Cabinets',
      items: [
        {
          title: 'Sticky film around the range hood and handles',
          text: 'Grease and hand oils build up over decades. They must be fully removed or adhesion fails, so a painter should be able to explain the degreasing step.',
        },
        {
          title: 'Soft, swollen sink bases',
          text: 'Slow leaks and humidity cause particleboard to swell and crumble. Refinishing over it is wasted money, so repair or replace the base first.',
        },
        {
          title: 'Veneer peeling at the edges',
          text: 'Older veneer can lift along door edges. It can sometimes be glued and clamped before finishing, but if it is widespread, new doors may be a better route.',
        },
        {
          title: 'Warped doors that rub or gap',
          text: 'Warped or poorly hung doors look bad under any finish. Hinge adjustment or replacement of a few doors is cheaper than it sounds.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ask These Before Your Cabinets Leave the Wall',
      items: [
        'Will doors and drawer fronts be sprayed off-site or in my kitchen, and how will dust be controlled?',
        'What cleaner and primer are used on a greasy, glossy, old finish?',
        'Are the cabinet boxes refinished in place, and how is the rest of the kitchen masked?',
        'What happens to my appliances and countertops during the work?',
        'Is hardware replacement included, and will old holes be filled if I choose new pulls?',
        'How long before the cabinets can be used normally, and when can I wash them?',
        'Is the finish a water-based enamel, and how does it hold up to cleaning?',
        'What is the plan if some doors turn out too warped to refinish?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Kitchen Timing Through a Lunenburg Year',
      items: [
        {
          title: 'Open-window weeks and lake humidity',
          text: 'Good airflow helps finishes dry and carries odors out. Humidity near the lakes can slow curing, so a dry week is better than a muggy one.',
        },
        {
          title: 'Cabinet jobs squeezed in before guests arrive',
          text: 'Many households want the kitchen finished before guests arrive. Booking early matters because that is a busy stretch.',
        },
        {
          title: 'Cabinet finishing in a closed-up kitchen',
          text: 'Doable with ventilation planning and a warm room. Cold, dry heat can help finishes cure evenly, but a kitchen below about 60 degrees slows hardening.',
        },
        {
          title: 'A refresh before grilling season',
          text: 'A good moment to refresh a kitchen before the busy season. Old cabinets that survived winter humidity are easy to assess.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will my oak cabinets still show grain after refinishing?',
      a: 'Painted oak shows grain unless a grain filler is used to smooth it. Some owners like the texture and some want a flat modern look, so decide before the job begins. Restaining keeps the grain visible by design.',
    },
    {
      q: 'How long do refinished cabinets last in a busy kitchen?',
      a: 'It depends on prep and finish rather than on any fixed number. A degreased, scuffed, primed surface with a hard enamel topcoat holds up well, while a rushed job chips at the handles quickly. Gentle use during the first weeks while the finish cures makes a real difference.',
    },
    {
      q: 'Can cottage cabinets from a lakeside house be refinished?',
      a: 'If the boxes are solid and dry, yes. Check the sink base, the floor edge of the bottom cabinets and any spot near a window for swelling or mold. Damaged sections need repair or replacement first.',
    },
    {
      q: 'Do I have to empty everything and move out?',
      a: 'Cabinets need to be emptied for the work, but you do not have to move out. Plan to cook simply for a few days while doors are off and finishes cure.',
    },
    {
      q: 'Should I choose paint or stain for 1980s maple cabinets?',
      a: 'Paint hides the old color completely. Stain only works when you go darker or similar, since it cannot cover an existing finish well. Maple takes paint smoothly, but a painter should test a sample door first.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lunenburg',
      href: '/lunenburg/interior-painting',
      note: 'Walls and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the two routes.',
    },
    {
      label: 'Cabinet refinishing in Worcester',
      href: '/worcester/cabinet-refinishing',
      note: 'The same service in a larger Worcester County city with different housing.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send kitchen photos and details through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'lunenburg/commercial-painting',
  title: 'Commercial Painting in Lunenburg, MA: Route 2A & 13',
  description:
    'Commercial painting in Lunenburg, MA: storefronts on Massachusetts Avenue, offices, schools and light industrial space, scheduled around open hours.',
  h1: 'Commercial and Business Painting in Lunenburg, MA',
  lede:
    'Storefronts, offices, institutional rooms and light industrial space painted around operating hours, with minimal downtime for the people using them.',
  intro: [
    'Lunenburg is a residential town with a small commercial footprint, and that shapes what business painting looks like here. The busiest strips run along Massachusetts Avenue (Route 2A) and Electric Avenue (Route 13) near the Leominster line, with additional civic buildings around the center, including the town hall and churches in the historic district and the public library on Massachusetts Avenue. Businesses are mostly small: shops, offices, service operations and community buildings.',
    'This page is for owners, property managers and committees. It covers how to schedule work around open hours, what changes by building type, where the historic district may matter, and what to ask a painter in writing. Request a free estimate with the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Business Along Route 2A and Route 13',
      paragraphs: [
        'Route 2A is the town’s main east-west street, and storefronts and offices on it are seen by every passing driver. Faded sign boards, chalky trim and peeling door frames read as neglect from the road, so exterior refreshes tend to pay off visibly. Route 13 along Electric Avenue brings a different mix of building types, with more utilitarian structures and parking-lot frontage.',
        'Because Lunenburg businesses are mostly small and owner-run, many cannot close for days. The practical plan is to split the work: exterior in dry weather, interior after hours or on slow days, and busy areas such as entries and service counters done in short blocks with clear signs.',
        'Anything involving the town center is different. The Lunenburg Historic District covers 102 acres around the common and includes 77 historically significant buildings. If your property is in that area, ask the town about exterior approval before choosing colors, rather than after the paint is bought.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Lunenburg Business Owner Should Pin Down in Writing',
      intro: 'A commercial estimate should read like a work order, not a number on a card.',
      items: [
        'Which areas will be painted, and which surfaces are excluded such as ceilings, stairs and mechanical rooms?',
        'What hours will the crew work, and which areas stay open to customers?',
        'How will entrances, accessibility routes and fire exits be kept clear?',
        'What products will be used on high-touch walls, restrooms and kitchens or prep areas?',
        'How will floors, shelving, product and equipment be protected?',
        'Is the building older than 1978, and what lead-safe practices apply?',
        'Who clears permission if the building is a rental, and what does the landlord require?',
        'How are odors and drying time handled in occupied space?',
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Paint in a Space That Stays Open',
      steps: [
        {
          title: 'Walk the space at its busiest and quietest',
          desc: 'Seeing when customers arrive and when deliveries come tells you what can be painted when. It also shows where foot traffic crosses the work area.',
        },
        {
          title: 'Divide the building into zones',
          desc: 'Back-of-house, offices and sales floor are painted in separate blocks so one area is always usable.',
        },
        {
          title: 'Prep after hours',
          desc: 'Noisy or dusty work such as sanding and patching goes in closed hours. Surfaces are sealed from product and people.',
        },
        {
          title: 'Paint in short windows with signs',
          desc: 'Wet-paint signs, clear tape lines and fans protect customers. Low-odor products matter for offices and shops with sensitive staff.',
        },
        {
          title: 'Punch list and restock',
          desc: 'A final walk-through with the owner catches touch-ups before shelves and furniture go back.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find in Lunenburg and What Each Needs',
      items: [
        {
          title: 'Small storefront or professional office',
          text: 'Mostly drywall, with trim, doors and a reception area. Scuff-resistant paint on lower walls and an easy-clean finish near the counter keep upkeep simple.',
        },
        {
          title: 'Civic and church buildings',
          text: 'High ceilings, plaster and old woodwork. Access equipment and careful prep matter more than speed, and some are in the historic district.',
        },
        {
          title: 'School and community rooms',
          text: 'Work usually happens in school breaks. Durable washable paint and low-odor products suit rooms used by children.',
        },
        {
          title: 'Light industrial and garage space',
          text: 'Concrete block, metal and bare drywall. Primers made for these surfaces and floor coatings are usually part of the conversation.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'What Goes on Lunenburg Walls, Block and Metal Doors',
      columns: ['Surface', 'Typical coating', 'Why', 'Watch for'],
      rows: [
        ['Office and retail drywall', 'Washable acrylic, matte to eggshell', 'Touch-ups blend and walls can be wiped', 'Flat paint scuffs in hallways'],
        ['Restrooms and prep areas', 'Satin or semi-gloss, mildew-resistant', 'Handles steam and cleaning chemicals', 'Poor ventilation can still cause failure'],
        ['Exterior doors and frames', 'Exterior enamel', 'Takes weather and heavy use', 'Metal needs rust treatment first'],
        ['Concrete block', 'Block filler plus masonry paint', 'Fills pores and resists moisture', 'Efflorescence must be cleaned first'],
        ['Exposed ceilings and ducts', 'Sprayed flat coating', 'Fast coverage in tall rooms', 'Masking of everything below'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Calendar for Lunenburg Business Painting',
      items: [
        {
          title: 'Once the ground dries out',
          text: 'Exterior planning begins once the ground dries. Interior work suits slower months before summer.',
        },
        {
          title: 'Peak lake-season weekends',
          text: 'Best for exterior storefronts. Lakeside seasonal trade may be busier, so interior work should avoid peak weekends.',
        },
        {
          title: 'Last exterior window before cold nights',
          text: 'A final window for exterior work before cold nights. Heating season means doors are shut and interior odors linger longer.',
        },
        {
          title: 'Quiet weeks for interior work',
          text: 'Interior projects fit quiet weeks. Check that the space stays warm enough for paint to cure.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Lunenburg shop stay open while it is being painted?',
      a: 'Often yes, with planning. Splitting the space into zones, working after hours and choosing low-odor products keeps most small businesses running. Ask for the schedule in writing before work begins.',
    },
    {
      q: 'Does my business need town approval to repaint the outside?',
      a: 'Possibly, if it is within the Lunenburg Historic District around the common. Ask the town offices about your address before choosing colors. Outside that area, a repaint in the same color generally raises fewer questions, but a landlord or lease may have its own rules.',
    },
    {
      q: 'What paint is best for a restaurant or prep area?',
      a: 'A washable satin or semi-gloss that tolerates frequent cleaning, applied after degreasing. Walls near cooking equipment need the most care, and your local inspector or landlord may have requirements about finishes.',
    },
    {
      q: 'Is lead paint a concern in an older commercial building?',
      a: 'It can be in buildings from before 1978. EPA’s rule covers homes, childcare facilities and preschools, so check which rules apply to your building type. A responsible painter will ask the age of the building and explain how dust is controlled.',
    },
    {
      q: 'Who pays for painting in a leased space?',
      a: 'That depends entirely on the lease. Some leases require tenants to return space in original color, others require the landlord to maintain the exterior. Read the lease and get the landlord’s approval for any color change before ordering.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Lunenburg',
      href: '/lunenburg/exterior-painting',
      note: 'Weather and siding notes that also apply to small commercial buildings.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling advice for owners and managers.',
    },
    {
      label: 'Commercial painting in Worcester',
      href: '/worcester/commercial-painting',
      note: 'The nearest big city in the county, with larger building stock.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and hours through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const lunenburgHub: LocalPage = {
  key: 'lunenburg',
  title: 'Painters in Lunenburg, MA: Interior, Exterior & More',
  description:
    'Painting in Lunenburg, MA: village farmhouses, 1970s colonials and lake cottages. Interior, exterior, cabinet and commercial work, free estimates by form.',
  h1: 'Painting in Lunenburg, Massachusetts',
  lede:
    'A guide to painting a house or business in a hilltop and lakes town, with links to each service for Lunenburg.',
  intro: [
    'Lunenburg was settled in 1718 and incorporated in 1728, and it stayed a farming town until just before World War I. That is why the housing is layered: a core of Federal and Greek Revival houses around the common, a large middle of colonials, ranches and capes, and cottages around Whalom Lake, Lake Shirley and Hickory Hills Lake that began as seasonal places. A good paint plan starts with knowing which of those you own.',
    'This page is the starting point. It outlines what is distinctive about painting in Lunenburg, helps you pick between the four services, and points to the detailed page for each. When you are ready, ask for a free estimate with the form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'How Lunenburg Is Laid Out, and Why It Matters to a Painter',
      paragraphs: [
        'The center of town sits on high ground near Turkey Hill, with the Lunenburg Historic District spread over 102 acres. Main roads include Massachusetts Avenue (Route 2A), Electric Avenue and Chase Road (Route 13) and West Groton Road (Route 225). The town borders Fitchburg, Leominster, Lancaster, Shirley, Townsend and Ashby.',
        'Exposure splits the town in two. Hilltop and open-road houses take sun and wind-driven rain, while houses by the lakes live in damp, shaded air. Neither is better; they just fail differently, and a decent painter asks where the house sits before quoting.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Painting Jobs Lunenburg Owners Ask About',
      intro: 'Each has its own page with local detail.',
      items: [
        {
          title: 'Interior rooms',
          text: 'Plaster, drywall, cottage paneling and lead-safe prep in older homes are covered on the interior page.',
        },
        {
          title: 'Exterior siding and trim',
          text: 'Clapboard, shingles, vinyl, hilltop wind and lakeshore mildew are covered on the exterior page.',
        },
        {
          title: 'Oak and maple cabinet refinishing',
          text: 'Oak and maple boxes from the 1970s and 1980s, and when to refinish or replace, are covered on the cabinet page.',
        },
        {
          title: 'Business and civic spaces',
          text: 'Storefronts on Route 2A, offices, school rooms and scheduling around open hours are covered on the commercial page.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Month for Each Lunenburg Project',
      items: [
        {
          title: 'Exterior: late spring to early fall',
          text: 'Dry, mild weather and warm nights are needed for primer and paint to cure.',
        },
        {
          title: 'Interior: any month, even the coldest',
          text: 'Rooms do not depend on weather, so winter is a good time when exterior crews are not available.',
        },
        {
          title: 'Cabinets: when you can ventilate',
          text: 'Open windows in warm months help finishes dry, but a heated kitchen works in winter.',
        },
        {
          title: 'Commercial: around your own calendar',
          text: 'Pick the slow weeks for your business, not just the dry ones.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Lunenburg Homeowner Pre-Estimate Checklist',
      intro: 'Having these ready makes an estimate more accurate.',
      items: [
        'Approximate year the house was built, and whether it is pre-1978.',
        'Siding type on each side of the house.',
        'Whether the property is on or near a lake, or on a hilltop with open exposure.',
        'Any peeling, mildew, stains or soft wood you already know about.',
        'Rooms, ceilings and trim you want included.',
        'Whether the property is in or near the Lunenburg Historic District.',
        'Your preferred timing and how many people are home during the day.',
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town Full of Houses That Predate the 1978 Cutoff',
      paragraphs: [
        'Part of Lunenburg’s stock is far older than 1978: the Cushing House dates to about 1724 and the Stillman Stone House to about 1730. Houses from that long span can carry old layers of paint, and the details of how a painter should handle them are laid out on the interior page, with the federal rule quoted there from the EPA.',
        'The short version for an owner is to say the age of the house when you write in. It changes the prep, the cost of doing it safely and the questions worth asking a painter.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Lunenburg House Type Needs What',
      columns: ['House type', 'Biggest painting question', 'Start with'],
      rows: [
        ['Federal or Greek Revival near the common', 'Historic-appropriate color and old-wood prep', 'Exterior page, plus a check on district review'],
        ['1970s–80s colonial or ranch', 'Dated kitchen and builder-grade trim', 'Cabinet and interior pages'],
        ['Lake cottage turned year-round home', 'Moisture, mildew and thin trim', 'Exterior and interior pages'],
        ['Small business on Route 2A or 13', 'Curb appeal without closing', 'Commercial page'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Lunenburg Request Moves From Form to Walk-Through',
      steps: [
        {
          title: 'Send the online form',
          desc: 'Include the address, the type of job and any photos. The site is form and chat only.',
        },
        {
          title: 'Review the written scope',
          desc: 'Compare what is included, not just the number: prep, coats, repairs and cleanup.',
        },
        {
          title: 'Choose colors with test samples',
          desc: 'Look at samples at several times of day, especially in wooded or lakeside light.',
        },
        {
          title: 'Do the walk-through at the end',
          desc: 'Check the work in daylight and agree on touch-ups before final sign-off.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Lunenburg neighborhoods do you paint in?',
      a: 'Painting is available across the town, including the area around the common, Turkey Hill, the main roads and the lake neighborhoods. Use the form on the site to share your address and project.',
    },
    {
      q: 'When is the best time to paint a house in Lunenburg?',
      a: 'Exterior work does best from late spring through early fall, when it is dry and nights stay mild. Interior work can happen in any season, and many owners use winter for it.',
    },
    {
      q: 'Is the Lunenburg Historic District a no-paint zone?',
      a: 'No. It is a National Register district listed in 1988, covering 102 acres and 77 historically significant buildings. Listing does not by itself restrict paint choices, but ask the town about any local review for your address.',
    },
    {
      q: 'Do you handle both homes and businesses in Lunenburg?',
      a: 'Mass Painters Pro offers interior, exterior, cabinet and commercial painting across Massachusetts, so the same request form covers a house, a kitchen or a storefront.',
    },
    {
      q: 'How do I start a project from Lunenburg?',
      a: 'Fill in the free estimate form on the contact page with your address, the type of work and a few photos if you have them. The form and the site chat are the ways to reach out.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lunenburg',
      href: '/lunenburg/interior-painting',
      note: 'Plaster, drywall and cottage rooms.',
    },
    {
      label: 'Exterior painting in Lunenburg',
      href: '/lunenburg/exterior-painting',
      note: 'Siding, trim and exposure.',
    },
    {
      label: 'Cabinet refinishing in Lunenburg',
      href: '/lunenburg/cabinet-refinishing',
      note: 'Kitchens by era.',
    },
    {
      label: 'Commercial painting in Lunenburg',
      href: '/lunenburg/commercial-painting',
      note: 'Storefronts and offices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form.',
    },
  ],
};

export const lunenburgPages: LocalPage[] = [interior, exterior, cabinets, commercial];
