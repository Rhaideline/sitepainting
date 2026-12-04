import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * BILLERICA, MA.
 *
 * Sources: town of Billerica site (billerica.gov: nine sections / neighborhoods,
 * trolley-suburb and Nutting Lake cottage history, post-war growth); Wikipedia
 * Billerica and North Billerica entries (villages, Billerica Mills Historic
 * District, Manning Manse 1696, Boston & Lowell Railroad in the 1840s);
 * EPA RRP page opened 2026 (epa.gov/lead/renovation-repair-and-painting-program).
 * The town bylaw PDFs and mass.gov were unreachable, so no town or state permit
 * rule is stated as fact.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'EPA says anyone paid to do work that disturbs paint in housing built before 1978 must be certified in lead-safe work practices, and that this includes sole proprietorships.',
    'Certified firms must have their employees trained in lead-safe work practices, either as a certified renovator or on the job under one.',
    'The rule generally does not cover a homeowner working on their own pre-1978 home, but it does cover rental housing, a childcare business run in the home and houses flipped for profit.',
    'The page lists Massachusetts among the states EPA has authorized to run their own RRP program, so confirm the state’s current requirements for your job.',
  ],
};

export const billericaProfile: CityProfile = {
  slug: 'billerica',
  county: 'Middlesex County',
  zips: ['01821', '01862 (North Billerica)', '01866 (Pinehurst)'],
  areas: [
    'Billerica Center',
    'North Billerica',
    'East Billerica',
    'West Billerica',
    'South Billerica',
    'Pinehurst',
    'Nutting Lake',
    'River Pines',
    'Riverdale',
  ],
  housing:
    'Billerica grew as a trolley-car suburb with summer cottages around Nutting Lake, then expanded heavily after World War II. The result is mostly ranches, capes, colonials and split-levels from roughly the 1950s through the 1980s, mixed with older mill-village houses in North Billerica and a handful of very early homes, such as the Manning Manse of 1696. Small lake cottages that were winterized over the decades sit alongside larger colonials.',
  ground:
    'The town sits along the Concord and Shawsheen river valleys, with Nutting Lake and low, damp ground in several sections. Lakeside and riverside lots see more humidity, shade and moss on north faces; hillside and subdivision lots are more exposed to wind and sun. Winters bring full freeze-thaw cycles, which is hard on caulk joints, trim ends and any siding that holds moisture.',
  landmarks: [
    'Nutting Lake',
    'Billerica Mills Historic District (North Billerica)',
    'Manning Manse (1696), North Billerica',
    'North Billerica commuter rail station (Lowell Line)',
    'Concord River',
    'Shawsheen River',
  ],
  roads: ['Route 3', 'Route 3A (Boston Road)', 'Route 129', 'Treble Cove Road', 'Concord Road'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'billerica/interior-painting',
  title: 'Interior Painting in Billerica, MA: Ranches to Cottages',
  description:
    'Interior painting for Billerica homes: 1950s–80s ranches, capes and split-levels, plaster and drywall repair, trim and lead-safe prep in older houses.',
  h1: 'Interior Painting for Billerica Homes',
  lede:
    'Room-by-room painting shaped by what Billerica houses are actually made of: post-war capes, split-levels, mill-village homes and winterized lake cottages.',
  intro: [
    'Billerica’s housing did not arrive all at once. The town began as farmland and mill villages, became a trolley-car suburb, filled with summer cottages around Nutting Lake, and then grew fast after World War II. Walk through nine different sections of town and you meet very different walls: horsehair plaster in a North Billerica mill house, thin paneling in a former cottage, drywall in a 1970s colonial.',
    'That mix is why an interior paint job here starts with an inspection rather than a color chart. What the wall is made of, how old the trim finish is and whether the house predates 1978 decide the prep, the primer and the order of work. This page walks through those decisions for the kinds of homes common in Billerica, so you can judge any estimate you receive.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'What Is Behind the Paint in Billerica’s Housing Eras',
      intro: 'Four common wall situations, each needing its own repair and primer logic.',
      items: [
        {
          title: 'Mill-village plaster in North Billerica',
          text: 'Older houses near the mill district often have plaster on lath. Hairline cracks and patched ceilings are normal, and the surface takes a different primer than drywall. Plaster should be repaired and bonded, not just skimmed over with paint.',
        },
        {
          title: 'Taped drywall in 1960s–80s ranches and colonials',
          text: 'Most subdivision homes have drywall with visible tape seams, nail pops and textured ceilings. Seams that were never fully feathered show up under glossy paint, so the finish sheen matters as much as the color.',
        },
        {
          title: 'Paneled dens and knotty-pine rooms',
          text: 'Mid-century basements and family rooms around town often have wood paneling. It can be primed and painted, but the grooves, the sheen of the old finish and the knots that bleed through all need handling first.',
        },
        {
          title: 'Winterized cottage walls',
          text: 'Former Nutting Lake cottages were built for summer and later insulated and finished. Expect mixed materials, uneven walls and past moisture stains that must be fully dry and sealed before they are painted over.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work Rules for Pre-1978 Billerica Houses',
      intro:
        'A large share of Billerica was built before 1978, so the federal lead rule is not a technicality here. This is what the EPA page says, and what it means when you hire.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'How One Billerica Room Gets Painted, in Order',
      intro: 'The sequence below is how a careful crew works a single room, and the order you should expect.',
      steps: [
        {
          title: 'Walk the room and test the problem spots',
          desc: 'Look for stains, peeling, soft plaster and moisture. A stain from an old roof leak gets sealed; an active one gets reported to you before anything is painted.',
        },
        {
          title: 'Protect floors and furniture',
          desc: 'Furniture moved to the center and covered, floors taped and covered with drop cloths, outlets and fixtures masked. In an older home the protection is heavier and cleanup is more thorough.',
        },
        {
          title: 'Repair, sand and prime',
          desc: 'Cracks cut out and filled, nail pops reset, rough patches sanded flush and spot-primed so the patch does not flash through the finish coat.',
        },
        {
          title: 'Cut in and roll the ceiling first',
          desc: 'Ceilings go first so drips fall on surfaces that are still to be painted, then walls, then trim last.',
        },
        {
          title: 'Trim, doors and closets',
          desc: 'Baseboards, casings and doors take a harder, more washable finish. Closets are easy to skip and show on the day you move things back.',
        },
        {
          title: 'Walk-through and touch-up',
          desc: 'Look at each wall in raking daylight, not just under the ceiling light, and mark anything you want corrected before the room is put back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching Finish to Room in a Billerica Split-Level or Cape',
      intro: 'Sheen is a repair decision as well as a style one.',
      columns: ['Room', 'Typical finish', 'Why it fits'],
      rows: [
        ['Living room and bedrooms', 'Matte or eggshell', 'Hides wall imperfections and taped seams in older drywall.'],
        ['Kitchen and baths', 'Satin or semi-gloss', 'Wipes clean and tolerates steam; needs smooth prep because it shows flaws.'],
        ['Trim and doors', 'Semi-gloss or satin enamel', 'Stands up to hands and cleaning; leave dry time between coats.'],
        ['Finished basement', 'Moisture-tolerant primer plus satin', 'Basements near river and lake ground can hold humidity; the wall must be dry first.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Split-Levels, Open Stairwells and Ceiling Heights',
      paragraphs: [
        'Split-levels and raised ranches, common across Billerica’s subdivisions, hide most of their painting difficulty in the stairwell. Walls running past two half-flights need scaffolding or a proper ladder setup, and the ceiling over the entry can be ten feet or more from the lowest step. Ask whether the estimate includes the stairwell and who sets up the equipment.',
        'Capes have the opposite problem: slanted knee walls, dormer returns and small rooms with a lot of trim per square foot. These take more cutting-in time than their size suggests, so compare the scope in each estimate, not just the total.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Before You Hire a Painter for Your Billerica House',
      items: [
        'Was my house built before 1978, and how will the crew handle lead-safe prep if so?',
        'What exactly is included on trim, doors, closets and ceilings?',
        'How will you repair the cracks, nail pops and old patches I can see?',
        'Which primer goes on stained, paneled or bare plaster surfaces?',
        'Who moves furniture, and how are floors protected?',
        'What happens if you find a moisture problem behind the paint?',
        'How many coats are planned on the wall color I am choosing?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Billerica house need lead-safe painting practices?',
      a: 'If the house was built before 1978, work that disturbs painted surfaces for pay falls under the EPA lead-safe rule, and Massachusetts runs its own authorized program. Many Billerica ranches, capes and mill-village houses are old enough to qualify, so ask any painter how they handle it.',
    },
    {
      q: 'Can paneling in my family room be painted over?',
      a: 'Usually yes. The paneling needs cleaning, a bonding primer and often filling of the grooves if you want a smoother look. Some people prefer to leave the grooves visible; either is a valid choice, and it should be decided before work begins.',
    },
    {
      q: 'Why are there cracks in my plaster ceiling again after painting?',
      a: 'Cracks that return are usually movement cracks, not paint failures. Cutting them out, taping and filling them properly reduces the chance, but old plaster on lath can keep moving with the seasons.',
    },
    {
      q: 'Should I paint a former lake cottage room differently from a regular room?',
      a: 'Check for moisture first. Cottages that were built for summer use can have damp walls or past leaks, and paint over a damp surface fails. Once dry and sealed, the room is painted like any other.',
    },
    {
      q: 'Is it better to paint the whole first floor at once?',
      a: 'Often yes in open layouts, because walls flow from room to room and a patchwork of colors or sheens shows at the joins. Painting a connected area together also saves setup time compared to doing each room separately.',
    },
  ],
  links: [
    {
      label: 'Cabinet refinishing in Billerica',
      href: '/billerica/cabinet-refinishing',
      note: 'Kitchen walls and cabinets are best planned together so colors work.',
    },
    {
      label: 'Exterior painting in Billerica',
      href: '/billerica/exterior-painting',
      note: 'When the outside is due too, schedule both with one estimate request.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide to what pre-1978 paint means for a renovation.',
    },
    {
      label: 'Interior painting in Natick',
      href: '/natick/interior-painting',
      note: 'A look at how older housing there shapes the prep work.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your rooms and get started.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'billerica/exterior-painting',
  title: 'Exterior Painting in Billerica MA: Lake, River & Frost',
  description:
    'Exterior house painting in Billerica, MA: siding prep for river and lake humidity, freeze-thaw caulking, shaded north walls and the best seasons to paint.',
  h1: 'Exterior House Painting in Billerica, Massachusetts',
  lede:
    'A paint job planned around Billerica’s river-valley dampness, lakeside shade, winter freeze-thaw and the siding your house really has.',
  intro: [
    'Exterior paint fails for reasons that depend on where the house stands. In Billerica those reasons are specific: the Concord and Shawsheen river valleys and Nutting Lake keep humidity high in some sections, wooded subdivision lots hold shade on the north side, and every winter runs the full cycle of freezing and thawing that opens joints and lifts coatings.',
    'A good exterior estimate therefore starts with a walk around the house, not a measurement of square footage. This page covers what to look at on a Billerica home, which siding types are common here, and how to time the work so the paint actually cures.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Calendar for Painting Outside in Billerica',
      intro: 'Paint needs dry surfaces and moderate temperatures to bond, which narrows the window.',
      items: [
        {
          title: 'April to May: inspect and book',
          text: 'The thaw shows what winter did: open caulk lines, peeling at trim ends, dark mildew on shaded walls. Wood must dry fully before painting, so early spring is a good time to plan rather than to paint.',
        },
        {
          title: 'June to mid-September: the main window',
          text: 'Warm, dry stretches let primer and finish coats cure properly. Morning dew still matters near the river and lake, so painting usually starts after surfaces have dried.',
        },
        {
          title: 'Late September to October: second window',
          text: 'Cooler nights shorten the day. Labels list a minimum application temperature, and coatings applied just before a cold night can fail early.',
        },
        {
          title: 'November to March: repairs only',
          text: 'Cold and damp work against paint. Winter is better used for carpentry, estimating and ordering materials than for painting the outside.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on Billerica Houses',
      items: [
        {
          title: 'North and shaded walls near trees and water',
          text: 'Walls that rarely see sun grow mildew and stay damp. They need washing, a mildew-resistant treatment and a good look at whether trees or gutters are feeding the problem.',
        },
        {
          title: 'Window and door trim ends',
          text: 'End grain absorbs water, and the caulk line next to it opens each winter. Peeling here usually points to a gap, not to bad paint.',
        },
        {
          title: 'Fascia and gutter lines',
          text: 'Overflowing or clogged gutters keep fascia boards wet and push rot into the roofline. Fix the water path before painting the board.',
        },
        {
          title: 'Decks, rails and steps',
          text: 'Horizontal surfaces take sun, ice melt and standing water. Stains or coatings there need a different product from the house siding.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Across Billerica and How Each Takes Paint',
      columns: ['Siding', 'Where it turns up', 'Prep and finish notes'],
      rows: [
        ['Wood clapboard and shingles', 'Older village houses, capes, lake cottages', 'Scrape loose paint, spot-prime bare wood, caulk joints; most likely to need carpentry first.'],
        ['Aluminum siding', 'Post-war ranches and capes that were resided', 'Wash chalking off thoroughly; a bonding primer helps the finish stay put.'],
        ['Vinyl siding', 'Many 1980s onward homes', 'Usually left alone; if painted, color choice matters because dark shades can warp it.'],
        ['T1-11 and plywood panels', 'Some mid-century garages and additions', 'Absorbent and prone to edge swelling; seal cut edges and caulk seams.'],
        ['Brick or block foundation', 'Many split-levels and ranches', 'Masonry paint over clean, dry surfaces; efflorescence must be treated before coating.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Billerica Exterior',
      steps: [
        {
          title: 'Wash away dirt and mildew',
          desc: 'Low-pressure washing plus a cleaner. High pressure can force water behind clapboards and gouge softwood.',
        },
        {
          title: 'Scrape and sand failing paint',
          desc: 'Remove everything that is loose until the edges feather. If the house predates 1978, this step has lead-safe rules attached.',
        },
        {
          title: 'Repair rotted wood and gaps',
          desc: 'Replace soft boards, fill, then caulk gaps with a flexible exterior sealant so winter movement does not reopen them.',
        },
        {
          title: 'Prime bare and patched areas',
          desc: 'Raw wood and filler absorb differently from old paint; primer evens that out so the finish coat looks consistent.',
        },
        {
          title: 'Two finish coats and trim',
          desc: 'Body first, then trim, doors and shutters, with attention to the dry time between coats.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Mill Houses, Post-War Capes and Newer Colonials: Different Exterior Problems',
      paragraphs: [
        'Around North Billerica and the older village sections, expect wood siding with many layers of old paint. The usual issue is thick buildup that cracks along the grain, and the job is mostly scraping and carpentry. Houses in the Billerica Mills Historic District or any other local historic area are worth checking with the town before changing colors or materials.',
        'The big block of post-war capes, ranches and split-levels often has a patchwork of aluminum, vinyl and old wood on additions. Each needs its own prep, which is why two quotes for the same house can differ so much. Newer colonials are usually simpler: vinyl or fiber cement with painted trim, where the trim is the real work.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Around List Before You Accept an Exterior Estimate',
      items: [
        'Does the estimate say how much wood repair is included, and what happens when more is found?',
        'Which walls get washed, scraped, primed and recoated, and which are only touched up?',
        'How will the shaded north side be treated for mildew?',
        'What caulk is planned at trim, corners and windows?',
        'Is the house older than 1978, and how will paint chips be contained?',
        'How are plantings, decks and cars protected?',
        'What conditions would stop work, such as rain or cold nights?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best month to paint a house exterior in Billerica?',
      a: 'Most exterior work happens from late spring through early fall, when days are dry and nights are not cold. Wood needs to be fully dry, and dew near the Concord River or Nutting Lake can delay the start of the day.',
    },
    {
      q: 'Why does paint peel on the north side of my house?',
      a: 'North walls stay damp and grow mildew, so paint there gets less chance to cure and bond. Peeling can also come from moisture getting behind siding. Fix the moisture source, wash thoroughly and prime before repainting.',
    },
    {
      q: 'Can aluminum siding on my ranch be painted?',
      a: 'Yes, once it is washed free of chalk and primed with a product meant for metal. The finish usually lasts if prep is done properly, but it is only as good as the cleaning step.',
    },
    {
      q: 'Is pressure washing safe before painting?',
      a: 'Low pressure is. High pressure can drive water into walls and damage wood and old caulk. The goal is clean, dry surfaces, not stripped ones.',
    },
    {
      q: 'Do I need approval to repaint a house near a historic district in Billerica?',
      a: 'Billerica has a local historic district around the old mills in North Billerica. If your house is inside it, check with the town before changing colors or materials. Outside such districts, it is a decision for the owner.',
    },
  ],
  links: [
    {
      label: 'Billerica interior painting',
      href: '/billerica/interior-painting',
      note: 'Painting inside and out in one season keeps colors coordinated.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Product types and what freeze-thaw does to them.',
    },
    {
      label: 'Exterior painting in Sudbury',
      href: '/sudbury/exterior-painting',
      note: 'A nearby town with different tree cover and housing.',
    },
    {
      label: 'Billerica painting overview',
      href: '/billerica',
      note: 'All four services in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'billerica/cabinet-refinishing',
  title: 'Cabinet Refinishing in Billerica, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing for Billerica homes: oak and maple boxes from the 1970s–90s, small cape kitchens, finishes and when replacing makes sense.',
  h1: 'Kitchen Cabinet Refinishing in Billerica',
  lede:
    'Honest guidance on whether your Billerica kitchen cabinets should be refinished, and how the work is done when they should.',
  intro: [
    'Many Billerica kitchens were built between the 1950s and the 1980s and have been lived in since. The cabinets are often solid wood or plywood boxes in good shape, finished in an oak or honey-maple look that now reads as dated. That is the best case for refinishing: the structure is sound and only the surface is tired.',
    'A refinish keeps your layout and your cabinet boxes, and changes the color and finish. A replacement changes everything and often means new countertops and flooring. This page helps you decide which fits your kitchen and what a proper refinish involves, since the shortcuts show up within a year.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Billerica Kitchen Decision Table',
      intro: 'The right answer depends on the condition of the boxes and what you dislike about the room.',
      columns: ['Option', 'Good fit when', 'Watch out for'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes and doors are solid, the layout works, and you mainly want a new look.', 'Doors with deep scratches, water damage or loose joints need repair first.'],
        ['Reface (new doors and veneer)', 'You want a different door style but keep the boxes.', 'Costs more than refinishing and still leaves the old layout.'],
        ['Replace', 'Boxes are water-damaged, sagging, or the layout does not work for how you cook.', 'Involves countertops, plumbing and flooring, and a longer kitchen outage.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Cabinets in Billerica’s Capes, Ranches and Split-Levels',
      paragraphs: [
        'Post-war capes and ranches in town often have compact galley or L-shaped kitchens with plenty of cabinet doors in a small footprint. That means a lot of surface area to prepare, and a lot of edges where a cheap finish will chip first. Doors in these kitchens are usually flat or simple raised-panel, which paint well.',
        'Split-level and colonial kitchens from the 1970s to the 1990s tend to have larger runs of oak, with open grain that shows through paint unless it is filled. Whether to fill the grain for a smooth modern look or leave it for texture is one of the first decisions to make.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Lasting Cabinet Finish Involves, Door by Door',
      steps: [
        {
          title: 'Label and remove doors, drawers and hardware',
          desc: 'Every piece is numbered so it returns to its own opening, and hinges and pulls are removed rather than painted around.',
        },
        {
          title: 'Degrease heavily',
          desc: 'Kitchen cabinets hold years of cooking film near the stove. Paint will not bond to it, so cleaning comes before any sanding.',
        },
        {
          title: 'Sand, fill and repair',
          desc: 'Scuff the old finish, fill dents and open grain if wanted, and repair chipped corners and old hardware holes.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'Old varnish and laminate need a primer made for slick surfaces, not wall primer.',
        },
        {
          title: 'Apply durable finish coats',
          desc: 'Thin coats with light sanding between, using a cabinet-grade enamel that cures hard. Doors are best finished off the box, lying flat.',
        },
        {
          title: 'Rehang, adjust and protect',
          desc: 'Hardware is reinstalled and doors adjusted. Ask how long the finish needs before heavy use, since it keeps hardening after it feels dry.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinet Problems Worth Fixing Before Any Paint',
      items: [
        {
          title: 'Swollen or soft cabinet bottoms under the sink',
          text: 'Leaks leave swollen particleboard that paint cannot save. Repair the leak and replace the damaged piece first.',
        },
        {
          title: 'Doors that no longer close flat',
          text: 'Warped doors or worn hinge screw holes should be corrected before finishing, or they rub the new paint off.',
        },
        {
          title: 'Peeling thermofoil or laminate',
          text: 'If the surface is lifting, a refinish usually will not hold. It may point toward replacing doors.',
        },
        {
          title: 'Old hardware holes in the wrong places',
          text: 'Switching to bigger or smaller pulls leaves visible holes. They can be filled, but plan it up front.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Ask These Before Handing Over Your Kitchen',
      items: [
        'Are the cabinets being sprayed or brushed, and where does the work happen?',
        'What primer and finish are used, and how do they handle grease and moisture?',
        'How long will the kitchen be out of use, and which parts stay usable?',
        'Will you fill the grain on my oak doors, or leave it showing?',
        'Is the inside of the boxes included, or only the fronts?',
        'How do you protect countertops, appliances and floors?',
        'What happens with doors that need repair, and who decides?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Around Your Year',
      items: [
        {
          title: 'Summer kitchen refinish',
          text: 'Open windows help curing and ventilation, but high humidity near river and lake sections can slow drying.',
        },
        {
          title: 'Fall, ahead of the holidays',
          text: 'Good time to get it done before holiday cooking and gatherings.',
        },
        {
          title: 'Closed-house winter work',
          text: 'Closed houses make ventilation harder; ask how fumes and dust are managed.',
        },
        {
          title: 'Spring kitchen refresh',
          text: 'A natural moment to refresh the room while you are already planning exterior work.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Are my 1980s oak cabinets worth refinishing?',
      a: 'Often yes. Solid oak boxes are sturdy and the layout usually works. The open grain can show through paint, so decide whether to fill it. If the boxes are water-damaged, replacement may be wiser.',
    },
    {
      q: 'How long should a refinished cabinet finish last in a busy kitchen?',
      a: 'It depends on prep and product more than on the brand name. A deep clean, proper primer and a hard cabinet enamel last far longer than a quick coat. No finish is immune to hard use, so ask about care.',
    },
    {
      q: 'Can dark oak kitchen cabinets in an older Billerica house be painted a light color?',
      a: 'Yes, with the right primer, which blocks tannin bleed from oak and maple. Expect to see some wood grain unless it is filled.',
    },
    {
      q: 'Should I refinish cabinets if I plan to sell my Billerica house?',
      a: 'A fresh, neutral finish can help a dated kitchen show better. Whether it makes financial sense depends on your market and timeline, so compare it against the other work on your list.',
    },
    {
      q: 'Do I have to move out while cabinets are refinished?',
      a: 'Usually not. The kitchen is limited for a time, and fumes and dust are managed with ventilation and masking. Ask for the schedule so you can plan meals around it.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Billerica',
      href: '/billerica/interior-painting',
      note: 'Walls and trim around the kitchen can be painted in the same visit.',
    },
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer discussion of costs and trade-offs.',
    },
    {
      label: 'Cabinet refinishing in Framingham',
      href: '/framingham/cabinet-refinishing',
      note: 'Another large town with similar mid-century kitchens.',
    },
    {
      label: 'Free estimate request',
      href: '/contact',
      note: 'Send photos and room details through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'billerica/commercial-painting',
  title: 'Commercial Painting in Billerica, MA for Local Businesses',
  description:
    'Commercial painting in Billerica, MA: offices, retail, industrial and multi-tenant buildings, with scheduling around operations and clear scopes.',
  h1: 'Commercial Painting in Billerica, MA',
  lede:
    'Painting for offices, shops, light-industrial spaces and multi-tenant buildings, planned so your business keeps running.',
  intro: [
    'Billerica is a working town. Mill buildings in North Billerica, commercial strips along Route 3A and Boston Road, offices near Route 3 and industrial space scattered around the town all need paint, and none of them can simply close. A commercial paint job here is a scheduling problem as much as a coating problem.',
    'This page sets out how that work is typically organized: what to settle in the scope, how to choose between after-hours and phased work, and what differs between an office, a retail unit and a warehouse.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Commercial Paint Job Around a Running Business',
      intro: 'The order of decisions that keeps disruption low.',
      steps: [
        {
          title: 'Walk the site with whoever runs it',
          desc: 'Understand opening hours, deliveries, customer paths and areas that cannot be shut down.',
        },
        {
          title: 'Define the scope area by area',
          desc: 'Spell out walls, ceilings, trim, doors, exterior and any specialty surfaces so quotes can be compared fairly.',
        },
        {
          title: 'Choose the work window',
          desc: 'Nights, weekends, or a phased plan that closes one section at a time.',
        },
        {
          title: 'Protect inventory, equipment and finishes',
          desc: 'Cover or move stock and machines, mask signage and fixtures, and control dust and odor.',
        },
        {
          title: 'Paint in sections and sign off each',
          desc: 'Each section is walked and accepted before the next is started, so problems are caught early.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Office, Retail and Industrial Space: What Changes in the Paint Plan',
      columns: ['Space', 'Main concern', 'Typical approach'],
      rows: [
        ['Office suite', 'Staff and clients in the space', 'After-hours or weekend work; low-odor products; furniture moved and returned.'],
        ['Retail unit', 'Customer experience and opening day', 'Short phased closures; clean lines at displays and signage.'],
        ['Warehouse or light industrial', 'Large surfaces, dust, equipment', 'Lifts or scaffolding; floor and wall coatings suited to wear.'],
        ['Multi-tenant building', 'Several occupants, shared areas', 'Coordinate with property manager; schedule common areas separately.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Mill Buildings, Strip Centers and Office Parks: Billerica’s Commercial Mix',
      paragraphs: [
        'North Billerica grew around its mills, and the Billerica Mills Historic District sits in the village. Older brick and wood industrial buildings there often need masonry cleaning, careful priming and different coatings than a modern tilt-up shed. If a building is in a local historic area, check with the town before changing exterior colors or materials.',
        'Along Route 3A and Boston Road, strip centers and stand-alone commercial units share a common problem: sun-faded signage bands, weathered trim and parking-lot grime on lower walls. These benefit from a refresh that keeps the property looking cared for without long closures.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Commercial Paint Failures in Eastern Massachusetts',
      items: [
        {
          title: 'Scuffed corridors and entry walls',
          text: 'High-traffic walls need a washable, scrub-resistant finish rather than a residential matte.',
        },
        {
          title: 'Peeling exterior trim and fascia',
          text: 'Winter freeze-thaw opens joints and lifts coatings, especially on south and west faces.',
        },
        {
          title: 'Rust bleed on metal doors and rails',
          text: 'Rust must be removed and metal primed, or it comes back through the new coat.',
        },
        {
          title: 'Stained ceiling tiles and roof-leak marks',
          text: 'Leaks have to be fixed first, then stained surfaces sealed so marks do not return.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Windows for Business Exteriors and Interiors',
      items: [
        {
          title: 'Spring storefront check',
          text: 'Exterior inspection after winter, and a good time to book summer work.',
        },
        {
          title: 'Dry months for Billerica building exteriors',
          text: 'Prime exterior season; interior work is possible any time of year.',
        },
        {
          title: 'Late fall interiors before year-end',
          text: 'Interior projects fit well before year-end, when many businesses want fresh space.',
        },
        {
          title: 'Winter inside the building',
          text: 'Interior work continues; schedule around snow, deliveries and heating.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Protecting Customers, Staff and Stock While the Work Goes On',
      paragraphs: [
        'Occupied-space painting depends on small practical details. Walkways and entries should stay clear and clearly marked, wet-paint signs placed where people actually walk, and ladders and cords kept out of customer routes. Dust and odor need a plan: sealed doorways, fans, and low-odor products near food, healthcare or office areas.',
        'Inventory, files and electronics should be moved, covered or taped off before the first can is opened. Agree in advance who is responsible for moving what, and confirm that access to alarm panels, loading docks and shared areas is arranged. Written answers to these points prevent most mid-job disputes.',
        'For multi-day jobs, ask for a short daily plan: which area is closed, when it reopens and who on site is your contact. A one-line message at the end of each day keeps managers, tenants and staff informed and lets you catch a problem while the crew is still on the property.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Put in Writing for a Billerica Commercial Quote',
      items: [
        'The exact areas and surfaces included, floor by floor.',
        'Working hours, and who gives access outside business hours.',
        'How customers and staff will be kept clear of the work area.',
        'Product type, finish and coat count for each surface.',
        'How furniture, stock and equipment will be moved or protected.',
        'What counts as extra work and how it is approved.',
        'Who coordinates with the landlord or property manager.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Billerica business stay open during painting?',
      a: 'Often yes, with phased sections or after-hours work. It depends on the space, the odor tolerance of your customers and how much equipment must be moved. A walk-through settles it.',
    },
    {
      q: 'Is low-odor paint good enough for an office?',
      a: 'It is usually the right choice for occupied offices, but the finish still needs to match the use. Ask which product is planned and how the space is ventilated.',
    },
    {
      q: 'Who handles painting in a multi-tenant building?',
      a: 'Common areas are typically coordinated through the property manager, while each tenant handles their own suite according to the lease. Check your lease before hiring anyone.',
    },
    {
      q: 'How do I compare commercial quotes fairly?',
      a: 'Ask each bidder to price the same written scope, including prep, coats, working hours and protection. Differences in prep are the usual reason prices vary.',
    },
    {
      q: 'Does an old mill building need a special coating?',
      a: 'Brick and older wood often need masonry-appropriate products and careful prep. A modern metal building uses different primers. The surface, not the age alone, decides the product.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A broader guide to planning and scoping.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'Another commercial hub with office and industrial buildings.',
    },
    {
      label: 'Exterior painting in Billerica',
      href: '/billerica/exterior-painting',
      note: 'For storefront and building exteriors.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your space through the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const billericaHub: LocalPage = {
  key: 'billerica',
  title: 'Painting Contractor in Billerica, MA: Four Services',
  description:
    'Interior, exterior, cabinet and commercial painting in Billerica, MA, shaped by its villages, lake and river ground, and mix of post-war housing.',
  h1: 'Painting in Billerica, Massachusetts',
  lede:
    'How painting works in a town of mill villages, lake cottages and post-war subdivisions, and where to start for your property.',
  intro: [
    'Billerica is one of the larger towns north of Boston, and it is a patchwork. The town recognizes sections including Billerica Center, North Billerica, East Billerica, West Billerica, Pinehurst and Nutting Lake, each with its own feel. Mill-village houses, summer cottages that became year-round homes and post-war ranches, capes and split-levels all sit within a short drive of each other.',
    'That variety means no single paint plan fits the town. A shaded cottage near the water, a 1960s ranch with aluminum siding and a brick commercial unit near Route 3A each call for different prep. Below is a guide to where Mass Painters Pro’s four services apply, with a link to the page for each.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built in Layers: Why Billerica Houses Paint Differently',
      paragraphs: [
        'Billerica grew in stages. Early farms and mill settlements came first, with the Manning Manse of 1696 in North Billerica among the oldest houses. The Boston and Lowell Railroad came through in the 1840s, the trolley era brought cottages around Nutting Lake, and after World War II the town grew quickly.',
        'Each layer left its own materials: old plaster and clapboard, thin cottage walls, taped drywall and aluminum or vinyl siding. Knowing which layer your property belongs to is the fastest way to understand what a paint job there will involve.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Services, Matched to Billerica Properties',
      items: [
        {
          title: 'Inside the house',
          text: 'Plaster, drywall, paneling and trim in homes from several eras, with lead-safe prep where the house predates 1978. See interior painting in Billerica.',
        },
        {
          title: 'Outside the house',
          text: 'Siding prep and caulking for river-valley humidity, shaded walls and freeze-thaw winters. See exterior painting in Billerica.',
        },
        {
          title: 'Cabinets in your kitchen',
          text: 'Refinishing for sound oak and maple boxes in the town’s many 1960s–90s kitchens. See cabinet refinishing in Billerica.',
        },
        {
          title: 'Businesses and buildings',
          text: 'Offices, retail units, industrial space and mill buildings, scheduled around operations. See commercial painting in Billerica.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Quick Self-Check Before You Request an Estimate',
      items: [
        'Do you know roughly when the house was built, and is it before 1978?',
        'What is the siding: wood, aluminum, vinyl or masonry?',
        'Which walls stay damp or shaded near trees, the river or the lake?',
        'Are there stains, cracks or peeling you can photograph?',
        'Do you want the kitchen cabinets included?',
        'Is the property inside a local historic area that needs town review?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month for Each Kind of Job in Billerica',
      items: [
        {
          title: 'Spring walk-around',
          text: 'Inspect what winter did to the exterior and book work for the dry months.',
        },
        {
          title: 'Summer exterior season',
          text: 'Best for exterior painting; interiors are possible any time.',
        },
        {
          title: 'Fall second window',
          text: 'A second exterior window until nights turn cold, and a good time for kitchens.',
        },
        {
          title: 'Winter indoor projects',
          text: 'Interior rooms, cabinets and commercial spaces keep going when the outside cannot be painted.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Getting From Photos to a Plan for Your Billerica Property',
      steps: [
        {
          title: 'Send the basics through the form',
          desc: 'Address, house age, what you want painted and a few photos is enough to start.',
        },
        {
          title: 'Walk the property',
          desc: 'A site visit is where moisture, rot, lead concerns and access get settled.',
        },
        {
          title: 'Review a written scope',
          desc: 'Surfaces, prep, coats and exclusions should be spelled out so you can compare options.',
        },
        {
          title: 'Choose colors and a window',
          desc: 'Sample on the actual wall in the actual light, and pick a time that suits the weather and your household.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lakeside, Riverside and Hilltop Lots Weather Differently',
      paragraphs: [
        'Billerica sits along the Concord and Shawsheen river valleys and around Nutting Lake. Homes close to the water or under heavy tree cover stay damp and shaded, and mildew shows up early on north faces. Hilltop and open subdivision lots see more sun and wind, so their paint tends to chalk and fade instead.',
        'That difference changes the estimate. A shaded cottage needs washing, mildew treatment and close attention to caulk, while a sunny ranch may mostly need scraping and a durable finish coat. Mention where the house sits when you send your request, and note any walls that never dry out.',
        'Commercial buildings along Route 3A, Boston Road and near Route 3 face a different set of limits: traffic grime, signage and tenants who cannot close. The same walk-through logic applies, adapted to a working property.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead, History and Local Review in a Town With Old Houses',
      paragraphs: [
        'Many Billerica homes are old enough that lead-safe work practices matter, and the EPA’s RRP rule applies to paid work on housing built before 1978. Parts of North Billerica are also within a historic district around the old mills, so check with the town before changing exteriors there.',
        'Outside those areas the decisions are yours. The aim of each service page is to help you ask the right questions, whatever company you hire.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What parts of Billerica do you serve?',
      a: 'Mass Painters Pro serves Massachusetts, including Billerica Center, North Billerica, East Billerica, West Billerica, Pinehurst, Nutting Lake and the other sections of town. Use the online form to tell us where your property is.',
    },
    {
      q: 'Which service should I start with if I want to refresh my whole house?',
      a: 'Exterior work depends on the weather, so many owners book that first and plan interior rooms and cabinets for the cooler months. The order is flexible.',
    },
    {
      q: 'How do I request an estimate for a Billerica property?',
      a: 'Use the free estimate form on the site, with your address, what you want painted and photos if you have them. Everything runs through the form and the site chat.',
    },
    {
      q: 'Are painting rules different in Billerica than elsewhere in Massachusetts?',
      a: 'The main ones are the state and federal lead-safe rules for older houses and any local historic district review. Most painting needs no permit, but confirm your address with the town if it is near the mill district.',
    },
    {
      q: 'Can one estimate cover both interior and exterior work?',
      a: 'Yes. Describe all the areas in your request and the scope can be written in sections, so you can choose which to do now and which to schedule later.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Billerica',
      href: '/billerica/interior-painting',
      note: 'Rooms, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Billerica',
      href: '/billerica/exterior-painting',
      note: 'Siding, caulk and seasons.',
    },
    {
      label: 'Cabinet refinishing in Billerica',
      href: '/billerica/cabinet-refinishing',
      note: 'Refinish or replace.',
    },
    {
      label: 'Commercial painting in Billerica',
      href: '/billerica/commercial-painting',
      note: 'Offices, retail and industrial.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Start with the online form.',
    },
  ],
};

export const billericaPages: LocalPage[] = [interior, exterior, cabinets, commercial];
