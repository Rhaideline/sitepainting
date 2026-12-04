import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LOWELL, MA.
 *
 * Verified in this pass:
 *  - EPA RRP rule pages (epa.gov, opened): certification for paid work that disturbs
 *    paint in pre-1978 homes; Massachusetts is listed as an EPA-authorized state program.
 *  - Neighborhood names, Centralville and Washington Square dating from the 1830s, the Acre
 *    from the 1840s and the Belvidere Hill district from the 1840s: UMass Lowell Chapel Hill
 *    guide and lowellma.gov Belvidere Hill page (as returned by search).
 *  - Lowell Historic Board: lowellma.gov lists it as the body reviewing exterior work in the
 *    Downtown Lowell Historic District and ten neighborhood districts. Page text could not be
 *    opened here, so it is mentioned only as "check with the Board", never as a permit box.
 *  - Lowell National Historical Park established 1978, 67 Kirk Street, ZIP 01852 (nps.gov).
 */

const RRP_INTERIOR: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'The EPA program covers anyone paid to disturb painted surfaces in homes built before 1978, and it says that includes sole proprietorships.',
    'Workers must be certified and trained in lead-safe work practices; sanding or scraping old trim in a Lowell triple-decker is exactly the kind of work it targets.',
    'The page says the rule does not apply to homeowners doing projects in their own pre-1978 home, but it does apply if you rent out any part of the home.',
    'EPA lists Massachusetts among the states authorized to run their own version of the program, so the state’s rules sit alongside the federal ones.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA lead-safe renovation rules',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program-rules',
  sourceLabel: 'epa.gov: RRP program rules',
  rules: [
    'EPA’s rules page states that renovation, repair and painting firms working in pre-1978 housing must be EPA- or state-certified.',
    'Those firms must use certified renovators who follow specific work practices meant to keep lead dust and chips from spreading.',
    'Scraping and prep on exterior clapboards and trim of an older Lowell house disturbs paint, so a landlord hiring out the job should ask for proof of certification.',
    'The rule has applied since April 22, 2010, which means a bid that skips the topic is worth a follow-up question.',
  ],
};

export const lowellProfile: CityProfile = {
  slug: 'lowell',
  county: 'Middlesex County',
  zips: ['01850', '01851', '01852', '01854'],
  areas: [
    'Belvidere',
    'Lower Belvidere',
    'Centralville',
    'Pawtucketville',
    'The Acre',
    'Back Central',
    'Downtown',
    'Highlands',
    'Lower Highlands',
    'South Lowell',
    'Sacred Heart',
  ],
  housing:
    'A planned mill city that grew in layers. Centralville and Washington Square in Belvidere date from the 1830s, the Acre from the 1840s, and the Belvidere Hill district reflects 1840s housing for the growing middle class. Triple-deckers, Victorian houses, mill-era brick and converted mills make up much of the stock, so a large share of Lowell is old enough to carry lead paint.',
  ground:
    'Lowell sits on the Merrimack River at its meeting with the Concord, with the Pawtucket Canal system cut through the old core. River humidity, canal-side damp and Massachusetts freeze-thaw all act on paint, and so does heavy winter road salt on the arterial streets.',
  landmarks: [
    'Lowell National Historical Park (established 1978)',
    'Pawtucket Dam and the canal system',
    'Merrimack River',
    'Belvidere Hill Historic District',
    'Downtown Lowell Historic District',
  ],
  roads: ['Route 3', 'I-495', 'Route 38', 'Route 110', 'Route 113', 'Merrimack Street'],
  permits: [RRP_INTERIOR, RRP_EXTERIOR],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'lowell/interior-painting',
  title: 'Interior Painting in Lowell, MA: Triple-Deckers & Mills',
  description:
    'Interior painting for Lowell homes: plaster walls, tall triple-decker ceilings, old trim and lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting for Lowell Homes and Apartments',
  lede:
    'Plaster repair, trim prep and clean cut lines inside Lowell’s triple-deckers, Victorians and converted mill units.',
  intro: [
    'Walk through a handful of Lowell homes and you can read the city’s growth in the walls. Centralville and Washington Square go back to the 1830s, the Acre to the 1840s, and Belvidere Hill was laid out in the 1840s for a growing middle class. Add the triple-deckers, Victorians and mill conversions that fill the neighborhoods between, and the interior painter’s job is rarely a simple repaint over drywall.',
    'What you usually find is plaster that has moved, trim built up with a century of coats, and ceilings taller than a modern ladder expects. This page covers what painting inside a Lowell home actually involves, what to ask about lead in older paint, and how to judge a bid before you accept it.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Interior Walls Look Like Across Lowell’s Neighborhoods',
      paragraphs: [
        'In Belvidere, Centralville and the Acre, much of the housing predates drywall. Plaster over wood lath was the standard, and after decades of steam heat, settling and humid river summers it shows hairline cracks, patched ceilings and the occasional section that has let go from its lath. A coat of paint over a loose patch looks fine for a month. Good prep means tapping the surface, cutting back anything hollow and repairing it before a roller touches it.',
        'The three-family houses that line so many Lowell streets add another pattern: three units with three different paint histories. The first-floor tenant’s kitchen may have been repainted every few years while the third-floor hall has seven layers and a stuck door. Scoping each unit on its own is more honest than one flat number for the whole building.',
        'Converted mill units and newer condos are the opposite case. Brick walls, exposed beams and high concrete ceilings need different primers and a plan for access, while a 1990s condo may only need a refresh of builder-grade flat paint. The same crew can handle both, but the prep list is nothing alike.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems Specific to Old Lowell Interiors',
      intro: 'These come up again and again in houses from the mill-city building boom.',
      items: [
        {
          title: 'Stairwells that run three floors',
          text: 'Triple-decker stairwells are tall, narrow and often shared. Painting them takes scaffolding or a proper ladder system, and the work has to be scheduled around every tenant who uses the stairs.',
        },
        {
          title: 'Radiator and pipe paint buildup',
          text: 'Old steam radiators and pipes were painted with whatever was around. Peeling heavy-metal-era coatings need careful scraping and a primer that bonds to iron, not another layer slapped on top.',
        },
        {
          title: 'Window trim with a century of coats',
          text: 'Double-hung casings in older Lowell houses have painted-shut sashes and soft, rounded profiles. Stripping back to a stable edge, then caulking and priming, keeps the detail instead of burying it.',
        },
        {
          title: 'Water stains from old roof leaks',
          text: 'Top-floor ceilings in three-families often carry brown rings from long-fixed leaks. A stain-blocking primer is the minimum, but the first step is confirming the leak is actually gone.',
        },
        {
          title: 'Mismatched sheen between rooms',
          text: 'Landlords who repainted unit by unit end up with five whites and three finishes. Choosing one palette and sheen schedule for the whole apartment makes it look intentional.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Paint Rules for Lowell’s Pre-1978 Housing',
      intro:
        'Because so much of the city was built before 1978, this is the first thing worth asking any painter about. The EPA page below is the one we opened for this section.',
      permit: RRP_INTERIOR,
    },
    {
      kind: 'steps',
      heading: 'How a Lowell Plaster-and-Trim Repaint Is Sequenced',
      intro: 'The order matters more than the paint. This is the sequence that suits an older Lowell unit.',
      steps: [
        {
          title: 'Walk each room with a flashlight',
          desc: 'Raking light across plaster shows waves, cracks and old patches that daylight hides. Marking them early keeps the estimate honest.',
        },
        {
          title: 'Protect the floors and the stairs',
          desc: 'Older hardwood, worn thresholds and shared hall carpet get covered before any scraping or sanding begins.',
        },
        {
          title: 'Repair the substrate',
          desc: 'Loose plaster is cut back and patched, cracks are taped, nail pops are reset, and flaking trim is scraped to a sound edge.',
        },
        {
          title: 'Prime where the surface demands it',
          desc: 'Bare plaster, stain spots, patched areas and metal each get a primer suited to them rather than one coat across everything.',
        },
        {
          title: 'Ceilings first, then walls, then trim',
          desc: 'Working top down keeps drips off finished surfaces, and doors and casings are done last so cut lines stay crisp.',
        },
        {
          title: 'Walk it again in daylight',
          desc: 'A final pass at different times of day catches holidays, roller marks and missed corners while the room is still taped.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Paint Finishes Suited to Different Lowell Rooms',
      intro: 'Sheen choices read differently on old plaster than on flat drywall.',
      columns: ['Surface', 'Finish worth considering', 'Why it fits', 'Watch out for'],
      rows: [
        [
          'Wavy plaster walls',
          'Flat or matte',
          'Low sheen hides ripples that glossier paint would highlight.',
          'Scuffs more easily in hallways and kids’ rooms.',
        ],
        [
          'Kitchens and baths in humid units',
          'Satin or semi-gloss',
          'Wipes clean and resists moisture near stoves and showers.',
          'Shows every imperfection, so prep has to be thorough.',
        ],
        [
          'Window and door trim',
          'Semi-gloss',
          'A harder surface for handled areas and easy to dust.',
          'Old brush marks telegraph through if the prior coats were not sanded.',
        ],
        [
          'Brick or concrete in mill conversions',
          'Masonry primer, then matte',
          'The primer handles dust and porosity; matte keeps the industrial look.',
          'Efflorescence or dampness near exterior walls must be addressed first.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Before an Interior Painter Starts in Your Lowell Unit',
      intro: 'Use these with any contractor, including us.',
      items: [
        'Was the house built before 1978, and how will lead-safe practices be handled for the prep work?',
        'How are loose plaster and cracked ceilings repaired, and what will be skinned over versus cut out?',
        'Which primer goes on stains, bare plaster and metal radiators?',
        'How will shared stairwells and hallways be protected when other tenants are home?',
        'Can the work be scheduled between tenants, or does it need to happen around them?',
        'Who moves and covers the furniture, and who touches up afterward?',
        'What will the final walk-through include?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a Lowell triple-decker repaint need special lead precautions?',
      a: 'If the building was built before 1978, yes, it is worth treating that way. EPA says paid work that disturbs painted surfaces in homes of that age falls under its lead-safe program. Ask any painter how they contain dust and who on the crew is certified.',
    },
    {
      q: 'My plaster ceiling in Belvidere has cracks. Can it just be painted over?',
      a: 'Hairline cracks that are stable can be taped, filled and primed. Sagging or hollow sections are different: they need to be re-secured or cut out first, because paint will not hold them up.',
    },
    {
      q: 'Can you paint one unit in a three-family while neighbors live upstairs?',
      a: 'Usually yes, with planning. Floor protection in shared halls, quiet hours for sanding and clear notice to other tenants make it workable. A free estimate request lets you describe the building so the plan fits it.',
    },
    {
      q: 'What primer works on old radiators that are flaking?',
      a: 'Scrape the loose layers, clean the iron, and use a primer made for bare or glossy metal before any finish coat. Painting over flaking layers just hides the problem for a season.',
    },
    {
      q: 'Is it worth repainting a mill-conversion condo with exposed brick?',
      a: 'Exposed brick usually needs cleaning and a masonry primer rather than a standard wall coat, and painted brick is hard to reverse. Think carefully before covering brick you might want back.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Lowell houses',
      href: '/lowell/exterior-painting',
      note: 'Clapboards, trim and porches on the same older housing stock.',
    },
    {
      label: 'Cabinet refinishing in Lowell',
      href: '/lowell/cabinet-refinishing',
      note: 'Often done together with kitchen walls and trim.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and rooms through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'lowell/exterior-painting',
  title: 'Exterior House Painting in Lowell, MA',
  description:
    'Exterior painting for Lowell clapboard, shingle and brick-trim houses: river humidity, freeze-thaw prep and lead-safe scraping. Free online estimate.',
  h1: 'Exterior House Painting Along the Merrimack in Lowell',
  lede:
    'Scraping, priming and finish coats for Lowell’s clapboard triple-deckers, Victorians and porches, planned around river-valley weather.',
  intro: [
    'Lowell was built beside moving water. The Merrimack and the canal system that powered the mills still shape the air in the older neighborhoods, and that dampness, plus Massachusetts winters and road salt, is what an exterior coat has to survive. A fresh coat that peels in two summers almost always traces back to moisture or prep, not the paint.',
    'The housing adds its own challenges: three-story wood-frame houses with long runs of siding, decorative porches and trim, and many buildings old enough to carry lead in the lower layers. This page covers how exterior work on a Lowell house is planned, which parts fail first and when the weather cooperates.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Painting Calendar That Fits the Merrimack Valley',
      intro: 'Exterior coatings need dry surfaces and moderate temperatures, and Lowell gives you a narrower window than the calendar suggests.',
      items: [
        {
          title: 'Spring thaw weeks',
          text: 'Walls are damp from snowmelt and cold nights linger. Good for estimating and for finding the rot and peeling that winter exposed, not usually for the finish coat.',
        },
        {
          title: 'Early summer',
          text: 'The most dependable window: lower humidity, longer days, and siding that has dried out. Three-story walls take time, so starting in June helps.',
        },
        {
          title: 'Late summer heat',
          text: 'Work on the shaded sides of the house during the heat of the day and chase the sun around the building rather than painting a hot wall in direct light.',
        },
        {
          title: 'Early autumn',
          text: 'Cool, dry days can be ideal, but dew lingers on river-valley mornings and daylight shrinks. Watch the overnight low before a coat goes on.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What River Air and Canal Damp Do to Lowell Paint',
      paragraphs: [
        'Moisture is the quiet enemy here. Houses close to the river and the old canals sit in air that stays damp longer after rain, and shaded north sides collect mildew in a way sunnier lots do not. Paint failure often starts at the bottom courses of clapboard and under the eaves, where water sits.',
        'Freeze-thaw adds pressure. Water that enters a crack, a failed caulk line or an open butt joint freezes, expands and lifts the coating from behind. That is why failed caulk and loose boards get repaired before painting rather than painted over.',
        'On arterial streets, plowing and winter salt spray add another layer of wear to lower trim, porch posts and foundation-adjacent siding. Those areas often justify a tougher primer and more careful sealing than the upper walls.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Lowell Houses and How They Take Paint',
      columns: ['Siding', 'Typical prep', 'How it ages', 'Detail to watch'],
      rows: [
        [
          'Wood clapboard',
          'Scrape, sand edges, spot-prime bare wood',
          'Holds paint well when kept dry; fails at lower courses.',
          'Open joints and old nail heads that bleed rust.',
        ],
        [
          'Wood shingles',
          'Brush off loose paint, spot-prime, flood-coat',
          'Texture soaks in material, so coverage runs higher.',
          'Curled or split shingles that need replacing first.',
        ],
        [
          'Aluminum or vinyl over old wood',
          'Wash, check for chalk and fading',
          'Aluminum can be painted; vinyl is more restricted.',
          'Hidden rot behind the cladding.',
        ],
        [
          'Brick with painted trim',
          'Clean, repoint if needed, paint trim only',
          'Brick breathes; the trim takes the weather.',
          'Sealing brick can trap moisture inside it.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Exterior Failures We See on Older Lowell Buildings',
      items: [
        {
          title: 'Porch decks and rails on three-deckers',
          text: 'Stacked porches get weather from every direction. Rail tops, posts and the deck edge fail first and need wood repair before any coat.',
        },
        {
          title: 'Bay windows and cornice returns',
          text: 'Complex shapes trap water. Cracked caulk where the bay meets the main wall is a common starting point for peeling.',
        },
        {
          title: 'Gutters that overflow onto siding',
          text: 'Water running down the wall behind a clogged gutter strips paint in vertical streaks within a season.',
        },
        {
          title: 'Dark-to-light color changes',
          text: 'Going from dark trim to a pale shade can take extra coats. It is worth discussing before the color is picked.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Visit to Final Coat on a Lowell House',
      steps: [
        {
          title: 'Inspect every elevation',
          desc: 'Walking all four sides, plus the porch and roofline, shows where rot, peeling and failed caulk are concentrated.',
        },
        {
          title: 'Wash and scrape with containment',
          desc: 'Loose paint is removed with dust control, and debris is collected rather than left in the beds and on the sidewalk.',
        },
        {
          title: 'Repair carpentry first',
          desc: 'Rotted boards, trim and porch parts are replaced or repaired so the paint has something sound to hold.',
        },
        {
          title: 'Caulk, spot-prime and prime',
          desc: 'Joints are sealed, bare wood is primed, and chalky surfaces get a bonding primer before color goes on.',
        },
        {
          title: 'Two finish coats, sides in sun order',
          desc: 'Coats go on in the weather window the walls allow, following the sun around the building.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire for a Lowell Exterior Job',
      items: [
        'Is the house old enough that scraping needs lead-safe handling, and how will debris be contained?',
        'Does the bid include carpentry repair or only paint?',
        'How many coats are planned, and which primer goes on bare wood?',
        'How will tenants and shared driveways be protected during staging?',
        'Is the house in one of the city’s historic districts, and has the Lowell Historic Board been consulted about paint?',
        'What happens if rain interrupts a day of work?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Exterior Prep on Pre-1978 Lowell Houses',
      intro: 'Scraping old exterior paint is one of the clearest cases the federal rule is written for.',
      permit: RRP_EXTERIOR,
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Lowell?',
      a: 'Late spring through early autumn, with early summer often the steadiest stretch. Walls need to be dry and nights above the primer’s minimum temperature, which narrows the window more than many owners expect.',
    },
    {
      q: 'Why does paint peel near the bottom of my clapboards?',
      a: 'Moisture collects there from splash-back, damp ground and poor drainage. Fixing the water source and sealing joints matters more than adding another coat.',
    },
    {
      q: 'Does my Lowell house need approval for a new paint color?',
      a: 'It depends on whether it lies in one of the districts the Lowell Historic Board reviews. The city lists paint colors among small projects the Board handles, so confirm your address with the Board before you choose.',
    },
    {
      q: 'Can aluminum siding on an old triple-decker be painted?',
      a: 'Generally yes with proper cleaning and a bonding primer. Check for chalking and dents first, and look for hidden rot beneath the cladding.',
    },
    {
      q: 'How do you handle painting a three-story building?',
      a: 'With scaffolding or lifts sized for the height, set up so that tenants and neighbors keep access. The staging plan is part of the walkthrough rather than a surprise on day one.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lowell',
      href: '/lowell/interior-painting',
      note: 'Plaster and trim work inside the same era of housing.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle freeze-thaw and humidity.',
    },
    {
      label: 'Painting in Lowell overview',
      href: '/lowell',
      note: 'All four services and how they fit the city.',
    },
    {
      label: 'Free estimate request',
      href: '/contact',
      note: 'Share photos and elevations through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'lowell/cabinet-refinishing',
  title: 'Cabinet Refinishing in Lowell, MA',
  description:
    'Kitchen cabinet refinishing for Lowell triple-deckers, Victorians and condos: degrease, prime, spray finish. Compare refinish vs replace. Free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Lowell',
  lede:
    'Cabinet painting and refinishing sized to Lowell kitchens, from tight three-family galleys to open mill-conversion layouts.',
  intro: [
    'Kitchens in Lowell vary more than the exteriors do. A first-floor galley in a triple-decker, a Victorian kitchen with a pantry bump-out, and an open condo in a converted mill share almost nothing in layout, and that changes what refinishing cabinets involves. The boxes are often solid and the doors are the part showing their age.',
    'Refinishing is about preparation: cleaning decades of cooking residue, filling worn edges and applying a durable coating. This page walks through how that sequence works, how to compare it with replacement, and what to expect in an older kitchen.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'The Cabinet Refinishing Sequence for a Lowell Kitchen',
      steps: [
        {
          title: 'Number the doors and drawers',
          desc: 'Every door, drawer front and hinge is labeled so everything goes back where it came from.',
        },
        {
          title: 'Degrease before anything else',
          desc: 'Stove-side cabinets carry a film of cooking oil that blocks paint. It has to be removed fully, not wiped once.',
        },
        {
          title: 'Repair and sand',
          desc: 'Dents, worn corners and old hardware holes are filled, then the surface is sanded to a uniform key.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A primer made for slick or stained wood goes on, plus stain-blocking where wood tannins might bleed.',
        },
        {
          title: 'Spray or brush the finish coats',
          desc: 'Thin, even coats with proper drying time between them give a harder, smoother result than one heavy coat.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Doors are rehung and aligned, and hardware is installed or replaced to suit the new look.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish or Replace: A Lowell Kitchen Decision Grid',
      intro: 'Neither answer is right for every kitchen.',
      columns: ['Situation', 'Refinishing fits when', 'Replacing fits when', 'Lowell note'],
      rows: [
        [
          'Solid wood boxes, dated doors',
          'The boxes are sturdy and the layout works.',
          'Boxes are swollen or water-damaged.',
          'Older Victorian kitchens often have good boxes under tired finishes.',
        ],
        [
          'Awkward layout',
          'You can live with the footprint.',
          'The workflow is the problem, not the color.',
          'Three-family galleys are tight and a layout change is a bigger project.',
        ],
        [
          'Laminate or thermofoil',
          'The surface is intact and bonded.',
          'It is peeling or bubbling.',
          'Peeling thermofoil usually needs to come off before painting.',
        ],
        [
          'Rental turnover',
          'You want a quick, durable refresh.',
          'Cabinets are failing structurally.',
          'Landlords often refinish between tenants to save a replacement.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens by Era Across Lowell Neighborhoods',
      paragraphs: [
        'Older Lowell kitchens in the Acre, Belvidere and Centralville often show several eras at once: original face-frame cabinets, mid-century additions and a newer countertop. Face-frame cabinets in paint-grade wood refinish well. The frames are rigid, and the raised-panel doors hold a coat evenly.',
        'Mid-century kitchens added flat-panel doors and laminate boxes. Those need a careful bonding primer, and the edges, where laminate meets wood, need extra attention so the paint does not lift.',
        'Condos and apartments in mill conversions and newer buildings usually have builder-grade doors. Refinishing can lift the look without touching the layout, which suits renters and owners who plan to stay a few years.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Clear Out Before the Cabinet Work Begins',
      items: [
        'Empty the cabinets and drawers completely, including under-sink items.',
        'Decide on hardware now so holes can be filled or drilled once.',
        'Clear the counters so surfaces can be masked.',
        'Plan a cooking workaround; the kitchen is partly out of use for a stretch.',
        'Choose a finish color in daylight and in evening light, not one or the other.',
        'Ask how fumes will be ventilated in a small apartment.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Surprises Inside Older Lowell Cabinets',
      items: [
        {
          title: 'Layers of old shellac and paint',
          text: 'Doors that look smooth can hide several coats that fill the panel detail. Deglossing and sanding take longer than a modern door.',
        },
        {
          title: 'Hardware holes that do not match',
          text: 'Changing pulls on a vintage door usually means filling the old holes and drilling fresh ones.',
        },
        {
          title: 'Doors warped from steam and heat',
          text: 'Radiator-side and range-side doors can warp. Some can be clamped and flattened; others are best replaced.',
        },
        {
          title: 'Soft, stained wood near sinks',
          text: 'Water-damaged wood under the sink may need to be repaired or replaced before any finish will last.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work Around the Lowell Year',
      items: [
        {
          title: 'Cold months',
          text: 'Indoor work suits winter, but coatings need a room warm enough to cure, so heating the apartment matters.',
        },
        {
          title: 'Humid summer stretches',
          text: 'Damp air slows curing. Dehumidifying or choosing a drier day helps a finish set hard.',
        },
        {
          title: 'Tenant turnover windows',
          text: 'Between leases is a natural time, since the kitchen can be taken out of service without disruption.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in an old Lowell triple-decker be refinished instead of replaced?',
      a: 'Often yes. If the boxes are sound and the layout works, refinishing doors and frames gives a new look without demolition. Water damage and structural issues are the cases where replacement makes more sense.',
    },
    {
      q: 'How long does a refinished cabinet coating take to harden?',
      a: 'Coatings feel dry sooner than they are fully cured. Light use is usually fine sooner, while heavy use and cleaning should wait until the manufacturer’s cure time passes. Ask for the specific product’s guidance.',
    },
    {
      q: 'Will a refinish hide the grain on oak cabinets?',
      a: 'Open-grain oak shows through paint unless a grain filler is used. Some owners like the texture; others want a smooth finish and ask for the extra step.',
    },
    {
      q: 'Can peeling thermofoil cabinets be painted?',
      a: 'The loose film generally has to be removed first. Paint over bubbling thermofoil will not hold, so the surface must be stripped and prepared.',
    },
    {
      q: 'Is spraying or brushing better for cabinet doors?',
      a: 'Spraying usually gives the smoothest result, but it needs masking and ventilation. Brushing and rolling can work well with the right products and patience.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller comparison of both routes.',
    },
    {
      label: 'Interior painting in Lowell',
      href: '/lowell/interior-painting',
      note: 'Kitchen walls and trim to go with the new cabinet finish.',
    },
    {
      label: 'Cabinet refinishing in Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'Another dense, older housing market for comparison.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send kitchen photos through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'lowell/commercial-painting',
  title: 'Commercial Painting in Lowell, MA: Mills & Storefronts',
  description:
    'Commercial painting for Lowell storefronts, offices and mill buildings: occupied-space scheduling, brick and steel prep, minimal downtime. Free estimate.',
  h1: 'Commercial Painting for Lowell Businesses and Mill Buildings',
  lede:
    'Storefronts, offices, apartment common areas and mill-era space, painted around the people who use them.',
  intro: [
    'Lowell’s commercial buildings are unusual. Downtown storefronts sit in a district the city treats as historic, large brick mills have been converted to offices and housing, and the neighborhood business strips run through Centralville, Pawtucketville and Belvidere. Lowell National Historical Park, established in 1978, helped keep the mill landscape in use.',
    'Painting these spaces is mostly a scheduling and surface problem. Tall brick, steel and old plaster need different prep, and tenants cannot close for a week. This page explains how commercial work is planned, what differs by building type, and what to settle before a crew arrives.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find in Lowell and What Each Needs',
      items: [
        {
          title: 'Downtown storefronts',
          text: 'Ground-floor retail needs crisp trim and signage-adjacent surfaces. Because the city’s Historic Board reviews exterior changes in the downtown district, confirm any exterior color change with it first.',
        },
        {
          title: 'Converted mill offices',
          text: 'High ceilings, exposed brick and old steel columns call for access equipment, masonry primer and rust-inhibiting coatings on metal.',
        },
        {
          title: 'Apartment common areas',
          text: 'Hallways, stairwells and lobbies are shared. They need low-odor products and a plan that keeps exits clear.',
        },
        {
          title: 'Neighborhood business strips',
          text: 'Small shops and restaurants along arterial roads need a fast turnaround and surfaces that wash easily.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around Tenants, Customers and Business Hours',
      paragraphs: [
        'In an occupied building the work has to move around people. A restaurant may only be available overnight, an office may need one floor at a time, and a retail shop might want the sales floor done on a slow weekday. The painter’s first question should be when the space is empty, not when the crew is free.',
        'Phasing works best when the plan is written down: which area goes first, when it reopens, which entrances stay clear. That plan also lets you tell staff and customers what to expect.',
        'Low-odor, fast-drying coatings help in spaces that reopen the same day, and ventilation plans matter more in enclosed rooms without windows.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With a Commercial Painter in Lowell',
      items: [
        'Which hours or days is the space truly empty?',
        'Does the building have tenants with their own requirements for noise and odor?',
        'Is the exterior inside a historic district, and has the review question been answered?',
        'Who is responsible for moving furniture, inventory and equipment?',
        'How will fire exits, sprinklers and alarm devices be protected?',
        'What touch-up is planned after the main work finishes?',
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Phased Occupied-Building Paint Job Runs',
      steps: [
        {
          title: 'Survey the space with the manager',
          desc: 'A walkthrough with the owner or manager identifies sensitive areas, access points and the quiet hours.',
        },
        {
          title: 'Divide the building into zones',
          desc: 'Each zone gets its own start and finish so nothing is left half-done overnight.',
        },
        {
          title: 'Mask, cover and mark',
          desc: 'Floors, fixtures and equipment are covered, and wet-paint signs are placed where people will walk.',
        },
        {
          title: 'Prep to the surface type',
          desc: 'Brick, steel, plaster and drywall each get the cleaning and priming they need.',
        },
        {
          title: 'Coat, cure and reopen',
          desc: 'The zone is painted, checked, cleaned and handed back before the next zone begins.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Commercial Surfaces Compared: Brick, Steel and Plaster',
      columns: ['Surface', 'Prep', 'Coating family', 'Issue to watch'],
      rows: [
        [
          'Interior brick',
          'Vacuum, brush, treat efflorescence',
          'Masonry primer, then flat or matte',
          'Painting it is hard to reverse.',
        ],
        [
          'Steel columns and beams',
          'Remove rust, spot-prime',
          'Rust-inhibiting primer with a durable topcoat',
          'Hidden rust under old layers.',
        ],
        [
          'Plaster walls',
          'Patch, sand, prime',
          'Washable matte or eggshell',
          'Cracks reopen if the movement continues.',
        ],
        [
          'Exterior storefront trim',
          'Scrape, caulk, prime',
          'Exterior acrylic or alkyd, per surface',
          'Review requirements in the district.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Business Calendar Meets Weather Window in Lowell',
      items: [
        {
          title: 'Winter slow season',
          text: 'Retail and restaurants often slow after the holidays. Interiors suit that stretch.',
        },
        {
          title: 'Exterior restart once walls dry',
          text: 'Exterior work resumes as walls dry and temperatures settle.',
        },
        {
          title: 'Late summer',
          text: 'A good window for common areas before fall move-ins and student arrivals.',
        },
        {
          title: 'Early fall',
          text: 'Last dependable exterior weeks before cold and dew set in.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Lowell restaurant be painted without closing for days?',
      a: 'Often by working in off-hours and phasing the space. Overnight work, fast-drying products and a staged plan let some businesses reopen the next day. Describe your hours in the estimate form.',
    },
    {
      q: 'Do downtown Lowell storefronts need approval for exterior paint?',
      a: 'The city says its Historic Board reviews exterior work in the Downtown Lowell Historic District and ten neighborhood districts, and lists paint colors among the small projects it handles. Confirm your address with the Board.',
    },
    {
      q: 'How are exposed brick and steel in a converted mill painted?',
      a: 'Brick is cleaned and given a masonry primer, while steel is derusted and primed with a rust-inhibiting product. Access equipment is usually needed for the high ceilings.',
    },
    {
      q: 'Can common areas in an apartment building be done while tenants live there?',
      a: 'Yes, with notice, low-odor products and clear exits. Working by floor or stairwell zone keeps the building usable.',
    },
    {
      q: 'What details help a commercial painting estimate stay accurate?',
      a: 'Square footage, ceiling heights, surface types, occupancy hours and access limits. Photos of high or damaged areas help most.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and surface choices.',
    },
    {
      label: 'Exterior painting in Lowell',
      href: '/lowell/exterior-painting',
      note: 'Weather and prep for the building shell.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'Another I-495 corridor business market.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe hours, access and surfaces on the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const lowellPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const lowellHub: LocalPage = {
  key: 'lowell',
  title: 'Painting Contractor in Lowell, MA | Mass Painters Pro',
  description:
    'Interior, exterior, cabinet and commercial painting in Lowell, MA. Built for mill-city housing, river humidity and lead-era paint. Request a free estimate.',
  h1: 'Painting in Lowell, Massachusetts',
  lede:
    'A city planned around mills and canals, with painting problems to match: old plaster, wood porches, brick and humid river air.',
  intro: [
    'Lowell grew in layers. Centralville and Washington Square date from the 1830s, the Acre from the 1840s, and Belvidere Hill from the 1840s, with triple-deckers, Victorians and mill conversions filling in around them. Whatever your building, it has probably been painted many times before.',
    'Mass Painters Pro serves Massachusetts with interior, exterior, cabinet and commercial painting, and requests start with a free estimate through the online form. This page is the overview of how those services apply in Lowell, with links to a detailed page for each.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why Painting in Lowell Is Different From Painting in the Suburbs',
      paragraphs: [
        'The suburbs are mostly single-family houses on separate lots. Lowell is dense, with multi-family buildings, shared stairs, tight side yards and neighbors a few feet away. That affects staging, scheduling and how a crew protects the property next door.',
        'It is also old. Many buildings predate 1978, so lead-safe work practices come up early in a conversation. Plaster, built-up trim and wood porches need repair before paint, and the river location adds humidity to the mix.',
        'None of that is a reason to avoid a repaint. It simply means the estimate should be based on a look at the building, not a square-foot guess.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, Four Angles on Lowell',
      items: [
        {
          title: 'Inside the triple-decker and the mill unit',
          text: 'Plaster repair, trim prep and stairwell access in triple-deckers, Victorians and mill units.',
        },
        {
          title: 'Outside on the river-valley weather clock',
          text: 'Clapboards, porches and trim, planned around river humidity and a tight dry-weather window.',
        },
        {
          title: 'Kitchens from galley to open plan',
          text: 'Degreasing, priming and durable finishes for galley and open kitchens alike.',
        },
        {
          title: 'Storefronts, offices and mill floors',
          text: 'Storefronts, offices and mill space, scheduled around tenants and customers.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Lowell Neighborhoods and What Their Buildings Usually Call For',
      columns: ['Neighborhood', 'Typical buildings', 'First painting question', 'Likely service'],
      rows: [
        [
          'Belvidere and Lower Belvidere',
          'Victorians and older multi-families, some in a historic district',
          'Is the exterior in a district that reviews color?',
          'Exterior and interior',
        ],
        [
          'Centralville and Pawtucketville',
          'Triple-deckers and family houses',
          'How will staging work on a tight lot?',
          'Exterior and cabinets',
        ],
        [
          'The Acre and Back Central',
          'Dense older housing and small storefronts',
          'Is there lead in the lower layers?',
          'Interior and commercial',
        ],
        [
          'Downtown',
          'Mills, offices and storefronts',
          'When is the space empty?',
          'Commercial',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'A Short List Before You Request a Lowell Painting Estimate',
      items: [
        'Note when the building was built and whether it has multiple units.',
        'Photograph the worst areas: ceilings, porches, peeling trim.',
        'List any rooms or sides that cannot be disrupted.',
        'Check whether the property lies in a local historic district.',
        'Decide whether cabinets or trim should be included.',
        'Write down preferred timing, especially for tenants and businesses.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens After You Send the Lowell Estimate Form',
      steps: [
        {
          title: 'Describe the job',
          desc: 'The form takes the address, the rooms or sides and the schedule constraints.',
        },
        {
          title: 'Review the details',
          desc: 'The scope is checked against what you sent, and questions about the building follow if something is unclear.',
        },
        {
          title: 'Walk the property',
          desc: 'The estimate is based on seeing the surfaces, not guessing from the street.',
        },
        {
          title: 'Receive a written scope',
          desc: 'The scope lists what gets prepped, primed and coated, so bids can be compared fairly.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lowell Painting and the Surrounding Region',
      paragraphs: [
        'Lowell sits at the north end of the I-495 corridor, with Route 3 and Route 38 tying it to neighboring towns. The same mix of older and newer buildings continues in the towns to the south and east.',
        'If your project spans more than one town, the nearby pages show how the work changes with the housing stock. The online form works for any of them.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro do in Lowell?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page with local detail.',
    },
    {
      q: 'How do I start a painting project in Lowell?',
      a: 'Fill out the free estimate form on the site with the address, scope and timing. The form and the site chat are how requests come in.',
    },
    {
      q: 'Is lead paint a concern for Lowell homes?',
      a: 'It can be for any home built before 1978, which covers a large share of the city. EPA’s lead-safe rules apply to paid work that disturbs paint in those homes.',
    },
    {
      q: 'Which neighborhoods do you paint in?',
      a: 'The whole city, from Belvidere and Centralville to the Acre, Pawtucketville and Downtown. Building type matters more than the neighborhood name.',
    },
    {
      q: 'Do I need permission to repaint a house in a Lowell historic district?',
      a: 'The city’s Historic Board reviews exterior work in the Downtown district and ten neighborhood districts, and lists paint colors among small projects. Check your address with the Board before choosing colors.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lowell',
      href: '/lowell/interior-painting',
      note: 'Plaster, trim and stairwells.',
    },
    {
      label: 'Exterior painting in Lowell',
      href: '/lowell/exterior-painting',
      note: 'River humidity and porch work.',
    },
    {
      label: 'Cabinet refinishing in Lowell',
      href: '/lowell/cabinet-refinishing',
      note: 'Galley and open kitchens.',
    },
    {
      label: 'Commercial painting in Lowell',
      href: '/lowell/commercial-painting',
      note: 'Storefronts and mill space.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form.',
    },
  ],
};
