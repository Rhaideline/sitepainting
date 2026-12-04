import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WALTHAM, MA.
 *
 * Sources: EPA Renovation, Repair and Painting program page
 * (epa.gov/lead/renovation-repair-and-painting-program), opened in full.
 * Search-result summaries (not full pages) of the National Register entries for
 * Piety Corner and Moody Street, the American Waltham Watch Company Historic
 * District, the Waltham Highlands house survey and Wikipedia's Waltham article.
 * The Massachusetts Historical Commission Waltham report and mass.gov lead pages
 * returned 403, and no Waltham historic-district paint rule could be opened, so
 * no such rule and no state deleading rule is stated as fact here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA says its RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, with employees trained.',
    'The page states this includes all firms, even sole proprietorships.',
    'EPA says the rule generally does not apply to owners working on their own home, but it does apply if you rent all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'For rentals, EPA says the landlord or property management company must comply when work disturbs paint.',
    'Massachusetts is on EPA’s list of states authorized to run their own RRP program, so state requirements apply as well.',
  ],
};

const EPA_RRP_RENTAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP rule, landlords and flippers',
  rules: [
    'EPA’s page says that if you rent all or part of a pre-1978 home, the RRP Rule applies to work that disturbs its paint.',
    'The same page names house flippers who buy, renovate and sell for profit as covered.',
    'Property managers doing this work must also be certified firms, according to EPA.',
    'That reaches a Waltham two- or three-family where one unit is rented, even if the owner lives in another unit.',
  ],
};

const EPA_RRP_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: what the RRP Rule means for your project',
  rules: [
    'Under EPA’s RRP Rule, a contractor paid to disturb paint in housing built before 1978 has to hold lead-safe certification.',
    'EPA points out that about three of every four U.S. homes from before 1978 still contain some lead-based paint.',
    'Its page adds that children can live safely in such homes while paint and surfaces stay in good condition and clean.',
    'Owners doing their own work in a house they live in are generally outside the rule; landlords, in-home childcare operators and flippers are not.',
  ],
};

const EPA_RRP_COMMERCIAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Rule, buildings with apartments',
  rules: [
    'EPA’s RRP page covers homes, childcare facilities and preschools built before 1978, so apartments above a shop can fall inside it.',
    'The page says a landlord or property management company must follow the rule when paint work disturbs paint in a rental.',
    'Firms qualify as certified only after training; EPA says that includes sole proprietorships.',
    'A purely commercial space with no housing or childcare use is not what the page describes, so ask which parts of your building count.',
  ],
};

export const walthamProfile: CityProfile = {
  slug: 'waltham',
  county: 'Middlesex County',
  zips: ['02451', '02452', '02453', '02454'],
  areas: [
    'Piety Corner',
    'Waltham Highlands (west of Bacon Street, east of Prospect Hill Park)',
    'South Waltham and the watch factory district',
    'Moody Street and downtown',
    'The Lanes (part of the Piety Corner area)',
    'Brandeis University area',
  ],
  housing:
    'Waltham mixes very old houses with a large stock of early-to-mid 20th century homes. Around Piety Corner the oldest houses are Federal style, such as the Sanderson-Bemis House (c. 1819-29) and the Jonas Clark House (c. 1825), alongside early 20th century period revival houses. The city grew around the Charles River mills after the 1820s and the Waltham Watch factory that opened in 1854, so there is a lot of worker-era housing, Victorians and multi-family buildings. The typical house dates from about the 1930s to the 1960s, which places most of it in pre-1978 lead-paint territory, and there are condos and student rentals near Brandeis.',
  ground:
    'The city sits on both banks of the Charles River, which has several dams left from the mill era, with Prospect Hill rising on the north side and the Highlands on its slopes. River-valley houses see more damp and shade, hilltop houses more wind and sun, and New England freeze-thaw and salted streets decide how exterior paint ages.',
  landmarks: [
    'Charles River and its mill dams',
    'American Waltham Watch Company Historic District (about 8 acres on the south bank, bounded by Prospect Street and Crescent Street)',
    'Moody Street Historic District (eight commercial properties facing Moody Street)',
    'Piety Corner Historic District (National Register, 1990)',
    'Prospect Hill and Prospect Hill Park',
    'Brandeis University',
  ],
  roads: ['Moody Street', 'Main Street', 'Prospect Street', 'Crescent Street', 'Bacon Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'waltham/interior-painting',
  title: 'Interior Painting in Waltham, MA: Pre-1978 Homes',
  description:
    'Interior painters for Waltham MA homes: plaster walls, old trim, multi-family units and lead-safe prep in pre-1978 houses. Request a free estimate online.',
  h1: 'Interior Painting for Waltham Homes and Apartments',
  lede:
    'Plaster repair, trim, ceilings and lead-aware prep for the Colonials, Victorians and multi-families that fill Waltham’s neighborhoods.',
  intro: [
    'Waltham grew up around the Charles River mills. After the 1820s, and again after the watch factory opened in 1854, the city filled with homes for the people who worked in them. The typical house here dates from roughly the 1930s to the 1960s, and many are older. That history decides how an interior paint job should go: plaster rather than drywall in many rooms, layers of old paint on trim, and a real chance that some of those layers contain lead.',
    'This page is for homeowners and landlords in Waltham deciding how to approach rooms, units or a whole house. It covers what to expect from the walls, what the federal lead rule says, and the questions worth asking before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Waltham’s Mix of Houses Means Inside the Walls',
      paragraphs: [
        'A Federal house near Piety Corner and a 1950s Colonial in the Highlands have almost nothing in common behind the paint. The older house may have plaster over lath, wide trim profiles, and doors and windows painted many times. The mid-century house is more likely to have smoother plaster or early gypsum board and simpler casings. Prep, primer and the number of coats follow from that, not from room size alone.',
        'Multi-family buildings add another layer. A Waltham two- or three-family often has a shared stair hall, separate units with different owners or tenants, and ceilings that have taken years of water and cooking stains. Painting one unit at a time means scheduling around people who live there and keeping dust out of the common areas.',
        'Condos and apartments near Brandeis tend to have faster turnover. Those rooms are usually repainted for move-ins, so durable washable finishes and simple color choices matter more than a statement wall.',
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead Rule That Governs Older Waltham Interiors',
      intro:
        'Most Waltham houses pre-date 1978, so this is not a footnote. It decides who may do paid paint work and how.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Four Surface Problems We Look for in Waltham Rooms',
      intro: 'These show up again and again in houses of this age. Each changes the prep.',
      items: [
        {
          title: 'Alligatored trim',
          text: 'Many coats of old oil paint crack into a scaled pattern. New paint over it will crack again, so the surface needs scraping or stripping, which in a pre-1978 house is where lead-safe handling matters.',
        },
        {
          title: 'Hairline plaster cracks',
          text: 'Seasonal movement opens thin cracks along ceiling corners and above doors. Fill them flexibly and reinforce with tape, or they reopen the next winter.',
        },
        {
          title: 'Stained stair-hall ceilings',
          text: 'Multi-family stairwells collect stains from roof leaks and old plumbing. The leak has to be fixed and the stain sealed with a stain-blocking primer before finish coats.',
        },
        {
          title: 'Painted-shut windows',
          text: 'Sashes sealed by layers of paint are common in older houses. Freeing them is slow work, and it disturbs paint, so it falls under the same lead-safe rules.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Painted, in Order',
      steps: [
        {
          title: 'Walk the rooms and test the history',
          desc: 'Decide which surfaces are plaster, which are board, and which trim carries heavy old paint. In a pre-1978 house, ask how lead will be handled before any sanding is planned.',
        },
        {
          title: 'Protect floors and furniture',
          desc: 'Floors are covered, furniture moved to the room’s center and wrapped, and vents and outlets masked.',
        },
        {
          title: 'Repair what is cracked or loose',
          desc: 'Cracks are filled, loose plaster secured, and nail pops reset. Repairs are sanded with dust control, not dry-scraped into the air.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Bare patches, stains and glossy old trim each need the right primer. Skipping this step is why some paint jobs peel within a year.',
        },
        {
          title: 'Cut in, roll and recoat',
          desc: 'Ceilings first, then walls, then trim, with enough time between coats for the paint to cure rather than just dry to the touch.',
        },
        {
          title: 'Walk it with the light on',
          desc: 'Check the work under raking daylight and lamplight, since flaws hide in one and show in the other.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices by Room in a Waltham House',
      intro: 'Sheen is less about taste than about what the room puts up with.',
      columns: ['Room', 'Sheen to consider', 'Why'],
      rows: [
        ['Ceilings with old stains', 'Flat', 'Flat hides surface flaws; use a stain-blocking primer beneath it.'],
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Forgiving on plaster that is never perfectly flat.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and handles steam better than flat paint.'],
        ['Trim and doors', 'Semi-gloss', 'Takes scuffs and cleaning; shows imperfections, so prep matters.'],
        ['Rental unit walls', 'Washable eggshell', 'Quick touch-ups between tenants.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Waltham Painter Before Booking',
      items: [
        'Was the house built before 1978, and how will you handle lead-safe work if so?',
        'Who prepares the surface, and is dust containment part of the plan?',
        'How are cracked plaster and alligatored trim repaired, not just painted over?',
        'What primer goes on stains and bare patches?',
        'If it is a rental or multi-family, how will common areas be protected and tenants scheduled?',
        'How many coats are planned on walls, ceilings and trim?',
        'What is the plan for painted-shut windows and doors?',
        'How is the finished work checked and touched up?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Waltham house was built in the 1950s. Do I need to worry about lead paint inside?',
      a: 'It is worth taking seriously. EPA notes that roughly three-quarters of U.S. homes built before 1978 still contain some lead-based paint. If paint is intact and clean, it is generally not an immediate problem; sanding, scraping or removing it is what creates dust. That is why paid work in such homes falls under the federal RRP Rule.',
    },
    {
      q: 'Can I paint over old oil-based trim in my Waltham Victorian without stripping it?',
      a: 'Often, if the surface is sound. Clean it, scuff the gloss, spot-prime bare areas and use a bonding primer. If the old paint is cracked, flaking or alligatored, those coats have to come off or be stabilized first, otherwise the new paint fails along with them.',
    },
    {
      q: 'What do landlords in Waltham need to know before repainting a rental unit?',
      a: 'EPA says the RRP Rule applies if you rent all or part of a pre-1978 home. That means paid work that disturbs paint should be done by a certified firm. It also affects how you plan between tenants, since prep dust is the main concern.',
    },
    {
      q: 'How do I deal with stains on a stair-hall ceiling in a Waltham three-family?',
      a: 'Find and fix the source first, whether a roof or a pipe. Then seal the stain with a stain-blocking primer and finish with a flat ceiling paint. Painting over a stain without sealing it usually lets it bleed back through.',
    },
    {
      q: 'Is it normal for plaster walls to crack again after painting?',
      a: 'Hairline cracking is common in older plaster because houses move with the seasons. Flexible filler and reinforcement tape slow it, but they cannot stop a house moving. Larger or growing cracks can point to moisture or structural movement and are worth a separate look.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Waltham',
      href: '/waltham/cabinet-refinishing',
      note: 'Kitchens often get repainted and refinished together so colors and sheens agree.',
    },
    {
      label: 'Exterior painting in Waltham',
      href: '/waltham/exterior-painting',
      note: 'Siding, trim and the weather that attacks them from the Charles River valley outward.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading on what lead paint is and how it should be handled.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your rooms and the age of your house in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'waltham/exterior-painting',
  title: 'Exterior House Painting in Waltham, MA',
  description:
    'Exterior painters for Waltham MA: Charles River humidity, freeze-thaw, old siding and trim, scraping, priming and the best season windows.',
  h1: 'Exterior Painting Built for the Charles River Valley',
  lede:
    'Siding, trim and porches painted with the river dampness, hilltop wind and winter salt of Waltham in mind.',
  intro: [
    'An exterior paint job in Waltham fights several kinds of weather at once. The Charles River runs through the city, with several dams left from the mill era, and houses near the water stay damp and shaded. Up on Prospect Hill and in the Highlands, the same houses take more wind and sun. Add New England freeze-thaw cycles and road salt along streets like Main Street and Moody Street, and paint here is asked to do a lot.',
    'The houses are varied too: Federal and period revival homes around Piety Corner, Victorians and Colonials from the city’s industrial growth, and multi-family buildings. Each needs its own approach to prep, primer and timing, which is what this page walks through.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on Waltham Houses',
      intro: 'Look at these spots before choosing a color.',
      items: [
        {
          title: 'North-facing walls near the river',
          text: 'Shade and damp let mildew and algae settle in. These walls need cleaning and a mildew-resistant coating, not just another coat of the same paint.',
        },
        {
          title: 'Window sills and trim bottoms',
          text: 'Water sits on horizontal surfaces, soaks into the wood and lifts paint from underneath. Rot found here has to be repaired before painting.',
        },
        {
          title: 'Porch floors and railings',
          text: 'Foot traffic and standing water wear porch paint fastest. Use a porch-rated finish and seal end grain.',
        },
        {
          title: 'South and west gables on the hills',
          text: 'Sun and wind dry and chalk paint on exposed hill lots. Chalking surfaces need cleaning before recoating.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Freeze-Thaw, Salt and What They Do to a Coat of Paint',
      paragraphs: [
        'Water gets into small gaps: a cracked caulk line, a nail head, an unprimed edge. When it freezes it expands and pushes the paint film off. Repeat that through a few Massachusetts winters and an otherwise sound coat starts to blister and peel around those gaps.',
        'That is why prep decides the result. Scraping loose paint, sanding the edges, replacing failed caulk and priming bare wood do more for longevity than any premium finish. On older houses with many coats, feathering edges so ridges do not telegraph through is part of the work.',
        'Road salt matters for lower walls, fences and steps near the street. It dries on surfaces and attracts moisture. Rinsing those areas in spring, before repainting, helps adhesion.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Waltham and How Each Takes Paint',
      columns: ['Siding', 'Typical houses', 'Painting notes'],
      rows: [
        ['Wood clapboard', 'Federal and Victorian houses, older Colonials', 'Scrape, spot-prime, replace rotted boards, caulk joints; holds paint well when maintained.'],
        ['Wood shingles', 'Period revival and some capes', 'Absorbent; needs a primer and often a stain or thick coating.'],
        ['Aluminum or vinyl', 'Many mid-century and multi-family homes', 'Vinyl can be painted with suitable colors; aluminum needs cleaning and a bonding primer.'],
        ['Brick and trim details', 'Commercial-style and some residential facades', 'Trim and sills get painted; masonry is usually left alone or treated separately.'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead and Waltham’s Older Exteriors',
      intro:
        'Exterior scraping on a pre-1978 home sends paint chips into the soil. Federal law has something to say about who does the work.',
      permit: EPA_RRP_RENTAL,
    },
    {
      kind: 'seasons',
      heading: 'A Year of Exterior Paint Windows in Waltham',
      items: [
        {
          title: 'After the thaw: wash and inspect',
          text: 'Wash the house after the thaw, check for damage, and book early. Paint needs dry surfaces and mild temperatures.',
        },
        {
          title: 'Midsummer: the dependable window',
          text: 'The most reliable window. Avoid painting in direct afternoon sun on hot walls, which can dry the coat too fast.',
        },
        {
          title: 'September: steady temperatures',
          text: 'Stable temperatures and lower humidity make September a favored time, as long as nights stay above the paint’s minimum.',
        },
        {
          title: 'Cold months: repairs and color choices',
          text: 'Cold and damp affect adhesion. This season suits planning, color selection and repairs rather than finishing coats.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What an Exterior Job Involves, Start to Finish',
      steps: [
        { title: 'Inspect and note rot', desc: 'Probe sills, corner boards and porch posts for soft wood before any paint is planned.' },
        { title: 'Wash the surface', desc: 'Clean off mildew, chalk, dirt and salt so the primer can bond.' },
        { title: 'Scrape and sand', desc: 'Remove loose paint and feather the edges. On older houses, do this with lead-safe containment.' },
        { title: 'Repair and caulk', desc: 'Replace damaged wood, fill gaps and recaulk joints that will move.' },
        { title: 'Prime bare wood', desc: 'Any exposed wood gets primer the same day it is uncovered.' },
        { title: 'Apply finish coats', desc: 'Two coats on siding and trim, with drying time kept to the label rather than rushed.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Confirm Before an Exterior Painter Starts',
      items: [
        'Is the house pre-1978, and how will paint chips be contained and cleaned up?',
        'Which boards and trim are being replaced, and which only repaired?',
        'What primer is used on bare wood and on chalky surfaces?',
        'How many coats are planned on siding and on trim?',
        'Will mildew be treated, not just painted over?',
        'What temperature and weather limits will pause work?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the paint on the north side of my Waltham house peel faster?',
      a: 'North walls stay damp and shaded, so moisture lingers and mildew grows. Paint on those walls also dries more slowly. Cleaning, treating mildew and using the right primer and a quality exterior paint helps, and fixing any water source such as a leaking gutter matters as much as the paint.',
    },
    {
      q: 'Is the best time to paint a house exterior in Massachusetts really summer?',
      a: 'Summer and early fall are the most dependable. Paint needs dry surfaces and temperatures within the range printed on the can. Late spring can work too, and each product states its own limits, so those limits matter more than the calendar.',
    },
    {
      q: 'Do I have to strip all the old paint on my 1920s Waltham house?',
      a: 'Not always. Loose and failing paint has to come off, and edges need feathering, but sound paint can usually be cleaned and primed. Full stripping is for surfaces that are failing across the board, and it triggers lead-safe handling in older homes.',
    },
    {
      q: 'Can vinyl or aluminum siding on a Waltham multi-family be painted?',
      a: 'Yes, with prep. Aluminum needs cleaning and a bonding primer. Vinyl can be painted with colors of similar or lighter tone, since darker colors absorb heat and can cause warping. Check the manufacturer’s guidance for the specific siding.',
    },
    {
      q: 'What should a landlord know about exterior scraping on a pre-1978 Waltham rental?',
      a: 'EPA says the RRP Rule applies to rentals built before 1978 when paid work disturbs paint. That generally means the person doing the work must be a certified firm. Containment and cleanup protect tenants and neighbors from chips and dust.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Waltham',
      href: '/waltham/interior-painting',
      note: 'Plaster, trim and lead-aware prep inside the same older houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product-level reading on what holds up to freeze-thaw.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Downriver neighbor with a similar mix of Victorians and multi-families.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and house age through the online form.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'waltham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Waltham, MA Kitchens',
  description:
    'Kitchen cabinet refinishing in Waltham MA: older Colonials, capes, multi-family units and condos. Refinish or replace, finishes and prep explained.',
  h1: 'Kitchen Cabinet Refinishing in Waltham',
  lede:
    'Refinish solid-wood boxes and doors in the kitchens of Waltham’s mid-century houses, two-families and condos instead of tearing them out.',
  intro: [
    'Most Waltham kitchens belong to houses from roughly the 1930s to the 1960s, with plenty older and a good number of condos and apartments. The cabinets in them tend to be solid wood or plywood boxes that outlast their finish. After decades of cooking grease, hand oils and steam, the finish is what wears out, not the cabinet.',
    'Cabinet boxes from that era were built heavier than many modern stock units, which is part of why they are worth keeping. That is the case for refinishing: keep the boxes, change the doors, finish and hardware. This page explains when that makes sense, how the work is done, and when replacement is the smarter choice.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Waltham Kitchen Comparison',
      intro: 'Which one fits depends on the condition of the boxes and what you want to change.',
      columns: ['Option', 'Best when', 'Watch for'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are solid and the layout works', 'Surface must be cleaned and prepared thoroughly or the finish fails.'],
        ['Reface', 'You want new door fronts and a fresh look on sound boxes', 'Needs boxes square and flat; hides nothing structural.'],
        ['Replace', 'Layout needs to change or boxes are water-damaged', 'Higher disruption; plumbing and electrical often come into play.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens in a Waltham Colonial, Cape or Two-Family',
      paragraphs: [
        'A kitchen in a 1940s or 1950s Waltham house is often small and closed in, with a single run of upper cabinets and a lower row under a window. Those cabinets are usually flat-panel or simple raised-panel doors on face-frame boxes. The proportions are fine. The paint, often several coats deep, is what makes them look tired.',
        'In a two-family or three-family, the kitchens are often alike, one per floor. If you own the building and are updating a unit between tenants, finishing all the cabinets in the same way keeps the look consistent and makes later touch-ups easier.',
        'In condos, check your association’s rules about work during certain hours and about moving materials through shared halls. Cabinet refinishing involves overspray and fumes, so ventilation and masking matter even more in shared buildings.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinet Refinishing Works',
      steps: [
        { title: 'Label and remove doors', desc: 'Doors, drawer fronts and hardware come off in order, so everything goes back where it started.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen grease is the main reason new finishes peel. Surfaces are washed with a degreaser, then rinsed.' },
        { title: 'Sand and repair', desc: 'Dents are filled, old finish scuffed so primer bites, and holes from old hardware filled when the new pulls differ.' },
        { title: 'Prime with a bonding primer', desc: 'A primer made for slick surfaces is applied to doors, frames and boxes.' },
        { title: 'Apply the finish coats', desc: 'Thin coats of a durable cabinet-grade enamel, with cure time between coats.' },
        { title: 'Rehang and adjust', desc: 'Doors are rehung, hinges adjusted so gaps are even, and hardware installed.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Waltham Kitchen Problems That Change the Plan',
      items: [
        { title: 'Water-swollen sink base', text: 'Cabinets under the sink often swell from leaks. Swollen particleboard does not recover, so those boxes may need replacing.' },
        { title: 'Heavy grease above the range', text: 'Upper cabinets near the stove carry the most grease. They need extra degreasing or the finish will lift.' },
        { title: 'Sagging doors and uneven gaps', text: 'Older doors can warp or sag. Hinges can sometimes be adjusted; warped doors may need new fronts.' },
        { title: 'Different wood species', text: 'Oak grain telegraphs through paint unless a filler is used. Maple and birch finish smoother.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Commit to Refinishing Your Waltham Kitchen',
      items: [
        'Are the boxes sound, with no water damage or sagging shelves?',
        'Will the current layout still work for you?',
        'Do you want paint, or a stained finish that shows the grain?',
        'Which sheen: satin for easy cleaning, or something flatter?',
        'Is the work done on site or are doors taken off site?',
        'How many days will the kitchen be out of use?',
        'Is hardware changing, and are the holes going to be filled?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work Through the Waltham Year',
      items: [
        { title: 'Closed-window months for kitchens', text: 'Windows stay shut, so ventilation planning matters. Humidity indoors can slow curing.' },
        { title: 'May and June cabinet work', text: 'Open windows help fumes clear and finishes cure steadily.' },
        { title: 'Humid July and August', text: 'High humidity can slow cure times; allow extra time between coats.' },
        { title: 'Before the holiday season', text: 'Popular before the holidays; book early if you want the kitchen ready for guests.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is cabinet refinishing worth it in an older Waltham house?',
      a: 'When the boxes are solid wood or good plywood and the layout still works, refinishing is usually the less disruptive choice. It keeps the cabinets you already have and changes the look. If boxes are water-damaged or the layout does not work, replacement may be the better investment.',
    },
    {
      q: 'Will refinished cabinets chip or peel?',
      a: 'Chipping at edges is common with any painted cabinet over time. Peeling is almost always a preparation failure, usually grease left on the surface. Careful degreasing, sanding, bonding primer and a cabinet-grade enamel make a difference.',
    },
    {
      q: 'Can you change cabinet color in my Waltham condo kitchen?',
      a: 'Usually yes. Check your condo association’s rules on work hours and shared spaces. Plan for ventilation, and expect doors to be removed and finished, with the boxes done in place.',
    },
    {
      q: 'Can oak cabinets from the 1980s be painted smooth?',
      a: 'Oak has open grain that shows through paint. A grain filler can smooth it, and without filler the texture stays visible. Some homeowners like the texture; ask which you will get.',
    },
    {
      q: 'Do I need to empty my kitchen before cabinets are refinished?',
      a: 'Contents of the cabinets generally need to be removed, since doors and shelves are finished. Counters and floors are covered and protected. Plan a temporary place for dishes and food for the days the work takes.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at when to keep boxes and when to replace them.',
    },
    {
      label: 'Interior painting in Waltham',
      href: '/waltham/interior-painting',
      note: 'Walls, ceilings and trim around the kitchen.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'A neighboring town to the west with a different housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos of your cabinets through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'waltham/commercial-painting',
  title: 'Commercial Painting in Waltham, MA Businesses',
  description:
    'Commercial painters for Waltham MA: Moody Street storefronts, converted mill space, offices and multi-family. Occupied-space scheduling and prep.',
  h1: 'Commercial Painting for Waltham Storefronts and Offices',
  lede:
    'Interior and exterior painting for Moody Street shops, converted factory space, offices and multi-family buildings, planned around the people using them.',
  intro: [
    'Waltham’s commercial buildings range widely. Moody Street’s National Register commercial district, for example, includes eight properties facing the street, with Colonial Revival, Art Deco and Romanesque styles. South of it sits the American Waltham Watch Company complex, about eight acres on the south bank of the Charles, with buildings dating from the 1870s to the 1910s.',
    'Painting those buildings means working in spaces where people are open for business, in older structures with their own surfaces, and inside a city where Brandeis and other institutions mean steady foot traffic. This page covers how that work is scheduled and what to ask.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Commercial Paint Job Around an Open Business',
      intro: 'The order matters as much as the paint.',
      steps: [
        { title: 'Walk the space with the manager', desc: 'Identify peak hours, deliveries, and areas that cannot close.' },
        { title: 'Pick the work windows', desc: 'Evenings, early mornings, weekends or closed days depending on how the business runs.' },
        { title: 'Phase the building', desc: 'Section off areas in order so the rest stays usable.' },
        { title: 'Control smell and dust', desc: 'Low-odor coatings and containment where customers or staff are nearby.' },
        { title: 'Cure before reopening', desc: 'Allow coatings to dry enough for people and furniture to return.' },
        { title: 'Final walk and touch-up', desc: 'A walk-through after everything is back in place.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Waltham and What Each Needs',
      items: [
        { title: 'Brick and masonry storefronts', text: 'Brick facades usually need trim, sills, cornices and signage areas painted, with masonry left to a specialist when it needs repair.' },
        { title: 'Converted factory space', text: 'High ceilings, exposed brick and old industrial finishes require lifts or scaffolds and careful prep on surfaces with decades of coatings.' },
        { title: 'Office suites', text: 'Large flat walls and ceilings, often done in sections over nights or weekends to avoid disrupting tenants.' },
        { title: 'Multi-family common areas', text: 'Halls, stairwells and entries get high wear and need scuff-resistant finishes and scheduling that respects residents.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Waltham Commercial Surface',
      columns: ['Surface', 'Typical coating', 'Reason'],
      rows: [
        ['Hallway walls', 'Washable satin or eggshell', 'Takes scuffs and cleaning.'],
        ['Restroom walls', 'Semi-gloss or moisture-resistant', 'Handles humidity and frequent washing.'],
        ['Exposed metal and doors', 'Direct-to-metal or primer plus enamel', 'Resists rust and wear.'],
        ['Exterior trim and doors', 'Exterior enamel', 'Holds against weather and salt.'],
        ['Ceilings', 'Flat commercial ceiling paint', 'Hides flaws and reduces glare.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Where the Mill City Left Its Buildings',
      paragraphs: [
        'Waltham’s mill and watch-factory history means many commercial buildings are old, and old buildings have old paint. Brick, wood trim, metal frames and plaster each take paint differently, and decades of coatings can hide trouble underneath.',
        'The right approach is to inspect first: test adhesion, look for moisture, and see what is peeling and why. Painting over a wet wall or an unsound coating wastes the job. A scope that names the problem surfaces, not just the square footage, is a better basis for an estimate.',
        'Exterior work on a street-front building adds sidewalk and pedestrian concerns. Ladders, lifts and drop cloths need to leave a clear path, and doors that customers use should stay accessible, with wet-paint signage placed where people will actually see it.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Rules for Older Commercial and Mixed-Use Buildings',
      intro: 'Many Waltham buildings combine storefronts with apartments above, which brings federal rules into the picture.',
      permit: EPA_RRP_COMMERCIAL,
    },
    {
      kind: 'checklist',
      heading: 'What a Waltham Business Owner Should Ask Before Hiring',
      items: [
        'Can work be done outside business hours?',
        'How will customers and staff be kept clear of work areas?',
        'What coatings are proposed, and are low-odor options available?',
        'Is there residential space in the building, and is it pre-1978?',
        'How are lifts, ladders and scaffolds handled safely?',
        'What happens if the weather or a delivery delays a phase?',
        'Who coordinates with the property manager or landlord?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Waltham restaurant or shop be painted without closing?',
      a: 'Often in phases. Work done at night, in early morning, or on a closed day keeps the doors open the rest of the time. Low-odor coatings and sealed-off work zones reduce the effect on customers and staff.',
    },
    {
      q: 'How do I know which areas of my commercial building need repainting first?',
      a: 'Start with high-wear and visible areas: entries, halls, restrooms and exterior trim. Peeling, scuffing and water stains show where problems are. An inspection can sort what is cosmetic from what signals a leak.',
    },
    {
      q: 'Does a mixed-use building with apartments upstairs change the paint plan?',
      a: 'It can. If the building was built before 1978 and the apartments are rented, EPA says the RRP Rule applies to paid work that disturbs paint. That affects who should do the work and how it is contained.',
    },
    {
      q: 'What finish is best for a high-traffic commercial hallway?',
      a: 'A washable satin or eggshell handles scuffs and cleaning better than flat paint. Corners and lower walls can take a tougher coating. The right choice depends on traffic and how often the walls are cleaned.',
    },
    {
      q: 'Should I repaint a converted brick mill space with exposed brick?',
      a: 'Painting brick is difficult to reverse, so many owners leave it as is and paint trim, ceilings and other surfaces. If brick is already painted and failing, it needs proper prep. Decide first whether you want the brick look.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and choosing coatings for working spaces.',
    },
    {
      label: 'Exterior painting in Waltham',
      href: '/waltham/exterior-painting',
      note: 'Facade, trim and weather exposure in more detail.',
    },
    {
      label: 'Commercial painting in Framingham',
      href: '/framingham/commercial-painting',
      note: 'The next large business center west of Waltham.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space and hours in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'waltham',
  title: 'Painting Contractor in Waltham, MA | Mass Painters Pro',
  description:
    'House and commercial painting in Waltham MA: interior, exterior, cabinets and commercial, shaped by the city’s older homes and river weather.',
  h1: 'Painting in Waltham, Massachusetts',
  lede:
    'A look at what painting involves in a river-and-mill city of Federal houses, Victorians, two-families, condos and Moody Street storefronts.',
  intro: [
    'Waltham is a Middlesex County city split by the Charles River. It grew after the 1820s around the Boston Manufacturing Company’s mills and, from 1854, the Waltham Watch factory. The houses reflect that: Federal-era buildings near Piety Corner, period revival homes, Victorians, Colonials and multi-family buildings, with a typical build date from the 1930s to the 1960s.',
    'Mass Painters Pro serves Massachusetts with interior painting, exterior painting, cabinet refinishing and commercial painting, and you can request a free estimate through the online form. The sections below explain how each service fits Waltham’s buildings.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services for Waltham Buildings',
      intro: 'Each has its own page with details for this city.',
      items: [
        { title: 'Rooms and trim', text: 'Plaster, trim and ceilings in older homes and units, with lead-aware prep. See /waltham/interior-painting.' },
        { title: 'Siding and porches', text: 'Siding and trim exposed to river damp and freeze-thaw. See /waltham/exterior-painting.' },
        { title: 'Kitchen cabinets', text: 'Keep sound kitchen boxes and renew the finish. See /waltham/cabinet-refinishing.' },
        { title: 'Shops and offices', text: 'Storefronts, offices and converted mill space, scheduled around operations. See /waltham/commercial-painting.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Neighborhoods and the Paint They Wear',
      paragraphs: [
        'Piety Corner is one of Waltham’s oldest settled areas. Development moved south toward the Charles River in the 1820s, and the oldest houses here are Federal in style, including the Sanderson-Bemis House (c. 1819-29) and the Jonas Clark House (c. 1825). The district was listed on the National Register in 1990. Older wood needs patient prep.',
        'The Waltham Highlands sit west of Bacon Street and east of Prospect Hill Park, and a local survey documents the histories of its houses. Hillside lots there are exposed to wind and sun.',
        'South Waltham holds the watch factory complex on the river’s south bank, and Moody Street runs south from the river through the commercial district. Those are mostly commercial painting questions: brick, trim and occupied spaces.',
        'Near Brandeis University, rentals and condos turn over often, so owners there tend to want durable, washable finishes and quick touch-ups. A student-heavy street and a quiet hillside block can call for very different choices, even within the same city. Owners of two- and three-family buildings face a third set of questions, because tenants, shared halls and lead rules all come into the schedule.',
        'Whatever the property, the first useful step is describing its age and condition honestly. Peeling, stains, soft wood and cracked plaster all change the scope, and an estimate built on those facts is worth more than one built on square footage alone.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule Every Waltham Owner of an Older Building Should Know',
      permit: EPA_RRP_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Time of Year in Waltham',
      items: [
        { title: 'March to May planning', text: 'Good for planning and interior work while the exterior dries out from winter.' },
        { title: 'June to August exteriors', text: 'Prime exterior season, with watch for humidity near the river.' },
        { title: 'Late-season finishing', text: 'Stable weather for finishing exteriors before cold sets in.' },
        { title: 'December to February indoors', text: 'Interior projects, cabinet work and commercial work after hours.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Service Matches Which Waltham Property',
      columns: ['Property', 'Likely service', 'Main concern'],
      rows: [
        ['Federal or Victorian house', 'Exterior and interior', 'Old paint layers and rot repair'],
        ['Mid-century Colonial or cape', 'Interior and cabinets', 'Plaster, trim and kitchen finish'],
        ['Two- or three-family', 'Interior, exterior, common areas', 'Tenants and lead rules'],
        ['Condo near Brandeis', 'Interior and cabinets', 'Association rules and turnover'],
        ['Moody Street storefront', 'Commercial', 'Hours and brick facade'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Question to Finished Walls',
      steps: [
        { title: 'Describe the property', desc: 'Age, type and which rooms or surfaces you want done.' },
        { title: 'Request an estimate online', desc: 'The form on the site is how estimates are requested.' },
        { title: 'Review the scope', desc: 'Check prep, primer, coats and how lead is handled.' },
        { title: 'Schedule around your life', desc: 'Tenants, business hours and weather shape the dates.' },
        { title: 'Walk the finished work', desc: 'Look at the result in daylight and lamplight.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which Waltham neighborhoods have the oldest houses?',
      a: 'Piety Corner is one of the city’s oldest settled areas, with Federal houses from around 1819 to 1829. The Highlands and South Waltham grew later as the mills and watch factory drew workers.',
    },
    {
      q: 'Is there a local historic district rule on exterior paint in Waltham?',
      a: 'Not verified for this page. Piety Corner and Moody Street have National Register listings, which by themselves do not control private paint choices. Check with the city for any local district that covers your address.',
    },
    {
      q: 'How do I request an estimate for a Waltham painting job?',
      a: 'Use the online form on the site. Describe the building, its approximate age and what you want painted. The form is the place to start.',
    },
    {
      q: 'Do you work on both homes and businesses in Waltham?',
      a: 'Mass Painters Pro offers interior, exterior, cabinet and commercial painting across Massachusetts. Waltham has both residential and commercial buildings, and each service has its own page here.',
    },
    {
      q: 'Why does Waltham’s age of housing matter for painting?',
      a: 'The typical house dates from the 1930s to 1960s, before the 1978 federal lead paint ban. That affects prep and who may do paid work. EPA also notes three-quarters of such U.S. homes still contain some lead-based paint.',
    },
  ],
  links: [
    { label: 'Interior painting in Waltham', href: '/waltham/interior-painting', note: 'Plaster, trim and older rooms.' },
    { label: 'Exterior painting in Waltham', href: '/waltham/exterior-painting', note: 'Weather and siding.' },
    { label: 'Cabinet refinishing in Waltham', href: '/waltham/cabinet-refinishing', note: 'Kitchens.' },
    { label: 'Commercial painting in Waltham', href: '/waltham/commercial-painting', note: 'Storefronts and offices.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form.' },
  ],
};

export const walthamPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const walthamHub: LocalPage = hub;
