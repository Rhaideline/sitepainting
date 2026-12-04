import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WELLESLEY, MA: research notes.
 *
 * Sources: Wikipedia (ZIP codes 02481, 02482, 02457); Town of Wellesley pages
 * surfaced in search (Cottage Street Local Historic District, 1980, 65
 * properties; demolition review bylaw, Article 46C, 12-month delay; most
 * historic properties built 1949 or earlier). The town pages could not be
 * opened directly, so none of those rules is stated as a PermitFact: pages
 * only tell homeowners to confirm with the town. The EPA RRP page was opened.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'The RRP rule covers anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978.',
    'That work must be done by a lead-safe certified firm, and the page states this includes all firms, even sole proprietorships.',
    'Firm employees must be trained, either as certified renovators or on the job by a certified renovator.',
    'The rule does not apply to homeowners doing projects in their own pre-1978 home, but it does apply to rentals and to a childcare center run in a home.',
    'EPA lists Massachusetts among the states authorized to run their own program, so check the state side of the program as well.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA’s program page ties its requirements to the year 1978, so a Wellesley house from the 1920s or the 1950s is inside the rule while a recent rebuild is not.',
    'A homeowner working alone in a personal pre-1978 home is outside the rule; a paid crew, a landlord or a flipper is inside it.',
  ],
};

const EPA_COMMERCIAL: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'Per EPA, childcare facilities and preschools built before 1978 are covered, so paint work in such a space calls for a lead-safe certified firm.',
    'Property management companies that do paint-disturbing work in covered buildings must themselves become certified firms.',
  ],
};

export const wellesleyProfile: CityProfile = {
  slug: 'wellesley',
  county: 'Norfolk County',
  zips: ['02481', '02482', '02457'],
  areas: ['Wellesley Square', 'Wellesley Hills', 'Wellesley Farms', 'Lower Falls', 'Cottage Street'],
  housing:
    'Wellesley’s older housing is the point of the town: a town planning document says most of its historic properties date from 1949 or earlier. There are shoe-worker houses from the 1860s to 1910 on Cottage Street, and a very high rate of teardown and rebuild, so new construction sits next to century-old Colonials, Tudors and Shingle-style houses.',
  ground:
    'The Charles River forms the town’s southern and eastern edge, Morses Pond sits in the middle, and the land between rises into the hills that gave Wellesley Hills its name. Many lots are wooded, which keeps siding shaded and damp.',
  landmarks: ['Wellesley College', 'Morses Pond', 'Charles River', 'Cottage Street Local Historic District'],
  roads: ['Route 9 (Worcester Street)', 'Route 16 (Washington Street)', 'Linden Street', 'Central Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'wellesley/interior-painting',
  title: 'Interior Painting in Wellesley, MA: Older-Home Prep',
  description:
    'Interior painting for Wellesley homes: plaster repair, crown and casing detail, lead-safe prep in pre-1978 houses, and how to plan rooms before you start.',
  h1: 'Interior Painting for Wellesley Homes',
  lede:
    'Plaster walls, deep casings and decades of paint layers are the norm here. Good interior work in Wellesley starts with what is already on the wall.',
  intro: [
    'Wellesley’s housing is older than its reputation for new construction suggests. A town planning document says most of the town’s historic properties date from 1949 or earlier, and the streets around Wellesley Square, Wellesley Hills and Wellesley Farms are full of Colonials, Tudors and Shingle-style houses where the walls were plastered, the trim was built up from several pieces, and every generation added another coat.',
    'That history decides how an interior job goes. Painting a 1925 center-hall Colonial is mostly preparation: finding out what is underneath, repairing it and sanding it safely. Painting a recently rebuilt house is the opposite, a question of clean lines and consistent sheen across large open rooms. This page covers the older-house side, and what to ask whoever you hire.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Eighty Years of Paint Does to a Wellesley Wall',
      paragraphs: [
        'Plaster over wood lath was the standard wall in houses of that era, and it ages differently from drywall. Hairline cracks open along seasonal movement, ceilings sag a little at the old ceiling-fixture openings, and patched areas show through a fresh coat unless they are primed and textured to match. A flat coat of new paint over unrepaired plaster highlights every flaw instead of hiding it.',
        'Layer buildup is the second issue. Window and door casings in older houses often carry many coats, and the crisp profile the carpenter cut is softened by paint. Stripping everything is rarely necessary, but loose, alligatored or peeling areas have to be taken back to a sound edge. Where paint is sound, scuff sanding and a bonding primer are usually enough.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When Your Wellesley House Predates 1978',
      intro:
        'With so much of the town built before 1949, assume the original trim and walls have lead paint somewhere under the top coats until a test says otherwise.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'A Room-by-Room Order of Work for a Plaster Colonial',
      intro: 'This is the sequence that keeps dust and mess from following you through the house.',
      steps: [
        {
          title: 'Walk the room with a flashlight held flat to the wall',
          desc: 'Raking light shows ridges, patched cracks and hollow spots that normal room light hides. Mark them before anything is moved.',
        },
        {
          title: 'Protect floors and work in one zone at a time',
          desc: 'Hardwood floors and stair treads need real cover, not a drop cloth that slides. Keeping to one zone means the rest of the house stays livable.',
        },
        {
          title: 'Repair, then prime the repairs',
          desc: 'Cracks are opened, filled and sanded flush; bare patches get a spot prime so the sheen matches when the finish coat goes on.',
        },
        {
          title: 'Trim and doors before walls or after, but decide first',
          desc: 'Cut-in lines are cleaner when trim is finished first on a gloss job, and walls first on a flat job. Whoever you hire should state the order up front.',
        },
        {
          title: 'Two finish coats and a walkthrough in daylight',
          desc: 'Judge the room in morning and afternoon light before furniture goes back. Touch-ups are easiest while the crew is still on site.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms in Wellesley Houses That Need a Different Plan',
      items: [
        {
          title: 'Stair halls and two-story foyers',
          text: 'Scaffold planks or a tall ladder system are needed, and the wall below a curved or open stair is the hardest cut-in in the house.',
        },
        {
          title: 'Sunrooms and enclosed porches',
          text: 'Added to many older houses decades after they were built. Wide windows mean strong light and condensation on cold mornings, so the finish and the primer matter more here.',
        },
        {
          title: 'Kitchens and baths in 1920s to 1950s houses',
          text: 'Moisture and old oil-based enamel are the usual culprits. Scuffing and a bonding primer prevent the new coat from peeling off a glossy old one.',
        },
        {
          title: 'Finished attics and third floors',
          text: 'Slanted ceilings, knee walls and exposed rafters mean more cut-in and a heavier hand with ventilation while the paint cures.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Wellesley Interiors',
      intro: 'The right sheen depends on how much the wall will forgive.',
      columns: ['Surface', 'Sheen to consider', 'Why it fits'],
      rows: [
        ['Older plaster walls and ceilings', 'Flat or matte', 'Hides the waves and patch lines that plaster naturally has.'],
        ['Hallways and family rooms', 'Eggshell or satin', 'Wipes clean after kids, dogs and backpacks without looking shiny.'],
        ['Casings, baseboards, doors', 'Semi-gloss', 'Resists scuffs and shows off crisp profiles on built-up trim.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Stands up to steam and washing.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the Crew Arrives at Your Wellesley Address',
      items: [
        'Know the year your house was built, and say so when you request an estimate.',
        'Ask whether the contractor is certified for lead-safe work if the house predates 1978.',
        'Move small furniture and valuables out of the first working zone.',
        'Decide trim and ceiling colors before wall colors, not after.',
        'Look at sample swatches in the actual room at different times of day.',
        'Ask how plaster repairs will be handled and what is included in the estimate.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I know if my Wellesley house has lead paint?',
      a: 'If it was built before 1978, assume it might. A lot of Wellesley housing was built before 1949, which makes lead-based paint under later coats quite likely. Test kits and lab testing exist, and a certified lead-safe contractor treats pre-1978 painted surfaces as potentially leaded and follows containment and cleanup rules while sanding or scraping.',
    },
    {
      q: 'Do I have to strip old paint off plaster walls before repainting?',
      a: 'Usually not. If the existing paint is sound, repairs, scuff sanding and a suitable primer are what carry the new coat. Stripping is for areas where paint is peeling or so thick that detail is lost.',
    },
    {
      q: 'Can you paint just the rooms I am changing during a renovation here?',
      a: 'Yes. Many Wellesley renovations touch only a kitchen, a first floor or an addition. The issue is matching new drywall to older plaster next to it, which comes down to priming and texture rather than the color itself.',
    },
    {
      q: 'What sheen works best for the trim in an older Wellesley home?',
      a: 'Semi-gloss is the common answer because it cleans easily and shows the profiles of built-up casings. Satin is a softer look if the trim is heavily worn and you do not want to emphasize every dent.',
    },
    {
      q: 'Is it normal for plaster cracks to return after painting?',
      a: 'Hairline cracks can reappear where a house moves seasonally. Proper filling and a flexible patching material reduce it, but it is not realistic to promise a plaster wall never moves again.',
    },
  ],
  links: [
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A closer look at what lead-safe prep involves before you hire.',
    },
    {
      label: 'Exterior painting in Wellesley',
      href: '/wellesley/exterior-painting',
      note: 'The outside of the same older houses, and what weather does to it.',
    },
    {
      label: 'Interior painting in Needham',
      href: '/needham/interior-painting',
      note: 'The neighboring town with a similar mix of older houses.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form and describe the rooms and the age of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'wellesley/exterior-painting',
  title: 'Exterior Painting in Wellesley, MA: Wood, Shade, Seasons',
  description:
    'Exterior painting for Wellesley homes: cedar shingles, clapboard and trim, shaded wooded lots, freeze-thaw prep and the best months to repaint.',
  h1: 'Exterior House Painting in Wellesley, Massachusetts',
  lede:
    'Shaded lots, wood siding and New England freeze-thaw decide how long a paint job holds on a Wellesley house.',
  intro: [
    'Drive Washington Street or Route 9 and then turn into the side streets of Wellesley Hills or Wellesley Farms, and the pattern is clear: mature trees, deep lots and houses sided in wood. Clapboard, cedar shingle and painted trim are all common on the older Colonials and Shingle-style houses here, and each ages differently from vinyl or fiber cement.',
    'The Charles River borders the town and Morses Pond sits near its middle, so humidity and shade are real factors, not abstractions. A north side under maples never dries the way a south elevation does. This page is about what that means for scraping, priming, product choice and timing.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month for Exterior Work in Wellesley',
      intro: 'Paint needs dry surfaces and moderate temperatures to cure properly. New England gives you a limited window.',
      items: [
        {
          title: 'Late April into May: inspection time',
          text: 'Winter moisture is leaving the wood and nights are still cool. Good for inspections and for repairs, with painting starting once overnight lows are reliably above the minimum on the can.',
        },
        {
          title: 'Midsummer: the main painting stretch',
          text: 'The main painting season. Watch for midday heat on south-facing walls, which can dry paint too fast, and for afternoon storms.',
        },
        {
          title: 'Early autumn on a Wellesley exterior',
          text: 'Often a very good window: low humidity and mild days. Mornings turn cold quickly, so start times matter.',
        },
        {
          title: 'Deep winter: planning, not painting',
          text: 'Not suited for most exterior painting. Use this time to plan, choose colors and book the next season.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Shade, Humidity and the Wooded Wellesley Lot',
      paragraphs: [
        'Wellesley lots are often well planted, and that shade keeps siding damp long after rain or morning dew. Shaded walls grow mildew and algae, which if not washed off before painting will grow right through the new film. Cleaning with an appropriate wash and letting the wood dry fully is the first step, not an optional extra.',
        'Moisture also works from the inside. Wood that stays damp swells and shrinks with each cold snap, and paint over it blisters or peels along joints and at the bottoms of boards. If a wall peels repeatedly in the same place, look for the source of water, such as a clogged gutter, a downspout dumping on the siding or a missing drip cap, before repainting.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Wellesley Houses and How They Take Paint',
      columns: ['Siding', 'Preparation focus', 'What to watch for'],
      rows: [
        ['Wood clapboard', 'Scrape loose paint, spot prime bare wood, caulk joints', 'Peeling at lower courses and butt joints.'],
        ['Cedar shingles, painted or stained', 'Wash, let dry, brush or spray with back-brushing', 'Stain looks uneven if older coats differ; paint can bridge gaps between shingles.'],
        ['Fiber cement and engineered wood', 'Clean, check caulk lines, prime cut edges', 'Edges soak up moisture if unsealed.'],
        ['Brick and stucco accents', 'Clean and check for efflorescence', 'Needs breathable masonry coatings, not ordinary house paint.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Repaint Moves Around a Wellesley House',
      steps: [
        {
          title: 'Walk the perimeter with the homeowner',
          desc: 'Mark rot, failed caulk and flashing issues, and decide which carpentry repairs come before painting.',
        },
        {
          title: 'Wash, scrape and sand',
          desc: 'Removes dirt, mildew and loose paint. On a pre-1978 house this stage needs lead-safe containment and cleanup.',
        },
        {
          title: 'Repair and prime',
          desc: 'Bare wood and repaired spots get primer before any finish coat; knots and stains may need a stain-blocking primer.',
        },
        {
          title: 'Caulk and fill',
          desc: 'Flexible exterior caulk at joints and trim, so water is not driven behind the siding.',
        },
        {
          title: 'Finish coats, trim last or first by plan',
          desc: 'Two coats on siding, and trim, doors and shutters finished with a more durable sheen.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Fail First on Older Wellesley Exteriors',
      items: [
        {
          title: 'Sills and the bottoms of window sash',
          text: 'Standing water collects here. Sills need a slight slope and sound paint to the edge.',
        },
        {
          title: 'Porch floors, steps and columns',
          text: 'Horizontal surfaces take sun, rain and foot traffic. Porch-grade enamel rather than wall paint is the usual choice.',
        },
        {
          title: 'Overflowing gutters and the board behind them',
          text: 'Overflowing gutters stain and rot the board behind them; paint cannot fix a water problem.',
        },
        {
          title: 'Garage doors and front doors',
          text: 'Southwest-facing doors fade and check fastest. A durable topcoat and proper prep prolong the finish.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Confirm Before Painting a House in a Historic Area of Wellesley',
      intro:
        'The town has a Cottage Street Local Historic District and a demolition review bylaw. Neither tells you what to paint, but both are reasons to check first.',
      items: [
        'Ask the town whether your address falls inside a local historic district.',
        'If it does, ask whether repainting in the same color needs any review.',
        'Ask whether any planned exterior change, such as new trim or siding, needs approval.',
        'Photograph the existing colors before scraping so they can be matched.',
        'Confirm the contractor’s approach for pre-1978 surfaces.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Wellesley house need exterior repainting?',
      a: 'It depends on exposure, the quality of the last prep and the siding. Sunny south walls wear faster than shaded ones, and wood siding needs attention sooner than fiber cement. Rather than a fixed number of years, look for chalking, peeling, cracked caulk and exposed wood.',
    },
    {
      q: 'Is mildew on my north wall a reason to delay painting?',
      a: 'No, it is a reason to clean first. Painting over mildew lets it return through the coating. A proper wash and drying time before priming solves the problem.',
    },
    {
      q: 'Can cedar shingles be painted after being stained?',
      a: 'Often yes, with cleaning and a compatible primer. Going from paint back to stain is much harder, so decide on the long-term look before switching.',
    },
    {
      q: 'Do I need approval to repaint a house in the Cottage Street area?',
      a: 'Wellesley has a Cottage Street Local Historic District with a commission that reviews exterior changes. Whether a repaint in the existing color needs review is something to ask the town directly for your address.',
    },
    {
      q: 'What temperature is too cold for exterior paint?',
      a: 'Every product states a minimum on its label, and it applies to the surface and the following night, not just the afternoon high. In New England that often rules out late fall and winter.',
    },
  ],
  links: [
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A guide to products that survive freeze-thaw cycles.',
    },
    {
      label: 'Interior painting in Wellesley',
      href: '/wellesley/interior-painting',
      note: 'Pairs well with an exterior project on an older house.',
    },
    {
      label: 'Exterior painting in Needham',
      href: '/needham/exterior-painting',
      note: 'See how the adjoining town handles similar housing.',
    },
    {
      label: 'Wellesley painting overview',
      href: '/wellesley',
      note: 'All four services in one place.',
    },
    {
      label: 'Ask for a free estimate',
      href: '/contact',
      note: 'Use the form to describe siding, height and condition.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'wellesley/cabinet-refinishing',
  title: 'Cabinet Refinishing in Wellesley, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing for Wellesley homes: old oak and maple boxes, painted-over finishes, door and drawer prep, and when replacing makes more sense.',
  h1: 'Kitchen Cabinet Refinishing in Wellesley',
  lede:
    'Many Wellesley kitchens have well-built boxes and tired finishes. Here is how to tell what is worth keeping.',
  intro: [
    'Kitchens in Wellesley range from original 1930s layouts with a pantry and separate dining room to renovations from the 1990s with oak or cherry-stained cabinetry, and recent open-plan rebuilds. A large share of the older houses have had at least one kitchen update, and the cabinets from that update are often solid wood boxes that have outlasted their finish.',
    'Refinishing means the boxes stay and the surface changes: doors and drawer fronts are cleaned, deglossed, primed and sprayed or brushed with a durable coating. This page explains where that works well, where it does not, and what to ask before your cabinets leave the house.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Keep the Boxes or Start Over: A Wellesley Kitchen Decision Grid',
      intro: 'Refinishing and replacing solve different problems.',
      columns: ['Situation', 'Refinish', 'Replace'],
      rows: [
        ['Solid wood boxes, layout works, finish worn', 'Strong fit: new finish, same footprint', 'Rarely needed'],
        ['Layout feels cramped or an island is wanted', 'Does not change the plan', 'Better choice, since walls and counters move too'],
        ['Water-damaged or swollen particleboard', 'Surface paint cannot repair swelling', 'Usually the right answer'],
        ['Good boxes, wrong door style', 'Can be paired with new doors painted to match', 'Only if the boxes also fail'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Cabinets in a Pre-War or Mid-Century Wellesley Kitchen',
      paragraphs: [
        'Older kitchens often have face-frame cabinets built in place or by a local millwork shop, with real wood doors and sturdy hardware. That construction takes a good finish and holds screws, which is exactly what a refinish needs. Older ones may also carry several coats of paint, and in a house built before 1978 those layers can contain lead, so sanding is done with containment rather than casually.',
        'Mid-century and 1990s kitchens usually have stained oak or maple doors with heavy grain. Oak grain shows through paint unless it is filled, so the question is whether you want a smooth painted look, which takes a grain filler step, or you are comfortable with texture showing through.',
        'Laminate and thermofoil doors are a different story. They can sometimes be primed with a bonding product but peeling edges and heat damage near the range are hard to disguise, and replacement doors may be the more practical route.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Door to Cured Finish: What Happens to Your Cabinets',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Every door and drawer is numbered with its opening so hinges line up when they return.',
        },
        {
          title: 'Degrease and sand',
          desc: 'Cooking residue is the main enemy of adhesion. Surfaces are cleaned with a degreaser and then sanded to give the primer a grip.',
        },
        {
          title: 'Fill, patch and prime',
          desc: 'Dents, old hardware holes and, if desired, wood grain are filled. A bonding primer goes on next.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Thin coats with light sanding between them build a smooth, hard surface. Boxes in the kitchen are masked and finished in place.',
        },
        {
          title: 'Cure before reinstalling',
          desc: 'Curing is different from drying. Hanging doors early risks fingerprints and sticking at the frames.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices That Suit Wellesley Kitchens',
      items: [
        {
          title: 'Painted off-white or soft gray',
          text: 'Common on traditional Colonial kitchens and works with the trim in the rest of the house.',
        },
        {
          title: 'Deep green or navy on a lower run or island',
          text: 'A colored island against lighter wall cabinets suits larger open kitchens.',
        },
        {
          title: 'Refreshed natural wood',
          text: 'If the wood is in good shape, clean, light sanding and a clear coat can restore it without painting.',
        },
        {
          title: 'Two-tone with new hardware',
          text: 'Changing pulls and hinges at the same time makes a refinish look like a renovation.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask About the Process Before You Sign',
      items: [
        'Will the work be done in my home or in a shop, and for how long are my doors gone?',
        'Which primer and topcoat are being used, and are they made for cabinets?',
        'How will oak grain, if I have it, be handled?',
        'What is the plan for lead-safe sanding if my house predates 1978?',
        'Is hardware replacement and hinge alignment included?',
        'How will I use the kitchen while doors are off?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning Cabinet Work Around Wellesley Schedules',
      items: [
        {
          title: 'Late winter bookings for kitchens',
          text: 'Good time to book, since exterior work is waiting on weather and kitchens are quiet.',
        },
        {
          title: 'Open-window weeks for curing',
          text: 'Windows can be open for ventilation while finishes cure, which helps.',
        },
        {
          title: 'Finishing ahead of Thanksgiving hosting',
          text: 'Allow extra margin. A kitchen with fully cured cabinets by November is a long way from one still waiting on hardware.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak cabinets in my Wellesley kitchen be painted smooth?',
      a: 'Yes, but the open grain will telegraph through unless it is filled first. Grain filler and extra sanding add a step, and the result is a flat modern surface. If a little grain showing is fine, the process is simpler.',
    },
    {
      q: 'How long are my cabinet doors out of the house?',
      a: 'It depends on whether work happens on site or in a shop and on the finish chosen. Ask for the schedule in writing, including the cure time before doors are rehung.',
    },
    {
      q: 'Is refinishing worthwhile if I plan to sell?',
      a: 'It can help a kitchen look current without a gut renovation, but it works best when the boxes are sound and the layout works. If either is a problem, buyers will notice.',
    },
    {
      q: 'Do painted kitchen cabinets in an older home chip at the edges?',
      a: 'Any painted surface can chip at edges and near handles. Thorough prep and a hard cabinet-grade coating reduce this, though heavy use means occasional touch-ups.',
    },
    {
      q: 'Can you change hardware at the same time?',
      a: 'Usually, and it makes sense because old holes are filled during prep. Bring your hardware choice early so the holes are drilled to match.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison for the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Wellesley',
      href: '/wellesley/interior-painting',
      note: 'Walls and trim around the kitchen.',
    },
    {
      label: 'Cabinet refinishing in Brookline',
      href: '/brookline/cabinet-refinishing',
      note: 'Smaller kitchens in older multi-family and single-family homes.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and the kitchen’s approximate age through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'wellesley/commercial-painting',
  title: 'Commercial Painting in Wellesley, MA: Shops & Offices',
  description:
    'Commercial painting in Wellesley: storefronts in Wellesley Square and Hills, offices on Route 9, schedules that work around tenants, and what to plan.',
  h1: 'Commercial Painting for Wellesley Businesses',
  lede:
    'Storefronts, offices and professional suites in Wellesley are occupied and watched. Painting them well is mostly a scheduling job.',
  intro: [
    'Commercial space in Wellesley clusters in a few places: Wellesley Square, Wellesley Hills Square, the Lower Falls area and the corridor along Route 9. Many of those buildings are older brick or wood-frame structures with ground-floor retail and offices above, and many neighbors are watching what happens at the street.',
    'That means painting is less about the paint than about timing, access and disruption. A shop that loses a weekend of customers feels it; an office that cannot use a floor for a week feels it more. This page walks through how to plan work in an occupied commercial building.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Working Around an Open Business: A Realistic Sequence',
      intro: 'The order matters more than the speed.',
      steps: [
        {
          title: 'Walk the space with whoever opens and closes it',
          desc: 'They know the traffic patterns, deliveries and alarm schedule that a site visit by itself will miss.',
        },
        {
          title: 'Agree on zones and hours',
          desc: 'Break the space into sections so only part is out of service at a time. Evening and weekend work is often needed.',
        },
        {
          title: 'Protect fixtures, merchandise and floors',
          desc: 'Display cases, carpet and counters get covered or moved before surfaces are touched.',
        },
        {
          title: 'Use low-odor products where people work',
          desc: 'Choosing coatings appropriate to the space reduces complaints and lets the area reopen sooner.',
        },
        {
          title: 'Final walkthrough before doors reopen',
          desc: 'A manager checks touch-ups and cleanup so the space opens on schedule.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'The Village Business Districts: Square, Hills and Lower Falls',
      paragraphs: [
        'Storefronts in a village center are seen all day by the same people. A faded sign band, scuffed doors or peeling window trim read as neglect even when the business inside is thriving. Exterior painting on these buildings often means trim, doors and cornice work, done in tight spaces beside sidewalks, parking and neighboring tenants.',
        'Landlord and tenant responsibilities often split between the outside and the inside, so start by finding out who owns which decision. A tenant may control interior color but not the facade, and a landlord may have rules about facade colors.',
        'Pedestrian safety is part of the plan, and in a village center it is judged by neighbors and customers every day. A lift parked beside a bus stop or a ladder across an entrance draws complaints quickly, so the staging plan, barrier layout and daily cleanup deserve as much attention as the paint itself. Ask for them in writing. Scaffolding or lifts next to a sidewalk need barriers and clear signage, and deliveries need a path.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types and What Each Needs From a Painter',
      columns: ['Building', 'Typical scope', 'Planning concern'],
      rows: [
        ['Ground-floor retail', 'Walls, ceilings, trim, doors, storefront frames', 'After-hours work, display protection'],
        ['Professional office suites', 'Corridors, reception, conference rooms', 'Floor by floor schedule, minimal odor'],
        ['Medical and dental offices', 'Exam rooms, waiting areas, hallways', 'Washable finishes and low-odor coatings'],
        ['Restaurants and cafes', 'Dining rooms, kitchens, back-of-house', 'Closure windows, grease-resistant surfaces'],
        ['Schools and childcare spaces', 'Classrooms and common rooms', 'Pre-1978 buildings carry federal lead-safe rules'],
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Older Commercial and Childcare Buildings',
      intro:
        'Many commercial buildings in town predate 1978. Childcare and preschool space in those buildings falls directly under the federal rule.',
      permit: EPA_COMMERCIAL,
    },
    {
      kind: 'cards',
      heading: 'Common Painting Problems in Commercial Wellesley Spaces',
      intro: 'Most of these start as maintenance items that were postponed, and each one has a cheaper fix when caught early.',
      items: [
        {
          title: 'Scuffed corridors and reception walls',
          text: 'High-traffic walls need a washable, durable finish rather than a standard residential eggshell.',
        },
        {
          title: 'Peeling storefront trim',
          text: 'Window frames and door casings facing the street collect weather and cleaning chemicals.',
        },
        {
          title: 'Stained ceiling tiles and water marks',
          text: 'The leak has to be fixed first, then stains are sealed so they do not bleed back.',
        },
        {
          title: 'Mismatched touch-ups across years',
          text: 'Paint colors drift. Keep records of colors and sheens used on each wall.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Wellesley Property Manager Should Settle Before Work Begins',
      items: [
        'Who approves color and finish: owner, tenant or both.',
        'Hours work is allowed and which areas must stay open.',
        'How the contractor will handle alarms, keys and security.',
        'Where materials and equipment are stored.',
        'How tenants and customers will be told about the schedule.',
        'Whether the building predates 1978 and whether any child-occupied space is affected.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can painting be done while my Wellesley shop stays open?',
      a: 'Often, if the work is split into zones and done outside peak hours. Some tasks, such as floors or heavy spraying, may require a closure. Plan it with the contractor before dates are set.',
    },
    {
      q: 'Who decides the color of a storefront in a leased building?',
      a: 'That depends on the lease. Many leases give the landlord control over exterior color. Check the lease and get written approval before ordering paint.',
    },
    {
      q: 'What finish works best for an office corridor?',
      a: 'A durable, washable finish such as satin or a scrubbable matte holds up better than a flat residential paint where carts, bags and hands rub the walls.',
    },
    {
      q: 'Does the federal lead rule apply to my office?',
      a: 'The EPA rule covers pre-1978 housing and child-occupied facilities such as childcare and preschool space. A general office is not covered by that rule, but a daycare inside an older building is.',
    },
    {
      q: 'How do I get a commercial estimate without disrupting my staff?',
      a: 'Use the online form to describe the space, size and hours, then schedule the site walk at a quiet time. A good estimate needs the areas, surfaces and access conditions.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and choosing finishes.',
    },
    {
      label: 'Exterior painting in Wellesley',
      href: '/wellesley/exterior-painting',
      note: 'Storefront trim and facades.',
    },
    {
      label: 'Commercial painting in Needham',
      href: '/needham/commercial-painting',
      note: 'The nearest neighboring business center.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send details about the space through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'wellesley',
  title: 'Painting Contractor in Wellesley, MA | Mass Painters Pro',
  description:
    'Interior, exterior, cabinet and commercial painting in Wellesley, MA: older Colonials, wooded lots and village business districts, explained for owners.',
  h1: 'Painting in Wellesley, Massachusetts',
  lede:
    'A town of older houses, shaded lots and busy village centers needs painting plans that start with the building, not the color chip.',
  intro: [
    'Wellesley is a town of villages: Wellesley Square, Wellesley Hills, Wellesley Farms and Lower Falls, each with its own streets and housing. The Charles River runs along its edge, Morses Pond lies near the middle and Wellesley College sits close to the center. A town planning document notes that most historic properties date from 1949 or earlier, yet teardown and rebuilding is also common, so old and new share many streets.',
    'That mix shapes every painting decision. An older house needs plaster repair and lead-safe habits; a wooded lot needs washing and drying before any exterior coat; a kitchen from the last renovation may need only a new finish; a storefront needs a schedule. Use this page to find which of the four services fits your situation, then follow the link to its page for the details that apply to Wellesley specifically. If your project spans more than one service, say so on the form so everything is scoped together rather than in pieces. Owners with a house and a small business space often do exactly that.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Matched to What Wellesley Buildings Need',
      items: [
        {
          title: 'Interior rooms with plaster and trim',
          text: 'Plaster walls, built-up trim and pre-1978 prep. See the interior page for the room-by-room order of work.',
        },
        {
          title: 'Siding, shade and weather',
          text: 'Wood siding, shade and the months that suit paint. The exterior page covers siding types and prep.',
        },
        {
          title: 'Kitchens with sound boxes',
          text: 'Sound boxes with worn finishes. The cabinet page compares refinishing with replacing.',
        },
        {
          title: 'Village shops and professional suites',
          text: 'Village storefronts and offices. The commercial page covers occupied-space scheduling.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Town Where Old Houses Sit Beside Rebuilds',
      paragraphs: [
        'Wellesley has one of the higher teardown rates in the Boston area, according to a regional magazine citing the town’s Historical Commission, and the town has a demolition review bylaw. The result is a streetscape where a 1920s Colonial can share a block with a house built in the last few years.',
        'For painting that matters in practical ways. Older houses carry layers of paint, sometimes with lead, and need careful prep. Newer houses have clean drywall and engineered siding, where the work is about consistency, caulk lines and sheen across large spaces. Telling us which one you have at the start saves time.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'First Questions for a Wellesley Homeowner Planning Paint Work',
      items: [
        'What year was the house built, and has it been renovated?',
        'Is any of the paint original, and could it contain lead?',
        'Do trees shade the siding enough to hold moisture?',
        'Is the address in the Cottage Street Local Historic District or another area with review?',
        'Which rooms or elevations matter most to you first?',
        'Do you want one service or a combined interior and exterior plan?',
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead Rule Applies Across Older Wellesley',
      intro: 'Because so much of the town is older, this is the one rule most owners should know about.',
      permit: EPA_HUB,
    },
    {
      kind: 'seasons',
      heading: 'Painting Through the Wellesley Year',
      items: [
        {
          title: 'Spring siding checks',
          text: 'Inspect siding, plan exterior work and book early. Interiors can start as soon as you like.',
        },
        {
          title: 'Warm months on the outside of the house',
          text: 'Main exterior season. Interior work with open windows cures well too.',
        },
        {
          title: 'Fall before the cold nights',
          text: 'Mild days suit exteriors until nights turn cold; interiors fit before the holidays.',
        },
        {
          title: 'Cold months for work inside',
          text: 'Interior painting and cabinet work, plus planning colors for spring.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Get a Free Estimate for Your Wellesley Property',
      steps: [
        {
          title: 'Open the online form',
          desc: 'The site works through its online form and chat, so the form is the way to start a request.',
        },
        {
          title: 'Describe the property and the service',
          desc: 'Mention the age of the house, what areas need paint and any known problems.',
        },
        {
          title: 'Add photos if you have them',
          desc: 'Peeling areas, stained ceilings or the kitchen layout help narrow the scope.',
        },
        {
          title: 'Review the scope you receive',
          desc: 'Check that prep, repairs and cleanup are written down, not assumed.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What parts of Wellesley do you paint in?',
      a: 'Mass Painters Pro serves Massachusetts, including Wellesley Square, Wellesley Hills, Wellesley Farms and Lower Falls. Use the form to confirm your address.',
    },
    {
      q: 'Should I start with the interior or the exterior of an older Wellesley house?',
      a: 'Exterior work depends on weather, so many owners schedule it for the warm months and do interiors in winter. If there is a leak or peeling that lets water in, address the exterior first.',
    },
    {
      q: 'Is it worth repainting before listing a Wellesley house?',
      a: 'Fresh paint in neutral colors and tidy trim helps a house show well, but check which rooms and surfaces buyers will notice first. Not every wall needs a full repaint.',
    },
    {
      q: 'Does Wellesley require approval for exterior paint colors?',
      a: 'Properties within a local historic district may be subject to review. Ask the town about your address before choosing exterior changes beyond a like-for-like repaint.',
    },
    {
      q: 'Can I combine services in one project?',
      a: 'Yes. Many owners pair interior painting with cabinet refinishing, or exterior painting with trim repairs. Mention everything on the form so the estimate covers it together.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Wellesley',
      href: '/wellesley/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Wellesley',
      href: '/wellesley/exterior-painting',
      note: 'Siding, shade and the best months.',
    },
    {
      label: 'Cabinet refinishing in Wellesley',
      href: '/wellesley/cabinet-refinishing',
      note: 'Refinish or replace.',
    },
    {
      label: 'Commercial painting in Wellesley',
      href: '/wellesley/commercial-painting',
      note: 'Village storefronts and offices.',
    },
    {
      label: 'Painting in Needham',
      href: '/needham',
      note: 'The neighboring town.',
    },
  ],
};

export const wellesleyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const wellesleyHub: LocalPage = hub;
