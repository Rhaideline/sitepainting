import type { CityProfile, LocalPage } from './types';

/*
 * BERLIN, MA.
 *
 * Verified facts used (Wikipedia "Berlin, Massachusetts"): ZIP 01503; Worcester County;
 * about 12 miles northeast of Worcester and 29 miles west of Boston; I-495 and Route 62 run
 * through town; low hills between the Nashua and Assabet River valleys; Meeting House Common
 * at the center; settled 1665, district 1784, incorporated 1812; Town Hall built 1869-1870
 * facing the Common; 2020 population 3,158; 893 housing units at the 2000 census; former
 * farming economy (hay, grain, cattle, poultry, asparagus, hops) and a post-Civil War shoe
 * factory; neighbors Hudson, Marlborough, Bolton, Clinton, Boylston, Northborough.
 * No permit facts were verified from an official page, so `permits` is empty.
 */

export const berlinProfile: CityProfile = {
  slug: 'berlin',
  county: 'Worcester County',
  zips: ['01503'],
  areas: ['Meeting House Common (town center)'],
  housing:
    'A small, largely rural town: the 2000 census counted 893 housing units. Settlement dates to 1665 and the town was incorporated in 1812, so older farmhouses sit alongside later homes. Build year varies lot by lot, which is why the age of each house matters more than the town average.',
  ground:
    'Berlin sits in a low range of hills between the Nashua River and Assabet River valleys, at about 299 feet of elevation. Open fields and hilltop lots take wind, sun and weather directly.',
  landmarks: ['Meeting House Common', 'Berlin Town Hall (built 1869–1870)'],
  roads: ['Interstate 495', 'Route 62'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'berlin/interior-painting',
  title: 'Interior Painting in Berlin, MA: Rooms & Old Trim',
  description:
    'Interior painting for Berlin, MA homes: farmhouse plaster, trim, lead-safe prep in pre-1978 houses, and how to plan a room-by-room repaint.',
  h1: 'Interior Painting in Berlin, Massachusetts',
  lede:
    'Walls, ceilings and woodwork for Berlin homes, from settled-in farmhouses near the Common to newer houses out on the hills.',
  intro: [
    'Berlin is a small Worcester County town of about 3,158 people, and the houses show it. The town was settled in 1665 and incorporated in 1812, and the 2000 census counted only 893 housing units. With so few homes spread over roughly 13 square miles, no two interiors are quite alike: a farmhouse with a century and a half of paint on its trim can be a few miles from a house with fresh drywall and builder-grade finish.',
    'That variety is the first thing to understand about painting inside a Berlin house. The right plan depends on what is under the paint, how many coats are already there and whether the house was built before 1978. This page walks through those questions, room by room, so you know what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Age of a Berlin House From Its Walls',
      paragraphs: [
        'Start with a simple test. Knock on a wall and look at the corners. Plaster over wood lath sounds dense and sits slightly uneven; drywall sounds hollow and has tidy taped seams. Both are common in a town where farmhouses and newer builds share the same roads, and each asks for different prep. Plaster tends to hold hairline cracks that return unless they are opened, filled and bridged. Drywall tends to show nail pops, tape lines and textured patches.',
        'Woodwork tells the same story. Wide baseboards, thick door casings and painted window sash with many layers usually mean an older house, and each layer adds thickness that hides detail and makes doors stick. Flat modern trim with a thin factory finish needs a lighter touch: clean, scuff, prime where bare and recoat.',
        'Neither type is better or worse to paint. The point is to price and plan what is actually on your walls, not an average house. A good estimate describes what the painter saw in each room, and an estimate that could apply to any house in Massachusetts probably will not fit yours.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask About Lead-Safe Work in an Older Berlin Home',
      intro:
        'Homes built before 1978 may carry lead-based paint, and sanding or scraping it makes dust. Ask these before work begins.',
      items: [
        'Was the house built before 1978, and has anyone tested the painted surfaces you plan to disturb?',
        'Will the painter use wet scraping and wet sanding instead of dry sanding on old trim?',
        'How will floors and furniture be covered and sealed off from dust, and how will the room be cleaned afterward?',
        'Where does the paint debris go, and is it bagged rather than swept into the open?',
        'Are children, a pregnant family member or pets in the house, and can work be scheduled around them?',
        'Is a lead-safe certified firm required for the type of work being done, and can the contractor explain the rule?',
        'Does the plan seal a sound old surface with primer instead of stripping it when stripping is not needed?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Room Notes for Berlin Interiors',
      intro: 'Each room in a house wears paint differently. These are the patterns that come up most.',
      items: [
        {
          title: 'Berlin kitchens by the mudroom door',
          text: 'Steam, grease and mud-season traffic mean walls near the stove and the entry need washing and a washable finish. Skipping the degreasing step is the most common reason new paint peels in a kitchen.',
        },
        {
          title: 'Bathrooms with no real fan',
          text: 'Older bathrooms often vent poorly. Mildew staining on the ceiling returns through new paint unless the cause is treated, and a moisture-resistant finish helps once the fan works.',
        },
        {
          title: 'Stairwells and tall walls',
          text: 'Open stair halls in older houses need scaffolding or a long ladder system. Allow for that in the schedule; it often decides how many days the job takes.',
        },
        {
          title: 'Bedrooms under a sloped roof',
          text: 'Knee walls and angled ceilings in capes and farmhouses have more cut-in work per square foot than a square room, and water stains there point to a roof or flashing problem to fix first.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How One Room Is Prepared Before the First Coat Goes On',
      intro: 'The part you do not see is the part that decides whether the paint lasts.',
      steps: [
        {
          title: 'Clear, cover and protect',
          desc: 'Furniture moves to the center under plastic, floors are covered with proper drop cloths, and outlets and fixtures are masked or removed.',
        },
        {
          title: 'Wash the walls',
          desc: 'Dust, kitchen grease and hand-oil are cleaned off so primer can bond. On old plaster this also shows where the loose paint really is.',
        },
        {
          title: 'Repair and fill',
          desc: 'Cracks are opened and filled, nail pops are reset, dents are patched and old caulk is replaced. Plaster repairs are given time to dry fully.',
        },
        {
          title: 'Sand lightly and prime where needed',
          desc: 'Bare patches, stains and repairs are spot-primed; major color changes or glossy surfaces get a full primer coat.',
        },
        {
          title: 'Cut in, roll, and recoat',
          desc: 'Edges and trim lines are cut by hand, walls rolled in even sections, and a second coat applied after the proper dry time.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Finish for Each Surface in Your Berlin House',
      intro: 'Sheen changes how a wall looks and how it can be cleaned.',
      columns: ['Surface', 'Common sheen', 'Why it fits', 'Watch out for'],
      rows: [
        ['Living room and bedroom walls', 'Flat or matte', 'Hides small wall flaws on older, slightly wavy plaster.', 'Scuffs more easily and needs gentle cleaning.'],
        ['Kitchen and bath walls', 'Eggshell or satin', 'Wipes clean after cooking and showers.', 'Shows roller marks and patches more than flat.'],
        ['Trim, doors and casings', 'Semi-gloss', 'Hard, cleanable surface for hands and shoes.', 'Highlights every dent, so prep matters most here.'],
        ['Ceilings', 'Flat', 'Reduces glare and hides imperfections.', 'Stains show through unless sealed with stain-blocking primer.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Interior Work Around a Berlin Year',
      intro: 'Interior painting does not depend on weather the way exterior work does, but the season still matters.',
      items: [
        { title: 'Berlin in February: book now', text: 'A good time to book. Rooms are in use less for entertaining, and there is time to choose colors without a rush.' },
        { title: 'Mud season: protect the floors', text: 'Open windows help ventilation and drying, but pollen and mud track in. Plan for floor protection near entries.' },
        { title: 'Humid July: slow-drying rooms', text: 'Humid days slow drying. Run a fan or dehumidifier and allow longer between coats in damp rooms.' },
        { title: 'Heating season before the guests come', text: 'Heating season dries rooms quickly, and many owners want rooms done before guests arrive. Book early if there is a deadline.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Berlin farmhouse need special prep before interior painting?',
      a: 'Often, yes. Older plaster and many-layered trim usually need more cleaning, crack repair and priming than newer drywall. A painter who walks each room and notes what they find can describe the prep before you commit.',
    },
    {
      q: 'How do I know if the paint in my Berlin house contains lead?',
      a: 'Houses built before 1978 may have lead-based paint. A certified inspector or lab test can confirm it on specific surfaces. If you are unsure, treat old trim as if it might contain lead and ask the painter about lead-safe practices.',
    },
    {
      q: 'Can we stay in our Berlin house while the rooms are painted?',
      a: 'Yes, in most cases. Work is usually done room by room, with plastic and floor covers keeping dust out of the rest of the house. Tell the painter about children, pets or health concerns so the sequence can be planned around them.',
    },
    {
      q: 'Why is my new paint peeling in the bathroom?',
      a: 'Moisture and a poor surface are the usual causes: steam from showers, a weak fan, or paint applied over soap film or old glossy paint without priming. Fix the ventilation and prep, then use a moisture-resistant finish.',
    },
    {
      q: 'In what order do Berlin painters usually finish ceilings, trim and walls?',
      a: 'Many painters finish ceilings first, then trim, then walls, so any drips are covered last. Others do walls first and trim afterward. What matters is that each surface is cleaned, sanded and coated properly and the final lines are cut cleanly.',
    },
  ],
  links: [
    { label: 'Exterior painting in Berlin', href: '/berlin/exterior-painting', note: 'The outside of the house, planned for hilltop wind and sun.' },
    { label: 'Cabinet refinishing in Berlin', href: '/berlin/cabinet-refinishing', note: 'Often scheduled together with kitchen walls.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on what pre-1978 paint means for a repaint.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'berlin/exterior-painting',
  title: 'Exterior Painting in Berlin, MA: Hills, Wind & Frost',
  description:
    'Exterior house painting in Berlin, MA: hilltop exposure, siding types, freeze-thaw prep and the weather window that suits Central Massachusetts.',
  h1: 'Exterior House Painting in Berlin, MA',
  lede:
    'Siding, trim and doors painted for open hills, long winters and the damp that comes with a Worcester County spring.',
  intro: [
    'Berlin sits in a low range of hills between the Nashua and Assabet River valleys, and a lot of its homes stand on open lots where wind, sun and rain hit the walls with little to break them. Paint on those exposures ages faster on one side of a house than the other, and the south and west faces usually go first.',
    'This page is about the outside of the house: what Berlin’s exposure does to paint, which surfaces fail first, what prep is worth paying for and when the weather lets the work happen. It describes the work in general terms so you can judge any estimate against it.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why the Hills Around the Common Are Hard on Paint',
      paragraphs: [
        'The town sits at roughly 299 feet of elevation in a region of rolling hills. Open fields and cleared lots mean fewer trees to shade siding and fewer windbreaks. Direct sun bakes the south and west walls, breaking down the binder in the paint until it chalks. Wind-driven rain pushes water into joints, behind trim and under sill edges.',
        'The north side has the opposite problem. Shaded walls stay damp longer, so mildew and algae grow there and the paint film stays softer. A repaint plan should treat each side of the house as its own job, with its own cleaning and priming, rather than assuming the whole exterior ages evenly.',
        'Freeze-thaw cycles do the rest. Water gets into a crack or an open joint in autumn, freezes in winter and pries the paint off in spring. That is why caulking and repairing wood before painting matters more than the number of coats.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Paint Fails First on a Berlin Exterior',
      intro: 'A walk around the house in spring will show most of these.',
      items: [
        { title: 'Sills and lower sash on hilltop windows', text: 'Flat and angled surfaces hold water. Look for cracked paint and soft wood, and press with a screwdriver tip to find rot.' },
        { title: 'Bottom edges of clapboards', text: 'Splash-back from the ground and old shrubs keeps the lowest course wet. Peeling here often means moisture, not just old paint.' },
        { title: 'Corner boards and trim joints', text: 'Open joints let rain behind the paint. Failed caulk at these points is the cheapest repair to make and the most often skipped.' },
        { title: 'Doors facing the weather', text: 'A front door that takes direct afternoon sun fades and blisters sooner. Dark colors on a sunny door heat the surface and shorten the life of the finish.' },
        { title: 'Decks, railings and porch floors', text: 'Horizontal wood takes the full load of rain, snow and foot traffic and needs a product made for it.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You Will Find on Berlin Houses and How Each Is Painted',
      intro: 'Always confirm what your house actually has before picking a system.',
      columns: ['Siding', 'Typical prep', 'Main risk', 'Notes'],
      rows: [
        ['Wood clapboard', 'Scrape loose paint, sand edges, spot-prime bare wood, caulk joints', 'Moisture behind the paint', 'Paints well when repaired first; older houses may have many layers.'],
        ['Wood shingles', 'Wash, scrape, prime, and brush or spray into the texture', 'Cupping and splitting', 'More surface area than flat siding, so allow for longer work.'],
        ['Vinyl', 'Wash only; use a color rated for vinyl', 'Heat warping with very dark colors', 'Painting is possible but color choice is limited.'],
        ['Fiber cement or composite', 'Clean, prime any cut edges, repaint', 'Edge swelling if unsealed', 'Usually holds paint well once edges are sealed.'],
        ['Brick or masonry trim', 'Clean, repair mortar, use a breathable coating if painted', 'Trapped moisture', 'Painting brick is hard to undo; think before starting.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Berlin Repaint',
      steps: [
        { title: 'Walk the house and note every failure', desc: 'Each side is checked for peeling, soft wood and failed caulk before any price is set.' },
        { title: 'Wash the exterior', desc: 'Dirt, mildew and chalk are washed off at moderate pressure. Paint will not hold over a dirty film, and the wall must dry before the next step.' },
        { title: 'Scrape, sand and repair wood', desc: 'Loose paint comes off, rotten pieces are replaced, and gouges are filled. On pre-1978 houses this is done with lead-safe methods.' },
        { title: 'Prime bare spots and stained areas', desc: 'Bare wood and tannin stains get primer so the finish coat bonds and does not bleed through.' },
        { title: 'Caulk the joints that move less', desc: 'Corners, trim edges and penetrations are sealed with a flexible exterior caulk once primer is dry.' },
        { title: 'Apply two finish coats', desc: 'Two coats in suitable weather, with trim and doors finished last so they stay clean.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Exterior Paint Can Actually Be Applied in Central Massachusetts',
      intro: 'Most exterior paints need the surface and air to be above a minimum temperature and dry. Check the label of the product used.',
      items: [
        { title: 'Late May: after the thaw dries out', text: 'Surfaces are drying out after the thaw. Wait for stable temperatures and for the wood to dry fully after rain.' },
        { title: 'July and August: the main Berlin window', text: 'The main window. Avoid painting a wall in full midday sun, which dries paint too fast, and watch for afternoon thunderstorms.' },
        { title: 'September: cool, dry and steady', text: 'Often the best conditions: cooler, drier air and less humidity. Plan to finish before overnight lows get close to the minimum on the can.' },
        { title: 'December to March: plan, do not paint', text: 'Not a season for exterior coating. Use it to book, choose colors and plan repairs for spring.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire Anyone to Paint Your Berlin Exterior',
      items: [
        'Does the estimate list the prep steps for each side of the house, not just the number of coats?',
        'How will soft or rotted wood be handled: replaced, or covered with filler?',
        'What primer and finish type will be used, and is it matched to the siding?',
        'How will the plants, walkways and windows be protected?',
        'Was the house built before 1978, and how will lead-safe practices be followed?',
        'What happens if rain delays work, and how are touch-ups handled afterward?',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a Berlin house need exterior repainting?',
      a: 'There is no fixed number. It depends on the siding, the exposure and the quality of the last job. Check for chalking, peeling and open caulk every spring; those signs, not the calendar, tell you when it is time.',
    },
    {
      q: 'Can I paint my house in the fall in Berlin?',
      a: 'Often yes, and early fall can be ideal. The limit is temperature and dew: surfaces must be dry and temperatures should stay above the minimum on the paint label through the curing period.',
    },
    {
      q: 'Why does the paint peel on one side of my house only?',
      a: 'Usually moisture or sun. The sunny side bakes and chalks; the shaded side stays damp and grows mildew. Peeling on only one wall can also mean a leak, missing flashing or a gutter overflow nearby.',
    },
    {
      q: 'Must every layer of old paint come off my Berlin house first?',
      a: 'Not always. Loose and peeling paint must come off, but sound paint can be cleaned, sanded and primed. Full removal is a bigger job and is considered when many layers have cracked all over.',
    },
    {
      q: 'Should I fix rotten trim before painting?',
      a: 'Yes. Paint over rot only hides it for a short time. Replace or repair soft wood first, then prime and paint so the fix lasts.',
    },
  ],
  links: [
    { label: 'Interior painting in Berlin', href: '/berlin/interior-painting', note: 'Often planned together with exterior work.' },
    { label: 'Exterior painting in Northborough', href: '/northborough/exterior-painting', note: 'The neighboring town to the south.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'A guide to products for freeze-thaw and humidity.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Share your siding type and the sides that peel.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'berlin/cabinet-refinishing',
  title: 'Cabinet Refinishing in Berlin, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Berlin, MA: wood and painted boxes, surface prep, finishes, and when refinishing makes more sense than replacing.',
  h1: 'Kitchen Cabinet Refinishing in Berlin, MA',
  lede:
    'A practical guide for Berlin homeowners deciding whether to refinish the cabinets they have or tear them out.',
  intro: [
    'In a town where many houses were built and added to over generations, kitchens come in every condition. Some still hold original wood cabinets from a past remodel. Others were redone with laminate or thermofoil. Before deciding on a project, it helps to know whether your boxes are worth keeping.',
    'Refinishing keeps the cabinet boxes and doors you already have and changes the finish. It can transform a kitchen without moving plumbing or electrical, but only if the structure is sound. This page explains how to judge that, what the work involves and what to ask.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: What Each Choice Changes',
      intro: 'Pick based on the condition of the boxes and what bothers you about the room.',
      columns: ['Option', 'What stays', 'What changes', 'Best when'],
      rows: [
        ['Refinish', 'Boxes, doors and hardware layout', 'Color and surface finish', 'The wood is solid and the layout works for you.'],
        ['Reface', 'Boxes only', 'New doors, drawer fronts and veneer', 'Boxes are fine but the door style is dated.'],
        ['Replace', 'Nothing', 'Boxes, doors, layout possible', 'Boxes are damaged or the layout needs to change.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Is Your Kitchen Worth Refinishing? A Quick Check',
      items: [
        'Do the doors close squarely and the hinges hold screws firmly?',
        'Are the boxes solid wood or plywood, not swollen particleboard near the sink?',
        'Is the layout one you could live with for years?',
        'Are drawers sliding smoothly, or would they be replaced anyway?',
        'Is the existing finish real wood, painted wood, laminate or thermofoil?',
        'Do you need more storage that refinishing cannot give?',
      ],
    },
    {
      kind: 'prose',
      heading: 'What Kitchens in an Older Rural Town Tend to Have',
      paragraphs: [
        'Berlin was settled in 1665 and incorporated in 1812, and the 2000 census counted 893 housing units across a town of about 13 square miles. Houses of that kind often have kitchens that were modified more than once: a cabinet run from one decade, a pantry cupboard from another, an addition from a third. Those mixed kitchens are good refinishing candidates because the work can unify different doors and boxes under one color.',
        'Older painted cabinets may carry many coats and, in houses built before 1978, possibly lead-based paint. Sanding that finish dry makes dust, so ask the painter how old coatings are handled before they are disturbed. Newer builder cabinets, usually stained or painted wood on plywood boxes, need less prep but still require careful degreasing.',
        'Whatever you have, look closely around the sink and dishwasher. Swollen or crumbling material there is a sign that refinishing will not last, and replacement of those sections may be needed.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinet Refinishing Moves From Dirty Doors to a Hard Finish',
      steps: [
        { title: 'Label and remove doors and hardware', desc: 'Doors and drawer fronts are numbered so they return to the same opening, and hinges and pulls are set aside.' },
        { title: 'Degrease and clean', desc: 'Years of cooking film and hand oil are cut with a degreaser. Paint will fail over a greasy surface, so this step is not optional.' },
        { title: 'Repair and fill', desc: 'Dents, old hardware holes and open grain are filled and sanded flat so they do not show under the new coat.' },
        { title: 'Scuff and prime', desc: 'A bonding primer suited to the existing surface goes on. On wood that bleeds tannin, a stain-blocking primer is used.' },
        { title: 'Spray or brush the finish coats', desc: 'Thin coats are applied with sanding between them. A sprayed finish can be smoother, while brushed and rolled coats can work well with the right product.' },
        { title: 'Cure before reinstalling', desc: 'Doors rest flat until the finish hardens, then hardware goes back on. Newly painted surfaces are gentle to treat for the first weeks.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices and What Each Gives You',
      items: [
        { title: 'Painted cabinets in satin or semi-gloss', text: 'Clean, uniform color that hides wood grain. A hard-curing cabinet enamel resists wiping and daily contact.' },
        { title: 'Wood stain with a clear topcoat', text: 'Keeps the wood visible. It works only on real wood in good shape and is harder to recolor from dark to light.' },
        { title: 'Glaze or two-tone', text: 'Adds depth or sets the island apart from perimeter cabinets. It adds steps, so expect a longer job.' },
        { title: 'Coating over laminate or thermofoil faces', text: 'These can sometimes be coated with the right bonding primer, but peeling edges or heat damage near the oven make results less reliable.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around Life in Your Berlin Kitchen',
      items: [
        { title: 'Kitchen back by Thanksgiving', text: 'Book early if you want the kitchen back for gatherings. Finishes need cure time before heavy use.' },
        { title: 'Sticky August and slow curing', text: 'High humidity slows drying. A conditioned workspace helps a finish cure evenly.' },
        { title: 'January doors finished indoors', text: 'Doors are often finished off-site or in a heated space, because cold slows curing and makes coats less even.' },
        { title: 'Between other renovations', text: 'Refinish after countertop and flooring work, not before, so new work does not damage the new finish.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can old kitchen cabinets in a Berlin farmhouse be refinished?',
      a: 'Often yes if the boxes are solid and the doors still hang straight. Wood cabinets that have been painted many times can be cleaned, sanded and recoated, with care taken about possible lead in older coatings.',
    },
    {
      q: 'How is refinishing different from just painting cabinets with a roller?',
      a: 'Proper refinishing includes removing doors, deep cleaning, filling, priming with a bonding primer and applying a hardened cabinet finish in thin coats. A quick paint job skips those steps and tends to chip and stick.',
    },
    {
      q: 'Will refinished cabinets stay hard and not chip?',
      a: 'Durability depends on prep and the product. A well-prepped surface with a cabinet-grade enamel resists wear, but edges near handles and the dishwasher take the most abuse in any kitchen.',
    },
    {
      q: 'Can my dark Berlin oak cabinets go white?',
      a: 'Yes, with primer and enough coats. Dark stained wood may need a stain-blocking primer so tannin does not bleed through. Going from white to dark is simpler.',
    },
    {
      q: 'Is it better to replace cabinets with water damage near the sink?',
      a: 'If the material is swollen or soft, replace those pieces. Refinishing cannot restore damaged particleboard and paint will not hide it for long.',
    },
  ],
  links: [
    { label: 'Interior painting in Berlin', href: '/berlin/interior-painting', note: 'Kitchen walls and trim are often painted at the same time.' },
    { label: 'Kitchen cabinet painting vs replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the refinish-or-replace decision.' },
    { label: 'Cabinet refinishing in Northborough', href: '/northborough/cabinet-refinishing', note: 'The nearby town to the south.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Describe your cabinets and kitchen layout.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'berlin/commercial-painting',
  title: 'Commercial Painting in Berlin, MA: Occupied Spaces',
  description:
    'Commercial painting in Berlin, MA: offices, shops, farm buildings and civic spaces, with scheduling around open hours and finishes that suit the use.',
  h1: 'Commercial Painting in Berlin, Massachusetts',
  lede:
    'Painting for small businesses, offices and public buildings in a town where space is limited and doors stay open.',
  intro: [
    'Berlin is a town of about 3,158 people with a long farming past: hay, grain, cattle, poultry, asparagus and hops, plus a shoe factory after the Civil War. Its business life today is small in scale, with Interstate 495 and Route 62 passing through. For a commercial painter, that mostly means small buildings and occupied spaces.',
    'A small building cannot shut down for a week. Most commercial work here is about doing it around the people who use the space. This page explains how that is planned, what surfaces matter in different kinds of buildings and what to ask before hiring.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning a Paint Job in a Space That Cannot Close',
      steps: [
        { title: 'Walk the space during working hours', desc: 'The painter sees traffic, deliveries and noise limits as they really are, not as described in a form.' },
        { title: 'Pick zones and a sequence', desc: 'The building is divided into areas that can be closed off one at a time, so the rest keeps operating.' },
        { title: 'Choose low-odor products', desc: 'Low-VOC coatings reduce smell in offices, shops and rooms where people sit all day.' },
        { title: 'Work in off-hours where needed', desc: 'Evenings or weekends can handle the loud or smelly work, such as priming or spraying.' },
        { title: 'Cure and reopen each zone', desc: 'Each area is checked, cleaned and handed back before the next zone begins.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types a Small Town Like Berlin Has to Paint',
      items: [
        { title: 'One-room offices and professional suites', text: 'Walls and trim in light colors that hide scuffs. Door frames and corners take the most wear.' },
        { title: 'Storefronts a driver sees from Route 62', text: 'Customers see the front first, so the exterior, entry door and signage backdrop get priority.' },
        { title: 'Farm stands, barns and outbuildings', text: 'Larger surfaces, rougher wood and weather exposure call for tough exterior coatings.' },
        { title: 'Town and community halls near the Common', text: 'Town buildings, such as the Town Hall that dates to 1869–1870 facing the Meeting House Common, show how older public spaces call for careful repair of historic trim.' },
        { title: 'Shop, garage and warehouse bays', text: 'Floors, steel and block walls need coatings made for abrasion, and the schedule has to fit shipping.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Berlin Commercial Surface',
      columns: ['Surface', 'Coating type', 'Why', 'Consider'],
      rows: [
        ['Office walls', 'Washable matte or eggshell latex', 'Resists scuffs and hides flaws', 'Choose low odor for occupied rooms.'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Handles frequent contact', 'Prep rust before coating.'],
        ['Concrete or block interior walls', 'Block filler plus durable latex', 'Seals porous surface', 'Test for moisture first.'],
        ['Exterior storefront wood', 'Exterior acrylic over primer', 'Moves with temperature swings', 'Seal all joints and end grain.'],
        ['Floors in work areas', 'Epoxy or urethane floor coating', 'Resists wear and chemicals', 'Needs a properly profiled slab.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With a Contractor Before Work Starts in Your Berlin Business',
      items: [
        'Which parts of the building will be closed, and for how long at each stage?',
        'Can noisy or smelly work be done outside open hours?',
        'Are products low-odor and suitable for the room’s use?',
        'How will entrances stay safe and clean for customers and staff?',
        'Who moves furniture and equipment, and who covers it?',
        'Is there a written scope listing each surface, coat count and cleanup?',
        'What is the plan if a delivery or event changes the schedule?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Roadside Visibility Matters Along Route 62 and Near I-495',
      paragraphs: [
        'Interstate 495 and Route 62 both run through Berlin, so a business on or near those roads is seen by passing drivers who may never stop. A faded storefront or a peeling sign wall sends a message before anyone walks in. A clean exterior with a clear entry is part of how a small business is read from the car.',
        'That affects what to paint first. Weather-facing walls, the main door, trim and any painted sign background are the surfaces a customer sees, and they are also the ones that take the harshest sun and winter. Interior refreshes can wait a season; a failing exterior usually cannot, because water gets behind failed paint and leads to repairs.',
        'Plan exterior work for dry months, and tell the painter how the parking area and entrance will be used while the job is underway.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Painting Window for a Business in Central Massachusetts',
      items: [
        { title: 'April: interior refresh before summer events', text: 'Good for interior projects before summer events. Exterior work waits for dry surfaces.' },
        { title: 'June to August: storefront and barn exteriors', text: 'The main season for exterior walls, signs and outbuildings, especially for farm-related business.' },
        { title: 'October: finishing before holiday shoppers', text: 'Cooler, drier days suit exterior work, and many shops want a fresh look before the holiday season.' },
        { title: 'January: the slow-season interior window', text: 'Often the slow season for businesses, which makes it a practical time for interior repainting.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Berlin business stay open during painting?',
      a: 'Usually, yes. The work is divided into zones, with some areas closed at a time, and noisy or smelly steps can be done after hours. The plan should be settled in writing before work begins.',
    },
    {
      q: 'What kind of paint is best for a small office?',
      a: 'A washable, low-odor latex in matte or eggshell sheen suits most offices. Doors and trim usually get a harder semi-gloss. Specific products depend on the room and the surface.',
    },
    {
      q: 'How do I paint a barn or outbuilding used for business?',
      a: 'Rough wood needs scraping, repair and a primer before a durable exterior coating. Large areas often use spray application. The condition of the wood decides how much repair precedes painting.',
    },
    {
      q: 'Do commercial painters work evenings and weekends?',
      a: 'Many commercial jobs do, especially in occupied buildings. Ask whether after-hours work is part of the scope and how it affects the schedule.',
    },
    {
      q: 'What should a Berlin business look for when comparing painting bids?',
      a: 'Compare scope, not just the total: surfaces covered, prep, coat count, products, cleanup and scheduling. An estimate with fewer details may leave out the work that makes paint last.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'More on planning work in an occupied building.' },
    { label: 'Exterior painting in Berlin', href: '/berlin/exterior-painting', note: 'How weather and exposure shape outside paint jobs.' },
    { label: 'Commercial painting in Northborough', href: '/northborough/commercial-painting', note: 'The larger business district to the south.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe the building and its hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'berlin',
  title: 'Painters in Berlin, MA: Interior, Exterior & More',
  description:
    'Painting in Berlin, MA: interior, exterior, cabinet refinishing and commercial work, with notes on local homes, weather and where to start.',
  h1: 'Painting Services in Berlin, Massachusetts',
  lede:
    'A town-level guide to painting a home or business in Berlin, with links to each service and what to know first.',
  intro: [
    'Berlin is a Worcester County town of about 3,158 residents, roughly 12 miles northeast of Worcester and 29 miles west of Boston. Settled in 1665 and incorporated in 1812, it centers on the Meeting House Common, where the Town Hall built in 1869–1870 still faces the green. Interstate 495 and Route 62 run through it, and its hills lie between the Nashua and Assabet River valleys.',
    'Mass Painters Pro takes painting requests for Berlin through the online estimate form. This page gives an overview of the four services we offer, what each means for a house or building here and how to decide where to begin.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Kinds of Painting Work Berlin Owners Ask About',
      intro: 'Each has its own page with a deeper look.',
      items: [
        { title: 'Berlin rooms: walls, ceilings, woodwork', text: 'Walls, ceilings and trim in homes that range from old farmhouses to newer builds. Prep depends heavily on age.' },
        { title: 'Berlin exteriors: siding, trim, entry doors', text: 'Siding, trim and doors on open hilltop lots where wind, sun and freeze-thaw wear coatings quickly.' },
        { title: 'Kitchen cabinets: new finish, same boxes', text: 'A way to change a kitchen without removing the boxes, when the structure is sound.' },
        { title: 'Shops and offices: painting while open', text: 'Offices, storefronts and outbuildings in a small town, planned around open hours.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Quick Portrait of Berlin Before You Pick a Color',
      paragraphs: [
        'Berlin covers about 13 square miles, and the 2000 census counted 893 housing units, so the town is spread out and mostly low-density. The economy was long based on farming, including hay, grain, cattle, poultry, asparagus and hops, and a shoe factory opened after the Civil War. That history left a mix of building ages and a handful of structures in the older center.',
        'For paint, that matters in two ways. First, house age varies a lot, so prep is rarely the same twice. Second, the open lots and hills mean a lot of exposure, which shortens the life of exterior coatings. Neighboring towns include Hudson, Marlborough, Bolton, Clinton, Boylston and Northborough.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How to Start a Painting Project in Berlin Without Guessing',
      steps: [
        { title: 'Decide what is bothering you most', desc: 'Peeling siding, tired kitchen doors, or dingy rooms each point to a different service and a different budget.' },
        { title: 'Find out the age of the building', desc: 'Pre-1978 construction changes the prep, so know the year or ask for a check.' },
        { title: 'Walk through with the painter', desc: 'Show every surface and problem area, including the ones you would rather not mention.' },
        { title: 'Compare scope in writing', desc: 'Estimates should list prep, coats and cleanup for each surface.' },
        { title: 'Pick the season', desc: 'Exterior work belongs in dry months; interior and cabinet work fit nearly any time.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Painting Calendar for a Central Massachusetts Town',
      items: [
        { title: 'Berlin winter: pick colors, book spring', text: 'Choose colors, book interior work and line up exterior repairs for spring.' },
        { title: 'Berlin spring: walk the siding after thaw', text: 'Walk the exterior after the thaw to spot peeling and soft wood.' },
        { title: 'Berlin summer: siding and trim months', text: 'Main window for siding, trim and outbuildings, with dry weather and long days.' },
        { title: 'Berlin fall: finish before the cold', text: 'Cooler, drier days finish outside jobs before cold sets in.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Have Ready for Your Berlin Estimate Request',
      items: [
        'The approximate year the building was built, if you know it.',
        'Which rooms or sides of the house you want painted.',
        'Siding type outside: wood, vinyl, shingle or other.',
        'Photos of peeling areas, stains and any damaged wood.',
        'Whether the building stays occupied or open during work.',
        'Any deadline, such as an event or sale date.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Berlin’s Open Lots Before You Choose Between Jobs',
      paragraphs: [
        'Much of Berlin is low hills and open ground rather than dense blocks, so a house is often exposed to wind and sun on several sides at once. That makes the outside the first place paint gives out, and it is usually the first job to schedule when both inside and outside need attention.',
        'Inside, the age of the house decides the effort. A farmhouse with plaster walls and many layers on its trim needs more repair and careful handling than a newer house with drywall. Pre-1978 houses call for lead-safe practices wherever old paint is disturbed, and a painter should be able to explain how they handle it.',
        'Kitchens and businesses follow their own logic. Cabinets are worth refinishing when the boxes are sound, and a shop or office near Route 62 or Interstate 495 benefits from a clear, well-kept front. Whichever applies, the best first step is a walk-through with the painter and a written scope for each surface.',
        'If you are weighing several jobs, a sensible order is to fix water and rot problems first, paint the exterior in dry weather, then move indoors, and leave the kitchen cabinets and any final touch-ups for last so nothing new gets scuffed.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Berlin Service Fits Which Problem',
      columns: ['Problem', 'Service', 'First thing to check'],
      rows: [
        ['Peeling or chalky siding', 'Exterior painting', 'Soft wood and failed caulk'],
        ['Stained or scuffed rooms', 'Interior painting', 'House age and wall type'],
        ['Dated, sticky cabinet doors', 'Cabinet refinishing', 'Box condition near the sink'],
        ['Faded storefront or office', 'Commercial painting', 'Open hours and entrances'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro offer in Berlin?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. You can request a free estimate with the online form on the site.',
    },
    {
      q: 'How do I book a painter for a Berlin house?',
      a: 'Use the online estimate form. Describe the rooms or exterior surfaces, the age of the house if known and any deadlines. The site is form and chat only.',
    },
    {
      q: 'Is Berlin close enough to other Central Massachusetts towns for the same crew?',
      a: 'Berlin borders Northborough, Hudson, Marlborough, Bolton, Clinton and Boylston, and is roughly 12 miles from Worcester. Nearby town pages on this site cover painting there.',
    },
    {
      q: 'Does my Berlin home need lead-safe work?',
      a: 'If it was built before 1978, lead-based paint may be present. Ask any painter how they handle it before disturbing old coatings, and consider testing specific surfaces.',
    },
    {
      q: 'When is the best time to paint a house in Berlin?',
      a: 'Exterior painting is usually done in dry, mild months, from late spring through early fall. Interior and cabinet work can be done through the year.',
    },
  ],
  links: [
    { label: 'Interior painting in Berlin', href: '/berlin/interior-painting', note: 'Rooms, trim and older-home prep.' },
    { label: 'Exterior painting in Berlin', href: '/berlin/exterior-painting', note: 'Hills, wind, siding and season windows.' },
    { label: 'Cabinet refinishing in Berlin', href: '/berlin/cabinet-refinishing', note: 'Refinish or replace, step by step.' },
    { label: 'Commercial painting in Berlin', href: '/berlin/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Painting in Northborough', href: '/northborough', note: 'The town just south of Berlin.' },
  ],
};

export const berlinPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const berlinHub: LocalPage = hub;
