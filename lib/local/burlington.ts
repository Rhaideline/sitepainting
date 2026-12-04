import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BURLINGTON, MA: research notes.
 *
 * Sources: Wikipedia, Burlington, Massachusetts (ZIP codes 01803 and 01805;
 * growth 1955 to 1965 after Route 128; Town Common and Simonds Park; Francis
 * Wyman House dated 1666; Mill Pond Conservation Area; Landlocked Forest;
 * Mary Cummings Park; Greenleaf Mountain 290 ft and Great Meadow 150 ft;
 * Ipswich, Mystic and Shawsheen watersheds; Burlington Mall opened 1968 per
 * Patch and the SAH Archipedia summary). The town website and mass.gov pages
 * could not be opened, so no local rule is stated as a PermitFact. Only the
 * EPA RRP page was opened.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA says anyone paid to disturb painted surfaces in a home, childcare facility or preschool built before 1978 must be certified and must have trained employees.',
    'The page states that this covers every firm, sole proprietorships included.',
    'In general the rule does not apply to a homeowner working on their own pre-1978 house, but it does apply if any part of the home is rented, if a childcare center operates in it, or if the house is bought, renovated and sold for profit.',
    'Massachusetts is one of the states EPA lists as authorized to run its own program, so the state side of the rules deserves a check too.',
  ],
};

const EPA_COMMERCIAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA names childcare facilities and preschools built before 1978 as covered spaces, so paint work in an older daycare suite calls for a lead-safe certified firm.',
    'Property management companies that perform or claim to perform paint-disturbing work in covered buildings have to become certified firms themselves.',
    'An office, retail or lab suite in a building constructed after 1977 falls outside the 1978 threshold on that page.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'The federal threshold is the year 1978. Burlington grew fastest between 1955 and 1965, so a large part of its older houses sits on the covered side of that line.',
    'EPA says a paid crew, a landlord or a house flipper is inside the rule, while an owner painting their own home is generally outside it.',
  ],
};

export const burlingtonProfile: CityProfile = {
  slug: 'burlington',
  county: 'Middlesex County',
  zips: ['01803', '01805'],
  areas: ['Town Common and Simonds Park area', 'Burlington Mall district', 'Route 128 office corridor', 'Mill Pond area'],
  housing:
    'Burlington was farmland until the highway era. Wikipedia reports that between 1955 and 1965 it was the fastest growing town in Massachusetts, with its population tripling in one five-year stretch as housing and retail went up after Route 128 was built. That means a big share of the housing stock is postwar: capes, ranches and split-levels from the boom years, with later colonials, townhouses and condominiums added around them, and a few very old survivors such as the Francis Wyman House, dated to 1666.',
  ground:
    'The town is small, about 11.9 square miles, and mostly gently rolling: Greenleaf Mountain tops out at 290 feet and the Great Meadow is the low point at 150 feet. Streams drain to three river systems, the Ipswich, the Mystic and the Shawsheen. Mill Pond Reservoir, holding about 500 million gallons, is the largest body of water. Low wet ground, mature woods and conservation land mean shade and damp on many lots, which matters for mildew on siding and trim.',
  landmarks: [
    'Town Common and Simonds Park',
    'Burlington Mall (opened 1968)',
    'Mill Pond Conservation Area',
    'Burlington Landlocked Forest',
    'Mary Cummings Park',
    'Francis Wyman House',
    'Burlington Sculpture Park',
    'Burlington Historical Museum',
  ],
  roads: ['Route 128 / I-95', 'Route 3', 'Route 3A', 'Cambridge Street', 'Lexington Street', 'Middlesex Turnpike', 'Wall Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'burlington/interior-painting',
  title: 'Interior Painting in Burlington, MA | Mass Painters Pro',
  description:
    'Interior painting for Burlington, MA homes: postwar capes, ranches and split-levels, trim and ceiling repair, and lead-safe prep. Free estimate form.',
  h1: 'Interior House Painting in Burlington, Massachusetts',
  lede:
    'Room-by-room painting for a town built mostly in one fast burst: small postwar rooms, plaster and drywall side by side, and trim that has seen decades of coats.',
  intro: [
    'Burlington changed faster than almost any town in Massachusetts. Wikipedia reports that from 1955 to 1965 it was the fastest growing town in the state, and the population tripled within a single five-year stretch once Route 128 opened the farmland to builders. Walk the side streets off Cambridge Street and Lexington Street and you can read that history in the houses: compact capes, ranches and split-levels from the boom years, with later colonials and townhouses mixed in.',
    'For a painter that history sets the checklist. Postwar rooms are modest, ceilings often carry old texture, trim has been repainted many times and some surfaces still hold paint from before 1978. A good interior job here is mostly preparation, and this page explains what that preparation involves and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Rooms in a Boom-Years Burlington House',
      paragraphs: [
        'Houses built fast tend to share quirks. Bedrooms in a ranch or cape are often small, hallways are narrow and closets are many, which means a lot of cut-in line per square foot of floor. Painting a three-bedroom ranch is rarely a one-day job simply because every room has a door, a closet, a window and a baseboard to cut around.',
        'Wall surfaces vary. Some homes from this era have plaster over lath, others have early gypsum board with visible seams, and kitchens and baths may have been refinished or extended later. Where an old plaster wall meets a newer drywall addition, the two soak up paint differently, and unprimed patches show through as dull rectangles. Priming the repairs separately, then coating the whole wall, is how that is avoided.',
        'Split-levels add another detail: a stairwell with tall walls and a ceiling you cannot reach from the floor. Staging or scaffold planks, drop cloths down the stairs and a plan for the top landing all belong in the quote conversation rather than appearing as a surprise on day two.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Surface Prep Worth Insisting On Before Paint Touches the Wall',
      intro: 'These are the steps that decide whether a Burlington interior still looks right in five years.',
      items: [
        'Scrape and sand loose paint on trim, then spot-prime bare wood and bare plaster.',
        'Fill nail pops and hairline cracks, and let compound dry before sanding.',
        'Wash kitchen and bath walls to remove grease and soap film that stop paint from bonding.',
        'Use a stain-blocking primer over water marks, smoke or marker, not just two coats of wall paint.',
        'Caulk the gap between trim and wall so the finished line is crisp.',
        'Cover floors and move or wrap furniture before any sanding starts.',
        'Label outlet and switch plates as they come off so they return to the right room.',
        'Agree in writing which rooms, closets, ceilings and trim are in the job.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Paint in Burlington Homes: What the Federal Rule Says',
      intro:
        'With so much of the housing built during the 1955 to 1965 boom, older paint layers are a normal part of an interior project here. This is the federal rule that governs paid work on them.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'Four Wall and Ceiling Problems Common to Postwar Rooms',
      intro: 'Problems you can check for yourself before asking for an estimate.',
      items: [
        {
          title: 'Textured ceilings with a past',
          text: 'Spray or swirl texture from later decades holds dust and hides repairs. Scraping it is a separate decision from painting it, and it should be agreed before work starts.',
        },
        {
          title: 'Window-wall condensation lines',
          text: 'A gray or dark band at the top of an outside wall or around a window often means moisture, not dirt. Painting over it without finding the cause brings it back.',
        },
        {
          title: 'Cracks at doorframe corners',
          text: 'Diagonal cracks from the top corners of doors and windows are a sign of normal settling in older framing. Flexible filler and a skim of primer last longer than plain spackle.',
        },
        {
          title: 'Layered trim that has lost its edges',
          text: 'Baseboards and casings repainted many times lose crisp profiles. Sanding back to a smooth surface, or stripping where needed, restores the shape before new paint is applied.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Burlington Interior Job Typically Unfolds',
      intro: 'A realistic order of work for a whole-floor repaint.',
      steps: [
        {
          title: 'Walk-through with a notebook',
          desc: 'Every room is checked for cracks, stains, soft plaster and trim condition, and the notes become the scope. Photos help you compare bids that cover the same work.',
        },
        {
          title: 'Choosing colors in your own light',
          desc: 'Rooms with small windows or tree shade read darker than a paint chip suggests. Sample patches on two walls and look at them morning and evening.',
        },
        {
          title: 'Protect, then repair',
          desc: 'Floors and furniture get covered first, then holes, cracks and loose trim are fixed so dust from sanding does not land on fresh paint.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Patches, bare wood and stained areas get primer. Skipping this step is the usual reason a finished wall looks blotchy under side light.',
        },
        {
          title: 'Ceilings, walls, then trim',
          desc: 'Working top to bottom keeps drips off finished surfaces. Trim and doors go last, with enough drying time before closets are used again.',
        },
        {
          title: 'Final walk and touch-ups',
          desc: 'A walk-through in daylight catches missed spots and roller marks while tape and drop cloths are still in place.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes by Room for Burlington Floor Plans',
      intro: 'Sheen is a practical choice as much as a style one.',
      columns: ['Room', 'Usual finish', 'Why', 'Watch for'],
      rows: [
        ['Hallways and stairwells', 'Eggshell or satin', 'Scuffs wipe off, and the sheen hides roller texture on tall walls.', 'Lap marks on a long wall painted in stages.'],
        ['Bedrooms', 'Flat or matte', 'Hides wall imperfections in older drywall and plaster.', 'Marks from furniture are harder to clean.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Steam and splatter need a washable surface.', 'Poor prep under a glossy coat shows every flaw.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Takes hand contact and cleaning best.', 'Brush marks if the surface was not sanded smooth.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'My Burlington house went up in the 1960s. Should I worry about old paint before repainting indoors?',
      a: 'It is worth taking seriously. Paint applied before 1978 may contain lead, and EPA says anyone paid to disturb painted surfaces in a pre-1978 home must be certified and use trained employees. Ask any painter how they handle sanding, dust containment and cleanup in an older house before you hire.',
    },
    {
      q: 'How many days does it take to paint the inside of a split-level?',
      a: 'There is no single answer. Time depends on the number of rooms, how much repair the walls need and whether ceilings and trim are included. Ask for a day-by-day plan that names which rooms are being worked on each day.',
    },
    {
      q: 'Is it worth painting the ceiling at the same visit as the walls in a Burlington house?',
      a: 'Often, yes. A fresh wall under a yellowed ceiling shows the contrast, so kitchens, baths and hallways usually look best when both are done together.',
    },
    {
      q: 'Can I stay in my Burlington house while the rooms are painted?',
      a: 'Most people do, because crews usually work room by room. If anyone at home has breathing trouble, ask about low-odor products and ventilation first.',
    },
    {
      q: 'Why does the paint on my ranch’s walls look patchy after only one coat?',
      a: 'Patchiness usually comes from uneven absorption where repairs or old plaster meet newer drywall. Spot priming those areas and applying a full finish coat over the whole wall evens it out.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Burlington',
      href: '/burlington/exterior-painting',
      note: 'Siding and trim work for the same postwar houses, with notes on shade and damp.',
    },
    {
      label: 'Cabinet refinishing in Burlington',
      href: '/burlington/cabinet-refinishing',
      note: 'Kitchen updates that pair well with a full repaint.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what older paint layers mean for a project.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send room details through the form and describe what you want changed.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'burlington/exterior-painting',
  title: 'Exterior Painting in Burlington, MA: Siding and Trim',
  description:
    'Exterior house painting in Burlington, MA: shade and damp from woods and wetlands, freeze-thaw on postwar siding, and the best season windows.',
  h1: 'Exterior Painting for Burlington, MA Homes',
  lede:
    'Siding, trim, doors and decks painted for a town of woods, ponds and wet meadows, where shade and moisture decide how long a coat lasts.',
  intro: [
    'Burlington looks suburban from Route 128, but a lot of it is wooded. Mill Pond Conservation Area covers more than 140 acres, the Landlocked Forest runs to 270 acres shared with neighboring towns, Mary Cummings Park adds 216, and the town drains toward the Ipswich, Mystic and Shawsheen river systems. Low ground such as the Great Meadow sits at about 150 feet while Greenleaf Mountain reaches 290, so houses a few streets apart can live in very different conditions.',
    'That mix matters outside. A north wall under oaks stays damp for days after rain, while a south-facing garage door bakes and fades. Paint on a Burlington house usually fails first in the places that stay wet, and this page lays out where to look, how to prepare each surface and which months give a coating the best chance of curing.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'When the Weather Lets an Exterior Coat Actually Cure',
      intro: 'A practical calendar for painting outside in eastern Massachusetts.',
      items: [
        {
          title: 'Late May, once nights stay mild',
          text: 'Wood has dried out from winter and humidity is moderate. This is the first good window, but watch for rain forecasts and pollen on wet surfaces.',
        },
        {
          title: 'July days that follow the shade',
          text: 'Work follows the shade around the house so paint is not applied to hot siding in direct sun. Early morning dew on shaded walls can delay starts.',
        },
        {
          title: 'Crisp weeks before the first frost',
          text: 'Cooler, drier air is often the best of the year for finishes. The risk is shorter days, so late-day coats may not dry before evening dew.',
        },
        {
          title: 'Once leaves are down and frost returns',
          text: 'Most exterior paints have minimum temperature limits printed on the can. Treat winter exterior painting as the exception and check the label for what each product allows.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First Around Burlington’s Woods and Wet Ground',
      intro: 'Look for these patterns before you ask for quotes.',
      items: [
        {
          title: 'Mildew on shaded north walls',
          text: 'Dark or green film under trees is mildew or algae. It must be washed off before painting, or it grows through the new coat.',
        },
        {
          title: 'Peeling at the bottom of corner boards',
          text: 'End grain soaks up water from splash and snow. Peeling here usually means moisture is moving through the wood, and the board may need repair, not just a coat.',
        },
        {
          title: 'Window sills that blister',
          text: 'Horizontal surfaces hold water. Blisters on sills and the lower sash rail point to failed caulk or bare wood that needs priming.',
        },
        {
          title: 'Fading on south and west faces',
          text: 'Sun breaks down color and the binder over time. A chalky surface that leaves residue on your hand needs cleaning and a bonding primer before topcoat.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Postwar Siding: What Is Under the Paint on a 1960s House',
      paragraphs: [
        'Houses built during the 1955 to 1965 growth years commonly carry wood clapboard, wood shingle, or a siding laid over the original boards in a later decade. Each takes paint differently. Clapboard with many old layers can be heavily built up and may need sanding or scraping back to sound paint. Shingles need a brush or sprayer worked into the joints. Aluminum or vinyl siding is a different job entirely and needs its own preparation.',
        'Because these houses can pre-date 1978, scraping and sanding exterior paint is also the point where lead-safe practices apply for paid work. That means plastic sheeting under the work area, controlled sanding and a thorough cleanup of the ground around the foundation, particularly where children play.',
        'Ask any bidder what they plan to do with the old paint, how they protect shrubs and soil, and what method they use on rotted trim. A bid that says only “scrape and paint” leaves too much unsaid.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint Outside: The EPA Rule in Plain Terms',
      intro: 'Exterior preparation creates the most paint dust, which is why the federal rule matters here.',
      permit: EPA_RRP,
    },
    {
      kind: 'compare',
      heading: 'Siding Types on Burlington Houses and How Each Is Prepared',
      columns: ['Siding', 'Preparation', 'Common issue', 'Notes'],
      rows: [
        ['Wood clapboard', 'Scrape, sand, spot prime, caulk joints', 'Peeling at lower courses', 'Repair rot before painting, not after.'],
        ['Wood shingle', 'Wash, light sand, prime bare areas', 'Cupped or split shingles', 'Replace badly split pieces so water does not enter.'],
        ['Vinyl or aluminum', 'Wash and use a bonding primer if painting at all', 'Color chalking', 'Check product guidance on dark colors over vinyl.'],
        ['Composite or fiber cement', 'Wash and prime cut edges', 'Failing caulk at joints', 'Different from wood: follow the maker’s paint advice.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Contractor Before an Exterior Job on Your Street',
      items: [
        'How will you deal with mildew on the shaded sides, and is washing included?',
        'Which boards and sills are rotted, and who repairs them?',
        'What primer is planned for bare wood and for chalky surfaces?',
        'How many coats are included on siding, trim, doors and the garage door?',
        'What is the plan for rain delays and morning dew?',
        'How will shrubs, soil and the driveway be protected during scraping?',
        'Is the house built before 1978, and how will lead-safe work be handled?',
        'How will color be approved before the first wall is coated?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Burlington house need repainting outside?',
      a: 'It depends on exposure, siding and the earlier prep, not a fixed number of years. Shaded and rain-wet sides wear faster than sunny ones. Check for peeling, chalking and open caulk lines each spring, then plan around what you find.',
    },
    {
      q: 'Can paint go over mildew if I wash it first?',
      a: 'Wash first with a mildew-appropriate cleaner, rinse well and let the wall dry fully. Painting over damp or lightly cleaned surfaces lets growth return under the new film.',
    },
    {
      q: 'Is it better to paint a house with trees close to the walls?',
      a: 'It can be, but trim back branches that rub on siding and keep gutters clear. Close trees keep walls shaded and damp, so careful preparation matters more than the brand of paint.',
    },
    {
      q: 'Why is paint peeling off my garage door in Burlington?',
      a: 'Garage doors expand and contract with temperature and often face the sun. Peeling usually points to a poor bond from the last coat, so removal of loose paint and a suitable primer for the door material are the repair.',
    },
    {
      q: 'Do I have to be home while the outside is painted?',
      a: 'Usually not, but crews need access to outdoor faucets, gates and sometimes the garage. Agree on pets, cars and window access before the first day.',
    },
    {
      q: 'Should I paint or replace damaged siding?',
      a: 'Paint can cover sound siding that has weathered, but rot, cracking and moisture behind boards need repair first. A contractor should be able to show you where the damage is and explain why.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Burlington',
      href: '/burlington/interior-painting',
      note: 'Inside-the-house prep for the same postwar homes.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product types and what freeze-thaw and humidity do to them.',
    },
    {
      label: 'Exterior painting in Framingham',
      href: '/framingham/exterior-painting',
      note: 'A neighboring metro-west town with a different mix of housing ages.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Describe your siding, height and trouble spots in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'burlington/cabinet-refinishing',
  title: 'Cabinet Refinishing in Burlington, MA | Mass Painters Pro',
  description:
    'Kitchen cabinet refinishing in Burlington, MA: original wood boxes in postwar kitchens, spray finishes, and when refinishing beats replacing.',
  h1: 'Kitchen Cabinet Refinishing in Burlington, MA',
  lede:
    'Refinishing for solid, well-built cabinet boxes in the capes, ranches and split-levels that fill Burlington’s postwar streets.',
  intro: [
    'Many Burlington kitchens date from the years when the town was building fastest. Wikipedia puts the boom between 1955 and 1965, and the houses from that period often have small, efficient kitchens with plain-faced wood cabinets. Those boxes were frequently built from solid stock, which means they can outlast a new set made from particleboard, even when the doors look tired.',
    'Refinishing keeps that structure and changes the surface. It also avoids the cost and disruption of tearing out counters, flooring and plumbing connections. This page explains what the work involves, how to decide between refinishing and replacing, and which questions to ask before you hand over a kitchen.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: How the Three Compare for an Older Kitchen',
      intro: 'The right choice depends on the condition of the boxes and the layout you want.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish', 'Doors, frames and drawer fronts are cleaned, primed and sprayed or brushed in a new color.', 'Boxes are solid and the layout works.', 'Cannot fix a poor layout or damaged cabinet boxes.'],
        ['Reface', 'New door and drawer fronts are fitted to existing boxes.', 'You want a different door style, not just color.', 'Costs more than paint and still keeps the old layout.'],
        ['Replace', 'Everything comes out and a new set goes in.', 'The layout must change or boxes are water damaged.', 'Highest cost and longest disruption, with countertops often affected.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Ties a Postwar Burlington Kitchen Together',
      paragraphs: [
        'The galley or L-shaped kitchen of a small cape or ranch often has one wall of uppers, one of lowers and a window over the sink. Because everything is within a few steps, many owners prefer to keep the layout and update the finish. That is the situation refinishing handles best.',
        'Older cabinets collect decades of cooking residue. Grease near the range, hand oil around pulls and soap film beneath the sink all act as bond breakers. Cleaning and degreasing is the most important step in the whole job, and it takes time. A crew that spends little time on it is setting up the finish to peel.',
        'Check the hardware too. Hinges and pulls from the 1960s may be worn or mismatched. Replacing them while doors are off gives a better result than repainting around them, and it is easier to do at the same visit.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Doors to Cured Finish: The Order of Work',
      intro: 'A typical sequence for a full kitchen.',
      steps: [
        {
          title: 'Label and remove doors and drawers',
          desc: 'Each door is numbered with its position so it returns to the right opening, and hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease, clean and scuff',
          desc: 'All surfaces are cleaned with a degreaser, rinsed and scuffed so primer can grip. Skipping this is the most common cause of peeling.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dings, old hardware holes and open grain are filled and sanded. Open-grain oak shows through paint unless filled or accepted as texture.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer designed for slick or stained surfaces holds the finish to old varnish or laminate-like coatings.',
        },
        {
          title: 'Apply the topcoat in thin layers',
          desc: 'Multiple thin coats with light sanding between give a smoother surface than one heavy coat. Spraying gives a flat, even look, and brushing and rolling can also work if done carefully.',
        },
        {
          title: 'Cure before reinstalling',
          desc: 'Cabinet finishes feel dry long before they are hard. Agree on how long doors rest before they go back on and before heavy use.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Surfaces in Older Kitchens That Need Special Handling',
      items: [
        {
          title: 'Open-grain oak',
          text: 'Oak grain telegraphs through paint. Decide whether you want a smooth look, which requires grain filler, or a visible texture.',
        },
        {
          title: 'Thermofoil and laminate faces',
          text: 'These surfaces may peel or bubble near heat. A coating over failing laminate will not stay put, so replacement doors may be a better path.',
        },
        {
          title: 'Cabinets beside the range',
          text: 'Heat and grease concentrate here. Cleaning must be thorough and a durable finish helps, but repeated high heat can still affect any coating.',
        },
        {
          title: 'Sink-base cabinets',
          text: 'Slow leaks cause swelling at the bottom edge of doors and boxes. Fix the plumbing leak first, then repair or replace the damaged parts.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hand Over a Burlington Kitchen: Ask These',
      items: [
        'Will doors be removed and finished off site or in my home, and where will the dust and fumes be contained?',
        'How are surfaces degreased, and what primer is used on my cabinet material?',
        'Is the finish brushed, rolled or sprayed, and how many coats are included?',
        'What is the cure time before doors go back on and before I can load shelves?',
        'Who replaces hinges and pulls, and are they included in the estimate?',
        'How will you handle open grain on oak cabinets?',
        'What happens if a door has damage that paint cannot hide?',
        'Can I keep cooking during the work, and for how many days will the kitchen be unusable?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Burlington’s Calendar',
      items: [
        {
          title: 'Shoulder months with open windows',
          text: 'Open windows help fumes clear, and mild humidity helps coatings cure. These are the easiest seasons for ventilation.',
        },
        {
          title: 'Muggy August weeks',
          text: 'Very humid days can slow drying. Ask how the schedule changes if the weather turns muggy.',
        },
        {
          title: 'Cold months with sealed windows',
          text: 'Cold rooms slow curing and limit ventilation. Ask about temperature minimums for the products being used.',
        },
        {
          title: 'Ahead of a family gathering',
          text: 'Leave extra cure time before heavy use. A kitchen that looks finished may still scratch if rushed.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Are the original cabinets in my Burlington ranch worth refinishing?',
      a: 'If the boxes are solid wood or good plywood, free of water damage and the layout works, refinishing is usually a sensible option. Press on the sides and bottoms. If they feel soft or crumble, replacement is the better path.',
    },
    {
      q: 'Will cabinet paint chip where I touch it every day?',
      a: 'Cabinet-grade finishes are made for that use, but results depend on cleaning, primer and cure time. Chipping at edges and around pulls usually traces back to rushed preparation.',
    },
    {
      q: 'Can dark cabinets be painted white without showing through?',
      a: 'Yes, with a good primer and enough coats. Dark stain can bleed through some finishes, so ask the contractor how they block it.',
    },
    {
      q: 'Is it possible to change the door style without replacing the boxes?',
      a: 'Refacing swaps in new doors and drawer fronts on existing boxes. If you only want a color change, refinishing alone is usually enough.',
    },
    {
      q: 'How long is my kitchen out of use while cabinets are refinished?',
      a: 'It varies with kitchen size, finish type and cure time. Ask for a clear schedule that separates work days from drying days, and plan for a temporary setup for meals.',
    },
    {
      q: 'What sheen works best on kitchen cabinets?',
      a: 'Satin and semi-gloss are common because they clean easily. Flat finishes hide flaws but mark more readily, so most homeowners pick satin.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A broader look at when each route makes sense.',
    },
    {
      label: 'Interior painting in Burlington',
      href: '/burlington/interior-painting',
      note: 'Walls, ceilings and trim to go with the new cabinet color.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'Another nearby town where older kitchens are common.',
    },
    {
      label: 'Start with a free estimate',
      href: '/contact',
      note: 'Share photos and the number of doors and drawers in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'burlington/commercial-painting',
  title: 'Commercial Painting in Burlington, MA Offices & Retail',
  description:
    'Commercial painting in Burlington, MA: office suites along Route 128, retail near the mall, and phased work for occupied buildings. Free estimate form.',
  h1: 'Commercial Painting in Burlington, Massachusetts',
  lede:
    'Painting for offices, retail units, medical suites and mixed-use buildings in a town known as a regional shopping and employment center.',
  intro: [
    'Burlington is a commercial town. Burlington Mall opened in 1968, Route 128 and Route 3 run through it, and the corridor along the highway is lined with office buildings, labs and corporate campuses. Wikipedia lists companies based here such as Avid Technology and Keurig Dr Pepper, and the town also hosts Lahey Hospital & Medical Center and a Northeastern University satellite campus. That variety means very different painting jobs share one town.',
    'What they have in common is that the space is usually in use. Tenants need their offices open, shoppers need clean walkways and clinics need quiet hours. This page covers how occupied-space painting is typically planned, what building types need different prep and what to ask before you sign.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Phasing Work Around a Business That Keeps Operating',
      intro: 'A common order for an occupied office or retail unit.',
      steps: [
        {
          title: 'Mark the working hours and no-go times',
          desc: 'Identify peak customer hours, meetings, deliveries and shift changes. The schedule is built around them.',
        },
        {
          title: 'Divide the space into zones',
          desc: 'Painting zone by zone, such as one wing or one row of units at a time, keeps the rest of the space usable.',
        },
        {
          title: 'Protect fixtures and equipment',
          desc: 'Furniture, displays, computers and merchandise are moved or wrapped before any sanding or spraying begins.',
        },
        {
          title: 'Work after hours where odor or dust is a concern',
          desc: 'Evenings and weekends suit spraying, and low-odor products are worth discussing for clinics or shared air handling.',
        },
        {
          title: 'Inspect, punch list, reopen',
          desc: 'A walk-through with the building contact catches missed areas before the zone returns to use.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Route 128 and What Each Asks of a Painter',
      items: [
        {
          title: 'Mid-rise office suites',
          text: 'Long corridors, many doors and glass partitions. Work is mostly drywall and trim, with a premium on clean lines and fast turnaround between tenants.',
        },
        {
          title: 'Retail units near the mall',
          text: 'Storefronts, demising walls and back-of-house corridors. Work often happens between a tenant leaving and the next opening, so schedule matters.',
        },
        {
          title: 'Medical and lab spaces',
          text: 'Washable finishes, careful dust control and quiet hours. Ask about low-VOC products and any rules set by the building.',
        },
        {
          title: 'Industrial and flex space',
          text: 'High walls, block or metal surfaces and sometimes lift equipment. Prep means cleaning oil and dust before coating.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Daycare Suites and Managed Buildings: The Federal Lead Rule',
      intro: 'Most newer offices fall outside it, but some commercial spaces do not.',
      permit: EPA_COMMERCIAL,
    },
    {
      kind: 'compare',
      heading: 'Coating Systems for Burlington Office, Retail and Flex Surfaces',
      columns: ['Surface', 'Typical system', 'Why', 'Question to ask'],
      rows: [
        ['Office drywall', 'Primer plus two coats of eggshell or matte', 'Hides repairs, easy touch-ups.', 'Is the paint touch-up friendly for future patches?'],
        ['Restroom and break room walls', 'Satin or semi-gloss, washable', 'Moisture and cleaning.', 'What is the cleaning method that will be used?'],
        ['Metal doors and frames', 'Rust-inhibiting primer plus enamel', 'Heavy use and chipping.', 'Is rust treated or just covered?'],
        ['Exposed ceilings and ducts', 'Sprayed flat coating', 'Hides industrial look uniformly.', 'How will nearby equipment and floors be protected?'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Burlington Property Manager Should Have in Writing',
      items: [
        'The days and hours work will happen, and which areas are off limits.',
        'Who supplies access to loading docks, elevators and keys.',
        'How the crew will protect furniture, carpets and equipment.',
        'Which products are used, and any odor or ventilation plan.',
        'How waste, rags and leftover paint will be handled.',
        'The process for approving colors and sample patches.',
        'Whether the building was constructed before 1978 and how any older paint will be handled.',
        'A final walk-through with a punch list before payment.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around the Retail and Office Year',
      items: [
        {
          title: 'Quiet weeks after the holiday rush',
          text: 'Retail tenants often have a slower period in early winter, which suits repainting of sales floors.',
        },
        {
          title: 'Pre-opening windows',
          text: 'When a unit changes tenants, there is a gap between move-out and fit-out. Painters who can start immediately are valuable.',
        },
        {
          title: 'Summer for exteriors and parking structures',
          text: 'Dry weather is better for exterior and loading dock painting. Plan around traffic and deliveries.',
        },
        {
          title: 'Weekends for offices',
          text: 'Many offices empty out on weekends, allowing larger zones to be done at once with fewer interruptions.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a commercial painter work nights at an office near Route 128?',
      a: 'Often yes, and many jobs are planned that way so staff can work during the day. Confirm building rules for after-hours access, security and elevator use before scheduling.',
    },
    {
      q: 'How do I keep paint fumes away from employees or patients?',
      a: 'Choose low-odor products, ventilate the zone and work in sections with doors closed. For clinics, ask the contractor about product data sheets and cure time before reopening.',
    },
    {
      q: 'What should a tenant do about paint before returning a Burlington unit to the landlord?',
      a: 'Read the lease for color and condition requirements. Many leases ask for neutral walls and repair of damage, so ask your landlord what standard applies before work begins.',
    },
    {
      q: 'Is it normal for a painter to ask for a site visit before quoting a retail unit?',
      a: 'Yes. Ceiling height, wall condition, fixtures and access all change the scope, and a visit prevents surprises that show up as change orders.',
    },
    {
      q: 'Do commercial jobs in older buildings involve lead rules?',
      a: 'They can. EPA ties its rule to housing and child-occupied facilities built before 1978, so a daycare suite in an older building is covered. Ask the contractor about certification if the space fits that description.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling advice for business owners.',
    },
    {
      label: 'Exterior painting in Burlington',
      href: '/burlington/exterior-painting',
      note: 'Building envelope and loading-dock work for commercial properties.',
    },
    {
      label: 'Commercial painting in Cambridge',
      href: '/cambridge/commercial-painting',
      note: 'A denser urban market with different access issues.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'Describe the space, hours and timeline in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'burlington',
  title: 'Painters in Burlington, MA: Four Services',
  description:
    'Painting services in Burlington, MA: interior, exterior, cabinet refinishing and commercial work, shaped by 1960s housing and the Route 128 corridor.',
  h1: 'Painting Contractor Serving Burlington, Massachusetts',
  lede:
    'Four painting services for a town that grew from farmland to a shopping and office hub within a single generation.',
  intro: [
    'Burlington is easy to describe by its roads: Route 128, Route 3 and Route 3A cross it, and Cambridge Street and Lexington Street tie the older center around the Town Common and Simonds Park to the rest of town. The housing tells a different story. Wikipedia reports that between 1955 and 1965 Burlington was the fastest growing town in Massachusetts, so many of its homes belong to that boom, with later colonials, townhouses and condominiums added over the following decades.',
    'Mass Painters Pro takes painting requests here through the online estimate form. The sections below explain which of the four services tends to matter most for each kind of property, and link to the page that goes deeper on each one.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Services, Matched to Burlington Properties',
      intro: 'Each card leads to a page with its own details for this town.',
      items: [
        {
          title: 'Interior painting for postwar rooms',
          text: 'Small rooms, mixed plaster and drywall and heavily layered trim. See the interior painting page for prep and finishes.',
        },
        {
          title: 'Exterior painting for wooded lots',
          text: 'Shade, damp and freeze-thaw on siding and trim. The exterior page covers siding types and seasons.',
        },
        {
          title: 'Refinishing solid cabinet boxes from the boom years',
          text: 'Solid boxes with tired finishes. The cabinet page compares refinish, reface and replace.',
        },
        {
          title: 'Painting offices and retail units still in use',
          text: 'Offices, retail and medical suites. The commercial page covers phasing and building types.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town of Woods and Highways: Why Burlington Paint Behaves the Way It Does',
      paragraphs: [
        'Despite the retail and office strips, much of Burlington is green. Mill Pond Conservation Area covers more than 140 acres, the Landlocked Forest is 270 acres, and Mary Cummings Park adds 216 on the Woburn border. The town sits across the Ipswich, Mystic and Shawsheen watersheds, and Wikipedia gives its low point as the Great Meadow at 150 feet and its high point as Greenleaf Mountain at 290.',
        'For paint that means local variation. Houses near wet ground or under dense trees stay damp, which favors mildew and peeling at the base of walls. Houses on higher, open lots dry faster but take more sun on south and west faces. Neither condition is extreme, but both reward careful preparation more than expensive products.',
        'Burlington Mall, which opened in 1968, and the office parks along the highway add a second market. Commercial tenants have their own pressures: open hours, deliveries, lease rules and short gaps between occupants.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Houses and the 1978 Line',
      intro: 'One federal rule is worth knowing before any paid painting project on an older home.',
      permit: EPA_HUB,
    },
    {
      kind: 'steps',
      heading: 'Getting a Burlington Painting Quote Without Guesswork',
      steps: [
        {
          title: 'Gather the basics',
          desc: 'Note the age of the house, the rooms or sides involved, and any peeling, stains or cracks you have noticed.',
        },
        {
          title: 'Take photos in daylight',
          desc: 'Photos of trouble spots, trim and ceilings help a contractor understand the scope before a visit.',
        },
        {
          title: 'Send details through the form',
          desc: 'The estimate form on the site is how requests are made. Describe the work and any timing needs.',
        },
        {
          title: 'Compare scope, not just totals',
          desc: 'Check that each quote covers the same prep, number of coats, repairs and cleanup.',
        },
        {
          title: 'Confirm the schedule in writing',
          desc: 'Dates, weather plans and access arrangements should be agreed before work starts.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Hiring Any Painter in Burlington',
      items: [
        'The scope: rooms or sides, ceilings, trim, doors and closets.',
        'Who handles repairs such as rot, cracks and loose caulk.',
        'The number of coats and what primer is planned.',
        'How the house, furniture and landscaping will be protected.',
        'How older paint is handled if the building predates 1978.',
        'The weather and rescheduling plan for exterior work.',
        'What cleanup and final walk-through include.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Burlington Homeowners',
      items: [
        {
          title: 'Once the snow melts off the siding',
          text: 'Inspect siding, trim and caulk after the thaw. Book exterior work once nights are mild and surfaces are dry.',
        },
        {
          title: 'Long days for outside work',
          text: 'The main exterior season. Interiors also move quickly with windows open for ventilation.',
        },
        {
          title: 'Before the cold sets in',
          text: 'A strong window for exteriors before cold sets in, and a good time to plan winter interior work.',
        },
        {
          title: 'Indoor season',
          text: 'Interior painting, cabinet refinishing and commercial off-peak work suit the colder months.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Which painting services are available in Burlington?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Burlington, and you can request an estimate for any of them through the form.',
    },
    {
      q: 'How do I ask about a project in Burlington?',
      a: 'Use the free estimate form on the site. Describe the type of work, the age of the property and any problem areas, and include photos if you can.',
    },
    {
      q: 'Does a house in Burlington built in the 1960s count as an older home for painting purposes?',
      a: 'Yes in the sense that matters for lead rules: EPA uses 1978 as its line, so a 1960s house is on the covered side for paid work that disturbs paint.',
    },
    {
      q: 'Is exterior painting different for houses near Burlington’s conservation land?',
      a: 'The paint itself is the same, but shade and dampness near woods and wet ground make preparation, mildew washing and caulking more important.',
    },
    {
      q: 'Can one contractor handle both my interior and my kitchen cabinets?',
      a: 'Yes, and combining them can simplify scheduling. Ask for each part to be listed separately in the estimate so scopes and drying times are clear.',
    },
    {
      q: 'Do businesses near Route 128 get after-hours painting?',
      a: 'That is a common arrangement for occupied offices and retail. Hours depend on building rules, so confirm access and security requirements early.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Burlington',
      href: '/burlington/interior-painting',
      note: 'Rooms, trim and prep in postwar houses.',
    },
    {
      label: 'Exterior painting in Burlington',
      href: '/burlington/exterior-painting',
      note: 'Siding, shade and seasons.',
    },
    {
      label: 'Cabinet refinishing in Burlington',
      href: '/burlington/cabinet-refinishing',
      note: 'Original kitchen cabinets and finish choices.',
    },
    {
      label: 'Commercial painting in Burlington',
      href: '/burlington/commercial-painting',
      note: 'Occupied offices, retail and medical suites.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Start with the online form.',
    },
  ],
};

export const burlingtonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const burlingtonHub: LocalPage = hub;
