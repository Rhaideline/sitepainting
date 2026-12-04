import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * DRACUT, MA: research sheet and page content.
 *
 * Sources actually opened or returned by search while researching:
 *  - Massachusetts Historical Commission town survey report for Dracut
 *    (mills on Beaver Brook, surviving mills at Collinsville and Navy Yard)
 *  - dracutma.gov search listings: Historical Commission (reviews demolition
 *    requests), Dracut Center Neighborhood Overlay District in the Master Plan,
 *    2013 Preservation Plan naming potential districts, 2021 Collinsville and
 *    Navy Yard mill-neighborhood survey
 *  - EPA Superfund response page, Navy Yard Mills, 76-100 Pleasant St, 01826
 *  - EPA Renovation, Repair and Painting program page (opened in full)
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP program',
  rules: [
    'EPA states that the federal government banned lead-based paint in homes in 1978 and that roughly three-quarters of pre-1978 U.S. homes still contain some.',
    'Anyone paid to do work that disturbs paint in pre-1978 housing or child-occupied facilities, sole proprietors included, has to be certified in lead-safe work practices.',
    'Homeowners working on their own home are generally outside the rule, but it applies to landlords and property managers of pre-1978 rentals and to childcare facilities built before 1978.',
    'Massachusetts is one of the states EPA lists as running its own authorized RRP program, so ask a painter which certification they hold for work in this state.',
  ],
};

const RRP_INT: PermitFact = {
  authority: 'EPA RRP program, interior work',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'Sanding a wall, trim or window casing counts as disturbing paint, so in a home built before 1978 the person doing paid interior work needs lead-safe certification.',
    'EPA says the sale of lead-based paint for homes ended in 1978, which is why an early-1970s Dracut ranch sits on the cautious side of the line.',
    'A homeowner painting their own house is generally not covered, but a landlord with a pre-1978 rental unit is.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: 'EPA RRP program, exterior work',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'Scraping old siding and trim is the step that throws off the most paint dust, and the EPA rule governs paid scraping on pre-1978 housing.',
    'The firm and the workers doing that scraping must be trained in lead-safe practices; this covers one-person companies as well.',
    'Massachusetts runs its own authorized version of the program, so ask the painter which Massachusetts-recognized credential they hold.',
  ],
};

const RRP_COM: PermitFact = {
  authority: 'EPA RRP program, commercial and rental property',
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'The EPA rule reaches child-occupied facilities built before 1978, such as a daycare in an older building, and pre-1978 rental housing.',
    'Property managers who perform or offer this kind of work must themselves be certified firms.',
    'Ordinary adult-only commercial space is not named on the EPA page, so an owner of an older building should still ask how a contractor applies the rule.',
  ],
};

export const dracutProfile: CityProfile = {
  slug: 'dracut',
  county: 'Middlesex County',
  zips: ['01826'],
  areas: [
    'Dracut Center',
    'Collinsville',
    'Navy Yard',
    'East Dracut',
    'Kenwood',
    'Lakeview',
    'Hovey Square',
    'Broadway',
    'Bridge Street',
  ],
  housing:
    'Dracut is a suburb north of Lowell. Our city data puts typical houses in the 1960s to 1980s and lists ranches, colonials, Cape Cods and split-levels as the common styles. Older mill-village housing sits in the Collinsville and Navy Yard neighborhoods, where the Massachusetts Historical Commission survey notes surviving mills with early stone buildings along Beaver Brook and Pleasant Street.',
  ground:
    'The town lies along the Merrimack River with Beaver Brook running through the mill villages and Long Pond as the main body of water. Paint on the north side of a house, on lots near water and under mature trees stays damp longer than paint on open south-facing walls, and the Merrimack Valley freeze-thaw cycle works on every exposed seam.',
  landmarks: [
    'Merrimack River',
    'Beaver Brook',
    'Long Pond (Collinsville)',
    'Navy Yard Mills, Pleasant Street',
    'Collinsville mill area',
    'Dracut Center',
  ],
  roads: ['Route 38 (Broadway)', 'Route 113', 'Pleasant Street', 'Bridge Street'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'dracut/interior-painting',
  title: 'Interior Painting in Dracut, MA: Ranches to Mill Homes',
  description:
    'Interior painting for Dracut homes: paneled ranches, Cape Cod dormers, split-level stairwells and older mill-village rooms, plus lead-safe prep.',
  h1: 'Interior Painting for Dracut, Massachusetts Homes',
  lede:
    'Room-by-room painting planned around the house types Dracut actually has, from 1970s split-levels off the main roads to older homes near the mill villages.',
  intro: [
    'Dracut sits just north of Lowell, and the inside of its houses tells you how the town grew. Our city data lists the typical home as a ranch, colonial, Cape Cod or split-level from roughly the 1960s through the 1980s, with older housing in the mill neighborhoods of Collinsville and Navy Yard. A paint job in one of those houses is not the same job as in the other, even when the rooms are the same size.',
    'This page is about what to expect indoors: which surfaces in a Dracut house cause trouble, what prep looks like in a pre-1978 home, how to sequence rooms while you keep living there, and what to ask before you accept an estimate. When you are ready, the free estimate form on the site is the way to start.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Four House Shapes, Four Different Interiors',
      paragraphs: [
        'A split-level has a half-flight stairwell that touches almost every room, which makes it the hardest interior in town to paint well. The walls rise two stories on one side, the railing blocks access, and the entry sits where everyone walks. Painters need scaffolding or a ladder platform rated for stairs, and the work is easier when the stairwell is done first, before the rooms around it get their final coats.',
        'A ranch is the opposite: one level, long hallways, and a lot of continuous wall that shows every lap mark. Hall and great-room walls on a ranch are where a cheap roller job gives itself away, because the light from end windows rakes along them all day. The fix is wet-edge technique, working in small sections and keeping the roller loaded, not a different paint.',
        'A Cape Cod brings knee walls, sloped ceilings and dormer alcoves upstairs. Those upstairs rooms get hot in July and cold in January, and the plaster or drywall at the roof line moves a little with the seasons, which is why you see hairline cracks at the ceiling angle. Flexible caulk at those joints matters more than anything else.',
        'Older homes near Collinsville and Navy Yard can have plaster walls, thick painted trim built up over decades and window sashes that were painted shut. Those rooms need patient surface repair before color is even discussed.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Dracut Houses and Lead-Safe Painting',
      intro:
        'Most of the housing in Dracut predates the ban on lead paint or sits close to it. This is what the EPA says about who may disturb paint in those homes.',
      permit: RRP_INT,
    },
    {
      kind: 'steps',
      heading: 'How We Would Work Through Your Dracut Rooms',
      intro: 'A sequence that keeps a lived-in house usable.',
      steps: [
        {
          title: 'Walk the house with a flashlight, not just a tape',
          desc: 'Side light across a wall shows patches, nail pops and old drywall seams that daylight hides. Marking them on day one avoids a surprise at final coat.',
        },
        {
          title: 'Decide the order: ceilings, walls, then trim',
          desc: 'Paint falls downward. Ceilings go first, walls next, and trim last so the crisp line between trim and wall is the final cut.',
        },
        {
          title: 'Protect floors for the real traffic pattern',
          desc: 'In a ranch the hall is the highway. Rosin paper or taped runners go along that path and stay until everything is dry.',
        },
        {
          title: 'Prime where the surface changed',
          desc: 'Patches, stain blocks and bare wood get primer. Skipping it leaves dull flat spots that show through a finish coat, called flashing.',
        },
        {
          title: 'Finish one zone fully before moving on',
          desc: 'Finishing a bedroom wing before starting the kitchen lets you move furniture back and sleep in a clean room while work continues elsewhere.',
        },
        {
          title: 'Walk it again after it cures',
          desc: 'Touch-ups read most clearly in daylight and on a dry wall. A final look at midday catches missed spots before the tape is gone.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Interior Problems That Keep Showing Up in Dracut Houses',
      intro: 'None of these are cosmetic only. Each one comes back if it is simply painted over.',
      items: [
        {
          title: 'Dark wood paneling from the ranch era',
          text: 'Paneling can be primed and painted, but the grooves telegraph through. Fill them if you want a flat wall, or embrace them with a bonding primer and a satin finish.',
        },
        {
          title: 'Basement and lower-level walls with moisture history',
          text: 'Walls near a river valley can hold humidity. Find and stop the moisture source first; paint over active dampness blisters within a season.',
        },
        {
          title: 'Textured ceilings',
          text: 'Popcorn and stipple ceilings from the 1970s and 1980s soak up paint and are difficult to patch. Plan on a heavy-nap roller and extra material, and test for age before scraping.',
        },
        {
          title: 'Kitchen and bath ceilings yellowed by steam',
          text: 'Fans that vent into the attic instead of outdoors leave ceilings dingy. A stain-blocking primer is needed or the yellow returns through new white.',
        },
        {
          title: 'Stair railings and spindles',
          text: 'Dozens of small surfaces take longer than the whole wall they sit beside. Quotes that skip them come back as extras.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Sheen Goes Where in a Dracut Home',
      columns: ['Room or surface', 'Sheen', 'Reason'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and imperfections, especially in textured ceilings.'],
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Soft look with enough durability to wipe a scuff.'],
        ['Hallways and stairwells', 'Satin', 'Hands, bags and shoes touch these walls daily.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Steam and splatter need a surface that can be washed.'],
        ['Trim, doors and window casings', 'Semi-gloss', 'Shows crisp edges and stands up to repeated cleaning.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before an Estimate Visit in Dracut',
      intro: 'Having these answers ready makes the estimate more accurate.',
      items: [
        'The year your house was built, if you know it, and whether anything has been repainted or stripped.',
        'Which rooms are in scope, and whether closets, stairwells and basements are included.',
        'Whether ceilings and trim are part of the job or only walls.',
        'Any water stains, cracks or peeling you have already noticed.',
        'Pets, children or someone working from home who needs a room kept free.',
        'Whether furniture will be moved by you or handled during the work.',
        'Colors you are already considering, or whether you want help choosing.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a house built in the 1970s in Dracut need lead-safe prep?',
      a: 'Lead paint was banned for homes in 1978, so houses built before that date may contain it and houses from the early 1970s are in the zone. A painter paid to disturb paint in such a home needs lead-safe certification under the EPA rule. If your house falls near the cutoff, ask about it in the estimate rather than assuming it is exempt.',
    },
    {
      q: 'Can paneling in an older Dracut ranch be painted over?',
      a: 'Yes, with a bonding primer and some filler if you want the grooves to disappear. Without filling, the lines show through. Many homeowners choose to leave the grooves visible and use a satin finish so the paneling reads as a design choice.',
    },
    {
      q: 'How do I paint a split-level stairwell without a giant scaffold?',
      a: 'Professionals use a ladder or platform setup rated for stairs, with the work staged so the high wall is done in one session. It is usually done first because the other rooms depend on that central space staying clean.',
    },
    {
      q: 'Why does fresh paint peel in my basement corner?',
      a: 'Moisture coming through the wall or condensing on a cool surface lifts the paint. Fix the source, such as a gutter, grading or humidity, then use masonry or moisture-tolerant coatings. Repainting without that step repeats the failure.',
    },
    {
      q: 'Should I paint the ceiling too if only the walls look tired?',
      a: 'Often yes. A bright new wall color next to a yellowed ceiling makes the ceiling look worse. In kitchens and baths especially, the ceiling usually gets a stain-blocking primer and a fresh flat coat so the room looks even.',
    },
    {
      q: 'How many days should I expect rooms to be unusable?',
      a: 'It depends on size and prep, so no honest number applies to every house. A bedroom is commonly usable the same evening after final coat, though paint keeps curing for days, so avoid pushing furniture tight against walls right away.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Dracut',
      href: '/dracut/exterior-painting',
      note: 'The outside of the same house: siding, trim and the freeze-thaw cycle.',
    },
    {
      label: 'Cabinet refinishing in Dracut',
      href: '/dracut/cabinet-refinishing',
      note: 'If the kitchen is on the list, cabinets are usually planned alongside walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading before any sanding in a pre-1978 house.',
    },
    {
      label: 'Interior painting in Natick',
      href: '/natick/interior-painting',
      note: 'A look at how the same service differs in a MetroWest town.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'dracut/exterior-painting',
  title: 'Exterior Painting in Dracut, MA: Siding and Seasons',
  description:
    'Exterior painting in Dracut MA: how river-valley damp, freeze-thaw and tree shade shape siding, trim and mill-area buildings, and the season window.',
  h1: 'Exterior House Painting in Dracut, Massachusetts',
  lede:
    'Siding, trim and masonry painting for houses that live through Merrimack Valley winters, with prep that depends on what is actually on your walls.',
  intro: [
    'A paint job on the outside of a Dracut house fights moisture first and sun second. The town sits along the Merrimack River, with Beaver Brook running through the mill neighborhoods and Long Pond near Collinsville, so a lot of lots are damp, shaded or close to water. Add freeze-thaw cycles every winter and any seam that lets water in becomes a peel line by spring.',
    'The usual Dracut exterior is a ranch, colonial, Cape Cod or split-level from the 1960s to 1980s, plus older houses and mill buildings near Collinsville and Navy Yard. What follows is a practical guide: what to inspect, what the siding type changes, when the weather lets paint cure, and what separates a job that lasts from one that fails in three years.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Walk Your Dracut House Before You Invite Anyone Over',
      intro: 'Five minutes outside with this list tells you whether the job is paint-only or repair-first.',
      items: [
        'Press a screwdriver tip into the bottom edge of window trim and corner boards; if it sinks in, the wood is rotting.',
        'Look at the north wall and any wall under a tree for green or black growth, which means it stays wet.',
        'Check where gutters overflow, because the siding beneath them peels first.',
        'Find any spot where paint has bubbled in a line, a sign that water is getting behind it.',
        'Rub a hand across the siding; chalky residue means the old paint is breaking down.',
        'Look at caulk at trim joints and around windows for gaps you can slide a fingernail into.',
        'Note which walls get afternoon sun, since they bake and fade first.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why River-Valley Damp Is the Real Enemy of Paint',
      paragraphs: [
        'Dracut is not a coastal town, but the Merrimack River and brook corridors raise humidity, and paint behaves accordingly. Mildew colonizes shaded, damp walls, and mildew left under a new coat comes through again within a season. That is why washing with a proper cleaning solution and letting the wall dry fully is a bigger part of the job than most homeowners expect.',
        'The second problem is the freeze-thaw cycle. Water that gets behind paint freezes, expands, and pushes the film off the wood. Nails, end grain and horizontal surfaces such as window sills are where water enters, so those are the places that deserve primer, back-caulking and sealant before color goes on.',
        'Trees matter too. A house shaded by oaks and pines dries slowly, drops needles into gutters and holds moisture against the wall. Trimming back branches costs far less than repainting that wall every four years.',
      ],
    },
    {
      kind: 'compare',
      heading: 'What Your Siding Changes About the Job',
      intro: 'Surface decides the prep, the primer and the coating.',
      columns: ['Siding or surface', 'Prep it needs', 'Watch for'],
      rows: [
        ['Painted wood clapboard', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints', 'Rot at butt ends and below windows'],
        ['Cedar shingles', 'Wash, let dry, brush rather than roll into the texture', 'Cupping and moss on shaded sides'],
        ['Vinyl siding', 'Wash, use a coating made for vinyl, choose a color no darker than the original', 'Warping if too dark a color traps heat'],
        ['Aluminum siding', 'Remove chalk by washing, prime bare spots, use a bonding coat', 'Dents and old failing factory finish'],
        ['Brick and stone on mill buildings', 'Clean, repair mortar, use breathable masonry coatings', 'Trapped moisture if sealed with the wrong product'],
        ['Fiber-cement and composite trim', 'Clean and prime cut edges', 'Unsealed edges that wick water'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Paint Calendar for a Dracut Exterior',
      intro: 'Paint cures only inside a temperature and dryness window, which in this part of Massachusetts is narrower than the calendar suggests.',
      items: [
        {
          title: 'Late April into May: wash and repair',
          text: 'The ground has dried and nights are warming. A good time for washing and repair; watch the overnight lows before applying coatings.',
        },
        {
          title: 'June and early July: prime window',
          text: 'Long days and stable weather make this a prime window. Plan around humid mornings so dew is burned off before paint goes on.',
        },
        {
          title: 'August and September: finishing weeks',
          text: 'Reliable weather for finishing work. Avoid painting a wall in direct, hot sun, which dries the surface too quickly and weakens adhesion.',
        },
        {
          title: 'October: the closing window',
          text: 'Still workable on warm days but mornings turn cold fast. Check the product label for its minimum application temperature and plan to stop when it falls short.',
        },
        {
          title: 'Deep winter on a Dracut exterior',
          text: 'Not a season for exterior coatings. Use it for estimates, color decisions and scheduling spring work.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Dirty Siding to Finished Coat',
      steps: [
        {
          title: 'Wash and let it dry',
          desc: 'A low-pressure wash with a mildew-killing cleaner removes growth and chalk. Walls then need time to dry before anyone paints.',
        },
        {
          title: 'Scrape, sand and feather the edges',
          desc: 'Loose paint comes off; sound paint stays. Sanded edges keep old paint lines from showing under the new coat.',
        },
        {
          title: 'Repair what is rotted',
          desc: 'Soft trim and boards are replaced or filled with an exterior wood repair product, because paint cannot hold on a crumbling surface.',
        },
        {
          title: 'Prime bare spots and stains',
          desc: 'Bare wood and tannin stains get primer so topcoats grip and color stays even.',
        },
        {
          title: 'Caulk every joint that moves',
          desc: 'Use paintable exterior caulk at trim, corners and window casings, but leave the bottom of clapboards uncaulked so moisture can escape.',
        },
        {
          title: 'Two coats of finish',
          desc: 'Two coats give the thickness that resists weather. A coat applied in the wrong temperature range is wasted effort.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Dracut Exteriors Where Standard Advice Breaks Down',
      items: [
        {
          title: 'Houses near Beaver Brook or Long Pond',
          text: 'Damp ground sends moisture up through foundations and into lower siding. Keep the bottom courses well primed and watch for mildew.',
        },
        {
          title: 'Mill-era brick in Collinsville and Navy Yard',
          text: 'Old masonry needs to breathe. Film-forming sealers trap water and push paint off the face, so ask what product is on the brick.',
        },
        {
          title: 'Split-levels with tall gable ends',
          text: 'High walls need staging or lifts, and the cost of access is part of the quote even if the wall is small.',
        },
        {
          title: 'Pre-1978 trim with several old coats',
          text: 'Old trim may hold lead paint. Dry scraping and sanding are the risky steps, which is why certified lead-safe methods matter.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Before Anyone Scrapes a Pre-1978 Dracut Exterior',
      intro: 'Exterior scraping creates the most paint dust of any painting task, so the EPA rule matters most here.',
      permit: RRP_EXT,
    },
  ],
  faqs: [
    {
      q: 'How long should exterior paint last on a Dracut house?',
      a: 'It varies with prep, exposure and product, so any single number would be a guess. Sunny walls fade first, shaded damp walls grow mildew first, and walls with good prep and primer outlast quick jobs by a wide margin.',
    },
    {
      q: 'Can vinyl siding in Dracut be painted?',
      a: 'It can, using a coating made for vinyl in a color no darker than the original, because dark colors absorb heat and can warp the panels. Many homeowners instead wash vinyl, which often restores it.',
    },
    {
      q: 'What is the green film on the shaded side of my Dracut house?',
      a: 'North walls and walls under trees stay damp. Mildew and algae feed on that moisture. Cleaning, better airflow and trimming back branches help, and the wall should be dry before it is repainted.',
    },
    {
      q: 'What month is best to start exterior painting around here?',
      a: 'Late spring through early fall, when daytime and overnight temperatures stay within the range printed on the paint label. Starting when mornings are cold risks poor curing.',
    },
    {
      q: 'Does the old brick at a Collinsville mill building need special paint?',
      a: 'Often it needs a breathable masonry coating and sound mortar rather than a thick film. The wrong sealer traps water and fails. A building owner should ask what product is already on the wall before choosing a new one.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Dracut',
      href: '/dracut/interior-painting',
      note: 'Inside the same house, once the outside is protected.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product-level reading on coatings for freeze-thaw climates.',
    },
    {
      label: 'Commercial painting in Dracut',
      href: '/dracut/commercial-painting',
      note: 'For mill buildings, storefronts and small commercial properties.',
    },
    {
      label: 'Exterior painting in Framingham',
      href: '/framingham/exterior-painting',
      note: 'A larger suburb with a different housing mix.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'dracut/cabinet-refinishing',
  title: 'Cabinet Refinishing in Dracut, MA: Refinish or Replace',
  description:
    'Cabinet refinishing for Dracut kitchens: oak ranch cabinets, split-level layouts, door prep, finish choices and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Dracut, Massachusetts',
  lede:
    'Painted or refinished cabinets for the kitchens Dracut homes were built with, and an honest look at when new cabinets are the better spend.',
  intro: [
    'Many Dracut kitchens date from the same era as the houses around them: ranches, colonials, Cape Cods and split-levels from the 1960s to the 1980s. The cabinet boxes from that period were often solid and well built, with doors in oak or maple that have gone orange, grey or sticky over the years. That is the situation where refinishing earns its place: the structure is fine, only the surface is tired.',
    'This page covers how that decision gets made in a Dracut kitchen, what the work involves door by door, how finishes differ, and what to ask before you let anyone take doors off your hinges.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Judging a Dracut Kitchen',
      intro: 'Three paths, each right for a different kitchen.',
      columns: ['Path', 'Best when', 'Limits'],
      rows: [
        ['Refinish (paint or stain the existing doors)', 'Boxes are sturdy, layout works, doors are flat and intact', 'Cannot change layout or door style'],
        ['Reface (new doors, veneered frames)', 'You want a new door profile but keep the boxes', 'Costs more than refinishing and needs exact measurements'],
        ['Replace the cabinets', 'Layout is wrong, boxes are swollen or failing, you want more storage', 'Largest cost and the longest disruption'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Dracut Kitchen Cabinets Usually Look Like',
      items: [
        {
          title: 'Oak doors with deep grain',
          text: 'Open-grain oak shows through paint as texture. Grain filler gives a smooth modern finish; skipping it gives a visible grain pattern, which some owners prefer.',
        },
        {
          title: 'Laminate or thermofoil faces',
          text: 'These need a bonding primer and are more prone to peeling at edges. Peeling thermofoil often tips the balance toward replacement.',
        },
        {
          title: 'Builder-grade boxes with veneer panels',
          text: 'Thin veneers can be refinished but not sanded hard. Gentle prep and a good primer are essential.',
        },
        {
          title: 'Soffits above upper cabinets',
          text: 'Many older kitchens close off the space above the uppers. Painting the soffit the same color changes how tall the room feels.',
        },
        {
          title: 'Greasy doors by the range',
          text: 'Cooking residue is the main reason finishes fail. It has to be degreased completely before sanding or priming.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'A Door-by-Door Refinishing Sequence',
      intro: 'What happens to the cabinets from first tag to hung door.',
      steps: [
        {
          title: 'Number every door and drawer',
          desc: 'Doors are labeled with their position, and hinge locations are marked, so everything returns to the opening it came from.',
        },
        {
          title: 'Remove hardware and set up a spray or finishing area',
          desc: 'Hinges, pulls and bumpers come off. Doors are worked flat, away from kitchen dust and grease.',
        },
        {
          title: 'Degrease, then sand',
          desc: 'Cleaner first, abrasion second. Sanding over grease drives it into the wood.',
        },
        {
          title: 'Fill, prime and sand again',
          desc: 'Dents and holes are filled, a bonding primer goes on, and a light sanding gives the topcoat a smooth base.',
        },
        {
          title: 'Apply finish coats with cure time between',
          desc: 'Cabinet enamels feel dry well before they are hard, so rushed recoating leaves marks.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Doors are rehung and hinges adjusted so reveals are even. New hardware is fitted last.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Layouts Worth Knowing in a Split-Level or Ranch Kitchen',
      paragraphs: [
        'Older ranch kitchens in Dracut are often galley or L-shaped, with a window over the sink and a narrow pass-through to the dining area. The cabinets are hard-worked: the sink base takes water, the range-side uppers take grease and the corner lazy susan takes hits. Refinishing cannot fix a bad corner cabinet, but it can make an awkward room feel intentional when paired with a light color and fresh hardware.',
        'Split-level kitchens frequently sit on the upper half-flight, open to an eating area and with a long run of cabinets along one wall. A single color on a long run looks very uniform, so some owners use a two-tone approach: a darker lower cabinet and a lighter upper, or an island in an accent color.',
        'Whatever the shape, consider hardware. Replacing pulls and hinges is a small cost compared with the visual change, but check hole spacing before buying so the new pieces cover the old holes.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Doors Leave Your Kitchen',
      items: [
        'Will doors be sprayed or brushed and rolled, and where will the work happen?',
        'What primer is used on laminate or thermofoil surfaces?',
        'Is grain filler part of the job for oak cabinets?',
        'How many coats of finish go on, and what is the cure time between them?',
        'Are boxes, frames and drawer fronts all included, or only doors?',
        'What happens to the inside of the cabinets and shelves?',
        'How long will my kitchen be without doors, and what will I do about access?',
        'Does the estimate include hardware and hinge adjustments?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Dracut Life',
      items: [
        {
          title: 'Before a holiday meal',
          text: 'Cure time makes November a hard month for a kitchen with no doors. Finish at least a couple of weeks before hosting.',
        },
        {
          title: 'Muggy July and August in a closed-up kitchen',
          text: 'High humidity slows drying. If the kitchen has no air conditioning, plan around dry days when possible.',
        },
        {
          title: 'January with the windows shut',
          text: 'Fumes linger when windows stay shut, so ask for low-odor products and plan for ventilation.',
        },
        {
          title: 'April and May, before cookout season',
          text: 'Many owners pick a spring kitchen project because the weather lets them eat outside while doors cure.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth painting 1970s oak cabinets in a Dracut ranch?',
      a: 'If the boxes are sound and the layout works, usually yes. The oak itself is good material. The grain will show through paint unless filled, so decide between a smooth look and a visible grain before work begins.',
    },
    {
      q: 'Will painted cabinets chip near the dishwasher and sink?',
      a: 'Edges and handles wear the fastest, in any finish. A bonding primer and a durable cabinet enamel reduce the risk, but no coating is chip-proof, so use bumpers on doors and wipe up standing water.',
    },
    {
      q: 'Can laminate or thermofoil cabinet doors be refinished?',
      a: 'They can be primed with a bonding product, but they are the most likely to peel later, particularly at edges and near heat. If the faces are already lifting, replacement doors are more reliable.',
    },
    {
      q: 'How do I decide between refinishing and new cabinets?',
      a: 'If you like the layout and the boxes are solid, refinishing keeps the budget for other projects. If you want to move appliances, add storage or the boxes are water-damaged, replacing makes more sense.',
    },
    {
      q: 'Does my kitchen need to be empty while cabinets are refinished?',
      a: 'The cabinets themselves should be emptied, but the rest of the kitchen can stay in use around the work. Plan to eat out of the kitchen for a few days because doors will be off and finishes need to cure.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting or replacement: comparing costs and results',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A deeper look at the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Dracut',
      href: '/dracut/interior-painting',
      note: 'Walls, ceilings and trim in the same kitchen.',
    },
    {
      label: 'Cabinet refinishing in Sudbury',
      href: '/sudbury/cabinet-refinishing',
      note: 'The same service in a nearby town with larger kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your kitchen.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'dracut/commercial-painting',
  title: 'Commercial Painting in Dracut, MA: Mills to Storefronts',
  description:
    'Commercial painting for Dracut businesses: former mill buildings, Route 38 and Route 113 storefronts, occupied-space scheduling and recoat planning.',
  h1: 'Commercial and Property Painting in Dracut, MA',
  lede:
    'Painting for offices, storefronts, multi-tenant buildings and converted mill space, scheduled around the people who work in them.',
  intro: [
    'Dracut has more variety in commercial buildings than a quick drive suggests. There are surviving mills around Collinsville and the Navy Yard along Pleasant Street, built of early stone and brick, and there are the roadside storefronts and offices along routes like Route 38 and Route 113. Each type has different surfaces, different traffic and a different tolerance for downtime.',
    'This page is for owners, managers and tenants who need painting done without closing the doors. It covers how scheduling works in occupied space, what building type changes about the work, and what to ask before agreeing to a scope.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Dracut',
      intro: 'The building decides the surface, the access and the coating.',
      items: [
        {
          title: 'Former mill buildings',
          text: 'Brick, stone and heavy timber interiors with high ceilings. Access equipment and coatings that suit old masonry are the main decisions.',
        },
        {
          title: 'Strip storefronts on the main roads',
          text: 'Painted block or stucco fronts, signage bands and trim. Customers watch the work, so neatness and quick turnaround matter.',
        },
        {
          title: 'Small offices and medical suites',
          text: 'Interior walls, doors and corridors painted after hours, with low-odor products and tight dust control.',
        },
        {
          title: 'Multi-tenant and apartment buildings',
          text: 'Hallways, stairwells, unit turnovers and exterior trim, coordinated with the people who live there.',
        },
        {
          title: 'Churches, clubs and community halls',
          text: 'High interiors, scaffolding and strict calendars around services and events.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around an Open Business',
      intro: 'The point is to keep revenue coming while the work happens.',
      steps: [
        {
          title: 'Map the busiest hours first',
          desc: 'We learn when deliveries arrive, when customers peak and when the building is empty. Work is planned in the quiet gaps.',
        },
        {
          title: 'Divide the building into zones',
          desc: 'Painting one section at a time keeps the rest of the space usable and gives clear completion dates.',
        },
        {
          title: 'Choose products by smell and cure time',
          desc: 'Low-odor, fast-cure coatings let spaces reopen sooner. Heavier products are kept for unoccupied areas.',
        },
        {
          title: 'Mark and protect fixtures',
          desc: 'Registers, sprinklers, signage and equipment are covered or masked and then uncovered carefully.',
        },
        {
          title: 'Sign off zone by zone',
          desc: 'A manager checks each area as it is finished so punch-list items are fixed before the next zone begins.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Fits Which Dracut Commercial Surface',
      columns: ['Surface', 'What suits it', 'Why'],
      rows: [
        ['Interior drywall in offices', 'Washable low-VOC acrylic, eggshell or satin', 'Cleans easily and cures with little odor.'],
        ['High-traffic corridors', 'Scuff-resistant satin or semi-gloss', 'Carts and bags mark walls daily.'],
        ['Exposed old brick', 'Breathable masonry coating or none at all', 'Sealing damp brick can cause spalling.'],
        ['Metal doors and frames', 'Direct-to-metal or primed enamel', 'Resists rust and wear.'],
        ['Exterior block and stucco', 'Elastomeric or masonry-grade exterior paint', 'Bridges hairline cracks and sheds water.'],
        ['Floors and loading areas', 'Epoxy or urethane floor coatings', 'Handles vehicles and cleaning chemicals.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What an Old Mill Wall Asks of a Painter',
      paragraphs: [
        'The mills at Collinsville and Navy Yard were built when brick and stone were the structure, not a veneer. That means thick walls that absorb and release moisture. Paint that blocks that exchange can bubble or flake, and the usual cause is a sealed surface trapping water behind it.',
        'The first job is to look at what is on the wall already. Old whitewash, multiple paint layers and failed sealers each need different prep. Testing a small area before committing to the full building avoids costly rework.',
        'For the Navy Yard Mills site specifically, EPA has run a response there, which is a reminder that old industrial property can carry history that goes beyond paint. Owners of such buildings should ask what environmental or building records exist before disturbing surfaces.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in a Commercial Painting Scope',
      items: [
        'The exact square footage or room list and which surfaces are included.',
        'The hours work may happen and any days it must not.',
        'How doors, signage, fixtures and merchandise are protected.',
        'Product type, sheen and whether odor or VOC limits apply.',
        'Whether the building predates 1978 and if lead-safe practices apply.',
        'Who confirms completion for each zone.',
        'Access needs such as lifts or scaffolding and where they will sit.',
        'What the plan is for touch-ups after the job.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Commercial Buildings and the EPA Lead Rule',
      intro: 'Child-occupied space and pre-1978 rentals fall under the rule, which matters for some commercial clients.',
      permit: RRP_COM,
    },
  ],
  faqs: [
    {
      q: 'Can a Dracut business stay open while it is painted?',
      a: 'Often yes, by working in zones, after hours or on slow days. Low-odor products and good dust control make it possible. The plan should be agreed before work starts.',
    },
    {
      q: 'How do I paint exposed brick in an old Dracut mill space?',
      a: 'Some owners leave it unpainted. If it is coated, a breathable masonry paint is safer than a sealer that traps water. Test a small area and check that the wall is dry first.',
    },
    {
      q: 'What is a good time of year to repaint a storefront exterior?',
      a: 'Late spring through early fall, when temperatures sit within the product range. Interior work can be scheduled any month.',
    },
    {
      q: 'Does a commercial painter need lead-safe certification in Dracut?',
      a: 'If the work disturbs paint in a pre-1978 child-occupied facility or rental housing, the EPA rule requires certified practices. For ordinary adult-only commercial space the rule is narrower, so ask the contractor how they apply it.',
    },
    {
      q: 'How should a property manager handle tenant turnover painting?',
      a: 'Agree on a standard scope and color per unit so each turnover is quick. Keep a log of what was used so touch-ups match later.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice before requesting bids.',
    },
    {
      label: 'Exterior painting in Dracut',
      href: '/dracut/exterior-painting',
      note: 'For building envelopes and trim.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A larger business district for comparison.',
    },
    {
      label: 'Talk to us about your building',
      href: '/contact',
      note: 'Send the scope through the estimate form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const dracutPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const dracutHub: LocalPage = {
  key: 'dracut',
  title: 'Painting Contractor in Dracut, MA: Four Services',
  description:
    'Painting in Dracut, MA: interior, exterior, cabinet refinishing and commercial work, shaped by Merrimack River damp, mill villages and 1960s-80s homes.',
  h1: 'Painting Services in Dracut, Massachusetts',
  lede:
    'A guide to painting in a Merrimack Valley town of river villages, mill buildings and suburban ranches, with links to each service.',
  intro: [
    'Dracut is a town of villages: Dracut Center, Collinsville, Navy Yard, East Dracut, Kenwood, Lakeview and others, strung along the Merrimack River north of Lowell. Beaver Brook powered the mills, and Long Pond gives Collinsville its waterside feel. That mix of river, brook and suburb shapes how paint is chosen, applied and maintained here.',
    'The houses are mostly ranches, colonials, Cape Cods and split-levels from roughly the 1960s to the 1980s, plus older homes and surviving mills near Collinsville and Navy Yard. Below is how each of our four services fits that housing, and where to go next.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Made of Villages and Mills',
      paragraphs: [
        'According to the Massachusetts Historical Commission survey of Dracut, early milling sites along Beaver Brook grew into textile factories by the mid-1800s, and mills still stand at Collinsville and around Navy Yard on Pleasant Street. The town describes Navy Yard as named for timber floating down the river and for parachutes made there in wartime.',
        'Pleasant Street, Bridge Street and the routes that carry Route 38 and Route 113 traffic tie the villages together, so a crew serving Dracut is rarely far from the next job site. For a homeowner that matters less than preparation: the quality of a paint job here depends on how the house was washed, repaired and primed before any color went on, and on whether the weather allowed it to cure.',
        'The result is a town where a street of 1970s split-levels can be a short drive from stone mill buildings. Painters here need to be comfortable with both: modern drywall and vinyl on one hand, old plaster, brick and layered trim on the other.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Service Fits Which Dracut Property',
      items: [
        {
          title: 'Interior: split-levels, ranches and Capes',
          text: 'Stairwells, long hallways and dormer rooms each need a different approach. See the interior page for room-level detail.',
        },
        {
          title: 'Exterior: river damp and freeze-thaw',
          text: 'Mildew, rot at trim and seasonal limits drive exterior planning. The exterior page covers siding types and the calendar.',
        },
        {
          title: 'Cabinets: sound boxes with tired faces',
          text: 'Oak and laminate kitchens from the housing boom often suit refinishing. The cabinet page explains the choice.',
        },
        {
          title: 'Commercial: mills, storefronts and offices',
          text: 'Occupied-space scheduling and old masonry shape the work. See the commercial page for building types.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting From Question to Estimate in Dracut',
      steps: [
        {
          title: 'Decide what the project really is',
          desc: 'A faded house exterior, a tired kitchen and a leaky storefront are different problems. Naming yours narrows the questions.',
        },
        {
          title: 'Gather the house facts',
          desc: 'Build year, siding type, any past repairs and photos of problem areas make the first conversation productive.',
        },
        {
          title: 'Send the request through the online form',
          desc: 'The site uses a form and chat for estimates. Describe the property and what you want done.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check surfaces, prep steps, coats and cleanup. Scopes that are vague tend to produce disputes.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Dracut Painting Year at a Glance',
      items: [
        {
          title: 'Spring thaw in Dracut',
          text: 'Inspect for winter damage. Start exterior washing and repair once temperatures allow.',
        },
        {
          title: 'High summer on the Merrimack',
          text: 'Prime exterior season, with attention to humidity and hot afternoon sun.',
        },
        {
          title: 'Fall in the villages',
          text: 'Last exterior window, then interior projects start.',
        },
        {
          title: 'Cold months spent on interiors',
          text: 'Interiors, cabinets and planning for next season.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'What the EPA Says About Older Dracut Homes',
      intro: 'A town built mostly before the 1980s has a lot of houses where this rule can apply.',
      permit: RRP,
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Painter in Dracut',
      items: [
        'Ask whether they hold lead-safe certification for pre-1978 work.',
        'Get the scope in writing, including prep and number of coats.',
        'Confirm who will be on site and who supervises.',
        'Ask what happens if weather delays exterior work.',
        'Check how the site is protected and cleaned each day.',
        'Ask what will be repaired and what will only be painted over.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting do you offer in Dracut?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page here with details for Dracut properties.',
    },
    {
      q: 'How do I get a free estimate for a Dracut property?',
      a: 'Use the online estimate form on the site. Describe the property, the work and any problem areas, and attach photos if you can.',
    },
    {
      q: 'Is Dracut humid enough to affect paint?',
      a: 'Being on the Merrimack River with brooks and ponds nearby, many lots stay damp, which affects mildew and drying time. It is a good reason to wash and dry surfaces before painting.',
    },
    {
      q: 'Which Dracut neighborhoods have the oldest buildings?',
      a: 'Collinsville and Navy Yard are the mill neighborhoods, with surviving mills noted in the state historical survey. The Historical Commission has also surveyed those areas.',
    },
    {
      q: 'Does Dracut have a historic district that limits exterior colors?',
      a: 'We found no adopted local historic district with color rules. The town has a Historical Commission that reviews demolition requests, and its preservation plan names potential districts. Check with the town before work on a historic property.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Dracut',
      href: '/dracut/interior-painting',
      note: 'Rooms, stairwells and trim in local house types.',
    },
    {
      label: 'Exterior painting in Dracut',
      href: '/dracut/exterior-painting',
      note: 'Siding, damp and the paint calendar.',
    },
    {
      label: 'Cabinet refinishing in Dracut',
      href: '/dracut/cabinet-refinishing',
      note: 'Refinish or replace for 1960s-80s kitchens.',
    },
    {
      label: 'Commercial painting in Dracut',
      href: '/dracut/commercial-painting',
      note: 'Mills, storefronts and occupied offices.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};
