import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * CONCORD, MA. Research notes.
 *
 * Opened and used for a permit fact:
 *  - EPA Renovation, Repair and Painting Program: epa.gov/lead/renovation-repair-and-painting-program
 * Not opened (fetch failed), so no rule is stated as fact: the Concord Historic
 * Districts Commission pages on concordma.gov. Pages only tell owners to confirm.
 * Other background (search summaries of town and state planning documents): West Concord
 * grew from factory villages (Main Street, Old Nine Acre Road, Old Marlboro Road, Old Bridge Road
 * area); Nine Acre Corner is mostly single-family; the Sudbury and Assabet Rivers join to form
 * the Concord River.
 */

const LEAD_SAFE: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA’s RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, with employees trained in lead-safe work practices.',
    'The EPA page says this includes all firms, even sole proprietorships.',
    'The rule generally does not apply to homeowners doing their own work in their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'A renter in a pre-1978 home can expect the landlord or property manager to follow the rule when work disturbs paint.',
    'EPA lists Massachusetts among the states it has authorized to run their own RRP program, so confirm the state-level details when you hire.',
  ],
};

const LEAD_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'The EPA page says the federal ban on lead-based paint for homes came in 1978, and that about three-quarters of U.S. homes built before then still contain some.',
    'Inside a house like that, sanding trim or scraping a ceiling can put lead dust into rooms the family uses every day.',
    'Anyone paid to disturb painted surfaces in a pre-1978 home must be certified, and the crew must be trained in lead-safe practices.',
    'An owner doing the work in their own home is generally outside the rule; a landlord with tenants is not.',
  ],
};

const LEAD_EXT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA states that any renovation, repair or painting project in a pre-1978 home or building with lead-based paint can easily create dangerous lead dust.',
    'Contractors who scrape, sand or otherwise disturb exterior paint on such a building need lead-safe certification, and EPA says that covers every firm, sole proprietors included.',
    'EPA names Massachusetts among the states authorized to run their own version of this program, so ask a contractor which certification they hold.',
    'Rental property is covered too: a landlord or property manager has to follow the rule when work disturbs paint.',
  ],
};

const LEAD_CAB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'Per the EPA, work that disturbs painted surfaces in a pre-1978 home is covered when it is done for pay, and sanding painted cabinet frames or the trim around them counts as disturbing paint.',
    'Firms doing that work must be certified, and their staff trained in lead-safe work practices, either as certified renovators or on the job under one.',
    'The rule generally does not reach homeowners working on their own residence, but it does reach anyone renovating to sell for profit.',
  ],
};

const LEAD_COM: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA says its rule applies to housing and child-occupied facilities built before 1978, which includes childcare centers and preschools.',
    'Renovation of a child-occupied facility in a pre-1978 building can only be done by lead-safe certified firms, according to the EPA page.',
    'Property managers who perform or offer work that disturbs paint in a pre-1978 residential building or child-occupied facility must become lead-safe certified firms themselves.',
  ],
};

export const concordProfile: CityProfile = {
  slug: 'concord',
  county: 'Middlesex County',
  zips: ['01742'],
  areas: ['Concord Center', 'West Concord', 'Nine Acre Corner', 'Monument Square area', 'Walden Pond area'],
  housing:
    'Concord mixes homes from the 1700s and 1800s around the center with mid-century neighborhoods such as Nine Acre Corner (largely single-family homes built from the 1940s to the 1960s, with later infill) and mill-village housing in West Concord. Antique timber frames with clapboard, wide-board trim and old lead-based coatings sit a short drive from capes, ranches and later colonials.',
  ground:
    'The Sudbury and Assabet Rivers meet in town to form the Concord River, so river meadows, wet lowlands and tree cover are part of many lots. Damp shade, leaf litter and humidity feed mildew on north-facing walls, and ordinary New England freeze-thaw works on every exterior surface.',
  landmarks: [
    'Walden Pond',
    'Monument Square and Concord Center',
    'North Bridge area',
    'West Concord village center',
    'West Concord commuter rail station',
  ],
  roads: ['Route 2', 'Route 62', 'Route 126', 'Route 2A', 'Route 119'],
  permits: [LEAD_SAFE],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'concord/interior-painting',
  title: 'Interior Painting in Concord, MA: Old Walls, New Color',
  description:
    'Interior painters for Concord MA homes: plaster walls, wide-board trim, lead-safe prep in pre-1978 houses and clean room-by-room work. Free estimate form.',
  h1: 'Interior Painting for Concord, Massachusetts Homes',
  lede:
    'From plaster-walled farmhouses near the center to mid-century capes in Nine Acre Corner, interior work here starts with what the walls are made of.',
  intro: [
    'Walk through a handful of Concord houses and you can cross three centuries in an afternoon. Near Concord Center and Monument Square, many homes date to the 1700s and 1800s, with plaster over lath, deep window returns, wide pine floors and trim that has taken dozens of coats. Across town, Nine Acre Corner is mostly single-family homes from the 1940s through the 1960s, with later houses mixed in. In West Concord, former mill-village housing is smaller in scale and often tightly packed. The paint job that suits one of these will damage another.',
    'That is why interior painting in Concord is mostly a preparation conversation. Old plaster cracks along seasonal lines, sometimes loses its bond with the lath, and soaks up primer unevenly. Trim may be layered with oil-based coatings that no new coat will stick to without proper sanding or bonding primer. And anything built before 1978 may involve lead-based paint, which changes how sanding, scraping and cleanup are done.',
    'This page walks through what to expect, what to ask a painter, and which rooms in Concord homes tend to need the most thought. Mass Painters Pro serves Massachusetts, and you can request a free estimate through the form on the site; the details below apply whoever you hire.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Lath and the Walls Behind the Paint',
      paragraphs: [
        'In an older Concord house, the wall surface is usually plaster, not drywall. Plaster tolerates a century of paint but telegraphs every problem: hairline cracks that return each winter when the heat comes on, a soft bulge where plaster has pulled from lath, and rough patches from earlier repairs. Painting straight over those spots shows them again within a season.',
        'A careful job here means tapping the walls, marking loose areas, and deciding between securing, patching or skim-coating. Hairline cracks are often treated with flexible patching compound and fabric or tape so the paint film moves a little instead of splitting. Large open cracks around door frames usually point to framing movement, which paint will not cure.',
        'Ceilings in older homes deserve a look too. Lime-based or heavily layered ceiling paint can flake, and water stains from a long-fixed roof leak need a stain-blocking primer or they bleed through the new color.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Before Sanding a Pre-1978 Concord Interior',
      intro:
        'A large share of Concord’s housing predates 1978, so the federal lead-safe rule matters here more than in a newer suburb. This is the official summary.',
      permit: LEAD_INT,
    },
    {
      kind: 'cards',
      heading: 'Rooms in Concord Houses That Need Extra Thought',
      intro: 'Each of these shows up often in older Concord homes and changes how the painting is planned.',
      items: [
        {
          title: 'Center-hall stairwells',
          text: 'A tall stairwell in a Georgian or Federal-style house means scaffolding or long ladders, a long run of trim and railings, and light that changes by the hour. Plan color for how it reads at the landing, not just at the front door.',
        },
        {
          title: 'Kitchens added to old houses',
          text: 'Many antique homes have kitchens in a later rear addition, where walls are drywall and the surrounding rooms are plaster. The two surfaces take paint differently and sheen can look mismatched at the doorway.',
        },
        {
          title: 'Bathrooms in small capes',
          text: 'Mid-century capes in Nine Acre Corner often have one compact bathroom with weak ventilation. Mildew-resistant, washable finishes and a working fan matter more than the color chart.',
        },
        {
          title: 'Exposed beams and wide-board paneling',
          text: 'Some Concord interiors have hand-hewn beams or raised paneling. Whether to paint, stain or leave them alone is a preservation question and a taste question; ask before anything is sanded.',
        },
        {
          title: 'Mill-village rooms with low ceilings',
          text: 'West Concord’s smaller houses have lower ceilings and fewer windows. Light colors and flat ceilings help, and the work usually moves quickly because the rooms are compact.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Room Order for a Whole-House Repaint in an Older Home',
      intro: 'A sequence that keeps dust off finished work and keeps the family usable space as long as possible.',
      steps: [
        {
          title: 'Walk it with the painter first',
          desc: 'Point out cracks, stains, old patches and anything fragile. Ask which rooms predate 1978 and how the plan changes for them.',
        },
        {
          title: 'Protect floors and furniture before any sanding',
          desc: 'Wide pine floors scratch easily. Rosin paper or taped plastic over drop cloths, furniture wrapped or moved out, and vents covered.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Top-down order keeps drips off finished surfaces. Trim comes last because it takes the most care and the longest dry time between coats.',
        },
        {
          title: 'Spot-prime every repair',
          desc: 'Patched plaster and bare wood soak up paint differently than the surrounding wall. Primed repairs avoid the dull spots that show in raking light.',
        },
        {
          title: 'Final walkthrough in daylight',
          desc: 'Look at each wall from a low angle by a window, which exposes missed spots, roller marks and uneven sheen. Fix them before furniture goes back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Concord Interiors',
      intro: 'A glossier finish cleans easier but shows every wall flaw, which is a real issue on old plaster.',
      columns: ['Sheen', 'Where it works', 'Watch out for'],
      rows: [
        ['Flat or matte', 'Ceilings and low-traffic walls in plaster houses', 'Marks easily and is harder to wash in kitchens and hallways'],
        ['Eggshell or satin', 'Living rooms, bedrooms and stairwells', 'Shows roller texture and patch edges in side light'],
        ['Semi-gloss', 'Trim, doors, window casings, baseboards', 'Highlights dents and brush marks, so prep matters most here'],
        ['Washable or scrubbable matte', 'Kids’ rooms, mudrooms and kitchens', 'Needs the right primer over old glossy trim paint to bond'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Any Painter Looking at Your Concord House',
      items: [
        'Was this house built before 1978, and how will lead-safe work practices be handled?',
        'How will you treat cracked plaster and where will it be repaired versus skim-coated?',
        'What primer goes over the old oil-based trim paint?',
        'How are wide-board floors and built-in cabinets being protected?',
        'Are changes to color, millwork or finishes affected by any historic review for my address?',
        'Who is on site each day and how is dust controlled while we live here?',
        'What does the written estimate list room by room?',
      ],
    },
  ],
  faqs: [
    {
      q: 'My Concord house has plaster walls. Can they be painted without replacing them?',
      a: 'Usually, yes. Sound plaster takes paint well. The prep decides the result: loose sections get secured or removed, cracks get flexible patching, and bare repairs get primed. Walls that are crumbling or detached across large areas may need a plasterer before any painter.',
    },
    {
      q: 'Do I need to worry about lead paint when repainting inside a house built in the 1800s?',
      a: 'It is worth treating as likely. Houses built before 1978 may have lead-based paint under later coats. EPA’s RRP Rule requires paid contractors who disturb paint in those homes to be certified and use lead-safe practices. Ask any painter how they handle it before work starts.',
    },
    {
      q: 'How do I keep paint from showing old patches on my walls?',
      a: 'Prime the patches separately, feather the edges well and choose a lower sheen. A flat or matte finish hides patch edges much better than satin, especially in rooms with strong window light.',
    },
    {
      q: 'Is it normal for trim paint in an old Concord house to peel in sheets?',
      a: 'It is common where many coats have built up or oil-based paint has been covered with a water-based coat without proper prep. The old layers have to be scraped back to a sound edge, sanded and primed. In a pre-1978 house, that scraping is the lead-safe step.',
    },
    {
      q: 'Can I paint the interior in winter when windows stay shut?',
      a: 'Yes. Interior work is usually less seasonal than exterior work. Keep the house heated, run fans and choose low-odor products for closed-up rooms. Humidity can still slow drying in a damp basement or bathroom, so allow extra time between coats.',
    },
    {
      q: 'Should I keep the original wide-board paneling or paint it?',
      a: 'That depends on the wood, the age and your plans for the house. Painting is hard to reverse on raw antique boards, so consider samples in a hidden area and ask whether the house falls in any local district that cares about interiors.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Concord',
      href: '/concord/exterior-painting',
      note: 'The outside half of an older-house repaint, including clapboard, trim and local review.',
    },
    {
      label: 'Cabinet refinishing in Concord',
      href: '/concord/cabinet-refinishing',
      note: 'If the kitchen is next, here is how refinishing works on older Concord cabinets.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what pre-1978 paint means for a project.',
    },
    {
      label: 'Interior painting in Sudbury',
      href: '/sudbury/interior-painting',
      note: 'The next town south, with a different mix of housing eras.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms and plaster.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'concord/exterior-painting',
  title: 'Exterior Painting in Concord, MA: Clapboard & Trim',
  description:
    'House painters for Concord MA exteriors: clapboard scraping, trim rot, river-valley humidity, freeze-thaw and historic-district checks.',
  h1: 'Exterior House Painting in Concord, Massachusetts',
  lede:
    'Concord clapboard has weathered a long time. A repaint here is mostly about scraping, wood repair and picking a season window that lets coatings cure.',
  intro: [
    'Concord’s exteriors are some of the most photographed in New England, and homeowners feel it. Whether your house sits on the old road into Concord Center or on a quieter street near West Concord, the outside has to look right, hold up for years and stay within whatever rules apply to your address. That is a bigger brief than choosing a color.',
    'The physical problems are consistent. Many older homes here have wood clapboard with narrow reveal, wide corner boards and heavy trim. Water finds the edges first: window sills, the bottoms of corner boards, porch columns and the underside of overhangs. Add the humidity of a town where the Sudbury and Assabet Rivers meet and form the Concord River, shaded lots under big trees, and standard New England freeze-thaw, and paint on the north side of a house may fail years sooner than on the south.',
    'This page covers what to look at on your own house, how a careful exterior job proceeds, and what to confirm with the town before color changes.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting Outside in Concord',
      intro: 'Paint needs dry surfaces and moderate temperatures to cure, which shapes the whole schedule.',
      items: [
        {
          title: 'Thaw and mud season',
          text: 'Good for inspection and booking. Walk the house after the thaw and mark peeling, soft wood and split caulk, but wood is often still too damp to paint.',
        },
        {
          title: 'After the wood dries out',
          text: 'A strong window once the wood has dried. Mornings can still be cool, so check the product’s minimum application temperature, and expect pollen on fresh coats.',
        },
        {
          title: 'Sun-hot July walls',
          text: 'Reliable weather, but heat and direct sun can make paint dry too fast on the south and west walls. Painters often follow the shade around the house.',
        },
        {
          title: 'Early fall window',
          text: 'Often ideal: lower humidity and cooler days. Nights can drop toward the limit for many coatings, so late-season jobs depend on the forecast.',
        },
        {
          title: 'Concord midwinter lull',
          text: 'Planning season. Choose colors, handle any town review and schedule carpentry so the spring list is ready.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why the North Side of a Concord House Fails First',
      paragraphs: [
        'Moisture is the engine of exterior paint failure. On the north and east walls, sun rarely dries the surface, leaf litter holds damp against foundations, and tall trees keep humidity high through summer. Mildew shows up as dark blotches that look like dirt, and under it the paint film gets thinner and weaker.',
        'Near river meadows and low ground, morning dew and fog linger on walls. Siding that stays damp holds water in cracks, then freezes, widening those cracks each winter. Eventually the coating lifts in sheets.',
        'A good estimate here notes which elevations are worst and why. Often the answer includes trimming back shrubs, fixing a gutter that spills over a wall, or adding flashing, not just applying more paint.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Old Paint, Lead and Exterior Scraping',
      intro:
        'Exterior scraping on an older house is where lead paint becomes a real exposure issue, for the crew and for the soil around the foundation.',
      permit: LEAD_EXT,
    },
    {
      kind: 'cards',
      heading: 'What Fails on Older Concord Exteriors',
      items: [
        {
          title: 'Sills and lower sash rails',
          text: 'Sills collect standing water, rot from the outside in, and hide damage under paint. Probe them with a screwdriver before quoting a repaint.',
        },
        {
          title: 'Corner boards and the bottom course of clapboard',
          text: 'Splashback from the ground and snow piled against the house keeps these boards wet. Spot replacement before painting beats painting over soft wood.',
        },
        {
          title: 'Porch columns, rails and ceilings',
          text: 'End grain absorbs water. Open joints and tired caulk let moisture in. Column bases are a classic rot point.',
        },
        {
          title: 'Fascia and soffit trim',
          text: 'A clogged gutter or ice dam overflows onto fascia, staining and rotting it. The fix includes the gutter.',
        },
        {
          title: 'Shutters and doors',
          text: 'Operable shutters and entry doors take wear. Removing them for painting and re-hanging with sealed edges lasts longer than painting in place.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Confirm These Before Changing an Exterior Color in Concord',
      intro:
        'The Town of Concord has local historic districts and a Historic Districts Commission. I could not open the rules pages while writing this, so treat the points below as questions to put to the town.',
      items: [
        'Is my address inside one of Concord’s local historic districts?',
        'Does a change of exterior paint color, as opposed to repainting the existing color, need approval from the Historic Districts Commission?',
        'Is the surface visible from a public way, and does that change the answer?',
        'What does the application ask for, such as paint samples or color names?',
        'How far ahead should I apply so the painting season is not lost?',
        'If an HOA or condominium association governs my property, what does it require?',
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Repaint Proceeds on an Old Clapboard House',
      steps: [
        {
          title: 'Wash and let the wood dry',
          desc: 'Low-pressure washing and mildew treatment, followed by dry days. Forcing water behind clapboard does more harm than good.',
        },
        {
          title: 'Scrape to sound edges',
          desc: 'Loose paint comes off by hand or with lead-safe tools in older houses. Feathering the edges keeps ridges from telegraphing through the new coat.',
        },
        {
          title: 'Carpentry before paint',
          desc: 'Soft sills, split boards and failed trim are repaired or replaced now. New wood is primed on all sides where possible.',
        },
        {
          title: 'Prime bare and repaired areas',
          desc: 'A bonding primer on bare wood and old gloss gives topcoats something to grip. Skipping this is why jobs peel in three years.',
        },
        {
          title: 'Caulk what should move, not what should drain',
          desc: 'Seal trim joints and nail holes, but leave the bottom of clapboard and weep paths open so water can leave.',
        },
        {
          title: 'Two finish coats and a walk-through',
          desc: 'Brush and back-roll or spray and back-brush. Check edges, windows and trim at the end of each day.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need approval from the town to repaint my Concord house?',
      a: 'It depends on where the house is. Concord has local historic districts with a commission that reviews exterior changes visible from public ways. Whether your address is covered, and whether a color change needs review, is something to confirm with the town before you buy paint.',
    },
    {
      q: 'How often does a clapboard house in Concord need repainting?',
      a: 'There is no fixed number. Sun-baked south walls and shaded north walls age differently, and prep quality matters as much as the paint. Look for chalking, hairline cracking, mildew and peeling at edges as signs the coating is wearing out.',
    },
    {
      q: 'Is it better to strip all the old paint or scrape and prime?',
      a: 'Full stripping is only needed when paint is failing across large areas or layers are so thick that detail is lost. For most houses, scraping loose paint, sanding the edges and priming is enough. In a pre-1978 house, lead-safe practices apply either way.',
    },
    {
      q: 'Why did my paint peel on the north side only?',
      a: 'Moisture. Shade, leaf litter, nearby trees and poor drainage keep that wall damp, and paint over damp wood loses grip. Fixing the moisture source, whether a gutter, grading or landscaping, matters as much as repainting.',
    },
    {
      q: 'Can painting happen in October in Massachusetts?',
      a: 'Often yes, and it can be a good season, but air and surface temperatures must stay above the product’s minimum for application and curing. Dew in the evening can also spoil fresh paint, so the forecast drives the schedule.',
    },
    {
      q: 'Can fresh paint cover rot on my window sills?',
      a: 'No. Paint over soft wood hides the problem briefly and then fails. Rotted sections need to be repaired with epoxy filler or replaced before priming and painting.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Concord',
      href: '/concord/interior-painting',
      note: 'Plaster walls and old trim inside, the other half of an older-house project.',
    },
    {
      label: 'Choosing exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings handle freeze-thaw, humidity and sun.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'What to know before any scraping on a pre-1978 exterior.',
    },
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'The neighboring town south of Concord.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and the age of your house through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'concord/cabinet-refinishing',
  title: 'Cabinet Refinishing in Concord, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Concord MA: face-frame cabinets in capes and colonials, old farmhouse kitchens, finishes, and refinish vs replace.',
  h1: 'Kitchen Cabinet Refinishing in Concord, MA',
  lede:
    'A look at the kitchens Concord homes actually have, which cabinets can be refinished well, and when a repaint is the wrong call.',
  intro: [
    'Kitchens in Concord are as varied as the houses. An antique home near the center might have a modern kitchen in a rear addition, paired with a built-in cupboard from the 1800s in the dining room. A Nine Acre Corner cape from the 1950s probably still has its original wood cabinets with flat doors. A later colonial may have a builder-grade oak kitchen from the 1980s or 1990s, with that familiar grain showing through any thin coat of paint.',
    'Each of these calls for a different decision. Refinishing, meaning cleaning, sanding, priming and applying a durable finish to existing boxes and doors, can look excellent when the cabinets are structurally sound and the layout works. It will not fix a bad layout, sagging boxes or a countertop that needs replacing.',
    'This page helps you decide, shows what the process involves and lists what to ask before cabinets are taken apart.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Honest Trade-offs',
      intro: 'No option wins everywhere; the right one depends on condition and layout.',
      columns: ['Option', 'What changes', 'Best when', 'Limits'],
      rows: [
        ['Refinish (paint or stain)', 'Color and finish on existing boxes and doors', 'Boxes are solid, layout works and doors are intact', 'Cannot change door style or fix damaged wood'],
        ['Reface', 'New doors and drawer fronts on existing boxes', 'You want a different door style but keep the layout', 'Costs more than refinishing and depends on box condition'],
        ['Replace', 'Everything, including layout', 'Boxes are damaged, water-stained or the layout fails', 'Longest disruption and usually the highest cost'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchens Found in Concord Homes',
      intro: 'The era of the house predicts a lot about the cabinets inside.',
      items: [
        {
          title: 'Antique-house kitchens in additions',
          text: 'Often a more recent kitchen added behind a period house. The cabinets may be custom or semi-custom, which usually justifies refinishing rather than replacement.',
        },
        {
          title: 'Nine Acre Corner capes and ranches',
          text: 'Flat or simple raised-panel doors on face-frame boxes, often with thick layers of old paint and worn hinges. These can come back well with careful prep and new hardware.',
        },
        {
          title: '1980s and 1990s oak kitchens',
          text: 'Open-grain oak shows through paint unless filled. Grain filler and a sprayed finish give a smooth, painted look.',
        },
        {
          title: 'Small mill-village kitchens',
          text: 'Compact layouts with few cabinets. Refinishing can brighten them, but a poor layout is better solved by a designer before any finish.',
        },
        {
          title: 'Built-in cupboards and pantries',
          text: 'Hutches and cupboards in older dining rooms are part of the house. Ask a painter to treat them gently and consider whether to repaint at all.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Doors From Day One',
      steps: [
        {
          title: 'Number, remove and photograph every door',
          desc: 'Doors, drawer fronts and hardware are labeled so they return to the same opening. Hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease and deep clean',
          desc: 'Kitchen cabinets carry years of cooking residue. Paint will not hold over grease, so this step comes before any sanding.',
        },
        {
          title: 'Sand, fill and repair',
          desc: 'Remove loose finish, fill dents and old hinge holes, and for oak, fill the grain if a smooth finish is wanted.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A primer made for slick or previously finished surfaces keeps the topcoat from chipping.',
        },
        {
          title: 'Apply finish coats with cure time',
          desc: 'Durable cabinet-grade coatings go on in thin coats with sanding between. They feel dry quickly but need days to cure fully.',
        },
        {
          title: 'Rehang, adjust and check',
          desc: 'Doors are rehung with the hardware you chose and adjusted so reveals are even before the painter leaves.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Kitchen a Good Candidate?',
      items: [
        'Boxes are solid and not swollen from water near the sink or dishwasher.',
        'Doors are flat, not warped, and joints are tight.',
        'You are happy with the layout and the counters.',
        'The cabinet material is wood or good-quality veneer rather than peeling laminate.',
        'You can live without most doors for a short time and plan meals around it.',
        'You know whether the finish being replaced is oil-based, which affects prep.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Finish Choices That Hold Up to Daily Use',
      paragraphs: [
        'Kitchen cabinets get handled with greasy hands, steam and sponge wipes. A finish that looks beautiful on day one but dents when a pot lid hits it is a poor choice. Ask what coating system is used, how many coats go on, and how long it takes to cure before heavy use.',
        'Sheen matters here. Satin hides fingerprints better than gloss and is easier to touch up than flat. On older face-frame cabinets with slight door warp, a lower sheen also hides wavy reflections.',
        'Color deserves a sample in your own light. Concord kitchens range from sunny rear additions to shaded north-facing rooms in antique houses, and the same white or gray can look warm in one and cold in the other.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Rules If Your Kitchen Is Pre-1978',
      intro:
        'Sanding old painted cabinets or painted trim around them disturbs paint. In older Concord homes, that brings the federal rule into play.',
      permit: LEAD_CAB,
    },
  ],
  faqs: [
    {
      q: 'Can 1950s cape cabinets in Nine Acre Corner be refinished successfully?',
      a: 'Often yes. Mid-century wood cabinets tend to be solid. The work is in removing built-up paint and grease, repairing worn hinge areas and choosing hardware that fits the existing holes or filling and redrilling cleanly.',
    },
    {
      q: 'Will oak grain show through painted cabinets?',
      a: 'It will unless the grain is filled first. Grain filler and a sprayed or carefully rolled finish give a smooth painted surface. Some owners like the visible grain, so decide before work starts.',
    },
    {
      q: 'How long are the doors off in a cabinet refinishing job?',
      a: 'That varies with the size of the kitchen, the finish and the drying time. Ask for a day-by-day plan, and ask when the finish is fully cured, since early heavy use can mar it.',
    },
    {
      q: 'Is it worth refinishing if the countertops are being replaced soon?',
      a: 'Usually it is better to coordinate. Countertop installation can scratch finished cabinets, so many people replace counters first and refinish after, or accept some touch-up.',
    },
    {
      q: 'Can painted cabinets chip, and can chips be repaired?',
      a: 'Any painted surface can chip at edges and around handles. A good finish chips less, and a small touch-up kit with the exact color makes repairs simple. Ask for the color name and sheen at handover.',
    },
    {
      q: 'Should I paint a built-in antique cupboard in my dining room?',
      a: 'Think carefully. Painting is difficult to undo on original finishes, and some cupboards have historical value. Test a hidden spot, and if you are unsure, a conservator or an experienced painter can advise.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting vs. replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'The longer comparison of refinishing and replacing, in plain terms.',
    },
    {
      label: 'Interior painting in Concord',
      href: '/concord/interior-painting',
      note: 'Walls and trim in the same kitchen, with plaster-specific advice.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'How sheen choices behave on cabinets and trim.',
    },
    {
      label: 'Cabinet refinishing in Natick',
      href: '/natick/cabinet-refinishing',
      note: 'Nearby, with newer kitchens in many neighborhoods.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'concord/commercial-painting',
  title: 'Commercial Painting in Concord, MA: Shops & Offices',
  description:
    'Commercial painters for Concord MA: storefronts in the center and West Concord, offices, occupied-space scheduling and how to prepare your business.',
  h1: 'Commercial Painting for Concord Businesses',
  lede:
    'Painting a shop, office or restaurant in Concord means working around customers, weather and a town that cares how its buildings look.',
  intro: [
    'Concord’s businesses are concentrated in a few places, and each has its own rhythm. Concord Center and the Monument Square area are tourist and shopping destinations, where storefronts occupy older buildings and foot traffic is steady. West Concord has a village center of small, mostly locally owned shops and restaurants near the commuter rail station. Along the larger roads, including Route 2, offices and professional suites fill newer buildings.',
    'A commercial painting job has to fit that setting. The painter cannot block an entrance during lunch rush, leave wet paint where customers will lean, or make a showroom smell of solvent. In older storefronts, the building itself can add trouble: layered paint on window frames, tin ceilings, brick that needs different treatment from wood, and signage that has to remain legible.',
    'The sections below explain how to plan work in an occupied space, what to expect in different building types and what to ask a contractor before agreeing on a schedule.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Concord Storefronts, Offices and Village Blocks',
      items: [
        {
          title: 'Older storefronts in the center',
          text: 'Wood trim, display windows and sometimes historic detail. Exterior color changes may involve town review, so confirm before ordering paint, and plan exterior work for dry weather.',
        },
        {
          title: 'West Concord village shops',
          text: 'Many are former mill-village and early commercial buildings. Brick, clapboard and metal can all appear on one block, each needing a different primer and prep.',
        },
        {
          title: 'Professional offices on main roads',
          text: 'Flat, large wall areas where consistency of color and sheen matters. Work is usually done after hours to avoid disrupting clients.',
        },
        {
          title: 'Dining rooms and counters',
          text: 'Kitchens and dining rooms need washable finishes, and any work near cooking areas must be coordinated with health requirements and kitchen closures.',
        },
        {
          title: 'Shared entries and hallways',
          text: 'Common hallways, stairs and entries affect every tenant. Coordinate with the landlord and post notices about wet paint and access.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping a Concord Doorway Open While Paint Dries',
      intro: 'The aim is for customers to notice a better room, not a disruption.',
      steps: [
        {
          title: 'Map open hours, deliveries and peak times',
          desc: 'Share when customers arrive, when deliveries come and which rooms must stay usable, so the painter can plan zones.',
        },
        {
          title: 'Work in sections, not all at once',
          desc: 'One area is painted and dried while the rest stays in use. Ropes, signs and clear paths keep people away from wet surfaces.',
        },
        {
          title: 'Shift to nights or off days where needed',
          desc: 'Dining rooms, retail floors and reception areas often work best after closing. Ask what extra setup that adds.',
        },
        {
          title: 'Choose low-odor finishes for shared air',
          desc: 'Low-odor, fast-drying products reduce smell in shops and offices. Ventilate and check air flow before opening.',
        },
        {
          title: 'Do a final walk with the manager',
          desc: 'Inspect walls, trim and touch-up areas together, and agree on what remains before final cleanup.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finishes by Commercial Space',
      columns: ['Space', 'Typical finish', 'Why'],
      rows: [
        ['Reception and showroom walls', 'Eggshell or matte, washable', 'Looks clean in bright light and survives scuffs'],
        ['Corridors and stairwells', 'Satin or scrubbable matte', 'Heavy traffic and cart marks'],
        ['Restrooms', 'Semi-gloss or moisture-resistant satin', 'Humidity and frequent cleaning'],
        ['Restaurant kitchens and prep areas', 'Washable, high-durability coating', 'Grease and cleaning chemicals'],
        ['Exterior trim and doors', 'Exterior-grade satin or gloss', 'Weather exposure and repeated handling'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Before You Hire for a Concord Business',
      items: [
        'Can work be done outside business hours, and what changes in scope?',
        'Which finishes are low-odor and quick to dry?',
        'Is the building older than 1978, and how will lead-safe practices apply, especially for childcare or tenant spaces?',
        'Does an exterior color change need approval from the town or a landlord?',
        'How will entrances, signage and customer paths be protected?',
        'Who coordinates with the landlord or property manager?',
        'What does the written scope list for each area?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Commercial and Childcare Spaces',
      intro:
        'If your business space is in an older building, or includes a childcare or preschool area, EPA’s rule can apply to a paint job.',
      permit: LEAD_COM,
    },
    {
      kind: 'prose',
      heading: 'Why Exterior Timing Matters More for Storefronts',
      paragraphs: [
        'A storefront faces the street all year, and peeling trim or faded signage shows. Planning exterior work for dry spring and fall windows, and giving enough lead time for any town review or landlord approval, keeps the work from landing in a slow-cure winter.',
        'For tenants, lease terms often decide who pays and who approves. Ask the landlord in writing before you start, and keep a copy of the color and product names for the next repaint.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Concord shop stay open during painting?',
      a: 'Often yes, if work is done in sections and low-odor finishes are used. Some spaces, such as dining rooms, work better after hours. A written plan for zones, hours and access helps everyone.',
    },
    {
      q: 'Do I need permission to repaint my storefront exterior?',
      a: 'Possibly. Concord has local historic districts, and a color change on a visible exterior may need review. A landlord may also need to approve. Confirm both before buying paint.',
    },
    {
      q: 'How do I prevent paint smell in my office?',
      a: 'Choose low-odor, low-VOC products, ventilate during and after work and schedule the job for a weekend or evening. Ask the painter about cure time before heavy use of the room.',
    },
    {
      q: 'What finish is best for a restaurant dining room in an older building?',
      a: 'A washable matte or eggshell on walls and a harder satin or semi-gloss on trim is a common mix. Older buildings with uneven walls look better in lower sheens.',
    },
    {
      q: 'Who is responsible for painting a rented commercial space?',
      a: 'Lease terms decide. Some leases require tenants to return a space in its original color, while others assign exterior work to the landlord. Check the lease and get approval in writing.',
    },
    {
      q: 'Can painting be done in winter for a commercial interior?',
      a: 'Interior work often can. Keep the building heated, manage humidity and allow cure time. Exterior work is limited by temperature and moisture.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners and managers.',
    },
    {
      label: 'Exterior painting in Concord',
      href: '/concord/exterior-painting',
      note: 'Weather, clapboard and review questions that apply to storefronts too.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A larger commercial base a short drive away.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space, hours and building age in the form.',
    },
  ],
};

export const concordPages: LocalPage[] = [interior, exterior, cabinets, commercial];

/* ────────────────────────────────────────────────────────────────────────── */

export const concordHub: LocalPage = {
  key: 'concord',
  title: 'Painting Contractor in Concord, MA | Mass Painters Pro',
  description:
    'Painting in Concord MA: old plaster, clapboard, kitchen cabinets and storefronts. How the town’s housing and villages shape each job. Free estimate form.',
  h1: 'Painting Services in Concord, Massachusetts',
  lede:
    'Interior, exterior, cabinet and commercial painting for a town where houses range from the 1700s to the 1960s and beyond.',
  intro: [
    'Concord is a town of several different places. Concord Center and the Monument Square area carry the old buildings and the visitors. West Concord is its own village, with shops and homes that grew around mills. Nine Acre Corner is largely single-family housing from the 1940s through the 1960s, and Walden Pond and the river meadows give much of the town a wooded, damp setting. Painting needs vary as much as the neighborhoods.',
    'This page gives an overview of how painting works across those settings and links to a page for each service. Mass Painters Pro serves Massachusetts, offering interior painting, exterior painting, cabinet refinishing and commercial painting. You request a free estimate with the online form on the site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Four Kinds of Concord Building',
      items: [
        {
          title: 'Interior: plaster and old trim',
          text: 'Antique and mid-century homes with plaster walls, many coats of trim paint and, in older houses, possible lead. See the interior page for rooms and prep.',
        },
        {
          title: 'Exterior: clapboard in a damp valley',
          text: 'Wood siding, rot at sills, shaded north walls and seasonal windows. The exterior page covers sequence and what to confirm with the town.',
        },
        {
          title: 'Cabinets: kitchens from several eras',
          text: 'From additions behind period houses to 1950s cape kitchens and oak builder-grade sets. The cabinet page explains refinish, reface and replace.',
        },
        {
          title: 'Commercial: center, village and roadside',
          text: 'Storefronts, offices and restaurants that stay open. The commercial page covers scheduling and finishes.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Concord by Its Neighborhoods',
      paragraphs: [
        'Near Concord Center, many houses and storefronts are old. Wood trim and thick paint layers dominate, and any visible exterior change deserves a conversation with the town’s Historic Districts Commission before work, since the town has local historic districts. Confirm your address instead of assuming.',
        'West Concord grew from factory villages, and its center today holds small, mostly locally owned shops and residential neighborhoods. Its homes tend to be compact, which means smaller rooms and faster interior work, and its commercial buildings mix brick, clapboard and metal.',
        'Nine Acre Corner is mostly single-family homes, many from the 1940s through the 1960s. Capes and ranches there often have original kitchen cabinets and trim with years of paint, and they are a different job from a period house with plaster.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Concord’s Older Housing Changes the Prep',
      paragraphs: [
        'A large part of the town’s housing predates 1978, which puts lead-safe work practices on the table for many projects. EPA’s program covers paid work that disturbs paint in those homes, so ask any contractor which certification they hold before they pick up a scraper.',
        'The practical effect is more containment, more cleanup and more careful sanding than on a newer house. It is a reason to compare estimates by what they include, not just by the bottom line.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month in Concord',
      items: [
        {
          title: 'Spring thaw, indoors first',
          text: 'Inspect and book. Exterior wood is often too wet for paint until late in the season, while interior work can proceed.',
        },
        {
          title: 'Summer exterior push',
          text: 'Best for most exterior painting, with shade-following to avoid fast drying. Interiors can fill gaps on rainy days.',
        },
        {
          title: 'Fall, ahead of Concord frost',
          text: 'A favored exterior window until nights turn cold, and a calm time for cabinets before holiday cooking.',
        },
        {
          title: 'Winter, for indoor work',
          text: 'Interior painting, cabinet refinishing and planning. Handle approvals for spring exterior work now.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Gather Before Asking for an Estimate',
      items: [
        'The approximate age of the house and whether any parts predate 1978.',
        'Photos of the worst peeling, cracks, stains or rot.',
        'Whether you plan to change any exterior color.',
        'Whether the property is in a local historic district or HOA.',
        'Rooms, trim and cabinets you want included.',
        'Any dates that matter, such as a sale, an event or a school year.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Form to Finished Walls',
      steps: [
        {
          title: 'Send the online form',
          desc: 'Describe the rooms or exterior and attach photos if the form allows. The form on the site is the way in.',
        },
        {
          title: 'Review the written estimate',
          desc: 'Check that scope lists prep, repairs, coats and cleanup for each area, so quotes can be compared fairly.',
        },
        {
          title: 'Settle approvals and colors',
          desc: 'Confirm any town or association review, and test color samples in your own light.',
        },
        {
          title: 'Do the work, then walk it',
          desc: 'Inspect with the painter in daylight and agree on touch-ups before the job is closed.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting projects are common in Concord, Massachusetts?',
      a: 'Older-home interiors with plaster, clapboard exteriors, kitchen cabinet refinishing and storefront or office repaints are all common, reflecting the town’s mix of antique houses, mid-century neighborhoods and village businesses.',
    },
    {
      q: 'How do I know if my Concord home is in a historic district?',
      a: 'Ask the Town of Concord, which has local historic districts reviewed by a Historic Districts Commission. Check your address with the town before planning an exterior color change.',
    },
    {
      q: 'Is lead paint likely in an older Concord house?',
      a: 'It can be in any home built before 1978. Federal rules require lead-safe practices when paid contractors disturb paint in those homes, so ask any painter how they handle it.',
    },
    {
      q: 'Why do prep and repairs take so long on older houses?',
      a: 'Old plaster, thick paint layers and wood rot all need repair before new paint will last. That prep is usually the largest part of the work and the part that decides how long the job holds up.',
    },
    {
      q: 'How do I request a painting estimate here?',
      a: 'Use the online form on the Mass Painters Pro site. The site works through the form and chat, so it is the way to describe your project and request a free estimate.',
    },
    {
      q: 'Can interior and exterior work be done in one project?',
      a: 'Yes, and scheduling them together can make sense. Exterior work depends on weather, so many owners paint inside during poor weather and outside when the forecast is right.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Concord',
      href: '/concord/interior-painting',
      note: 'Plaster, trim and lead-safe prep for older homes.',
    },
    {
      label: 'Exterior painting in Concord',
      href: '/concord/exterior-painting',
      note: 'Clapboard, moisture and season windows.',
    },
    {
      label: 'Cabinet refinishing in Concord',
      href: '/concord/cabinet-refinishing',
      note: 'Refinish, reface or replace in local kitchens.',
    },
    {
      label: 'Commercial painting in Concord',
      href: '/concord/commercial-painting',
      note: 'Storefronts, offices and occupied spaces.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Start with the online form.',
    },
  ],
};
