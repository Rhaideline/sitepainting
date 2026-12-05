import type { CityProfile, LocalPage } from './types';

/*
 * SALISBURY, MA.
 *
 * Verified from search results (town and state sources could not be opened for
 * a full read, so no PermitFact is claimed):
 *  - Beach Road was built across the Great Marsh in 1866 and Salisbury Beach
 *    grew into a summer resort with hotels, cottages and amusement parks.
 *  - A 1913 fire destroyed more than 125 buildings on the beach.
 *  - Many summer cottages were later converted to year-round homes
 *    (Massachusetts Heritage Landscape Inventory).
 *  - Population swells from roughly 8,000 off-season to about 30,000 in summer.
 *  - Route 1 and Route 1A run through town; Route 110 ends at Route 1; I-95 Exit 58.
 *  - Massachusetts Historical Commission survey: historic town center shows
 *    Federal through Late Modern development.
 */

export const salisburyProfile: CityProfile = {
  slug: 'salisbury',
  county: 'Essex County',
  zips: ['01952'],
  areas: ['Salisbury Beach', 'Salisbury Point', 'Rings Island', 'Salisbury town center'],
  housing:
    'Salisbury mixes a beachfront stock of small summer cottages, many of them converted to year-round use, with condominiums that have been added in recent years, older village houses around the town center and Salisbury Point, and ordinary suburban houses inland. The historic town center shows development from the Federal period through the Late Modern period. The beach was rebuilt after a 1913 fire destroyed more than 125 buildings, so much of the oldest beach housing is early twentieth century or later.',
  ground:
    'The town sits between the Merrimack River, the Great Marsh and the Atlantic beach. Beach Road crosses the marsh. Low, flat ground, a high water table in places and constant wind-blown salt mean exterior coatings and indoor humidity are both tested harder here than in most inland Essex County towns.',
  landmarks: [
    'Salisbury Beach and the beachfront strip',
    'Great Marsh',
    'Merrimack River',
    'Beach Road',
    'Salisbury Town Hall on Beach Road',
  ],
  roads: ['Route 1', 'Route 1A', 'Route 110', 'Beach Road', 'I-95 (Exit 58)'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'salisbury/interior-painting',
  title: 'Interior Painting in Salisbury, MA: Cottages & Condos',
  description:
    'Interior painting for Salisbury MA homes: converted beach cottages, condos and village houses. Humidity, trim, lead-safe prep and what to ask first.',
  h1: 'Interior Painting for Salisbury Homes, Cottages and Condos',
  lede:
    'Walls, ceilings and trim in converted summer cottages, beachside condos and older village houses, prepped for a town with salt in the air and a damp season.',
  intro: [
    'Interior painting in Salisbury rarely means the same job twice. A house a few blocks from the beach may have started life as a summer cottage, built for July and August, and been converted to a year-round home decades later. A condominium near Route 1 has drywall and open ceilings. A house near the town center can carry paint layers from several eras. The room may look simple, but the surface under the paint decides how the job should be done.',
    'The beach changes the picture further. Salisbury Beach became a resort after Beach Road crossed the Great Marsh in 1866, and a fire in 1913 destroyed more than 125 buildings there. What was rebuilt was often light construction: thin wall boards, painted wood paneling, narrow trim. Add a population that grows from roughly 8,000 off-season to about 30,000 in summer, and you get homes that sit closed up for months, then run hard. Moisture moves through those rooms in ways it does not in a house heated all year.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'From Summer Shack to Year-Round Home: What Is Under Your Walls',
      paragraphs: [
        'Many Salisbury Beach cottages were first built for the warm months. When owners later winterized them, the work was often done in stages: a new heating system, some insulation, a new kitchen. Walls may be a patchwork of wood paneling, plaster, board and drywall within the same house, and each takes paint differently. Knotty pine paneling will bleed resin through a thin coat. Old boards painted with oil-based enamel will not accept latex until they are sanded and primed. A good estimate starts with walking the house and testing a few spots, not with a square-foot guess.',
        'Salt air does not stay outdoors. Window tracks, door hardware and the lower edges of trim collect a fine film that interferes with adhesion. In a house near the water, we treat a wash of those areas as part of prep rather than an extra, because paint over residue is the usual reason for peeling at sills.',
        'If you own a house that is empty over winter, tell the painter. Cold, unheated rooms and low-temperature surfaces change which products are practical and how long a room should be heated before and after painting.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Through Notes for a Salisbury Interior Estimate',
      intro: 'Bring these up while the estimator is standing in your rooms. They cost nothing to ask and change the plan.',
      items: [
        'Does the house have mildew spotting on closet walls, bathroom ceilings or north-facing corners, and was the cause fixed?',
        'Is any wall paneling real wood, and do you want it painted, whitewashed or left alone?',
        'Which rooms were added or converted later, and do they match the original in texture?',
        'Is there ceiling staining from a roof, a window or a bathroom above?',
        'Was the house built before 1978, and has anyone checked the trim and windows for lead paint?',
        'Will you be in the house during the work, or is it closed up between visits?',
        'Do window and door trim need caulk repair where salt air has opened joints?',
        'Which colors should work with plenty of strong beach light, and which with a dim interior?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Room-by-Room Problems in Coastal Salisbury Houses',
      intro: 'The same handful of issues show up again and again near the water.',
      items: [
        {
          title: 'Bathroom ceilings that never fully dry',
          text: 'Small beach bathrooms often have a weak fan or none. Paint blisters and mildew returns. The fan, not a fresh coat, is the first fix; then a mildew-resistant primer and washable finish.',
        },
        {
          title: 'Upstairs rooms that swing hot to cold',
          text: 'Cape and cottage upper floors run hot in July and cold in January. That swing cracks caulk lines at slopes and corners. Flexible caulk and slightly more patch work make repaints last.',
        },
        {
          title: 'Kitchens near the back door',
          text: 'Sand and salt tracked in become fine grit on walls and trim. Semi-gloss on trim and a scrubbable wall paint hold up better than flat.',
        },
        {
          title: 'Paneled dens and basements',
          text: 'Wood paneling is common in older Salisbury houses. It can be painted, but it needs de-glossing, filling the grooves if you want a smoother look and a stain-blocking primer.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes for a Humid Coastal House',
      columns: ['Room or surface', 'Sheen to consider', 'Why in Salisbury'],
      rows: [
        ['Bathroom ceilings and walls', 'Satin or semi-gloss', 'Steam and weak ventilation; the surface wipes clean'],
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Hides patched drywall in strong beach light'],
        ['Kitchen and entry walls', 'Satin', 'Scrubbable when sand and salt get tracked in'],
        ['Trim, doors, paneling', 'Semi-gloss', 'Hard film that resists salt film and wiping'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Indoor Work Around a Beach House Calendar',
      items: [
        { title: 'Before the rental weeks start', text: 'Bedrooms and baths are easiest to finish while the house is still empty and windows can stay open for airing.' },
        { title: 'Between guest turnovers', text: 'Short jobs such as touch-ups and trim fit gaps, as long as rooms have time to air out.' },
        { title: 'The first quiet weeks of September in town', text: 'Quieter streets and drier air make this a practical stretch for whole-room repaints.' },
        { title: 'Winter weeks with the heat on in a cottage', text: 'Fine for interiors if the house is kept at a steady, comfortable temperature while paint cures.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Houses From Before 1978: Lead-Safe Habits in Older Salisbury Homes',
      paragraphs: [
        'Salisbury has houses from the Federal period, from the early resort years and from every decade since. If your house was built before 1978, the paint on windows, doors and trim may contain lead. That does not mean you cannot paint. It means sanding, scraping and demolition should be done with containment and wet methods, not dry sanding in a room where children play. The state guide on lead paint is worth reading before you hire anyone.',
        'Ask any painter how they handle pre-1978 homes: plastic containment, HEPA vacuums, wet scraping, cleanup. A confident answer means the work will be done properly. Our blog explains the basics in plain language, and you can raise it at the free estimate.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Salisbury beach cottage was a summer house. Does that change how it should be painted?',
      a: 'Often yes. Summer cottages were frequently built with thin boards, paneling and trim that have moved with the seasons, and later winterizing may have added drywall in some rooms and not others. Painters usually need different prep and primer for each surface in the same house, so a walk-through matters more than a quote based on square footage.',
    },
    {
      q: 'Why does paint peel on the inside of windows in my Salisbury house?',
      a: 'The usual causes are condensation running down glass onto sills, salt film that was never washed off, or old glossy paint that was never sanded. Fixing it generally means cleaning, scraping to sound paint, sanding, priming and using a durable semi-gloss. If water keeps reaching the sill, the cause has to be addressed too.',
    },
    {
      q: 'Can paneling in a Salisbury cottage be painted without it looking cheap?',
      a: 'It can. Results depend on cleaning, de-glossing and priming properly. Some owners fill the grooves for a flat wall look, and others keep the lines and paint them for a beachy board effect. Real wood paneling with knots needs a stain-blocking primer or the resin shows through.',
    },
    {
      q: 'Is it a problem to paint a house that is cold or closed up in winter?',
      a: 'It can be. Most paints have a minimum temperature for application and drying, and cold surfaces can sweat when heat is switched on. Rooms generally need to be heated to a comfortable temperature before, during and after painting, so ask about heating before scheduling a winter job.',
    },
    {
      q: 'How do I deal with mildew spots before repainting a bathroom near the beach?',
      a: 'Clean the area with an appropriate mildew cleaner, rinse, let it dry, and fix the ventilation, because spores return if humidity stays high. Then prime with a mildew-resistant primer and use a washable finish. Painting over living mildew generally brings it back.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Salisbury',
      href: '/salisbury/exterior-painting',
      note: 'Salt, wind and sun on the outside of the same houses.',
    },
    {
      label: 'Cabinet refinishing in Salisbury',
      href: '/salisbury/cabinet-refinishing',
      note: 'Often done in the same visit as a kitchen repaint.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What to know before sanding or scraping pre-1978 paint.',
    },
    {
      label: 'Interior painting in Haverhill',
      href: '/haverhill/interior-painting',
      note: 'A nearby city with an older, denser housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'salisbury/exterior-painting',
  title: 'Exterior House Painting in Salisbury, MA: Salt & Wind',
  description:
    'Exterior painting in Salisbury MA: salt air, wind off the marsh and freeze-thaw on cedar, vinyl and trim. Prep, season windows and questions to ask.',
  h1: 'Exterior House Painting Built for Salisbury’s Coast',
  lede:
    'Shingles, clapboard and trim facing the Atlantic, the Great Marsh or the Merrimack, prepped and coated for salt, wind and a hard winter.',
  intro: [
    'A paint job on the outside of a Salisbury house fights three things at once: salt carried on the wind, strong sun and moisture off the water and marsh, and the freeze-thaw cycle every Massachusetts winter brings. The town sits between the Atlantic beach, the Great Marsh and the Merrimack River, so almost every wall is exposed to one of them. A coat that would last a long time a few miles inland can chalk, blister or peel noticeably sooner at the beach.',
    'The housing adds variety. Salisbury Beach has small cottages that began as summer homes, many converted to year-round use, plus newer condominiums. Around the town center and Salisbury Point there are older village houses, some from the Federal period onward. Each has different siding, trim and failure patterns, and the right prep for a cedar-shingle cottage is not the same as for vinyl-sided condo trim or a clapboard house with eighty years of paint.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Wind-Borne Salt Does to a Painted Wall',
      intro: 'Beach exposure shows up in a few predictable ways. Spot them early and a repaint stays a repaint.',
      items: [
        {
          title: 'A chalky film that rubs off on your hand',
          text: 'Sun and salt break down the surface of old paint. Chalk must be washed off before recoating or the new paint bonds to dust instead of the wall.',
        },
        {
          title: 'Bubbles on the ocean-facing side only',
          text: 'Moisture pushing through the wall from inside, or driven in by storms, lifts paint in blisters. Cause comes first: gutters, flashing, caulk, ventilation.',
        },
        {
          title: 'Rust streaks below nail heads and hardware',
          text: 'Salt speeds up corrosion. Rusting fasteners bleed brown lines through the finish unless they are set, spot-primed or replaced with corrosion-resistant ones.',
        },
        {
          title: 'Peeling at the bottom of trim and corner boards',
          text: 'Water wicks up from sand-splashed ground and decks. End grain left unsealed is the first place paint lets go.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Windows on the Salisbury Calendar',
      intro: 'The best moments are narrower at the shore than inland. A general guide, not a promise of dates.',
      items: [
        {
          title: 'Late spring, once the walls dry out',
          text: 'Walls are dry after the thaw and before tourist traffic ramps up. Evenings can still be cool or foggy, so check temperatures and dew at the start and end of the day.',
        },
        {
          title: 'Summer sun on south and west walls',
          text: 'Dependable, but beach rental weeks fill calendars. Direct sun on west and south walls dries paint too fast; crews often follow the shade around the house.',
        },
        {
          title: 'Early fall, the drier second window',
          text: 'Often the best weather for application: lower humidity, cooler nights and less demand on summer owners. Plan so the final coat is cured before a hard cold snap.',
        },
        {
          title: 'Winter is for estimates, not coating',
          text: 'Not for exterior coating. Use it to inspect, get estimates and book work for spring.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Cedar, Clapboard, Vinyl and Composite: Prep Differences on the Shore',
      intro: 'Same town, different siding, different plan.',
      columns: ['Siding', 'Prep that matters most', 'Common Salisbury problem', 'Finish note'],
      rows: [
        ['Cedar shingles', 'Wash, let dry fully, spot-prime bare wood', 'Gray weathering and mildew on shaded sides', 'Some owners prefer a solid stain for easier future refresh'],
        ['Wood clapboard', 'Scrape to sound paint, sand edges, caulk joints', 'Peeling at lower courses and window heads', 'Back-priming new boards pays off'],
        ['Vinyl', 'Wash only; not all vinyl can be painted dark', 'Chalking and fade on south and west faces', 'Lighter colors avoid heat-warp'],
        ['Fiber-cement or composite trim', 'Clean, prime cut edges', 'Edge swelling where water reaches the bottom', 'Seal every cut end before installation'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Salisbury Exterior',
      steps: [
        {
          title: 'Walk the house with a ladder, not just from the street',
          desc: 'Salt damage hides at sills, under eaves and behind downspouts. Close inspection tells you whether you need paint or carpentry first.',
        },
        {
          title: 'Wash away salt, chalk and mildew',
          desc: 'Low-pressure washing with the right cleaner, followed by drying time. Pressure that is too high drives water behind siding.',
        },
        {
          title: 'Scrape, sand and repair rot',
          desc: 'Failed paint comes off to a sound edge. Soft wood is cut out and replaced, not filled and painted.',
        },
        {
          title: 'Spot-prime, caulk and set fasteners',
          desc: 'Bare wood gets primer, rusty heads are dealt with and joints are caulked with exterior-rated sealant.',
        },
        {
          title: 'Coat in sequence with the sun',
          desc: 'Two finish coats applied when surface and air temperature suit the product, working with shade rather than against it.',
        },
        {
          title: 'Final walk and a maintenance note',
          desc: 'You see the work close up. A short list of what to wash or recaulk each year helps the finish last.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for a Beachside Repaint',
      items: [
        'Does the estimate describe washing and scraping, not just painting?',
        'How will the crew treat nail heads and hardware that are rusting?',
        'Which products suit direct salt exposure, and why those?',
        'Who repairs rotted trim, and is carpentry priced separately?',
        'What happens if fog or rain delays the schedule at the shore?',
        'Is your house in a flood zone, and do you plan other work that would need a permit?',
        'Are shrubs, decks and outdoor furniture covered or moved?',
        'Was the house built before 1978, requiring lead-safe practices on scraping?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Marsh, River and Ocean Sides of Town Weather Differently',
      paragraphs: [
        'Salisbury is not one exposure. Houses on the beach strip take salt spray and strong wind directly. Properties along the Merrimack face river humidity and winter wind. Homes beside the Great Marsh sit in damp, often still air that grows mildew on shaded walls and under overhangs. Inland houses near Route 1 are exposed less to salt but get plenty of freeze-thaw.',
        'That affects both product choice and maintenance. Mildew-prone sides may need a cleaner coat plan and a more frequent wash. Salt-heavy sides should be rinsed with fresh water periodically, a simple habit that extends coating life. A good estimator asks which side of town you are in before talking about colors.',
        'Color matters more than people expect. Dark colors on a sun-baked south wall absorb heat and stress the film, and the same color in the shade is perfectly happy. Test a patch on the side that gets the most sun.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does exterior paint need redoing on a house near Salisbury Beach?',
      a: 'There is no single number. Salt, sun and wind shorten the life of coatings near the water, and the south and ocean-facing walls usually wear first. Regular washing, caulk checks and early touch-up at sills and trim can stretch time between full repaints.',
    },
    {
      q: 'Can you paint over mildew on the north side of my Salisbury house?',
      a: 'It should be cleaned off first with a suitable mildew cleaner and allowed to dry. Painting over it traps it, and it tends to return through the new coat. Reducing shade, trimming plants and keeping gutters clear helps keep it from coming back.',
    },
    {
      q: 'Is it better to stain or paint cedar shingles near the water?',
      a: 'Both are used. Solid stains are often easier to refresh because they weather rather than peel, while paint gives a crisper look but needs more careful prep. The choice depends on how worn the shingles are, how much sun they get and how much upkeep you want.',
    },
    {
      q: 'Do I need a permit just to repaint the outside of my Salisbury house?',
      a: 'Repainting is generally ordinary maintenance, but rules vary by property. Some areas have local review for exterior changes, and work involving carpentry or structure can need a permit. Confirm your address with the Salisbury building department and any local commission before work starts.',
    },
    {
      q: 'Why did my new paint fail on one wall but not the others?',
      a: 'Usually the cause is water, not the paint itself: a leaking gutter, missing flashing, sprinkler overspray or moisture moving out from inside. A single bad wall points to a local cause that must be fixed before recoating.',
    },
    {
      q: 'Can vinyl siding on a Salisbury condo be painted?',
      a: 'Sometimes. Vinyl can be painted with suitable products, but darker colors than the original can make it absorb heat and warp. Association rules also matter; check them before choosing a color.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Salisbury',
      href: '/salisbury/interior-painting',
      note: 'Humidity and salt film affect the inside of the same houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How to think about products for freeze-thaw and moisture.',
    },
    {
      label: 'Exterior painting in Haverhill',
      href: '/haverhill/exterior-painting',
      note: 'Inland Merrimack Valley, with older clapboard houses.',
    },
    {
      label: 'Painting in Salisbury overview',
      href: '/salisbury',
      note: 'All four services for this town in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'salisbury/cabinet-refinishing',
  title: 'Cabinet Refinishing in Salisbury, MA: Cottage Kitchens',
  description:
    'Kitchen cabinet refinishing in Salisbury MA: small cottage kitchens, condo layouts and humid beach air. Finishes, prep and refinish vs replace.',
  h1: 'Cabinet Refinishing for Salisbury Kitchens and Baths',
  lede:
    'Refinish the cabinets you have in beach cottages, condos and older village houses, with finishes chosen for humid, salty air.',
  intro: [
    'Many Salisbury kitchens were not planned as year-round kitchens. In a converted beach cottage the cabinets may date from the first winterization: a short run of plywood or pine boxes with simple doors, sometimes painted several times. Condominium kitchens tend to be newer but compact. In both, the layout is fixed by walls and plumbing, which is a good reason to consider refinishing before ripping out everything.',
    'Coastal air adds a specific challenge. Cabinets near a sink, a back door or an open window collect moisture and fine salt film. A finish that holds up inland can feel sticky or dull at the beach if the surface was not degreased and sealed properly. This page covers what that means for kitchens and bathrooms in Salisbury, and how to decide whether refinishing is the right call.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Salisbury Kitchen Decision',
      intro: 'No option is right for every kitchen. Here is how they differ in a small coastal house.',
      columns: ['Option', 'Good fit when', 'Not a good fit when', 'Disruption'],
      rows: [
        ['Refinish (paint or spray)', 'Boxes are sound and the layout works', 'Doors are warped or boxes water-damaged', 'Doors off-site or sprayed in place; kitchen usable most of the time'],
        ['Reface', 'You want new door fronts and keep boxes', 'Boxes are swollen at the base', 'Moderate; new fronts and hardware'],
        ['Replace', 'Layout needs to change or boxes are failing', 'Budget or timing is tight', 'Highest; demolition and new plumbing or electrical'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What We Look for in Cottage and Condo Cabinets',
      items: [
        {
          title: 'Sink bases that have taken on water',
          text: 'Moisture wicks into particleboard and plywood. Light swelling can sometimes be filled and sealed; deep swelling usually means replacing the box.',
        },
        {
          title: 'Grease and salt film on the doors',
          text: 'Surfaces near the stove and back door must be degreased and cleaned. Finish applied over film fails at the edges first.',
        },
        {
          title: 'Many old coats of paint',
          text: 'Cottage cabinets are often painted repeatedly. Thick layers hide profile and chip. Stripping or sanding back may be needed for a clean result.',
        },
        {
          title: 'Hinges and pulls rusted by salt',
          text: 'New hardware often does more for a kitchen than the paint color. Matching hole spacing saves new drilling.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'A Kitchen Refinish in Sequence',
      intro: 'The order that gives a finish that is hard, smooth and survives wet hands.',
      steps: [
        {
          title: 'Label, remove and bag doors and hardware',
          desc: 'Every door is numbered so it returns to its opening. Hardware is saved or replaced as you decide.',
        },
        {
          title: 'Degrease and deep clean everything',
          desc: 'Kitchen grease and coastal salt film must go first. This is the single most important step for adhesion.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dents, gouges and open grain are filled. Surfaces are scuffed so the primer bonds.',
        },
        {
          title: 'Bonding primer on every surface',
          desc: 'A primer made for slick or previously finished surfaces, matched to wood, laminate or old paint.',
        },
        {
          title: 'Finish coats, with proper cure time between',
          desc: 'Thin, even coats of a durable cabinet-grade finish. Doors should cure before reinstalling to avoid sticking.',
        },
        {
          title: 'Reinstall, adjust and review',
          desc: 'Doors are rehung and aligned, and you check hinge swing and soft-close behavior together.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Layouts, Big Visual Changes',
      paragraphs: [
        'Salisbury kitchens in cottages and condos are often compact. In a small room, cabinet color has an outsized effect. A lighter color can make a narrow galley feel wider, while a deep blue or green on lower cabinets gives contrast without covering every surface. Strong beach light shows brush marks and uneven sheen, so a sprayed finish often looks cleaner than rolled paint.',
        'Think about the whole room. If you refinish cabinets but leave a yellowed ceiling and dull trim, the cabinets will look out of place. Many owners combine cabinet work with a wall repaint in the same visit.',
        'If you rent out your house, ask about durability. Cabinet finishes meant for heavy use cure harder, and a satin or semi-gloss finish is easier to wipe between guests.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Project Around Salisbury Seasons',
      items: [
        {
          title: 'Before summer',
          text: 'Spring is a good moment for owners who want the kitchen finished before guests arrive or the house fills up.',
        },
        {
          title: 'Slow cure in a Salisbury summer',
          text: 'Humid weather slows curing. Refinishing is still possible with ventilation and dehumidification, but expect longer waits.',
        },
        {
          title: 'Fall, before a seasonal house closes',
          text: 'Cooler, drier air helps finishes cure. A good time for seasonal owners to schedule work before closing up.',
        },
        {
          title: 'Winter work on doors off-site',
          text: 'Doors can be finished off-site in a controlled space. Keep the house heated while work and cure continue.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before Refinishing Cabinets in Salisbury',
      items: [
        'Will doors be sprayed off-site or in my house, and how is overspray controlled?',
        'How are surfaces degreased and cleaned before priming?',
        'What happens if a box under the sink is swollen from water?',
        'How long until I can use the kitchen and put dishes back?',
        'What is the finish rated for wiping, scrubbing and humidity?',
        'Can you match my existing hardware holes or will new ones be drilled?',
        'Was the house built before 1978, and has old cabinet paint been tested?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in a Salisbury beach cottage be refinished if they are old plywood?',
      a: 'Often yes, if the boxes are structurally sound. Plywood takes primer and finish well when cleaned and sanded. Water damage near sinks and exterior walls is the usual reason a box must be replaced instead.',
    },
    {
      q: 'Why does cabinet paint feel tacky in humid summer weather?',
      a: 'Humidity slows curing, and finishes can stay soft for longer than the label suggests. Good ventilation, thin coats and giving doors extra time to cure before closing them reduces sticking.',
    },
    {
      q: 'Is refinishing worth it in a small condo kitchen?',
      a: 'It can be, especially when the layout works and the boxes are sound. Replacing cabinets means demolition and new countertops, while refinishing keeps the footprint and changes the look. Check association rules for any work that creates noise or dust.',
    },
    {
      q: 'Should I change my cabinet hardware when refinishing?',
      a: 'It is a good time. New pulls and hinges change the feel for a modest cost, and salt air tends to corrode old finishes. Matching existing screw spacing avoids filling and redrilling holes.',
    },
    {
      q: 'Will a refinished finish chip around a stove or dishwasher?',
      a: 'Any finish can chip at heavy-contact edges. Proper cleaning, a bonding primer and a hard cabinet-grade topcoat reduce it. Edges near the stove and dishwasher are the places to check first over time.',
    },
    {
      q: 'Can I refinish bathroom vanities in a house near the water?',
      a: 'Yes, with attention to moisture. Vanities need sealing at edges and base, and a finish that tolerates steam. If the box is swollen at the bottom, replacement may be wiser than painting.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Salisbury',
      href: '/salisbury/interior-painting',
      note: 'Walls, ceilings and trim around the same kitchen.',
    },
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer look at the refinish-or-replace decision.',
    },
    {
      label: 'Cabinet refinishing in Methuen',
      href: '/methuen/cabinet-refinishing',
      note: 'Nearby town with a different mix of kitchen ages.',
    },
    {
      label: 'Get a free estimate',
      href: '/contact',
      note: 'Describe your kitchen in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'salisbury/commercial-painting',
  title: 'Commercial Painting in Salisbury, MA: Shops & Offices',
  description:
    'Commercial painting in Salisbury MA for beach businesses, Route 1 shops, offices and rentals. Off-hours scheduling, salt-ready exteriors and prep.',
  h1: 'Commercial Painting for Salisbury Businesses',
  lede:
    'Storefronts, restaurants, motels, offices and rental properties painted around your hours, your guests and the beach season.',
  intro: [
    'Business life in Salisbury follows the calendar. Salisbury Beach grew up as a resort after Beach Road crossed the Great Marsh in 1866, with hotels, restaurants, shops and arcades, and the town’s population still swells from roughly 8,000 off-season to about 30,000 in summer. A business there has a short, busy stretch and a long quiet one, and a paint job has to fit between them.',
    'Away from the beach, Route 1 and Route 1A carry local traffic and travelers, and offices, shops and service businesses line the roads. Interstate 95 reaches town at Exit 58. The buildings differ: seaside storefronts exposed to salt, roadside retail with large signage walls, small offices, and multi-unit rentals. This page covers how commercial painting works for those building types and what an owner or property manager should ask.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Keeping a Salisbury Storefront Open While It Is Painted',
      intro: 'A sequence that keeps customers coming through the door.',
      steps: [
        {
          title: 'Map the busy hours with the painter',
          desc: 'Restaurant lunch hours, motel check-ins and shop weekends decide what is painted when. Share them before the schedule is built.',
        },
        {
          title: 'Section the building into work zones',
          desc: 'One area is painted and cured while another stays open, with clear signage for staff and visitors.',
        },
        {
          title: 'Do noisy and smelly prep outside open hours',
          desc: 'Sanding, power washing and strong-smelling coatings go early morning or after close.',
        },
        {
          title: 'Use low-odor products where people work',
          desc: 'Interiors where staff and customers breathe get low-VOC options and ventilation.',
        },
        {
          title: 'Walk the job with the manager before leaving',
          desc: 'Final punch list, then furniture or signs go back so you can open the next day.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Salisbury Building Types and How Each Is Painted',
      columns: ['Building type', 'Main concern', 'Typical approach', 'Timing'],
      rows: [
        ['Beach-area shop or restaurant', 'Salt, sand and sun on the exterior', 'Wash, scrape, spot-prime and coat with durable products', 'Shoulder seasons, off-peak weeks'],
        ['Motel or rental units', 'Turnover between guests', 'Room-by-room schedule with quick-cure finishes', 'Off-season, or block-booked weeks'],
        ['Route 1 roadside retail', 'Large wall areas and signs', 'Lift access, masking around signage and a fast cycle', 'Weeknights and early mornings'],
        ['Small office or clinic', 'Quiet and clean air', 'Low-odor finishes, tidy zones and scheduled floors', 'Weekends or after hours'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Surface Problems That Show Up Near the Water',
      items: [
        {
          title: 'Metal doors and railings rusting at the edges',
          text: 'Salt attacks steel. Rust is removed back to sound metal, treated and primed with a rust-inhibiting product before painting.',
        },
        {
          title: 'Block and masonry walls that flake',
          text: 'Moisture moves through block. Paint needs a breathable masonry coating, and cause of dampness should be found.',
        },
        {
          title: 'Faded signage walls',
          text: 'Strong sun bleaches bold colors. Choosing fade-resistant colors for brand walls cuts repainting.',
        },
        {
          title: 'Scuffed interior corridors and counters',
          text: 'Carts, luggage and foot traffic mark low walls. Scrubbable, harder finishes hold up better in public circulation.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Property Manager’s Brief for a Salisbury Painting Bid',
      intro: 'Give bidders the same information so the quotes can be compared fairly.',
      items: [
        'Hours the building is open, and which areas must stay accessible.',
        'Whether tenants, guests or customers are present during work.',
        'Building age and whether any paint predates 1978.',
        'Surfaces to be painted: block, metal, wood, drywall, stucco.',
        'Brand colors or landlord color standards that must match.',
        'Access needs: lifts, scaffolding, parking and loading.',
        'Whether a sign permit or landlord approval is needed for changes.',
        'Cure and reopening requirements for food service or retail.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Seasonal Operators: Using the Quiet Months',
      paragraphs: [
        'For beach-area businesses, late fall through early spring is the natural window. Foot traffic is light, rooms are empty and crews can work without disturbing guests. The tradeoff is weather: exterior coating needs temperatures that suit the product, so exterior work often belongs in the shoulder seasons while interiors take the winter.',
        'Plan backward from opening day. If a restaurant or motel needs to be ready in spring, the interior schedule should end well before that date to allow for curing and touch-up. Tell the painter what could go wrong if the opening shifts.',
        'Year-round businesses along Route 1 have a different rhythm. They often prefer short night or weekend shifts, with large areas finished in a few visits rather than dragging on for weeks.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Commercial Painting Year in a Beach Town',
      items: [
        {
          title: 'Quiet months, interiors first',
          text: 'Interiors, common areas and guest rooms. Heat the space so coatings cure properly.',
        },
        {
          title: 'Exterior work before the beach fills',
          text: 'Exterior washing, repairs and coating before the busy weeks, when evenings are still quiet.',
        },
        {
          title: 'High season, touch-ups only',
          text: 'Minor touch-up only for most seasonal businesses; large projects collide with peak customers.',
        },
        {
          title: 'Last exterior window of the year',
          text: 'A second exterior window, plus the last chance before cold air limits coating work.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Salisbury restaurant be repainted without closing completely?',
      a: 'Often it can be done in phases. Dining areas, kitchens and entries are separated into zones and painted when closed or after hours, using low-odor products. Health department expectations for food areas should be confirmed before scheduling.',
    },
    {
      q: 'When is the best time to paint a beach-area motel?',
      a: 'The off-season is usually most practical because rooms are empty. Interior work fits winter, while exteriors fit late spring or early fall when temperatures suit the coating. Planning should leave time to cure before guests return.',
    },
    {
      q: 'How do you paint exterior metal near the ocean?',
      a: 'Loose rust is removed, bare metal is primed with a rust-inhibiting product, and a durable topcoat is applied. Without proper prep, salt air brings rust back through the finish within a season or two.',
    },
    {
      q: 'Do I need landlord or association approval to repaint my Salisbury storefront?',
      a: 'Often yes, especially for exterior colors and signage. Many leases and associations specify approved colors. Check your lease and any local sign rules before ordering paint.',
    },
    {
      q: 'Can an office in a Route 1 building be painted on weekends?',
      a: 'Yes, many offices choose weekends or evenings. Plan for moving furniture, protecting equipment and giving the space time to air out before Monday. Low-odor products help.',
    },
    {
      q: 'What does a commercial painting estimate in Salisbury usually include?',
      a: 'A written scope listing surfaces, prep steps, number of coats, access equipment, schedule and cleanup. If something is excluded, such as repairs or lead testing, it should be stated clearly so quotes can be compared.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning and scheduling advice for owners.',
    },
    {
      label: 'Exterior painting in Salisbury',
      href: '/salisbury/exterior-painting',
      note: 'Salt and weather considerations for building exteriors.',
    },
    {
      label: 'Commercial painting in Andover',
      href: '/andover/commercial-painting',
      note: 'Office and light-industrial buildings along the I-93 corridor.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your building and hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const salisburyHub: LocalPage = {
  key: 'salisbury',
  title: 'Painters in Salisbury, MA: Beach, Marsh & River',
  description:
    'Painting in Salisbury MA: interior, exterior, cabinet and commercial work for beach cottages, condos and village homes. Request a free estimate.',
  h1: 'Painting in Salisbury, Massachusetts',
  lede:
    'A coastal town of beach cottages, condominiums and older village houses, where salt, humidity and a seasonal calendar shape every paint job.',
  intro: [
    'Salisbury, in Essex County, sits where the Merrimack River, the Great Marsh and the Atlantic meet. Its ZIP code is 01952. The town includes Salisbury Beach, Salisbury Point, Rings Island and the town center, and Route 1, Route 1A and Route 110 all run through or end here. Painting in a town like this is shaped by the setting before it is shaped by color.',
    'Beach Road was built across the Great Marsh in 1866, and the beach became a summer resort. A fire in 1913 destroyed more than 125 buildings, and many of the cottages that followed were later converted to year-round homes. Condominiums have been added in recent years. This page gives a homeowner or business owner a map of what painting involves in town and where to go next for each service.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why a Coastal Town Needs Its Own Painting Plan',
      paragraphs: [
        'Paint does not fail at random in Salisbury. Wind-driven salt dulls and chalks coatings, marsh and river humidity grows mildew on shaded walls and ceilings, and winter freeze-thaw opens joints that summer sun then bakes. A repaint that ignores these causes tends to repeat the same failure.',
        'The housing stock matters just as much. Light cottage construction behaves differently from a condominium or a Federal-period house near the town center. A painter who treats them the same will miss the prep that makes the finish last.',
        'The seasonal rhythm also counts. With population rising from roughly 8,000 off-season to about 30,000 in summer, contractor calendars and guest calendars compete. Planning early in the shoulder seasons is usually easier than squeezing work into July.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Services, Four Different Salisbury Problems',
      intro: 'Each service has its own page for this town.',
      items: [
        {
          title: 'Inside: cottages, paneling, humid baths',
          text: 'Converted cottages, paneling, humid bathrooms and older trim. See the interior page for lead-safe prep in pre-1978 houses.',
        },
        {
          title: 'Outside: salt, wind and sun',
          text: 'Salt, wind and sun on shingles, clapboard and vinyl. The exterior page covers season windows and prep.',
        },
        {
          title: 'Kitchens: compact cottage and condo layouts',
          text: 'Compact cottage and condo kitchens, refinish versus replace, and finishes for humid air.',
        },
        {
          title: 'Business: beach shops, motels, Route 1',
          text: 'Beach businesses, Route 1 shops, motels and offices, scheduled around the season.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'What to Schedule When in Salisbury',
      items: [
        {
          title: 'Winter planning in Salisbury',
          text: 'Interior rooms, cabinet refinishing and estimates for spring exterior work.',
        },
        {
          title: 'Spring washing and coating',
          text: 'Exterior washing, repairs and coating once walls have dried, before beach traffic builds.',
        },
        {
          title: 'July and August limits',
          text: 'Limited, mostly touch-up, since guests and heat crowd the calendar.',
        },
        {
          title: 'Fall brings a second window at the shore',
          text: 'A second exterior window with drier air, and interiors before closing a seasonal house.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Request to Finished Job',
      steps: [
        {
          title: 'Send the online form with a few photos',
          desc: 'Describe the rooms or sides of the house and what is bothering you. Photos of peeling spots help.',
        },
        {
          title: 'Walk the property together',
          desc: 'The estimate is based on what is actually there: siding type, moisture signs, age and access.',
        },
        {
          title: 'Review a written scope',
          desc: 'Surfaces, prep, coats and schedule should all be written down so you can compare bids.',
        },
        {
          title: 'Schedule around your season',
          desc: 'Seasonal owners and rental hosts can pick weeks that avoid guests.',
        },
        {
          title: 'Final walk-through',
          desc: 'You check the work and a short care note covers washing and caulk checks.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Salisbury Painter',
      items: [
        'How do you prepare surfaces that have salt film or mildew?',
        'What is your plan for a house built before 1978?',
        'Who handles rotted trim or carpentry found during prep?',
        'How will weather and fog be handled at the shore?',
        'Is any part of my property under local review, such as a neighborhood preservation district or commission?',
        'What is included in the written scope and what is excluded?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Checking Local Rules Before Exterior Changes',
      paragraphs: [
        'Ordinary repainting is generally maintenance, but Salisbury has a Historical Commission and a Rings Island neighborhood preservation committee listed on the town website. We did not open their rules for this page, so we cannot say what they require. If your house is in an older area, ask the town whether any review applies to exterior color or materials before work begins.',
        'Properties near the marsh, river or beach may also be subject to conservation and flood rules for work beyond painting, such as decks, stairs or siding replacement. Painting alone usually does not trigger them, but the town is the right place to confirm.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What does a painting estimate cover for a house in Salisbury, MA?',
      a: 'A good estimate lists the surfaces, the prep steps, the number of coats and the schedule. In a coastal town it should also mention washing salt and mildew and how rotted wood will be handled, so you can compare bids fairly.',
    },
    {
      q: 'Is it harder to find painting windows in Salisbury because of the beach season?',
      a: 'Summer calendars fill with guests and owners, so many people book in the shoulder seasons instead. Booking early in spring or fall usually gives more flexibility than waiting until July.',
    },
    {
      q: 'Do Salisbury Beach cottages need different painting than houses inland?',
      a: 'Often yes. Salt air, humidity and light construction change prep and product choices. Inland houses near Route 1 deal more with freeze-thaw than with salt spray.',
    },
    {
      q: 'Can I get a painting estimate for a seasonal house I am not living in?',
      a: 'Yes. Send the online form with photos and your availability. A walk-through can be arranged when you are at the house, and work can be scheduled before you close up for winter.',
    },
    {
      q: 'Should I paint inside or outside first in a Salisbury home?',
      a: 'Exterior work is usually weather dependent, so many people book it in spring or fall and do interiors in winter. If water damage inside is linked to the outside, fix the exterior cause first.',
    },
    {
      q: 'Who do I contact to ask whether my Salisbury property needs approval for exterior work?',
      a: 'Start with the town’s building department, and ask about the Historical Commission or any neighborhood preservation committee if your house is older. They can say whether review applies to your address.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Salisbury',
      href: '/salisbury/interior-painting',
      note: 'Cottage conversions, paneling and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Salisbury',
      href: '/salisbury/exterior-painting',
      note: 'Salt, wind and season windows.',
    },
    {
      label: 'Cabinet refinishing in Salisbury',
      href: '/salisbury/cabinet-refinishing',
      note: 'Small kitchens and humid air.',
    },
    {
      label: 'Commercial painting in Salisbury',
      href: '/salisbury/commercial-painting',
      note: 'Beach businesses and Route 1 properties.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Online form, no obligation.',
    },
  ],
};

export const salisburyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
