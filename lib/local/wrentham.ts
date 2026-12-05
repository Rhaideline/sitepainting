import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WRENTHAM, MA.
 *
 * Sources opened for this file:
 *  - EPA Renovation, Repair and Painting program page (epa.gov), read in full.
 *  - Search-result summaries of the Wrentham Master Plan (MAPC), the town's
 *    "A Brief History" page and the Wrentham conservation guide, used only for
 *    village names, the three great ponds, the Wampum House and the town's
 *    suburban history. No numbers from them are repeated here.
 * Anything that could not be confirmed (housing percentages, historic district
 * rules, zoning) was left out on purpose.
 */

const EPA_RRP_HOMES: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'Lead-based paint was banned for use in homes in 1978, and EPA says roughly three-quarters of U.S. homes built before that year still contain some of it.',
    'Anyone paid to do work that disturbs painted surfaces in a pre-1978 home must be certified, and the workers must be trained in lead-safe work practices. EPA notes this covers every firm, down to a sole proprietor.',
    'The rule generally does not reach a homeowner working on their own house, but it does apply if any part of the home is rented, or if the house is being flipped for profit.',
    'Massachusetts runs its own EPA-authorized version of the program, so the state may add requirements; EPA recommends hiring a lead-safe certified contractor for this kind of work.',
  ],
};

const EPA_RRP_SCRAPING: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA states that paid work disturbing paint on the outside of a house built before 1978 falls under the same certification rule as work indoors.',
    'The agency says any firm doing that work, even a one-person business, has to be certified and use trained people.',
    'Owners working on their own house are generally outside the rule; a landlord with a tenant in the building is not.',
    'EPA lists Massachusetts among the states running their own authorized program, which is why the state may layer its own rules on top.',
  ],
};

const EPA_RRP_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'The federal ban on lead-based paint in housing dates to 1978, so buildings older than that are the ones the rule is about.',
    'EPA estimates about three of every four homes from before that date still carry some lead paint, often under newer coats.',
    'It also says children can live safely in such homes when paint is intact and surfaces stay clean.',
  ],
};

const EPA_RRP_CHILDCARE: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA applies the RRP rule to childcare facilities and preschools built before 1978, not just to houses.',
    'Renovation or painting that disturbs paint in such a building is supposed to be carried out only by a lead-safe certified renovation firm.',
    'A landlord or property management company has to comply when work disturbs paint in a pre-1978 rental, which covers apartments above a storefront.',
    'Because Massachusetts operates its own authorized program, a building owner should check the state requirements as well as the federal ones before scheduling work.',
  ],
};

export const wrenthamProfile: CityProfile = {
  slug: 'wrentham',
  county: 'Norfolk County',
  zips: ['02093', '02070 (Sheldonville)'],
  areas: ['Wrentham Center', 'Wampum Corner', 'Sheldonville (West Wrentham)', 'the Lake Pearl and Lake Archer neighborhoods'],
  housing:
    'Wrentham was incorporated in 1673 and stayed farmland for most of its history. After mid-century most farms closed and the town became a suburban bedroom community, so the housing is a layered mix: antique farmhouses and village houses around the center, Wampum Corner and Sheldonville; mid-century capes and ranches; and later subdivision colonials. The state school that opened north of the center in 1909 added its own staff housing. Exact build-year percentages were not confirmed, so check your own house\'s age rather than assuming.',
  ground:
    'Wrentham has three great ponds (Lake Pearl, Lake Archer and Mirror Lake) and a lot of conservation land, so many properties sit near water or damp ground. That means higher humidity on shaded walls, algae and mildew on north-facing siding, and ordinary New England freeze-thaw on top of it.',
  landmarks: [
    'Lake Pearl and Lake Archer',
    'Mirror Lake',
    'Wrentham Center',
    'Wampum Corner and the Wampum House (677 South Street, kept by the Wrentham Historical Commission)',
    'Sheldonville',
    'Wrentham Village Premium Outlets',
    'The former Wrentham State School, now the Wrentham Developmental Center',
  ],
  roads: ['Route 1', 'Route 1A', 'Route 140', 'I-495'],
  permits: [EPA_RRP_HOMES, EPA_RRP_CHILDCARE],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'wrentham/interior-painting',
  title: 'Interior Painting in Wrentham, MA: Old Farmhouses to New',
  description:
    'Interior painting in Wrentham MA: plaster in village-era houses, lead-safe prep before 1978, trim and ceilings. Request a free estimate online.',
  h1: 'Interior Painting for Wrentham Homes',
  lede:
    'Walls, ceilings and trim in a town where a 1700s farmhouse and a newer subdivision colonial can sit on the same road.',
  intro: [
    'Wrentham was incorporated in 1673 and spent most of its history as farm country. When the farms closed after mid-century, the town filled in as a commuter suburb. The result for anyone painting inside a house here is that no two houses share an age. Around Wrentham Center, Wampum Corner and Sheldonville you will find antique houses with plaster walls, wide boards and rooms that were never square. Elsewhere there are mid-century capes and ranches, and later subdivision homes with drywall and builder-grade trim.',
    'That spread decides how a painting job should be run. The first question on a Wrentham interior is not which color, it is which era: what the walls are made of, what is under the paint already, and whether lead-safe rules come into play. The rest of this page walks through what that means room by room, so you know what to ask before you request an estimate.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Age of a Wrentham House Before Anyone Opens a Can',
      paragraphs: [
        'A house in the village areas can be several generations of repair stacked together. A front room may have original plaster, the kitchen a 1950s addition with drywall, and the upstairs bedrooms a mix of both. Paint behaves differently on each, and a good estimate walks every room instead of pricing the house as one average surface.',
        'In the newer subdivisions the problem is usually the opposite: uniform, flat builder paint over drywall that has seen kids, pets and one or two hasty touch-ups. There the work is about patching, sanding to a consistent surface and choosing a sheen that hides flaws instead of highlighting them.',
        'If you do not know when your house was built, the town assessor\'s records or the deed history will tell you. It matters, because the answer decides whether the lead-safe section further down applies to you.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Different Wall Types Ask of the Painter',
      intro: 'Four surfaces we expect to meet in Wrentham interiors, and the preparation each one needs.',
      items: [
        {
          title: 'Original plaster with hairline cracks',
          text: 'Old plaster moves with the seasons. Cracks get opened, filled and often bridged with mesh or fabric tape so they do not return in the first winter after painting.',
        },
        {
          title: 'Skim-coated and patched walls',
          text: 'Many older rooms have been repaired more than once, and the patches flash through flat paint. Priming the whole wall evens out how the finish absorbs.',
        },
        {
          title: 'Drywall from the subdivision years',
          text: 'Tape seams, nail pops and roller texture show up under a slanting window light. Sanding and a skim of compound where needed gives a flatter result.',
        },
        {
          title: 'Wood paneling and beadboard',
          text: 'A 1960s or 1970s paneled den can be primed and painted, but the grooves need cleaning and a bonding primer first so the finish does not peel.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules If Your Wrentham House Predates 1978',
      intro:
        'Given how much of Wrentham is older housing, this is the check most homeowners should make first. The source is the EPA page we opened for this guide.',
      permit: EPA_RRP_HOMES,
    },
    {
      kind: 'steps',
      heading: 'One Wrentham Room, Start to Finish: The Working Order',
      intro: 'The order matters more than most people expect. Skipping a step usually shows up as a visible flaw.',
      steps: [
        {
          title: 'Walk the rooms and mark the problems',
          desc: 'Water stains, cracks, loose trim and old patches are marked on the first visit so the quote covers them rather than surprising you later.',
        },
        {
          title: 'Protect floors, move and cover',
          desc: 'Furniture is moved to the center and covered, floors get drop cloths or paper, and outlets and fixtures are masked.',
        },
        {
          title: 'Repair and sand',
          desc: 'Holes, dents and cracks are filled, then sanded flush. In older homes where paint may contain lead, this step follows lead-safe methods rather than dry sanding.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Bare patches, stains and color changes get primer. Stain-blocking primer goes over water marks so they do not bleed back.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Working top down keeps drips off finished surfaces. Trim goes last with a harder finish suited to hands and door traffic.',
        },
        {
          title: 'Walk-through and touch-ups',
          desc: 'You look at the rooms in daylight and in lamp light, and we correct anything that bothers you before the job closes.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen Room by Room in a Wrentham Home',
      intro: 'Sheen changes how every wall flaw looks. A general guide, adjustable for your lighting.',
      columns: ['Room', 'Usual sheen', 'Why', 'Watch for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and slight unevenness overhead.', 'Smoke or water stains need stain-blocking primer first.'],
        ['Living areas and bedrooms', 'Matte or eggshell', 'Soft look, forgiving on older uneven walls.', 'Glossier sheens will highlight patched plaster.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipeable and more moisture tolerant.', 'Poor ventilation will still cause mildew.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Takes scuffs and cleans easily.', 'Old thick paint layers need smoothing before recoating.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Wrentham Households Book Indoor Painting',
      items: [
        {
          title: 'Wrentham winters, heat on and windows shut',
          text: 'Indoor work does not depend on the weather outside, but low humidity helps paint cure evenly. It is a practical time to book rooms that can be emptied.',
        },
        {
          title: 'Cracks that open after the Wrentham thaw',
          text: 'Older plaster often shows new cracks after winter. Wait until the house settles before patching, so you only do it once.',
        },
        {
          title: 'July dampness around Lake Pearl and Archer',
          text: 'Homes near Lake Pearl, Lake Archer or Mirror Lake can feel damp in July. Paint dries slower, so windows and fans make a difference.',
        },
        {
          title: 'October, before the storm windows go on',
          text: 'Open windows still help fumes clear, and finishing before the holidays means guests see rooms that are done.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Painter Before Interior Work in Wrentham',
      items: [
        'Do you check the age of the house and explain what lead-safe work would mean for it?',
        'Will you inspect plaster and drywall room by room, or quote from a walk past?',
        'What primer goes on patches and stained areas, and why?',
        'How is trim prepared when it has many old coats of paint?',
        'Who moves furniture, and how are floors and fixtures protected?',
        'How is dust handled in the rooms we are not painting?',
        'What happens if I see a flaw after the final walk-through?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Wrentham house need lead-safe painting practices?',
      a: 'If it was built before 1978, it may contain lead-based paint, and federal rules require certified, trained workers when a paid contractor disturbs painted surfaces. If you do not know the age of your house, find that out first. A paid job in a rental unit is covered even if the owner lives nearby.',
    },
    {
      q: 'Can I paint over cracked plaster in an older Wrentham home?',
      a: 'You can, but the cracks will usually reappear unless they are opened, filled and bridged before painting. Plaster moves with temperature and humidity, so a plain coat of paint hides the crack for a season at most.',
    },
    {
      q: 'Why do my walls look blotchy after one coat in my renovated room?',
      a: 'Patched areas absorb paint differently from the rest of the wall. A primer coat across the whole surface evens that out, and then the finish coats read as one color.',
    },
    {
      q: 'How do I deal with mildew on bathroom walls near the lakes?',
      a: 'Kill and clean the mildew first, fix the ventilation that caused it, and then use a moisture-tolerant paint. Painting over mildew without those steps usually lets it return.',
    },
    {
      q: 'Should the ceilings be painted when I only want the walls changed?',
      a: 'Often yes, at least in the same room, because fresh walls make an old ceiling look dingy. Whether it is worth it depends on its condition, and it is a fair thing to ask your painter to show you in a test patch.',
    },
    {
      q: 'What can I do to get ready for the painters to arrive?',
      a: 'Clear shelves and wall hangings, empty closets that will be painted, and decide on colors using samples on the wall in both daylight and lamp light. Preparing the room saves time on the day.',
    },
  ],
  links: [
    { label: 'Exterior painting across Wrentham', href: '/wrentham/exterior-painting', note: 'The outside of the same older houses, and what the weather does to them.' },
    { label: 'Cabinet refinishing in Wrentham', href: '/wrentham/cabinet-refinishing', note: 'Kitchens often get painted at the same time as the walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More background on pre-1978 paint and what to ask.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'wrentham/exterior-painting',
  title: 'Exterior House Painting in Wrentham, MA | Lake & Village',
  description:
    'Exterior painting for Wrentham MA homes: lakeside damp, freeze-thaw, clapboard and trim prep, and the best season windows. Free online estimate.',
  h1: 'Exterior Painting Across Wrentham, From the Lakes to Sheldonville',
  lede:
    'How damp ground, shade and New England winters wear on siding here, and what a lasting exterior job involves.',
  intro: [
    'An exterior paint job in Wrentham is fought over three things: moisture, shade and winter. The town has three great ponds, Lake Pearl, Lake Archer and Mirror Lake, plus a lot of conservation land, so plenty of houses sit near water, in tree cover or on damp ground. North-facing walls in those spots stay wet longer, and that is where mildew, algae and peeling begin.',
    'Add the usual freeze-thaw of eastern Massachusetts, and paint has to cope with swelling and shrinking wood all winter. The sections below cover what that means for preparation, the siding you are likely to have, and when the work should be scheduled.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Wrentham Paint Fails First',
      intro: 'Look for these on your own house before you ask for a quote. They tell a painter more than the color of the siding.',
      items: [
        {
          title: 'The shaded north wall',
          text: 'Green or black film on clapboard under trees is mildew or algae. It needs washing and treating before any paint goes on, or it grows through the new coat.',
        },
        {
          title: 'Window sills and trim edges',
          text: 'Horizontal surfaces collect water. Peeling there is usually moisture getting under the paint, so open seams are caulked and bare wood is primed.',
        },
        {
          title: 'Open seams where boards meet',
          text: 'Where boards meet, water wicks in. Shrinkage in winter opens the joint, and the paint cracks across it.',
        },
        {
          title: 'The base of the siding near soil',
          text: 'Boards close to the ground or behind a shrub take splash and stay damp. Rot here should be replaced, not painted over.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lakeside, Village or Subdivision: Three Exposures in One Town',
      paragraphs: [
        'Houses in the lake neighborhoods around Lake Pearl and Lake Archer deal with humidity and often with trees crowding the walls. Those houses benefit from trimming back branches so walls can dry, and from paint with good mildew resistance on the shaded sides.',
        'Antique houses around Wrentham Center, Wampum Corner and Sheldonville tend to have wood clapboard, wood trim and many layers of old paint. The work there is slow preparation: scraping loose paint, feathering edges, priming bare wood and replacing the worst boards, then painting in a way that suits the house.',
        'Newer subdivision homes usually have vinyl, fiber cement or composition siding. Vinyl is generally not painted unless the color is changed deliberately and with the right paint, while fiber cement and wood trim take paint well but need clean, primed edges.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types and What Each Needs Before a New Coat',
      columns: ['Siding', 'Preparation', 'Typical issue here', 'Notes'],
      rows: [
        ['Wood clapboard', 'Scrape, sand edges, spot-prime bare wood', 'Peeling at lower courses and corners', 'Responds well to repainting if the wood is sound.'],
        ['Cedar shingles', 'Clean, let dry, prime or stain', 'Mildew in shade', 'Often stained rather than painted.'],
        ['Fiber cement', 'Wash, caulk joints, prime cut edges', 'Failed caulk lines', 'Holds paint well when sealed at the cuts.'],
        ['Vinyl', 'Wash; special paint only if color must change', 'Fading', 'Dark colors can warp it, so check the manufacturer limits.'],
        ['Trim and fascia', 'Replace rot, caulk, prime', 'Water at joints', 'Usually the first part to fail.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Wrentham Exterior',
      intro: 'A typical sequence for a clapboard house, adjusted to what the inspection finds.',
      steps: [
        { title: 'Wash and treat the surface', desc: 'Dirt, mildew and chalk are removed. Mildew is treated, not just rinsed, and the house is left to dry completely.' },
        { title: 'Scrape and sand to sound paint', desc: 'Loose paint comes off down to a stable edge. In a pre-1978 house, this follows lead-safe practices with containment and cleanup.' },
        { title: 'Repair rot and loose boards', desc: 'Soft wood is cut out and replaced, or filled where a repair is appropriate. Painting over rot only hides it.' },
        { title: 'Prime bare spots and caulk', desc: 'Bare wood gets primer, and gaps at trim, windows and joints are sealed with flexible exterior caulk.' },
        { title: 'Apply the finish coats', desc: 'Two coats on most siding, with trim in a separate pass. Brushing or back-rolling after spraying pushes paint into the surface.' },
        { title: 'Walk the house and check details', desc: 'Corners, undersides of sills and door edges are checked before the job ends.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Windows for a Wrentham Exterior Job',
      intro: 'Paint needs dry surfaces and moderate temperatures. Those windows are shorter than people think.',
      items: [
        { title: 'After the mud season ends', text: 'After the ground dries and nights stop dropping near freezing, work can begin. Wood is still dry from spring winds, which is good for adhesion.' },
        { title: 'High summer on clapboard', text: 'The main season. Avoid painting in direct afternoon sun on hot walls, and be careful on humid days near the lakes when drying is slow.' },
        { title: 'The dry weeks of September', text: 'Often the best conditions: dry air, mild days. Booking ahead matters because everyone wants these weeks.' },
        { title: 'Cold months and morning dew', text: 'Low temperatures and morning dew can stop exterior paint from curing. Planning, color decisions and trim repair are better uses of these months.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on a Pre-1978 Wrentham Exterior',
      intro: 'Exteriors are where old lead paint is most often disturbed, because scraping and sanding are the heart of the job.',
      permit: EPA_RRP_SCRAPING,
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Quote',
      items: [
        'Does the quote list the preparation steps, or just the number of coats?',
        'How much carpentry for rotted trim is included, and how is extra rot handled?',
        'What happens to mildew on the shaded walls before painting?',
        'If your house is a condo or in a planned community, has the association approved colors?',
        'Will the crew caulk and prime, or paint straight over bare wood and old joints?',
        'How is the ground, shrubbery and walkway protected?',
        'What day temperatures does the painter consider too cold or too humid to start?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Wrentham?',
      a: 'Late spring through early fall, when it is dry and temperatures stay moderate. Early fall often gives the best conditions, but those weeks fill early, so planning in advance helps.',
    },
    {
      q: 'Why does the paint on the north side of my house keep growing green?',
      a: 'Shade and damp let mildew and algae thrive, especially near water or under trees. Cleaning with a mildew treatment, trimming back branches and using a mildew-resistant paint reduce the problem.',
    },
    {
      q: 'Can I paint vinyl siding on my Wrentham house?',
      a: 'It is possible with paint made for vinyl, and in a color not much darker than the original, because dark colors can make vinyl warp. Check the manufacturer guidance first.',
    },
    {
      q: 'How do I know if wood trim needs replacing instead of painting?',
      a: 'Press a screwdriver tip into it. If it sinks in or crumbles, the wood is rotted and should be repaired or replaced before painting. Surface cracks alone usually just need sanding and priming.',
    },
    {
      q: 'Does my homeowners association have a say in my exterior color?',
      a: 'In some planned communities it does, covering color and sometimes sheen. Check your documents or ask the association before choosing a color. Outside such communities, no town-wide paint color approval was found for ordinary houses.',
    },
  ],
  links: [
    { label: 'Interior painting in Wrentham', href: '/wrentham/interior-painting', note: 'What the inside of an older house needs once the outside is done.' },
    { label: 'Wrentham painting overview', href: '/wrentham', note: 'All four services in one place.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A guide to paints that cope with freeze-thaw and humidity.' },
    { label: 'Exterior painting in Quincy', href: '/quincy/exterior-painting', note: 'A coastal comparison, where salt air changes the plan.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'wrentham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Wrentham, MA: Kitchens Done Right',
  description:
    'Kitchen and bath cabinet refinishing in Wrentham MA: oak and maple doors, brushed vs sprayed, refinish or replace. Request a free estimate.',
  h1: 'Refinishing Kitchen Cabinets in Wrentham',
  lede:
    'A practical guide for homeowners deciding whether their existing cabinets can be saved with a new finish.',
  intro: [
    'In a town where houses range from antique farmhouses to newer subdivision homes, kitchens range just as widely. Some have custom pine cabinets that a previous owner added in the 1960s. Others have builder-grade oak boxes with raised panels from a more recent build, or laminate and thermofoil from a remodel. Each of these takes a refinish differently, and some should not be refinished at all.',
    'Refinishing means cleaning, sanding or de-glossing, priming and applying a durable finish to the cabinets you already have. It is not a new cabinet, and it does not change the layout. This page explains when that is the right call in a Wrentham house, how the work is done and what to ask before agreeing to it.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for a Tired Wrentham Kitchen',
      intro: 'The right choice depends on the condition of the boxes and whether you want the layout changed.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish', 'Finish only', 'Boxes and doors are solid and the layout works', 'Does not fix poor storage or worn hardware.'],
        ['Reface', 'Doors, drawer fronts and veneer', 'You want a new door style on solid boxes', 'More involved than painting, and boxes still stay.'],
        ['Replace', 'Everything', 'Boxes are damaged, or layout must change', 'Higher disruption; kitchen is out of use longer.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What We Expect to Find in Wrentham Kitchens',
      intro: 'These are common cabinet types, not a count of what is in town.',
      items: [
        { title: 'Solid wood from an older renovation', text: 'Pine, birch or maple cabinets from decades ago usually have sound boxes. Years of grease build-up and wear on edges is the main issue.' },
        { title: 'Builder-grade oak with open grain', text: 'Oak grain shows through paint unless filled. Whether to fill it is a style choice; filled gives a smooth look, unfilled keeps texture.' },
        { title: 'Thermofoil and laminate', text: 'These plastic layers can peel. They can sometimes be painted with the right bonding primer, but peeling edges often mean replacement doors.' },
        { title: 'Cabinets near the cooktop and sink', text: 'Heat, steam and spills age these first. They need extra cleaning and a tougher finish.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Door Removal to Reinstall',
      intro: 'A rushed refinish peels. A careful one takes days of small steps.',
      steps: [
        { title: 'Label and remove doors and hardware', desc: 'Every door and drawer is numbered, hinges kept with their doors, so everything goes back where it came from.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen grease is the biggest cause of failed finishes. Surfaces are cleaned with a degreaser, and rinsed.' },
        { title: 'Sand or de-gloss and fill', desc: 'The old finish is scuffed for adhesion. Dents and open grain are filled if you want a smooth look.' },
        { title: 'Prime with a bonding primer', desc: 'A primer made for slick or stained surfaces keeps the topcoat from lifting.' },
        { title: 'Apply the finish in thin coats', desc: 'Thin coats with light sanding between. Doors are usually finished off the boxes, flat, so paint levels out without drips.' },
        { title: 'Cure, rehang and adjust', desc: 'Hardware goes back on after paint has hardened enough to resist marks, and doors are adjusted so they close evenly.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Brushed, Rolled or Sprayed: Why the Method Matters',
      paragraphs: [
        'Sprayed finishes can look smoothest, with no brush marks, but they require masking the kitchen and good ventilation. Brushed and rolled finishes with a quality enamel can look very good and are easier to do in a lived-in house.',
        'In a smaller older kitchen, where you cannot easily move out of the room, a brushed and rolled finish with careful sanding between coats is often the practical choice. In a larger open kitchen in a newer house, spraying part of the job may make more sense.',
        'Whichever way is used, the finish should be a durable cabinet enamel and not wall paint. Wall paint stays soft longer and chips at edges where hands and pans hit.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Decide Whether Your Cabinets Are Worth Refinishing',
      intro: 'Go through these with the doors open.',
      items: [
        'Are the boxes solid, with no swollen or crumbling sides near the sink?',
        'Do doors close properly, or are hinges loose in worn holes?',
        'Is the layout working for how you cook, or does it need to change?',
        'Are the doors solid wood or MDF, thermofoil or laminate?',
        'Does the finish feel sticky from years of grease?',
        'Are you planning to replace counters soon? Do that first or plan around it.',
        'Do you want a color change that will show the old grain or edges?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Living Without Your Kitchen: A Year-Round View',
      items: [
        { title: 'Cooking on the grill for a week', text: 'Warm, open-window days help finishes cure, and cooking outdoors makes the week easier.' },
        { title: 'Kitchen back before Thanksgiving', text: 'Book early if you want the kitchen back before guests arrive; there is a rush before Thanksgiving.' },
        { title: 'Closed-up houses in January', text: 'Heated houses are dry, which suits curing, but closed windows mean you need good ventilation during spraying.' },
        { title: 'Damp April days', text: 'Humidity can slow the drying of water-based finishes, so allow a little extra time on damp days.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth painting my old oak kitchen cabinets instead of replacing them?',
      a: 'If the boxes are solid and the layout works, usually yes. Refinishing keeps the existing structure and changes the look. If the boxes are water-damaged or the layout does not fit your cooking, replacement may be better.',
    },
    {
      q: 'If I paint my builder-grade oak doors, will the grain still telegraph through?',
      a: 'Yes, unless the grain is filled. Some owners like the texture; others prefer a smooth surface and have the grain filled before priming.',
    },
    {
      q: 'Can thermofoil kitchen cabinets be painted?',
      a: 'Sometimes, with a bonding primer, if the foil is still firmly attached. Peeling edges or heat damage near the oven often mean the doors should be replaced instead.',
    },
    {
      q: 'How long should I stay out of the kitchen after the doors are refinished?',
      a: 'Light use is typically possible soon, but finishes keep hardening for days or weeks, so handle them gently. Ask your painter for the specific product\'s cure guidance.',
    },
    {
      q: 'Should I change my cabinet hardware when I refinish?',
      a: 'It is the cheapest time to do it. New pulls or knobs can change the look, but if the new holes do not match, they need to be filled and sanded before painting.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the refinish-or-replace question.' },
    { label: 'Interior painting in Wrentham', href: '/wrentham/interior-painting', note: 'Walls and trim around the kitchen.' },
    { label: 'Cabinet refinishing in Wellesley', href: '/wellesley/cabinet-refinishing', note: 'A nearby town with larger, more custom kitchens.' },
    { label: 'Ask for a cabinet estimate', href: '/contact', note: 'Describe your kitchen in the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'wrentham/commercial-painting',
  title: 'Commercial Painting in Wrentham, MA for Local Businesses',
  description:
    'Commercial painting in Wrentham MA: retail near Route 1 and the outlets, offices, childcare rooms, after-hours scheduling. Free online estimate.',
  h1: 'Commercial Painting for Wrentham Businesses',
  lede:
    'Storefronts, offices and shared buildings painted around opening hours, tenants and the town\'s retail traffic.',
  intro: [
    'Wrentham has a mix of business settings: the town center, the older village crossroads at Wampum Corner and Sheldonville, and the retail along Route 1 and Route 1A, anchored by Wrentham Village Premium Outlets. Each setting asks something different from a commercial painter. A shop on a village street has a front that customers judge on a glance. A larger unit near the highway has to keep operating while it is being painted.',
    'This page covers what commercial painting involves in those settings: scheduling around customers, protecting stock and equipment, choosing coatings for different surfaces and handling older buildings where lead-safe rules can apply.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Will See Around Wrentham',
      intro: 'Each one raises its own painting concerns.',
      items: [
        { title: 'Old village houses now holding offices', text: 'Older houses on village streets are often offices now. Wood clapboard outside and plaster rooms inside call for residential-style preparation with business-hours scheduling.' },
        { title: 'Retail units near Route 1 and Route 1A', text: 'Steel doors, masonry and EIFS walls get handled with coatings suited to each material, and work often has to happen at night.' },
        { title: 'Service and light industrial spaces', text: 'Shops and storage areas need durable floor and wall coatings, and often sealed concrete.' },
        { title: 'Childcare and similar rooms', text: 'These are held to stricter rules in older buildings, and use finishes that are low-odor and easy to wash.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Painting an Occupied Space Without Closing It',
      intro: 'Most small business owners cannot close for a week. The plan has to work around them.',
      steps: [
        { title: 'Agree on a zone map', desc: 'The space is split into areas painted in turn, so the sales floor, reception or kitchen stays usable.' },
        { title: 'Choose low-odor products where people stay', desc: 'Low-VOC coatings reduce smell in offices, clinics and shops.' },
        { title: 'Protect stock, desks and equipment', desc: 'Shelving and electronics are moved or sheeted, and dust is contained at the edges of each zone.' },
        { title: 'Work in off-hours blocks', desc: 'Evenings, early mornings and closed days let the finish dry before customers arrive.' },
        { title: 'Walk the finished zone', desc: 'The area is reviewed with you before it is reopened, so touch-ups happen before the next zone starts.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Buildings, Rentals and Childcare Rooms',
      intro: 'If a Wrentham building is older, check whether lead-safe rules apply before scheduling. The source is the EPA program page we opened.',
      permit: EPA_RRP_CHILDCARE,
    },
    {
      kind: 'compare',
      heading: 'Coatings by Surface in a Commercial Building',
      columns: ['Surface', 'Coating type', 'Why', 'Care point'],
      rows: [
        ['Drywall in offices', 'Low-odor acrylic, eggshell', 'Cleans easily and has a soft look', 'Primer needed on patches.'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Resists scuffs and rust', 'Rust must be removed first.'],
        ['Exterior masonry and block', 'Masonry coating', 'Breathes and bridges small cracks', 'Surface must be dry and clean.'],
        ['Concrete floors', 'Epoxy or sealer', 'Resists traffic and stains', 'Needs preparation by grinding or etching.'],
        ['Wood storefront trim', 'Exterior enamel', 'Handles weather and handling', 'Rot repaired before painting.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Appearance Matters on a Retail Stretch Near the Outlets',
      paragraphs: [
        'Route 1 and Route 1A carry visitors heading to the outlet center, and a tired storefront is easy to judge from the car. Fresh paint on the facade, trim and signage background is among the lowest-disruption changes a small business can make.',
        'It also pays to think about what the painted surface will face. Parking-lot salt, plow piles and sun fade coatings quickly on the lower walls, so those areas often need a tougher finish than the upper facade.',
        'For tenants, the lease usually decides what is allowed. Ask the landlord about approved colors and who pays for exterior work before getting an estimate.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Wrentham Business Owner Should Ask Before Signing',
      items: [
        'Can the work run outside opening hours, and in what blocks?',
        'Who protects stock, shelving and equipment?',
        'Are the products low-odor, and when can staff return to the room?',
        'Is the building older than 1978, and what lead-safe steps apply?',
        'Does the lease or landlord approve color and sheen?',
        'What is the plan if weather delays exterior work?',
        'Who signs off on each zone before the next one starts?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Quiet Weeks in a Retail Calendar',
      items: [
        { title: 'Quiet shelves in the weeks after New Year', text: 'Retail is slower, so interior work is easier to schedule, with heated buildings suited to curing.' },
        { title: 'First dry weeks of the thaw', text: 'Exterior work begins as soon as temperatures hold and surfaces dry.' },
        { title: 'Outlet-season crowds', text: 'Busy for visitors; schedule noisy or disruptive jobs at night or early morning.' },
        { title: 'Cutoff ahead of holiday shopping', text: 'A hard stop for many retailers; finish exterior and customer-facing work well before November.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Wrentham store be painted while it stays open?',
      a: 'Often, if the space is done in sections, with low-odor products and work in off-peak hours. Some surfaces and heavy odor jobs are better done when the shop is closed.',
    },
    {
      q: 'Do lead-safe rules apply to my commercial building?',
      a: 'They can, if it was built before 1978 and is used as a childcare facility, preschool or rental housing, such as apartments above a shop. A building used only for other business purposes is a different matter; check the details with the state and EPA.',
    },
    {
      q: 'Who is responsible for painting a tenant space, the tenant or the landlord?',
      a: 'It depends on the lease. Many leases make the tenant responsible for interior finishes and require landlord approval for colors. Read it before getting estimates.',
    },
    {
      q: 'What is the best coating for a steel door that gets hard use?',
      a: 'A direct-to-metal or rust-inhibiting enamel over a well-prepared surface. Rust and loose paint must be removed first, or the new coat will fail at the same spots.',
    },
    {
      q: 'How do I keep paint smell out of my office?',
      a: 'Ask for low-VOC products, keep ventilation running, and paint in zones or after hours. Most odor fades quickly with those steps.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning guidance for business owners.' },
    { label: 'Exterior painting in Wrentham', href: '/wrentham/exterior-painting', note: 'For converted houses and wood-trimmed storefronts.' },
    { label: 'Commercial painting in Braintree', href: '/braintree/commercial-painting', note: 'A larger retail district to compare with.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Describe your building in the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const wrenthamPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const wrenthamHub: LocalPage = {
  key: 'wrentham',
  title: 'Painting Contractor in Wrentham, MA | Mass Painters Pro',
  description:
    'Painting in Wrentham, MA: interior, exterior, cabinet refinishing and commercial work, with notes on lake dampness and older houses. Free estimate.',
  h1: 'Painting in Wrentham, Massachusetts',
  lede:
    'What painting a house or business here involves, from Wrentham Center to Sheldonville.',
  intro: [
    'Wrentham is a layered town. It was settled in the 1600s, incorporated in 1673 and farmed for centuries before becoming a suburb. Village centers at Wrentham Center, Wampum Corner and Sheldonville hold the oldest buildings, while three great ponds, Lake Pearl, Lake Archer and Mirror Lake, shape the neighborhoods around them.',
    'Mass Painters Pro serves homeowners and businesses across Massachusetts, including Wrentham. This page is a map of the four services, with the points that most affect a paint job in this town, and links to the page for each one.',
    'Nothing here is a price list or a promise about schedules. It is a plain guide to the questions worth asking, written for people who live or run a business in Wrentham and want to know what the work really involves before they fill in the estimate form.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Services, Matched to Wrentham Buildings',
      intro: 'Each service has its own page with the local detail that applies to it.',
      items: [
        { title: 'Indoor rooms in plaster and drywall', text: 'For antique plaster rooms, mid-century homes and newer drywall. The interior page covers surface types, sheen and lead-safe notes for older houses.' },
        { title: 'Outer walls facing damp and shade', text: 'For clapboard, shingles and trim exposed to damp, shade and freeze-thaw. The exterior page covers siding types and the working window.' },
        { title: 'Worn kitchen finishes on solid boxes', text: 'For kitchens where the boxes are solid and the finish is worn. The cabinet page compares refinishing, refacing and replacing.' },
        { title: 'Shops, offices and converted houses', text: 'For offices, retail units and old houses used as businesses. The commercial page covers occupied-space scheduling.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Short Map of Wrentham for Anyone Planning Paint',
      paragraphs: [
        'Wrentham Center and the older village crossroads at Wampum Corner and Sheldonville, which has its own 02070 ZIP code, are where the antique houses cluster. Expect old wood, many coats of paint and rooms that need patience. The Wampum House on South Street, kept by the Wrentham Historical Commission, is one reminder of how old that part of town is.',
        'The lake areas around Lake Pearl and Lake Archer are residential neighborhoods where water and tree cover are close to the houses. Damp walls and shade drive the exterior work there, and bathrooms and basements can show the same moisture inside.',
        'Route 1, Route 1A and Route 140, along with I-495, carry most of the commercial traffic, including visitors to Wrentham Village Premium Outlets. Businesses along those roads care about how a storefront looks from a moving car, and about painting without losing a trading day.',
        'Between those areas are mid-century capes and ranches and later subdivision houses. Those are younger, but they can still have older paint layers, and the age of your own building is the first thing worth confirming.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule Worth Knowing Before Any Wrentham Paint Job',
      intro: 'Older housing is common here, so the federal lead-safe rule matters. Source: the EPA page we opened.',
      permit: EPA_RRP_HUB,
    },
    {
      kind: 'steps',
      heading: 'Getting From Question to Estimate in Wrentham',
      intro: 'A short route for anyone who has not yet asked a painter for anything.',
      steps: [
        { title: 'Decide which service you need', desc: 'Pick the service page closest to your job and read the checklist on it.' },
        { title: 'Gather the basics', desc: 'Note the age of the house, the surfaces, and any problems like peeling, stains or rot. Photos help.' },
        { title: 'Fill in the online form', desc: 'Describe the job and the location; the form on the site is the way to request a free estimate.' },
        { title: 'Compare scope, not only totals', desc: 'Look at what preparation each estimate includes before comparing them, since the cheapest line often leaves out the scraping and priming.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Quick Questions Before Hiring a Painter in Wrentham',
      intro: 'Use these as a filter whichever service you need.',
      items: [
        'Does the painter ask how old your building is?',
        'Is preparation described in writing?',
        'Is rot repair priced separately and clearly?',
        'Is there a plan for mildew on shaded walls?',
        'Is a planned community or landlord approving colors?',
        'Is timing realistic for New England weather?',
        'Do you know who will actually be on site each day?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Wrentham Painting Calendar at a Glance',
      intro: 'Weather decides outdoor work; indoor work is flexible.',
      items: [
        { title: 'Inspection weeks after the melt', text: 'Walk the property for winter damage: peeling at sills, new cracks, soft trim. This is when exterior bookings start.' },
        { title: 'Long evenings for Wrentham exteriors', text: 'Prime exterior season, though humid mornings near the ponds can slow drying.' },
        { title: 'The last dry stretch before the cold', text: 'Often the driest weeks for exteriors, and the final chance before temperatures fall.' },
        { title: 'Indoor months', text: 'A good time for interiors, cabinets and planning next spring\'s exterior.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting services are available in Wrentham, MA?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local detail.',
    },
    {
      q: 'How do I request an estimate for a Wrentham painting project?',
      a: 'Use the online form on the contact page. Describe the rooms or surfaces, the age of the building and anything that worries you.',
    },
    {
      q: 'Does Sheldonville count as Wrentham for service purposes?',
      a: 'Sheldonville is part of the town of Wrentham, though it has its own 02070 ZIP code. Mention your address in the form so it is clear.',
    },
    {
      q: 'Is painting season short in this part of Massachusetts?',
      a: 'For exteriors, yes: roughly late spring to early fall. Interior work and cabinet refinishing are not tied to the weather.',
    },
    {
      q: 'Do near-lake homes need different paint than inland ones?',
      a: 'Often they need more attention to mildew resistance and to drying time, because shade and humidity keep surfaces damp longer.',
    },
  ],
  links: [
    { label: 'Interior painting in Wrentham', href: '/wrentham/interior-painting', note: 'Plaster, trim and lead-safe notes.' },
    { label: 'Exterior painting in Wrentham', href: '/wrentham/exterior-painting', note: 'Damp, shade and siding types.' },
    { label: 'Cabinet refinishing in Wrentham', href: '/wrentham/cabinet-refinishing', note: 'Refinish or replace.' },
    { label: 'Commercial painting in Wrentham', href: '/wrentham/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form only.' },
  ],
};
