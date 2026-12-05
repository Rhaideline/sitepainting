import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WAYLAND, MA.
 *
 * Verified from an opened official page: the EPA Renovation, Repair and Painting
 * program page (epa.gov). Town pages (wayland.ma.us) and the mass.gov lead page
 * could not be opened during research, so no town-rule claim is made as fact;
 * pages only tell the owner to confirm historic-district status with the town.
 * Other facts: Cochituate is a village of Wayland with Route 27 running through
 * it toward Wayland Center and Natick; Lake Cochituate; 2020 census town
 * population about 13,900.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting Program',
  rules: [
    'The RRP Rule requires that anyone paid to do work that disturbs painted surfaces in homes, child care facilities and preschools built before 1978 be certified, with trained employees.',
    'The EPA page says the rule generally does not cover homeowners working on their own pre-1978 home, but it does reach work in rented homes, in a home used as a child care center, and in houses flipped for profit.',
    'A landlord or property management company has to follow the rule when work disturbs paint in a rental.',
    'Massachusetts is listed among the states authorized to run their own program, so the state version may apply in place of the federal one.',
  ],
};

export const waylandProfile: CityProfile = {
  slug: 'wayland',
  county: 'Middlesex County',
  zips: ['01778'],
  areas: ['Wayland Center', 'Cochituate', 'North Wayland'],
  housing:
    'Wayland mixes a village-center core of older houses with large suburban lots. Cochituate, the southern village along Route 27, is denser than the north of town, while many lots elsewhere run to an acre or more. The town’s own profile in the site data points to 1960s through 1990s construction as the common era, with colonials, capes, contemporaries and some antique houses.',
  ground:
    'The Sudbury River valley and the wetlands along it sit on the west side of town, and Lake Cochituate lies along the southern edge. Many yards are shaded by mature trees and sit near water, which keeps siding damp longer after rain and favors mildew and algae on north-facing walls.',
  landmarks: ['Lake Cochituate', 'Sudbury River', 'Wayland Center', 'Cochituate village', 'First Parish Church in Wayland Center'],
  roads: ['Route 20 (Boston Post Road)', 'Route 27 (Main Street)', 'Route 30 (Commonwealth Road)', 'Massachusetts Turnpike (I-90)'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'wayland/interior-painting',
  title: 'Interior Painting in Wayland, MA: Older Homes & Trim',
  description:
    'Interior painting for Wayland, MA homes: plaster and drywall prep, trim work and lead-safe handling in pre-1978 houses. Request a free online estimate.',
  h1: 'Interior Painting for Wayland Homes',
  lede:
    'Room-by-room painting for Wayland houses, from antique farmhouses near the center to 1970s colonials in North Wayland.',
  intro: [
    'Wayland is not one kind of house. Around Wayland Center and along Route 27 you find older homes with plaster walls, deep window casings and many layers of old paint. Out on the larger lots, and across the village of Cochituate, there are mid-century capes, split-levels and colonials with drywall, flat-panel doors and builder-grade trim. An interior paint job that suits one of these will be wrong for another, and the first useful question is which kind of walls you actually have.',
    'This page is for homeowners who are deciding what a good interior job in Wayland involves: how rooms get prepped, what changes when the house predates 1978, how to sequence a whole-house project around daily life, and what to ask a painter before you accept a quote. Mass Painters Pro takes requests through the online estimate form on the site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster, Drywall and the Walls Behind Your Paint',
      paragraphs: [
        'In an older Wayland house the walls may be horsehair or gypsum plaster over wood lath. Plaster does not fail like drywall: it develops hairline cracks, shallow map cracking near windows and the occasional loose patch where the lath keys have let go. Those need to be tapped, re-adhered or cut out and patched before any primer goes on, otherwise the new coat just records every flaw in sharper light.',
        'Drywall houses have their own pattern. Nail pops appear a few years after a house settles, taped seams ghost through flat paint, and ceilings that were sprayed with texture hide poor joint work until a low sun hits them. A painter who sands, spot-primes patches and checks walls with a raking light before the first coat is doing the part you cannot see later.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules When Your Wayland House Predates 1978',
      intro:
        'If the house was built before 1978, assume at least some layers of the old paint contain lead until proven otherwise. The federal rule below is what a paid contractor works under.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'Preparing One Room: From Bare Furniture to First Coat',
      steps: [
        {
          title: 'Clear, cover, and seal off the doorway',
          desc: 'Furniture moves to the room’s center or out, floors get drop cloths taped at the baseboard, and a plastic barrier keeps sanding dust from drifting into rooms that are not being painted.',
        },
        {
          title: 'Wash and de-gloss the surfaces',
          desc: 'Kitchen and bath walls carry cooking film and soap residue that makes new paint peel. A wash and a light scuff gives the coating something to grip.',
        },
        {
          title: 'Repair, caulk and prime',
          desc: 'Cracks are filled, trim gaps are caulked, stains are blocked with a stain-sealing primer and bare patches are spot-primed so the finish dries evenly.',
        },
        {
          title: 'Ceilings first, walls second, trim last',
          desc: 'Working top down keeps drips off finished work. Trim goes last because its glossier sheen shows every brush mark and needs the cleanest cut line against the wall.',
        },
        {
          title: 'Walk the room in daylight',
          desc: 'Before tape comes off the room is checked with the window light and a flashlight held low across the wall, which exposes holidays and lap marks while they are easy to fix.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Rooms in Wayland Houses That Take Extra Attention',
      intro: 'Some spaces in the houses common here need more than two coats and a roller.',
      items: [
        {
          title: 'Center-hall colonial stairwells',
          text: 'Two-story stair halls need scaffold or a tall ladder setup, and the long walls show roller lap marks. Cutting in at the stringer and handrail takes patience.',
        },
        {
          title: 'Cochituate basements and lower levels',
          text: 'Houses near the lake and low ground can have damp foundation walls. Paint on a damp wall blisters, so moisture comes first and finishing second.',
        },
        {
          title: 'Bonus rooms over garages',
          text: 'Sloped ceilings and knee walls added in later remodels often have mismatched drywall tape and different textures between additions.',
        },
        {
          title: 'Antique-house window casings',
          text: 'Wide casings, sash and wavy glass edges need hand-sanding and careful glazing-line work rather than a quick taping job.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing a Sheen for Each Surface in Your Home',
      intro: 'A finish that looks good in a showroom chip can be a poor choice on the wall it ends up on.',
      columns: ['Surface', 'Usual sheen', 'Why it fits', 'Watch for'],
      rows: [
        ['Living room and bedroom walls', 'Flat or matte', 'Hides imperfections in older plaster and drywall alike.', 'Scuffs more easily near doorways and light switches.'],
        ['Kitchens, baths, mudrooms', 'Eggshell or satin', 'Wipes clean after steam, splashes and winter boots.', 'Shows wall flaws more, so prep matters.'],
        ['Door and window trim', 'Semi-gloss or satin', 'Hard, washable film that stands up to handling.', 'Brush marks if the coat goes on too thick.'],
        ['Ceilings', 'Flat', 'Reduces glare from windows and fixtures.', 'Flashing at lap lines when the edge dries before the next pass.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before Painters Arrive in Your Home',
      items: [
        'Was the house built before 1978, and has anyone tested the paint on the surfaces being sanded or scraped?',
        'Are the walls plaster or drywall in each room, and how will cracks and loose areas be repaired?',
        'Who moves furniture and who protects floors, stairs and rugs?',
        'Which rooms must stay usable each day, such as the only bathroom or a home office?',
        'How many coats are planned and what primer goes under dark or stained surfaces?',
        'Where will paint cans be stored, and how are cleanup, brush washing and trash handled?',
        'Is a written scope with rooms, trim and ceilings listed so nothing is assumed?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does a Wayland house from the 1960s or 70s need lead precautions?',
      a: 'Only homes built before 1978 fall under the lead-paint rules, so a 1960s house does and a house finished in 1985 generally does not. Even in a 1970s house, older trim or reused components could carry lead paint. A painter working there should wet-sand, contain dust and clean with a HEPA vacuum rather than dry-scrape.',
    },
    {
      q: 'How do I paint over wallpaper in an older Wayland home?',
      a: 'It depends on what is under it. Wallpaper applied directly to plaster often has to come off, because moisture from new paint can loosen the glue and lift seams. Removing it, washing off the paste and priming the bare wall gives a more durable result than painting over the paper.',
    },
    {
      q: 'Can interior painting be done while we live in the house?',
      a: 'Yes, and most homeowners do. The usual approach is to work room by room, keep sanding dust contained and leave doors and windows open for ventilation. Low-odor paints help, but allow extra airing for rooms where people sleep.',
    },
    {
      q: 'Why does my paint peel in the bathroom after one winter?',
      a: 'Usually trapped moisture. A bathroom fan that vents poorly or a wall with old soap film lets steam get under the coating. Cleaning the wall, priming and using a moisture-resistant satin or semi-gloss finish helps, along with running the fan longer after showers.',
    },
    {
      q: 'Should trim be painted before or after the walls?',
      a: 'Trim is typically finished last because the glossier coat needs a clean line against dry wall paint. Some painters spray trim first on empty houses, then cut in walls over it, which works when the trim is fully dry and masked.',
    },
  ],
  links: [
    { label: 'Exterior painting for Wayland homes', href: '/wayland/exterior-painting', note: 'The outside half of the project, with shaded lots and lake-area damp in mind.' },
    { label: 'Cabinet refinishing in Wayland', href: '/wayland/cabinet-refinishing', note: 'Often scheduled together with kitchen wall painting.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background reading before sanding any pre-1978 surface.' },
    { label: 'Interior painting in Framingham', href: '/framingham/interior-painting', note: 'The larger neighbor to the east, with a different housing mix.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send room details and photos through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'wayland/exterior-painting',
  title: 'Exterior Painting in Wayland, MA: Shade, Damp & Siding',
  description:
    'Exterior house painting in Wayland, MA: mildew on shaded walls, cedar and clapboard prep, lake-area moisture and season windows. Free online estimate.',
  h1: 'Exterior House Painting in Wayland, MA',
  lede:
    'Siding, trim and deck painting planned around Wayland’s tree cover, wetlands, lake edges and New England freeze-thaw.',
  intro: [
    'Wayland is wooded. Large lots, tall oaks and maples, the Sudbury River wetlands on the west side and Lake Cochituate to the south mean a lot of houses sit in shade and near water. That is nice to live with and hard on paint. North walls that never see direct sun stay damp after rain, grow mildew and algae, and lose their coating faster than the sunny south side of the same house.',
    'An exterior job here is mostly about diagnosing why the old paint failed. Peeling at the bottom of clapboards, bubbling near gutters, dark streaks under overhangs and cracked caulk around windows all point to different causes. This page walks through what to inspect, which siding types you are likely to have, and when the weather actually allows good work.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Wayland’s Tree Cover Wears Out Exterior Paint',
      intro: 'Four conditions you can spot from the yard before anyone gives you a quote.',
      items: [
        {
          title: 'Algae streaks on shaded Wayland walls',
          text: 'Algae and mildew feed on shaded, damp siding. Paint over it without washing and the film grows through the new coat within a season or two.',
        },
        {
          title: 'Leaf litter in gutters and valleys',
          text: 'Oak and maple debris overflows gutters, soaking fascia and corner boards and causing peeling at the roof edge.',
        },
        {
          title: 'Branches brushing the house',
          text: 'Limbs rubbing the siding abrade the finish and keep a wall wet. Trimming them back is part of prep, not an extra.',
        },
        {
          title: 'Splash-back at the foundation',
          text: 'Mulch piled against the lower courses wicks moisture into wood. Clearing it a few inches back helps paint last.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Wayland and How Each Takes Paint',
      columns: ['Siding', 'Typical prep', 'Common problem', 'Best finish'],
      rows: [
        ['Wood clapboard on older homes', 'Scrape loose paint, sand edges, spot-prime bare wood', 'Peeling at lap edges and butt joints', 'Quality acrylic over an oil or bonding primer'],
        ['Cedar shingles', 'Wash, let dry fully, prime or stain', 'Splitting, gray weathering, tannin bleed', 'Solid stain or primer plus acrylic'],
        ['Fiber cement or hardboard', 'Clean, seal cut edges, caulk joints', 'Edge swelling on older hardboard', 'Acrylic with flexible film'],
        ['Vinyl', 'Wash only; limited color choices', 'Fading and chalking', 'Vinyl-safe color range, often not painted'],
        ['Brick and trim combination', 'Paint trim only, keep brick breathing', 'Trim rot beside masonry', 'Satin acrylic on wood trim'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Wayland Exterior',
      steps: [
        { title: 'Walk the house with a screwdriver', desc: 'Probing sills, trim ends and lower clapboards shows soft wood. Rot gets replaced or consolidated before paint, since paint cannot hold on a crumbling base.' },
        { title: 'Wash and let the walls dry', desc: 'A low-pressure wash with a mildew-killing cleaner removes film and chalk. Walls then need a dry spell before priming.' },
        { title: 'Scrape, sand and feather', desc: 'Loose edges are removed down to sound paint, and ridges are sanded so they do not telegraph through the new coat.' },
        { title: 'Prime bare wood and patches', desc: 'Every repair and bare area gets primer, because uneven absorption makes the finish blotchy.' },
        { title: 'Caulk and glaze', desc: 'Joints around windows, corner boards and trim are caulked with a paintable flexible sealant; failed glazing is renewed.' },
        { title: 'Two finish coats, back-rolled or brushed', desc: 'Siding is coated top down so drips land on unpainted areas, and trim is done with a brush for a tight, even film.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'When Outside Painting Works in Wayland',
      intro: 'Temperature, humidity and dew all set the window.',
      items: [
        { title: 'May through June on the Sudbury River side', text: 'Once nights stay above roughly 50 degrees and the wet-wood season ends, exterior coatings cure well. Book early because good weeks fill up.' },
        { title: 'July sun on south-facing clapboards', text: 'Long days help, but painting a sunbaked wall in the afternoon dries the film too fast. Work follows the shade around the house.' },
        { title: 'September mornings near the lake', text: 'Cooler nights and lower humidity suit many jobs, though morning dew near the river and lake can delay starts.' },
        { title: 'January estimates and planning', text: 'Mostly planning and quotes; very cold days are poor for latex paint to form a film.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Lake and River Edge Properties',
      paragraphs: [
        'Homes near Lake Cochituate or low ground along wetlands deal with higher ambient humidity. Moisture rising from the soil and settling at night keeps lower siding from drying, so the bottom two or three courses fail first. Back-priming new boards, keeping a gap above the soil line and using a breathable coating all help.',
        'Work close to water or wetlands can also involve rules about runoff. Washing and paint scraping should keep debris out of storm drains and wet ground; ask any contractor how they will contain it. Wayland has a Conservation Commission, so if your project reaches beyond painting, check with the town.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Pre-Quote Checklist for a Wayland Exterior',
      items: [
        'Photograph each side of the house in daylight, especially the shaded north wall.',
        'Note any soft wood you can feel at sills, steps or window bottoms.',
        'Check whether the house predates 1978 and ask how lead-safe scraping is handled.',
        'Find out whether your property is in a local historic district and confirm the review rules with the town.',
        'Ask who trims back branches and who clears planting beds from the foundation.',
        'Request the number of coats, primer type and which areas get caulk replacement.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the north side of my Wayland house peel first?',
      a: 'Shade and moisture. A wall that gets little sun stays damp after rain and dew, which encourages mildew and swells wood, breaking the paint bond. Cleaning, priming and using a mildew-resistant finish slows the cycle.',
    },
    {
      q: 'Can I paint right after power washing the house?',
      a: 'Not immediately. Wood needs time to dry, often a couple of rainless days, before priming. Painting damp siding traps moisture and causes blistering.',
    },
    {
      q: 'Do I need approval to repaint my house in Wayland Center?',
      a: 'It depends on whether your property sits in a local historic district and what the commission’s current rules say about paint color and materials. Ask the town before choosing colors, and keep any written answer with your estimate.',
    },
    {
      q: 'Is cedar shingle siding better stained or painted?',
      a: 'Both work. Solid stain lets wood breathe and is simpler to recoat, while paint gives a crisper look but can peel if the shingles hold moisture. Prep and drying time matter more than the choice.',
    },
    {
      q: 'How often does a Massachusetts house need exterior repainting?',
      a: 'It varies with exposure, siding and prep quality. Shaded walls often need attention sooner than sunny ones. Watching for chalking, cracked caulk and peeling edges is a better guide than counting years.',
    },
  ],
  links: [
    { label: 'Interior painting in Wayland', href: '/wayland/interior-painting', note: 'Pair outside and inside work in one scheduling plan.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'Product behavior through freeze-thaw and humidity.' },
    { label: 'Exterior painting in Sudbury', href: '/sudbury/exterior-painting', note: 'The next town west, with similar wooded lots.' },
    { label: 'Exterior painting in Natick', href: '/natick/exterior-painting', note: 'South of Cochituate along Route 27.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Share photos of each elevation.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'wayland/cabinet-refinishing',
  title: 'Cabinet Refinishing in Wayland, MA Kitchens',
  description:
    'Cabinet refinishing for Wayland, MA kitchens: oak and maple doors, degreasing, sprayed or brushed finishes, and refinish versus replace. Free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Wayland',
  lede:
    'Refinishing for the oak, maple and painted-pine cabinets common in Wayland kitchens, with an honest look at when replacing makes more sense.',
  intro: [
    'Many Wayland kitchens were built or last remodeled in the decades when oak raised-panel cabinets were standard. The boxes are often solid and well built, with good drawers and layouts, while the doors look dated: orange-toned finish, worn edges near the stove, darkened spots around pulls. In that situation a refinish can change the whole room for a fraction of replacement.',
    'Not every cabinet is a candidate, though. This page explains how cabinet work differs from wall painting, what the steps are, how finishes behave on different woods and when to put the money toward new cabinets instead.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Paths for Tired Wayland Cabinets',
      intro: 'The right answer depends on the condition of the boxes and whether you want the layout changed.',
      columns: ['Option', 'Best when', 'Limits', 'Disruption'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are sound and the layout works', 'Cannot change door style or fix swollen panels', 'Doors leave for finishing; kitchen usable'],
        ['Reface', 'You want new door fronts on existing boxes', 'Adds cost and still keeps old layout', 'Moderate'],
        ['Replace', 'Layout is wrong or boxes are water-damaged', 'Highest cost and longest wait', 'Kitchen out of use'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to Your Doors From Start to Cure',
      steps: [
        { title: 'Label, remove and bag the hardware', desc: 'Doors and drawer fronts are numbered so each returns to its original opening. Hinges and pulls are kept together.' },
        { title: 'Degrease every surface', desc: 'Kitchen cabinets carry invisible cooking oil near the range and hood. A strong degreaser pass prevents fisheyes and poor adhesion.' },
        { title: 'Sand and repair', desc: 'Surfaces are scuffed, dings filled and old peeling clear coat removed so primer bonds.' },
        { title: 'Prime with a bonding primer', desc: 'Oak grain and slick factory finishes need a primer built for adhesion, and a stain-blocker over knots and tannin-heavy wood.' },
        { title: 'Apply finish coats in a controlled space', desc: 'Sprayed or finely brushed coats with sanding between layers give a smoother film than a roller on-site.' },
        { title: 'Cure before heavy use', desc: 'A cabinet coating feels dry long before it is hard. Gentle handling for the first few weeks avoids dents and sticking.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Wood Types and What They Do Under Paint',
      items: [
        { title: 'Raised-panel oak with deep grain', text: 'Grain shows through paint unless filled. Some owners like the texture; others want a grain filler step for a smooth look.' },
        { title: 'Maple and birch', text: 'Tight grain paints smoothly, but dark stains can bleed and need a good blocking primer.' },
        { title: 'Painted pine or older cabinets', text: 'Knots bleed resin through new paint without shellac-based sealing, and soft wood dents more easily.' },
        { title: 'Peeling thermofoil fronts', text: 'These need special adhesion primers and may peel at the edges; sometimes replacing the door is the better call.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Does Your Wayland Kitchen Pass the Refinish Walk-Through?',
      intro: 'Walk around your kitchen with this list before you ask for an estimate.',
      items: [
        'Doors close squarely and drawer boxes slide without sagging.',
        'No swelling or crumbling near the sink, dishwasher or under the cooktop.',
        'Cabinet fronts are solid wood or veneer in good shape, not peeling thermofoil.',
        'You are happy with the layout, door size and counter height.',
        'You are ready to pick a color that suits wall paint, countertops and flooring already staying.',
        'You can live without doors for a few days in a kitchen with open boxes.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Wayland Kitchen Layouts and Where Paint Wears First',
      paragraphs: [
        'In center-hall colonials and split-levels, the kitchen often sits at the back of the house with a peninsula or breakfast counter. The cabinet doors around the range, sink and trash pull-out take the most hand contact, so wear shows there first. Repaired and well-cured coatings in these zones last longer when a harder topcoat is used.',
        'Older farmhouse kitchens near Wayland Center may have built-in cupboards, glass-front uppers or pantry doors that were repainted many times. Those usually carry thick paint buildup that fills panel detail. Stripping back or carefully feathering that buildup is the difference between crisp profiles and rounded mush.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Project Around the Year',
      items: [
        { title: 'April and October kitchens', text: 'Mild humidity helps coatings level and cure. Open windows still allow ventilation.' },
        { title: 'Sticky August curing', text: 'High humidity slows curing, and a kitchen without air conditioning gets sticky. Plan for longer dry times.' },
        { title: 'Heated-house February curing', text: 'Dry heated air cures quickly but closed windows limit airing. Keep the work area ventilated and warm.' },
        { title: 'Thanksgiving deadline trap', text: 'Cabinets need curing time before heavy use, so avoid finishing days before a big family meal.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Will painted oak cabinets still show the grain?',
      a: 'Usually yes, because oak has open pores that telegraph through a thin paint film. A grain-filler step can create a smoother surface, but it adds labor. Many homeowners choose to keep a little texture.',
    },
    {
      q: 'How long are my kitchen doors gone during refinishing?',
      a: 'Doors and drawer fronts are typically away for several days while coats are applied and dried, while the boxes are finished in place. Ask for the plan before work begins so you can arrange meals.',
    },
    {
      q: 'Can a refinish fix doors that have warped or swollen?',
      a: 'Not reliably. Paint hides color problems, not structure. Warped or swollen panels, especially near a sink or dishwasher, usually need replacement doors or repairs first.',
    },
    {
      q: 'Is it better to spray or brush cabinets?',
      a: 'Spraying gives a smoother, more uniform film, while brushing and rolling can look good on simple doors. Cleanliness, masking and sanding between coats matter as much as the application method.',
    },
    {
      q: 'Which color survives a busy family kitchen longest?',
      a: 'Mid-tone colors hide fingerprints and scuffs better than stark white or deep black. Whatever you pick, a durable cabinet-grade enamel with a satin sheen is easier to wipe clean.',
    },
  ],
  links: [
    { label: 'Interior painting in Wayland', href: '/wayland/interior-painting', note: 'Wall and trim color to go with the new cabinets.' },
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A deeper look at the cost and result tradeoff.' },
    { label: 'Cabinet refinishing in Natick', href: '/natick/cabinet-refinishing', note: 'Nearby, with a similar mix of kitchen ages.' },
    { label: 'Request a kitchen estimate', href: '/contact', note: 'Include photos of doors, drawers and the range area.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'wayland/commercial-painting',
  title: 'Commercial Painting in Wayland, MA: Offices & Retail',
  description:
    'Commercial painting around Wayland, MA: Route 20 and Route 27 retail, offices and medical suites, scheduled around business hours. Free online estimate.',
  h1: 'Commercial Painting for Wayland Businesses',
  lede:
    'Painting for retail strips, offices, medical suites and mixed-use buildings along Route 20, Route 27 and in the village centers.',
  intro: [
    'Wayland’s commercial buildings are scattered rather than concentrated. Route 20 (the Boston Post Road) carries shopping plazas and offices, Route 27 runs through Cochituate and Wayland Center with small storefronts and professional suites, and Route 30 and the Turnpike corridor bring in traffic from neighboring towns. Each location has its own constraints, from tight parking lots to tenants who cannot close for a week.',
    'A good commercial paint job here is as much about scheduling and communication as about color. This page covers how work is planned around an open business, which surfaces wear hardest, what landlords and tenants should settle in writing and when exteriors can be done.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Painting Around an Open Business',
      intro: 'The sequence below keeps customers and staff working.',
      steps: [
        { title: 'Walk the space with the manager', desc: 'Hours, deliveries, quiet times, alarm codes and areas that must stay accessible are confirmed before any schedule is set.' },
        { title: 'Split the space into zones', desc: 'One area is painted while another stays in service. Zones are sized so each can be finished, cured and handed back in a day or night.' },
        { title: 'Work after hours where needed', desc: 'Evening and weekend shifts avoid customer contact, and low-odor products reduce lingering smell by opening time.' },
        { title: 'Protect fixtures and inventory', desc: 'Shelving, displays, counters and electronics are covered or moved, with dust control around vents.' },
        { title: 'Final walk and touch-up list', desc: 'The manager signs off area by area, with a short punch list handled before the crew leaves the site.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Goes on Which Wayland Commercial Surface',
      columns: ['Surface', 'Typical coating', 'Reason', 'Consideration'],
      rows: [
        ['Office walls and corridors', 'Washable acrylic, eggshell', 'Scuffs clean without burnishing', 'Match existing color between phases'],
        ['Medical and dental suites', 'Scrubbable, low-odor semi-gloss in clinical areas', 'Frequent cleaning and disinfecting', 'Follow tenant cleaning product guidance'],
        ['Retail storefronts', 'Durable exterior acrylic and enamel on trim', 'Road spray and sun exposure', 'Coordinate with signage and awnings'],
        ['Metal doors and rails', 'Rust-inhibitive primer and enamel', 'Salt and moisture attack bare steel', 'Remove rust to sound metal first'],
        ['Warehouse and flex space', 'Epoxy or heavy-duty floor coatings; wall acrylic', 'Forklift and cart wear', 'Floors need dry slab and cure time'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You See Along Wayland’s Main Roads',
      items: [
        { title: 'Plazas on Route 20', text: 'Long storefront rows with shared façades. Coordinated colors matter, and landlords often control the palette.' },
        { title: 'Small professional offices on Route 27', text: 'Converted houses or compact buildings where an interior refresh can happen in a few nights.' },
        { title: 'Village-center mixed use', text: 'Shops with apartments above, where noise and access must be handled for residents too.' },
        { title: 'Medical and school-adjacent spaces', text: 'Schedules revolve around appointments or term breaks, so painting windows are short.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Calendar Windows for Wayland Commercial Work',
      items: [
        { title: 'Exterior season', text: 'Late spring through early fall suits storefront facades and rails; avoid mornings with heavy dew.' },
        { title: 'Retail slow weeks', text: 'Interior repaints are easier after peak selling periods when stock levels are lower.' },
        { title: 'School breaks', text: 'Offices serving families or schools often paint during vacation weeks.' },
        { title: 'Indoor repaints in the cold months', text: 'Heated interiors cure fine, so cold months are practical for indoor repaints.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What Landlords and Tenants Should Agree in Writing',
      items: [
        'Who approves colors and who pays for repainting at lease end.',
        'Which areas are included, such as ceilings, doors, frames and storage rooms.',
        'Working hours, access arrangements and whether the building stays open.',
        'How furniture, fixtures and merchandise get moved and who handles it.',
        'Product requirements such as low odor, scrubbable finish or fire-rated coatings.',
        'Whether pre-1978 construction triggers lead-safe practices for sanding or scraping.',
        'How touch-ups will be handled after move-in or reopening.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Matching Existing Colors and Sheens Across Phases',
      paragraphs: [
        'Painting a large space in phases means colors have to match across weeks. Old paint fades and yellows, so a fresh batch of the same formula can look different next to an aged wall. Test patches at the edge of each zone, and mix enough from one batch for contiguous walls.',
        'Sheen matters as much as color. A flat patch in a satin hallway reads as a mistake under overhead lights. Record the sheen and product for each surface so future touch-ups remain invisible.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Wayland store stay open during repainting?',
      a: 'Often yes, if the work is zoned and scheduled outside peak hours. Some businesses choose evenings or Sundays. The plan should state which areas are unavailable and when.',
    },
    {
      q: 'What paint is best for a medical office?',
      a: 'A washable, low-odor finish that tolerates regular cleaning, usually in satin or semi-gloss for clinical areas. Ask the tenant what disinfectants are used so the coating is compatible.',
    },
    {
      q: 'Who is responsible for painting at the end of a commercial lease?',
      a: 'The lease decides. Many require tenants to return space in original condition, while others treat normal wear as the landlord’s concern. Read the clause before ordering work.',
    },
    {
      q: 'How do I keep paint fumes away from customers?',
      a: 'Use low-VOC products, ventilate, isolate the work zone with plastic barriers and schedule messy steps after hours. Allow extra time before reopening the area.',
    },
    {
      q: 'Can a strip-plaza storefront be repainted without matching its neighbors?',
      a: 'That depends on the landlord and lease. Shared façades usually have approved colors, and unapproved changes can cause disputes. Get written approval first.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning, scheduling and coating choices.' },
    { label: 'Commercial painting in Framingham', href: '/framingham/commercial-painting', note: 'A larger business district just east.' },
    { label: 'Commercial painting in Natick', href: '/natick/commercial-painting', note: 'Route 27 continues south into Natick.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Describe the building, hours and scope.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const waylandPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const waylandHub: LocalPage = {
  key: 'wayland',
  title: 'Painting Contractor in Wayland, MA | Mass Painters Pro',
  description:
    'House and business painting in Wayland, MA: interior, exterior, cabinet refinishing and commercial work across Wayland Center and Cochituate.',
  h1: 'Painters Serving Wayland, Massachusetts',
  lede:
    'A guide to painting in a wooded MetroWest town of two villages, older centers, large lots and a lake on its southern edge.',
  intro: [
    'Wayland, in Middlesex County, is roughly 14,000 people spread across Wayland Center, the village of Cochituate and the quieter north end. Route 27 ties the villages together, Route 20 carries most of the commercial traffic and Lake Cochituate and the Sudbury River give the town its water edges. That geography decides how paint behaves here.',
    'Below is how painting projects differ across the town, with links to the four services Mass Painters Pro offers and a few nearby towns.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Villages, Two Paint Conversations',
      paragraphs: [
        'Wayland Center is where the older houses cluster, with antique frames, wide trim and many generations of paint. Careful prep and period-appropriate detail matter there, and owners should ask the town whether a local historic district applies to their street.',
        'Cochituate is denser and more mixed, with capes, ranches and later colonials along Route 27 and toward the lake. Projects there tend toward practical refreshes, damp-area care and kitchen updates.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services Offered in Town',
      items: [
        { title: 'Inside the house: walls, ceilings, trim', text: 'Walls, ceilings and trim, with lead-safe prep for pre-1978 houses.' },
        { title: 'Outside the house: siding and decks', text: 'Siding, trim and decks, planned around shade and damp.' },
        { title: 'Refinished kitchen fronts for Wayland homes', text: 'Doors and boxes refinished instead of replaced when the structure is sound.' },
        { title: 'Shops, suites and offices', text: 'Retail, office and medical spaces scheduled around business hours.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Wayland Painting Project From Photos to Finish',
      steps: [
        { title: 'Send photos through the form', desc: 'Pictures of each room or elevation and a short description let the estimate start from facts.' },
        { title: 'Confirm age and any review needs', desc: 'Build year decides lead-safe handling, and historic-district status decides whether the town needs to see color or material changes.' },
        { title: 'Agree the scope in writing', desc: 'Rooms, surfaces, coats and prep are written down so nothing is assumed.' },
        { title: 'Schedule around weather and life', desc: 'Exterior jobs follow dry weeks; interior and commercial jobs follow routines.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Around Wayland',
      items: [
        { title: 'Post-thaw walk-around', text: 'Inspect siding after thaw and book exterior work before the calendar fills.' },
        { title: 'Prime exterior weeks', text: 'Best exterior weeks, working with shade and morning dew.' },
        { title: 'Crisp-day trim and door work', text: 'Cool dry days suit trim and doors; start interior planning.' },
        { title: 'Heated-season indoor projects', text: 'Interiors, cabinets and commercial repaints suit the heated months.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Five Minutes of Homework Before Your Wayland Estimate Request',
      items: [
        'Know roughly when the house was built.',
        'Take photos of peeling, stains and soft spots.',
        'Decide whether you want the whole house or only certain rooms done.',
        'Check whether your property is in a local historic district.',
        'List any rooms or areas that must stay usable.',
        'Decide whether to repaint or replace the kitchen cabinets.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Roads and Neighbors That Shape Scheduling',
      paragraphs: [
        'Crews reach Wayland by Route 20, Route 27 and Route 30, and the Turnpike is close to Cochituate, so travel from Framingham, Natick, Sudbury or Marlborough is straightforward. Neighboring towns have their own pages on this site for owners comparing housing and rules.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading a Wayland House Before You Pick a Painter',
      paragraphs: [
        'Start with the age of the structure. A house built before 1978 may carry lead in its older layers, which changes how sanding and scraping are done and who is allowed to do paid work on it. The EPA publishes its renovation rule on its website, and Massachusetts runs its own authorized program, so a contractor should be able to explain which one applies to your job.',
        'Then look at the site. Wayland lots are often large, wooded and close to wetlands or the lake, which means shade, leaf debris and damp. A wall that never dries is the first to fail, and no coating hides that. Good prep, drainage fixes and careful timing beat any product claim.',
        'Finally, think about how you live in the house. A family with school-age children, a home office or an elderly relative has different needs than a vacant property. Telling the estimator about those constraints up front shapes the schedule, the choice of low-odor products and the order of rooms.',
        'For businesses, the same logic applies with different details: opening hours, tenant lease terms, landlord color approvals and deliveries. Each of those belongs in a written scope before the first drop cloth goes down.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting projects are common in Wayland?',
      a: 'Whole-house interior repaints, exterior refreshes on wooded lots, kitchen cabinet updates and small commercial spaces along Route 20 and Route 27.',
    },
    {
      q: 'Is Wayland Center different from Cochituate for painting?',
      a: 'Often, yes. Older houses in the center need more careful prep and may sit under local review, while Cochituate has denser lots and a more mixed housing stock.',
    },
    {
      q: 'How do I request a Wayland painting estimate?',
      a: 'Use the online estimate form on the site, describe the project and attach photos if you can.',
    },
    {
      q: 'Does Wayland weather limit painting seasons?',
      a: 'Exterior painting is best from late spring to early fall, when nights are mild and surfaces dry. Interior work can go on year-round.',
    },
    {
      q: 'Should I combine interior and exterior work in one project?',
      a: 'It can simplify scheduling and color coordination, though many owners split them across seasons to spread out disruption.',
    },
  ],
  links: [
    { label: 'Interior painting in Wayland', href: '/wayland/interior-painting', note: 'Plaster, drywall and lead-safe prep.' },
    { label: 'Exterior painting in Wayland', href: '/wayland/exterior-painting', note: 'Shade, damp and siding types.' },
    { label: 'Cabinet refinishing in Wayland', href: '/wayland/cabinet-refinishing', note: 'Kitchen doors and finishes.' },
    { label: 'Commercial painting in Wayland', href: '/wayland/commercial-painting', note: 'Open-business scheduling.' },
    { label: 'Start a free estimate', href: '/contact', note: 'Use the online form.' },
  ],
};
