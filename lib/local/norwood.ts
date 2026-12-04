import type { CityProfile, LocalPage } from './types';

/*
 * NORWOOD, MA — research sheet.
 *
 * Sources used (search results; the official pages themselves returned 403 to
 * automated fetch, so no permit facts are asserted):
 *  - Massachusetts Historical Commission, Norwood town report (nrd.pdf):
 *    Neponset River as main drainage, early settlement near Old Post Road
 *    (Pleasant Street) in South Norwood, brick business blocks and late
 *    Gothic Revival public buildings in the center.
 *  - NeighborhoodScout Norwood: about 25% of housing built before 1939,
 *    about 26% built 1970-1999, about 45% single-family detached; Town
 *    Center has many small 2-4 unit buildings.
 */

export const norwoodProfile: CityProfile = {
  slug: 'norwood',
  county: 'Norfolk County',
  zips: ['02062'],
  areas: ['Norwood Center (Town Center)', 'South Norwood', 'Walpole Street corridor'],
  housing:
    'Roughly a quarter of Norwood’s housing predates 1939 and a similar share went up between 1970 and 1999, with single-family detached homes the most common type at about 45%. Norwood Center has many small two-, three- and four-unit buildings, and the commercial core grew up around brick business blocks and Gothic Revival public buildings from the early twentieth century.',
  ground:
    'The Neponset River is the town’s main drainage. Early settlement followed the river near Old Post Road (Pleasant Street) in what is now South Norwood, so older buildings sit on low ground near moving water, while later subdivisions spread onto higher land.',
  landmarks: [
    'Neponset River',
    'Morrill Memorial Library (1898–99)',
    'Norwood Memorial Municipal Building',
    'Old Post Road / Pleasant Street, South Norwood',
  ],
  roads: ['Route 1', 'Route 1A', 'Route 109', 'Washington Street', 'Walpole Street'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'norwood/interior-painting',
  title: 'Interior Painting in Norwood, MA: Rooms & Trim',
  description:
    'Interior painting for Norwood MA homes: pre-1939 trim, 1970s–90s drywall, two- and three-family units, and lead-safe prep where the house is old.',
  h1: 'Interior House Painting in Norwood, Massachusetts',
  lede:
    'Walls, ceilings and trim painted around how Norwood houses were really built: plaster-era cottages, mid-century capes and later colonials.',
  intro: [
    'Norwood is an unusually mixed housing town. About a quarter of the homes predate 1939, a similar share was built between 1970 and 1999, and single-family houses make up the largest group. Walk through one interior and then another a mile away and the painting problem changes completely: one has layered plaster and trim with eighty years of coats, the other has flat builder-grade drywall and hollow doors.',
    'That is why an interior estimate in Norwood should start with the age of the house, not the square footage. Prep decides how the job looks next year, and prep is what differs between a 1920s two-family near the center and a 1990s colonial off Route 1A. The sections below walk through what we look at room by room and what you should ask any painter who comes through the door.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Norwood Interior by Its Era',
      paragraphs: [
        'Older Norwood homes, especially those built before 1939 around the center and toward South Norwood, tend to have plaster walls, wide wood casings, picture rails in some rooms and radiators that have been painted over several times. Plaster hairline cracks are normal; loose or hollow-sounding plaster is not, and it needs to be secured or patched before any paint goes on or the crack returns within a season.',
        'Houses from the 1970s through the 1990s are usually drywall with simple colonial or ranch trim. Here the usual issues are tape seams that have started to show, nail pops, textured ceilings, and builder paint that was applied thin. These walls take paint well, but the shortcut that hurts is skipping primer over patched spots, which leaves dull flashing patches under the final coat.',
        'In between sit the capes and ranches of the mid-century years, often with a mix: original plaster in the main rooms and drywall in a later addition or finished basement. The sheen and color have to read as one house even when the substrate changes from room to room.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walkthrough Questions for a Norwood Interior Estimate',
      intro: 'Ask these at the walkthrough. A painter who has done real prep work will answer without hesitating.',
      items: [
        'How will you handle cracked or hollow plaster, and will it be patched or just skimmed over?',
        'Was this house built before 1978, and if so, how will lead-safe practices be applied to the work?',
        'Which surfaces get primer, and does stain-blocking primer go over water marks and smoke or cooking residue?',
        'How are radiators, vents and built-in shelving being masked or removed?',
        'What sheen is proposed for trim versus walls, and why?',
        'How will furniture and floors be protected, and what happens to the rooms you are living in during the work?',
        'Is the ceiling included, and are textured ceilings treated differently?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Norwood Rooms Usually Need Extra Prep',
      intro: 'Problem spots that show up repeatedly in houses of this age mix.',
      items: [
        {
          title: 'Trim with eighty years of buildup',
          text: 'Casings and baseboards in older houses carry many coats. Edges round over and drips harden. Scraping, sanding and filling is what gives a crisp line again.',
        },
        {
          title: 'Basement stairwells and finished lower levels',
          text: 'Homes near the Neponset watershed can carry damp air in lower levels. Painting over an active moisture source fails, so the source is looked at first.',
        },
        {
          title: 'Steamy baths with weak fans',
          text: 'Peeling near the shower and mildew on the ceiling point to missing fan capacity rather than bad paint. A mold-resistant primer helps but does not replace airflow.',
        },
        {
          title: 'Multi-family common stairs and entries',
          text: 'Two-, three- and four-unit buildings, common near the center, have hallways that take hard daily use and need a scrubbable finish.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Norwood Room Gets Painted, in Order',
      intro: 'The order matters; it is what keeps dust off wet paint and lines clean.',
      steps: [
        {
          title: 'Protect and clear',
          desc: 'Furniture is moved to the center and covered, floors are taped and papered, and outlet covers and hardware come off.',
        },
        {
          title: 'Repair the surface',
          desc: 'Cracks, nail pops and dents are opened and filled, then sanded flush. In older homes, loose plaster is stabilized first.',
        },
        {
          title: 'Prime where it counts',
          desc: 'Patches, bare wood and stained areas get primer so the finish coat dries evenly.',
        },
        {
          title: 'Cut in and roll the ceiling first',
          desc: 'Ceilings go before walls so drips land on surfaces that are about to be painted anyway.',
        },
        {
          title: 'Walls, then trim and doors',
          desc: 'Walls get two coats; trim is sanded between coats for a smooth, durable finish.',
        },
        {
          title: 'Walk through together',
          desc: 'Touch-ups are marked in daylight and in the evening light you really use, then masking comes off.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Norwood Living Spaces',
      intro: 'Sheen changes how a wall hides flaws and how it wipes clean.',
      columns: ['Room or surface', 'Common sheen', 'Why it suits', 'Watch out for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and minor flaws', 'Shows stains if not primed first'],
        ['Living areas and bedrooms', 'Matte or eggshell', 'Soft look, forgiving on older plaster', 'Eggshell can highlight uneven patching'],
        ['Kitchens and baths', 'Satin', 'Wipes clean and resists moisture', 'Exaggerates bumps on poorly prepped walls'],
        ['Trim and doors', 'Semi-gloss', 'Hard, cleanable surface for hands and scuffs', 'Needs good sanding or it looks rough'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead-Safe Habits in Pre-1978 Norwood Houses',
      paragraphs: [
        'Because a large share of Norwood’s homes were built before 1978, assume lead paint may be present under later coats. Sanding or scraping old painted surfaces without precautions spreads dust that settles on floors and window sills. Ask any contractor how they contain the work area, clean up and handle debris, and look at the Massachusetts and EPA lead-safe renovation guidance before you hire.',
        'Our related guide on lead paint in older Massachusetts homes explains the basics, and your estimate should say plainly whether the house is likely affected. A painter who shrugs at the question is telling you something.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know whether my Norwood house has lead paint?',
      a: 'If the house was built before 1978, lead may be present under newer coats. Testing by a qualified inspector or with approved test kits is the only way to know, and it is worth doing before sanding or scraping.',
    },
    {
      q: 'Can plaster walls in an older Norwood home be painted without repairs?',
      a: 'Small hairline cracks can be filled and painted. Loose, bulging or hollow-sounding plaster should be repaired first, otherwise the damage tends to come back through new paint.',
    },
    {
      q: 'Is it better to paint all the rooms at once or one at a time?',
      a: 'Doing connected rooms together gives consistent color and sheen and avoids repeated setup. Painting room by room spreads the disruption out; the trade-off is more repeated prep.',
    },
    {
      q: 'What should I do about a stain that keeps bleeding through new paint?',
      a: 'Water, smoke and tannin stains need a stain-blocking primer, and the source must be fixed first. Regular wall paint alone will let them show through again.',
    },
    {
      q: 'Do I have to leave my home while the interior is painted?',
      a: 'Usually not. Most people stay, with rooms closed off in turn. Ventilation matters, and people with respiratory sensitivities may prefer lower-odor products and a plan for which rooms are in use.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Norwood',
      href: '/norwood/cabinet-refinishing',
      note: 'Often scheduled with interior work so kitchen colors match the walls.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What pre-1978 paint means for any interior project.',
    },
    {
      label: 'Interior painting guide for Massachusetts',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'Prep, primers and sequencing in more detail.',
    },
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'The neighboring town, with a different mix of house ages.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'norwood/exterior-painting',
  title: 'Exterior House Painting in Norwood, MA',
  description:
    'Exterior painting in Norwood MA: clapboard and shingle prep, river-valley humidity, freeze-thaw cycles and the season windows that suit paint.',
  h1: 'Exterior Painting for Norwood Homes',
  lede:
    'Scraping, priming and repainting siding, trim and porches for a town where river-valley dampness and hard winters work on every coat.',
  intro: [
    'An exterior paint job in Norwood fights three things: moisture, freeze-thaw movement and sun. The Neponset River is the town’s main drainage and early settlement clustered near it, so many of the older homes sit on low ground where shaded north walls stay damp long after a storm. Wood that stays damp swells, and paint that is applied over it lets go.',
    'The other half is age. Roughly a quarter of the housing predates 1939, and another large share was built in the 1970s through the 1990s. Wood clapboards from the first group and aluminum, vinyl or cedar from the second need very different approaches. This page walks through what to look for before you pick a color.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Norwood Painting Calendar',
      intro: 'Paint cures only inside a temperature and humidity range, so the calendar is part of the plan.',
      items: [
        {
          title: 'Late spring after the Neponset thaw',
          text: 'Walls have dried from the thaw and nights are warming. A strong window for scraping and priming wood that has been exposed all winter.',
        },
        {
          title: 'Summer sun on Norwood walls',
          text: 'Good for most work, but avoid painting in direct sun on hot walls, which makes paint dry too fast. Crews follow the shade around the house.',
        },
        {
          title: 'September and early October on the siding',
          text: 'Cooler and often drier, which many painters favor for finish coats. Watch for night temperatures and dew.',
        },
        {
          title: 'Deep winter for exterior planning',
          text: 'Mostly inspection and planning. Exterior coatings need minimum temperatures to cure, so booking early for spring is smarter than rushing a cold-weather job.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What the River Valley Does to Norwood Paint',
      intro: 'Failure patterns that trace back to water.',
      items: [
        {
          title: 'Peeling on the shaded north wall',
          text: 'Low sun and nearby trees keep this side damp. Mildew and blistering show here first, and it often needs a cleaning and a mildew-resistant coating.',
        },
        {
          title: 'Open joints at corners and window heads',
          text: 'Water gets behind paint where caulk has cracked. Replacing failed caulk before painting stops moisture from lifting the new coat.',
        },
        {
          title: 'Porch decks that hold standing water',
          text: 'Horizontal surfaces collect water and freeze. They need an appropriate porch and floor coating, not wall paint.',
        },
        {
          title: 'Trim near gutters and downspouts',
          text: 'Overflowing gutters soak fascia and the top siding course. Fix the water path or the paint fails again.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Common to Norwood Houses',
      intro: 'The substrate sets the prep and the coating.',
      columns: ['Siding', 'Where you find it', 'Prep', 'Notes'],
      rows: [
        ['Wood clapboard', 'Pre-1939 houses, many near the center and South Norwood', 'Scrape, sand, spot-prime, replace rot', 'Repaints well when kept dry; caulk joints carefully'],
        ['Cedar shingles', 'Capes and some later colonials', 'Wash, then stain or paint', 'Absorbent; stain often lasts differently from paint'],
        ['Vinyl', 'Many 1970s–90s renovations', 'Clean; paint only with vinyl-safe colors', 'Dark colors can cause warping from heat'],
        ['Aluminum', 'Mid-century re-siding', 'Remove chalk, prime bare spots', 'Dents are not fixed by paint'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Freeze-Thaw and What Happens at the Paint Film',
      paragraphs: [
        'Water gets into small gaps, freezes, and expands. Repeated over a Massachusetts winter, that opens hairline cracks and lifts edges of the coating. Paint with flexibility handles this better than hard, thick layers, which is why prep and the number of coats matter more than the most expensive can on the shelf.',
        'On older Norwood houses, the oldest coats may contain lead. Scraping dry paint creates hazardous dust and chips that fall into the soil next to the foundation. Wet scraping, drop cloths that extend past the work area and careful cleanup keep that material out of garden beds and play areas.',
        'If you are choosing materials, our guide to exterior paint for New England weather goes through coating types and why some hold up better here.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Exterior Sequence for a Norwood Clapboard House',
      steps: [
        {
          title: 'Wash the house',
          desc: 'Remove dirt, chalk and mildew. Let the walls dry fully, which can take a day or more in shade.',
        },
        {
          title: 'Scrape and sand failed paint',
          desc: 'Loose paint comes off down to a sound edge, then edges are feathered so they do not telegraph through.',
        },
        {
          title: 'Repair wood and replace caulk',
          desc: 'Soft or rotted boards are patched or replaced, and failed caulk at joints is cut out and renewed.',
        },
        {
          title: 'Prime bare wood and patches',
          desc: 'Primer seals the wood and gives the finish coat something to bond to.',
        },
        {
          title: 'Two finish coats',
          desc: 'Applied in the right temperature range, working with the sun rather than against it.',
        },
        {
          title: 'Detail the trim, doors and porch',
          desc: 'Trim and doors get the hard-wearing finish, and porch surfaces get an appropriate floor coating.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before Choosing an Exterior Painter in Norwood',
      items: [
        'Does the estimate describe scraping, sanding and priming, not just painting?',
        'How will rotted wood be handled: replaced, patched or ignored?',
        'Will the crew wait for walls to dry after washing and rain?',
        'What measures keep paint chips out of the soil if the house predates 1978?',
        'Which coating is proposed for the siding material you actually have?',
        'How are shrubs, gutters, windows and walkways protected?',
        'Is the color a good match for the neighborhood, and have you tested a sample on the wall?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What month is best to paint the outside of a house in Norwood?',
      a: 'Late spring through early fall are the usual windows, since coatings need moderate temperatures and dry surfaces. Within that, many painters like early fall for cool, dry days.',
    },
    {
      q: 'Why does the paint on the north side of my house peel first?',
      a: 'That side stays shaded and damp, so moisture and mildew attack the coating sooner. Cleaning, drying and a mildew-resistant coating help, and so does trimming back plants.',
    },
    {
      q: 'Is it safe to repaint my vinyl-sided Norwood house?',
      a: 'It can be, with a vinyl-safe color and the right product. Dark colors absorb heat and can warp vinyl, so lighter shades are safer.',
    },
    {
      q: 'Should I replace rotted trim before painting?',
      a: 'Yes. Paint hides rot only briefly. Soft wood holds moisture and the new paint will fail around it.',
    },
    {
      q: 'How long should an exterior paint job last in this area?',
      a: 'It depends on prep, exposure and the coating. South and west walls usually age faster than shaded ones, and good prep stretches the time between repaints.',
    },
  ],
  links: [
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Coating types and how they handle freeze-thaw.',
    },
    {
      label: 'Interior painting in Norwood',
      href: '/norwood/interior-painting',
      note: 'Inside work often follows the exterior in the same year.',
    },
    {
      label: 'Exterior painting in Walpole area neighbors: Needham',
      href: '/needham/exterior-painting',
      note: 'A comparable suburban housing mix next door.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your siding and trim.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'norwood/cabinet-refinishing',
  title: 'Cabinet Refinishing in Norwood, MA Kitchens',
  description:
    'Cabinet refinishing for Norwood MA kitchens: older wood boxes, 1970s–90s builder cabinets, multi-unit kitchens, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Norwood',
  lede:
    'Sanding, priming and spraying or brushing a hard finish onto the cabinets you already have, matched to the kitchen layouts common in Norwood homes.',
  intro: [
    'Norwood kitchens fall into a few clear groups. Pre-1939 houses often have small, enclosed kitchens with solid wood doors and many layers of old paint. The 1970s through 1990s brought builder-grade cabinets, usually thin veneers or laminates, with oak-look fronts. And the town’s two-, three- and four-unit buildings near the center often have compact kitchens that are used hard and need a durable finish.',
    'Each group refinishes differently, and each has a point where replacing makes more sense. This page is about telling those apart so you spend where it matters.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Norwood Decision Table',
      columns: ['Condition', 'Refinish makes sense when', 'Replace makes sense when'],
      rows: [
        ['Solid wood boxes', 'Frames are square and sound; only the finish is worn', 'Boxes are water-damaged or sagging'],
        ['Veneer or laminate fronts', 'Surface is intact and edges are not peeling', 'Laminate is lifting or the core is swollen'],
        ['Layout', 'You like how the kitchen works', 'The layout wastes space or blocks traffic'],
        ['Hardware and hinges', 'They can be swapped or updated', 'Doors are cracked through or warped'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Cabinet Doors',
      intro: 'A durable finish depends on the work nobody sees.',
      steps: [
        {
          title: 'Label and remove',
          desc: 'Doors and drawer fronts are numbered, hinges and pulls removed, so everything goes back where it came from.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Years of cooking residue sit on the surfaces nearest the range. Paint over grease fails, so it comes off first.',
        },
        {
          title: 'Sand and fill',
          desc: 'Existing finish is scuffed for adhesion, and dings and open grain are filled where a smooth look is wanted.',
        },
        {
          title: 'Bonding primer',
          desc: 'A primer made for slick and previously finished surfaces locks onto the cabinet face.',
        },
        {
          title: 'Finish coats',
          desc: 'Thin coats are built up with light sanding between them to produce a hard, even surface.',
        },
        {
          title: 'Cure and reinstall',
          desc: 'Doors rest before heavy use. Soft-close hinges and new pulls can go on at this point.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak-Look Builder Cabinets From the 1970s to 1990s',
      paragraphs: [
        'A large part of Norwood’s housing went up between 1970 and 1999, and many of those kitchens still have their original honey-oak style cabinets. The grain on oak is open and shows through paint unless it is filled, so you decide early whether you want a smooth painted look or a visible grain.',
        'Cathedral-arch doors and raised panels also trap finish in the corners. Careful brushing or spraying avoids drips in those details, and updating the hardware often changes the look more than the color alone.',
        'Layout is a separate question. If the work triangle is awkward, a new finish will not fix it, and the cost of a replacement should be weighed against the ongoing annoyance.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Surfaces That Take Special Care',
      items: [
        {
          title: 'Laminate and thermofoil',
          text: 'These need a primer designed for slick plastics. If the thermofoil is peeling, refinishing is not a reliable fix.',
        },
        {
          title: 'Cabinets beside the stove',
          text: 'Heat and grease wear the finish fastest here, so the prep and the choice of coating matter most on these doors.',
        },
        {
          title: 'Layered paint on older solid wood',
          text: 'Doors in pre-1939 kitchens may carry decades of coats and may include lead. Lead-safe sanding practices are important.',
        },
        {
          title: 'Compact kitchens in multi-family buildings',
          text: 'Hard daily use calls for a tough finish, and fast turnaround matters if the unit is rented.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to a Cabinet Refinisher',
      items: [
        'Will the doors be removed and finished off site, or painted in place?',
        'Which primer and topcoat are being used, and how do they handle humidity and cleaning?',
        'How is open-grain oak handled, filled or left visible?',
        'Are the boxes sprayed or brushed, and how are floors and counters protected?',
        'How long until the doors can be used normally?',
        'Is the hardware replaced, and are hinges adjusted so doors close evenly?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Norwood Life',
      items: [
        {
          title: 'Before holiday hosting',
          text: 'Allow extra days of curing so the finish is hard before heavy use.',
        },
        {
          title: 'Sticky July kitchens',
          text: 'High humidity slows drying. Ventilation and patience help the coating cure properly.',
        },
        {
          title: 'Dry heated rooms in January',
          text: 'Dry indoor air helps drying, but keep rooms warm enough for the coating to cure.',
        },
        {
          title: 'When selling the house',
          text: 'Refinished cabinets can refresh a dated kitchen for much less than replacing them.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will a smooth painted look hide the grain on my 1980s oak doors?',
      a: 'Yes, but the open grain must be filled or it will show through. If you like a visible grain, a stain or glaze is a different route.',
    },
    {
      q: 'How long should a refinished kitchen finish hold up before touch-ups?',
      a: 'It depends on preparation, the coating system and how the kitchen is used. Careful prep and a hard finish matter more than the color chosen.',
    },
    {
      q: 'Will my kitchen be unusable during refinishing?',
      a: 'It is limited, not gone. Doors come off, so open shelving and temporary arrangements are common for several days.',
    },
    {
      q: 'Does refinishing make sense for a landlord with a Norwood two-family?',
      a: 'It can be, since it is quicker and cheaper than replacement. Choose durable finishes and standard colors.',
    },
    {
      q: 'Can cabinet boxes be refinished inside as well?',
      a: 'The interior is usually left alone unless it is damaged or the owner wants it painted. The visible faces get most of the work.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A general comparison of the two routes.',
    },
    {
      label: 'Interior painting in Norwood',
      href: '/norwood/interior-painting',
      note: 'Match wall color to your new cabinet finish.',
    },
    {
      label: 'Cabinet refinishing in Wellesley',
      href: '/wellesley/cabinet-refinishing',
      note: 'A neighboring town with larger, newer kitchens.',
    },
    {
      label: 'Start a free estimate',
      href: '/contact',
      note: 'Send photos of your kitchen with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'norwood/commercial-painting',
  title: 'Commercial Painting in Norwood, MA',
  description:
    'Commercial painting in Norwood MA: downtown brick storefronts, Route 1 retail, offices and multi-unit buildings, scheduled around occupied space.',
  h1: 'Commercial Painting for Norwood Businesses',
  lede:
    'Storefronts, offices, retail and multi-unit buildings painted around opening hours, tenants and the way each Norwood building is used.',
  intro: [
    'Norwood’s commercial life is spread over a few different settings. The town center grew with brick business blocks and Gothic Revival public buildings, Route 1 and Route 1A carry roadside retail and offices, and the center also has small multi-family buildings that act as small commercial properties for their owners.',
    'Each setting has its own constraint. A storefront can lose customers while scaffolding blocks the door; an office has to stay open; a landlord wants a repaint between tenants. Planning around those constraints is most of the job.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Norwood',
      items: [
        {
          title: 'Brick storefronts in the center',
          text: 'Brick holds moisture, so paint on masonry needs breathable coatings. Wood storefront trim, signs and cornices take the most weathering.',
        },
        {
          title: 'Route 1 and Route 1A retail',
          text: 'Larger frontages, loading areas and parking lots. Traffic spray and dust mean regular washing before any coating goes on.',
        },
        {
          title: 'Office suites and professional space',
          text: 'Interior walls in occupied space call for low-odor products and after-hours scheduling.',
        },
        {
          title: 'Small multi-family and mixed-use buildings',
          text: 'Common stairs, entries and hallways need washable finishes, and tenants need notice about access.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Masonry and Wood Storefronts in a Brick Downtown',
      paragraphs: [
        'Historic brick can trap moisture if it is sealed with the wrong coating. A film-forming paint on old brick can hold water inside the wall and cause spalling, so the choice between leaving brick bare, using a breathable masonry coating or repainting an existing paint layer should be deliberate.',
        'Painted wood trim and storefront frames are different. They shed water poorly where horizontal surfaces collect it, so priming, caulking and good detailing at sills and cornices decide how long the finish lasts.',
        'Signage and awnings often need to be protected or temporarily removed. Agree on this in writing before the work begins.',
        'Parking and deliveries matter too. A storefront on a busy road such as Route 1A or Washington Street may have little curb space, so lifts, ladders and material staging need a plan that keeps customers and delivery trucks moving.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Staging a Job Around an Open Business',
      steps: [
        {
          title: 'Walk the site with the manager',
          desc: 'Identify peak hours, deliveries, entrances and areas that cannot be closed.',
        },
        {
          title: 'Choose the work window',
          desc: 'Evenings, early mornings, weekends or closed days depending on the business.',
        },
        {
          title: 'Zone the building',
          desc: 'Work in sections so most of the space stays usable while one area is painted.',
        },
        {
          title: 'Control dust, odor and access',
          desc: 'Barriers, signage, ventilation and low-odor products reduce disruption.',
        },
        {
          title: 'Final walk and punch list',
          desc: 'Touch-ups are agreed before masking and protection are removed.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Business Calendar for Painting in Norwood',
      items: [
        {
          title: 'Slow weeks in January and February',
          text: 'Early in the year is a common time for interior refreshes when foot traffic dips.',
        },
        {
          title: 'Spring and summer exteriors',
          text: 'Good weather for storefronts and building exteriors, and for lot-adjacent work.',
        },
        {
          title: 'Fall deadline before cold nights',
          text: 'Finish exterior work before cold sets in and before holiday trade begins.',
        },
        {
          title: 'Between one lease and the next',
          text: 'Landlords often repaint units between leases, so a short turnaround is the priority.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Norwood Commercial Surface',
      columns: ['Surface', 'Typical need', 'Coating approach', 'Caution'],
      rows: [
        ['Interior office walls', 'Low odor, easy touch-up', 'Washable matte or eggshell', 'Schedule around staff'],
        ['Hallways and stairs', 'Scuff and cleaning resistance', 'Satin or semi-gloss', 'Maintain safe access'],
        ['Exterior masonry', 'Breathable protection', 'Masonry-rated coating', 'Do not seal in moisture'],
        ['Metal doors and rails', 'Rust resistance', 'Rust-inhibiting primer and enamel', 'Remove loose rust first'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Commercial Estimate Checklist for Norwood Owners',
      items: [
        'Are work hours and phasing written into the estimate?',
        'Is the property owner or the tenant responsible for color approval?',
        'How will entrances stay open and safe during work?',
        'What is the plan for odor and dust in occupied rooms?',
        'Is the building older than 1978, and how will lead-safe practices apply?',
        'Who handles signage, fixtures and landscaping near the walls?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Norwood shop stay open while it is being painted?',
      a: 'Often yes, by working in zones and outside business hours. It takes planning with the manager and clear signage for customers.',
    },
    {
      q: 'Should old brick be painted?',
      a: 'It depends. Painting brick is hard to reverse and the wrong coating can trap moisture. Breathable products and a careful assessment come first.',
    },
    {
      q: 'Who pays for repainting a leased space?',
      a: 'It is set by the lease. Many leases require a return to a neutral color; check the document before scheduling.',
    },
    {
      q: 'How do low-odor paints compare for offices?',
      a: 'They reduce smell and let people return sooner, but airflow and scheduling still matter in occupied rooms.',
    },
    {
      q: 'Is exterior commercial painting weather dependent?',
      a: 'Yes. Coatings need suitable temperatures and dry surfaces, so schedules include weather days.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and contractor questions for business owners.',
    },
    {
      label: 'Exterior painting in Norwood',
      href: '/norwood/exterior-painting',
      note: 'Siding and trim techniques that also apply to small mixed-use buildings.',
    },
    {
      label: 'Commercial painting in Braintree',
      href: '/braintree/commercial-painting',
      note: 'A nearby town with a large retail district.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe your building and hours with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const norwoodHub: LocalPage = {
  key: 'norwood',
  title: 'Painters in Norwood, MA: Interior, Exterior & More',
  description:
    'Painting in Norwood MA: how the town’s mix of older cottages, 1970s–90s colonials and downtown brick buildings shapes each paint project.',
  h1: 'Painting Services in Norwood, Massachusetts',
  lede:
    'A guide to painting in a Neponset River town with older neighborhoods, newer subdivisions and a brick-built center.',
  intro: [
    'Norwood sits in Norfolk County, with ZIP code 02062, and its housing runs from pre-1939 homes to subdivisions built in the last decades of the twentieth century. Route 1, Route 1A and Route 109 carry traffic and business through town, while the center keeps a core of brick blocks and public buildings from the early 1900s.',
    'That variety means no single painting approach fits the whole town. Below is an overview of how the work differs, with links to pages on each service.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built in Layers',
      paragraphs: [
        'The Massachusetts Historical Commission’s town survey describes early settlement along the Neponset River near Old Post Road, now Pleasant Street in South Norwood, and a center that grew into a brick commercial district. Later growth moved outward, and today roughly a quarter of the homes predate 1939 while about the same share was built from 1970 to 1999.',
        'For a homeowner, the practical meaning is simple: ask the age of the building before you talk color. It decides prep, lead-safety, and which products are appropriate.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Different Norwood Questions',
      items: [
        {
          title: 'Interior work',
          text: 'Plaster and trim in older houses, drywall in newer ones. See interior painting in Norwood.',
        },
        {
          title: 'Exterior work',
          text: 'River-valley dampness, shaded walls and freeze-thaw. See exterior painting in Norwood.',
        },
        {
          title: 'Cabinets',
          text: 'Oak-era kitchens and compact multi-unit kitchens. See cabinet refinishing in Norwood.',
        },
        {
          title: 'Commercial',
          text: 'Downtown brick, roadside retail and offices. See commercial painting in Norwood.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'First Steps Before Painting a Norwood Property',
      items: [
        'Find out the year your building was built.',
        'Decide whether the work is cosmetic or tied to a moisture or repair problem.',
        'Ask each contractor how they handle lead-safe prep on a pre-1978 building.',
        'Collect photos of rooms, siding or the storefront for your estimate request.',
        'Think about timing: season for exteriors, business hours for commercial work.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Form to Finished Norwood Job',
      steps: [
        {
          title: 'Send the request form',
          desc: 'Describe the property, the rooms or surfaces and any known problems.',
        },
        {
          title: 'Site visit and scope',
          desc: 'The contractor looks at surfaces, ages and access and writes up what will be done.',
        },
        {
          title: 'Choose colors and sheens',
          desc: 'Test samples in your own light before committing.',
        },
        {
          title: 'Prep and paint',
          desc: 'The prep decides the finish, so it should be visible in the scope.',
        },
        {
          title: 'Walkthrough',
          desc: 'Agree on touch-ups before the job is closed.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Norwood Through the Painting Year',
      items: [
        { title: 'Spring checks', text: 'Inspect for winter damage on siding, porches and trim, then book exterior work while crews have openings.' },
        { title: 'Summer work', text: 'Prime time for siding and trim, with crews following the shade around each house so paint does not dry too fast.' },
        { title: 'Autumn push', text: 'Finish exteriors early before cold nights, and begin interior projects as windows close for the season.' },
        { title: 'Cold-season interiors', text: 'Interior work and cabinets suit the heated months, and winter is the time to plan and book spring exterior projects.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Older Norwood Homes and Lead Safety',
      paragraphs: [
        'Norwood’s older streets include wood-frame cottages, two-families and capes where the original paint has been recoated many times. Windows, doors, porch rails and trim are the usual places where old lead-based coats survive, because those surfaces were painted most often and rub against each other. Plan for containment, wet methods and thorough cleanup there.',
        'Any building from before 1978 may have lead paint under newer coats, and Norwood has plenty of them. Disturbing it carelessly spreads dust. Read the Massachusetts lead guidance, ask contractors about their method, and use the lead paint article on this site as a starting point.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What ZIP code covers Norwood, MA?',
      a: 'Norwood is covered by 02062. Use it when requesting estimates so the contractor can plan the visit, and mention which part of town the building is in, such as the center or South Norwood, since access and building age often differ between them.',
    },
    {
      q: 'Which painting service should come first on an older Norwood house?',
      a: 'Exterior water problems first, then interior. Fixing leaks and wet walls protects the interior paint you apply afterward.',
    },
    {
      q: 'Does painting differ in South Norwood versus the center?',
      a: 'The building types differ: older homes near the river and compact multi-family buildings near the center call for more prep than newer subdivisions.',
    },
    {
      q: 'How do I ask for a painting estimate?',
      a: 'Use the online form on this site and include the address area, the type of work and photos if possible.',
    },
    {
      q: 'Can one contractor handle both my kitchen cabinets and my walls?',
      a: 'Yes, and combining them keeps colors coordinated and reduces the number of setups in your home.',
    },
  ],
  links: [
    { label: 'Interior painting in Norwood', href: '/norwood/interior-painting', note: 'Rooms, plaster, drywall and trim.' },
    { label: 'Exterior painting in Norwood', href: '/norwood/exterior-painting', note: 'Siding, trim and porches.' },
    { label: 'Cabinet refinishing in Norwood', href: '/norwood/cabinet-refinishing', note: 'Kitchen refinishing options.' },
    { label: 'Commercial painting in Norwood', href: '/norwood/commercial-painting', note: 'Storefronts, offices and multi-unit buildings.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The online form is the way to start.' },
  ],
};

export const norwoodPages: LocalPage[] = [interior, exterior, cabinets, commercial];
