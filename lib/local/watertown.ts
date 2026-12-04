import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WATERTOWN, MA.
 *
 * Sources opened in full: EPA Renovation, Repair and Painting program page
 * (epa.gov/lead/renovation-repair-and-painting-program) and the City of
 * Watertown Historic Preservation page (watertown-ma.gov/historic-preservation),
 * plus the Historical Commission page (watertown-ma.gov/214/Historical-Commission).
 * Search-result summaries only (not full pages) for housing age shares and
 * neighborhood names. The ecode360 historic district ordinance, the mass.gov
 * Lead Law page and the Massachusetts Historical Commission town report all
 * returned 403, so no paint-color rule and no state deleading rule is stated
 * as fact here.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting program',
  rules: [
    'EPA says its RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, with employees trained in lead-safe work practices.',
    'The page states this covers all firms, even sole proprietorships.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'EPA says a landlord or property management company must comply with the rule when work disturbs paint in a pre-1978 rental.',
    'Massachusetts appears on EPA’s list of states authorized to run their own RRP program, so state requirements sit on top of the federal ones.',
  ],
};

const EPA_RRP_RENTAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Rule for landlords and flippers',
  rules: [
    'EPA’s page says that if you rent all or part of a pre-1978 home, the RRP Rule applies to work that disturbs its paint.',
    'Buyers who renovate and sell homes for profit are named as covered too.',
    'Property management companies that perform or offer this work must be lead-safe certified firms, according to EPA.',
    'That is the situation for a Watertown two-family or three-family with one unit rented out, even when the owner lives in another unit.',
  ],
};

const EPA_RRP_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: what the RRP Rule means for a repaint',
  rules: [
    'A contractor paid to disturb paint in housing built before 1978 has to hold lead-safe certification under EPA’s RRP Rule.',
    'EPA notes that any renovation, repair or painting project in a pre-1978 building with lead-based paint can easily create dangerous lead dust.',
    'Owners working on their own home are generally outside the rule; landlords, in-home childcare operators and flippers are not.',
    'Since Watertown’s housing leans old, it is reasonable to ask any painter for proof of certification before the first scraper comes out.',
  ],
};

const EPA_RRP_COMMERCIAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Rule and mixed-use buildings',
  rules: [
    'EPA’s RRP Rule is written for homes, childcare facilities and preschools built before 1978, so apartments above a storefront can fall inside it.',
    'The page says a landlord or property management company must follow the rule when paint work disturbs paint in a pre-1978 rental.',
    'A purely commercial space with no housing or childcare use is not what the page describes, so ask which parts of a mixed building count.',
    'Firms qualify as certified only after training, and EPA says that includes sole proprietorships.',
  ],
};

const HISTORIC_HDC: PermitFact = {
  authority: 'Watertown Historic District Commission',
  sourceUrl: 'https://watertown-ma.gov/historic-preservation',
  sourceLabel: 'watertown-ma.gov: Historic Preservation',
  rules: [
    'The City’s Historic Preservation page says the Historic District Commission reviews and approves permits for all work on structures located in the Mt. Auburn Street Historic District, which the City established in 2002.',
    'The page names only that one district; it links to a district map and a property listing, which is where to check whether an address is inside.',
    'The same page says the Historical Commission administers the Demolition Delay bylaw and runs activities that promote historic preservation.',
    'The page does not spell out whether a repaint in a different color needs review, so confirm with the City’s preservation office before choosing colors on an address near Mt. Auburn Street.',
  ],
};

const HISTORIC_COMMISSION: PermitFact = {
  authority: 'Watertown Historical Commission',
  sourceUrl: 'https://www.watertown-ma.gov/214/Historical-Commission',
  sourceLabel: 'watertown-ma.gov: Historical Commission',
  rules: [
    'The Historical Commission page says the Commission implements the Demolition Delay Ordinance, which comes into play when work is proposed on a building that is 50 years old or more.',
    'It describes the Commission as an all-volunteer body appointed by the City Manager and established as a regulatory commission.',
    'A plaque program lets residents order a historic plaque for their home, which is a way to learn how old a house is.',
    'A repaint is not the same as demolition, but a larger renovation in the same job is worth raising with the City early.',
  ],
};

export const watertownProfile: CityProfile = {
  slug: 'watertown',
  county: 'Middlesex County',
  zips: ['02472'],
  areas: ['Watertown Square', 'East Watertown', 'Coolidge Square', 'Bemis', 'West End'],
  housing:
    'Watertown’s housing is old and dense. Published neighborhood data puts roughly 45% of homes as built before 1939, and about 41% of housing units as duplexes or small converted or purpose-built apartment buildings, which matches the two-family and three-family houses that line many streets. Around Watertown Square many homes are at least two-family. East Watertown is described as the highest-value part of the city for detached houses. That adds up to a lot of pre-1978 paint, plaster-era interiors and shared stairwells.',
  ground:
    'The town sits along the Charles River, which runs through the city between Waltham and Boston. Houses near the river and in low spots see more damp, shade and mildew pressure, while houses on open streets take wind, sun and freeze-thaw cycles. Dense lots with houses close together mean walls that stay shaded and wet longer and ladders that have little room to stand.',
  landmarks: [
    'Charles River',
    'Watertown Arsenal (produced military armaments from 1816 through World War II)',
    'Watertown Square',
    'Mt. Auburn Street Historic District (established by the City in 2002)',
    'Arsenal Street commercial corridor',
  ],
  roads: ['Mt. Auburn Street', 'Arsenal Street', 'Main Street'],
  permits: [EPA_RRP, HISTORIC_HDC],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'watertown/interior-painting',
  title: 'Interior Painting in Watertown, MA: Two-Families',
  description:
    'Interior painting for Watertown MA two-families, older plaster homes and condos: stair halls, trim, ceilings and lead-safe prep. Request a free estimate.',
  h1: 'Interior Painting for Watertown Two-Families and Older Homes',
  lede:
    'Plaster walls, shared stair halls, many-times-painted trim and lead-aware prep for the pre-war housing that fills Watertown.',
  intro: [
    'Published neighborhood data says about 45% of Watertown’s homes were built before 1939, and that duplexes and small apartment buildings make up roughly 41% of housing units. Those two numbers shape an interior paint job here more than any color chart. A typical project is not one big open room. It is a stair hall that serves two households, a back bedroom with a ceiling that has seen a leak, or a first-floor unit that needs to be ready before the next tenant arrives.',
    'This page is for owners and occupants in Watertown who are deciding how to approach rooms, units or a whole floor. It covers what older walls and trim usually need, how a two-family changes the logistics, what the federal lead rule says, and the questions worth putting to a painter before anything is opened.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Pre-War Walls Ask of a Watertown Painter',
      paragraphs: [
        'In a house from the early twentieth century, the walls are often plaster over lath. Plaster develops hairline cracks as the frame moves with the seasons, and old repairs show through new paint as faint ridges if they were never feathered out. Good prep is slower than the painting itself: scraping loose paint, setting cracks, skim-coating the rough patches and priming the repaired spots so they do not flash through the finish.',
        'Woodwork is the other half of the story. Window casings, baseboards and picture rails in older Watertown homes carry many coats, and every extra coat softens the original profile. Heavy buildup can be sanded back to a clean edge, or in bad cases the surface needs to be stripped before it will take new paint cleanly. Either way, the choice should be made on the trim in front of you, not on a flat per-room assumption.',
        'Radiators, built-in cabinets and old doors are worth a conversation too. Painted-shut windows and sticky sashes are common, and a painter who frees them during the job saves you a separate repair visit.',
      ],
    },
    {
      kind: 'permit',
      heading: 'The Lead Rule Behind Every Scraper in a Pre-1978 Unit',
      intro:
        'With so much Watertown housing built long before 1978, the federal lead rule matters on ordinary repaint jobs. This is what EPA’s own page says.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'Painting a Two-Family Without Disrupting the Other Floor',
      intro: 'A two-family is one building with two sets of routines. A sensible sequence respects both.',
      steps: [
        {
          title: 'Agree on the shared spaces first',
          desc: 'Decide who owns the front hall, the back stair and the basement door, and how long each will be blocked. Neighbors upstairs should hear about it before the drop cloths go down.',
        },
        {
          title: 'Protect the route, not just the room',
          desc: 'Floor covering runs from the entry to the work area, because the path is where paint gets tracked. Ask how stairs and landings will be covered.',
        },
        {
          title: 'Work in a fixed room order',
          desc: 'Ceilings first, then walls, then trim and doors. That order keeps drips off finished surfaces and gives each coat time to cure before the next.',
        },
        {
          title: 'Ventilate with the building in mind',
          desc: 'Open windows help, but fumes can travel through a shared stairwell. Low-odor products and a closed door at the landing keep the other unit comfortable.',
        },
        {
          title: 'Walk the finish in daylight',
          desc: 'Check ceilings and trim with light coming across them from a window. That is when missed patches and thin spots show.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problem Spots in Older Watertown Interiors',
      intro: 'These come up again and again in houses of this age and layout.',
      items: [
        {
          title: 'Bathroom ceilings in converted attics',
          text: 'A bath tucked under a roof slope collects steam and peeling paint in the same corner every winter. Fix the fan or vent first, then use a mildew-resistant primer and a finish meant for wet rooms.',
        },
        {
          title: 'Stair halls with long drops',
          text: 'Walls that run from the first floor to a second-floor ceiling need staging or an extension setup. It is the reason a hall costs more per square foot than a bedroom.',
        },
        {
          title: 'Old water stains that bleed through',
          text: 'A brown ring returns through latex unless it is sealed with a stain-blocking primer after the leak is repaired. Painting over a live leak only hides it for a season.',
        },
        {
          title: 'Cast-iron radiators and their pipes',
          text: 'Radiators are painted with heat-rated products and only when cool. Flaking radiator paint is a common first sign that the whole room needs prep.',
        },
        {
          title: 'Rental turnovers on a deadline',
          text: 'A unit between tenants needs scuff-resistant, washable paint and a tight schedule, which affects both product choice and how work is sequenced.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Finishes by Room in an Older House',
      intro: 'Sheen decides how well a wall hides flaws and how well it survives scrubbing.',
      columns: ['Surface', 'Usual sheen', 'Why it fits', 'Watch out for'],
      rows: [
        ['Plaster ceilings', 'Flat', 'Hides ripples and old patches better than any shinier option.', 'Touch-ups can flash if the same batch is not used.'],
        ['Living room and bedroom walls', 'Matte or eggshell', 'Soft look with enough durability for normal wear.', 'Glossier sheens highlight every plaster wave.'],
        ['Kitchen and bath walls', 'Satin', 'Wipes clean after cooking and showers.', 'Needs a clean, de-glossed surface to bond.'],
        ['Trim, doors, casings', 'Semi-gloss', 'Stands up to hands, shoes and cleaning.', 'Shows brush marks and sanding flaws if prep was rushed.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Painter Visiting Your Watertown Unit',
      items: [
        'Does the firm hold EPA lead-safe certification, and can you see the paperwork before work starts?',
        'How will the shared stair hall and entry be covered and kept open for the other household?',
        'What will be done about cracks, peeling spots and old stains before primer goes on?',
        'Is trim being sanded, scraped or stripped, and why for each room?',
        'Which rooms get a stain-blocking or mildew-resistant primer?',
        'How many coats are planned on walls versus ceilings?',
        'Who moves furniture, and who handles the clean-up at the end?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Condos, Rentals and Occupied Homes Near Watertown Square',
      paragraphs: [
        'Around Watertown Square and the neighborhoods that surround it, many homes are two-family or larger, so a lot of painting is done in someone else’s home or between occupants. Condo associations may set rules on work hours, elevator use and what can go down a drain. Get those details in writing before a start date is set.',
        'For rentals, the choice of paint is partly economic: a durable satin or eggshell that scrubs clean often outlasts a flat that marks up with the first move-out. Neutral colors also make later touch-ups easier because the next unit’s walls usually match.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Watertown house probably have lead paint?',
      a: 'If it was built before 1978, it may. EPA says any painting project in a pre-1978 building with lead-based paint can create dangerous lead dust, and a good share of Watertown’s housing predates 1939. A lead test kit or inspection is the way to know for sure; until then, treat scraping and sanding as if lead could be present.',
    },
    {
      q: 'Can I paint the inside of my own two-family myself if I rent the other floor?',
      a: 'EPA’s page says the RRP Rule generally does not cover owners working on their own home, but it does apply if you rent all or part of it. Because a rented unit changes the rule, anyone with a tenant should read the EPA page and check with the state program before starting.',
    },
    {
      q: 'Is it better to patch old plaster cracks or skim-coat the whole wall?',
      a: 'Hairline cracks usually get patched and primed. A wall covered in cracks, old wallpaper residue or rough previous repairs is often better skim-coated so the surface is even. A painter should show you the wall condition and explain which route fits.',
    },
    {
      q: 'How do I keep paint fumes out of the neighbor’s apartment upstairs?',
      a: 'Use low-odor products, open windows in the room being painted, close the door to the shared landing and avoid starting late in the day. Warn the other household beforehand; most complaints come from surprise rather than from the smell.',
    },
    {
      q: 'Why do my freshly painted bathroom walls peel after a few months?',
      a: 'Usually moisture or a glossy previous coat that was never scuffed. Check that the fan vents outdoors, clean off soap film, sand the old sheen and use a primer and finish rated for damp rooms.',
    },
    {
      q: 'What color goes well in a narrow Watertown stair hall with little light?',
      a: 'Warm light neutrals with a slight yellow or gray undertone read bright without feeling cold. Test a sample on two walls and look at it morning and evening before committing, since hall light changes a lot through the day.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Watertown houses',
      href: '/watertown/exterior-painting',
      note: 'The outside of the same older, tightly spaced homes, including shaded walls and ladder access.',
    },
    {
      label: 'Cabinet refinishing in Watertown',
      href: '/watertown/cabinet-refinishing',
      note: 'Kitchens in two-family flats often need cabinet work alongside the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'More background on pre-1978 paint and safe prep.',
    },
    {
      label: 'Interior painting in neighboring Cambridge',
      href: '/cambridge/interior-painting',
      note: 'Similar multi-family housing a short distance east.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'watertown/exterior-painting',
  title: 'Exterior Painting in Watertown, MA: Tight Lots',
  description:
    'Exterior painting for Watertown MA homes on narrow lots: clapboard, shingles, porches, shaded walls near the Charles River and the Mt. Auburn district.',
  h1: 'Exterior Painting for Watertown’s Close-Set Houses',
  lede:
    'Clapboard, shingle, porch and trim repainting for Watertown homes where neighbors are an arm’s length away and the weather does the rest.',
  intro: [
    'Look down almost any residential street in Watertown and the first thing you notice is how little space there is between houses. Two-families and three-families sit close to the sidewalk and close to each other, with narrow side yards that hold a driveway, a fence or a row of bins. That layout changes an exterior paint job in practical ways: where a ladder can stand, how far overspray can travel, which wall never sees the sun and which side gets rain driven straight at it.',
    'The Charles River runs through the city, and houses near it deal with more damp and shade than houses on open ridges. Add New England freeze-thaw and salted streets, and paint on the lower courses and the porch takes the worst of it. This page walks through what to look for on a Watertown exterior, what a preservation-area address may involve, and when in the year the work tends to go well.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Watertown Exterior Paint Fails First',
      intro: 'Not every wall ages the same. These are the spots we would check on a walk around your house.',
      items: [
        {
          title: 'The north wall between two houses',
          text: 'A wall in a narrow gap between neighbors may get almost no direct sun. It stays damp, grows mildew and holds moisture behind the paint, so peeling shows up here years before the south side.',
        },
        {
          title: 'Porch posts and the first stair tread',
          text: 'Front porches on older Watertown houses take rain and foot traffic. Column bases and stair risers rot from the bottom, and new paint over soft wood fails fast.',
        },
        {
          title: 'Sills that hold standing water',
          text: 'Water sits on horizontal surfaces. Open joints at the sill let it into the frame, where it lifts paint from the inside.',
        },
        {
          title: 'Trim at the roofline and gutters',
          text: 'Overflowing or leaking gutters wet the fascia and the top of the siding. Repainting without fixing the gutter is paying twice for the same problem.',
        },
        {
          title: 'Shingle and clapboard butt edges',
          text: 'The bottom edge of each board takes the most abuse. Paint cracks along the line and curls outward when water has been wicking up.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting a Painter Onto a Lot With No Side Yard',
      intro: 'Tight lots are a planning problem before they are a painting problem.',
      steps: [
        {
          title: 'Measure the gap, then plan the ladder',
          desc: 'If the space to the neighbor is narrow, extension ladders and staging need a stable footing. Ask how the crew will reach the second-floor side wall.',
        },
        {
          title: 'Talk to the neighbor first',
          desc: 'Work along a shared lot line often means shifting a car, moving a fence panel or setting a ladder on their side. A word in advance avoids a stalled day.',
        },
        {
          title: 'Mask what overspray can reach',
          desc: 'Cars, windows and shrubs close to the wall need cover. Brush and roll is often the sensible method when houses are this near.',
        },
        {
          title: 'Wash, scrape and spot-prime',
          desc: 'Mildew is washed off, loose paint scraped, bare wood primed and open seams caulked before finish coats. In pre-1978 houses, lead-safe containment goes down before the scraping begins.',
        },
        {
          title: 'Two finish coats, with cure time between',
          desc: 'On older siding, two coats over properly prepared surfaces last longer than one heavy coat. Ask what the dry time is between them.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Historic District Review Near Mt. Auburn Street',
      intro:
        'Most Watertown streets are not in a local historic district, but one is, and the City’s own page is the place to check an address.',
      permit: HISTORIC_HDC,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Watertown Houses, and How Each Takes Paint',
      intro: 'Older houses mix materials, and a single house can have three of them.',
      columns: ['Siding', 'Typical prep', 'What to expect', 'Common trouble'],
      rows: [
        ['Wood clapboard', 'Scrape, sand, spot-prime, caulk seams', 'Lasts many years when kept sealed at joints and bottom edges.', 'Peeling at the butt edge and below windows.'],
        ['Wood shingles', 'Wash, brush off loose paint, prime bare patches', 'Textured surface uses more paint than flat boards.', 'Curling and moss in shaded areas.'],
        ['Aluminum or vinyl over old wood', 'Wash with a mild cleaner', 'Vinyl is not usually painted; aluminum can be, with proper primer.', 'Chalking and faded color on south and west walls.'],
        ['Brick and masonry trim', 'Repoint if needed, clean, use breathable coating if painted', 'Sealing damp brick with the wrong coating traps water.', 'Spalling and efflorescence at the base.'],
        ['Wood trim and porch parts', 'Replace soft sections, prime all cut ends', 'Needs the most frequent repainting of any part of the house.', 'Rot hidden under old coats.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Year for a Watertown Exterior',
      intro: 'Exterior paint wants dry surfaces and mild temperatures.',
      items: [
        {
          title: 'Once Watertown walls dry out',
          text: 'Good for inspection and prep once walls dry out. Cold, wet April mornings can delay work; surfaces and air temperature both need to be within the paint maker’s range.',
        },
        {
          title: 'First warm weeks',
          text: 'Often the easiest window, with long days and stable weather. Plan around humidity near the river, which can slow drying.',
        },
        {
          title: 'Dry September stretches',
          text: 'Cooler nights and dry spells suit finish coats. Dew can settle on surfaces overnight, so a morning start usually waits until it burns off.',
        },
        {
          title: 'Cold-month planning',
          text: 'Not a season for exterior repainting. Use it to plan, choose colors and schedule spring work.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Approve an Exterior Estimate in Watertown',
      items: [
        'Does the estimate say which boards, sills and porch parts will be replaced versus painted over?',
        'Is lead-safe work planned if the house was built before 1978?',
        'Will gutters, downspouts and flashing be checked, since water is what ruins paint?',
        'How will the crew reach upper walls on a lot with no side yard?',
        'What primer is planned for bare wood and for aluminum or masonry areas?',
        'Is your address on or near the Mt. Auburn Street Historic District, and has anyone checked with the City?',
        'How many finish coats, and what weather conditions will pause the job?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Color and Context: Matching a Watertown Streetscape',
      paragraphs: [
        'On a street of close neighbors, color choices are seen by everyone. A bold shade on a three-family can look different next to a similarly sized house with softer tones. It helps to look at the street from the sidewalk, test large samples on the wall itself, and look at them in morning and late-afternoon light.',
        'Trim color matters as much as body color on older houses with decorative brackets and porch details. A contrasting trim shade can bring out features that years of single-color paint had flattened.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Watertown house need exterior repainting?',
      a: 'It depends on exposure, the previous prep and the product. Shaded, damp walls near the river or between close houses usually show wear sooner than sunny ones. Rather than counting years, look for chalking, cracked caulk, peeling at the bottom edges and open joints.',
    },
    {
      q: 'Is my house inside the Mt. Auburn Street Historic District?',
      a: 'The City’s Historic Preservation page says the Historic District Commission reviews work on structures in that district and links to a district map and property list. Check the map for your address and ask the City’s preservation office if unsure.',
    },
    {
      q: 'Do I need to tell the Historical Commission before painting an old house?',
      a: 'The Commission’s page describes a Demolition Delay Ordinance for buildings 50 years old or more. A repaint is not demolition, but if a bigger renovation is planned in the same project, it is worth asking the City whether any step is triggered.',
    },
    {
      q: 'Is it okay to paint over the vinyl panels on my Watertown two-family?',
      a: 'Painting vinyl is generally not recommended because dark colors can cause warping, and paint makers set limits. Aluminum siding can usually be painted with the right primer. Ask the painter what they have seen last on similar siding.',
    },
    {
      q: 'My neighbor’s house is five feet away. Who is responsible for protecting their property?',
      a: 'Painters should mask or cover anything near the work area and avoid overspray, but it is wise to tell the neighbor and agree on access. If a ladder must stand on their lot, get permission first.',
    },
    {
      q: 'Why does paint peel only on the north side of my house?',
      a: 'North walls stay damp longer. Moisture can come through the wall from inside or from rain that never dries, and paint loses grip. Wash mildew, fix moisture sources and use a high-quality primer on bare spots.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Watertown',
      href: '/watertown/interior-painting',
      note: 'The inside of the same houses: plaster, stair halls and lead-safe prep.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How product choice holds up to freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Cambridge',
      href: '/cambridge/exterior-painting',
      note: 'Dense multi-family streets a short distance east.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your house and lot.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'watertown/cabinet-refinishing',
  title: 'Cabinet Refinishing in Watertown, MA Kitchens',
  description:
    'Cabinet refinishing for Watertown MA kitchens: old two-family flats, galley layouts, oak and painted boxes, and when refinishing beats replacing them.',
  h1: 'Kitchen Cabinet Refinishing in Watertown, Massachusetts',
  lede:
    'Painted and refinished cabinets for the compact kitchens in Watertown’s two-families, condos and updated older houses.',
  intro: [
    'Kitchens in Watertown are often smaller than the ones in newer suburbs. A two-family flat may have a galley or an L-shaped room with one window, a radiator, and cabinets installed decades ago and painted over more than once. Because the housing stock is old, with about 45% of homes published as built before 1939, the cabinets tend to be a mix: original wooden boxes in older flats, oak from a 1980s or 1990s remodel, and newer laminate or thermofoil in updated units.',
    'Refinishing means keeping the existing boxes and doors, repairing and preparing them, and applying a durable finish. This page explains which Watertown kitchens are good candidates, what the process involves and what to ask before agreeing to a job.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Which Watertown Kitchens Are Worth Refinishing',
      paragraphs: [
        'The best candidates have solid boxes and a layout that still works. In a compact flat kitchen, moving the sink or stove can mean opening walls and floors, so keeping the layout and updating the surfaces is often the more practical path. If the boxes are sagging, water-damaged or built from crumbling particleboard, refinishing will not fix the structure.',
        'Solid wood doors with a visible grain can be painted or re-stained. Raised-panel doors with deep grooves take more prep. Doors with peeling thermofoil cannot be refinished well and are usually replaced while the boxes are kept.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Three Paths for a Small Kitchen',
      intro: 'The right choice depends on box condition, budget and how much the layout bothers you.',
      columns: ['Option', 'What changes', 'Best when', 'Limit'],
      rows: [
        ['Refinish (paint or stain)', 'Existing doors, drawer fronts and boxes get a new finish', 'Boxes are sound and you like the layout', 'Cannot change door style or fix poor construction'],
        ['Reface', 'New doors and veneer over existing boxes', 'You want a new door style but not a new layout', 'Relies on the old boxes being straight and clean'],
        ['Replace', 'Everything removed and rebuilt', 'Layout is wrong or boxes are failing', 'Longest disruption, especially in a shared building'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Refinishing Involves, From Doors Off to Doors On',
      intro: 'This is the usual order for a quality spray or brush finish.',
      steps: [
        {
          title: 'Number and remove doors and hardware',
          desc: 'Every door and drawer front is labeled so it returns to the same opening. Hinges and pulls come off and are either cleaned or replaced.',
        },
        {
          title: 'Degrease and strip the kitchen film',
          desc: 'Years of cooking residue sit on cabinet faces, especially around the stove. Paint will not hold to it, so a strong degreaser comes first.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dents, old hardware holes and loose joints are repaired. Glossy surfaces are sanded so the primer can grip.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'On old oil-painted or varnished wood, a bonding primer is the step that prevents peeling later.',
        },
        {
          title: 'Apply finish coats with cure time',
          desc: 'Thin coats with light sanding between them give a smoother result than one heavy coat. Ask how long the finish needs before doors are rehung and used hard.',
        },
        {
          title: 'Rehang, adjust and touch up',
          desc: 'Doors are leveled, soft-close hardware adjusted and any marks touched up.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Problems Common in Older Flats and Condos',
      items: [
        {
          title: 'Many layers of old paint',
          text: 'Cabinets painted several times lose their door profiles and have thick buildup in corners. In a pre-1978 building, that older paint may contain lead, so sanding calls for lead-safe methods.',
        },
        {
          title: 'Greasy film near the stove',
          text: 'A kitchen that has been cooked in for decades has a sticky film on the upper cabinets. If that is skipped, any finish will fail there first.',
        },
        {
          title: 'Warped doors from radiator heat',
          text: 'Doors beside a radiator or over a dishwasher dry out and warp. Light warping can be corrected; severe warping means new doors.',
        },
        {
          title: 'Worn edges around pulls and handles',
          text: 'Wear at hands’ height shows first. A hard-wearing finish and well-placed bumpers help the new surface last.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When the Cabinets Are Pre-1978 and the Unit Is a Rental',
      intro:
        'Sanding old cabinet paint creates dust. If any part of the building is rented, EPA’s rule changes who is covered.',
      permit: EPA_RRP_RENTAL,
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Cabinet Work Starts in Your Watertown Kitchen',
      items: [
        'Are doors removed and finished off site or in a controlled space, and how long are they gone?',
        'What primer and finish system is used, and is it rated for kitchen cabinets?',
        'How are the boxes protected from dust while doors are sprayed or sanded?',
        'Will lead-safe work practices be used if the house or building predates 1978?',
        'What is the plan for the shared kitchen or for cooking while doors are off?',
        'Are hinges and pulls replaced or reused, and who supplies them?',
        'How should the finish be cleaned in the first weeks?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Job Around Watertown Weather and Kitchen Use',
      items: [
        {
          title: 'Sticky July and August stretches',
          text: 'High humidity slows curing and can leave a tacky finish. Open windows and a fan help, and the painter may need extra time between coats.',
        },
        {
          title: 'Weeks the flat radiators run',
          text: 'Dry indoor air from radiators speeds drying but can make wood move. A steady room temperature helps the finish cure evenly.',
        },
        {
          title: 'Ahead of Thanksgiving cooking',
          text: 'Kitchens are busiest in the fall. Finishing before then avoids a freshly painted surface meeting a crowd.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painted cabinets in a Watertown two-family flat be refinished without removing the old paint?',
      a: 'Often yes, as long as the old paint is sound. Surfaces are degreased, sanded and primed with a bonding primer. If the old paint is peeling or very thick, it may need stripping first.',
    },
    {
      q: 'How long do refinished cabinets last?',
      a: 'It depends on prep, product and use. A well-prepared cabinet with a hard-wearing finish can look good for many years, while a rushed job may chip near the handles within a few months.',
    },
    {
      q: 'Is it cheaper to refinish or replace kitchen cabinets?',
      a: 'Refinishing usually costs less than replacement when the boxes are in good shape, but the answer varies by kitchen. Ask for both options in writing and compare what you keep and what changes.',
    },
    {
      q: 'Can my narrow galley kitchen use a lighter color without feeling cold?',
      a: 'Soft whites and warm light grays reflect light in a small room. Test a door sample next to your counters and floor, since undertones can clash with older laminate or tile.',
    },
    {
      q: 'Do I need to move out of my kitchen while cabinets are refinished?',
      a: 'You will not be able to use the cabinets while doors are off, and spraying creates fumes. Many households set up a temporary cooking area and plan meals for those days.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Watertown',
      href: '/watertown/interior-painting',
      note: 'Walls, ceilings and trim around the new cabinet finish.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'Compact urban kitchens next door.',
    },
    {
      label: 'Cabinet refinishing in Framingham',
      href: '/framingham/cabinet-refinishing',
      note: 'A different housing mix, with larger postwar kitchens.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'watertown/commercial-painting',
  title: 'Commercial Painting in Watertown, MA: Occupied Spaces',
  description:
    'Commercial painting in Watertown MA: storefronts, offices, mixed-use buildings and retail along Arsenal Street, scheduled around tenants and customers.',
  h1: 'Commercial Painting for Watertown Businesses and Buildings',
  lede:
    'Storefronts, offices, shared hallways and mixed-use buildings painted around tenants, customers and opening hours.',
  intro: [
    'Watertown’s commercial map is varied. Watertown Square is a traditional center with shops and services, Arsenal Street has seen development pressure with new projects built or proposed along it, and Mt. Auburn Street carries a mix of storefronts and offices. Many buildings in town are older and have apartments above ground-floor businesses, which means a commercial paint job can easily touch residential space too.',
    'The Watertown Arsenal produced military armaments from 1816 through World War II, and the city’s industrial past still shows in older brick buildings. This page is for owners, property managers and tenants deciding how to repaint a space without shutting down the business, and it explains what to ask before work starts.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting a Working Storefront Without Losing a Day of Sales',
      intro: 'A sequence that keeps the doors open where possible.',
      steps: [
        {
          title: 'Walk the space at the busiest hour',
          desc: 'See where customers stand, where deliveries arrive and where staff work. That shows what must stay clear.',
        },
        {
          title: 'Split the space into zones',
          desc: 'Painting one section at a time lets the rest keep operating. Zone boundaries should follow natural breaks such as counters or hallways.',
        },
        {
          title: 'Schedule noisy and smelly work for off-hours',
          desc: 'Sanding and oil-based or high-odor coatings belong before opening or after closing. Low-odor products suit daytime work.',
        },
        {
          title: 'Protect fixtures, stock and floors',
          desc: 'Shelving, counters and inventory are covered or moved. Floor covering should handle foot traffic if customers cross it.',
        },
        {
          title: 'Hand back clean each day',
          desc: 'Tools stored, wet-paint signs placed and the area swept so the space is presentable at opening.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Watertown Square, Mt. Auburn Street and Arsenal Street Are Different Jobs',
      paragraphs: [
        'Older storefront blocks around Watertown Square often have trim, cornices and signage frames on brick or wood fronts. Those jobs involve ladders or lifts on a sidewalk, which can mean coordinating with the City and neighboring tenants. Exterior color can affect how a shop reads from the street.',
        'Arsenal Street is a corridor where the City’s own design guidelines note that development pressure produced a number of projects built or proposed. Larger buildings there have wide hallways, open ceilings and big wall areas, so work is more about scale, access equipment and schedule than about fine detail.',
        'Along Mt. Auburn Street, a stretch of which sits in the City’s historic district, check the Historic District Commission’s role before choosing exterior changes. The City’s page covers that district, and a property manager should confirm status before any change.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Commercial Space Type',
      intro: 'Product and sheen follow wear, cleaning and customer exposure.',
      columns: ['Space', 'Typical finish', 'Why', 'Consider'],
      rows: [
        ['Office walls', 'Eggshell or matte, low-odor', 'Looks good under artificial light and does not disturb workers.', 'Scuff resistance near desks and doors'],
        ['Restaurant and cafe walls', 'Satin or scrubbable semi-gloss', 'Handles grease and cleaning.', 'Moisture and grease near kitchens'],
        ['Retail sales floor', 'Matte on walls, durable semi-gloss on trim', 'Keeps attention on product.', 'Color that suits the brand under store lighting'],
        ['Shared hallways and stairs', 'Washable satin', 'High-touch surfaces need frequent cleaning.', 'Tenants and residents using the space during work'],
        ['Metal doors and rails', 'Direct-to-metal or primed enamel', 'Resists rust and wear.', 'Prep on rusty or glossy surfaces'],
      ],
    },
    {
      kind: 'permit',
      heading: 'When a Commercial Building Has Apartments Above',
      intro:
        'Many older buildings in town mix ground-floor businesses with housing upstairs. EPA’s lead rule is written around housing, so mixed-use buildings need a closer look.',
      permit: EPA_RRP_COMMERCIAL,
    },
    {
      kind: 'cards',
      heading: 'Scheduling Problems Specific to Occupied Watertown Buildings',
      items: [
        {
          title: 'Shared stairs and hallways',
          text: 'In mixed-use blocks the stair serves both customers and tenants. Work there needs signage, clean paths and clear egress at all times.',
        },
        {
          title: 'Deliveries at the curb',
          text: 'Small streets and tight curbs leave little room for a painter’s van and a delivery truck. Agree on timing and parking early.',
        },
        {
          title: 'Landlord and tenant approvals',
          text: 'Tenants often need landlord sign-off on color, and landlords may require insured contractors. Get approvals in writing before work starts.',
        },
        {
          title: 'Weather and exterior deadlines',
          text: 'Storefront exteriors depend on dry spells, so a delayed start can push work past a planned reopening or sale.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Watertown Property Manager Should Ask Before Hiring',
      items: [
        'Can work be broken into zones so the business or tenants stay open?',
        'Which hours are used for noisy or odorous work?',
        'How will egress, stairs and accessibility routes stay clear?',
        'If apartments are part of the building, how is lead-safe work handled?',
        'What is the plan for ladders, lifts or staging on a sidewalk?',
        'Who coordinates access with neighboring tenants?',
        'How is the schedule affected by weather for exterior work?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning Commercial Painting Around the Watertown Year',
      items: [
        {
          title: 'Slow retail weeks',
          text: 'January and February often suit interior work in shops, when foot traffic is lighter.',
        },
        {
          title: 'Spring exterior window',
          text: 'Once walls dry, storefront exteriors and signage frames can be painted before summer customers arrive.',
        },
        {
          title: 'Summer and fall',
          text: 'Exterior work continues in dry weeks, while offices may schedule interior work around vacations.',
        },
        {
          title: 'Year-end closings',
          text: 'Many offices want work done before year-end. Book earlier, since schedules fill.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Watertown restaurant stay open while the dining room is painted?',
      a: 'Sometimes, if work is split into zones and done in low-odor products. Many owners choose a closed day or an overnight schedule for the main dining area and keep prep areas operating.',
    },
    {
      q: 'Do commercial painters need lead certification in a mixed-use building?',
      a: 'EPA’s rule applies to housing and child-occupied facilities built before 1978. If a building has apartments, work that disturbs paint in those parts can fall under it. Ask the contractor which areas count.',
    },
    {
      q: 'How do I paint a storefront facade near Watertown Square without blocking the sidewalk?',
      a: 'Painters can use lifts or staging with a protected pedestrian path and cones. Check with the City about sidewalk use and plan work for lower-traffic hours.',
    },
    {
      q: 'What is the best finish for an office hallway with heavy traffic?',
      a: 'A washable satin or eggshell tends to hold up to scuffs and cleaning. Ask for a sample on the wall to compare sheen under your own lighting.',
    },
    {
      q: 'Does a landlord or tenant decide the paint color in a rented Watertown storefront?',
      a: 'It depends on the lease. Many leases require landlord approval for exterior or structural color changes. Read the lease and get approval in writing before ordering paint.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for occupied spaces.',
    },
    {
      label: 'Exterior painting in Watertown',
      href: '/watertown/exterior-painting',
      note: 'Siding, trim and weather issues on older buildings.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'A larger commercial market next door.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your building and schedule needs.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const watertownHub: LocalPage = {
  key: 'watertown',
  title: 'Painting Contractor in Watertown, MA',
  description:
    'Painting in Watertown MA: interior, exterior, cabinets and commercial work for older two-families, condos and storefronts. Request a free online estimate.',
  h1: 'Painting in Watertown, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting, written around Watertown’s old housing, tight lots and mixed-use streets.',
  intro: [
    'Watertown is a dense, older city on the Charles River. Neighborhood data points to roughly 45% of homes built before 1939 and about 41% of housing units in duplexes or small apartment buildings. People here live in two-families, three-families, condos and mixed-use blocks, and a painting project almost always involves close neighbors, shared stairs or a building with more than one household.',
    'This page is the overview. It explains what is distinctive about painting in Watertown, then points you to the four services, each written for a different side of the same city.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A City of Close Neighbors and Old Paint',
      paragraphs: [
        'Watertown grew along the river, with the Arsenal producing military armaments from 1816 through World War II and housing growing around it. The result is a city where the houses are close together, the lots are narrow and many buildings carry many coats of paint. That affects almost every decision: how a ladder is placed, how overspray is kept off a neighbor’s car and how lead-safe practices are planned.',
        'Neighborhoods such as Watertown Square, East Watertown, Coolidge Square, Bemis and the West End each have their own feel. Watertown Square has many two-family homes, while East Watertown is described as the highest-value area for detached houses. A painter should look at your block, not just your address.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Kinds of Painting Work Watertown Calls For',
      intro: 'Each has its own page with details for this city.',
      items: [
        {
          title: 'Inside two-families and condos',
          text: 'Plaster walls, stair halls, old trim and rental turnovers. See the interior painting page for prep and lead-aware practices.',
        },
        {
          title: 'Outside on narrow lots',
          text: 'Clapboard, shingles, porches and shaded walls. The exterior page covers siding, ladders and the historic district question.',
        },
        {
          title: 'Cabinets in compact flats',
          text: 'Compact flat kitchens with older boxes. The cabinet page compares refinishing, refacing and replacing.',
        },
        {
          title: 'Shops, offices and mixed blocks',
          text: 'Occupied spaces and mixed-use buildings. The commercial page covers scheduling and building types.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule Worth Knowing Before Any Repaint',
      intro: 'Given how old much of the housing is, EPA’s lead rule is the most useful thing to understand first.',
      permit: EPA_RRP_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Starting a Painting Project in Watertown: A Short List',
      items: [
        'Find out the age of the building; pre-1978 changes how prep should be done.',
        'Check whether your address is near the Mt. Auburn Street Historic District on the City’s page.',
        'Talk to neighbors about ladders, access and parking.',
        'Decide whether it is one unit or the whole building, and plan shared spaces.',
        'Ask each painter for a written scope covering prep, primer and coats.',
        'Ask whether any shared stairs, porches or hallways will be blocked, and for how long.',
        'Find out if the work involves a rented unit, since that changes which lead rules apply.',
        'Use the online form to request a free estimate and describe the building.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Watertown Estimate Becomes a Finished Job',
      steps: [
        {
          title: 'Describe the building and the rooms or walls',
          desc: 'Say what type of building it is, roughly how old, and what you want painted.',
        },
        {
          title: 'Review the written scope',
          desc: 'Look for prep details, products, coats and what is excluded.',
        },
        {
          title: 'Settle access and neighbors',
          desc: 'Parking, ladders, shared halls and tenants are agreed before the start.',
        },
        {
          title: 'Walk the finished work',
          desc: 'Check the surfaces in daylight and list any touch-ups.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Each Kind of Work Fits the Watertown Calendar',
      items: [
        {
          title: 'Cold months at the river',
          text: 'Interior work, cabinet projects and planning for spring exterior jobs.',
        },
        {
          title: 'Thaw and early prep',
          text: 'Exterior inspections and early starts once walls are dry.',
        },
        {
          title: 'Long dry stretches',
          text: 'The main exterior season, with attention to humidity near the river.',
        },
        {
          title: 'Before the first frost',
          text: 'Finish exterior work before cold nights and prepare rental units for turnover.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting are available for Watertown properties?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page on this site with details for Watertown’s housing and business districts.',
    },
    {
      q: 'How do I request an estimate for a Watertown home?',
      a: 'Use the free estimate form on the site. Describe the type of building, its approximate age and the work you want, and add anything about shared spaces or access.',
    },
    {
      q: 'Is Watertown an older city in terms of housing?',
      a: 'Published neighborhood data says roughly 45% of homes were built before 1939. That is why lead-safe prep, plaster repair and many layers of old paint come up so often.',
    },
    {
      q: 'Does the city have a historic district that affects exterior work?',
      a: 'The City’s Historic Preservation page names the Mt. Auburn Street Historic District, established in 2002, where the Historic District Commission reviews permits for work on structures. Check the district map for your address.',
    },
    {
      q: 'Can one painter handle both my apartment interior and my storefront downstairs?',
      a: 'Often yes, when scheduling and scope are written clearly. Ask for separate scopes for the residential and commercial parts, especially for lead-safe work in housing.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Watertown',
      href: '/watertown/interior-painting',
      note: 'Plaster, stair halls and two-family logistics.',
    },
    {
      label: 'Exterior painting in Watertown',
      href: '/watertown/exterior-painting',
      note: 'Siding, porches and tight lots.',
    },
    {
      label: 'Cabinet refinishing in Watertown',
      href: '/watertown/cabinet-refinishing',
      note: 'Compact kitchens and older boxes.',
    },
    {
      label: 'Commercial painting in Watertown',
      href: '/watertown/commercial-painting',
      note: 'Storefronts, offices and mixed-use buildings.',
    },
    {
      label: 'Painting in Cambridge',
      href: '/cambridge',
      note: 'The neighboring city to the east.',
    },
  ],
};

export const watertownPages: LocalPage[] = [interior, exterior, cabinets, commercial];
