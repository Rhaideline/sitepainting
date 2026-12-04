import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SAUGUS, MA — research sheet.
 *
 * Sources consulted: NPS Saugus Iron Works National Historic Site pages
 * (nps.gov/sair), Massachusetts DCR/MDC history of Breakheart Reservation,
 * published village lists and local-history summaries for Saugus (Cliftondale,
 * Saugus Center, East Saugus, Lynnhurst, Pleasant Hills, Oaklandvale),
 * and the EPA Renovation, Repair and Painting program pages (opened).
 * The mass.gov lead page and the Massachusetts Historical Commission
 * town report blocked automated access, so no state-specific or local
 * historic-district rule is listed.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting program',
  rules: [
    'EPA’s RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, and that their employees be trained in lead-safe work practices.',
    'Firms doing that work must be EPA- or state-certified and must use certified renovators who follow specific work practices to prevent lead contamination.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent out all or part of the property, run a childcare business there, or flip houses for profit.',
    'A landlord or property management company has to comply when work on a rental disturbs painted surfaces.',
  ],
};

export const saugusProfile: CityProfile = {
  slug: 'saugus',
  county: 'Essex County',
  zips: ['01906'],
  areas: [
    'Saugus Center',
    'Cliftondale',
    'East Saugus',
    'North Saugus',
    'Lynnhurst',
    'Pleasant Hills',
    'Oaklandvale',
    'Hammersmith Village',
    'Golden Hills',
    'Blacksmith Village',
  ],
  housing:
    'Saugus is a mix of older village housing and later suburban growth. Cliftondale and East Saugus grew around nineteenth-century tobacco manufacturing and sit right against Lynn, where the built-up streets run together; Saugus Center grew around shoe and woolen production. Lynnhurst and Pleasant Hills are known for mid-to-late twentieth-century homes with some newer construction on quarter-acre lots. Colonial, Cape Cod and ranch are the common styles.',
  ground:
    'The Saugus River runs through town to the coast and the Iron Works sits on its banks, so some neighborhoods have low, damp ground and river exposure. North Saugus rises toward the wooded hills of Breakheart Reservation. Houses near the river and the wooded edge see more moisture, shade and moss; houses on the busy Route 1 side take road dirt and salt spray from traffic.',
  landmarks: [
    'Saugus Iron Works National Historic Site (244 Central Street)',
    'Saugus River',
    'Breakheart Reservation (about 600 acres in North Saugus, a state park since the Metropolitan District Commission bought it in 1934)',
    'Square One Mall, on Route 1',
    'Cliftondale Square',
  ],
  roads: ['Route 1', 'Route 107', 'Central Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'saugus/interior-painting',
  title: 'Interior Painting in Saugus, MA: Older Homes & Trim',
  description:
    'Interior painting for Saugus MA homes: plaster and trim prep, lead-safe rules for pre-1978 houses, with notes on Cliftondale, East Saugus and Lynnhurst.',
  h1: 'Interior Painting for Saugus, Massachusetts Homes',
  lede:
    'Wall, ceiling and trim work shaped by what Saugus houses are really made of, from village-era two-families to Lynnhurst capes and ranches.',
  intro: [
    'Saugus does not have one kind of house, and the rooms inside show it. Cliftondale and East Saugus grew up around tobacco manufacturing in the 1800s and now sit tight against Lynn. Saugus Center grew around shoes and woolens. Lynnhurst and Pleasant Hills were wooded land until later in the twentieth century, and are now known for capes, ranches and some newer homes on quarter-acre lots. A painter walking through three Saugus houses can meet three different wall systems before lunch.',
    'This page is about the inside of those houses: what the walls and ceilings are probably made of, why trim takes longer than walls, what the federal lead rule means if your house is older than 1978, and what to check before you ask anyone for an estimate. Nothing here is a price or a schedule; it is the background a Saugus homeowner can use to judge any proposal.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Saugus Houses, Three Sets of Walls',
      paragraphs: [
        'In the older village streets near Cliftondale Square and Saugus Center, expect plaster over lath in many rooms. Plaster is dense and takes paint well when it is sound, but it hairlines at corners and around door heads as a house settles, and repeated repainting over decades leaves a thick film that hides the edges of earlier repairs. A good painter taps along cracks, cuts out what sounds hollow and repairs before priming, because paint alone will not hold a loose patch.',
        'Mid-century homes in Lynnhurst and Pleasant Hills are more likely to have drywall, flat ceilings and builder-grade trim. The common problems there are different: nail pops, visible taped seams, faded flat paint on ceilings and scuffed semi-gloss on trim. These rooms often repaint quickly and cleanly, which is a good reason to spend the saved effort on prep and on the quality of the trim finish.',
        'Houses that were added to over the years, which describes many Saugus capes with dormers or finished attics, mix both worlds. A plaster living room can open into a drywall addition, and the two surfaces absorb paint differently. Priming the repairs and the bare drywall, not just the walls in general, keeps the sheen consistent when the afternoon light crosses the room.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Saugus Houses and the Federal Lead Rule',
      intro:
        'A large share of the older streets in town were built long before 1978, which is the cutoff that matters. Here is what the EPA says about paid painting work in those homes.',
      permit: EPA_RRP,
    },
    {
      kind: 'cards',
      heading: 'What Wears Out Inside a Saugus Cape or Ranch',
      intro: 'The same handful of spots show age first in the capes and ranches that fill much of the town.',
      items: [
        {
          title: 'Stair walls and upstairs hallways',
          text: 'The narrow stair of a cape takes hands, furniture and luggage every day. Scuffs and handprints build up fastest here, and washable, harder finishes are worth discussing for this one run of wall.',
        },
        {
          title: 'Knee-wall and slanted ceilings upstairs',
          text: 'Finished half-stories have angled surfaces that collect dust, show roller lines and stain from any roof or window leak. Find and fix the source of a stain before painting over it.',
        },
        {
          title: 'Kitchen and bath walls',
          text: 'Steam and cooking residue break down flat paint over time. Expect to degrease before painting, and to choose a finish that can be wiped.',
        },
        {
          title: 'Basement and bulkhead stairs',
          text: 'Damp masonry pushes paint off in sheets. Moisture has to be understood first; otherwise any new coat is a short-term cover.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Room Gets Prepared Before the First Coat of Color',
      intro: 'The order matters more than the brand. This is the sequence to expect and to ask about.',
      steps: [
        {
          title: 'Protect what stays',
          desc: 'Floors, built-ins and furniture that cannot leave the room are covered and taped before any sanding or scraping starts.',
        },
        {
          title: 'Test and set the rules for old paint',
          desc: 'If the house predates 1978, the work plan has to account for lead-safe practices before anyone disturbs a painted surface.',
        },
        {
          title: 'Repair, then spot-prime',
          desc: 'Cracks, holes, loose caulk and failed patches are fixed and sealed so they do not show through the finish.',
        },
        {
          title: 'Cut in, roll, then recheck in raking light',
          desc: 'Edges and trim lines come first, walls second, and a walk-through with the light from a window shows the flaws that normal light hides.',
        },
        {
          title: 'Reset the room',
          desc: 'Switch plates, tape and covers come off and the room is vacuumed and handed back, with touch-up areas pointed out.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Sheen to the Room You Actually Use',
      intro: 'Finish choice is a practical decision, not only a look. These are the general trade-offs.',
      columns: ['Surface', 'Common finish', 'Why it fits', 'Watch out for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides small imperfections and avoids glare from lamps.', 'Marks show if the room has steam or smoke.'],
        ['Living and bedroom walls', 'Matte or eggshell', 'Soft look, reasonable cleaning.', 'Very flat paint scuffs when rubbed.'],
        ['Kitchens, baths, hallways', 'Satin', 'Wipes clean after steam, fingerprints and spills.', 'Shows wall flaws more than flat paint does.'],
        ['Trim, doors, casings', 'Semi-gloss', 'Hard enough for repeated wiping and contact.', 'Highlights poor sanding, so prep matters most here.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Ask for an Estimate on a Saugus Interior',
      intro: 'Ten minutes with a notebook gives every bidder the same information.',
      items: [
        'Note the year the house was built if you know it; ask your seller’s papers or the deed history if you do not.',
        'Mark every stain and decide whether the cause has been fixed.',
        'Press along plaster cracks and mark any that move.',
        'List which rooms have wallpaper or old glue residue.',
        'Decide whether you want trim and doors included or left alone.',
        'Ask whether the contractor will use lead-safe practices if the house predates 1978.',
        'Say which rooms need furniture moved and which cannot be.',
        'Ask what is included when a patch needs more than one coat.',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Saugus house was built before 1978. Does the painter have to follow special rules?',
      a: 'The EPA’s RRP Rule says paid work that disturbs painted surfaces in homes built before 1978 has to be done by a certified firm using certified renovators who follow lead-safe work practices. Ask for that in the proposal. The rule generally does not apply to a homeowner working on their own house, but a paid contractor falls under it.',
    },
    {
      q: 'Can plaster cracks in an old Cliftondale house simply be painted over?',
      a: 'Usually not for long. Cracks that move or sound hollow need to be cut back, bridged and primed, otherwise they return through the finish. Hairline cracks that have stopped moving are a simpler fix.',
    },
    {
      q: 'Is it normal for painting a cape’s upstairs to take longer than the first floor?',
      a: 'It can. Slanted ceilings, knee walls, dormer windows and narrow stairs add cutting-in and make staging harder, so upstairs rooms in a cape often need more care than their size suggests.',
    },
    {
      q: 'What should I do about a ceiling stain before repainting?',
      a: 'Find the cause first, whether a roof leak, a failed seal around a bath fan or a plumbing line, and confirm it is dry. A stain-blocking primer helps afterward, but it is not a substitute for repairing the source.',
    },
    {
      q: 'Which sheen is best for a high-traffic Saugus hallway?',
      a: 'Satin or a washable eggshell is a common choice because it handles wiping without looking as shiny as semi-gloss. Trim in the same hallway usually gets a harder semi-gloss.',
    },
    {
      q: 'How do I request an interior painting estimate in Saugus?',
      a: 'Use the online form on the Mass Painters Pro site. Describe the rooms, the age of the house if you know it and any known problems such as stains or wallpaper, and it will be easier to compare proposals.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Saugus',
      href: '/saugus/exterior-painting',
      note: 'Siding, trim and weather exposure on the outside of the same houses.',
    },
    {
      label: 'Kitchen cabinet refinishing in Saugus',
      href: '/saugus/cabinet-refinishing',
      note: 'When the kitchen is the room that needs the most attention.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language read before work begins on a pre-1978 house.',
    },
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'A neighboring North Shore city with its own mix of historic and newer homes.',
    },
  ],
};

const exterior: LocalPage = {
  key: 'saugus/exterior-painting',
  title: 'Exterior Painting in Saugus, MA: River, Salt & Frost',
  description:
    'Exterior house painting in Saugus MA: moisture near the Saugus River, road salt off Route 1, freeze-thaw prep and the season window for siding and trim.',
  h1: 'Exterior House Painting in Saugus, Massachusetts',
  lede:
    'Scraping, priming and finish coats planned around river dampness, wooded shade, traffic grime and a short New England painting season.',
  intro: [
    'An exterior coat in Saugus is working against more than the sun. The Saugus River runs through the middle of town toward the coast, North Saugus climbs toward the wooded hills of Breakheart Reservation, and Route 1 pushes a constant stream of traffic past the east side. Each of those sets a slightly different kind of wear on a house, and a coat that looks identical on day one can fail in very different ways depending on which side of town it is on.',
    'This page looks at the outside of Saugus houses through that lens: where moisture, shade and grime come from, how siding age changes the prep, which parts of a house fail first and when in the year paint actually cures well. It is background for judging a proposal, not a quote.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Saugus House',
      intro: 'The same few areas show trouble before the walls do.',
      items: [
        {
          title: 'South and west faces in full sun',
          text: 'Heat and ultraviolet light break down binders and chalk the surface. Finish looks dull and rubs off on your hand long before it peels.',
        },
        {
          title: 'North faces and wooded lots',
          text: 'Shade keeps siding damp longer. Mildew, moss and slow-drying boards are the usual cause of early failure near the Breakheart side of town.',
        },
        {
          title: 'Window sills and trim ends',
          text: 'Water gets into joints and end grain. Paint blisters there first, and soft wood under it needs repair, not just another coat.',
        },
        {
          title: 'Lower courses near the ground',
          text: 'Splash-back from rain, snow piles and wet ground keeps the bottom siding course wet. Check these boards with a screwdriver tip.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Dampness, Salt and Grime by Neighborhood',
      paragraphs: [
        'Houses close to the river and low ground tend to hold humidity, so mildew shows up on shaded siding and under eaves. Washing is not cosmetic there: painting over a growing film traps it, and it comes back through the new coat. A proper wash with the right cleaner, followed by enough drying time, is the first real step.',
        'Along the Route 1 corridor and busy roads such as Route 107, dirt and winter road salt settle on the nearest houses. Salt and grime need to come off before primer goes on, since coatings bond poorly to a film of residue. Metal railings, gutters and garage door tracks there also tend to rust earlier.',
        'Saugus sits near the coast, so a salty, humid sea breeze is a reasonable thing to plan for, even if the exposure is milder than in a beachfront town. In practice that argues for fully caulked joints, rust-inhibiting primer on exposed metal and finish coats of a quality that tolerates moisture.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Type by Siding Type: What Each Needs Before Paint',
      intro: 'Older Saugus houses wear several kinds of siding, often on the same wall after repairs.',
      columns: ['Siding', 'Typical prep', 'What to watch', 'Realistic expectation'],
      rows: [
        [
          'Wood clapboard',
          'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints.',
          'Soft boards, open joints, old lead paint on pre-1978 houses.',
          'Needs repainting on a cycle; wood movement is normal.',
        ],
        [
          'Wood shingles',
          'Wash, scrape, spot-prime, brush or spray into the gaps.',
          'Cupped or split shingles, mildew in shaded courses.',
          'More surface area per square foot, so more time.',
        ],
        [
          'Aluminum or vinyl',
          'Wash and rinse thoroughly, test adhesion.',
          'Chalky oxidized aluminum, faded vinyl, dark colors that warp vinyl.',
          'Can be painted; color choice has limits on vinyl.',
        ],
        [
          'Trim, soffits, fascia',
          'Scrape, prime, caulk, two finish coats.',
          'Peeling at joints, hidden rot behind gutters.',
          'Often the first to need work, even when siding is fine.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Saugus Painting Calendar',
      intro: 'Paint needs dry surfaces and moderate temperatures to cure, which narrows the year.',
      items: [
        {
          title: 'Thaw weeks on the river side',
          text: 'Walk the house after the snow is gone. Wood has to dry before it is scraped and primed, so the season usually starts later than people hope.',
        },
        {
          title: 'High summer on south walls',
          text: 'Longest stable stretch. Avoid painting hot, sun-baked walls in the middle of the day; a dry shaded side is usually better.',
        },
        {
          title: 'October cooldown',
          text: 'Cooler nights and lower humidity suit finish coats. Check the label for the minimum surface temperature, which matters in October.',
        },
        {
          title: 'Planning months for Saugus siding',
          text: 'A good time for planning, color choice and booking, and for interior work. Exterior coats are generally not worth rushing in cold, damp weather.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Bare Boards to Finish Coat on a Saugus Exterior',
      intro: 'The order that gives the finish the best chance.',
      steps: [
        { title: 'Inspect with a screwdriver', desc: 'Probe sills, corners and bottom courses for soft wood and mark every spot that needs repair.' },
        { title: 'Wash, rinse and dry', desc: 'Remove mildew, chalk, grime and salt, then let the surface dry fully before anything is applied.' },
        { title: 'Scrape and sand with containment', desc: 'Loose paint comes off, edges are feathered and chips are captured, especially on pre-1978 houses.' },
        { title: 'Repair, caulk and prime', desc: 'Rotted pieces are replaced, joints are sealed and bare areas are primed before the top coat.' },
        { title: 'Two finish coats', desc: 'Applied in suitable weather, with trim finished last and a walk-around at the end.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put in Writing Before an Exterior Job Starts',
      items: [
        'How will rotted wood be handled, and what happens if more is found after scraping?',
        'How is mildew treated before priming?',
        'What primer is used on bare wood and on metal?',
        'Is lead-safe work planned for a house built before 1978?',
        'How many finish coats are included, and on which surfaces?',
        'What weather and temperature limits does the crew work within?',
        'How are landscaping, cars and windows protected?',
        'What will be touched up after the final walk-around?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Saugus?',
      a: 'Late spring through early fall is the usual window, when surfaces are dry and temperatures stay within what the paint label allows. Early fall is often a good time because humidity and sun are gentler.',
    },
    {
      q: 'Does living near the Saugus River change how my house should be painted?',
      a: 'It can. Damper air and shade encourage mildew, so washing, drying time and mildew-resistant coatings matter more than on a dry hilltop lot. Caulking and bottom-course repairs matter too.',
    },
    {
      q: 'My house faces busy Route 1 traffic. Does that affect paint?',
      a: 'Road grime and winter salt settle on nearby surfaces and have to be washed off before priming. Metal parts also tend to rust sooner, so rust-inhibiting primer is worth discussing.',
    },
    {
      q: 'Can aluminum or vinyl siding on a Saugus house be painted?',
      a: 'Often yes, after a thorough wash and an adhesion test. Aluminum takes paint well once oxidation is removed. Vinyl has color limits because dark colors absorb heat and can warp the panels.',
    },
    {
      q: 'Why does the bottom row of siding peel first?',
      a: 'It stays wetter from rain splash, snow piles and ground moisture, so paint there is under constant stress. Lifting the lowest boards and repairing them gives a longer-lasting result than painting over them.',
    },
    {
      q: 'Is there a rule about lead paint when a contractor scrapes the outside of my pre-1978 house?',
      a: 'The EPA’s RRP Rule applies to paid work that disturbs painted surfaces in homes built before 1978, inside or out. Ask the contractor about certification and containment before work begins.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Saugus',
      href: '/saugus/interior-painting',
      note: 'The inside of the same houses, from plaster to trim.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Why product choice matters in freeze-thaw and humid climates.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'Another coastal-influenced North Shore city with older wood siding.',
    },
    {
      label: 'Ask for an exterior estimate',
      href: '/contact',
      note: 'The online form is the way to request a free estimate.',
    },
  ],
};

const cabinets: LocalPage = {
  key: 'saugus/cabinet-refinishing',
  title: 'Cabinet Refinishing in Saugus, MA: Cape & Ranch Kitchens',
  description:
    'Kitchen cabinet refinishing in Saugus MA: how capes, ranches and older two-families differ, what prep a durable finish needs, and refinish versus replace.',
  h1: 'Kitchen Cabinet Refinishing in Saugus, Massachusetts',
  lede:
    'A look at the small, boxy kitchens common in Saugus and when refinishing the cabinets you have beats tearing them out.',
  intro: [
    'Many Saugus kitchens are compact. A cape from Lynnhurst or Pleasant Hills often has a galley or an L-shaped room with a window over the sink and cabinets that were built to fit one wall and one corner exactly. A kitchen in an older Cliftondale or East Saugus two-family can be even tighter. In rooms like these, the cabinet boxes are frequently fine and the finish is what has failed: yellowed varnish, worn edges around the sink, and doors that have been wiped for decades.',
    'This is why refinishing is worth a serious look before replacement. Keeping the boxes keeps your layout, avoids rework to plumbing and electric, and spares you from fitting new cabinets into walls that may not be square. Below is how the decision usually works, what a durable finish requires and what to ask before you hire.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Saugus Kitchen Decision',
      intro: 'Three paths, and the honest conditions under which each makes sense.',
      columns: ['Option', 'Best when', 'What changes', 'What stays'],
      rows: [
        ['Refinish', 'Boxes are solid and the layout works.', 'Color and surface finish.', 'Doors, hinges, boxes, layout, counters.'],
        ['Reface', 'You want new door style on sound boxes.', 'Door and drawer fronts, veneer on frames.', 'Boxes and layout.'],
        ['Replace', 'Boxes are damaged, water-warped or the layout fails.', 'Everything, including counters and plumbing tie-ins.', 'Only the room itself.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'What Aged Cabinets Look Like in a Saugus Kitchen',
      intro: 'These are the patterns people notice before they call anyone.',
      items: [
        { title: 'Yellowed clear coat on maple or birch', text: 'Oil-based varnish darkens with age and heat. The wood below is usually fine; the finish is the issue.' },
        { title: 'Greasy film around the stove', text: 'Cooking residue builds up where hands touch. It must be fully removed or new coatings will not stick.' },
        { title: 'Worn edges and corners', text: 'Door edges and the rail beneath the sink wear first. These need filling and careful sanding, not just paint.' },
        { title: 'Sagging hinges and loose pulls', text: 'Screw holes enlarge over years. Fixing hardware is part of making a refinish last.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Durable Cabinet Finish Is Built',
      intro: 'Most failures come from skipped steps rather than bad paint.',
      steps: [
        { title: 'Remove doors, drawers and hardware', desc: 'Everything is numbered so each door returns to its own opening, and the boxes are masked and covered.' },
        { title: 'Degrease and deep clean', desc: 'Kitchen grease, wax and polish residue are removed because they block adhesion.' },
        { title: 'Repair and sand', desc: 'Dings are filled, rough areas sanded and surfaces scuffed so primer bonds.' },
        { title: 'Prime with a bonding primer', desc: 'Specialty primers lock down stain and tannin bleed on older wood.' },
        { title: 'Apply the finish in thin coats', desc: 'Light sanding between coats gives a smoother surface than one heavy pass.' },
        { title: 'Cure before rehanging', desc: 'Coatings harden over days. Rehanging or loading shelves too soon marks the finish.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Small Kitchens, Big Visibility',
      paragraphs: [
        'In a compact Saugus kitchen, the cabinets are most of the visible surface. Color has more influence on how big the room feels than almost any other choice, so it is worth looking at samples in your own light, morning and evening, before committing. Lighter shades tend to bounce light and open up a narrow galley; darker colors suit a larger or sunlit room.',
        'Hardware matters just as much. Replacing worn pulls and hinges at the same time is inexpensive relative to the rest of the project and changes how the whole room feels. If you are matching a new drawer pull to old holes, bring one to the estimate so the layout can be checked.',
        'If you are thinking of a larger renovation later, refinishing now is not wasted effort for kitchens in good shape, but if you are certain you will gut the room soon, it may not make sense to refinish at all.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Open Every Door and Check These Things First',
      intro: 'A short inspection tells you which of the three paths is realistic.',
      items: [
        'Look under the sink for swollen, soft or discolored particleboard.',
        'Check that doors close flat and drawers slide without sticking.',
        'Note whether doors are solid wood, veneer or thermofoil, because each takes finish differently.',
        'Look for peeling vinyl-style coatings that will need removal.',
        'Decide whether the existing layout works for how you cook.',
        'Measure where you would like to add or move storage.',
        'Check how the cabinets meet the ceiling, and whether crown is in place.',
        'Photograph any damage so it can be discussed in the estimate.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around a Working Kitchen',
      intro: 'You will lose some use of the kitchen during the work, so plan it.',
      items: [
        { title: 'Wrapping up before Saugus holiday hosting', text: 'A common time to finish. Allow extra days so the finish can harden before heavy use.' },
        { title: 'Heated-house months for doors', text: 'Heated houses are good for finishing, and air movement helps coatings cure. Cold, damp basements are a poor place to dry doors.' },
        { title: 'Open-window months and humidity', text: 'Open windows help ventilation, but humidity can slow curing, so ask about conditions.' },
        { title: 'When counters or flooring change too', text: 'If counters or flooring are changing, coordinate the order of trades so nothing damages new work.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing the cabinets in a small Saugus cape kitchen?',
      a: 'Often yes when the cabinet boxes are solid and the layout is workable. Refinishing keeps your plumbing and electric where they are and avoids fitting new boxes into walls that may not be square. If the boxes are water-damaged, replacement can be the better answer.',
    },
    {
      q: 'Can cabinets with a yellowed clear finish be painted a solid color?',
      a: 'Yes, with proper prep. The old finish is cleaned, scuffed and primed with a bonding primer so the new color grips. Wood grain can show through unless filler is used, which is something to ask about.',
    },
    {
      q: 'How long do cabinets have to stay off before use?',
      a: 'Coatings are dry to the touch fairly quickly but take longer to cure fully. In general, plan for gentle use first and avoid heavy loading or aggressive cleaning until the finisher says the coating has hardened.',
    },
    {
      q: 'What if my doors are thermofoil?',
      a: 'Thermofoil is a vinyl layer over fiberboard and is harder to refinish. If it is peeling it often needs to be removed, which may point toward new doors on the existing boxes instead.',
    },
    {
      q: 'Should I replace the hardware while the cabinets are being refinished?',
      a: 'It is a convenient time. Old pulls leave filled holes if the new ones are a different size, so bring the hardware you want to the estimate so the plan accounts for it.',
    },
    {
      q: 'How do I get a free estimate for cabinets in Saugus?',
      a: 'Use the online form on the Mass Painters Pro site and describe the kitchen, the cabinet material and any damage you see. Photos of the doors and the area under the sink help.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Saugus',
      href: '/saugus/interior-painting',
      note: 'Pair new cabinet color with fresh walls and trim.',
    },
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of cost-free decision factors.',
    },
    {
      label: 'Cabinet refinishing in Methuen',
      href: '/methuen/cabinet-refinishing',
      note: 'A similar mix of older houses, a bit north in the Merrimack Valley.',
    },
    {
      label: 'Request a cabinet estimate',
      href: '/contact',
      note: 'The online form is how to ask for a free estimate.',
    },
  ],
};

const commercial: LocalPage = {
  key: 'saugus/commercial-painting',
  title: 'Commercial Painting in Saugus, MA: Route 1 & Village Shops',
  description:
    'Commercial painting in Saugus MA: Route 1 retail, Cliftondale and Saugus Center storefronts, offices and multi-unit buildings, planned around open hours.',
  h1: 'Commercial Painting for Saugus, Massachusetts Businesses',
  lede:
    'Storefronts, offices and multi-tenant buildings painted around customers, deliveries and the rhythm of a Route 1 business.',
  intro: [
    'Saugus has two different business landscapes. Route 1 carries the big-box and mall traffic, with Square One Mall and a long run of retail and restaurant frontage. Away from the highway, Cliftondale Square and Saugus Center hold older, smaller buildings: street-level shops, offices above them and mixed-use blocks that have changed hands many times. Painting each of these is a different job, and the planning questions are not the same.',
    'This page is for owners, property managers and tenants in either setting. It covers how occupied-space scheduling usually works, what differs between a highway storefront and a village block, what to specify for floors and walls that take punishment, and what to ask a contractor before signing. It makes no promises on price or timeline.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Highway Storefront and a Village Block Are Different Jobs',
      paragraphs: [
        'A Route 1 building usually has large flat facades, rooftop equipment and a parking lot full of cars, so exterior work involves lifts, lot closures and wind and traffic dust. Landlords on that stretch often have brand color standards to match, and a mismatched coat across a shared frontage is noticed immediately.',
        'In Cliftondale and Saugus Center the buildings are older and more varied. There can be wood storefront trim, old masonry, signage brackets and shared walls with neighbors. Prep here leans toward careful scraping, repair and masonry-friendly coatings rather than quick spraying of big surfaces.',
        'Either way, the first walk-through should answer who owns which surface. In multi-tenant buildings the landlord may control the exterior and common halls while tenants control their own interiors, and mixing those up causes delays.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Working Around an Open Business in Saugus',
      intro: 'A realistic plan for painting while customers or staff are present.',
      steps: [
        { title: 'Map the busy hours', desc: 'Retail peaks, deliveries and shift changes are noted so loud, smelly or blocking work lands in the quiet periods.' },
        { title: 'Choose the order of areas', desc: 'Sections close one at a time so the rest of the space stays open and egress is never blocked.' },
        { title: 'Contain dust and odor', desc: 'Barriers, floor protection and ventilation keep sanding dust and fumes off merchandise and out of the air handlers.' },
        { title: 'Use night or off-hour windows where needed', desc: 'Restaurants, clinics and offices often need after-hours work to avoid disruption.' },
        { title: 'Hand back in stages', desc: 'Each area is cleaned, inspected and reopened before the next one starts.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Found Around Saugus',
      intro: 'What each one tends to ask for.',
      items: [
        { title: 'Mall and plaza retail units', text: 'Large smooth walls, repeated color schemes and tenant turnover. Speed and color accuracy matter.' },
        { title: 'Village storefronts with apartments above', text: 'Shared walls, older trim and weather-exposed second-floor windows. Prep and access are the cost drivers.' },
        { title: 'Quiet offices and appointment clinics', text: 'Quiet, clean work with low-odor products, and tight scheduling around appointments.' },
        { title: 'Apartment halls and stair towers', text: 'Common halls, stairwells and exterior elevations. Turnover painting between tenants is a repeated need.' },
        { title: 'Route 1 restaurants after closing', text: 'Washable finishes near kitchens and dining rooms, with work often arranged after closing.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes for Commercial Surfaces',
      intro: 'General guidance; the right product depends on the substrate and the use.',
      columns: ['Area', 'Typical finish', 'Reason', 'Consider'],
      rows: [
        ['Public corridors and lobbies', 'Scuff-resistant satin', 'Takes carts, bags and hands.', 'Corner guards in high-impact spots.'],
        ['Kitchens and prep areas', 'Washable semi-gloss or specialty coating', 'Handles frequent cleaning.', 'Compliance with health rules is the owner’s responsibility.'],
        ['Metal doors and rails', 'Rust-inhibiting primer plus enamel', 'Resists weather and wear.', 'Prep for rust before coating.'],
        ['Exterior masonry and block', 'Breathable masonry coating', 'Allows moisture to pass.', 'Test for moisture and old failed coatings first.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before a Commercial Painting Contract',
      intro: 'These items prevent most disputes.',
      items: [
        'Who is responsible for each surface in a multi-tenant building?',
        'What hours is the contractor allowed to work, and what noise or odor limits apply?',
        'How will entrances, signs and fire exits stay clear?',
        'Are there brand or lease color specifications to match?',
        'What lift, scaffold or lot-closure permissions are needed?',
        'How are floors, fixtures and inventory protected?',
        'What does the contractor include for cleaning and touch-up?',
        'What documentation does the landlord or insurer require?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Windows for Saugus Commercial Work',
      intro: 'Retail and weather calendars both matter.',
      items: [
        { title: 'Pre-opening interior refreshes', text: 'Interior refreshes before spring openings. Retail slow periods can offer room for longer closures.' },
        { title: 'Dry-weather facade stretch', text:'Exterior facades, trim and masonry work when dry weather holds.' },
        { title: 'Last exterior window before cold', text: 'Last good exterior window before cold, and before holiday retail peaks begin.' },
        { title: 'Done before the retail rush', text: 'Interior work should wrap up early, because the busiest retail weeks are poor times for disruption.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a store on Route 1 stay open while it is being painted?',
      a: 'Often yes, if work is done in sections, after hours or in quiet periods. The plan should name which areas close, when, and how entrances and exits stay clear.',
    },
    {
      q: 'Who is responsible for painting exterior walls in a Cliftondale Square building?',
      a: 'It depends on the lease. Many landlords control the exterior and common areas, and tenants handle the interior of their own unit. Check the lease and agree on it in writing before anyone is hired.',
    },
    {
      q: 'What should a landlord ask about turnover painting between tenants in a Saugus apartment building?',
      a: 'Ask how units will be scheduled, how many coats and which finishes are standard, whether trim is included and, for buildings older than 1978, how lead-safe practices will be handled for paid work.',
    },
    {
      q: 'Is low-odor paint practical for offices and clinics?',
      a: 'Low-odor and low-VOC products are widely available and are commonly used where people are present. Ask about odor, ventilation and how long a room should rest before use.',
    },
    {
      q: 'How do I request a commercial painting estimate in Saugus?',
      a: 'Use the online form on the Mass Painters Pro site. Include the building type, whether it is occupied, the surfaces to be painted and any access limits, and a walk-through can be arranged from there.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning guidance for owners and managers.',
    },
    {
      label: 'Exterior painting in Saugus',
      href: '/saugus/exterior-painting',
      note: 'How weather and salt affect building exteriors in town.',
    },
    {
      label: 'Commercial painting in Lawrence',
      href: '/lawrence/commercial-painting',
      note: 'Larger mill and multi-tenant buildings to the north.',
    },
    {
      label: 'Request a commercial estimate',
      href: '/contact',
      note: 'The online form is how to ask for a free estimate.',
    },
  ],
};

const hub: LocalPage = {
  key: 'saugus',
  title: 'Painting Contractor in Saugus, MA | Mass Painters Pro',
  description:
    'Painting in Saugus, MA: interior, exterior, cabinet refinishing and commercial work, with notes on Cliftondale, Lynnhurst and Route 1 buildings.',
  h1: 'Painting Services in Saugus, Massachusetts',
  lede:
    'A guide to painting in a town of villages, a river, a state reservation and a busy highway, with a page for each service.',
  intro: [
    'Saugus is hard to describe with one word. It has a National Historic Site on the Saugus River at the old Iron Works, 600 acres of Breakheart Reservation in North Saugus, a mall and retail strip on Route 1, and a set of villages that include Saugus Center, Cliftondale, East Saugus, Lynnhurst, Pleasant Hills and Oaklandvale. Each has its own character, and a paint job that works in one may not suit another.',
    'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting across Massachusetts. This page is the starting point for Saugus: it explains how the town’s housing and geography shape the work, then points you to the page for the service you need. Estimates are requested through the online form.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'How Saugus Is Laid Out, and Why Painters Care',
      paragraphs: [
        'Villages grew around different industries. Tobacco manufacturing shaped Cliftondale and East Saugus, while Saugus Center grew around shoes and woolen goods, so older housing clusters in those areas and sits close to Lynn. Lynnhurst and Pleasant Hills, once heavily wooded, are known for later homes, with some newer construction on quarter-acre lots.',
        'For a painter, that spread means older plaster-and-lath houses, mid-century capes and ranches and newer drywall homes all in one town. Prep, finish choice and lead-safe planning change from street to street, so a flat answer based only on the zip code, 01906, would be wrong more often than right.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, Four Different Questions in Saugus',
      intro: 'Pick the page that matches the problem you have.',
      items: [
        { title: 'Rooms inside older houses', text: 'Plaster, trim and lead-safe prep for older houses, and fast, clean repainting in later ones.' },
        { title: 'Clapboard, shingles and trim outside', text: 'River moisture, wooded shade, road salt and the narrow season window for painting siding.' },
        { title: 'Compact kitchens, sound boxes', text: 'Compact kitchens in capes and two-families where the boxes are sound and the finish is worn.' },
        { title: 'Retail and shop buildings', text: 'Route 1 retail and the smaller shops of Cliftondale Square and Saugus Center, scheduled around business hours.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month for the Job in Saugus',
      items: [
        { title: 'Saugus winters: rooms and cabinet doors', text: 'Best for interior work, cabinets and planning exterior color choices.' },
        { title: 'Wet-spring waiting period', text: 'Houses need time to dry out before scraping; start estimating now.' },
        { title: 'Peak weeks for siding and storefronts', text: 'Prime time for exterior painting and commercial facades.' },
        { title: 'The September-October exterior stretch', text: 'A second exterior window, if the weather cooperates, and the last chance before the holidays for storefronts.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Houses, New Paint: What Changes Past the 1978 Line',
      paragraphs: [
        'Much of the older housing in the village areas was built before federal restrictions on lead in household paint, and that shapes how a responsible job is run. Scraping, sanding or cutting out old trim can release dust that is hard to see and harder to clean. The interior and exterior service pages for Saugus both explain how that affects preparation.',
        'If you own a two-family or rent out a unit, the rules are stricter than for an owner-occupant, so it is worth reading the interior page before you collect bids. Landlords in the Cliftondale and East Saugus streets near Lynn will find it most relevant.',
        'Whatever the age of your house, a good proposal says plainly how dust will be contained, how debris leaves the property and who is responsible for cleanup. Ask to see that written down, and compare it across bidders rather than assuming every crew handles it the same way. Photos of the finished work areas, taken at the end, are a reasonable thing to request as well.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Neighborhood Types to Likely Priorities',
      intro: 'A rough map, not a rule. Every house is different.',
      columns: ['Area type', 'Typical housing', 'Likely priority', 'Where to read more'],
      rows: [
        ['Cliftondale and East Saugus', 'Older village houses, two-families near Lynn', 'Plaster repair and lead-safe prep', 'Interior painting page'],
        ['Lynnhurst and Pleasant Hills', 'Mid-to-late century capes, ranches, newer homes', 'Siding care and kitchen refresh', 'Exterior and cabinet pages'],
        ['North Saugus near Breakheart', 'Wooded lots with shade', 'Mildew and moisture control', 'Exterior painting page'],
        ['Route 1 and village centers', 'Retail, offices, mixed-use blocks', 'Occupied-space scheduling', 'Commercial painting page'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting From First Look to an Estimate',
      intro: 'A simple path for a Saugus homeowner or business.',
      steps: [
        { title: 'Decide which service you need', desc: 'Use the four pages linked here to see which one matches your situation.' },
        { title: 'Gather what you know', desc: 'Age of the building, known stains or damage, and any deadline.' },
        { title: 'Send the online form', desc: 'Describe the project and attach photos if you can.' },
        { title: 'Compare scope, not only totals', desc: 'Check what prep, coats and cleanup each proposal includes.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro do in Saugus?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Saugus with details on local housing and conditions.',
    },
    {
      q: 'Which Saugus zip code do these pages cover?',
      a: 'The town uses 01906. The pages treat all of Saugus, including Cliftondale, East Saugus, North Saugus, Lynnhurst, Pleasant Hills and Oaklandvale.',
    },
    {
      q: 'How do I ask for an estimate in Saugus?',
      a: 'Use the online form on the site. There is form and chat are how requests are made.',
    },
    {
      q: 'Do older Saugus houses really need special lead-safe handling?',
      a: 'For paid work in homes built before 1978, the EPA’s RRP Rule requires certified firms and lead-safe practices when painted surfaces are disturbed. It is worth confirming with any contractor you consider.',
    },
    {
      q: 'Is the Saugus painting season shorter than in the rest of Massachusetts?',
      a: 'It is similar to the rest of eastern Massachusetts: exterior work generally fits from late spring to early fall, with interior work possible year-round.',
    },
  ],
  links: [
    { label: 'Interior painting in Saugus', href: '/saugus/interior-painting', note: 'Plaster, trim and lead-safe prep inside older houses.' },
    { label: 'Exterior painting in Saugus', href: '/saugus/exterior-painting', note: 'Moisture, salt and season planning outside.' },
    { label: 'Cabinet refinishing in Saugus', href: '/saugus/cabinet-refinishing', note: 'Refinish versus replace in compact kitchens.' },
    { label: 'Commercial painting in Saugus', href: '/saugus/commercial-painting', note: 'Route 1 and village storefronts.' },
    { label: 'Painting in nearby Salem', href: '/salem', note: 'The next North Shore city over.' },
  ],
};

export const saugusPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const saugusHub: LocalPage = hub;
