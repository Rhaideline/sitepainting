import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * GRAFTON, MA.
 *
 * Sources actually opened:
 *  - EPA, Renovation, Repair and Painting Program page (epa.gov/lead), read in full
 *  - Search summaries of the National Register listings: Grafton Common Historic
 *    District (1988), Farnumsville and Fisherville Historic Districts (1996);
 *    Blackstone Heritage Corridor page listing the villages of Grafton Center,
 *    New England Village, Farnumsville, Fisherville, Centerville and Saundersville
 *  - lib/data.ts: Colonial, Cape Cod, Ranch, Farmhouse; 1970s-1990s typical age
 * Not verified (left out): any local historic district bylaw or paint-color rule.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead Renovation, Repair and Painting Program',
  rules: [
    'In 1978 the federal government banned the sale of lead-based paint for use in homes, and EPA estimates that about three-quarters of U.S. homes built before 1978 still contain some.',
    'Anyone paid to do work that disturbs paint in pre-1978 housing or a child-occupied facility must be certified, and EPA says that includes all firms, even sole proprietorships.',
    'The rule does not apply to homeowners doing projects in their own pre-1978 home, unless they rent out part of it, run a childcare center in it, or renovate and sell for profit.',
    'Massachusetts is on EPA’s list of states authorized to run their own RRP program, so confirm the state’s current requirements when you hire.',
  ],
};

const RRP_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead Renovation, Repair and Painting Program',
  rules: [
    'EPA puts the share of U.S. homes built before 1978 that still hold some lead-based paint at about three in four, which includes plenty of Grafton plaster-and-trim rooms.',
    'A contractor paid to disturb paint indoors in such a home needs EPA certification, and the page spells out that sole proprietorships are not exempt.',
    'Employees must be trained, either as certified renovators or on the job by one.',
    'A homeowner sanding their own pre-1978 house is generally outside the rule, with exceptions for rentals, home childcare and flipping.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead Renovation, Repair and Painting Program',
  rules: [
    'Federal law stopped the sale of lead-based paint for homes in 1978, so siding and trim painted before then may hold lead under later coats.',
    'Paid exterior scraping or sanding on housing from before 1978 falls under the RRP Rule, and EPA says every firm doing it must be certified.',
    'EPA lists Massachusetts among the states that run their own authorized program, so state-level requirements sit on top of the federal baseline.',
    'EPA still recommends that homeowners who do their own work follow lead-safe practices even though the rule does not require it of them.',
  ],
};

const RRP_COM: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead Renovation, Repair and Painting Program',
  rules: [
    'The RRP Rule names pre-1978 housing and child-occupied facilities, such as childcare centers and preschools, as its targets.',
    'A building owner or manager hiring out paint work in one of those settings should ask for proof of certification from the firm.',
    'Renting out all or part of a home also pulls an owner under the rule, which matters for landlords with a storefront-and-apartment building.',
    'A purely commercial building is not named by the page, so ask the painter how they treat paint in older commercial property.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Lead Renovation, Repair and Painting Program',
  rules: [
    'The date to remember is 1978: before it, paint in homes, childcare facilities and preschools may contain lead.',
    'Certified firms and trained workers are what the RRP Rule asks for whenever paid work disturbs that paint.',
    'The rule leaves owner-occupants working on their own homes alone, but landlords, home childcare operators and house flippers are not covered by that carve-out.',
  ],
};

export const graftonProfile: CityProfile = {
  slug: 'grafton',
  county: 'Worcester County',
  zips: ['01519', '01536 (North Grafton)'],
  areas: ['Grafton Center', 'North Grafton', 'New England Village', 'Farnumsville', 'Fisherville', 'Centerville', 'Saundersville'],
  housing:
    'Grafton mixes three layers. The oldest is the common and mill-village core: the Grafton Common Historic District was listed on the National Register in 1988, and the Farnumsville and Fisherville districts in 1996, with village housing there running from roughly the 1820s into the 1920s. Over that sits the typical Central Massachusetts suburban stock of Colonials, Capes and ranches, most of it from the 1970s through the 1990s, plus newer subdivision building as the town grew.',
  ground:
    'Grafton sits in the Blackstone Valley, and its mill villages grew up on the river water power developed in the late 1820s. Houses near the water and in the old mill villages deal with damp ground, shaded north walls and slow drying, while hilltop and subdivision homes take the open wind and winter exposure of Central Massachusetts. Both face repeated freeze-thaw cycles that open paint film at joints and end grain.',
  landmarks: [
    'Grafton Common Historic District',
    'Farnumsville Historic District (main mill dating to 1844)',
    'Fisherville Historic District (brick mill built 1831–32)',
    'Blackstone Heritage Corridor villages',
    'Wyman-Gordon works in North Grafton',
  ],
  roads: ['Route 122A', 'Route 140'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'grafton/interior-painting',
  title: 'Interior Painting in Grafton, MA: Mill Houses to Colonials',
  description:
    'Interior painting for Grafton, MA homes: 1800s mill-village houses, 1970s–90s Colonials and Capes, plaster repair and lead-safe prep before 1978.',
  h1: 'Interior Painting for Grafton, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim planned around the house you own in Grafton, whether it is a village house from the mill era or a subdivision Colonial.',
  intro: [
    'Few Massachusetts towns put such different interiors under one town line. In Farnumsville and Fisherville the village housing runs from about the 1820s into the 1920s, built around the water-powered mills along the Blackstone Valley. Out in the newer neighborhoods, the usual house is a Colonial, Cape or ranch from the 1970s through the 1990s. A painter who treats the two the same will get one of them wrong.',
    'This page is about what happens inside: how the age of the house changes the prep, which rooms and surfaces cause the trouble, what a lead-safe approach means for a pre-1978 interior, and what to ask before anyone opens a can. Every home gets a free estimate request through the form on this site, and the answers below tell you what to expect from the visit.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Grafton Interior, Two Kinds of Prep',
      paragraphs: [
        'A mill-village house from the 1800s usually has narrow rooms, tall double-hung windows, multiple layers of old paint on the trim and plaster walls that have moved for a century. Plaster cracks along the same lines every winter as the frame shifts, and old trim carries so many coats that the profile of a molding can be half buried. Painting it well means scraping and sanding to a stable edge, patching the plaster rather than skimming over cracks, and priming bare repairs so the finish coat dries evenly.',
        'A 1970s to 1990s Colonial or Cape is the opposite problem. The walls are drywall, usually in good shape, with builder-grade flat paint, a lot of white or beige trim and a two-story foyer or open stair that needs staging to reach. The work is mostly volume: long hallways, cut-in lines along ceilings, and trim that has yellowed or picked up a decade of hand marks. The prep list is shorter, so the quality comes from clean lines and the right sheen in the right room.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Before 1978: What the EPA Rule Means for Your Rooms',
      intro:
        'Grafton’s village houses and many of its mid-century homes were built before lead paint was banned, so this is a practical question for a large share of interior jobs here.',
      permit: RRP_INT,
    },
    {
      kind: 'checklist',
      heading: 'Walk-Through Notes Before You Request a Grafton Estimate',
      intro: 'Ten minutes with a pencil makes the visit faster and the estimate more accurate.',
      items: [
        'Write down the year the house was built, or at least whether it is before or after 1978.',
        'Mark every room, closet, hallway and stairwell you want painted, and note any ceiling taller than 9 feet.',
        'Look for water stains on ceilings and around windows, and decide whether the source has been fixed.',
        'Note cracked or bubbling plaster, nail pops in drywall and gaps at trim joints.',
        'Decide which rooms get a washable finish, such as kitchens, baths and mudrooms.',
        'List doors, window casings, baseboards and built-ins separately from walls.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots Painters Find in Older Grafton Rooms',
      intro: 'These show up in village houses and in the older Capes alike.',
      items: [
        {
          title: 'Plaster that moves with the seasons',
          text: 'Hairline cracks that reopen every winter point to frame movement. Flexible patching compound and fiberglass mesh over the worst lines hold better than filler alone.',
        },
        {
          title: 'Window trim buried in coats',
          text: 'Decades of paint can glue a sash shut and round off the casing edge. Stripping loose layers and feathering the rest restores the profile and lets the window move again.',
        },
        {
          title: 'Basement-level dampness stains',
          text: 'Houses near the river valley can carry moisture in a below-grade room. Paint will not stop it, so find the source first, then use a stain-blocking primer and a breathable finish.',
        },
        {
          title: 'Yellowed oil-based trim',
          text: 'Older alkyd trim paint yellows in rooms with little light. A bonding primer and a modern waterborne enamel give a clean white that stays level.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Furniture Move to Final Walk-Through in a Grafton Home',
      steps: [
        {
          title: 'Room-by-room plan and furniture protection',
          desc: 'Agree on the order of rooms so you can keep living in the house. Furniture is moved to the middle and covered, floors are taped and covered, and outlets and fixtures are masked.',
        },
        {
          title: 'Lead-safe setup where the house calls for it',
          desc: 'In a pre-1978 home, work areas are sealed off, dust is controlled and wet methods replace dry sanding on painted surfaces.',
        },
        {
          title: 'Repair before paint',
          desc: 'Plaster cracks, nail pops, dents and failed caulk lines are repaired and sanded smooth. Bare patches are spot-primed.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces. Trim is last so the crisp lines are not touched by roller spatter.',
        },
        {
          title: 'Back-roll, inspect, touch up',
          desc: 'Final coats are checked in raking light, the way you will see them at night, and flaws are touched up before the room is handed back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Common Grafton Rooms',
      intro: 'The right finish depends on traffic, moisture and how forgiving the wall surface is.',
      columns: ['Room or surface', 'Finish to consider', 'Why it fits', 'Watch for'],
      rows: [
        ['Living room and bedroom walls', 'Matte or eggshell', 'Hides small drywall flaws and plaster waves.', 'Scuffs show faster on flat finishes.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean and tolerates steam.', 'Gloss highlights every wall defect, so prep matters.'],
        ['Trim, doors and window casings', 'Semi-gloss or satin enamel', 'Hard film stands up to hands and cleaning.', 'Needs proper priming over old oil paint.'],
        ['Ceilings', 'Flat white', 'Hides roller marks and reduces glare.', 'Stain-block primer over old water marks first.'],
        ['Stair halls and mudrooms', 'Satin', 'Takes frequent wiping from coats, packs and boots.', 'Good adhesion over glossy old paint.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my 1850s Grafton village house need lead-safe painting?',
      a: 'Any house built before 1978 may contain lead-based paint, and under the EPA rule anyone paid to disturb painted surfaces in such a home must be certified and use lead-safe work practices. Ask any painter you consider whether they are certified and how they contain dust before the work starts.',
    },
    {
      q: 'Why do the plaster cracks in my Grafton house come back every winter?',
      a: 'Old plaster follows the movement of the frame. As heating dries the house and seasons change, the same seams reopen. Flexible compound and mesh over the worst lines reduce the problem, but an old plaster wall may still show a hairline now and then.',
    },
    {
      q: 'Can my Farnumsville house be painted while we live in it?',
      a: 'Usually, yes. Painters work room by room, cover floors and furniture and keep a path open. Rooms with strong odors or lead-safe containment are easier on a household if the family stays out of that room until it is cleaned.',
    },
    {
      q: 'How do I pick a white for a small, dim room?',
      a: 'Choose a white with a warm undertone and test it next to your trim. Cool bright whites look gray in north-facing rooms.',
    },
    {
      q: 'Should I paint the trim before or after the walls?',
      a: 'Most pros paint ceilings first, walls second and trim last, though some prefer to finish the trim first in new construction. What matters is that prep, sanding and priming are finished on all surfaces before any finish coat goes on.',
    },
  ],
  links: [
    { label: 'Cabinet refinishing in Grafton', href: '/grafton/cabinet-refinishing', note: 'Kitchens are often painted at the same time as the walls around them.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'Siding and trim planning for the outside of the same house.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'What the rules mean for a house built before 1978.' },
    { label: 'Interior painting in Westborough', href: '/westborough/interior-painting', note: 'The next town east, with a different housing mix.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to start.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'grafton/exterior-painting',
  title: 'Exterior Painting in Grafton, MA: Siding, Trim, Seasons',
  description:
    'Exterior house painting in Grafton, MA: clapboard in the mill villages, vinyl-era Colonials, freeze-thaw prep, and the weeks when paint can actually cure.',
  h1: 'Exterior House Painting in Grafton, Massachusetts',
  lede:
    'A repaint plan built for Blackstone Valley dampness, open hilltop wind and a short window of good painting weather.',
  intro: [
    'An exterior paint job in Grafton is a fight with water. The mill villages grew up along the river in the Blackstone Valley, where power came from the water, and houses in those low areas stay damp and shaded far longer than a house on an open hill. The hill and subdivision homes have the opposite exposure: full sun on the south face, wind-driven rain and freezing nights that cycle through zero many times a winter.',
    'Both situations open paint at the same places: butt joints in clapboards, window sills, the bottom edge of trim boards and any bare end grain. Understanding where water gets in is the difference between a repaint that lasts and one that peels at the corners within a few seasons.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on Grafton Houses',
      intro: 'A short list, in the order we would walk your house.',
      items: [
        {
          title: 'Sills and the bottom of window casings',
          text: 'Water sits on horizontal surfaces. If the sill has lost its caulk line or slope, the wood underneath absorbs moisture and pushes the paint off from behind.',
        },
        {
          title: 'The lowest clapboard courses',
          text: 'Splash from the ground, snow banks and lawn sprinklers keep these boards wet. Peeling that starts at the bottom of a wall usually means a moisture source rather than a bad paint job.',
        },
        {
          title: 'North and shaded sides',
          text: 'Slow drying leaves mildew on siding and trim, especially near trees and in the village low ground. It must be washed off before any coat goes on.',
        },
        {
          title: 'Fascia, rakes and corner boards',
          text: 'Exposed to wind and ice from above, these edges crack first. Look for open joints and splitting at the nail lines.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Reading the Central Massachusetts Painting Calendar',
      intro: 'Paint needs dry surfaces and moderate temperatures to cure, which narrows the year more than people expect.',
      items: [
        { title: 'Late spring, once Grafton nights warm', text: 'Good once nights stay above the minimum on the label and wood has dried from the thaw. Book early because this window fills first.' },
        { title: 'Summer sun on a south wall', text: 'Dry weather is ideal, but a south wall in direct afternoon sun can flash-dry paint. Painters often follow the shade around the house.' },
        { title: 'September, when the dew lifts late', text: 'Stable temperatures and lower humidity make September a favorite, with the risk of dew in the morning delaying the start.' },
        { title: 'November through March outdoors', text: 'Most exterior coatings need a minimum surface and air temperature, so this is the season for planning, color choices and interior work.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Find Around Grafton and How Each Takes Paint',
      columns: ['Siding', 'Where you see it', 'Prep', 'Notes'],
      rows: [
        ['Wood clapboard', 'Village houses from the 1800s and early 1900s', 'Scrape loose paint, sand edges, spot-prime bare wood, repair rot.', 'Most repaintable material; maintenance is regular.'],
        ['Wood shingle', 'Capes and some older farmhouses', 'Wash, scrape, back-prime if replacing a shingle.', 'Rough texture uses more paint or stain.'],
        ['Vinyl or aluminum', 'Many 1970s–90s homes after residing', 'Wash and use paint made for vinyl in a light-reflective shade.', 'Dark colors can warp vinyl by heat.'],
        ['Cedar or fiber-cement', 'Newer additions and updated houses', 'Clean, check caulk, prime where cut.', 'Factory finish may need only a topcoat.'],
        ['Trim and fascia boards', 'All house types', 'Replace rot, caulk joints, prime and topcoat.', 'Highest-wear surfaces on the house.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Sequence for a Grafton Exterior Repaint',
      steps: [
        { title: 'Walk the house and mark every problem', desc: 'Sills, ends of boards, rot, failing caulk and any area where water has been getting in are marked so the estimate matches the real work.' },
        { title: 'Wash and let it dry', desc: 'Dirt, pollen and mildew are washed off with the right cleaner, then the surface needs time to dry before scraping or priming.' },
        { title: 'Scrape, sand and repair', desc: 'Loose paint is removed, rotted boards replaced or filled with a wood-repair product and joints recaulked. Pre-1978 homes call for lead-safe handling here.' },
        { title: 'Prime bare spots', desc: 'Every bare patch gets primer. Skipping this step is the most common reason touched-up areas peel again.' },
        { title: 'Topcoat in suitable weather', desc: 'Two coats on the main surfaces, with timing set by temperature and dew, then a final walk-around for runs and misses.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work Outside Pre-1978 Grafton Houses',
      intro: 'Scraping and sanding exterior paint is the work most likely to spread lead dust into a yard, so the federal rule is worth reading before you hire.',
      permit: RRP_EXT,
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Signing a Grafton Exterior Estimate',
      items: [
        'What is the plan for rotted wood: replace, repair or just paint over?',
        'How will the surface be washed, and how long is the drying time before painting?',
        'Which primer goes on bare wood and on old glossy paint?',
        'How many coats are included on siding and trim?',
        'Is the crew certified for lead-safe work if the house predates 1978?',
        'How are plants, windows and the driveway protected?',
        'What happens if rain interrupts the schedule?',
        'How will color samples be tested on the actual wall?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Exterior Color Near the Common and in the Villages',
      paragraphs: [
        'Houses on the Common and in the old mill villages are the ones people picture first. National Register status does not by itself set paint rules on a private home, and no local color review has been confirmed for this page, so an owner in or near those areas should ask the town before assuming either way.',
        'Even where no review applies, a house in an older village usually looks best with colors that suit its era: soft whites, muted greens, deep reds and gray-blues with a contrasting trim. Newer subdivision homes have more freedom, but keep roof, stone and brick in mind, because those cannot be changed.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house in Grafton need exterior paint?',
      a: 'There is no single number. Sun-facing walls, shaded damp walls and trim age at different rates, and quality of prep matters more than the calendar. Look for chalking, peeling at sills and open caulk joints as the signs it is time.',
    },
    {
      q: 'Is it too cold to paint outside in Grafton in October?',
      a: 'It depends on the product and the day. Most exterior paints list a minimum air and surface temperature on the can, and morning dew can keep siding wet. Painters watch the forecast and stop when it drops too low for a good cure.',
    },
    {
      q: 'Why is my paint peeling at the bottom of the wall only?',
      a: 'That pattern usually points to moisture from the ground, a leaking gutter or a sprinkler rather than paint quality. Fix the water source first, otherwise any new paint will peel again.',
    },
    {
      q: 'Can vinyl siding on a 1980s Grafton Colonial be painted?',
      a: 'Often yes, with a cleaner and paint made for vinyl. The color should be similar in lightness to the original, because very dark colors absorb heat and can warp panels.',
    },
    {
      q: 'Do I need to remove mildew before repainting a shaded house?',
      a: 'Yes. Painting over mildew lets it grow through the new film. It should be washed with a cleaner meant for the purpose and the wall must dry before priming.',
    },
  ],
  links: [
    { label: 'Interior painting in Grafton', href: '/grafton/interior-painting', note: 'Indoor prep and lead-safe notes for older houses.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Paint types and how they handle freeze-thaw.' },
    { label: 'Exterior painting in Northborough', href: '/northborough/exterior-painting', note: 'A nearby town with similar housing.' },
    { label: 'Exterior painting in Shrewsbury', href: '/shrewsbury/exterior-painting', note: 'Lakeside moisture adds its own wrinkles.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Start with the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'grafton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Grafton, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Grafton, MA: oak and maple boxes from the 1980s–90s, farmhouse kitchens, door-by-door prep, and when replacing wins.',
  h1: 'Kitchen Cabinet Refinishing in Grafton, Massachusetts',
  lede:
    'A cabinet refinish keeps the boxes you have and replaces the look, which makes sense in many Grafton kitchens and not in others.',
  intro: [
    'Grafton’s typical house comes from the 1970s through the 1990s, and the kitchen in it often still has original cabinets: solid oak or maple doors in raised-panel styles, with honey or orange finishes that read as dated. The boxes are usually sound. The finish is what has aged, and a refinish deals with that.',
    'Older village houses are different. A mill-era house may have a kitchen that was redone in the 1950s or later, with painted wood or plywood boxes, odd sizes and layouts that do not match modern appliances. Whether refinishing is worthwhile depends on the structure, the layout and what you want from the room.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for Aging Grafton Cabinets',
      intro: 'No option is right for every kitchen. This is how they compare for the kinds of kitchens common here.',
      columns: ['Option', 'Best for', 'What stays', 'Limit'],
      rows: [
        ['Refinish (paint or stain)', 'Sound boxes with a layout you like', 'Boxes, doors and drawer fronts', 'Does not change layout or damaged parts.'],
        ['Reface', 'Good boxes where you want new door styles', 'Boxes, with new doors and veneer', 'Layout and sizes stay.'],
        ['Replace', 'Poor layout, water damage or new appliance plan', 'Nothing', 'Largest disruption in the kitchen.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Unfolds Door by Door',
      steps: [
        { title: 'Label, remove and bag the hardware', desc: 'Doors and drawer fronts are numbered, hinges and pulls bagged so everything returns to its original spot.' },
        { title: 'Degrease thoroughly', desc: 'Kitchen cabinets collect cooking oil near the stove and on the handles. Paint over grease will not stick, so a strong cleaner comes first.' },
        { title: 'Sand and fill', desc: 'Surfaces are scuffed so the primer grips. Dents and open grain on oak can be filled when a smooth painted look is wanted.' },
        { title: 'Prime with a bonding primer', desc: 'A bonding primer is chosen for the old finish, and stain-blocking where wood tannins or smoke might bleed through.' },
        { title: 'Apply durable topcoats', desc: 'Two thin coats of a hard-wearing cabinet enamel, with proper drying time between, beat one thick coat that stays soft.' },
        { title: 'Cure, rehang and adjust', desc: 'Doors cure before they are hung, and hinges are adjusted so the gaps are even.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Grafton Kitchen Eras Mean for Your Cabinets',
      items: [
        { title: 'Oak from the 1980s and 90s', text: 'Open grain telegraphs through paint unless filled. Some owners like the texture; others want it smooth, which takes more prep.' },
        { title: 'Maple and birch builder-grade doors', text: 'Smooth, tight grain that takes paint well and is among the easiest candidates for a clean refinish.' },
        { title: 'Painted wood in farmhouse kitchens', text: 'Old layers of paint can be thick and cracked. Stripping and repairing is needed before a new finish will look right.' },
        { title: 'Laminate or thermofoil boxes', text: 'These need special primers, and peeling edges often mean the better move is replacement.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Signs a Grafton Kitchen Can Be Refinished',
      intro: 'If most of these are true, refinishing usually makes sense.',
      items: [
        'The cabinet boxes are solid, level and free of water damage.',
        'You like the layout and the flow around the stove, sink and refrigerator.',
        'Doors are wood or good-quality MDF, not peeling laminate.',
        'Hinges and drawer slides still work, or are inexpensive to replace.',
        'You can live without the kitchen cabinets for a few days.',
        'You are open to new hardware as part of the update.',
        'Countertops and flooring are staying, so the cabinet color has to suit them.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Job Around Grafton Weather and Holidays',
      items: [
        { title: 'Furnace-dry rooms deep in winter', text: 'Dry indoor air helps coatings cure but keep rooms warm. Spraying may be done off-site or in a prepared space.' },
        { title: 'Damp midsummer cure times', text: 'High humidity slows drying. Allow extra cure time before heavy use.' },
        { title: 'Ahead of a Thanksgiving crowd', text: 'Plan so doors are fully cured and back in place before you cook for a crowd.' },
        { title: 'Listing photos on the horizon', text: 'Fresh cabinets are a visible update that can change how a kitchen reads in photos.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Colors and Finishes That Suit Grafton Kitchens',
      paragraphs: [
        'Painted finishes in white, soft gray and muted green fit the village houses and match New England farmhouse style. In a 1990s Colonial with a large kitchen, a two-tone scheme with darker lowers and lighter uppers can help a big room feel organized.',
        'For more detail on the trade-offs, the blog article on cabinet painting versus replacement covers the numbers to ask about. Sample doors are worth requesting so you see the color under your own lights before committing. Also decide early whether the hardware stays: new pulls on old holes are simple, while a different size means filling and redrilling before any paint goes on.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak kitchen cabinets from the 1990s be painted so the grain does not show?',
      a: 'Yes, but it takes grain-filler and extra sanding. If you leave the grain unfilled, a texture shows through. Some owners like that look; others do not.',
    },
    {
      q: 'How long should cabinet doors stay off before I can use the kitchen?',
      a: 'It varies with the system. Paint can feel dry within hours but take weeks to fully harden, so gentle use at first is wise.',
    },
    {
      q: 'Is refinishing worth it in a Grafton farmhouse kitchen with odd-size cabinets?',
      a: 'If the boxes are sturdy and you like the layout, yes. If they are failing or the layout does not work with appliances, replacing may serve better than putting new paint on a poor plan.',
    },
    {
      q: 'Will new paint chip near the stove and handles?',
      a: 'High-use spots wear first. Good degreasing, a bonding primer and a hard cabinet enamel lower the risk, and soft-close bumpers reduce impact on edges.',
    },
    {
      q: 'Do you spray or brush cabinet doors?',
      a: 'The method is chosen to suit the job. Sprayed finishes look smooth, while brush and roller can work well on some surfaces. Ask the painter which method will be used and where.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'Costs and trade-offs to weigh.' },
    { label: 'Interior painting in Grafton', href: '/grafton/interior-painting', note: 'Walls and trim around the kitchen.' },
    { label: 'Cabinet refinishing in Worcester', href: '/worcester/cabinet-refinishing', note: 'The city next door, with many older kitchens.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send photos and room details by form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'grafton/commercial-painting',
  title: 'Commercial Painting in Grafton, MA: Occupied Spaces',
  description:
    'Commercial painting in Grafton, MA: shops near the Common, North Grafton offices and industrial space, after-hours scheduling and durable coatings.',
  h1: 'Commercial Painting for Grafton, Massachusetts Businesses',
  lede:
    'Painting that works around customers, tenants and production, for storefronts, offices and industrial buildings in Grafton.',
  intro: [
    'Grafton’s commercial buildings come in very different forms. Around Grafton Center and the Common there are small storefronts and offices in older buildings. In North Grafton the character turns industrial, with the Wyman-Gordon works a long-standing neighbor, and more recent commercial space follows Route 122A and Route 140. A painting plan that suits one will not suit the other.',
    'For a business, the question is rarely just color. It is when the work happens, how long a space is out of service, what the finish must withstand and whether a landlord has requirements. This page covers those questions in the order a property manager would ask them.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Scheduling Paint Around an Open Grafton Business',
      intro: 'A job in an occupied space is mostly a scheduling exercise.',
      steps: [
        { title: 'Map hours, deliveries and busy periods', desc: 'The painter and the manager list when customers or staff are present, so noisy or smelly work lands in quiet hours.' },
        { title: 'Divide the space into zones', desc: 'Sections are painted one at a time so the rest of the business keeps operating and egress stays clear.' },
        { title: 'Use low-odor products where people stay', desc: 'Offices and shops that remain open benefit from low-odor, quick-drying coatings and good ventilation.' },
        { title: 'Protect stock, fixtures and floors', desc: 'Shelving, counters and flooring are covered or moved, and walkways are marked to avoid trips.' },
        { title: 'Sign off zone by zone', desc: 'Each area is inspected and released so the business can reclaim it before the next begins.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings by Grafton Building Type',
      columns: ['Space', 'Typical surface', 'Coating to consider', 'Reason'],
      rows: [
        ['Storefront interior', 'Drywall and trim', 'Washable eggshell or satin', 'Handles cleaning and customer contact.'],
        ['Office suite', 'Drywall, doors, frames', 'Low-odor flat or eggshell, enamel on frames', 'Fast turnaround and minimal smell.'],
        ['Warehouse or shop floor walls', 'Block or metal', 'Block filler plus industrial enamel', 'Withstands impacts and washdown.'],
        ['Restaurant or kitchen areas', 'Moisture-prone walls', 'Mildew-resistant semi-gloss', 'Steam and grease demand a scrubbable surface.'],
        ['Exterior storefront', 'Wood, brick, metal', 'Exterior-grade topcoat over primer', 'Weather and salt from winter roads.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Grafton Commercial Settings and What Each Demands',
      items: [
        { title: 'Shops and offices near the Common', text: 'Older buildings with wood trim and plaster. The front is part of the town’s look, so exterior color and condition matter to visitors.' },
        { title: 'North Grafton industrial and service buildings', text: 'Block walls, steel doors and high ceilings. Durable coatings and lift access drive the plan more than color.' },
        { title: 'Roadside plazas on Route 122A and Route 140', text: 'Multi-tenant buildings where one owner often coordinates many storefronts and a shared exterior.' },
        { title: 'Mill-era conversions', text: 'Brick and heavy timber in the old mill districts. Brick often wants breathable coatings and careful cleaning rather than a thick film.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Tenant Turnover and Repaint Cycles in Small Grafton Buildings',
      paragraphs: [
        'Small multi-tenant buildings often repaint a suite between tenants, on a deadline set by the next lease start. That favors a painter who can walk the unit, list the walls, doors and frames, and commit to a short working window rather than a vague one. Photos of scuffed walls, damaged corners and stained ceiling tiles help settle the scope before anyone arrives.',
        'Exteriors follow a slower cycle. A shared storefront wall, a sign band and trim boards weather together, so painting them in one campaign keeps the building looking consistent instead of leaving one tenant’s bay bright and the next one tired.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Property Manager Should Have Ready',
      items: [
        'Square footage or a floor plan, with ceiling heights noted.',
        'Hours the space is open and times it can be closed.',
        'Landlord or lease requirements on colors and products.',
        'Any surfaces with known moisture or stain problems.',
        'Access details such as loading doors, parking and elevator limits.',
        'Whether the building predates 1978, which can affect paint handling.',
        'Who signs off on each completed zone.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Commercial Buildings and Lead Rules',
      intro: 'Child-occupied spaces and older buildings are where the federal lead rule matters most.',
      permit: RRP_COM,
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Quiet Weeks in a Grafton Business Year',
      items: [
        { title: 'The post-holiday lull', text: 'Many retail and service businesses slow after the holidays, making January and February good for interiors.' },
        { title: 'Grafton storefronts wake up in spring', text: 'Exterior work resumes as temperatures rise; book storefront repainting before the busy season starts.' },
        { title: 'Weekend shifts for long hours', text: 'Warehouses and offices often keep regular hours; weekend and evening shifts keep disruption low.' },
        { title: 'Pre-rush touch-ups', text: 'A good time for exterior touch-ups before winter and for interiors before the holiday rush.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painting be done after hours at a Grafton office or shop?',
      a: 'Usually yes. Evening and weekend shifts are common for occupied spaces. Scheduling depends on access, building rules and the amount of work, so settle it at the estimate.',
    },
    {
      q: 'What paint holds up in a North Grafton warehouse or shop?',
      a: 'Block and metal surfaces need proper surface preparation and an industrial-grade coating, often with a block filler first. The right system depends on impact, moisture and cleaning needs.',
    },
    {
      q: 'Does a commercial painter in Grafton handle the landlord paperwork?',
      a: 'Painters typically work from what the owner or manager provides. Check the lease for color and product rules, and share them at the start so the plan fits.',
    },
    {
      q: 'How do I keep paint odor away from customers?',
      a: 'Low-odor coatings, ventilation and working in zones when the space is quiet all help. Ask what products are planned and how the area will be aired out.',
    },
    {
      q: 'Is brick in an old mill building better painted or left bare?',
      a: 'It depends on condition and the look you want. Brick holds moisture, so a breathable coating and sound mortar joints matter. Some owners leave it unpainted and only clean it.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning, scheduling and coatings.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'The storefront and siding side of the work.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'The larger business center nearby.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the space in the online form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'grafton',
  title: 'Painting Contractor in Grafton, MA',
  description:
    'Painting in Grafton, MA: Common and mill-village houses, 1970s–90s Colonials, and commercial space. See what each service involves and how to start.',
  h1: 'Painting in Grafton, Massachusetts',
  lede:
    'A guide to painting work in a town of river-valley mill villages, hilltop subdivisions and a historic common.',
  intro: [
    'Ask three Grafton neighbors where they live and you may hear three different towns: the Common, a mill village, or a newer street out toward the edge. The National Register lists the Common area (1988) and two mill districts, Farnumsville and Fisherville (1996). Most other housing is later Colonial, Cape and ranch building.',
    'Mass Painters Pro serves Massachusetts, and this page pulls together what a Grafton homeowner or business owner should know before asking for an estimate: what each service covers here, what the age of the property changes, and where to read more.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Services, Read for Grafton',
      items: [
        { title: 'Rooms, walls and trim', text: 'Plaster in village homes, drywall in subdivision Colonials, and lead-safe prep before 1978. See the Grafton interior page.' },
        { title: 'Siding, sills and trim boards', text: 'Valley dampness, hilltop wind and freeze-thaw shape the plan. See the Grafton exterior page.' },
        { title: 'Oak and maple doors', text: 'Oak and maple boxes from the 1980s and 90s are common refinish candidates. See the Grafton cabinet page.' },
        { title: 'Storefronts and plazas', text: 'Storefronts, North Grafton industrial space and roadside plazas. See the Grafton commercial page.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'How the Villages Shape Painting Choices',
      paragraphs: [
        'Six named villages make up old Grafton: Grafton Center, New England Village, Farnumsville, Fisherville, Centerville and Saundersville, according to the Blackstone Heritage Corridor. Mill power came to some of them in the late 1820s, and the housing around it tends to be tight, shaded and low-lying. For a painter that translates into mildew and moisture questions before color questions.',
        'North Grafton reads differently. Industry arrived there with a large works, and much of the working and shopping life of the town now sits in that part, so block walls, steel doors and wide-open interiors turn up more often than clapboard.',
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Rule That Touches Almost Every Older Grafton Job',
      intro: 'Whether the building is a mill-era house or a small business space, this federal rule applies when it was built before 1978.',
      permit: RRP_HUB,
    },
    {
      kind: 'prose',
      heading: 'Why Older and Newer Grafton Homes Need Different Quotes',
      paragraphs: [
        'A house from the village era and a 1990s Colonial can have the same floor area and still need very different amounts of work. The older one may have layered trim, plaster repairs and lead-safe handling, while the newer one has more volume and fewer surprises. Comparing two estimates only by total hides that difference, so look at what each one lists for prep, repairs and coats.',
        'The same logic applies outside. Wood clapboard asks for scraping and priming, vinyl asks for the right paint and a lighter color, and a shaded north wall asks for mildew treatment before anything else. A good estimate names which of these applies to your walls.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting Started With a Grafton Estimate',
      steps: [
        { title: 'Open the request form', desc: 'The site has an online form for a free estimate, and the form and chat are the ways to reach the team.' },
        { title: 'Describe the property', desc: 'Note the address area, approximate age, the rooms or walls involved and any problems you see.' },
        { title: 'Share photos if you can', desc: 'Pictures of peeling areas, cabinets or ceilings speed up the first conversation.' },
        { title: 'Compare scopes, not only totals', desc: 'Check what prep, primer, coats and repairs each estimate includes.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Painter About Your Grafton Property',
      items: [
        'Is the house or building pre-1978, and how will lead-safe work be handled?',
        'What prep is planned on plaster, clapboard or block surfaces?',
        'Which primers and coats are included?',
        'How will the schedule work around your household or business?',
        'What is done about rot, moisture and mildew first?',
        'What does a final walk-through look like?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Grafton',
      items: [
        { title: 'April and May check-ups', text: 'Exterior bookings open as nights warm; inspect siding and sills after the thaw.' },
        { title: 'Peak outdoor weeks', text: 'Prime exterior time, along with weekend commercial work.' },
        { title: 'Autumn finishing', text: 'A steady period for exterior finishing and a good time to plan winter interiors.' },
        { title: 'Cold-season indoor work', text: 'Interior rooms, cabinets and commercial interiors move indoors.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does Mass Painters Pro serve Grafton, MA?',
      a: 'Yes, Mass Painters Pro serves Massachusetts, including Grafton. Use the online form to request a free estimate and describe your property.',
    },
    {
      q: 'Which Grafton villages have the oldest houses?',
      a: 'Farnumsville and Fisherville have village housing from roughly the 1820s to the 1920s, and both districts are on the National Register. Grafton Center around the Common is also historic.',
    },
    {
      q: 'Do Grafton homeowners need to worry about lead paint?',
      a: 'Homes built before 1978 may contain it. Paid painters working on those homes must follow the EPA rule, which includes certification and lead-safe practices.',
    },
    {
      q: 'Can one painter handle interior, exterior and cabinets in the same house?',
      a: 'Often, yes, which can simplify scheduling. Ask whether the work can be sequenced so rooms and weather windows line up.',
    },
    {
      q: 'How do I ask for an estimate on this site?',
      a: 'Fill in the online form with your address area and project details, and the team follows up with you there.',
    },
  ],
  links: [
    { label: 'Interior painting in Grafton', href: '/grafton/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Grafton', href: '/grafton/exterior-painting', note: 'Siding, trim and the season window.' },
    { label: 'Cabinet refinishing in Grafton', href: '/grafton/cabinet-refinishing', note: 'Refinish or replace.' },
    { label: 'Commercial painting in Grafton', href: '/grafton/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form.' },
  ],
};

export const graftonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const graftonHub: LocalPage = hub;
