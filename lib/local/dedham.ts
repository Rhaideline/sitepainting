import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * DEDHAM, MA — research sheet.
 *
 * Sources consulted: Wikipedia "Dedham, Massachusetts" (ZIP 02026; county seat of
 * Norfolk County; settled 1635, incorporated 1636; 10.5 sq mi of land; borders Needham,
 * Westwood, Boston and Canton; Mother Brook dug in 1639 linking the Charles and
 * Neponset rivers; Fairbanks House dated to 1637; Endicott Estate on the National
 * Register; Norfolk County Courthouse, site of the 1921 Sacco and Vanzetti trial;
 * neighborhoods including Oakdale, Riverdale, East Dedham, Greenlodge; Legacy Place
 * and the Dedham Mall as retail centers; MBTA Franklin/Foxboro line stops at Endicott
 * and Dedham Corporate Center) and the EPA Renovation, Repair and Painting program
 * page (opened). The town website refused automated access (403), so no local
 * historic-district rule is listed as a verified permit; pages tell owners to confirm
 * their address with the town. No housing-age percentages could be verified, so none are given.
 */

const EPA_INT: PermitFact = {
  authority: 'EPA Renovation, Repair and Painting Rule (indoor repaint of older homes)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'A painter who is paid to disturb painted surfaces in a home built before 1978 has to be certified, and the crew has to be trained in lead-safe work practices.',
    'EPA’s page states that about three-quarters of American homes built before 1978 still hold some lead-based paint.',
    'The rule generally does not reach a homeowner doing the work in their own pre-1978 house, but it does apply to rentals, home childcare and houses bought, renovated and resold.',
    'Massachusetts is one of the states EPA lists as running its own authorized program, so ask any painter you hire how they meet the state’s version.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'EPA Renovation, Repair and Painting Rule (outdoor scraping and prep)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'EPA says any renovation, repair or painting job in a pre-1978 building with lead-based paint can easily create dangerous lead dust, and sanding or scraping siding and trim is exactly that kind of job.',
    'Federal law bans lead-based paint in homes only from 1978 forward, so a Dedham house with decades of old coats on its clapboards falls inside the rule.',
    'Firms doing paid work on such homes must be certified, and that covers sole proprietorships as well as larger companies.',
    'EPA recommends that owners who hire out the work choose a lead-safe certified contractor.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'EPA lead-safe painting program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'The agency requires certification for paid work that disturbs paint in housing and child-occupied buildings put up before 1978.',
    'Landlords and property managers who do such work on rentals are covered too, which matters on Dedham’s apartment streets.',
    'EPA recommends that homeowners hire a lead-safe certified contractor rather than assume the paint is harmless.',
  ],
};

const EPA_ANY: PermitFact = {
  authority: 'EPA lead-safe work rule, plain-language summary',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'Since 1978 lead-based paint has been banned for homes, so any Dedham house older than that may carry it under newer coats.',
    'A repaint that sands or scrapes such a house can release dust, which is why EPA wants paid crews trained and firms certified.',
    'Owners working on their own home are generally left out, yet rentals and flips are not.',
  ],
};

export const dedhamProfile: CityProfile = {
  slug: 'dedham',
  county: 'Norfolk County',
  zips: ['02026 (02027 for post office boxes)'],
  areas: ['Dedham Square', 'Oakdale', 'Riverdale', 'East Dedham', 'Greenlodge', 'Endicott'],
  housing:
    'Dedham was settled in 1635 and incorporated in 1636, which makes it one of the older inland towns in the state. The Fairbanks House on East Street is dated to 1637. That long history leaves a wide spread of housing: very old farmhouses, nineteenth-century village homes near Dedham Square and East Dedham, early twentieth-century streets in Oakdale and Riverdale, and postwar capes and ranches. No reliable breakdown by decade was found, so this sheet makes no percentage claims.',
  ground:
    'The town sits on the Charles River, which wraps Riverdale on several sides, and Mother Brook, dug in 1639, carries water from the Charles toward the Neponset through East Dedham. The town has roughly 10.5 square miles of land and about 0.19 square miles of water. Houses near river and brook land face more damp air, shade and slow-drying siding, which feeds mildew and peeling on north walls.',
  landmarks: [
    'Fairbanks House, East Street (oldest surviving timber-frame house in the United States)',
    'Norfolk County Courthouse, Dedham Square',
    'Endicott Estate (National Register of Historic Places)',
    'Mother Brook',
    'Charles River',
    'Legacy Place',
    'Dedham Mall',
  ],
  roads: ['High Street', 'East Street', 'Washington Street', 'Bridge Street'],
  permits: [EPA_INT, EPA_EXT],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'dedham/interior-painting',
  title: 'Interior Painting in Dedham, MA | Mass Painters Pro',
  description:
    'Interior painting for Dedham, MA homes: old village houses, Oakdale and Riverdale streets and postwar capes, with lead-safe prep when the age calls for it.',
  h1: 'Interior Painting for Dedham, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted around the house you actually own, from a square-fronted village home near Dedham Square to a postwar cape.',
  intro: [
    'Few Massachusetts towns span as many centuries of building as Dedham. It was settled in 1635, the Fairbanks House on East Street is dated to 1637, and the streets that grew up later around Dedham Square, East Dedham, Oakdale and Riverdale add their own decades. Open any hall closet in town and the paint tells you which era built the room: heavy oil enamel, plaster that moves, or drywall that went up fast.',
    'This page covers the inside work only. It explains how room age changes the prep, where lead-safe rules enter, what finishes suit which rooms, and what to ask before anyone opens a can. Exterior painting, cabinets and commercial jobs each have their own page, linked below.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Dedham Rooms and What They Ask For',
      intro: 'Age and layout decide the prep far more than square footage does.',
      items: [
        {
          title: 'Village-era parlors and stair halls',
          text: 'Houses around Dedham Square and East Dedham often have tall baseboards, picture rails and stair parts coated many times over. The work is mostly in the trim: cleaning, scuff-sanding and bonding primer so new paint does not chip off old gloss.',
        },
        {
          title: 'Early-century two-families',
          text: 'Streets in Oakdale and Riverdale include houses with separate upstairs and downstairs units. Matching sheen between floors, painting shared stairwells and scheduling around tenants are the real questions.',
        },
        {
          title: 'Postwar capes and ranches',
          text: 'Smaller rooms, low ceilings and plenty of doors. A repaint here is usually about fresh walls, a bright ceiling and replacing yellowed trim paint, with careful cutting around closet openings.',
        },
        {
          title: 'Additions and finished basements',
          text: 'Many older Dedham homes grew a family room or dormer over the years. Those walls often mix drywall, paneling and patched plaster, and each surface takes primer differently.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Old Plaster and Oil Trim Do to a Repaint',
      paragraphs: [
        'Plaster that has hung on lath since the nineteenth century develops hairline cracks along the lath lines. Painting over them hides the crack for a season. Pressing in mesh tape and a flexible compound lets the wall flex without the line coming back, which is worth asking about when you compare how two painters plan to handle a ceiling.',
        'Trim is the other trap. Glossy oil coats from earlier decades do not grab latex. A painter who skips scuffing and a bonding primer will see corners lift within a year. Cleaning off hand oils near door edges and kitchen grease near the stove matters just as much as the color you pick.',
        'Rooms close to the Charles River and Mother Brook can carry extra damp air in humid months. A bathroom without a working fan will grow mildew on any paint, so the fan, not the label on the can, is usually the first thing to fix.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting Rules for Pre-1978 Dedham Homes',
      intro:
        'With a town this old, a large share of homes predate 1978. Federal rules govern how paid painters handle paint in those houses.',
      permit: EPA_INT,
    },
    {
      kind: 'compare',
      heading: 'Which Sheen Goes Where in a Dedham House',
      intro: 'These are general guidelines, not brand claims. The same color reads differently under each.',
      columns: ['Surface', 'Sheen that usually fits', 'Trade-off'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks but marks easily if touched'],
        ['Living and dining walls', 'Eggshell or matte', 'Eggshell wipes cleaner; matte hides wall flaws better'],
        ['Hallways and stairwells', 'Satin', 'Handles scuffs but shows patch spots under raking light'],
        ['Doors, casings and baseboards', 'Semi-gloss', 'Durable, yet any dent shows, so prep has to be thorough'],
        ['Bathrooms and laundry', 'Moisture-resistant satin', 'Only works if the exhaust fan runs'],
      ],
    },
    {
      kind: 'steps',
      heading: 'A Room From Walkthrough to Touch-Up',
      steps: [
        { title: 'Walk it with a list', desc: 'Point out cracks, stains, dents and doors that stick. A good estimate follows a walkthrough, not a guess at square footage.' },
        { title: 'Test what is already there', desc: 'In an older room we check how the existing coats behave before choosing a primer, and ask whether the age triggers lead-safe handling.' },
        { title: 'Cover and clean', desc: 'Furniture is moved or covered, floors masked, outlet plates off, and surfaces washed so paint has something clean to hold.' },
        { title: 'Repair, then prime', desc: 'Cracks and holes are filled and sanded; stains and bare spots get a primer matched to the problem.' },
        { title: 'Ceilings, walls, trim in that order', desc: 'Working top to bottom keeps drips off finished surfaces. Edges are cut in before rolling.' },
        { title: 'Walk the finish', desc: 'Check the room in daylight and lamp light. Touch-ups happen before the tape comes off.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before You Approve an Interior Estimate in Dedham',
      items: [
        'Was the house built before 1978, and how will lead-safe practices be handled in the rooms being painted?',
        'Who moves the furniture, and which rooms need to be empty by the start date?',
        'How will cracked plaster ceilings be repaired rather than just covered?',
        'Which primer goes on oil-painted trim, and why?',
        'How many coats are planned on walls, and do deep color changes need more?',
        'For a two-family, how will tenants be notified and kept out of wet areas?',
        'How will dust be contained when sanding near open doorways?',
        'What touch-up paint will be left labeled for you?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Inside Work Makes Sense in a Dedham Year',
      items: [
        { title: 'January stair halls', text: 'Heated rooms dry paint reliably. A good time for stair halls and bedrooms while outdoor work is off the table.' },
        { title: 'April pollen and open windows', text: 'Open windows help ventilation, but pollen and humid days can slow drying in rooms near the river.' },
        { title: 'August damp in basements and baths', text: 'Humid stretches stretch drying times, especially in bathrooms and basements. Run a dehumidifier.' },
        { title: 'The pre-holiday booking rush', text: 'Before the holidays is the usual rush, so book early if you want a kitchen and dining room done.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Dedham house need lead-safe handling for an interior repaint?',
      a: 'If it was built before 1978 and a contractor is being paid, federal rules call for a certified firm using lead-safe practices. EPA says roughly three-quarters of older American homes still hold some lead paint. A homeowner painting their own house is generally outside the rule, but rentals are not.',
    },
    {
      q: 'Why does new paint peel off the trim in my old Dedham house?',
      a: 'Usually the old glossy coats underneath were never sanded or primed. Latex sits on slick oil paint without bonding. The fix is scuff-sanding, cleaning and a bonding primer, not another topcoat.',
    },
    {
      q: 'Can hairline plaster cracks be painted over permanently?',
      a: 'Not by paint alone. Cracks that follow lath lines tend to reopen as the house moves. Mesh tape and flexible compound slow that down, though in an old house some movement is normal.',
    },
    {
      q: 'I own a two-family in Oakdale. How are two apartments painted without disrupting everyone?',
      a: 'Work is usually sequenced one unit or one stairwell at a time, with notice to tenants about which rooms are off limits while paint dries. If the building predates 1978 and you are the landlord, the federal rule applies to you as well.',
    },
    {
      q: 'What sheen is best for a Dedham stairwell that gets heavy use?',
      a: 'Satin is the common answer because it wipes clean. Be aware that it shows wall patches more than flat paint, so repairs need extra care before the first coat.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Dedham houses',
      href: '/dedham/exterior-painting',
      note: 'The outside half of the job, with its own weather and siding issues.',
    },
    {
      label: 'Cabinet refinishing in Dedham',
      href: '/dedham/cabinet-refinishing',
      note: 'If the kitchen is next, cabinets can be refinished instead of replaced.',
    },
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'The neighboring town to the northwest, with a different housing mix.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a repaint.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'dedham/exterior-painting',
  title: 'Exterior Painting in Dedham, MA: River Air & Old Siding',
  description:
    'Exterior house painting in Dedham, MA: clapboard and shingle prep, river-damp north walls, lead-safe scraping and the best seasons to paint outside.',
  h1: 'Exterior House Painting in Dedham, MA',
  lede:
    'Scraping, priming and repainting siding and trim on houses that sit between the Charles River, Mother Brook and a lot of old paint.',
  intro: [
    'The outside of a Dedham house carries a long record. Houses here range from very old farmhouse frames to nineteenth-century village homes and later streets, and the clapboards on the older ones have usually been painted many times. Every coat adds thickness, hides cracks and, on a house old enough, may include lead. Good exterior work starts with what is on the wall, not with a color chip.',
    'The setting adds its own weather problems. The Charles River wraps Riverdale and Mother Brook runs through East Dedham, so damp air and shade are normal on many lots. Add New England freeze and thaw, and paint gets tested twice a year. This page covers siding, trim, the season window and what to ask a painter.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why North Walls Go Green First',
      paragraphs: [
        'On a damp lot the north and east sides of a house dry slowest. Shade from big trees keeps moisture on clapboards, and mildew blooms in a season or two. Painting over mildew without washing it traps the growth under a new coat. A wash with a mildew treatment, a rinse and a full dry-out is the real first step.',
        'Houses near the Charles River in Riverdale and along Mother Brook in East Dedham tend to see the most of this. Cutting back shrubs from the foundation and keeping gutters clear helps paint last longer than a more expensive product would.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint: The Federal Lead Rule Outdoors',
      intro: 'Outside work throws chips onto the ground and dust into the air, which is why the rule has teeth for exterior jobs.',
      permit: EPA_EXT,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Dedham and How Each Takes Paint',
      intro: 'Prep and primer depend on what the house is actually wearing.',
      columns: ['Siding', 'Typical issue', 'What the repaint needs'],
      rows: [
        ['Wood clapboard on older homes', 'Layered peeling, open seams, soft spots at the bottom course', 'Scrape to sound paint, spot-prime bare wood, caulk seams, replace rot'],
        ['Wood shingles', 'Mildew in grain, curling edges', 'Wash, let dry fully, prime and brush or spray with back-brushing'],
        ['Aluminum or vinyl added later', 'Chalky faded surface', 'Clean thoroughly; painting vinyl needs suitable colors and product'],
        ['Brick or stucco accents', 'Efflorescence, flaking old coatings', 'Mason repair first, breathable coating chosen for the surface'],
        ['Trim, soffits and porch parts', 'Most exposed, fails first', 'Often the biggest share of the labor and the first to rot'],
      ],
    },
    {
      kind: 'steps',
      heading: 'An Outside Repaint From Wash to Final Coat',
      steps: [
        { title: 'Walk the house and probe', desc: 'Press a screwdriver into suspicious trim and sills. Soft wood gets replaced before painting, not covered.' },
        { title: 'Contain and wash', desc: 'For an older house, ground cloths and lead-safe handling come first. Then the wash removes dirt, chalk and mildew.' },
        { title: 'Scrape and sand', desc: 'Loose paint is removed back to a firm edge, and rough edges are feathered so they do not telegraph through.' },
        { title: 'Prime bare spots', desc: 'Raw wood and exposed areas get a primer suited to exterior wood.' },
        { title: 'Caulk and fill', desc: 'Joints that move are caulked with a flexible product; nail holes and splits are filled.' },
        { title: 'Two coats of finish', desc: 'Coats go on in dry weather with enough time between them, trim last.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Windows in the Dedham Calendar',
      intro: 'Outdoor paint needs dry surfaces and moderate temperatures, both of which come and go.',
      items: [
        { title: 'May, once clapboards dry out', text: 'Once the wood has dried out from winter, this is a strong start, though damp mornings still need checking.' },
        { title: 'July sun on south walls', text: 'Reliable weather, but avoid painting walls in direct hot sun, which dries the surface too fast.' },
        { title: 'Dry air after Labor Day', text: 'Cooler, drier air suits a full repaint. Finish before nights stay cold.' },
        { title: 'Deep winter planning', text: 'Rarely suitable outdoors. Planning, color choices and scheduling happen now.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Weather Wear to Look for After a Dedham Winter',
      items: [
        { title: 'Peeling at the bottom course', text: 'Splash-back from snow and rain keeps lower boards wet. Look for bubbling paint close to the ground.' },
        { title: 'Dark lines around window casings', text: 'Freeze and thaw pull joints open. Dark lines around casings mean water is getting in.' },
        { title: 'Chalky color on sun-facing walls', text: 'A white powder on your hand when you rub the wall means the binder has worn down.' },
        { title: 'Green film on the north wall', text: 'Mildew starts where shade holds moisture.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask About Exterior Work Before You Hire',
      items: [
        'How will lead-safe handling work on a house of my age, and what is the plan for ground cleanup?',
        'Is the house inside a local historic district, and has color approval been checked with the town?',
        'How much trim and siding carpentry is included, and what happens if more rot turns up?',
        'Will you wash the house, and how long will it dry before paint goes on?',
        'How many coats and what primer are planned on bare wood?',
        'What happens to shrubs, windows and the driveway during the work?',
        'What is the rain delay plan?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Dedham house need town approval before I change its exterior color?',
      a: 'Possibly. Dedham has a Historic Districts Commission, and properties inside a local district can need a certificate before exterior changes, which may include paint color. Check with Town Hall whether your address sits in a district before choosing a new color.',
    },
    {
      q: 'How do I know if scraping my old clapboards is a lead hazard?',
      a: 'If the house was built before 1978, assume lead may be present in the lower layers. EPA says paid contractors working on such homes must be certified in lead-safe practices. A test kit or lab test can confirm what is on your walls.',
    },
    {
      q: 'Why does paint fail faster near the river?',
      a: 'More moisture and more shade. Damp wood swells and releases paint, and mildew grows in the film. Washing, trimming back vegetation and good gutters slow it down.',
    },
    {
      q: 'When is the best time of year to paint a house outside in Dedham?',
      a: 'Late spring through early fall, when the wood is dry and nights stay mild. Painting in cold, damp weather risks poor curing and early peeling.',
    },
    {
      q: 'Is it worth painting vinyl or aluminum siding on an older Dedham house?',
      a: 'Sometimes, if the surface is faded but sound and you choose paint made for it. Dark colors on vinyl can cause warping, so lighter colors are the safer choice.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Dedham',
      href: '/dedham/interior-painting',
      note: 'The inside rooms, with their own lead-safe and plaster questions.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A longer guide to products and finishes outdoors.',
    },
    {
      label: 'Exterior painting in Needham',
      href: '/needham/exterior-painting',
      note: 'The next town northwest, with its own siding mix.',
    },
    {
      label: 'Painting in Dedham',
      href: '/dedham',
      note: 'The overview of all four services in town.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'dedham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Dedham, MA | Mass Painters Pro',
  description:
    'Kitchen and bath cabinet refinishing in Dedham, MA: older wood boxes, tight layouts, refinish versus replace, and what a lasting finish really involves.',
  h1: 'Cabinet Refinishing for Dedham Kitchens',
  lede:
    'Sprayed or brushed finishes on kitchen and bath cabinets, for homes where the boxes are solid and the surface is the tired part.',
  intro: [
    'Many Dedham kitchens were built decades ago in houses much older than the cabinets, and many of those cabinets are better built than what a big-box replacement offers. Solid-wood doors and plywood boxes from earlier remodels often outlast three or four paint trends. What wears out is the finish: yellowed varnish, chipped corners around the stove and a sticky film near the sink.',
    'This page is for owners deciding whether to refinish or replace. It covers how kitchens in older homes tend to be laid out, what refinishing involves, where it makes sense and where it does not, and what to ask before cabinet doors leave your house.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Plain Comparison',
      intro: 'Neither is always right. The condition of the boxes decides.',
      columns: ['Factor', 'Refinishing', 'Replacing'],
      rows: [
        ['Cabinet layout', 'Stays as is, including odd corners', 'Can be reconfigured completely'],
        ['Disruption', 'Doors leave, boxes are finished in place; kitchen mostly usable', 'Demolition, plumbing, countertop and floor impact'],
        ['Condition of boxes', 'Needs sound boxes and solid doors', 'Right when boxes are swollen, sagging or water damaged'],
        ['Style change', 'Color and hardware change; door profile stays', 'New door style available'],
        ['Countertops', 'Left in place', 'Often need re-templating or replacing'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens in Older Dedham Houses',
      paragraphs: [
        'Houses around Dedham Square, East Dedham and Oakdale often have compact kitchens with limited wall space and cabinets run in a single L. Over time owners added a peninsula, closed in a pantry or moved a doorway, so the cabinets on one wall may be decades newer than those on another.',
        'That matters for refinishing because mixed vintages mean mixed materials. Older doors may be solid wood with grain that telegraphs through paint; newer ones may be laminate or thermofoil that needs a different bonding approach. An honest estimate names each material before it names a method.',
        'Postwar capes and ranches in town frequently have simple flat or shaker-style slab doors, which refinish cleanly because there are few grooves to trap old grime.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Cabinets, in Order',
      steps: [
        { title: 'Label and remove', desc: 'Doors, drawer fronts and hinges are numbered and taken off so each returns to its own opening.' },
        { title: 'Degrease hard', desc: 'Kitchen grease is the main enemy of adhesion. Every surface is cleaned with a degreaser before sanding.' },
        { title: 'Repair and fill', desc: 'Dings, old hardware holes and cracked joints are filled and sanded.' },
        { title: 'Scuff and prime', desc: 'A bonding primer suited to the existing surface goes on, since slick finishes will not hold plain paint.' },
        { title: 'Finish in thin coats', desc: 'Several thin coats with light sanding between give a harder, smoother surface than one thick coat.' },
        { title: 'Cure before reinstalling', desc: 'Doors rest until the surface hardens enough to take hinges and handling without marks.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems We Look For Before Quoting',
      items: [
        { title: 'Swollen bottoms near the dishwasher', text: 'Particleboard that took on water swells and does not return. Refinishing will not fix it.' },
        { title: 'Grain that shows through', text: 'Open-grain wood like oak keeps its texture under paint unless a grain filler is used.' },
        { title: 'Thermofoil lifting at the edges', text: 'Vinyl wrap that has lifted near the stove usually needs removal rather than painting over.' },
        { title: 'Hinge screws that spin loose', text: 'Stripped holes need repair so reinstalled doors hang straight.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Where Refinishing Falls Short in a Dedham Kitchen',
      paragraphs: [
        'Refinishing keeps the layout you have. If the real complaint is a narrow aisle, a dead corner or a wall of uppers that blocks daylight, new paint will not move any of that. Some older Dedham kitchens are better served by a small reconfiguration, and a contractor who says so honestly is worth listening to.',
        'It also cannot cure a failing box. Look inside the sink base with a flashlight: dark stains, soft board or a musty smell mean water has been getting in for years. In that case, fix the leak first and consider replacing the damaged base cabinet only, then refinish the rest so the run still matches.',
        'Finally, think about hardware. Old holes show through new paint unless they are filled, and a change in pull size means new holes. Choose pulls before the doors go out, not after.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Doors Leave the House',
      items: [
        'Are doors sprayed in a shop or on site, and where does the dust go?',
        'What primer is used on my specific surface, and why?',
        'How are open-grain doors handled if I do not want visible grain?',
        'How long until the kitchen is fully usable again?',
        'Will hardware be replaced, and who fills the old holes?',
        'What does the finish need in the weeks after install, such as gentle cleaning?',
        'Will interior box surfaces be painted too, or only the visible faces?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Cabinet Work Around the Dedham Year',
      items: [
        { title: 'Cold months, cured evenly', text: 'Heated rooms help finishes cure evenly. Holiday cooking is the main conflict.' },
        { title: 'Damp spring days', text: 'Humidity creeps up. Cure times can stretch on damp days.' },
        { title: 'Muggy July curing times', text: 'Open windows help ventilation, but very humid weeks slow hardening.' },
        { title: 'The run-up to Thanksgiving', text: 'Popular before Thanksgiving, so plan the kitchen to be back in use well before then.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can my old kitchen cabinets in Dedham be refinished instead of replaced?',
      a: 'If the boxes are sound and the doors are solid, usually yes. Swollen, sagging or water-damaged boxes are better replaced. A walkthrough shows which you have.',
    },
    {
      q: 'Will the wood grain show through painted oak cabinets?',
      a: 'It can, since oak has an open grain. Grain filler before priming reduces it, and some owners like the texture. Decide before the work starts.',
    },
    {
      q: 'How long are kitchen cabinets out of service when refinished?',
      a: 'Doors and drawer fronts are away for some days while finish cures, but boxes are often done in place. Ask any painter for a plain schedule in days.',
    },
    {
      q: 'Does refinishing work on laminate or thermofoil cabinets?',
      a: 'Only with the right bonding primer, and not if the wrap is already peeling. Ask the painter to test a hidden spot first.',
    },
    {
      q: 'Can refinished cabinets handle a busy family kitchen?',
      a: 'A well-prepped finish in thin coats holds up well, but harsh cleaners and prying fingers near the stove take a toll. Gentle cleaning keeps them looking good longer.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Dedham',
      href: '/dedham/interior-painting',
      note: 'Walls and trim around the kitchen, painted to match the new cabinets.',
    },
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer read on the same decision.',
    },
    {
      label: 'Cabinet refinishing in Needham',
      href: '/needham/cabinet-refinishing',
      note: 'The neighboring town, with a similar housing mix.',
    },
    {
      label: 'Contact Mass Painters Pro',
      href: '/contact',
      note: 'Request a free estimate with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'dedham/commercial-painting',
  title: 'Commercial Painting in Dedham, MA | Mass Painters Pro',
  description:
    'Commercial painting in Dedham, MA: Dedham Square storefronts, offices, retail centers and mixed-use buildings, scheduled around working hours.',
  h1: 'Commercial Painting for Dedham Businesses',
  lede:
    'Offices, shops and multi-unit buildings painted around open hours, tenants and deliveries, from Dedham Square to the larger retail centers.',
  intro: [
    'Dedham mixes old and new commercial space in a small area. Dedham Square holds older storefronts and the Norfolk County Courthouse, while Legacy Place and the Dedham Mall are larger retail centers, and rail stops at Endicott and Dedham Corporate Center serve office users. A painting contractor needs to understand that different buildings have very different constraints.',
    'This page covers how commercial painting differs from residential, how to schedule around an occupied space, and what property managers and business owners should ask. It is general guidance rather than a promise about any specific job.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Types of Dedham Commercial Space and What Each Needs',
      items: [
        { title: 'Dedham Square storefronts', text: 'Older buildings with mixed trim, signage and entry details. Work often needs sidewalk coordination and early-morning starts to keep customers moving.' },
        { title: 'Office suites near rail stops', text: 'Cubicle areas, conference rooms and lobbies, usually painted at night or on weekends to protect working hours.' },
        { title: 'Large retail centers', text: 'Common corridors, restroom blocks and back-of-house areas, scheduled around deliveries and closing times.' },
        { title: 'Apartment and mixed-use buildings', text: 'Hallways, stairwells and turnover units where tenants stay in residence while work proceeds.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Job Around an Open Business',
      intro: 'The paint is the easy part. The schedule is what makes a commercial job work.',
      steps: [
        { title: 'Walk during business hours', desc: 'Seeing the space occupied shows where customers walk, where deliveries arrive and which rooms cannot go offline.' },
        { title: 'Split into zones', desc: 'The building is divided so only one zone is closed at a time, with signs and barriers.' },
        { title: 'Choose low-odor products', desc: 'In offices and food spaces, products with lower odor shorten the time before staff can return.' },
        { title: 'Protect fixtures and flooring', desc: 'Counters, carpet, display cases and equipment are covered or moved before prep starts.' },
        { title: 'Work in off-hours', desc: 'Evenings and weekends are common, so the space is ready on the next business morning.' },
        { title: 'Walk and sign off', desc: 'The owner or manager walks the finished zone and a touch-up list is closed out.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Coatings to Dedham Commercial Surfaces',
      intro: 'General guidelines, not product claims.',
      columns: ['Surface', 'Usual choice', 'Reason'],
      rows: [
        ['Office walls', 'Washable matte or eggshell', 'Hides flaws and tolerates wiping'],
        ['Restrooms', 'Moisture-resistant satin', 'Handles humidity and cleaning'],
        ['Storefront trim and doors', 'Exterior-grade semi-gloss', 'Takes weather and frequent touching'],
        ['Metal railings and frames', 'Primer for metal plus durable topcoat', 'Prevents rust bleed-through'],
        ['Warehouse or back-of-house floors', 'Floor coating system', 'Resists traffic and cleaning chemicals'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Courthouse Square Habits: Foot Traffic and Appearance',
      paragraphs: [
        'Dedham Square is a working civic center. The Norfolk County Courthouse, where the Sacco and Vanzetti trial was held in 1921, sits among shops, offices and legal services, so foot traffic is steady on weekdays. Painting a storefront there means thinking about sidewalks, signage visibility and keeping the entry usable.',
        'Older buildings in the area also carry layered paint on trim and cornices. Lead-safe handling applies to paid work on pre-1978 buildings, and that includes commercial properties with a residential unit above. Ask any contractor how they handle that before the first scaffold goes up.',
        'Because some blocks may fall inside a local historic district, owners should confirm with the town before changing exterior colors or signs.',
        'Larger centers such as Legacy Place and the Dedham Mall work differently: the paint is mostly in shared corridors, restroom blocks and service areas, where a manager wants one clear schedule rather than many separate visits from different trades. Ask for a written zone plan so tenants know in advance which corridor is closed on which night.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Rules for Older Dedham Buildings With Apartments',
      intro: 'Many older Dedham blocks mix shops below with homes above, and the federal rule treats housing differently from pure office space.',
      permit: EPA_HUB,
    },
    {
      kind: 'checklist',
      heading: 'What Property Managers Should Confirm in Writing',
      items: [
        'Work hours, days and which areas are closed at each stage.',
        'How building access, alarms and keys are handled for after-hours crews.',
        'Which products are planned and their odor level in occupied space.',
        'How tenants or staff are notified of each day’s work area.',
        'What happens to signs, displays and equipment during the work.',
        'How leftover paint will be labeled for future touch-ups.',
        'Who is the on-site point of contact each day.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Dedham business stay open while the space is painted?',
      a: 'Often yes, by working in zones and off-hours. The business owner and the contractor agree on a schedule that keeps entrances and key areas usable. Smell and drying time are the limits.',
    },
    {
      q: 'Does a storefront in Dedham Square need town sign-off to repaint?',
      a: 'It depends on whether the building lies inside a local historic district, where the commission can review exterior color and signage. Confirm your address with Town Hall before choosing colors.',
    },
    {
      q: 'How are painters scheduled around deliveries at a retail center?',
      a: 'Back-of-house and corridor work is scheduled around delivery windows, usually early morning or after close. Share your delivery calendar at the walkthrough.',
    },
    {
      q: 'Does the lead rule apply to a mixed-use building with apartments above the shop?',
      a: 'If the building predates 1978 and a contractor is paid to disturb paint in the housing, federal rules apply. EPA also covers landlords working on rentals. Ask about certification.',
    },
    {
      q: 'How often should an office in Dedham be repainted?',
      a: 'There is no fixed number. Scuffed hallways and faded conference rooms go first, and many managers repaint in sections over several years rather than all at once.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A broader guide to planning a job in an occupied building.',
    },
    {
      label: 'Exterior painting in Dedham',
      href: '/dedham/exterior-painting',
      note: 'For the outside of a building, with weather and lead concerns.',
    },
    {
      label: 'Commercial painting in Needham',
      href: '/needham/commercial-painting',
      note: 'The neighboring town, with its own business districts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe the building and the schedule.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const dedhamPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const dedhamHub: LocalPage = {
  key: 'dedham',
  title: 'Painting Contractor in Dedham, MA | Mass Painters Pro',
  description:
    'Painting in Dedham, MA: how age, river dampness and old paint shape interior, exterior, cabinet and commercial work, with links to each service page.',
  h1: 'Painting in Dedham, Massachusetts',
  lede:
    'Four painting services for a town settled in 1635, with a guide to what its age, its rivers and its mix of buildings mean for your project.',
  intro: [
    'Dedham is the seat of Norfolk County and one of the older towns in Massachusetts, settled in 1635 and incorporated in 1636. It sits on Boston’s southwestern border, with Needham, Westwood and Canton on its other sides. That means a painter here works across wide extremes: a 1637 timber-frame farmhouse, village streets around Dedham Square, house lots in Oakdale and Riverdale, and larger retail and office space.',
    'Mass Painters Pro serves Massachusetts with interior painting, exterior painting, cabinet refinishing and commercial painting. This page is the overview for Dedham. It explains what is specific to the town and points to the page for each service. Request a free estimate with the online form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Where the Paint Tells the Age',
      paragraphs: [
        'Settlement dates to 1635, and the Fairbanks House on East Street is dated to 1637, so Dedham has houses that have been painted by many generations. That is the root of most local painting issues: thick layers, uneven surfaces and, in homes built before 1978, possible lead in the lower coats.',
        'The practical effect is that preparation takes more of the job here than in a new subdivision. Scraping, sanding, priming and repairing come before any color goes on. A quote that skips those steps is worth questioning.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Matched to Dedham Buildings',
      items: [
        { title: 'Inside Dedham rooms', text: 'Plaster, oil trim and tall stair halls in village-era houses, and compact rooms in postwar homes. See the interior page for room-by-room detail.' },
        { title: 'Outside Dedham walls', text: 'Clapboard and shingle homes near the Charles River and Mother Brook, where damp air matters. See the exterior page for siding and season guidance.' },
        { title: 'Dedham kitchen cabinets', text: 'Compact older kitchens whose solid boxes outlast their finishes. See the cabinet page on refinish versus replace.' },
        { title: 'Dedham business space', text: 'Dedham Square storefronts, offices and retail centers where work happens around open hours. See the commercial page.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'How Dedham’s Weather Sorts the Painting Calendar',
      items: [
        { title: 'Indoor season, January to March', text: 'Indoor work, color planning and booking. Cold and damp keep outdoor work off the list.' },
        { title: 'First outdoor window, May and June', text: 'The first reliable outdoor window once wood has dried from winter.' },
        { title: 'Humid August stretch', text: 'Humid stretches slow drying near river land, but long days help.' },
        { title: 'Second window before frost', text: 'A strong second window for exteriors before cold nights set in.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Federal Rule Worth Knowing Before You Hire',
      intro: 'It applies to many Dedham homes because of their age.',
      permit: EPA_ANY,
    },
    {
      kind: 'checklist',
      heading: 'Questions That Fit Any Dedham Painting Project',
      items: [
        'Was the building put up before 1978, and what does that mean for the work?',
        'Is the property inside a local historic district where color or exterior changes need review?',
        'What prep is included before the first coat, and what is not?',
        'Is the lot damp, shaded or close to the river, and how does the plan account for that?',
        'What schedule works with my household or business hours?',
        'Who is my point of contact on the job?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Where Dedham’s Water Meets Your Walls',
      paragraphs: [
        'The Charles River wraps Riverdale, and Mother Brook, dug in 1639 to link the Charles and the Neponset, runs through East Dedham. Land near moving water holds more moisture in the air, and shaded lots dry slowly after rain. On the outside of a house that shows up as mildew on north walls and peeling near the ground. On the inside it shows up in basements, laundry rooms and baths.',
        'None of this is a reason to avoid painting near the water. It is a reason to wash before painting, to fix gutters and fans first, and to pick products made for damp conditions. Ask any painter how the plan changes for a lot like yours.',
        'Dedham also has a very wide range of building types in a small area, about 10.5 square miles of land. That is why the pages for each service here start from the building, not from a standard package.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Checking Historic Review Before You Pick a Color',
      paragraphs: [
        'Dedham has a Historic Districts Commission, and the town’s published guidance describes certificates for exterior changes within a district. The town website would not open for automated review during research, so this site does not state exactly which streets or rules apply. Ask Town Hall whether your address is in a district before you commit to a new exterior color.',
        'Outside a district, the same instinct helps: look at neighboring houses and pick a palette that suits your home’s style and age.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro do in Dedham?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with details specific to Dedham buildings.',
    },
    {
      q: 'How do I get an estimate for a Dedham painting project?',
      a: 'Use the online request form on the site. Describe the rooms or building, the age of the house and your timing, and you will be contacted about next steps.',
    },
    {
      q: 'Why is prep such a large part of painting an older Dedham house?',
      a: 'Because many layers of old paint, aging plaster and weathered wood need to be repaired first. A new coat only lasts as long as the surface under it.',
    },
    {
      q: 'Are older Dedham homes likely to have lead paint?',
      a: 'EPA says about three-quarters of American homes built before 1978 still contain some lead-based paint. A test can confirm what your house has.',
    },
    {
      q: 'Does the same painter handle both the house and my business?',
      a: 'Mass Painters Pro offers both residential and commercial services, though each type of job is planned differently around its own constraints.',
    },
  ],
  links: [
    { label: 'Interior painting in Dedham', href: '/dedham/interior-painting', note: 'Plaster, trim and room-by-room prep.' },
    { label: 'Exterior painting in Dedham', href: '/dedham/exterior-painting', note: 'Siding, damp air and season windows.' },
    { label: 'Cabinet refinishing in Dedham', href: '/dedham/cabinet-refinishing', note: 'Refinish or replace in older kitchens.' },
    { label: 'Commercial painting in Dedham', href: '/dedham/commercial-painting', note: 'Storefronts, offices and occupied space.' },
    { label: 'Painting in Needham', href: '/needham', note: 'The neighboring town to the northwest.' },
  ],
};
